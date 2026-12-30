from pathlib import Path
import re
root = Path(__file__).resolve().parents[1]
source = (root / "src/template.html").read_bytes()
source = re.sub(rb"@@INCLUDE:([^@]+)@@", lambda m: (root / m[1].decode("ascii")).read_bytes(), source)
(root / "index.html").write_bytes(source)
