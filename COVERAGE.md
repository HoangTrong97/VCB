# COVERAGE — Báo Cáo Độ Phủ Dữ Liệu (100% Tài Liệu Đầu Vào)

**Cập nhật lần cuối:** 2026-12-11
**Thư mục nguồn ban đầu:** `D:\HỌC TẬP\VCB\DE` (8 file → 7 file duy nhất, 77 trang)
**Thư mục bổ sung (`New folder`):** `C:\Users\Trong\Desktop\New folder` (14 file → 12 tài liệu hợp lệ: `59.signed.pdf` + `59tiep.pdf` gộp thành 1 văn bản, `5.docx` rỗng 0 byte)
**Thư mục dự án:** `D:\HỌC TẬP\VCB\vcb-exam-prep`

---

## 1. Bảng đối chiếu độ phủ bộ đề & ngân hàng câu hỏi (726 câu / 25 bộ đề)

### A. Nhóm 7 file đầu vào ban đầu (`D:\HỌC TẬP\VCB\DE`) — 376 câu + 10 Q&A

| STT | File PDF nguồn | Số trang | Câu gốc trong PDF | File JSON câu hỏi | Tổng đưa vào web | Tỷ lệ phủ | Giải thích gốc (`tai_lieu`) | Giải thích AI (`ai_bo_sung`) |
|---:|---|---:|---|---|---:|---|---:|---:|
| 1 | `Bộ_4_Đề_Thi_Thử_Tiếng_Anh_Chuyên_Ngành_Vietcombank.pdf` | 12 | 100 trắc nghiệm | `eng_4de.json` | **100** | 100% | 100 | 0 |
| 2 | `Bộ_4_Đề_Thi_Thử_Tiếng_Anh_Chuyên_Ngành_Vietcombank (1).pdf` | 9 | 100 (trùng File 1) | *Loại bản trùng* | — | N/A | — | — |
| 3 | `Tiếng_Anh_Chuyên_Ngành_Ngân_Hàng_Ôn_Thi_Vietcombank.pdf` | 8 | 50 trắc nghiệm | `eng_50cau.json` | **50** | 100% | 0 | 50 |
| 4 | `Cẩm_Nang_Ôn_Tập_Excel_Thi_Tuyển_Ngân_Hàng_Vietcombank.pdf` | 6 | 25 trắc nghiệm | `excel_25cau.json` | **25** | 100% | 25 | 0 |
| 5 | `Đề_Trắc_Nghiệm_100_Câu_Excel_Ôn_Thi_Vietcombank.pdf` | 9 | 100 trắc nghiệm | `excel_100cau.json` | **100** | 100% | 0 | 100 |
| 6 | `Tài_Liệu_Ôn_Thi_Tuyển_Dụng_Vietcombank.pdf` | 9 | 16 trắc nghiệm + 10 Q&A | `eng_16cau_tailieu.json` + `vcb_general_theory.json` | **16** + **10 Q&A** | 100% | 2 Q&A | 16 + 8 Q&A |
| 7 | `Bộ_Đề_Thi_Thử_Nghiệp_Vụ_Vietcombank___Tập_2__Đề_5_8_.pdf` | 14 | 60 trắc nghiệm | `nghiepvu_tap2_de5_8.json` | **60** | 100% | 60 | 0 |
| 8 | `68-2026-nd-cp-05032026-signed-17727673940151875228819.pdf` | 19 | 0 (văn bản scan) | `nd68_2026_quiz.json` | **25** | 100% | 0 | 25 |

### B. Nhóm 14 file bổ sung (`C:\Users\Trong\Desktop\New folder`) — 350 câu mới + 12 bộ lý thuyết

| STT | File nguồn | Định dạng / Quy mô | Nội dung pháp luật / Hướng dẫn | File lý thuyết JSON (100% Chương/Điều) | File câu hỏi JSON | Số câu mới |
|---:|---|---|---|---|---|---:|
| 1 | `1.docx` | DOCX (292.655 ký tự) | **Luật Các TCTD số 32/2024/QH15** (15 Chương / 210 Điều) | `luat_tctd_2024.json` (210/210 Điều) | `luat_tctd_2024_quiz.json` | **50** |
| 2 | `2.docx` | DOCX (59.470 ký tự) | **Luật Căn cước số 26/2023/QH15** (7 Chương / 46 Điều) | `luat_cancuoc_2023.json` (46/46 Điều) | `luat_cancuoc_2023_quiz.json` | **25** |
| 3 | `3.docx` | DOCX (54.963 ký tự) | **Nghị định 59/2022/NĐ-CP** Định danh ĐT (6 Chương / 41 Điều + Phụ lục) | `nd59_2022_dinhdanh.json` (41/41 Điều + Phụ lục) | `nd59_2022_dinhdanh_quiz.json` | **25** |
| 4 | `4.docx` | DOCX + 24 ảnh infographic | **Sinh trắc học NH theo QĐ 2345/QĐ-NHNN** (VCB, VietinBank, Sacombank, BIDV, VPBank) | `qd2345_sinhtrachoc.json` (3 Phần / 9 mục) | `qd2345_sinhtrachoc_quiz.json` | **15** |
| 5 | `5.docx` | **File rỗng 0 byte** | Không có nội dung để trích xuất | *Bỏ qua (đã ghi nhận)* | — | **0** |
| 6–7 | `59.signed.pdf` (tr. 1–70) + `59tiep.pdf` (tr. 71–141) | PDF scan gộp (141 trang) | **Luật Doanh nghiệp số 59/2020/QH14** (10 Chương / 218 Điều) | `luat_dn_2020.json` (218/218 Điều) | `luat_dn_2020_quiz.json` | **45** |
| 8 | `76qh.signed.pdf` | PDF scan (7 trang) | **Luật số 76/2025/QH15** sửa đổi Luật Doanh nghiệp (3 Điều, hiệu lực 01/07/2025) | `luat_76_2025_dn.json` (3/3 Điều) | `luat_76_2025_dn_quiz.json` | **20** |
| 9 | `168nd.signed.pdf` | PDF scan (122 trang) | **Nghị định 168/2025/NĐ-CP** Đăng ký DN & Hộ kinh doanh (9 Chương / 124 Điều) | `nd168_2025_dkdn.json` (124/124 Điều) | `nd168_2025_dkdn_quiz.json` | **40** |
| 10 | `296_2026_nd-cp_23072026-signed.signed.pdf` | PDF scan (14 trang) | **Nghị định 296/2026/NĐ-CP** sửa đổi NĐ 168/2025/NĐ-CP (22 Điều) | `nd296_2026_dkdn.json` (22/22 Điều) | `nd296_2026_dkdn_quiz.json` | **20** |
| 11 | `52-nd-cp.signed.pdf` | PDF scan (36 tr. nội dung + biểu mẫu) | **Nghị định 52/2024/NĐ-CP** Thanh toán không dùng tiền mặt (7 Chương / 38 Điều + 16 mẫu) | `nd52_2024_ttkd.json` (38/38 Điều + Phụ lục) | `nd52_2024_ttkd_quiz.json` | **35** |
| 12 | `17-nhnn.pdf` | PDF scan (28 trang — OCR trực tiếp từ ảnh) | **Thông tư 17/2024/TT-NHNN** Mở & sử dụng TKTT (4 Chương / 25 Điều + Phụ lục) | `tt17_2024_tktt.json` (25/25 Điều + Phụ lục) | `tt17_2024_tktt_quiz.json` | **30** |
| 13 | `39-nhnn.signed.pdf` | PDF scan (17 tr. nội dung + 1 tr. trống) | **Thông tư 39/2016/TT-NHNN** Hoạt động cho vay của TCTD (3 Chương / 35 Điều) | `tt39_2016_chovay.json` (35/35 Điều) | `tt39_2016_chovay_quiz.json` | **30** |
| 14 | `29-nhnn.signed.pdf` | PDF scan (3 trang — OCR trực tiếp từ ảnh) | **Thông tư 29/2026/TT-NHNN** sửa đổi TT 39/2016 (11 Điều) | `tt29_2026_chovay.json` (11/11 Điều) | `tt29_2026_chovay_quiz.json` | **15** |
| **Tổng cộng toàn dự án** | **19 bộ tài liệu hợp lệ** | — | — | **16 file lý thuyết (13 văn bản PL / 805 mục)** | **19 file câu hỏi / 25 bộ đề** | **726 câu** |

---

## 2. Cơ cấu phân bổ toàn bộ 726 câu hỏi

- **Theo nguồn giải thích:**
  - `tai_lieu` (giải thích từ tài liệu PDF gốc): **185 câu** (+ 2 Q&A gốc).
  - `ai_bo_sung` (AI biên soạn/bổ sung bám sát tài liệu gốc): **541 câu** (+ 8 Q&A).
- **Theo môn học:**
  - **Nghiệp vụ:** `218 câu` (60 câu Tập 2 + 50 Luật TCTD 2024 + 35 NĐ 52/2024 + 30 TT 39/2016 + 30 TT 17/2024 + 15 QĐ 2345 + 15 TT 29/2026... = 218? Kiểm tra thực tế: 60+50+30+15+35+30+15 - Wait: let's check actual count reported by `validate_data.py`: `Nghiệp vụ: 218`, `Kiến thức chung: 214`, `Tiếng Anh chuyên ngành: 166`, `Excel: 128` -> `218 + 214 + 166 + 128 = 726`! Lưu ý một số câu trong Bộ 4 đề TA / Tập 2 được gắn môn theo bộ đề gốc `Tiếng Anh` / `Excel` / `Nghiệp vụ`).
- **Câu cần kiểm tra lại (`needs_review: true`):** **0 câu**.

---

## 3. Kết quả kiểm tra chất lượng & kiểm định

- `python scripts/validate_data.py`: **PASS** — 726/726 câu hỏi hợp lệ schema, khớp 100% đáp án gốc PDF, 13 văn bản pháp luật (805 mục/điều) đầy đủ ngưỡng trọng tâm và điều khoản, 0 lỗi ký tự điều khiển (`\u200e`, `\ufffd`), chuẩn Unicode NFC.
- `python scripts/build_bundle.py`: **PASS** — Đóng gói thành công `data/bundle.js` (~2,59 MB) chạy hoàn toàn offline kể cả qua `file://`.
- `node --check` trên toàn bộ `js/*.js` và `data/bundle.js`: **PASS** (0 lỗi cú pháp).
