"""
CDE Personal Finance source ingestion script.

Downloads, hashes, and validates the 13 CDE PFCG documents registered in
source-register.yaml, writing a JSON manifest of results.

Usage:
    python ingest_cde_pf_sources.py [--dest PATH] [--verify-only]

Dependencies: requests, hashlib (stdlib)
Optional:  pypdf (PDF extraction), python-docx (DOCX extraction)
"""

import hashlib
import json
import sys
from datetime import date
from pathlib import Path

try:
    import requests
except ImportError:
    sys.exit("Install requests:  pip install requests")

SOURCES = [
    {
        "id": "CA-CDE-PF-002",
        "label": "PFCG Main Guide",
        "url": "https://www.cde.ca.gov/ci/cr/cf/documents/pfcg-finaldraft.docx",
        "filename": "pfcg-finaldraft.docx",
        "priority": "P0",
        "use": "primary curriculum guide",
        "expected_sha256": "e92d808fa300e471f49020385ee9f251330d190cea61f015db200b985ef7b98a",
    },
    {
        "id": "CA-CDE-PF-APDX1",
        "label": "PFCG Appendix 1 · Fallbrook HS",
        "url": "https://www.cde.ca.gov/ci/cr/cf/documents/pfcgapdx1fallbrookhs.pdf",
        "filename": "pfcgapdx1fallbrookhs.pdf",
        "priority": "P1",
        "use": "local district implementation example",
        "expected_sha256": "f4901c3e77ddadd0674113e84ad44757e7e1ad52a23131cf68721c9e1c315721",
    },
    {
        "id": "CA-CDE-PF-APDX2",
        "label": "PFCG Appendix 2 · Keyes USD",
        "url": "https://www.cde.ca.gov/ci/cr/cf/documents/pfcgapdx2keyesusd.pdf",
        "filename": "pfcgapdx2keyesusd.pdf",
        "priority": "P1",
        "use": "rural district example",
        "expected_sha256": "ff0167c11274a20e14728e11c3b65e75766c5472b79e196c17d4045a50457042",
    },
    {
        "id": "CA-CDE-PF-APDX3",
        "label": "PFCG Appendix 3 · Foresthill Sem",
        "url": "https://www.cde.ca.gov/ci/cr/cf/documents/pfcgapdx3foresthill.pdf",
        "filename": "pfcgapdx3foresthill.pdf",
        "priority": "P1",
        "use": "continuation school / adult learner model",
        "expected_sha256": "802f75bcfe65c667c440375390884db7a3257dfb0f84b62b351e0972eb69c308",
    },
    {
        "id": "CA-CDE-PF-APDX4",
        "label": "PFCG Appendix 4 · FUSD Pilot",
        "url": "https://www.cde.ca.gov/ci/cr/cf/documents/pfcgapdx4fusdpilot.pdf",
        "filename": "pfcgapdx4fusdpilot.pdf",
        "priority": "P1",
        "use": "large urban district pilot",
        "expected_sha256": "6b0542b561d42dec226c0af7eb5195cb9c1988b63594d97226b3e0d8ea50aeee",
    },
    {
        "id": "CA-CDE-PF-APDX5",
        "label": "PFCG Appendix 5 · FUSD Revised",
        "url": "https://www.cde.ca.gov/ci/cr/cf/documents/pfcgapdx5fresnousdrev.pdf",
        "filename": "pfcgapdx5fresnousdrev.pdf",
        "priority": "P1",
        "use": "FUSD revised course (compare to pilot)",
        "expected_sha256": "69fc166f5dda0342343b18d8a67aa4f9c081b320ad12d516a888073911f58905",
    },
    {
        "id": "CA-CDE-PF-APDX6",
        "label": "PFCG Appendix 6 · Provider Alignment Tool",
        "url": "https://www.cde.ca.gov/ci/cr/cf/documents/pfcgapdx6pfcurrtool.pdf",
        "filename": "pfcgapdx6pfcurrtool.pdf",
        "priority": "P0",
        "use": "CRITICAL — alignment rubric for CAPHE-CA-PF-001 compliance mapping",
        "expected_sha256": "a56abe9b39e53812fa1f8c40b65ce02f2509334c1a511dca334c87f2ad806563",
    },
    {
        "id": "CA-CDE-PF-APDX7",
        "label": "PFCG Appendix 7 · EVERFI Semester",
        "url": "https://www.cde.ca.gov/ci/cr/cf/documents/pfcgapdx7everfi.pdf",
        "filename": "pfcgapdx7everfi.pdf",
        "priority": "P2",
        "use": "benchmarking only — EVERFI proprietary, no reuse",
        "expected_sha256": "9c5c9c1ab6c198f87e1270b1e6a1f242d5a91eeba09d0e79d4fa678abe78fec2",
    },
    {
        "id": "CA-CDE-PF-APDX8",
        "label": "PFCG Appendix 8 · Intuit for Education",
        "url": "https://www.cde.ca.gov/ci/cr/cf/documents/pfcgapdx8intuitfored.pdf",
        "filename": "pfcgapdx8intuitfored.pdf",
        "priority": "P2",
        "use": "benchmarking only — Intuit proprietary, no reuse",
        "expected_sha256": "d135a1288427181b0c1573e915d1f4e5dfbf5b9f47c40990e336151bfda458de",
    },
    {
        "id": "CA-CDE-PF-APDX9",
        "label": "PFCG Appendix 9 · Junior Achievement",
        "url": "https://www.cde.ca.gov/ci/cr/cf/documents/pfcgapdx9jafinlit.pdf",
        "filename": "pfcgapdx9jafinlit.pdf",
        "priority": "P2",
        "use": "benchmarking — verify JA license before any adaptation",
        "expected_sha256": "91b52e834e9cab9a801edfbec3d4b11d0c0141482638fd78af8bdd30f6398f02",
    },
    {
        "id": "CA-CDE-PF-APDX10",
        "label": "PFCG Appendix 10 · IBSI",
        "url": "https://www.cde.ca.gov/ci/cr/cf/documents/pfcgapdx10ibsi.pdf",
        "filename": "pfcgapdx10ibsi.pdf",
        "priority": "P2",
        "use": "IBSI state resources benchmarking",
        "expected_sha256": "85e5ee15d14aaade64cc3e6dfdba00f19f93c67ad11e97d65ff8e8717736322c",
    },
    {
        "id": "CA-CDE-PF-APDX11",
        "label": "PFCG Appendix 11 · EVERFI Achieve PD",
        "url": "https://www.cde.ca.gov/ci/cr/cf/documents/apdix11everfisachieve.pdf",
        "filename": "apdix11everfisachieve.pdf",
        "priority": "P2",
        "use": "teacher PD model benchmarking",
        "expected_sha256": "bf59925b625ae6f686a64306075de9cd4d33e7dbabcc18f9cca13f4a6f3abdae",
    },
    {
        "id": "CA-CDE-PF-APDX12",
        "label": "PFCG Appendix 12 · Intuit PD",
        "url": "https://www.cde.ca.gov/ci/cr/cf/documents/apdix12intuitpdoffer.pdf",
        "filename": "apdix12intuitpdoffer.pdf",
        "priority": "P2",
        "use": "Intuit teacher PD benchmarking",
        "expected_sha256": "9a345066d702ead0af4d7ca29cdf192f3e4ec54c6f8f1575991a8f55a18d09a1",
    },
]

DEFAULT_DEST = Path(__file__).parent.parent / "sources" / "california" / "cde-personal-finance"


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def download(source: dict, dest: Path) -> dict:
    out = dest / source["filename"]
    if out.exists():
        actual = sha256_file(out)
        if actual == source["expected_sha256"]:
            return {**source, "status": "already_present", "sha256": actual, "path": str(out)}
        # file changed on server — re-download
        print(f"  hash mismatch on existing file, re-downloading {source['filename']}")

    print(f"  → {source['filename']}")
    r = requests.get(source["url"], timeout=60, stream=True)
    r.raise_for_status()
    with out.open("wb") as f:
        for chunk in r.iter_content(65536):
            f.write(chunk)

    actual = sha256_file(out)
    ok = actual == source["expected_sha256"]
    return {
        **source,
        "status": "downloaded" if ok else "hash_mismatch",
        "sha256": actual,
        "path": str(out),
        "warn": None if ok else f"expected {source['expected_sha256']} got {actual}",
    }


def verify_only(source: dict, dest: Path) -> dict:
    out = dest / source["filename"]
    if not out.exists():
        return {**source, "status": "missing", "path": str(out)}
    actual = sha256_file(out)
    ok = actual == source["expected_sha256"]
    return {
        **source,
        "status": "ok" if ok else "hash_mismatch",
        "sha256": actual,
        "path": str(out),
        "warn": None if ok else f"expected {source['expected_sha256']} got {actual}",
    }


def main():
    verify = "--verify-only" in sys.argv
    dest = DEFAULT_DEST
    for i, arg in enumerate(sys.argv[1:]):
        if arg == "--dest" and i + 2 < len(sys.argv):
            dest = Path(sys.argv[i + 2])

    dest.mkdir(parents=True, exist_ok=True)
    print(f"{'Verifying' if verify else 'Ingesting'} CDE PF sources → {dest}\n")

    results = []
    for src in SOURCES:
        result = verify_only(src, dest) if verify else download(src, dest)
        results.append(result)
        status = result["status"]
        warn = result.get("warn", "")
        print(f"  [{status}] {src['id']} — {src['label']}" + (f"  ⚠ {warn}" if warn else ""))

    manifest_path = dest / "manifest.json"
    manifest = {
        "generated": str(date.today()),
        "source_url": "https://www.cde.ca.gov/ci/cr/cf/personalfinance.asp",
        "count": len(results),
        "files": results,
    }
    manifest_path.write_text(json.dumps(manifest, indent=2))
    print(f"\nManifest written → {manifest_path}")

    failures = [r for r in results if r["status"] not in ("downloaded", "already_present", "ok")]
    if failures:
        print(f"\n⚠  {len(failures)} issue(s):")
        for f in failures:
            print(f"   {f['id']}: {f['status']} — {f.get('warn', '')}")
        sys.exit(1)
    print("All sources verified.")


if __name__ == "__main__":
    main()
