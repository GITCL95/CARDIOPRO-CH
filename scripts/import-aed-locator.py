"""Build the locator snapshots from OpenAEDMap/Defikarte and GeoNames postal exports."""

import argparse
import csv
import json
import re
from datetime import date
from pathlib import Path
from zipfile import ZipFile


BOUNDS = {"be": (49.45, 2.50, 51.56, 6.43), "ch": (45.81, 5.94, 47.82, 10.51)}
ACCESS = {
    "yes": "public",
    "permissive": "permissive",
    "foot": "public",
    "unknown": "unknown",
    "": "unknown",
}


def in_country(country, lat, lon):
    south, west, north, east = BOUNDS[country]
    return south <= lat <= north and west <= lon <= east


def clean(value, limit=300):
    return " ".join(str(value or "").split())[:limit].strip()


def load_devices(country, source):
    features = json.loads(source.read_text(encoding="utf-8"))["features"]
    devices = {}
    for feature in features:
        geometry = feature.get("geometry") or {}
        if geometry.get("type") != "Point":
            continue
        lon, lat = geometry["coordinates"]
        if not in_country(country, lat, lon):
            continue
        tags = feature["properties"]
        access = ACCESS.get(clean(tags.get("access")).lower())
        if not access:
            continue
        osm_id = clean(tags.get("id") if country == "ch" else f"{tags.get('@osm_type')}/{tags.get('@osm_id')}")
        if not re.fullmatch(r"(node|way|relation)/[0-9]+", osm_id):
            continue
        street = " ".join(filter(None, (clean(tags.get("addr:street")), clean(tags.get("addr:housenumber")))))
        town = " ".join(filter(None, (clean(tags.get("addr:postcode")), clean(tags.get("addr:city")))))
        fields = {
            "name": clean(tags.get("name") or tags.get("operator"), 130),
            "location": clean(tags.get("defibrillator:location")),
            "address": ", ".join(filter(None, (street, town))),
            "hours": clean(tags.get("opening_hours"), 150),
        }
        devices[osm_id] = {
            "id": osm_id,
            "lat": round(lat, 6),
            "lon": round(lon, 6),
            "access": access,
            **{key: value for key, value in fields.items() if value},
        }
    if not devices:
        raise ValueError("No usable AED points were found")
    return len(features), list(devices.values())


def load_localities(country, source):
    with ZipFile(source) as archive:
        text = archive.read(f"{country.upper()}.txt").decode("utf-8")
    rows = set()
    for row in csv.reader(text.splitlines(), delimiter="\t"):
        if len(row) < 11 or row[0].lower() != country or not row[1].isdigit() or not row[2] or not all(row[9:11]):
            continue
        lat, lon = map(float, row[9:11])
        if in_country(country, lat, lon):
            rows.add((row[2], row[1], round(lat, 5), round(lon, 5)))
    if not rows:
        raise ValueError("No usable search localities were found")
    return sorted(rows)


def write_json(path, content):
    path.write_text(json.dumps(content, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("country", choices=BOUNDS)
    parser.add_argument("geojson", type=Path)
    parser.add_argument("postal_zip", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--date", required=True, type=date.fromisoformat)
    args = parser.parse_args()
    source_count, points = load_devices(args.country, args.geojson)
    localities = load_localities(args.country, args.postal_zip)
    args.output.mkdir(parents=True, exist_ok=True)
    write_json(args.output / "devices.json", {
        "date": args.date.isoformat(),
        "sourceCount": source_count,
        "license": "ODbL-1.0",
        "points": points,
    })
    write_json(args.output / "localities.json", localities)
    print(f"{args.country.upper()}: {len(points)}/{source_count} points, {len(localities)} postal records")


if __name__ == "__main__":
    main()
