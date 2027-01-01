# Chemical Commons public evidence registry (v1)

`records.json` starts empty. The original cancer-research evidence schema and `OCR-` identifiers are retained for compatibility; the project rename does not redefine existing records, evidence tiers or release permissions. Add a public metadata record only after actual rights and provenance review. `schema.json` describes record fields; `python3 checks/verify_registry.py --self-test` exercises an additional policy checker. A successful check means the metadata is internally consistent, not that a right, license, experimental claim, or clinical benefit has been independently verified.

No new chemical structures or patient data belong in this metadata file. Public identifiers may link to rights-cleared reference records. A future structure release is a separate, deliberately reviewed publication action. Each released data record carries its applicable license or terms; never relicense third-party scientific content without rights. Original checker code is licensed under `LICENSE-CODE`.

The registry is not a list of approved or effective drugs. Evidence tiers and dispositions must remain distinct, and computational, negative, inconclusive or retired findings may not be presented as clinical evidence.
