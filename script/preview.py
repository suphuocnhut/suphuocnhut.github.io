"""Build a browsable branch snapshot from Jekyll output on a static file host."""
import json
import os
import re
import shutil
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit

build = Path("_site")
preview = Path("_review")
preview.mkdir(exist_ok=True)
for path in sorted(build.rglob("*")):
    if not path.is_file() or path.name == "preview-phap-hoc.html":
        continue
    relative = path.relative_to(build)
    target = preview / relative
    target.parent.mkdir(parents=True, exist_ok=True)

    def url(value):
        parts = urlsplit(value)
        name = parts.path.lstrip("/")
        if parts.path.endswith("/"):
            name += "index.html"
        # Images already live at the root of the branch.
        dest = Path(name) if Path(name).suffix in {".webp", ".jpg"} else preview / name
        return urlunsplit(("", "", os.path.relpath(dest, target.parent), parts.query, parts.fragment))

    if path.suffix == ".html":
        page = re.sub(r'((?:href|src|action)=")(/[^"]*)"', lambda m: m[1] + url(m[2]) + '"', path.read_text())
        page = page.replace("link.href='/tim-kiem/?q='", "link.href='" + url("/tim-kiem/") + "?q='")
        target.write_text(page)
    elif path.name == "search-library.js":
        js = path.read_text().replace("  let pending;", "  const root = new URL('../', document.currentScript.src);\n  let pending;")
        js = js.replace("fetch(url)", "fetch(new URL(url.slice(1), root))")
        js = js.replace("...row, heading:", "...row, url: new URL(row.url.slice(1).replace(/\\/(?=#|$)/, '/index.html').replace(/^#/, 'index.html#'), root).href, heading:")
        target.write_text(js)
    elif path.suffix in {".css", ".js", ".json"}:
        shutil.copyfile(path, target)
