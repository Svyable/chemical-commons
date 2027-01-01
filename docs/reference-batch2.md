# Educational reference molecules — batch 2

Thirteen additional identities (190 atoms, 187 adjacency edges, 109 heavy
edges). These are actual public educational references, not new molecules,
drug candidates, therapeutic or safety claims. All drawings are **schematic,
dimensionless**, not conformers. None earns an experimental-geometry label.
The first batch remains the geometry source.

- Cytosine, CID [597](https://pubchem.ncbi.nlm.nih.gov/compound/597), [NIST 71307](https://webbook.nist.gov/cgi/cbook.cgi?ID=C71307), exact key `OPTASPLRGRRNAP-UHFFFAOYSA-N`.
- Thymine, CID [1135](https://pubchem.ncbi.nlm.nih.gov/compound/1135), [NIST 65714](https://webbook.nist.gov/cgi/cbook.cgi?ID=C65714), exact key `RWQNBRDOKXIBIV-UHFFFAOYSA-N`.
- Adenine, CID [190](https://pubchem.ncbi.nlm.nih.gov/compound/190), [NIST 73245](https://webbook.nist.gov/cgi/cbook.cgi?ID=C73245), exact key `GFFGJBXGBJISGV-UHFFFAOYSA-N`.
- Guanine, CID [135398634](https://pubchem.ncbi.nlm.nih.gov/compound/135398634), [NIST 73405](https://webbook.nist.gov/cgi/cbook.cgi?ID=C73405), exact key `UYTPUPDQBNUYGX-UHFFFAOYSA-N`.
- Erythritol, CID [222285](https://pubchem.ncbi.nlm.nih.gov/compound/222285), [NIST 149326](https://webbook.nist.gov/cgi/cbook.cgi?ID=C149326), exact key `UNXHWFMMPAWVPI-ZXZARUISSA-N`.
- Glycolic acid, CID [757](https://pubchem.ncbi.nlm.nih.gov/compound/757), [NIST 79141](https://webbook.nist.gov/cgi/cbook.cgi?ID=C79141), exact key `AEMRFAOFKBGASW-UHFFFAOYSA-N`.
- Pyruvic acid, CID [1060](https://pubchem.ncbi.nlm.nih.gov/compound/1060), [NIST 127173](https://webbook.nist.gov/cgi/cbook.cgi?ID=C127173), exact key `LCTONWCANYUPML-UHFFFAOYSA-N`.
- Creatinine, CID [588](https://pubchem.ncbi.nlm.nih.gov/compound/588), [NIST 60275](https://webbook.nist.gov/cgi/cbook.cgi?ID=C60275), exact key `DDRJAANPRJIHGJ-UHFFFAOYSA-N`.
- Creatine, CID [586](https://pubchem.ncbi.nlm.nih.gov/compound/586), [NIST 57001](https://webbook.nist.gov/cgi/cbook.cgi?ID=C57001), exact key `CVSVTCORWBXHQV-UHFFFAOYSA-N`.
- Beta-alanine, CID [239](https://pubchem.ncbi.nlm.nih.gov/compound/239), [NIST 107959](https://webbook.nist.gov/cgi/cbook.cgi?ID=C107959), exact key `UCMIRNVEIXFBKS-UHFFFAOYSA-N`.
- Malic acid (stereo unspecified), CID [525](https://pubchem.ncbi.nlm.nih.gov/compound/525), [NIST 6915157](https://webbook.nist.gov/cgi/cbook.cgi?ID=C6915157), exact key `BJEPYKJPYRNKOW-UHFFFAOYSA-N`.
- Allantoin (stereo unspecified), CID [204](https://pubchem.ncbi.nlm.nih.gov/compound/204), [NIST 97596](https://webbook.nist.gov/cgi/cbook.cgi?ID=C97596), exact key `POJWUDADGALRAB-UHFFFAOYSA-N`.
- Uric acid, CID [1175](https://pubchem.ncbi.nlm.nih.gov/compound/1175), [NIST 69932](https://webbook.nist.gov/cgi/cbook.cgi?ID=C69932), exact key `LEHOTFFKMJEONL-UHFFFAOYSA-N`.

NIST Chemistry WebBook SRD 69 exact Standard InChI and key observed
2027-01-01, with the indexed public PubChem computed descriptor records
cross-checked. The raw PubChem interactive endpoint was CAPTCHA-blocked;
no CAPTCHA was bypassed, and no PubChem coordinates are claimed retrieved.
The exact heavy adjacency is checked against the independently parsed c
layer. Hydrogen assignments are conventional neutral structural diagrams;
bond order, tautomer state, stereo and charge are not rendered. Malic acid
and allantoin are explicitly stereochemically unspecified source identities;
erythritol retains the source stereochemical key but does not render stereo.

**Excluded:** [NIST xylitol](https://webbook.nist.gov/cgi/cbook.cgi?ID=C87990)
reports `HEBKCHPVOIAQTA-SCDXWVJYSA-N` but the indexed current
[PubChem CID 6912](https://pubchem.ncbi.nlm.nih.gov/compound/HEBKCHPVOIAQTA-SCDXWVJYSA-N)
computed descriptor reports `HEBKCHPVOIAQTA-NGQZWQHPSA-N` and an
unspecified stereochemical entry. This is a scope discrepancy between
record representations; no error or intent is alleged. It is excluded until
the identity and stereochemical scope can be reconciled. Sugar names alone
do not establish a unique molecular form.

Run `node --test docs/molecular-reference-batch2.test.mjs`. This uses the
batch-1 drawing factory and exact offline validators, reusing the source
format rather than introducing a second catalog schema. The factual
observations remain credited to the sources, and original schematic data
and code are 0BSD. No blanket upstream data-license claim.

The candidate viewer integration appends these 13 records to the prior 19,
for 32 distinct public identities and six enabled reference geometries.
No deployed count is claimed before the normal repository gates.
