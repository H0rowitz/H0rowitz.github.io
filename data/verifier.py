"""Recompute the sha256 of a register entry. Python 3 stdlib only.

    python3 verifier.py predictions-wave1.md P5 P10 P11
    python3 verifier.py register.json

The first form reads the markdown register (public for an entry once it is
revealed) and prints one "ID sha256" line per entry. The second recomputes
every public entry of register.json from its own fields and checks each
against its published sha256.

What is hashed, exactly:

    ID|REGISTERED|PREDICTION|CONDITION|DEADLINE

- ID: the first cell of the entry's row, e.g. "P5".
- REGISTERED: the registration date, ISO 8601 (YYYY-MM-DD). The markdown
  header states it: 2026-12-02 for every entry except P12, 2026-12-03.
- PREDICTION, CONDITION, DEADLINE: the cells of the columns "Prediction",
  "Falsifiable condition" and "Deadline", verbatim. Each cell is stripped of
  the spaces that pad it inside the table and nothing else.
- Separator: U+007C "|", no trailing newline. Encoding: UTF-8.
- Normalisation: Unicode NFC, and only NFC. Dates inside the cells stay as
  written in English ("31 Dec 2027"), never converted to ISO. Symbols
  (U+2192, U+2265, U+00D7), straight quotes and every other character are
  kept as they are; nothing is folded to ASCII.

The register was written in French and translated on 2026-12-04, before any
deadline. The French original keeps its own columns ("Prédiction",
"Condition falsifiable", "Échéance") and the same spec; this script reads
either, so the French hashes published until 2026-12-04 stay checkable:

    python3 verifier.py predictions-wave1.fr.md P5

Equivalent shell check, once the line is in a file written in NFC:

    printf '%s' "$(cat line.txt)" | shasum -a 256
"""

from __future__ import annotations

import hashlib
import json
import sys
import unicodedata

REGISTERED = {"P12": "2026-12-03"}
DEFAULT_REGISTERED = "2026-12-02"
COLUMNS = ("Prediction", "Falsifiable condition", "Deadline")
COLUMNS_FR = ("Prédiction", "Condition falsifiable", "Échéance")


def hash_input(entry_id: str, registered: str, prediction: str, condition: str, deadline: str) -> str:
    return unicodedata.normalize("NFC", "|".join((entry_id, registered, prediction, condition, deadline)))


def digest(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def read_markdown(path: str) -> dict[str, dict[str, str]]:
    """Rows of the first table whose header holds the three hashed columns.
    French headers are renamed to the English ones."""
    rows: dict[str, dict[str, str]] = {}
    header: list[str] | None = None
    rename = dict(zip(COLUMNS_FR, COLUMNS))
    with open(path, encoding="utf-8") as fh:
        for line in fh:
            line = line.rstrip("\n")
            if not line.startswith("|"):
                if header is not None and rows:
                    break
                continue
            cells = [c.strip(" ") for c in line.strip().strip("|").split("|")]
            if header is None:
                if all(col in cells for col in COLUMNS) or all(col in cells for col in COLUMNS_FR):
                    header = [rename.get(c, c) for c in cells]
                continue
            if set("".join(cells)) <= set("-: "):
                continue
            row = dict(zip(header, cells))
            rows[row["ID"]] = row
    return rows


def entry_hash(row: dict[str, str]) -> str:
    entry_id = row["ID"]
    registered = REGISTERED.get(entry_id, DEFAULT_REGISTERED)
    return digest(hash_input(entry_id, registered, *(row[c] for c in COLUMNS)))


def check_json(path: str) -> int:
    with open(path, encoding="utf-8") as fh:
        data = json.load(fh)
    bad = 0
    for e in data["entries"]:
        if e.get("held_out"):
            print(f"{e['id']} {e['sha256']} sealed, checkable at reveal")
            continue
        got = digest(hash_input(e["id"], e["registered"], e["prediction"], e["condition"], e["deadline_text"]))
        ok = got == e["sha256"]
        bad += not ok
        print(f"{e['id']} {got} {'ok' if ok else 'MISMATCH'}")
    return 1 if bad else 0


def main(argv: list[str]) -> int:
    if len(argv) == 2 and argv[1].endswith(".json"):
        return check_json(argv[1])
    if len(argv) < 3:
        print(__doc__)
        return 2
    rows = read_markdown(argv[1])
    for entry_id in argv[2:]:
        print(f"{entry_id} {entry_hash(rows[entry_id])}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
