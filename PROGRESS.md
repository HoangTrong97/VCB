# PROGRESS — Dự án Website Học Tập & Thi Thử Vietcombank (Local)

**Cập nhật lần cuối:** 2026-12-11
**Thư mục đầu vào:** `D:\HỌC TẬP\VCB\DE`
**Thư mục dự án:** `D:\HỌC TẬP\VCB\vcb-exam-prep`

---

## Trạng thái các bước thực hiện

- [x] **Bước 1 — Kiểm kê toàn bộ PDF đầu vào** (Hoàn thành)
- [x] **Bước 2 — Trích xuất và chuẩn hóa dữ liệu thành JSON** (Hoàn thành — 376 câu hỏi trắc nghiệm + 10 Q&A thực tế + toàn bộ lý thuyết 7 file, đã qua `validate_data.py` 100%)
- [x] **Bước 3 — Soạn giải thích bổ sung & gom lý thuyết thành bài học theo chủ đề** (Hoàn thành — 191 câu giải thích `ai_bo_sung`, 8 câu Q&A bổ sung giải thích, 25 câu trắc nghiệm NĐ 68/2026/NĐ-CP)
- [x] **Bước 4 — Xây dựng website học tập & thi thử offline** (Hoàn thành — HTML/CSS/JS thuần, chạy qua `http.server` hoặc trực tiếp `index.html`)
- [x] **Bước 5 — Kiểm thử và lập báo cáo độ phủ (`COVERAGE.md`)** (Hoàn thành — Đã test trình duyệt Desktop & Mobile, `validate_data.py` & `node --check` PASS 100%, đã lập `COVERAGE.md`)

---

## Bước 1: Bảng kiểm kê chi tiết 8 file trong `D:\HỌC TẬP\VCB\DE`

> **Lưu ý kỹ thuật tên file:** Tên các file có dấu tiếng Việt trên đĩa đang lưu ở dạng Unicode tổ hợp (NFD). File #8 là PDF bản scan hình ảnh có dấu đỏ & chữ ký (không có lớp text nhúng).

| STT | Tên file | Dung lượng (bytes) | SHA256 (16 ký tự đầu) | Số trang | Định dạng PDF | Loại nội dung | Số câu hỏi | Đáp án & Giải thích gốc | Trạng thái sử dụng |
|---|---|---|---|---:|---|---|---|---|---|
| 1 | `Bộ_4_Đề_Thi_Thử_Tiếng_Anh_Chuyên_Ngành_Vietcombank.pdf` | 361.232 | `E588550715F4AB15` | 12 | Text (`Skia/PDF m136`) | Đề thi thử Tiếng Anh (4 đề × 25 câu, 20 phút/đề) | **100** câu trắc nghiệm A/B/C/D | Có bảng đáp án (tr. 9) + Có giải thích chi tiết đủ 100/100 câu (tr. 9–12) | **Dùng làm bản chính** |
| 2 | `Bộ_4_Đề_Thi_Thử_Tiếng_Anh_Chuyên_Ngành_Vietcombank (1).pdf` | 242.989 | `6C32F26F071A2705` | 9 | Text (`Skia/PDF m136`) | Đề thi thử Tiếng Anh (4 đề × 25 câu) | 100 (trùng) | Có bảng đáp án (tr. 9), **thiếu 3 trang giải thích chi tiết** (tr. 9–12 của File 1) | **LOẠI BỎ** (trùng 100% nội dung đề & đáp án với File 1) |
| 3 | `Tiếng_Anh_Chuyên_Ngành_Ngân_Hàng_Ôn_Thi_Vietcombank.pdf` | 308.277 | `96BF897ECCAA213A` | 8 | Text (`Skia/PDF m136`) | Lý thuyết từ vựng + Đề luyện tập TA | **50** câu trắc nghiệm A/B/C/D (Part A: 40 câu đồng nghĩa; Part B: 10 câu trái nghĩa) | Có bảng đáp án 50/50 câu (tr. 8); **Chưa có giải thích** (AI cần bổ sung) | **Sử dụng** |
| 4 | `Cẩm_Nang_Ôn_Tập_Excel_Thi_Tuyển_Ngân_Hàng_Vietcombank.pdf` | 515.805 | `CC31F03164D5EE19` | 6 | Text (`Skia/PDF m136`) | Lý thuyết Excel + Đề luyện tập Excel | **25** câu trắc nghiệm A/B/C/D (Phần 4, tr. 4–6) | Có bảng đáp án + Có giải thích chi tiết 25/25 câu (Phần 5, tr. 6) | **Sử dụng** |
| 5 | `Đề_Trắc_Nghiệm_100_Câu_Excel_Ôn_Thi_Vietcombank.pdf` | 396.631 | `1F0CE241035A43A7` | 9 | Text (`Skia/PDF m136`) | Đề thi thử Excel (5 chuyên đề × 20 câu, 60 phút) | **100** câu trắc nghiệm A/B/C/D (tr. 1–8; câu 100 in nhầm số `00.`) | Có bảng đáp án 100/100 câu (tr. 8–9); **Chưa có giải thích** (AI cần bổ sung) | **Sử dụng** |
| 6 | `Tài_Liệu_Ôn_Thi_Tuyển_Dụng_Vietcombank.pdf` | 474.151 | `59C443BE71722F83` | 9 | Text (`Skia/PDF m136`) | Lý thuyết tổng hợp (KT, Pháp lý, Tín dụng, TCDN, Sản phẩm VCB) + Từ vựng + Câu hỏi trích lọc & Luyện tập TA | **16** câu trắc nghiệm A/B/C/D (Mục 8.1, tr. 7–8) + **10** câu hỏi trích lọc thực tế dạng Q&A không có phương án nhiễu (Mục 7, tr. 6–7) | Mục 7: đủ 10/10 đáp án (chỉ Câu 1–2 có giải thích gốc); Mục 8.1: đủ 16/16 đáp án (chưa có giải thích) | **Sử dụng** |
| 7 | `Bộ_Đề_Thi_Thử_Nghiệp_Vụ_Vietcombank___Tập_2__Đề_5_8_.pdf` | 467.370 | `5D6AE5516C2BF7F7` | 14 | Text (`Skia/PDF m136`) | Đề thi thử Nghiệp vụ Tập 2 (Đề 5–8, mỗi đề 15 câu, 20 phút/đề) | **60** câu trắc nghiệm A/B/C/D (tr. 1–11) | Có bảng đáp án (tr. 11) + Có giải thích chi tiết 60/60 câu (tr. 12–14) | **Sử dụng** |
| 8 | `68-2026-nd-cp-05032026-signed-17727673940151875228819.pdf` | 8.323.932 | `725B3729DEAAD7C4` | 19 | **Scan ảnh** (không có lớp text nhúng, có dấu đỏ & chữ ký) | Văn bản pháp luật: **Nghị định số 68/2026/NĐ-CP** ngày 05/03/2026 (Chính sách thuế & quản lý thuế đối với hộ kinh doanh, cá nhân kinh doanh — 5 Chương, 19 Điều) | **0** câu hỏi | N/A (thuần văn bản quy phạm pháp luật — cần trích xuất toàn văn 19 trang scan ở Bước 2) | **Sử dụng** |

---

## Chi tiết nội dung lý thuyết & đối chiếu trùng lặp

### 1. Kết quả đối chiếu File 1 và File 2
- **File 1** (`Bộ_4_Đề_Thi_Thử_Tiếng_Anh_Chuyên_Ngành_Vietcombank.pdf`, 12 trang) và **File 2** (`Bộ_4_Đề_Thi_Thử_Tiếng_Anh_Chuyên_Ngành_Vietcombank (1).pdf`, 9 trang):
  - Toàn bộ 8 trang đề thi (Đề 1–4, 100 câu) và Bảng đáp án tổng hợp (trang 9) **trùng khớp 100%**.
  - File 2 bị cắt mất phần **Giải thích chi tiết đáp án (100 câu)** ở cuối trang 9 đến hết trang 12 của File 1.
  - **Kết luận:** Chỉ dùng **File 1**, loại bỏ File 2.

### 2. Tổng hợp phần Lý thuyết sẽ trích xuất (từ 4 file có lý thuyết)
- **File 3** (`Tiếng_Anh_Chuyên_Ngành_Ngân_Hàng_Ôn_Thi_Vietcombank.pdf`, tr. 1–5):
  - Phần 1 — Kho từ đồng nghĩa chuyên ngành: 4 bảng (1.1 Tín dụng/Rủi ro: 17 từ; 1.2 TCDN/Kế toán: 15 từ; 1.3 Kinh tế Vĩ mô/Tiền tệ: 15 từ; 1.4 Thanh toán/Pháp lý/Học thuật: 21 từ) → **68 mục từ vựng**.
  - Phần 2 — Bảng từ trái nghĩa hay bẫy: **20 cặp từ trái nghĩa**.
- **File 4** (`Cẩm_Nang_Ôn_Tập_Excel_Thi_Tuyển_Ngân_Hàng_Vietcombank.pdf`, tr. 1–4):
  - Phần 1: Quy tắc nền tảng & 3 loại địa chỉ ô (`A1`, `$A$1`, `$A1`/`A$1`, phím `F4`).
  - Phần 2: Hệ thống hàm trọng tâm gồm 5 tiểu mục (2.1–2.5, **32 dòng hàm** kèm công dụng & ví dụ; lưu ý bìa ghi "7 Nhóm", tiêu đề ghi "6 Nhóm", thực tế đánh số 2.1 đến 2.5).
  - Phần 3: Bảng nhận diện **6 lỗi Excel thường gặp** (`#DIV/0!`, `#N/A`, `#VALUE!`, `#NAME?`, `#REF!`, `######`).
- **File 6** (`Tài_Liệu_Ôn_Thi_Tuyển_Dụng_Vietcombank.pdf`, tr. 1–6, 8–9):
  - Phần 1: Kinh tế Vi mô & Vĩ mô trọng tâm (Cung–Cầu, cấu trúc thị trường, GDP, CS tiền tệ/tài khóa, nguyên tắc yết tỷ giá tại NH).
  - Phần 2: Tổ chức doanh nghiệp (Luật DN 2020 — 5 loại hình) & Quy định về Hộ kinh doanh (NĐ 01/2021/NĐ-CP).
  - Phần 3: Luật Các TCTD 32/2024/QH15, TT 31/2024/TT-NHNN (Phân loại nợ 5 nhóm & trích lập dự phòng), TT 17/2024/TT-NHNN (Mở TKTT & sinh trắc học).
  - Phần 4: Nguyên tắc cho vay (TT 39/2016 sửa đổi bởi TT 06/2023 & TT 12/2024), cho vay BĐS & Doanh nghiệp FDI/yếu tố nước ngoài.
  - Phần 5: Định giá trái phiếu & Các chỉ tiêu thẩm định dự án/TCDN (NPV, IRR, PBP, ROS/ROA/ROE, DuPont, thanh toán hiện hành/nhanh, lá chắn thuế khấu hao & CFO).
  - Phần 6: Hệ sinh thái sản phẩm trọng tâm của Vietcombank (VCB Digibank, VCB DigiBiz, VCB CashUp, Chuyển tiền quốc tế SWIFT/MoneyGram).
  - Phần 8.2: Danh sách **20 từ vựng chuyên ngành trọng tâm** (tr. 8–9).
- **File 8** (`68-2026-nd-cp-05032026-signed-17727673940151875228819.pdf`, tr. 1–19):
  - Toàn văn **Nghị định 68/2026/NĐ-CP** (5 Chương, 19 Điều) về chính sách thuế GTGT, thuế TNCN, hóa đơn điện tử, khai/nộp thuế đối với hộ kinh doanh, cá nhân kinh doanh và kinh doanh trên nền tảng TMĐT.

### 3. Tổng hợp số lượng câu hỏi
- **Tổng số file sử dụng:** **7 file** (tổng cộng **77 trang**).
- **Tổng câu hỏi trắc nghiệm đủ 4 đáp án (A/B/C/D):** **351 câu**, gồm:
  - File 1 (Bộ 4 đề TA VCB): **100 câu** (Đáp án: 100/100; Giải thích gốc: 100/100).
  - File 3 (50 câu TA ngân hàng): **50 câu** (Đáp án: 50/50; Giải thích gốc: 0/50 → **cần AI bổ sung 50**).
  - File 4 (Cẩm nang Excel): **25 câu** (Đáp án: 25/25; Giải thích gốc: 25/25).
  - File 5 (100 câu Excel): **100 câu** (Đáp án: 100/100; Giải thích gốc: 0/100 → **cần AI bổ sung 100**).
  - File 6 (Mục 8.1 TA đồng nghĩa): **16 câu** (Đáp án: 16/16; Giải thích gốc: 0/16 → **cần AI bổ sung 16**).
  - File 7 (Bộ đề Nghiệp vụ Tập 2 Đề 5–8): **60 câu** (Đáp án: 60/60; Giải thích gốc: 60/60).
- **Câu hỏi trích lọc thực tế dạng Q&A (không có 3 phương án nhiễu):** **10 câu** (File 6, Phần 7 — Câu 1, 2, 13, 22, 23, 14, 15, 16, 21, 38; có 10/10 đáp án, Câu 1–2 có giải thích gốc).
- **Tổng cộng câu cần AI bổ sung giải thích:** `50 + 100 + 16 = 166` câu trắc nghiệm (và 8 câu Q&A ở Phần 7 File 6 nếu đưa vào phần ôn tập).

---

## Những điểm lưu ý / cần xác nhận trước khi sang Bước 2

1. **Thư mục lưu dự án:** Đề xuất tạo toàn bộ dữ liệu JSON, mã nguồn web, `PROGRESS.md`, `COVERAGE.md`, `README.md` tại `C:\Users\Trong\.gemini\antigravity\scratch\vcb-exam-prep`.
2. **Xử lý câu hỏi giao nhau giữa các file:** Một số câu trong 50 câu TA (File 3), 16 câu TA (File 6) và 25 câu Excel (File 4) có ngữ liệu tương đồng với Bộ 4 đề TA (File 1) và Bộ 100 câu Excel (File 5). Đề xuất giữ nguyên đủ **351 câu** tách theo từng nguồn file để đảm bảo **độ phủ 100% từng PDF** và tái hiện nguyên vẹn từng bộ đề.
3. **File 8 (`68-2026-nd-cp-...pdf`) & Công nghệ Web:**
   - Đưa toàn văn 5 Chương / 19 Điều của Nghị định 68/2026/NĐ-CP vào phân hệ Học lý thuyết (kèm tóm tắt các ngưỡng doanh thu 500 triệu / 1 tỷ / 3 tỷ và thời hạn khai/nộp thuế).
   - Chọn **HTML/CSS/JS thuần** (chạy trực tiếp không cần cài đặt/build, hoặc mở qua 1 lệnh local server để fetch JSON ổn định không vướng CORS `file://`) hay **Vite + React**?
