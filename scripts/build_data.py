#!/usr/bin/env python3
"""Generate web/data/study.json for data-centre-waste-heat-district-match."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "dc-heat-v1",
  "climates": [
    {
      "id": "mild",
      "label": "Mild EU flat (2.0 kW avg)",
      "kw_home": 2.0
    },
    {
      "id": "std",
      "label": "Nordic insulated (3.0 kW avg)",
      "kw_home": 3.0
    },
    {
      "id": "cold",
      "label": "Canada winter house (4.5 kW avg)",
      "kw_home": 4.5
    },
    {
      "id": "arctic",
      "label": "Severe cold snap (6.0 kW avg)",
      "kw_home": 6.0
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
