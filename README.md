# VCB Exam Prep — Website Học Tập & Thi Thử Vietcombank (Offline)

Website học tập và thi thử tuyển dụng Vietcombank chạy hoàn toàn trên máy cá nhân (offline, không cần backend, không cần cài đặt thư viện).

## Cách chạy nhanh (chọn 1 trong 2 cách)

### Cách 1: Chạy bằng 1 lệnh / 1 cú nhấp chuột (Khuyên dùng)
- Nhấp đúp file `start.bat` trong thư mục dự án, hoặc mở Terminal tại thư mục `D:\HỌC TẬP\VCB\vcb-exam-prep` và chạy:
  ```powershell
  python -m http.server 8000
  ```
- Sau đó mở trình duyệt tại `http://localhost:8000`.

### Cách 2: Mở trực tiếp file HTML
- Nhấp đúp vào `index.html` để mở trực tiếp trên trình duyệt (ứng dụng sẽ tự động nạp dữ liệu từ `data/bundle.js`).

---

## Tính năng chính
1. **Học lý thuyết**: Chia theo 4 môn (*Tiếng Anh chuyên ngành*, *Excel*, *Nghiệp vụ*, *Kiến thức chung*), có mục lục, tìm kiếm toàn văn có tô sáng từ khóa, đánh dấu đã học từng bài/chương. Bao gồm toàn bộ 5 Chương / 19 Điều của **Nghị định 68/2026/NĐ-CP** và **10 câu Q&A thực tế VCB**.
2. **Flashcard Từ vựng Tiếng Anh**: 68 thuật ngữ đồng nghĩa (4 nhóm) + 20 cặp từ trái nghĩa hay bẫy, hỗ trợ lật thẻ 3D (`Space`), chuyển thẻ (`←`/`→`), tráo ngẫu nhiên, đánh dấu đã thuộc.
3. **Thi thử nguyên đề**: Tái hiện 13 bộ đề (4 đề Tiếng Anh, Bộ 50 câu TA, 16 câu TA tài liệu, 25 câu Cẩm nang Excel, Đề 100 câu Excel, Đề Nghiệp vụ 5–8, Đề 25 câu Nghị định 68/2026/NĐ-CP) với đồng hồ đếm ngược, bảng điều hướng câu và đánh dấu xem lại.
4. **Luyện theo chủ đề & Tạo đề ngẫu nhiên**: Lọc theo môn, chọn chủ đề con, số lượng câu, thời gian và chế độ xem đáp án ngay.
5. **Kết quả & Xem lại chi tiết**: Điểm thang 10, thống kê đúng/sai theo từng chủ đề, xem lại từng câu kèm giải thích đầy đủ, công thức/các bước tính, từ vựng và trích dẫn nguồn (File • Trang • Câu • Tài liệu/AI bổ sung).
6. **Sổ lỗi sai**: Tự động gom câu làm sai, cho phép lọc và luyện lại cho tới khi nắm vững.
7. **Lưu trữ & Sao lưu**: Lưu toàn bộ tiến độ vào `localStorage`, hỗ trợ **Xuất / Nhập file JSON** và chuyển đổi **Dark Mode**, giao diện responsive trên điện thoại.

---

## Cấu trúc thư mục

```text
vcb-exam-prep/
├── index.html                   # Trang chính ứng dụng
├── start.bat                    # Script khởi chạy nhanh bằng 1 click
├── README.md                    # Hướng dẫn sử dụng & thêm đề mới
├── PROGRESS.md                  # Nhật ký tiến độ 5 bước
├── COVERAGE.md                  # Báo cáo kiểm tra độ phủ 100% tài liệu
├── css/
│   └── style.css                # Giao diện (Light/Dark mode, responsive)
├── js/
│   ├── storage.js               # Quản lý localStorage & Export/Import JSON
│   ├── data-loader.js           # Nạp JSON (HTTP) hoặc bundle.js (file://)
│   ├── theory.js                # Phân hệ Học lý thuyết & Nghị định 68/2026
│   ├── flashcards.js            # Phân hệ Flashcard Tiếng Anh
│   ├── exam.js                  # Phòng thi thử, Luyện chủ đề & Xem kết quả
│   ├── mistakes.js              # Sổ lỗi sai & Luyện lại
│   └── app.js                   # Điều hướng & Dashboard
├── data/
│   ├── manifest.json            # Khai báo danh sách đề & tài liệu
│   ├── bundle.js                # Gói dữ liệu offline cho chế độ file://
│   ├── questions/               # Ngân hàng câu hỏi JSON (376 câu)
│   └── theory/                  # Nội dung lý thuyết & từ vựng JSON
└── scripts/
    ├── validate_data.py         # Kiểm định schema & đáp án gốc
    └── build_bundle.py          # Đóng gói lại data/bundle.js
```

---

## Hướng dẫn thêm đề thi mới sau này
1. Tạo một file JSON mới trong `data/questions/` (ví dụ `de_moi.json`) theo đúng schema câu hỏi chuẩn.
2. Thêm đường dẫn file vào mảng `"question_files"` và thêm thông tin đề vào `"exams"` trong `data/manifest.json`.
3. Chạy lệnh kiểm tra & đóng gói lại bản `file://`:
   ```powershell
   python scripts/validate_data.py
   python scripts/build_bundle.py
   ```
