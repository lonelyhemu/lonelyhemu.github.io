from pathlib import Path
import re
root = Path(__file__).resolve().parents[1]
pattern = re.compile(rb"@@INCLUDE:([^@]+)@@")
def expand(path, stack=()):
    path = path.resolve()
    if path in stack or not path.is_relative_to(root):
        raise ValueError(f"Invalid include: {path}")
    return pattern.sub(lambda m: expand(root / m[1].decode("ascii"), stack + (path,)), path.read_bytes())
(root / "index.html").write_bytes(expand(root / "src/template.html"))
