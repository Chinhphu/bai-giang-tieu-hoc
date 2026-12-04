# 🌟 BỘ THƯ VIỆN DÙNG CHUNG KHỐI 1 (LỚP 1)
**Thư viện dùng chung cho các bài Tin học Lớp 1 (`tiet-01` đến `tiet-35`)**

> Các trang chưa có nội dung chương trình được giữ trống; không nhân bản nội dung bài mẫu sang những tiết trống nếu chưa có nội dung bài học. Toàn bộ các tiết đã soạn đều áp dụng kiến trúc Phòng máy (`../../shared/js/team-hub.js`, `../../shared/js/review-export.js`) đồng bộ với phần còn lại của repo.

---

## 🎯 1. QUY TẮC BẮT BUỘC (CRITICAL RULES)
1. **100% Giao Diện Tiếng Việt:** Không một từ tiếng Anh trên nút bấm, nhãn, thông báo. Nút bấm kèm Emoji trực quan, cỡ chữ cực lớn, font tròn trịa dễ đọc (`'Baloo 2'`, `'Nunito'`, `'Segoe UI'`).
2. **100% Offline-First:**
   - Đồ họa vẽ bằng CSS3, SVG, HTML5 Canvas và Emoji.
   - Âm thanh được tổng hợp bằng **Web Audio API**.
   - Không nạp thư viện, font hoặc tài nguyên qua CDN; báo cáo dùng CSV UTF-8 có BOM qua `shared/js/core.js`.
   - Dữ liệu học sinh nạp tập trung từ tệp JS dùng chung toàn trường `../../assets/data/students_all_2026_2027.js` (`window.SCHOOL_STUDENTS_2026_2027`) qua `core.js` (`getClassStudents`, `loadLessonStudents`), hoạt động 100% trên cả HTTP lẫn mở offline `file:///`.
3. **Chặn Phím F5 Của Học Sinh:**
   - Tự động chặn `F5`, `Ctrl+R`, `Alt + Mũi tên`, `Backspace` ngoài ô nhập và chuột phải.
   - Khi giáo viên chủ động làm lại bài, gọi `window.allowPageReload()` trước `location.reload()`.

Giao diện dùng chung hỗ trợ cuộn nội dung dài, bố cục màn hình nhỏ, phím điều hướng dễ nhận biết và giảm chuyển động khi người dùng bật chế độ hạn chế chuyển động.

---

## 📂 2. CẤU TRÚC THƯ MỤC `khoi-1/shared/`

```text
khoi-1/shared/
├── style.css         # Màu sắc, nút bấm, sidebar, bố cục co giãn (cho phép menu điều khiển ẩn/hiện bằng nút Hamburger ☰) và hỗ trợ màn hình nhỏ
├── gacha.js          # Hệ thống Popup Vòng quay Gacha 6 chế độ & Bộ âm thanh Web Audio API
├── components.js     # Sidebar Khối 1 (<khoi1-sidebar>), widget cầm chuột, lưu trạng thái, xuất CSV
└── README.md         # Hướng dẫn kiến trúc và sử dụng API (Khung mẫu chuẩn xem tại ../../shared/template.html)
```

---

## 🎲 3. 6 CHẾ ĐỘ VÒNG QUAY GACHA GỌI TÊN (`gacha.js`)

1. **🦆 Bắt Vịt 3D (Cần cẩu gắp vịt):** Hồ nước với đàn vịt đeo bảng tên học sinh đang bơi lội, cần cẩu 3D hạ xuống kẹp vịt bay lên giữa màn hình kèm tiếng vịt kêu quạc quạc và pháo hoa.
2. **🏁 Đua Vịt Siêu Tốc:** 4-6 chú vịt mang tên học sinh chưa được gọi đua nước về đích, kèm bình luận tự động vui nhộn.
3. **🪢 Kéo Co Đại Chiến:** Hai đội thú kéo dây thừng kịch tính, nơ đỏ giằng co qua lại rồi bứt phá hiện tên học sinh chiến thắng.
4. **🥚 Đập Trứng Khủng Long:** 5 quả trứng sắc màu lắc lư, đập vỡ vỏ trứng bé khủng long ôm thẻ bài học sinh bước ra.
5. **🎡 Vòng Quay Cầu Vồng:** Vòng quay Canvas mượt mà kèm âm thanh "tạch tạch" khi kim chỉ lướt qua nan quạt.
6. **🎁 Mở Rương Kho Báu:** Rương vàng rung lắc phát sáng rồi bung nắp bắn ra thẻ bài vàng óng tên học sinh.

### 👥 Tính Năng Gọi Đôi (Tiết kiệm thời gian chuyển tiếp):
Khi Gacha dừng lại, hệ thống hiển thị cùng lúc:
- **👤 Đang thực hành: [Tên HS 1]**
- **⏳ Chuẩn bị kế tiếp: [Tên HS 2]**

### ⚡ 3 Nút Thao Tác Nhanh:
- `✅ Đã lên thực hành`: Ghi nhận hoàn thành, chuyển sang danh sách "Đã lên bảng", bạn kế tiếp tự động lên thay thế.
- `🚫 Mời về chỗ (Chưa để bút chì / Làm ồn)`: Còi buzzer cảnh báo, hủy lượt vì vi phạm kỷ luật phòng máy ("Đặt cây bút chì ngay ngắn mới được cầm chuột").
- `😷 Vắng mặt / Bỏ qua`: Bỏ qua tạm thời trong buổi học.

### 🎲 Cơ Chế "Gacha Tới Khi Nào Trúng Thì Thôi" & Không Gán Tổ Cố Định:
- **Thực tế lớp học:** Mỗi tuần/buổi học học sinh đều đổi chỗ ngồi trong phòng máy, nên dữ liệu học sinh từ `../../assets/data/students_all_2026_2027.js` là danh sách phẳng theo lớp, **tuyệt đối KHÔNG gán tổ cố định**.
- **Không phải lỗi:** Khi thi đua theo tổ, việc quay Gacha ra tên bạn ở tổ khác là **hoàn toàn bình thường và đúng thiết kế, KHÔNG PHẢI LỖI**. Giáo viên chỉ cần bấm Gacha liên tục cho tới khi ra bạn thuộc tổ đang tới lượt thì chốt.
- Tuân thủ nguyên tắc *Picked ≠ Done*: Bấm Gacha nhiều lần không làm mất lượt của học sinh.

---

## 🖱️ 4. WIDGET KIỂM TRA TƯ THẾ CẦM CHUỘT 5 GIÂY (`components.js`)
- Hình vẽ SVG chuột máy tính cực lớn với chú giải màu sắc trực quan:
  - **Ngón trỏ = Nút trái (Màu đỏ):** Bấm chọn, nháy đúp.
  - **Ngón giữa = Nút phải (Màu xanh):** Bấm chuột phải, mở menu.
  - **Lắc nhẹ bằng cổ tay:** Mũi tên cong minh họa thả lỏng cổ tay.
- Giáo viên chấm nhanh bằng 2 nút:
  - `👍 Cầm chuột ĐÚNG (+Điểm)`
  - `⚠️ Cầm chuột còn gồng/sai (Nhắc nhở)`
- Tự động lưu vào lịch sử đánh giá Thông tư 27 của học sinh.

---

## 📊 5. XUẤT FILE BÁO CÁO CSV CUỐI TIẾT
- Toàn bộ hệ thống xuất định dạng **CSV chuẩn UTF-8 có BOM (`\uFEFF`)**, đảm bảo mở trực tiếp bằng Microsoft Excel, Google Sheets mà không bị lỗi font Tiếng Việt.
- **Quy cách đặt tên file chuẩn thống nhất:**
  `KetQua_TinHoc1_Lop_{Lop}_Tiet_{Tiet}_Ngay_{YYYY}-{MM}-{DD}_{HH}h{MM}p{SS}s.csv`
  *(Ví dụ: `KetQua_TinHoc1_Lop_1-6_Tiet_08_Ngay_2026-10-31_14h30p25s.csv`)*
- Cột thông tin chuẩn SMAS & Thông tư 27: STT, Mã học sinh, Họ và tên, Lớp, Trạng thái thực hành, Kỹ năng cầm chuột, Kỹ năng thao tác chuột, Kỷ luật phòng học, Xếp loại TT27 (T/H/C), Nhận xét tự động sư phạm.
- Tích hợp hàm `buildExportFileName` và `exportRows` / `LessonExport` dùng chung.

---

## 🚀 6. HƯỚNG DẪN TẠO TIẾT MỚI (VÍ DỤ `khoi-1/tiet-02/index.html`)

Nạp các tài nguyên nội bộ trong `<head>` (điều chỉnh đường dẫn theo độ sâu thư mục). Không nhúng CDN:
```html
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Tin học 1 - Tiết 02</title>
  <script src="../../shared/js/prevent-reload.js"></script>
  <script src="../../assets/data/students_all_2026_2027.js"></script>
  <script src="../../shared/js/core.js"></script>
  <link rel="stylesheet" href="../shared/style.css">
  <script src="../shared/gacha.js"></script>
  <script src="../shared/components.js"></script>
</head>
<body>
  <div class="k1-layout">
    <!-- Sidebar tự động nạp lớp 1_6 -->
    <khoi1-sidebar default-class="1_6"></khoi1-sidebar>

    <!-- Sân khấu chính của bài học -->
    <main class="k1-stage">
      <header class="k1-stage-header">
        <h1 class="k1-lesson-title">🖱️ NỘI DUNG TIẾT HỌC</h1>
      </header>
      <!-- Nội dung bài học của bạn -->
    </main>
  </div>
</body>
</html>
```
