"""Bundle the site into one self-contained HTML file that opens without a server.

Usage: python3 build-single.py  ->  writes kanha-properties.html next to this script.
Inlines style.css, app.js, scene.js (with Three.js) and the photos as data URIs.
"""
import base64
import pathlib
import re

root = pathlib.Path(__file__).parent
html = (root / "index.html").read_text()

# CSS and page script.
html = html.replace('<link rel="stylesheet" href="style.css">', "<style>\n" + (root / "style.css").read_text() + "</style>")
html = html.replace('<script src="app.js" defer></script>', "<script>\n" + (root / "app.js").read_text() + "</script>")

# Three.js: turn its trailing `export{a as B,...}` into a THREE object, then run scene.js in its own scope.
three = (root / "vendor/three.module.min.js").read_text()
m = re.search(r"export\{([^{}]*)\};?\s*$", three)
assert m, "unexpected three.module.min.js format"
pairs = [p.split(" as ") for p in m.group(1).split(",")]
three = three[: m.start()] + "const THREE={" + ",".join(f"{b}:{a}" for a, b in pairs) + "};"
scene = (root / "scene.js").read_text()
scene, n = re.subn(r"^import \* as THREE from .*\n", "", scene, flags=re.M)
assert n == 1, "scene.js import line not found"
module = three + "\n(()=>{\n" + scene + "\n})();"
html = html.replace('<script type="module" src="scene.js"></script>', '<script type="module">\n' + module.replace("</script", "<\\/script") + "\n</script>")

# Photos.
def inline(match):
    data = base64.b64encode((root / match.group(1)).read_bytes()).decode()
    return f'src="data:image/webp;base64,{data}"'
html = re.sub(r'src="(img/[\w-]+\.webp)"', inline, html)
html = re.sub(r'\s*<meta property="og:image"[^>]*>', "", html)

assert 'src="img/' not in html and 'href="style.css"' not in html and 'src="scene.js"' not in html
(root / "kanha-properties.html").write_text(html)
print(f"wrote kanha-properties.html ({len(html) // 1024} KB)")
