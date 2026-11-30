# Builds the two self-contained panels from template.html + config JSON.
import json, pathlib
d = pathlib.Path(__file__).parent
t = (d / "template.html").read_text()
for name in ["purohit", "hairmaster"]:
    c = json.loads((d / f"{name}.json").read_text())
    out = t.replace("__TITLE__", c["brand"] + " — Admin").replace("__ACC__", c["acc"]).replace("__ACC2__", c["acc2"]).replace("__CONFIG__", json.dumps(c, ensure_ascii=False))
    (d / f"{name}-admin.html").write_text(out)
    print("built", name)
