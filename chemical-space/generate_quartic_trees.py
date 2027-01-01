#!/usr/bin/env python3
# SPDX-License-Identifier: 0BSD
"""Enumerate bounded unlabeled quartic trees, not scientific candidate records."""

import argparse
import hashlib
import itertools
import json
import random
import sys

MAX_N = 16
DEFAULT_N = 10
SCHEMA = "quartic-tree-center-v1"
# OEIS A000602, n=1..16 (constitutional alkane graph classes, no stereoisomers).
REFERENCE = (1, 1, 1, 2, 3, 5, 9, 18, 35, 75, 159, 355, 802, 1858, 4347, 10359)


def adjacency(n, edges):
    """Check finite simple connected carbon tree, with no vertex of degree >4."""
    if type(n) is not int or not 1 <= n <= MAX_N:
        raise ValueError("size outside supported range")
    a = [set() for _ in range(n)]
    for u, v in edges:
        if type(u) is not int or type(v) is not int or not (0 <= u < n and 0 <= v < n):
            raise ValueError("invalid vertex")
        if u == v or v in a[u]:
            raise ValueError("loop or duplicate edge")
        a[u].add(v)
        a[v].add(u)
        if len(a[u]) > 4 or len(a[v]) > 4:
            raise ValueError("degree exceeds four")
    if sum(map(len, a)) != 2 * (n - 1):
        raise ValueError("not a tree: wrong edge count")
    seen, todo = set(), [0]
    while todo:
        v = todo.pop()
        if v not in seen:
            seen.add(v)
            todo.extend(a[v] - seen)
    if len(seen) != n:
        raise ValueError("not a tree: disconnected")
    return tuple(tuple(sorted(neighbors)) for neighbors in a)


def rooted(a, v, parent=-1):
    return "(" + "".join(sorted(rooted(a, w, v) for w in a[v] if w != parent)) + ")"


def center_code(a):
    """Input must be validated tree adjacency; this is an exact class key."""
    remain = len(a)
    leaves = [v for v, neighbors in enumerate(a) if len(neighbors) <= 1]
    degree = list(map(len, a))
    while remain > 2:
        remain -= len(leaves)
        nxt = []
        for v in leaves:
            degree[v] = 0
            for w in a[v]:
                if degree[w] > 0:
                    degree[w] -= 1
                    if degree[w] == 1:
                        nxt.append(w)
        leaves = nxt
    if len(leaves) == 1:
        return "V" + rooted(a, leaves[0])
    if len(leaves) != 2:
        raise AssertionError("invalid center")
    u, v = leaves
    return "E" + "".join(sorted((rooted(a, u, v), rooted(a, v, u))))


def canonical(n, edges):
    return center_code(adjacency(n, edges))


def edge_list(a):
    return [(u, v) for u, neighbors in enumerate(a) for v in neighbors if u < v]


def levels(max_n):
    """Generate one representative per class, ordered by canonical key."""
    if type(max_n) is not int or not 1 <= max_n <= MAX_N:
        raise ValueError("size outside supported range")
    prev = {"V()": ((),)}
    for n in range(1, max_n + 1):
        yield n, prev
        if n == max_n:
            break
        nxt = {}
        for key in sorted(prev):
            a = prev[key]
            for u, neighbors in enumerate(a):
                if len(neighbors) < 4:
                    b = list(a)
                    b[u] = neighbors + (n,)
                    b.append((u,))
                    b = tuple(b)
                    k = center_code(b)
                    if k not in nxt:
                        nxt[k] = b
        prev = nxt


def compact(obj):
    return json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=True)


def manifest(max_n):
    partitions = []
    for n, classes in levels(max_n):
        # Digest exact ASCII canonical codes separated by LF, including last LF.
        data = "".join(key + "\n" for key in sorted(classes)).encode("ascii")
        partitions.append({"n": n, "hydrogen_count": 2*n+2, "count": len(classes),
                           "sha256": hashlib.sha256(data).hexdigest()})
    return {"schema": SCHEMA, "model": "connected acyclic saturated carbon skeleton graph classes",
            "scope": "constitutional graphs only; no stereochemistry or experimental evidence",
            "max_n": max_n, "partitions": partitions,
            "total": sum(p["count"] for p in partitions), "released_candidate_records": 0}


def prufer_edges(n, seq):
    """Independent labeled-tree construction, by smallest-leaf Prüfer decoding."""
    degree = [1] * n
    for u in seq:
        degree[u] += 1
    edges = []
    for u in seq:
        leaf = next(i for i, d in enumerate(degree) if d == 1)
        edges.append((leaf, u))
        degree[leaf] = 0
        degree[u] -= 1
    if n > 1:
        edges.append(tuple(i for i, d in enumerate(degree) if d == 1))
    return edges


def self_test():
    observed = [p["count"] for p in manifest(MAX_N)["partitions"]]
    assert tuple(observed) == REFERENCE, observed
    rng = random.Random(602)
    labeled = 0
    permuted = 0
    for n, classes in levels(7):
        expected = set(classes)
        # Independent tree generation and alternate (all-root) exact encoding.
        center_to_all = {}
        all_to_center = {}
        for seq in itertools.product(range(n), repeat=max(0, n-2)):
            edges = prufer_edges(n, seq)
            try:
                a = adjacency(n, edges)
            except ValueError:
                # A tree exceeds degree four precisely when a Prüfer symbol occurs >3 times.
                assert any(seq.count(u) > 3 for u in range(n))
                continue
            labeled += 1
            k = center_code(a)
            alt = min(rooted(a, v) for v in range(n))
            assert center_to_all.setdefault(k, alt) == alt
            assert all_to_center.setdefault(alt, k) == k
        assert set(center_to_all) == expected
        for k, a in classes.items():
            edges = edge_list(a)
            for _ in range(12):
                perm = list(range(n))
                rng.shuffle(perm)
                remapped = [(perm[u], perm[v]) for u, v in reversed(edges)]
                assert canonical(n, remapped) == k
                permuted += 1
            assert adjacency(n, edges) == a
            assert sum(4-len(neighbors) for neighbors in a) == 2*n+2
    invalid = [(6, [(0, i) for i in range(1, 6)]),
               (3, [(0, 1), (1, 0)]), (2, [(0, 0)]),
               (4, [(0, 1), (1, 2), (2, 0)]),
               (3, [(0, 1)]), (2, [(0, 2)]), (17, []), (0, [])]
    for n, edges in invalid:
        try:
            canonical(n, edges)
        except ValueError:
            pass
        else:
            raise AssertionError("invalid tree accepted")
    m = manifest(10)
    assert m == manifest(10) and m["total"] == sum(REFERENCE[:10])
    return {"self_test": "pass", "reference_counts": observed,
            "total": sum(observed), "prufer_valid_labeled_trees": labeled,
            "permutation_checks": permuted, "invalid_controls": len(invalid)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--max-n", type=int, default=DEFAULT_N, choices=range(1, MAX_N+1))
    parser.add_argument("--format", choices=("manifest", "jsonl"), default="manifest")
    parser.add_argument("--self-test", action="store_true")
    args = parser.parse_args()
    if args.self_test:
        if not __debug__:
            parser.error("self-test requires assertions; do not use -O")
        print(json.dumps(self_test(), sort_keys=True))
    elif args.format == "manifest":
        print(json.dumps(manifest(args.max_n), sort_keys=True, indent=2))
    else:
        # Explicit opt-in; these are model graph encodings, not registry submissions.
        for n, classes in levels(args.max_n):
            for code in sorted(classes):
                print(compact({"schema": SCHEMA, "n": n, "hydrogen_count": 2*n+2,
                               "canonical": code, "evidence": "COMPUTED_GRAPH_ONLY"}))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
