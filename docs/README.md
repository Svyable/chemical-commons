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
node --test docs/model.test.mjs docs/molecular-model.test.mjs docs/quantum-model.test.mjs docs/quantum-surface.test.mjs docs/quantum-spacetime.test.mjs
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
distance. The optional schematic mode uses original **dimensionless layouts**. Water,
methane and ethanol also offer NIST CCCBDB Release 22 experimental-geometry
reference positions as tabulated, derived from experimental geometry data,
not direct atom images. Caffeine remains schematic only. Atom sizes, zoom,
and perspective are display choices; the three geometries use different
normalized view scales. The public PUG REST 3D records could not be retrieved in this release;
no coordinates from PubChem are represented as retrieved. See the official
[PubChem3D description](https://pubchem.ncbi.nlm.nih.gov/docs/pubchem3d).
A bond readout in reference mode computes the Cartesian distance in Å from
rounded coordinates, validated against all 14 corresponding NIST matrix
entries. Source links: [water](https://cccbdb.nist.gov/expgeom2x.asp?casno=7732185),
[methane](https://cccbdb.nist.gov/expgeom2x.asp?casno=74828),
[ethanol](https://cccbdb.nist.gov/expgeom2x.asp?casno=64175). Ethanol atom labels
are mapped explicitly: graph vertices 1–9 correspond to NIST C1, C2, O3,
H5, H6, H7, H8, H9, H4. NIST's internal-coordinate list gives C1–H5 1.088
and C1–H6 1.098 Å, whereas its Cartesian rows and distance matrix give
1.0980 and 1.0880 respectively; we use the latter and retain the discrepancy.
No source correction or inferred error in the original paper. A reference
mode deep link includes `geometry=reference`; `geometry=schematic` suppresses
all physical distances. No runtime external requests or new clinical, chemical-performance, or legal
inferences. The separate exact count atlas and hard graph caps are unchanged.
Use `?molecule=2519#molecules` to select caffeine, keyboard arrows, rotation
buttons, pointer drag, or the atom/edge selector; reset restores the starting
orientation. Unknown IDs fall back to water; an invalid manifest disables
the interactive panel and retains an explicitly labeled static water diagram.

## Quantum observatory

The `#quantum` panel is the Z=1 Coulomb hydrogen Schrödinger model, all 14
complex basis eigenfunctions for principal quantum numbers 1, 2, 3 and a
normalized coherent 1s + 2p(m=+1) mixture. Coordinates are in Bohr-radius
units; ψ̃=a₀³⁄²ψ and |ψ̃|² integrates to one over dimensionless volume. The
cloud samples the field on a deterministic finite Cartesian grid and uses
nonlinear brightness relative to a fixed per-state sampled density scale;
the two-state mixture uses a triangle-inequality cap. Slices are planes
through the nucleus. Neither display constitutes observations, electron
trajectories, a full molecular electronic structure, or a physical color.
The chosen finite view radius omits the distant tails. In a stationary
state global phase changes only the hue, not the probability density.
The mixture's dial represents the relative phase (E₂−E₁)t/ħ; it is not
elapsed laboratory time. Playback pauses offscreen or for reduced motion;
keyboard and pointer rotation, manual phase scrub and deep links are local.
The formulas are the classical normalized hydrogen radial functions and
complex spherical harmonics with a fixed phase convention. See
[Fitzpatrick](https://phys.libretexts.org/Bookshelves/Quantum_Mechanics/Introductory_Quantum_Mechanics_(Fitzpatrick)/08%3A_Central_Potentials/8.03%3A_Hydrogen_Atom)
and [OpenStax](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_III_-_Optics_and_Modern_Physics/8%3A_Atomic_Structure/8.02%3A_The_Hydrogen_Atom).
No source code or figures copied. Native numerical tests cover nodes,
azimuthal symmetry, stationary phase invariance, interference periodicity,
and controlled three-dimensional normalization quadrature (radius 75a₀,
500 radial Simpson steps, 24 cos-polar Simpson steps, 12 azimuth samples,
tolerance 0.002). These are numerical regressions of the formulas, not an
independent proof of the Schrödinger equation or an experimental validation.

### Constant-density surfaces

The default orbital view is a phase-colored isodensity surface. For each
stationary complex basis state, its density is axisymmetric: sample
|ψ̃(s,0,z)|² on a finite meridional grid, subdivide its cells into triangles,
bisect each crossed edge at the selected threshold (1–80% of the fixed
sampled peak), and revolve the resulting segments around the z axis.
Thus the nonzero-level 2p m=±1 surface is toroidal, with a genuine axial
hole, not a fitted decorative torus. Different level contours need not
enclose equal probability. The 1s sphere and the 2s inner/outer shells
are independent shape controls; all 14 basis meshes' edge/vertex
densities are numerically checked. Meshes are approximate sampled
surfaces with fitted rendering scale, clipped if the sampled boundary
intersects the chosen level; not rigorous complete level sets or electron
paths. Shading is illustrative lighting; phase hue is the actual complex
argument. A coherent two-state mixture is not axisymmetric, so surface
modes are disabled for it while existing cloud/slice modes remain.
`?orbital=2p%3A1&qview=phase-surface&qlevel=55#quantum` is a shareable
state and level link.

### Spacetime snapshots and coherent interference

Spacetime mode presents the actual three-dimensional analytic field as a
phase-colored cloud plus synchronized projections at three sampled times.
The fourth coordinate is time, not an additional spatial dimension.
The dimensionless clock is τ=Ry·t/ħ, with Eₙ/Ry=−1/n². For an eigenstate
the cycle phase is τ/n²; only global hue changes, while |ψ̃|² is time
independent. For the coherent 1s+2p(m=+1) state the energy gap is 3Ry/4,
so θ=3τ/4; a common 1s phase is removed for display and the relative
phase evolves. Hue is the argument modulo 2π, undefined at zero amplitude.
Each snapshot uses the same camera and fixed per-state density scale.
The point locations are fixed deterministic subcell field samples, not
observed electrons or linked particle trajectories; thumbnails use fewer
samples. A fixed world-space analytic detector integrates x>0, independent
of camera rotation. In the coherent mixture the interference term is
−(x cos θ+y sin θ)exp(−3ρ/2)/(8π). Its integral on x>0 is
−(4/27)cos θ, using the hemispherical angular factor π and radial
integral 3!/(3/2)^4. Thus P(x>0)=1/2−(4/27)cos θ, ranging from
19/54 to 35/54. The ideal incoherent equal mixture has exactly 1/2.
Neither bar suggests a laboratory detector measurement. Native tests
check independent hemispherical quadrature, the coherent density's
world-frame rotation, stationary phase invariance, and the physical clock.
`?orbital=mix&qview=spacetime#quantum` opens the coherent case.
