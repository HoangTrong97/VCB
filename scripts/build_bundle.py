import json
import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(BASE_DIR, "data")


def main():
    manifest_path = os.path.join(DATA_DIR, "manifest.json")
    with open(manifest_path, "r", encoding="utf-8") as f:
        manifest = json.load(f)

    questions = []
    for rel_path in manifest["question_files"]:
        full_path = os.path.join(BASE_DIR, rel_path)
        with open(full_path, "r", encoding="utf-8") as f:
            questions.extend(json.load(f))

    theory = {}
    for key, rel_path in manifest["theory_files"].items():
        full_path = os.path.join(BASE_DIR, rel_path)
        with open(full_path, "r", encoding="utf-8") as f:
            theory[key] = json.load(f)

    bundle = {
        "manifest": manifest,
        "questions": questions,
        "theory": theory,
    }

    out_path = os.path.join(DATA_DIR, "bundle.js")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("// Auto-generated offline bundle from JSON data files. Run `python scripts/build_bundle.py` after editing JSON.\n")
        f.write("window.VCB_DATA = ")
        json.dump(bundle, f, ensure_ascii=False)
        f.write(";\n")

    print(f"Built {out_path} ({os.path.getsize(out_path):,} bytes, {len(questions)} questions).")


if __name__ == "__main__":
    main()
