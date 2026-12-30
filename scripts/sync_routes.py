from pathlib import Path
root = Path(__file__).resolve().parents[1]
source = (root / "index.html").read_bytes()
canonical = b'<link rel="canonical" href="https://reaperotics.me/">'
assert source.count(canonical) == 1, "Expected exactly one homepage canonical"
for route in ["overview","about","people","about-vision","about-mission","domains","projects","lab","internships","faq","contact","domain-uav","domain-robotics","domain-embedded","domain-wireless","domain-vlsi","domain-cad","domain-ai","domain-enterprise","internship-uav","internship-robotics","internship-embedded","internship-wireless","internship-vlsi","internship-cad","internship-ai","internship-enterprise","person-hemanth","person-reshma","person-manohar","person-karthik","person-syam"]:
    dest = root / route / "index.html"
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_bytes(source.replace(canonical, b'<link rel="canonical" href="https://reaperotics.me/' + route.encode("ascii") + b'/">'))
