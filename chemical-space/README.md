# Chemical Commons: bounded chemical-space model

**Founding scope, 1 January 2027.** An open, source-linked registry of public chemical knowledge, built for public access and reproducible discovery. This broader track is separate from the cancer evidence ledger; it owns no candidate inventory and begins with zero newly disclosed molecular structures. Its objective is to improve discoverability and reduce avoidable duplicate claims through documented public disclosures, not to guarantee that every molecule or application is patent-free.

## What "all possible molecules" can mean

For a fixed finite alphabet of atom labels A and bond labels B (including no bond), and a maximum number N of vertices, define the universe as the union from n=1 through N of labelled undirected graphs with vertices 1,…,n, a label in A at each vertex, and a bond label in B on each unordered vertex pair. A chosen admissibility predicate and canonical equivalence relation define the actual chemical model; distinct graph encodings are not automatically distinct molecular entities.

There are at most |A|^n |B|^(n(n-1)/2) raw graphs at size n. Each bounded model is finite. The increasing union over unbounded n is countable, not a finite downloadable database. An unrestricted graph includes nonphysical structures; graph admissibility does not itself establish existence, stability, synthesizability, activity, safety, or a legally enabling disclosure. Charge, isotopes, stereochemistry, tautomers, mixtures, coordination and polymer models need separate explicitly versioned conventions. Completeness claims must name the model, equivalence, exclusions and size bound.

The formalization target is a reusable graph-enumeration correctness specification: soundness, completeness relative to the stated predicate, no duplicate canonical classes and exact finite bounds. The written counting argument above is elementary; no Lean theorem, chemically validated generator or coverage of physical reality is claimed here.

## Existing chemical space is enormous

The [source manifest](sources.json) indexes public sources, not molecules imported by this repository. Ruddigkeit et al. (2012) reported 166.4 billion structures in GDB-17 under specified atom and admissibility rules, while the Bern group's newer GDB-20 sampling effort reports about 12.09 billion unique structures from an estimated 32 trillion within its defined space. These are different scopes, not additive counts. GDB-17's published subset is smaller than the whole enumeration; none of these counts is a count of patent-free, experimentally observed, or therapeutically active compounds.

## Operational register

For every eventual public record, keep: exact source and release/version, stable structure identifier and representation version when rights permit, primary publication or patent document and public availability date, a provenance/rights receipt, identity-vs-similarity label, evidence type, and correction history. Separate these classifications:

- Publicly described: source verified; no patent consequence inferred.
- Computed structure: graph or model result only, not experimental evidence.
- Characterized: backed by primary experimental evidence with explicit scope.
- Prior-art candidate: exact relevant source passage and date identified; applicability needs legal review.
- Counsel-reviewed: claim- and jurisdiction-specific assessment, never a blanket freedom-to-operate badge.

Do not publish private collaborator data, copyrighted/restricted datasets, indiscriminate hazardous compound lists, synthesis instructions or unvalidated efficacy claims. Ingest public source indexes first, preserve license-per-record boundaries and produce versioned reproducible evidence. An independent chemical/scientific review and appropriate qualified legal review should precede any newly generated structures being published as intended defensive disclosures. No undisclosed candidate work is required to begin.

## Patent scope boundary

In the US, anticipation ordinarily requires all elements of a claim in an earlier available disclosure; operability and enablement matter and efficacy proof is not always required. Europe also assesses the technical teaching's enablement. Thus neither listing an immense graph space, asserting a generic family, nor attaching CC0 to a data dump automatically invalidates later patents. Even when a composition is known, genuinely new eligible uses, formulations, manufacturing inventions, and earlier patent rights can remain. There is no automatic funding or freedom-to-operate guarantee. See [USPTO MPEP 2121](https://www.uspto.gov/web/offices/pac/mpep/s2121.html), [MPEP 2131](https://www.uspto.gov/web/offices/pac/mpep/s2131.html), and [EPO Guidelines G-IV 2](https://www.epo.org/en/legal/guidelines-epc/2026/g_iv_2.html). This is a research design, not legal advice.

For appropriate new public data, aim for permissive licensing on original material; separately confirm every imported dataset's rights. An open data license is not a patent license, and this document is not a binding patent pledge. Use [versioned archival records](https://support.zenodo.org/help/en-gb/1-upload-deposit/97-what-is-doi-versioning) and content hashes for durability; no DOI deposit has been made.

## First release

Zero newly released structure records and zero imported database rows. The manifest below is a bibliographic source index, not evidence that all sources have been downloaded or are legally redistributable. The next practical milestone is rights-aware identity and evidence matching against documented public records, with a small benign reference benchmark and independently verified duplicate/error controls.

## Initial identity pilot and scale target

[12 public reference identities](reference-identities.json) are recorded separately from the eight source catalogs. Five exact string/identifier controls passed: two known enantiomer pairs have the same formula and the same first InChIKey block but distinct full keys; glucose and fructose have the same formula but distinct connectivity; a repeated CID counts once; and missing keys do not imply equality. These are public observations, not 12 new molecules or patent findings. An InChIKey is a hash and a useful lookup key, not a proof of identity in every chemical model.

A trillion rights-cleared, model-valid unique records is an aspirational scale target, not a current count. At 50 bytes per explicit row, the raw lower planning estimate is 50 TB in decimal units; 100 bytes is 100 TB. Neither includes source evidence, indexing, compression costs or replica overhead. Prefer scoped, content-addressed partitions and reproducible manifests; count only released rows after validating canonical identity and deduplication. Keep these separate counters: public source catalogs, public reference identities, new model-generated candidates, independently reproduced records, experimental evidence, and claim-specific legal review. The actual current new-candidate count remains zero. Avoid reenumerating already published chemical space merely to inflate a total.

## Bounded quartic-tree generator

The [offline generator](generate_quartic_trees.py) implements one very small exact
graph model: finite connected acyclic simple graphs with n vertices and maximum
degree four, representing constitutional saturated-carbon skeleton classes with
implicit hydrogen count 2n+2. **Default n ≤ 10, enforced hard cap n ≤ 16.**
It uses only the Python standard library and performs no network operations.
This is graph enumeration, not a physical-validity filter, drug discovery,
experimental characterization, stereochemical enumeration, or patent screening.

```sh
python3 chemical-space/generate_quartic_trees.py --self-test
python3 chemical-space/generate_quartic_trees.py --max-n 10
# Explicit local opt-in, tiny example only:
python3 chemical-space/generate_quartic_trees.py --max-n 4 --format jsonl
```

The default output is a manifest with each size's class count and SHA256 of
its lexicographically sorted canonical codes, ASCII with a final LF on each
line. JSONL is optional and contains only graph encodings, not evidence or
candidate records. No generated structures or output datasets are committed.
Neither command uploads anything or modifies the cancer ledger.

### Why the algorithm is complete within this model

Start with the single vertex. Every larger nonempty finite tree has a leaf;
deleting one gives a smaller connected tree whose maximum degree is still at
most four, and its former neighbor has degree at most three. Conversely,
adjoining one leaf at any vertex of degree below four preserves the model.
Consequently, leaf extension of one representative of every smaller class
covers every larger class by induction. No general chemical graph class or
unbounded physical space is included.

Repeated removal of all terminal leaves selects the invariant one-vertex
center or the invariant two-vertex central edge. A rooted subtree is encoded
as parentheses surrounding the lexicographically sorted encodings of its
children. Induction on the subtree size proves equality exactly when rooted
trees are isomorphic: the sorted child codes are the same multiset, and
matched children are recursively isomorphic. The vertex-centered key begins
with V and its rooted code; the edge-centered key begins with E and the two
sorted rooted half-tree codes. Parentheses make the concatenation uniquely
parseable. Center preservation and the rooted argument prove that this key
is equal exactly on the same unrooted tree class. The generator keeps exactly
one representative per key. The degree sum is 2(n−1), so implicit hydrogens
sum to 4n−2(n−1)=2n+2.

This is an elementary mathematical proof sketch, not a Lean kernel receipt.
The SHA256 manifest is a reproducibility fingerprint, not the isomorphism
decider; deduplication uses full canonical strings.

### Acceptance and prior art

The counts for sizes 1 through 16 agree with the classical quartic-tree/alkane
sequence [OEIS A000602](https://oeis.org/A000602) and the historical enumeration
discussed by [Rains and Sloane, On Cayley's Enumeration of Alkanes (or 4-Valent
Trees)](https://ftp.gwdg.de/pub/misc/EMIS/journals/JIS/cayley.html).
Observed per-size counts: 1, 1, 1, 2, 3, 5, 9, 18, 35, 75, 159, 355, 802,
1858, 4347, 10359. Total 150 through size 10 and 18,030 through size 16.
These are long-known class counts, not newly discovered molecules.

The exact self-test independently generates all labeled trees through n=7
using Prüfer sequences, rejects degree above four, compares the center code
with a separate all-root code and checks the class sets coincide. Local
controls passed: 18,026 admissible labeled trees, 264 random relabelings
(fixed seed), eight invalid graph/size inputs, all 16 reference counts, and
deterministic manifest repetition. The actual CLI also produced the expected
manifest counts and rejected size 17, and its tiny JSONL output had five
unique codes through n=4. No claim of independent chemical validation,
scientific novelty, actual experimental evidence, or legal consequence is made.

Generator source: original code, 0BSD (SPDX header). Reference counts and
historical attribution are sourced factual mathematics; no external dataset
has been copied. Future scope changes, e.g. cycles, atom labels, charges,
multiple bonds or stereochemistry, require separate safety, scientific and
identity-model review; the current program deliberately refuses those inputs.

### Count-only extension (no graph records emitted)

The [exact count utility](count_quartic_trees.py) has default maximum size 36
and a separate hard cap of 64. It never constructs or exports individual
graph encodings. The graph-generator cap above remains 16.

```sh
python3 chemical-space/count_quartic_trees.py --self-test
python3 chemical-space/count_quartic_trees.py --max-n 36
```

Let A(x) count a planted carbon branch, whose root has a reserved parent
edge, hence at most three children. Let M_k(A) denote the ordinary
generating function for unordered multisets of k such branches. The
cycle-index formulas below are classical; put A_j = A(x^j):

- M_0 = 1, M_1 = A.
- M_2 = (A² + A_2)/2.
- M_3 = (A³ + 3AA_2 + 2A_3)/6.
- M_4 = (A⁴ + 6A²A_2 + 3A_2² + 8AA_3 + 6A_4)/24.

Thus A = x sum_{k=0}³ M_k(A); multiplication by x makes each coefficient
depend only on earlier coefficients. A vertex-rooted tree instead has
up to four branches, giving V = x sum_{k=0}⁴ M_k(A). An undirected
edge-rooted tree consists of an unordered pair of planted branches
(M_2), and a directed edge-rooted tree consists of an ordered pair (A²).
Tree dissymmetry gives U = V + M_2 − A² = V − (A² − A_2)/2.
This is the generating-function count of the same graph classes above,
not a new enumeration of molecular structures. See the classical sources
[Rains–Sloane](https://ftp.gwdg.de/pub/misc/EMIS/journals/JIS/cayley.html)
and [OEIS A000602](https://oeis.org/A000602).

The implementation uses exact integer coefficient arithmetic, checking
every division's remainder. The first 16 counts match the actual
generator output. At exactly 36 carbon vertices the count is
**1,295,297,588,128**; the total through size 36 is **2,095,006,768,949**.
These are mathematically counted graph classes, not emitted, imported,
characterized, novel, or rights-cleared records. The count-only JSON uses
decimal strings to avoid losing precision in common JSON consumers.
The size 64 cap is a deliberate finite computation limit, not a
chemical or physical bound.

Both utilities pass standard-library self-tests locally; the count-only
test additionally checks seven independently recomputed prefixes, size
35 and 36 reference counts, all 16 generator-model reference counts,
and three invalid sizes. The existing registry metadata workflow is
extended with a distinct self-test step; the prior registry step remains
unchanged. No hosted result is asserted before it actually runs.
