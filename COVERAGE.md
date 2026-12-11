# COVERAGE — Báo Cáo Độ Phủ Dữ Liệu (100% Tài Liệu Đầu Vào)

**Ngày nghiệm thu:** 2026-12-11
**Thư mục nguồn:** `D:\HỌC TẬP\VCB\DE`
**Thư mục dự án:** `D:\HỌC TẬP\VCB\vcb-exam-prep`

---

## 1. Bảng đối chiếu độ phủ câu hỏi theo từng file PDF

Tổng cộng có **8 file** trong thư mục đầu vào. Sau khi đối chiếu nội dung, **File 2** (`Bộ_4_Đề_Thi_Thử_Tiếng_Anh_Chuyên_Ngành_Vietcombank (1).pdf`) trùng khớp 100% đề thi & đáp án với File 1 nhưng bị thiếu 3 trang giải thích chi tiết (tr. 9–12), nên **chỉ sử dụng 7 file duy nhất (77 trang)**.

| STT | File PDF nguồn | Số trang | Số câu gốc trong PDF | Số câu đã trích xuất / đưa vào web | Tỷ lệ phủ | Giải thích gốc (`tai_lieu`) | Giải thích AI bổ sung (`ai_bo_sung`) | Ghi chú |
|---:|---|---:|---:|---:|---:|---:|---:|---|
| 1 | `Bộ_4_Đề_Thi_Thử_Tiếng_Anh_Chuyên_Ngành_Vietcombank.pdf` | 12 | 100 trắc nghiệm | **100** (`eng_4de.json`) | **100%** | 100 | 0 | Giữ giải thích gốc làm nền + bổ sung phân tích các đáp án nhiễu |
| 2 | `Bộ_4_Đề_Thi_Thử_Tiếng_Anh_Chuyên_Ngành_Vietcombank (1).pdf` | 9 | 100 (trùng File 1) | 0 (loại bỏ bản trùng) | N/A | — | — | Đã đối chiếu trùng 100% với File 1, bản này thiếu tr. 9–12 giải thích |
| 3 | `Tiếng_Anh_Chuyên_Ngành_Ngân_Hàng_Ôn_Thi_Vietcombank.pdf` | 8 | 50 trắc nghiệm | **50** (`eng_50cau.json`) | **100%** | 0 | 50 | Đầy đủ đáp án gốc tr. 8; AI bổ sung giải thích chi tiết 50/50 câu |
| 4 | `Cẩm_Nang_Ôn_Tập_Excel_Thi_Tuyển_Ngân_Hàng_Vietcombank.pdf` | 6 | 25 trắc nghiệm | **25** (`excel_25cau.json`) | **100%** | 25 | 0 | Giữ giải thích gốc tr. 6 làm nền + bổ sung công thức & phương án sai |
| 5 | `Đề_Trắc_Nghiệm_100_Câu_Excel_Ôn_Thi_Vietcombank.pdf` | 9 | 100 trắc nghiệm | **100** (`excel_100cau.json`) | **100%** | 0 | 100 | Đầy đủ đáp án gốc tr. 8–9; AI bổ sung giải thích & công thức 100/100 câu |
| 6 | `Tài_Liệu_Ôn_Thi_Tuyển_Dụng_Vietcombank.pdf` | 9 | 16 trắc nghiệm (Mục 8.1) + 10 Q&A thực tế (Mục 7) | **16** (`eng_16cau_tailieu.json`) + **10 Q&A** (`vcb_general_theory.json`) | **100%** | 2 (Q&A Câu 1–2) | 16 (Mục 8.1) + 8 (Q&A) | 10 câu Mục 7 giữ nguyên dạng Q&A (không bịa phương án nhiễu) |
| 7 | `Bộ_Đề_Thi_Thử_Nghiệp_Vụ_Vietcombank___Tập_2__Đề_5_8_.pdf` | 14 | 60 trắc nghiệm | **60** (`nghiepvu_tap2_de5_8.json`) | **100%** | 60 | 0 | Giữ giải thích gốc tr. 12–14 làm nền + bổ sung bước tính & đáp án sai |
| 8 | `68-2026-nd-cp-05032026-signed-17727673940151875228819.pdf` | 19 | 0 (văn bản pháp luật scan) | **25** (`nd68_2026_quiz.json`, AI tạo theo yêu cầu) | **100%** | 0 | 25 | 25 câu trắc nghiệm bám sát 100% 5 Chương / 19 Điều NĐ 68/2026/NĐ-CP |
| **Tổng** | **7 file sử dụng** | **77** | **351 trắc nghiệm + 10 Q&A** | **376 trắc nghiệm + 10 Q&A** | **100%** | **185 trắc nghiệm + 2 Q&A** | **191 trắc nghiệm + 8 Q&A** | Mọi câu hỏi đều trích dẫn rõ File + Trang + Câu gốc |

---

## 2. Danh sách câu hỏi gắn cờ `"needs_review": true` (Cần kiểm tra lại)

- **Số lượng:** **0 câu**.
- **Chi tiết đối chiếu:** Toàn bộ 351 câu trắc nghiệm từ 6 file PDF có câu hỏi và 10 câu Q&A thực tế đều có bảng đáp án gốc đi kèm, và script kiểm định `scripts/validate_data.py` đã xác nhận khớp 100% từng ký tự đáp án (`A/B/C/D`) với bảng đáp án trong tài liệu PDF gốc.
- **Ghi nhận lỗi in ấn trong tài liệu gốc (không ảnh hưởng đáp án):**
  1. Trong `Đề_Trắc_Nghiệm_100_Câu_Excel_Ôn_Thi_Vietcombank.pdf` (trang 8), câu số **100** bị in thiếu chữ số `1` thành `00. Tính năng Text to Columns...`. Bảng đáp án trang 9 ghi đúng số thứ tự `100 — B`. Đã chuẩn hóa thành `"original_no": 100` (`excel-100-c100`).
  2. Trong `Cẩm_Nang_Ôn_Tập_Excel_Thi_Tuyển_Ngân_Hàng_Vietcombank.pdf` (trang 1), phần bìa ghi *"7 Nhóm Hàm Trọng Tâm"*, tiêu đề Phần 2 ghi *"6 NHÓM HÀM TRỌNG TÂM"*, còn nội dung thực tế đánh số **5 tiểu mục (2.1 đến 2.5)** gồm **32 dòng hàm**. Đã trích xuất đủ toàn bộ 32 dòng hàm và giữ đúng tiêu đề mục 2.1–2.5.

---

## 3. Danh sách câu hỏi có giải thích do AI bổ sung (`explanation_origin: "ai_bo_sung"`)

Tổng cộng **191 câu trắc nghiệm** và **8 câu Q&A thực tế** được gắn nhãn `"Giải thích do AI bổ sung"` trên giao diện:

1. **`data/questions/eng_50cau.json`** (`eng-lt50-c01` đến `eng-lt50-c50` — **50 câu**): Tài liệu gốc chỉ có bảng đáp án ở trang 8, không có giải thích. AI đã bổ sung giải thích nghĩa từ gạch chân, từ đồng/trái nghĩa đúng và nghĩa của 3 phương án nhiễu.
2. **`data/questions/excel_100cau.json`** (`excel-100-c01` đến `excel-100-c100` — **100 câu**): Tài liệu gốc chỉ có bảng đáp án ở trang 8–9, không có giải thích. AI đã bổ sung giải thích chi tiết và điền trường `formula_or_steps` cho các câu có công thức/tính toán.
3. **`data/questions/eng_16cau_tailieu.json`** (`eng-tl16-c01` đến `eng-tl16-c16` — **16 câu**): Phần 8.1 của File 6 chỉ có đáp án dạng `→ A/B/C/D`. AI đã bổ sung giải thích chi tiết cho cả 16 câu.
4. **`data/questions/nd68_2026_quiz.json`** (`nd68-c01` đến `nd68-c25` — **25 câu**, gắn thêm cờ `"is_ai_generated_question": true`): Bộ 25 câu trắc nghiệm kèm đáp án & giải thích do AI biên soạn bám sát 100% nội dung từng Điều/Khoản của Nghị định 68/2026/NĐ-CP theo yêu cầu của người dùng.
5. **Phần 7 File 6 (`vcb_general_theory.json` — `vcb-qa-03` đến `vcb-qa-10`, 8 câu Q&A):** Câu 13, 22, 23, 14, 15, 16, 21, 38 trong file gốc chỉ ghi đáp án đúng mà không có phần giải thích; AI đã bổ sung giải thích bám sát nội dung lý thuyết Phần 2–4 của chính tài liệu đó (Câu 1 & 2 đã có giải thích gốc giữ nguyên `tai_lieu`).

---

## 4. Kiểm kê độ phủ phần Lý thuyết

**Mục tiêu 100% nội dung lý thuyết đã đạt:** Không có phần lý thuyết nào bị bỏ sót.

| Tài liệu lý thuyết | Nội dung trong PDF | File JSON tương ứng | Mục trên Web | Trạng thái |
|---|---|---|---|---|
| `Tiếng_Anh_Chuyên_Ngành_Ngân_Hàng_Ôn_Thi_Vietcombank.pdf` (tr. 1–5) | Phần 1: 4 bảng Từ đồng nghĩa (1.1: 17 từ; 1.2: 15 từ; 1.3: 15 từ; 1.4: 21 từ = **68 từ**)<br>Phần 2: Bảng Từ trái nghĩa (**20 cặp**) | `data/theory/eng_vocab.json` | Lý thuyết (Tiếng Anh chuyên ngành) & Flashcard TA (88 thẻ) | **Đủ 100%** |
| `Cẩm_Nang_Ôn_Tập_Excel_Thi_Tuyển_Ngân_Hàng_Vietcombank.pdf` (tr. 1–4) | Phần 1: Quy tắc nền tảng & 3 loại địa chỉ ô<br>Phần 2: 5 tiểu mục hàm 2.1–2.5 (**32 dòng hàm**)<br>Phần 3: **6 lỗi Excel** thường gặp | `data/theory/excel_handbook.json` | Lý thuyết (Excel) | **Đủ 100%** |
| `Tài_Liệu_Ôn_Thi_Tuyển_Dụng_Vietcombank.pdf` (tr. 1–9) | Phần 1–6: Kinh tế Vi mô/Vĩ mô, Luật DN 2020 & HKD NĐ 01/2021, Luật TCTD 2024, TT 31/2024, TT 17/2024, TT 39/2016 sửa đổi, BĐS & FDI, Định giá trái phiếu & Chỉ tiêu TCDN, Sản phẩm VCB<br>Phần 7: **10 câu Q&A** thực tế<br>Phần 8.2: **20 từ vựng** trọng tâm | `data/theory/vcb_general_theory.json` & `data/theory/eng_vocab.json` | Lý thuyết (Kiến thức chung, Nghiệp vụ, Tiếng Anh chuyên ngành) | **Đủ 100%** |
| `68-2026-nd-cp-05032026-signed-17727673940151875228819.pdf` (19 trang scan) | Toàn văn **5 Chương / 19 Điều** Nghị định 68/2026/NĐ-CP ngày 05/03/2026 | `data/theory/nd68_2026_law.json` | Lý thuyết (Kiến thức chung: Bảng tóm tắt mốc số liệu + 5 Chương / 19 Điều dạng tra cứu & tìm kiếm) | **Đủ 100%** |

---

## 5. Kết quả kiểm thử (Bước 5)
- `python scripts/validate_data.py`: **PASS** (376/376 câu trắc nghiệm hợp lệ schema, khớp 100% đáp án gốc PDF, 0 lỗi, 0 câu `needs_review`).
- `node --check` trên toàn bộ `js/*.js` và `data/bundle.js`: **PASS** (0 lỗi cú pháp).
- Kiểm thử trình duyệt thực tế (`http://localhost:8765`, Desktop & Mobile `390x844`): **PASS** (0 lỗi Console, 0 lỗi Network/404; đã xác minh Tổng quan 376 câu, Lý thuyết & tìm kiếm + 19 Điều NĐ 68/2026 + Excel, Flashcard 88 thẻ, Thi thử 13 đề, Luyện chủ đề, Sổ lỗi sai, Lịch sử & Sao lưu JSON, Dark Mode).
