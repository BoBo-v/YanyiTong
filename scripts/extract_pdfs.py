import os
import fitz  # PyMuPDF

SRC_DIR = r"C:\Users\q1894\Desktop\code\yi"
OUT_DIR = r"C:\Users\q1894\Desktop\code\yi-app\raw_extracted"
os.makedirs(OUT_DIR, exist_ok=True)

for filename in sorted(os.listdir(SRC_DIR)):
    if not filename.lower().endswith(".pdf"):
        continue
    pdf_path = os.path.join(SRC_DIR, filename)
    doc = fitz.open(pdf_path)
    out_name = os.path.splitext(filename)[0] + ".md"
    out_path = os.path.join(OUT_DIR, out_name)

    with open(out_path, "w", encoding="utf-8") as f:
        f.write(f"# {os.path.splitext(filename)[0]}\n\n")
        for i, page in enumerate(doc, start=1):
            f.write(f"<!-- Page {i} -->\n")
            f.write(page.get_text("text").strip())
            f.write("\n\n---\n\n")
    print(f"已提取 ({len(doc)} 页): {out_name}")
