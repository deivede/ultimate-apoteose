import urllib.request
import pyreadr
import json
import os
import pandas as pd

SCRATCH_DIR = os.path.dirname(os.path.abspath(__file__))
ARTIFACT_DIR = r"C:\Users\Micro\.gemini\antigravity\brain\7d240412-bfe1-4e2a-acb4-7c84bd9dfd02"

RELEASES_BASE = "https://github.com/IcaroBernardes/carnaval/releases/download/data_releases"

files = {
    "parades": f"{RELEASES_BASE}/parades.RDS",
    "scores":  f"{RELEASES_BASE}/scores.RDS",
}

results = {}

for name, url in files.items():
    rds_path = os.path.join(SCRATCH_DIR, f"{name}.RDS")
    print(f"Downloading {name}.RDS ...")
    urllib.request.urlretrieve(url, rds_path)
    print(f"  -> Saved to {rds_path}")

    print(f"Reading {name}.RDS ...")
    rds = pyreadr.read_r(rds_path)
    # pyreadr returns an ordered dict; RDS usually has one unnamed key (None)
    df: pd.DataFrame = rds[None]
    print(f"  -> Shape: {df.shape}, Columns: {list(df.columns)}")

    # Convert to JSON-serialisable list of records
    records = json.loads(df.to_json(orient="records", date_format="iso", default_handler=str))
    results[name] = records

# Write combined JSON output
out_path = os.path.join(ARTIFACT_DIR, "carnaval_data.json")
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(results, f, ensure_ascii=False, indent=2)

print(f"\nDone! Output written to: {out_path}")
print(f"  parades: {len(results['parades'])} records")
print(f"  scores:  {len(results['scores'])} records")
