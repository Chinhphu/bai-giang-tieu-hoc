# Tài nguyên dùng chung Khối 5

Các bài giảng có cùng khung lớp học theo chuẩn Tiết 07. Nội dung slide và hoạt động riêng của từng tiết vẫn nằm trong `tiet-XX/index.html`; những phần khung lặp lại được cung cấp từ thư mục này.

## Thành phần hiện có

- `style.css`: giao diện cơ sở và kiểu cho khung cài đặt, sidebar, slide, bảng điểm, modal và màn hình tổng kết.
- Web Components & tiện ích dùng chung (`../../shared/js/core.js`, `../../shared/js/ui-components.js`, `../../shared/js/prevent-reload.js`): hỗ trợ `<lesson-*>` và alias `<khoi5-setup>`, `<khoi5-sidebar>`, `<khoi5-student-modal>`, `<khoi5-summary>`, bộ chọn lớp đa khối 1–5, toast và xuất CSV.
- Các module chuyên biệt dùng chung ở gốc repo:
  - `../../shared/js/ooxml-core.js` (nạp trước `../../shared/js/docx-grader.js` để sinh/chấm tệp `.docx` offline và thống nhất `OoxmlCore.setupOfficeDropzone`).
  - `../../shared/js/demon-mode.js`: logic Phe Quỷ v2 (áp dụng **độc quyền cho Khối 5**, mỗi em là cá thể độc lập 1000 Xu, phạt `-100/-150 Xu` chia đều cho Loài Người, Nổ Tung 💥 → Slime Câm Lặng 🟢🔇).
  - `../../shared/js/team-hub.js` & `../../shared/js/review-export.js` (từ Tuần 14+): đồng bộ phòng máy `Local Grade → Auto-Sync`, Bảng Chiếu Live trên máy GV, rà soát Slide 6–7 và xuất CSV Multi-Section.
- Khung tạo tiết mới chuẩn dùng chung tại `../../shared/template.html`.

## Cách dùng component

Nạp CSS và script trong `<head>` của trang tiết:

```html
<link rel="stylesheet" href="../../shared/css/core.css">
<link rel="stylesheet" href="../shared/style.css">
<script src="../../shared/js/prevent-reload.js"></script>
<script src="../../assets/data/students_all_2026_2027.js"></script>
<script src="../../shared/js/core.js"></script>
<script src="../../shared/js/ui-components.js"></script>
<!-- Tùy tiết học: ooxml-core.js + docx-grader.js, demon-mode.js, và (Tuần 14+) team-hub.js + review-export.js -->
```

Đặt component cài đặt trong `<body>`. Thuộc tính nội dung cho phép cấu hình nhãn và lựa chọn mặc định theo từng tiết:

```html
<khoi5-setup
  heading="TIN HỌC 5 · BÀI ..."
  description="TÊN BÀI HỌC (TIẾT ...)"
  team-label="Số lượng tổ (Tối đa 6):"
  team-unit="Tổ"
  default-class="5_2"
  default-teams="4">
</khoi5-setup>
```

Các thuộc tính tùy chọn: `starting-score-label`, `start-label`. Component giữ nguyên các ID `s-class` và `s-teams` để tương thích với logic khởi tạo của bài (danh sách học sinh nạp trực tiếp tự động từ JSON chuẩn).

Đặt sidebar bên trong `#app`. Sidebar tạo vùng `#teams`, nút thêm học sinh, nút tổng kết và điều hướng slide:

```html
<khoi5-sidebar></khoi5-sidebar>
```

Các thuộc tính tùy chọn: `title`, `quick-action="gacha"`, `gold-board`, `navigation="false"`, `page-indicator`. Nút chỉ được thêm khi thuộc tính tương ứng được khai báo.

*Lưu ý về bố cục màn chiếu:* Các menu điều khiển, thanh công cụ Giáo viên (Teacher Toolbar) hoặc sidebar quản lý hoàn toàn cho phép thiết kế ẩn/hiện thông qua nút Hamburger (`☰`) (ví dụ dạng Side Drawer) để giải phóng 100% diện tích màn chiếu cho học sinh quan sát bài giảng.

Modal và màn hình tổng kết cũng cấu hình qua thuộc tính để giữ lại các hàm/ID riêng của từng bài:

```html
<khoi5-student-modal
  textarea-id="hs-input"
  close-handler="closeAddHs"
  save-handler="saveAddHs">
</khoi5-student-modal>
<khoi5-summary heading="📋 Quản lí học sinh các tổ"></khoi5-summary>
```

Modal chấp nhận `cancel-label`; summary chấp nhận `export-label` và `gold-board` cho nút xem bảng vàng.

## Cơ chế Xuất Báo Cáo CSV & Đồng Bộ Google Drive

Toàn bộ các tiết Tin học 5 xuất file báo cáo ở định dạng **CSV chuẩn UTF-8 có BOM (`\uFEFF`)**:
1. **Quy cách đặt tên file chuẩn thống nhất (Đưa Ngày lên trước Giờ để tự động sort theo tên):**
   `KetQua_TinHoc{Khoi}_Lop_{Lop}_Tiet_{Tiet}_Ngay_{YYYY}-{MM}-{DD}_{HH}h{MM}p{SS}s.csv`
   *(Ví dụ: `KetQua_TinHoc5_Lop_5-2_Tiet_07_Ngay_2026-10-31_15h40p12s.csv`)*
   *(Khi dạy chéo khối/đảo bài: Tự động cập nhật Khối và Lớp theo lớp thực tế, ví dụ chọn lớp 4/1 thì tên file sẽ là `KetQua_TinHoc4_Lop_4-1_...`)*
2. Báo cáo nhiều sheet (Bảng Điểm Tổ, Đánh Giá Từng Em TT27/SMAS, Nhật Ký Chi Tiết) được chuyển đổi thành multi-section CSV chuẩn, phân chia trực quan bằng tiêu đề `=== TÊN PHẦN ===`.
3. Hàm `uploadCsvToDrive(sections, fileName)` trong `../../shared/js/core.js` mã hóa dữ liệu Base64 với MIME `text/csv;charset=utf-8` gửi lên Google Apps Script Web App và fallback tải file về máy giáo viên nếu không có kết nối mạng.

## 🎲 Quy Chuẩn Gọi Tên & Gacha Thi Đua Theo Tổ ("Gacha tới khi trúng thì thôi")

1. **Không gán tổ cố định ngay từ đầu:**
   - Trong thực tế giảng dạy, mỗi lần gặp lại bất kỳ lớp nào (sau mỗi tuần/buổi học) thì học sinh lớp đó lại đổi chỗ ngồi một lần.
   - Do đó, danh sách học sinh nạp tập trung từ `../../assets/data/students_all_2026_2027.js` (`window.SCHOOL_STUDENTS_2026_2027`) là danh sách phẳng, **hoàn toàn KHÔNG gán sẵn tổ cố định**. AI Agent tuyệt đối không tự ý gán cứng `team: i % numTeams` rồi ép buộc học sinh phải thuộc tổ đó trong code.
2. **Cơ chế "Gacha tới khi nào trúng thì thôi":**
   - Khi bước vào vòng thi đấu theo Tổ, việc bấm Gacha quay ngẫu nhiên cả lớp mà trúng bạn đang ngồi ở Tổ khác là **hoàn toàn bình thường và đúng chủ đích thiết kế, KHÔNG PHẢI LỖI (NOT A BUG)**.
   - Giáo viên chỉ cần **bấm nút Gacha liên tục cho tới khi nào quay trúng tên một em đang ngồi ở Tổ đang tới lượt** thì dừng lại và chốt em đó lên bảng.
   - Tuân thủ nguyên tắc *Picked ≠ Done*: Bấm Gacha lướt qua nhiều em hoàn toàn không làm mất lượt của các em đó. Em nào thực hiện xong thử thách mới tính là hoàn thành (`playedStudents`). Giáo viên cũng có thể chọn trực tiếp từ danh sách dropdown nếu có bạn xung phong.

## Trạng thái áp dụng

- Tiết 03–07 dùng chung component cài đặt, sidebar, modal học sinh, màn hình tổng kết và thông báo toast; mỗi trang vẫn giữ nguyên hoạt động và nội dung slide đặc thù.
- Tiết 07 là trang tham chiếu về bố cục và cách tổ chức bài; template cũng dùng các component này.
- Các tiết chưa có nội dung vẫn để trống. Khi tạo bài mới, sao chép template vào thư mục tiết, đổi thông tin cấu hình và bổ sung nội dung bài học.
