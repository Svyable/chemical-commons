# Educational reference molecules — batch 1

Fifteen distinct public identities, 167 atoms, 157 adjacency edges, of which
91 connect heavy atoms. This is a source-reviewed reference dataset, not a
collection of newly discovered molecules, drug candidates, chemical safety
recommendations, or generated structures.

## Evidence

- Identity and heavy connectivity: [NIST Chemistry WebBook, SRD 69](https://webbook.nist.gov/chemistry/),
  individual CAS-addressed records observed 2027-01-01. The exact Standard InChI and key
  are retained per row. Public PubChem indexed identity pages cross-check CIDs.
  Direct PubChem record and coordinate retrieval was blocked; no CAPTCHA was
  bypassed and no PubChem conformer is represented as retrieved.
- Each InChI c layer is independently parsed by a deliberately narrow parser;
  it is compared with explicit adjacency in the data. The neutral hydrogen
  representation is a conventional drawing choice for mobile-hydrogen groups.
  The drawing does not specify bond orders, charge state in solution, tautomer
  equilibrium or stereochemistry.
- Three [NIST CCCBDB Release 22](https://cccbdb.nist.gov/) reference geometries are
  small factual coordinate transcriptions, not computed or optimized by this
  project. All reference distances are checked within 0.00025 Å for table
  rounding. Nitrogen and oxygen use Huber & Herzberg (1979), urea uses Godfrey,
  Brown & Hunter (1997). A fourth source table (CO2) is preserved as pending
  because it omits a DOI; the current geometry schema requires one.
- The original dimensionless drawings are independent of those reference
  coordinates. The other references have no enabled geometry. For fumaric
  acid the source identity includes stereochemistry but the schematic
  explicitly does not render it.
- The NIST and PubChem identity pages differed in the stereochemical InChIKey
  for the inspected alanine record; it is excluded here pending reconciliation.
  No inference of error or intent is made.

| CID | Molecule | Formula | Identity evidence | Reference geometry |
|---|---|---|---|---|
| [947](https://pubchem.ncbi.nlm.nih.gov/compound/947) | Nitrogen | N2 | [NIST](https://webbook.nist.gov/cgi/cbook.cgi?ID=C7727379) | [CCCBDB](https://cccbdb.nist.gov/expgeom2x.asp?casno=7727379) |
| [977](https://pubchem.ncbi.nlm.nih.gov/compound/977) | Oxygen | O2 | [NIST](https://webbook.nist.gov/cgi/cbook.cgi?ID=C7782447) | [CCCBDB](https://cccbdb.nist.gov/expgeom2x.asp?casno=7782447) |
| [280](https://pubchem.ncbi.nlm.nih.gov/compound/280) | Carbon dioxide | CO2 | [NIST](https://webbook.nist.gov/cgi/cbook.cgi?ID=C124389) | [source only](https://cccbdb.nist.gov/expgeom2x.asp?casno=124389); pending DOI-free schema |
| [750](https://pubchem.ncbi.nlm.nih.gov/compound/750) | Glycine | C2H5NO2 | [NIST](https://webbook.nist.gov/cgi/cbook.cgi?ID=C56406) | Not enabled |
| [753](https://pubchem.ncbi.nlm.nih.gov/compound/753) | Glycerol | C3H8O3 | [NIST](https://webbook.nist.gov/cgi/cbook.cgi?ID=C56815) | Not enabled |
| [1176](https://pubchem.ncbi.nlm.nih.gov/compound/1176) | Urea | CH4N2O | [NIST](https://webbook.nist.gov/cgi/cbook.cgi?ID=C57136) | [CCCBDB](https://cccbdb.nist.gov/expgeom2x.asp?casno=57136) |
| [311](https://pubchem.ncbi.nlm.nih.gov/compound/311) | Citric acid | C6H8O7 | [NIST](https://webbook.nist.gov/cgi/cbook.cgi?ID=C77929) | Not enabled |
| [176](https://pubchem.ncbi.nlm.nih.gov/compound/176) | Acetic acid | C2H4O2 | [NIST](https://webbook.nist.gov/cgi/cbook.cgi?ID=C64197) | Not enabled |
| [936](https://pubchem.ncbi.nlm.nih.gov/compound/936) | Nicotinamide | C6H6N2O | [NIST](https://webbook.nist.gov/cgi/cbook.cgi?ID=C98920) | Not enabled |
| [938](https://pubchem.ncbi.nlm.nih.gov/compound/938) | Nicotinic acid | C6H5NO2 | [NIST](https://webbook.nist.gov/cgi/cbook.cgi?ID=C59676) | Not enabled |
| [1174](https://pubchem.ncbi.nlm.nih.gov/compound/1174) | Uracil | C4H4N2O2 | [NIST](https://webbook.nist.gov/cgi/cbook.cgi?ID=C66228) | Not enabled |
| [1110](https://pubchem.ncbi.nlm.nih.gov/compound/1110) | Succinic acid | C4H6O4 | [NIST](https://webbook.nist.gov/cgi/cbook.cgi?ID=C110156) | Not enabled |
| [867](https://pubchem.ncbi.nlm.nih.gov/compound/867) | Malonic acid | C3H4O4 | [NIST](https://webbook.nist.gov/cgi/cbook.cgi?ID=C141822) | Not enabled |
| [444972](https://pubchem.ncbi.nlm.nih.gov/compound/444972) | Fumaric acid | C4H4O4 | [NIST](https://webbook.nist.gov/cgi/cbook.cgi?ID=C110178) | Not enabled |
| [5429](https://pubchem.ncbi.nlm.nih.gov/compound/5429) | Theobromine | C7H8N4O2 | [NIST](https://webbook.nist.gov/cgi/cbook.cgi?ID=C83670) | Not enabled |

The module, original schematic layout algorithm, and tests are 0BSD. The
source records are attributed factual observations; no blanket license or
rights claim is made for upstream databases or publications.

## Reproduction and integration

`node --test docs/molecular-reference-batch1.test.mjs` uses the existing
geometry-aware model from PR #5. It checks exact identity keys and counts,
source links, heavy connectivity, reference geometry, projection, and
deliberate malformed-record controls without network requests.

For viewer integration, append the default export from
`molecular-reference-batch1.mjs` after the four existing records, retain
existing ordering/deep links, and extend existing tests to 19 records.
The separate orbital interface is not a dependency. The expansion adds
15 references and three enabled experimental-reference geometries; with
the original four and the three from PR #5, that gives 19 references and
six enabled geometries if integrated. No count is represented as deployed
by this source-only batch.
