"""Verify every indexed article URL and section landing page after a build."""
import json
from pathlib import Path

build = Path("_site")
manifest = json.loads((build / "search-index.json").read_text())
sections = json.loads(Path("_data/sections.json").read_text())
sources = {"/" + str(path.relative_to("_articles").with_suffix("")) + "/"
           for path in Path("_articles").rglob("*.md")}
seen = set()
for shard in manifest["shards"]:
    rows = json.loads((build / shard.lstrip("/")).read_text())
    assert 0 < len(rows) <= 64
    for row in rows:
        assert row["url"] not in seen and row["section"] in sections, row
        assert row["title"] and row["keywords"], row["url"]
        assert (build / row["url"].strip("/") / "index.html").is_file(), row["url"]
        seen.add(row["url"])
assert seen == sources, seen ^ sources
for section in sections:
    assert (build / section / "index.html").is_file(), section
print(f"Verified {len(seen)} articles and {len(sections)} catalogs")

admin = build / "admin"
for filename in ("index.html", "config.yml", "start.js"):
    assert (admin / filename).read_bytes() == (Path("admin") / filename).read_bytes(), filename
print("Verified CMS entry point and configuration in build output")
