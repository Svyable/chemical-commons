# Chemical Commons site

The public atlas at [Chemical Commons](https://svyable.github.io/chemical-commons/) serves this directory directly (no build or third-party assets).
The atlas data is generated from exact pinned original Python scripts at
bfce596eadfa30400c6e76ffb60a7dc47fd9cfe2. The generator emits counts through
64 as decimal strings and only 13 generic connectivity diagrams through
n=6. Counts through n=16 cross-check the existing bounded generator
(18,030 classes), not a released structure dataset. The viewer is not a
chemical design tool and cannot enumerate arbitrary structures.

Run these offline checks from the repository root:

```sh
python3 checks/generate_site_snapshot.py
node --test docs/model.test.mjs docs/molecular-model.test.mjs
# After serving docs/ locally, with Playwright Chromium installed:
BASE_URL=http://127.0.0.1:8000/ node docs/browser.test.mjs
```

The first command regenerates the static data in memory and requires exact
byte agreement. To deliberately update the snapshot, review the pinned
source changes and run with `--write`. The count-only tool remains bounded
at n=64 and the original generator remains bounded at n=16. No network
requests, clinical predictions, drug candidate claims, or legal clearance.

## Molecular observatory

The main page's `#molecules` section includes water (CID 962), methane (297),
ethanol (702), and caffeine (2519), with all graph atoms including hydrogen.
The source-linked IDs are public reference identities, not newly released
candidates; methane and ethanol were independently checked against indexed
PubChem identity pages. Water and caffeine also link the existing immutable
identity pilot (caffeine's heavy vertices match its InChI connectivity).
One SVG edge denotes connectivity, never bond multiplicity or a measured
distance. Positions are original **dimensionless schematic layouts**, not
experimental or computed conformers. Atom sizes and perspective are display
choices. The public PUG REST 3D records could not be retrieved in this release;
no coordinates from PubChem are represented as retrieved. See the official
[PubChem3D description](https://pubchem.ncbi.nlm.nih.gov/docs/pubchem3d).
No runtime external requests or new clinical, chemical-performance, or legal
inferences. The separate exact count atlas and hard graph caps are unchanged.
Use `?molecule=2519#molecules` to select caffeine, keyboard arrows, rotation
buttons, pointer drag, or the atom/edge selector; reset restores the starting
orientation. Unknown IDs fall back to water; an invalid manifest disables
the interactive panel and retains an explicitly labeled static water diagram.
