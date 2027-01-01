#!/usr/bin/env python3
# SPDX-License-Identifier: 0BSD
"""Validate public research metadata, not rights, molecule activity, or clinical evidence."""
import argparse
import copy
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCOPE = "Research hypotheses and evidence; not clinical recommendations"
DISPOSITIONS = {
    "PROPOSED": {"hypothesis", "inconclusive", "negative", "retired", "corrected"},
    "COMPUTATIONAL": {"computational-only", "inconclusive", "negative", "retired", "corrected"},
    "INDEPENDENTLY_REPRODUCED": {"reproduced-computation", "inconclusive", "negative", "retired", "corrected"},
    "EXPERIMENTAL_EVIDENCE": {"experimental-evidence-only", "inconclusive", "negative", "retired", "corrected"},
}
NEEDED = {
    "COMPUTATIONAL": "computational_result",
    "INDEPENDENTLY_REPRODUCED": "independent_computational_reproduction",
    "EXPERIMENTAL_EVIDENCE": "experimental_observation",
}
SCOPES = {"hypothesis", "published_reference", "computational_result",
          "independent_computational_reproduction", "experimental_observation",
          "negative_result", "correction"}
FIELDS = {"id", "description", "scientific_scope", "evidence_tier", "sources",
          "rights", "uncertainty", "limitations", "disposition"}
RIGHTS = {"release_status", "provenance_review", "public_data_license_or_terms",
          "structure_release"}
SOURCE = {"reference", "version", "attribution", "evidence_scope"}

def nonempty(x):
    return isinstance(x, str) and bool(x.strip())

def require(condition, message):
    if not condition:
        raise ValueError(message)

def validate(doc):
    require(isinstance(doc, dict) and set(doc) == {"schema_version", "scope", "records"},
            "invalid registry shape")
    require(type(doc["schema_version"]) is int and doc["schema_version"] == 1,
            "unsupported schema version")
    require(doc["scope"] == SCOPE and isinstance(doc["records"], list), "invalid scope or records")
    seen = set()
    for r in doc["records"]:
        require(isinstance(r, dict) and FIELDS <= set(r) <= FIELDS | {"public_identifiers"},
                "invalid record fields")
        ident = r["id"]
        require(isinstance(ident, str) and re.fullmatch(r"OCR-[0-9]{4,}", ident) is not None,
                "invalid record ID")
        require(ident not in seen, "duplicate record ID")
        seen.add(ident)
        for k in ("description", "scientific_scope", "uncertainty"):
            require(nonempty(r[k]), f"{ident}: {k} missing")
        require(isinstance(r["limitations"], list) and bool(r["limitations"]) and
                all(nonempty(x) for x in r["limitations"]), f"{ident}: limitations missing")
        if "public_identifiers" in r:
            ids = r["public_identifiers"]
            require(isinstance(ids, list) and all(nonempty(x) for x in ids)
                    and len(ids) == len(set(ids)), f"{ident}: invalid public identifiers")
        tier = r["evidence_tier"]
        require(isinstance(tier, str) and tier in DISPOSITIONS and
                isinstance(r["disposition"], str) and r["disposition"] in DISPOSITIONS[tier],
                f"{ident}: evidence tier and disposition mismatch")
        require(isinstance(r["sources"], list) and bool(r["sources"]), f"{ident}: missing source")
        kinds = set()
        for s in r["sources"]:
            require(isinstance(s, dict) and set(s) == SOURCE and all(nonempty(s[k]) for k in SOURCE)
                    and s["evidence_scope"] in SCOPES, f"{ident}: invalid source")
            kinds.add(s["evidence_scope"])
        require(tier not in NEEDED or NEEDED[tier] in kinds, f"{ident}: evidence source missing")
        a = r["rights"]
        require(isinstance(a, dict) and set(a) == RIGHTS and all(nonempty(a[k]) for k in RIGHTS),
                f"{ident}: rights metadata missing")
        require(a["release_status"] == "rights-reviewed-public-metadata" and
                a["structure_release"] in {"no-new-structure-published", "separately-rights-cleared-public-record"},
                f"{ident}: release status invalid")
    return len(seen)

def read_json(path):
    def no_duplicates(items):
        d = {}
        for k, v in items:
            require(k not in d, "duplicate JSON key")
            d[k] = v
        return d
    return json.loads(path.read_text(encoding="utf-8"), object_pairs_hook=no_duplicates)

def self_test():
    # Synthetic metadata, no compounds or experimental data.
    sample = {"id":"OCR-0001","description":"Synthetic metadata fixture","scientific_scope":"hypothesis only",
              "evidence_tier":"PROPOSED","sources":[{"reference":"synthetic","version":"fixture-1",
              "attribution":"test fixture","evidence_scope":"hypothesis"}],
              "rights":{"release_status":"rights-reviewed-public-metadata","provenance_review":"synthetic fixture",
              "public_data_license_or_terms":"test fixture only","structure_release":"no-new-structure-published"},
              "uncertainty":"no measurements","limitations":["not empirical"],"disposition":"hypothesis"}
    fixture = {"schema_version":1,"scope":SCOPE,"records":[sample]}
    require(validate(fixture) == 1 and validate({"schema_version":1,"scope":SCOPE,"records":[]}) == 0,
            "positive control failed")
    mutations = [
        lambda d: d["records"].append(copy.deepcopy(sample)),
        lambda d: d["records"][0].update(evidence_tier="EXPERIMENTAL_EVIDENCE", disposition="experimental-evidence-only"),
        lambda d: d["records"][0].update(evidence_tier="COMPUTATIONAL", disposition="computational-only"),
        lambda d: d["records"][0].update(evidence_tier="INDEPENDENTLY_REPRODUCED", disposition="reproduced-computation"),
        lambda d: d["records"][0]["rights"].update(release_status="unknown"),
        lambda d: d["records"][0].update(uncertainty=""),
        lambda d: d["records"][0].update(disposition="clinical-efficacy"),
        lambda d: d["records"][0].pop("sources"),
        lambda d: d["records"][0].update(molecule_structure="not-a-public-metadata-field"),
        lambda d: d["records"][0].update(public_identifiers=["same","same"]),
        lambda d: d.update(scope="clinical advice"),
    ]
    for index, mutate in enumerate(mutations):
        bad = copy.deepcopy(fixture)
        mutate(bad)
        try:
            validate(bad)
        except ValueError:
            continue
        raise ValueError(f"negative control {index} was accepted")
    return len(mutations)

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--self-test", action="store_true")
    args = ap.parse_args()
    if args.self_test:
        print(f"2 positive and {self_test()} adversarial metadata controls passed")
    doc = read_json(ROOT / "registry" / "records.json")
    # Parse the actual public schema; this script is an additional policy checker,
    # not a complete implementation of JSON Schema.
    read_json(ROOT / "registry" / "schema.json")
    print(f"{validate(doc)} public metadata records; no scientific or legal validation performed")

if __name__ == "__main__":
    main()
