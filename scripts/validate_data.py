import json
import os
import sys

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(BASE_DIR, "data")

VALID_SUBJECTS = {
    "Tiếng Anh chuyên ngành",
    "Excel",
    "Nghiệp vụ",
    "Kiến thức chung",
}
VALID_ORIGINS = {"tai_lieu", "ai_bo_sung"}
VALID_ANSWERS = {"A", "B", "C", "D"}
REQUIRED_FIELDS = [
    "id",
    "subject",
    "topic",
    "exam",
    "question",
    "options",
    "answer",
    "explanation",
    "formula_or_steps",
    "vocab",
    "source",
    "explanation_origin",
    "needs_review",
]

EXPECTED_COUNTS = {
    "data/questions/eng_4de.json": 100,
    "data/questions/eng_50cau.json": 50,
    "data/questions/eng_16cau_tailieu.json": 16,
    "data/questions/excel_25cau.json": 25,
    "data/questions/excel_100cau.json": 100,
    "data/questions/nghiepvu_tap2_de5_8.json": 60,
    "data/questions/nd68_2026_quiz.json": 25,
}

# Ground-truth answer keys extracted directly from PDF tables
ANSWER_KEYS = {
    "data/questions/eng_4de.json": (
        list("BBBBBBABABBAABAAABABABAAA")
        + list("BABBBBABBBCBABBAABAAAAAAA")
        + list("CBCBCBCACCBCCCABCBBABBABA")
        + list("DCCBABABABCCABCAAAAAAAAAA")
    ),
    "data/questions/eng_50cau.json": (
        list("ABDCCABBBB")
        + list("BACBBBBBAB")
        + list("BABBABBBBA")
        + list("BBBABABBBA")
        + list("CBCBCBCACC")
    ),
    "data/questions/eng_16cau_tailieu.json": list("ABDCCABBBBBACBBB"),
    "data/questions/excel_25cau.json": list("BCABBABBBBCCABBBABBBBAACB"),
    "data/questions/excel_100cau.json": (
        list("ABDCBBABCACBBAAABBBB")
        + list("BCABBBBBBBBABBCABCBA")
        + list("ABABBBAACABABBBBBBBA")
        + list("BABABBBABABBAABABBAB")
        + list("ABBABBABABABBBAAAAAB")
    ),
    "data/questions/nghiepvu_tap2_de5_8.json": (
        list("BBBABCBCBABBCBB")
        + list("BCBBBCACAAABABB")
        + list("BABABBBBAAABABA")
        + list("BBBBCABABCCBACA")
    ),
}


def main():
    errors = []
    manifest_path = os.path.join(DATA_DIR, "manifest.json")
    with open(manifest_path, "r", encoding="utf-8") as f:
        manifest = json.load(f)

    all_ids = set()
    total_questions = 0
    origin_counts = {"tai_lieu": 0, "ai_bo_sung": 0}
    subject_counts = {s: 0 for s in VALID_SUBJECTS}
    needs_review_ids = []

    for rel_path in manifest["question_files"]:
        full_path = os.path.join(BASE_DIR, rel_path)
        if not os.path.exists(full_path):
            errors.append(f"Missing question file: {rel_path}")
            continue
        with open(full_path, "r", encoding="utf-8") as f:
            items = json.load(f)

        expected_len = EXPECTED_COUNTS.get(rel_path)
        if expected_len is not None and len(items) != expected_len:
            errors.append(f"{rel_path}: expected {expected_len} questions, got {len(items)}")

        expected_answers = ANSWER_KEYS.get(rel_path)
        if expected_answers is not None and len(expected_answers) != len(items):
            errors.append(
                f"{rel_path}: answer key length {len(expected_answers)} != items length {len(items)}"
            )

        for idx, q in enumerate(items):
            for field in REQUIRED_FIELDS:
                if field not in q:
                    errors.append(f"{rel_path}[{idx}]: missing field '{field}'")

            qid = q.get("id", "")
            if not qid or qid in all_ids:
                errors.append(f"{rel_path}[{idx}]: duplicate or empty id '{qid}'")
            all_ids.add(qid)

            subj = q.get("subject")
            if subj not in VALID_SUBJECTS:
                errors.append(f"{qid}: invalid subject '{subj}'")
            else:
                subject_counts[subj] += 1

            ans = q.get("answer")
            if ans not in VALID_ANSWERS:
                errors.append(f"{qid}: invalid answer '{ans}'")

            if expected_answers is not None and idx < len(expected_answers):
                if ans != expected_answers[idx]:
                    errors.append(
                        f"{qid}: answer '{ans}' != PDF ground truth '{expected_answers[idx]}'"
                    )

            opts = q.get("options", {})
            if set(opts.keys()) != VALID_ANSWERS:
                errors.append(f"{qid}: options keys invalid {list(opts.keys())}")
            for k, v in opts.items():
                if not str(v).strip():
                    errors.append(f"{qid}: empty option {k}")

            orig = q.get("explanation_origin")
            if orig not in VALID_ORIGINS:
                errors.append(f"{qid}: invalid explanation_origin '{orig}'")
            else:
                origin_counts[orig] += 1

            if not str(q.get("explanation", "")).strip():
                errors.append(f"{qid}: empty explanation")

            src = q.get("source", {})
            if not src.get("file") or not src.get("page") or not src.get("original_no"):
                errors.append(f"{qid}: incomplete source {src}")

            if q.get("needs_review"):
                needs_review_ids.append(qid)

        total_questions += len(items)
        print(f"OK {rel_path}: {len(items)} questions")

    # Validate theory files
    with open(os.path.join(BASE_DIR, manifest["theory_files"]["eng_vocab"]), "r", encoding="utf-8") as f:
        eng_vocab = json.load(f)
    syn_count = sum(len(g["items"]) for g in eng_vocab["synonym_groups"])
    ant_count = len(eng_vocab["antonym_pairs"])
    tl_vocab_count = len(eng_vocab["core_vocab_tailieu"])
    if syn_count != 68 or ant_count != 20 or tl_vocab_count != 20:
        errors.append(f"eng_vocab counts mismatch: syn={syn_count}, ant={ant_count}, tl={tl_vocab_count}")
    print(f"OK eng_vocab: syn={syn_count}, ant={ant_count}, tl={tl_vocab_count}")

    with open(os.path.join(BASE_DIR, manifest["theory_files"]["excel_handbook"]), "r", encoding="utf-8") as f:
        excel_hb = json.load(f)
    func_count = sum(len(g["functions"]) for g in excel_hb["function_groups"])
    err_count = len(excel_hb["errors_section"]["errors"])
    if len(excel_hb["function_groups"]) != 5 or func_count != 32 or err_count != 6:
        errors.append(f"excel_handbook mismatch: groups={len(excel_hb['function_groups'])}, funcs={func_count}, errs={err_count}")
    print(f"OK excel_handbook: groups=5, funcs={func_count}, errs={err_count}")

    with open(os.path.join(BASE_DIR, manifest["theory_files"]["vcb_general"]), "r", encoding="utf-8") as f:
        vcb_gen = json.load(f)
    sec7 = [s for s in vcb_gen["sections"] if s["id"] == "vcb-sec-7"][0]
    qa_count = len(sec7["qa_items"])
    if len(vcb_gen["sections"]) != 7 or qa_count != 10:
        errors.append(f"vcb_general mismatch: sections={len(vcb_gen['sections'])}, qa={qa_count}")
    print(f"OK vcb_general: sections=7, qa_items={qa_count}")

    with open(os.path.join(BASE_DIR, manifest["theory_files"]["nd68_2026"]), "r", encoding="utf-8") as f:
        nd68 = json.load(f)
    chap_count = len(nd68["chapters"])
    art_count = sum(len(c["articles"]) for c in nd68["chapters"])
    if chap_count != 5 or art_count != 19:
        errors.append(f"nd68_2026 mismatch: chapters={chap_count}, articles={art_count}")
    print(f"OK nd68_2026: chapters={chap_count}, articles={art_count}")

    if errors:
        print("\nVALIDATION FAILED:")
        for e in errors:
            print(" -", e)
        sys.exit(1)

    print(f"\nALL VALIDATIONS PASSED!")
    print(f"Total questions: {total_questions}")
    print(f"By origin: {origin_counts}")
    print(f"By subject: {subject_counts}")
    print(f"Needs review: {len(needs_review_ids)}")


if __name__ == "__main__":
    main()
