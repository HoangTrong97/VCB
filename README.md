# VCB Exam Prep — Website Học Tập & Thi Thử Vietcombank (Offline)

Website học tập và thi thử tuyển dụng Vietcombank chạy hoàn toàn trên máy cá nhân (offline, không cần backend, không cần cài đặt thư viện) và tương thích triển khai tĩnh trên GitHub Pages.

## Cách chạy nhanh (chọn 1 trong 2 cách)

### Cách 1: Chạy bằng 1 lệnh / 1 cú nhấp chuột (Khuyên dùng)
- Nhấp đúp file `start.bat` trong thư mục dự án (tự mở tại `http://localhost:8080`), hoặc mở Terminal tại thư mục `D:\HỌC TẬP\VCB\vcb-exam-prep` và chạy:
  ```powershell
  py -m http.server 8080
  ```
- Sau đó mở trình duyệt tại `http://localhost:8080`.

### Cách 2: Mở trực tiếp file HTML
- Nhấp đúp vào `index.html` để mở trực tiếp trên trình duyệt (ứng dụng tự động nạp toàn bộ dữ liệu từ `data/bundle.js`).

---

## Tính năng chính
1. **Học lý thuyết & Kho 13 Văn bản Pháp luật**:
   - Chia theo 4 môn (*Tiếng Anh chuyên ngành*, *Excel*, *Nghiệp vụ*, *Kiến thức chung*), có bộ lọc nhanh từng văn bản, mục lục gom nhóm, tìm kiếm toàn văn có tô sáng từ khóa, nút mở/thu gọn từng chương và đánh dấu đã học.
   - Bao phủ **100% nội dung** từ tài liệu gốc & thư mục bổ sung:
     - **Nghiệp vụ Ngân hàng:** Luật Các TCTD 32/2024/QH15 (210 Điều), TT 39/2016/TT-NHNN (35 Điều), TT 29/2026/TT-NHNN (11 Điều), NĐ 52/2024/NĐ-CP Thanh toán KDT (38 Điều + 16 mẫu), TT 17/2024/TT-NHNN Mở & sử dụng TKTT (25 Điều + Phụ lục), Hướng dẫn Sinh trắc học QĐ 2345/QĐ-NHNN (VCB, VietinBank, Sacombank, BIDV, VPBank), và 10 câu Q&A thực tế VCB.
     - **Kiến thức chung & Pháp lý Doanh nghiệp:** Luật Doanh nghiệp 59/2020/QH14 (218 Điều), Luật 76/2025/QH15 sửa Luật DN (3 Điều), NĐ 168/2025/NĐ-CP Đăng ký DN & HKD (124 Điều), NĐ 296/2026/NĐ-CP sửa NĐ 168 (22 Điều), Luật Căn cước 26/2023/QH15 (46 Điều), NĐ 59/2022/NĐ-CP Định danh ĐT (41 Điều + Phụ lục), NĐ 68/2026/NĐ-CP Thuế HKD (19 Điều).
     - **Tiếng Anh & Excel:** Kho từ đồng nghĩa/trái nghĩa chuyên ngành và Cẩm nang Excel (32 hàm, 6 mã lỗi).
2. **Flashcard Từ vựng Tiếng Anh**: 68 thuật ngữ đồng nghĩa (4 nhóm) + 20 cặp từ trái nghĩa hay bẫy, hỗ trợ lật thẻ 3D (`Space`), chuyển thẻ (`←`/`→`), tráo ngẫu nhiên, đánh dấu đã thuộc.
3. **Thi thử nguyên đề (25 bộ đề — 726 câu hỏi)**: Đầy đủ 12 đề gốc + 13 bộ đề pháp luật & nghiệp vụ mới với đồng hồ đếm ngược, bảng điều hướng câu và đánh dấu xem lại.
4. **Luyện theo chủ đề & Tạo đề ngẫu nhiên**: Lọc theo môn, chọn chủ đề con, số lượng câu, thời gian và chế độ xem đáp án ngay.
5. **Kết quả & Xem lại chi tiết**: Điểm thang 10, thống kê đúng/sai theo từng chủ đề, xem lại từng câu kèm giải thích trích dẫn Điều/Khoản cụ thể.
6. **Sổ lỗi sai**: Tự động gom câu làm sai, cho phép lọc và luyện lại cho tới khi nắm vững.
7. **Lưu trữ & Sao lưu**: Lưu toàn bộ tiến độ vào `localStorage`, hỗ trợ **Xuất / Nhập file JSON** và **Dark Mode**, giao diện responsive trên điện thoại.

---

## Cấu trúc thư mục

```text
vcb-exam-prep/
├── index.html                   # Trang chính ứng dụng
├── .nojekyll                    # Bỏ qua Jekyll khi deploy GitHub Pages
├── start.bat                    # Script khởi chạy nhanh bằng 1 click
├── README.md                    # Hướng dẫn sử dụng & thêm đề mới
├── PROGRESS.md                  # Nhật ký tiến độ
├── COVERAGE.md                  # Báo cáo kiểm tra độ phủ 100% tài liệu
├── css/
│   └── style.css                # Giao diện (Light/Dark mode, responsive)
├── js/
│   ├── storage.js               # Quản lý localStorage & Export/Import JSON
│   ├── data-loader.js           # Nạp JSON (HTTP) hoặc bundle.js (file://)
│   ├── theory.js                # Phân hệ Học lý thuyết & Kho 13 văn bản pháp luật
│   ├── flashcards.js            # Phân hệ Flashcard Tiếng Anh
│   ├── exam.js                  # Phòng thi thử, Luyện chủ đề & Xem kết quả
│   ├── mistakes.js              # Sổ lỗi sai & Luyện lại
│   └── app.js                   # Điều hướng & Dashboard
├── data/
│   ├── manifest.json            # Khai báo 19 bộ câu hỏi, 16 bộ lý thuyết, 25 đề thi
│   ├── bundle.js                # Gói dữ liệu offline cho chế độ file://
│   ├── questions/               # Ngân hàng câu hỏi JSON (726 câu)
│   └── theory/                  # Nội dung lý thuyết & pháp luật JSON (16 file)
└── scripts/
    ├── validate_data.py         # Kiểm định schema, văn bản PL & đáp án gốc
    └── build_bundle.py          # Đóng gói lại data/bundle.js
```

---

## Hướng dẫn thêm đề thi mới sau này
1. Tạo một file JSON mới trong `data/questions/` (ví dụ `de_moi.json`) theo đúng schema câu hỏi chuẩn.
2. Thêm đường dẫn file vào mảng `"question_files"` và thêm thông tin đề vào `"exams"` trong `data/manifest.json`.
3. Chạy lệnh kiểm tra & đóng gói lại bản `file://`:
   ```powershell
   py scripts/validate_data.py
   py scripts/build_bundle.py
   ```
