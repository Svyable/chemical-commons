# Open Chemical Space Commons

**Founding scope, 1 January 2027.** An open, source-linked registry of public chemical knowledge, built for public access and reproducible discovery. This broader track is separate from the cancer evidence ledger; it owns no candidate inventory and begins with zero newly disclosed molecular structures. Its objective is to improve discoverability and reduce avoidable duplicate claims through documented public disclosures, not to guarantee that every molecule or application is patent-free.

## What "all possible molecules" can mean

For a fixed finite alphabet of atom labels A and bond labels B (including no bond), and a maximum number N of vertices, define the universe as the union from n=1 through N of labelled undirected graphs with vertices 1,…,n, a label in A at each vertex, and a bond label in B on each unordered vertex pair. A chosen admissibility predicate and canonical equivalence relation define the actual chemical model; distinct graph encodings are not automatically distinct molecular entities.

There are at most |A|^n |B|^(n(n-1)/2) raw graphs at size n. Each bounded model is finite. The increasing union over unbounded n is countable, not a finite downloadable database. An unrestricted graph includes nonphysical structures; graph admissibility does not itself establish existence, stability, synthesizability, activity, safety, or a legally enabling disclosure. Charge, isotopes, stereochemistry, tautomers, mixtures, coordination and polymer models need separate explicitly versioned conventions. Completeness claims must name the model, equivalence, exclusions and size bound.

The formalization target is a reusable graph-enumeration correctness specification: soundness, completeness relative to the stated predicate, no duplicate canonical classes and exact finite bounds. The written counting argument above is elementary; no Lean theorem, validated chemical generator or coverage of physical reality is claimed here.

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

Zero newly enumerated structures and zero imported database rows. The manifest below is a bibliographic source index, not evidence that all sources have been downloaded or are legally redistributable. The next practical milestone is rights-aware identity and evidence matching against documented public records, with a small benign reference benchmark and independently verified duplicate/error controls.

## Initial identity pilot and scale target

[12 public reference identities](reference-identities.json) are recorded separately from the eight source catalogs. Five exact string/identifier controls passed: two known enantiomer pairs have the same formula and the same first InChIKey block but distinct full keys; glucose and fructose have the same formula but distinct connectivity; a repeated CID counts once; and missing keys do not imply equality. These are public observations, not 12 new molecules or patent findings. An InChIKey is a hash and a useful lookup key, not a proof of identity in every chemical model.

A trillion rights-cleared, model-valid unique records is an aspirational scale target, not a current count. At 50 bytes per explicit row, the raw lower planning estimate is 50 TB in decimal units; 100 bytes is 100 TB. Neither includes source evidence, indexing, compression costs or replica overhead. Prefer scoped, content-addressed partitions and reproducible manifests; count only released rows after validating canonical identity and deduplication. Keep these separate counters: public source catalogs, public reference identities, new model-generated candidates, independently reproduced records, experimental evidence, and claim-specific legal review. The actual current new-candidate count remains zero. Avoid reenumerating already published chemical space merely to inflate a total.
