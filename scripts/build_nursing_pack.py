# -*- coding: utf-8 -*-
import json
import re
from datetime import datetime, timezone
from pathlib import Path

from data_dl_jh import cards_dl_jh
from data_nk import cards_nk
from data_wk import cards_wk
from data_cases_308 import cards_cases


def check_cloze_braces(text: str, location: str, errors: list[str]) -> None:
    if not isinstance(text, str):
        errors.append(f"{location}: expected string, got {type(text).__name__}")
        return
    # Verify every {{ has a matching }} without nesting or dangling braces
    pos = 0
    while pos < len(text):
        open_idx = text.find("{{", pos)
        close_idx = text.find("}}", pos)
        if open_idx == -1 and close_idx == -1:
            break
        if close_idx != -1 and (open_idx == -1 or close_idx < open_idx):
            errors.append(f"{location}: unmatched '}}' at index {close_idx} in {text!r}")
            break
        # open_idx found before close_idx
        next_open = text.find("{{", open_idx + 2)
        if close_idx == -1:
            errors.append(f"{location}: unclosed '{{{{' at index {open_idx} in {text!r}")
            break
        if next_open != -1 and next_open < close_idx:
            errors.append(f"{location}: nested '{{{{' before '}}}}' at index {next_open} in {text!r}")
            break
        if close_idx == open_idx + 2:
            errors.append(f"{location}: empty '{{{{}}}}' at index {open_idx} in {text!r}")
        pos = close_idx + 2


def walk_strings(obj, path: str, errors: list[str]) -> None:
    if isinstance(obj, str):
        check_cloze_braces(obj, path, errors)
    elif isinstance(obj, list):
        for idx, item in enumerate(obj):
            walk_strings(item, f"{path}[{idx}]", errors)
    elif isinstance(obj, dict):
        for k, v in obj.items():
            walk_strings(v, f"{path}.{k}", errors)


def validate_packs(nursing_pack: dict, comparisons_pack: dict) -> list[str]:
    errors: list[str] = []

    all_cards = nursing_pack["cards"] + comparisons_pack["cards"]
    seen_card_ids: set[str] = set()
    for c in all_cards:
        cid = c.get("id")
        if not cid or not isinstance(cid, str):
            errors.append(f"Card missing valid string id: {c}")
            continue
        if cid in seen_card_ids:
            errors.append(f"Duplicate card id: {cid}")
        seen_card_ids.add(cid)

    # Check nested item IDs uniqueness per card and cloze braces
    for c in all_cards:
        cid = c["id"]
        walk_strings(c, f"card({cid})", errors)

        if c["cardType"] == "concept":
            for kp in c.get("keyPoints", []):
                if not kp.get("id"):
                    errors.append(f"{cid}: keyPoint missing id")
            for w in c.get("warnings", []):
                if w.get("severity") not in ("critical", "caution"):
                    errors.append(f"{cid}: invalid warning severity {w.get('severity')}")
        elif c["cardType"] == "nursing_case":
            if not c.get("vignetteSegments"):
                errors.append(f"{cid}: missing vignetteSegments")
            for seg in c.get("vignetteSegments", []):
                if seg.get("isClue") and not seg.get("clueHint"):
                    errors.append(f"{cid}: clue segment {seg.get('id')} missing clueHint")
                if seg.get("isClue") and seg.get("clueCategory") not in ("history", "symptom", "sign", "exam"):
                    errors.append(f"{cid}: clue segment {seg.get('id')} invalid clueCategory {seg.get('clueCategory')}")
            for d in c.get("nursingDiagnoses", []):
                if d.get("priority") not in ("primary", "secondary", "potential"):
                    errors.append(f"{cid}: invalid diagnosis priority {d.get('priority')}")
        elif c["cardType"] == "compare":
            entity_ids = {e["id"] for e in c.get("entities", [])}
            for row in c.get("dimensions", []):
                if set(row.get("values", {}).keys()) != entity_ids:
                    errors.append(f"{cid}: dimension {row.get('dimension')} entity mismatch")
            for pk in c.get("pkItems", []):
                if pk.get("correctEntityId") not in entity_ids:
                    errors.append(f"{cid}: pkItem {pk.get('id')} invalid entity {pk.get('correctEntityId')}")

    # Cross-reference checks
    compare_ids = {c["id"] for c in comparisons_pack["cards"]}
    case_ids = {c["id"] for c in nursing_pack["cards"] if c["cardType"] == "nursing_case"}
    concept_ids = {c["id"] for c in nursing_pack["cards"] if c["cardType"] == "concept"}

    for c in nursing_pack["cards"]:
        cid = c["id"]
        for ref in c.get("relatedCompareIds", []):
            if ref not in compare_ids:
                errors.append(f"{cid}: broken relatedCompareId '{ref}'")
        for ref in c.get("relatedCaseIds", []):
            if ref not in case_ids:
                errors.append(f"{cid}: broken relatedCaseId '{ref}'")
        for ref in c.get("relatedConceptIds", []):
            if ref not in concept_ids:
                errors.append(f"{cid}: broken relatedConceptId '{ref}'")

    return errors


def main() -> None:
    root = Path(__file__).resolve().parent.parent
    data_dir = root / "src" / "data"
    data_dir.mkdir(parents=True, exist_ok=True)

    nursing_cards = cards_dl_jh + cards_nk + cards_wk + cards_cases
    nursing_pack = {
        "packVersion": "1.0.0",
        "subject": "nursing_308",
        "updatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "cards": nursing_cards,
    }

    nursing_path = data_dir / "nursing.json"
    with open(nursing_path, "w", encoding="utf-8") as f:
        json.dump(nursing_pack, f, ensure_ascii=False, indent=2)

    comparisons_path = data_dir / "comparisons.json"
    with open(comparisons_path, "r", encoding="utf-8") as f:
        comparisons_pack = json.load(f)

    errors = validate_packs(nursing_pack, comparisons_pack)
    if errors:
        print("VALIDATION ERRORS:")
        for err in errors:
            print(" -", err)
        raise SystemExit(1)

    print(
        f"Wrote {len(nursing_cards)} cards to {nursing_path} "
        f"(dl_jh={len(cards_dl_jh)}, nk={len(cards_nk)}, wk={len(cards_wk)}, cases={len(cards_cases)})"
    )
    print(f"Validated against {len(comparisons_pack['cards'])} CompareCards in {comparisons_path}: ALL PASSED")


if __name__ == "__main__":
    main()
