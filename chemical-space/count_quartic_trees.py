#!/usr/bin/env python3
# SPDX-License-Identifier: 0BSD
"""Count finite quartic-tree classes by exact integer generating functions."""

import argparse
import json

MAX_N = 64
DEFAULT_N = 36
REFERENCE = (1, 1, 1, 2, 3, 5, 9, 18, 35, 75, 159, 355, 802, 1858, 4347, 10359)


def product(a, b, d):
    out = [0] * (d + 1)
    for i, x in enumerate(a[:d+1]):
        if x:
            for j, y in enumerate(b[:d+1-i]):
                out[i+j] += x*y
    return out


def substitute(a, k, d):
    return [a[i//k] if i % k == 0 and i//k < len(a) else 0 for i in range(d+1)]


def divide(a, d):
    out = []
    for x in a:
        q, r = divmod(x, d)
        if r:
            raise ArithmeticError("cycle-index coefficient not integral")
        out.append(q)
    return out


def multisets(a, d, max_k):
    """Truncated cycle-index polynomials for S_0,...,S_4; a has zero constant."""
    m0 = [1]+[0]*d
    m1 = a[:d+1]
    a2 = substitute(a, 2, d)
    aa = product(a, a, d)
    m2 = divide([x+y for x, y in zip(aa, a2)], 2)
    a3 = substitute(a, 3, d)
    aaa = product(aa, a, d)
    aa2 = product(a, a2, d)
    m3 = divide([x+3*y+2*z for x, y, z in zip(aaa, aa2, a3)], 6)
    if max_k == 3:
        return [m0, m1, m2, m3]
    if max_k != 4:
        raise ValueError("unsupported multiset order")
    a4 = substitute(a, 4, d)
    aaaa = product(aaa, a, d)
    aaa2 = product(aa, a2, d)
    a2a2 = product(a2, a2, d)
    aa3 = product(a, a3, d)
    m4 = divide([v+6*w+3*x+8*y+6*z
                 for v, w, x, y, z in zip(aaaa, aaa2, a2a2, aa3, a4)], 24)
    return [m0, m1, m2, m3, m4]


def class_counts(n):
    """Exact counts of unrooted trees of maximum degree four, sizes 1..n."""
    if type(n) is not int or not 1 <= n <= MAX_N:
        raise ValueError("size outside supported range")
    # A planted branch root has one implicit parent and at most three children.
    a = [0]*(n+1)
    for j in range(1, n+1):
        a[j] = sum(m[j-1] for m in multisets(a, j-1, 3))
    # V = vertex-rooted trees. E - directed E = -(A²-A(x²))/2 by dissymmetry.
    ms = multisets(a, n-1, 4)
    v = [0]+[sum(m[j] for m in ms) for j in range(n)]
    aa = product(a, a, n)
    a2 = substitute(a, 2, n)
    correction = divide([x-y for x, y in zip(aa, a2)], 2)
    u = [x-y for x, y in zip(v, correction)]
    if u[0] != 0 or any(x <= 0 for x in u[1:]):
        raise ArithmeticError("invalid class count")
    return u[1:]


def report(n):
    counts = class_counts(n)
    return {"schema": "quartic-tree-count-v1",
            "method": "cycle-index-dissymmetry",
            "scope": "constitutional acyclic saturated-carbon graph classes only",
            "max_n": n,
            "partitions": [{"n": j, "count": str(x)} for j, x in enumerate(counts, 1)],
            "total": str(sum(counts)),
            "enumerated_graph_records": 0,
            "released_candidate_records": 0,
            "counts_encoding": "decimal strings"}


def self_test():
    counts = class_counts(MAX_N)
    assert tuple(counts[:16]) == REFERENCE
    assert sum(counts[:16]) == 18030
    assert counts[34] == 493782952902
    assert counts[35] == 1295297588128
    # Truncation consistency: independently solve each prefix.
    for n in (1, 2, 7, 16, 35, 36, 48):
        assert class_counts(n) == counts[:n]
    for n in (0, 65, True):
        try:
            class_counts(n)
        except ValueError:
            pass
        else:
            raise AssertionError("size cap bypass")
    return {"self_test": "pass", "matched_reference_sizes": 16,
            "prefix_consistency_checks": 7, "n36": str(counts[35]),
            "n64": str(counts[63]), "invalid_controls": 3}


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--max-n", type=int, default=DEFAULT_N, choices=range(1, MAX_N+1))
    p.add_argument("--self-test", action="store_true")
    a = p.parse_args()
    if a.self_test:
        if not __debug__:
            p.error("self-test requires assertions; do not use -O")
        print(json.dumps(self_test(), sort_keys=True))
    else:
        print(json.dumps(report(a.max_n), sort_keys=True, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
