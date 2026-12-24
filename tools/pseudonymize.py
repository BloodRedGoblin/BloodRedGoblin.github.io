"""Write js/data.js with fixed pseudonyms from ../pseudonyme.csv (no real names, no password).
Run from the repo root: python tools/pseudonymize.py
New players get a free number, which is added to the CSV so it stays the same in later events.
Both ../data.plain.js and ../pseudonyme.csv stay outside the repo.
"""
import csv, json, random
from pathlib import Path

DATA, CSV = Path("../data.plain.js"), Path("../pseudonyme.csv")
text = DATA.read_text(encoding="utf-8")
rows, _ = json.JSONDecoder().raw_decode(text[text.index("["):])
with CSV.open(newline="", encoding="utf-8-sig") as f:
    alias = {r["name"]: r["pseudonym"].strip() for r in csv.DictReader(f, delimiter=";")}

new = sorted({r["p"] for r in rows} - alias.keys())
free = [p for p in (f"Player {i:02d}" for i in range(1, 100)) if p not in alias.values()]
# fill 1-50 first; higher numbers only once those are used up
pool = [p for p in free if int(p.split()[1]) <= 50]
random.SystemRandom().shuffle(pool)
pool += [p for p in free if p not in pool]
alias.update(zip(new, pool))
if len(set(alias.values())) != len(alias) or "" in alias.values():
    raise SystemExit("Pseudonyms must be unique and not empty.")
if new:
    with CSV.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f, delimiter=";")
        w.writerow(["name", "pseudonym"])
        w.writerows(sorted(alias.items(), key=lambda x: x[1]))
    print(f"New players added to the CSV: {new}")

for r in rows:
    r["p"] = alias[r["p"]]
Path("js/data.js").write_text(f"export const EVENT_DATA = {json.dumps(rows)};\n", encoding="utf-8")
print("js/data.js written without real names.")
