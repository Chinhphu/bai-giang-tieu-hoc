# bai-giang-tieu-hoc
Slide bài giảng HTML/CSS/JS cho khối 1, 2, 3, 4, 5 và Kho mini-games.

## 🛡️ Hệ thống chống tải lại trang & bảo vệ dữ liệu tiết học (`prevent-reload`)

Để đảm bảo học sinh không vô tình thao tác làm mất điểm số, danh sách học sinh và dữ liệu bài giảng, toàn bộ hệ thống đã được tích hợp bộ bảo vệ tự động:

### 1. Các hành vi bị cấm / vô hiệu hóa:
- **Phím F5, Ctrl + R**: Bị chặn ngay lập tức, hiển thị thông báo nhắc nhở màu đỏ để bảo vệ dữ liệu tiết học.
- **Phím Alt + Mũi tên trái / Alt + Mũi tên phải**: Bị chặn để ngăn quay lại (back/forward) trang trước.
- **Phím Backspace ngoài ô nhập liệu**: Bị chặn (chỉ cho phép xóa chữ khi đang gõ trong `input` hoặc `textarea`).
- **Chuột phải (Context menu)**: Bị khóa để tránh học sinh bấm nhầm vào menu chuột phải chọn *"Tải lại"* hoặc nghịch mã nguồn (*Giáo viên nếu cần mở menu ngữ cảnh gốc chỉ cần giữ phím `Shift + Chuột phải`*).

### 2. Các hành vi được phép tải lại:
- **Ngoại lệ Hard Reload cho Giáo viên (khi chạy trên GitHub Pages):** Nhấn **`Ctrl + Shift + R`** hoặc **`Ctrl + Shift + F5`** (giữ phím `Shift`) để ép trình duyệt làm mới cache và tải mã nguồn bài giảng mới nhất.
- **Bấm nút Reload trên thanh địa chỉ của trình duyệt**: Khi bấm nút này, trình duyệt sẽ kích hoạt sự kiện `beforeunload` và bật hộp thoại cảnh báo xác nhận (*"Bạn có chắc muốn rời khỏi/tải lại trang này? Dữ liệu chưa lưu có thể bị mất"*).
  - Nếu học sinh vô tình bấm nhầm: Bấm **Hủy / Stay** để tiếp tục tiết học mà không mất dữ liệu.
  - Nếu giáo viên chủ động muốn tải lại: Bấm **Tải lại / Reload**.

### 3. Quy ước dùng chung cho các file HTML tạo mới sau này:
1. **Hồ sơ tiện ích dùng chung (`shared/js/`):** Nạp `prevent-reload.js`, `core.js`, `students_all_2026_2027.js`, `sfx.js`, `confetti.js`, `team-hub.js`, `review-export.js`, `ui-components.js` (nếu dùng Web Components), và `ooxml-core.js` trước `docx-grader.js` / `pptx-grader.js` (nếu sinh/chấm tệp `.docx`/`.pptx` offline). (Tham khảo khung chuẩn tại `shared/template.html`.)
2. **Nếu tạo HTML độc lập**: Chỉ cần chèn thẻ script sau vào trong `<head>`:
   ```html
   <!-- Chèn theo đúng độ sâu thư mục -->
   <script src="../../shared/js/prevent-reload.js"></script>
   ```
3. **Nếu trang có import `components.js` hoặc `common.js`**: Đã được nhúng sẵn module bảo vệ dự phòng, tự động kích hoạt.
4. **Hàm JavaScript hỗ trợ (nếu có nút Làm lại / Reset game có chủ đích)**:
   ```javascript
   window.allowPageReload(); // Cho phép reload trang mà không hiện cảnh báo
   location.reload();
   ```

---

## 📊 Quy chuẩn Xuất Dữ Liệu Báo Cáo (CSV) Toàn Repo

Toàn bộ hệ thống bài giảng (tất cả các khối 1, 2, 3, 4, 5 và games) chuyển đổi toàn diện sang định dạng **CSV chuẩn UTF-8 có BOM (`\uFEFF`)** thay cho định dạng `.xlsx`:

### 1. Quy cách đặt tên file chuẩn thống nhất (Đưa Ngày lên trước Giờ để tự động sort theo tên):
```text
KetQua_TinHoc{Khoi}_Lop_{Lop}_Tiet_{Tiet}_Ngay_{YYYY}-{MM}-{DD}_{HH}h{MM}p{SS}s.csv
```
- **Khối**: `1`, `2`, `3`, `4`, `5`.
- **Lớp**: Ký tự `/` hoặc `_` được chuẩn hóa thành `-` an toàn (ví dụ: `3/2` hay `3_2` thành `3-2`).
- **Tiết**: Định dạng 2 chữ số (ví dụ: `Tiet_06`, `Tiet_08`).
- **Ngày (Năm-Tháng-Ngày ISO)**: `Ngay_{YYYY}-{MM}-{DD}` (ví dụ: `Ngay_2026-10-31`, `Ngay_2026-11-03`).
- **Thời gian (Giờ-Phút-Giây 24h)**: `{HH}h{MM}p{SS}s` (ví dụ: `14h30p25s`, `16h45p10s`).
- *Lợi ích:* Tên file tự động sắp xếp theo thứ tự thời gian từ cũ đến mới (hoặc mới đến cũ) khi sắp xếp theo Tên (Name) trong Windows File Explorer hoặc Google Drive.
- *Ví dụ mẫu:*
  - `KetQua_TinHoc2_Lop_2-2_Tiet_09_Ngay_2026-11-03_16h45p10s.csv`
  - `KetQua_TinHoc3_Lop_3-2_Tiet_06_Ngay_2026-10-31_14h30p25s.csv`
  - `KetQua_TinHoc5_Lop_5-1_Tiet_07_Ngay_2026-10-31_09h15p40s.csv`

### 2. Các hàm dùng chung (Đã tích hợp trong `shared/js/core.js`, `shared/js/prevent-reload.js` và `components.js` của từng khối):
- **`window.buildExportFileName({ grade, classId, lesson, prefix, ext })`**: Sinh tên file chuẩn theo quy cách trên. Khi giáo viên dạy chéo khối (ví dụ bài Khối 5 dạy cho Lớp 4/2), hàm tự động nhận diện Khối thực tế `4` từ mã lớp `4_2` để sinh đúng tên file `KetQua_TinHoc4_Lop_4-2_...csv`.
- **`window.exportToCsv(data, fileName, options)`**: Xuất dữ liệu bảng hoặc dữ liệu nhiều phần (multi-section) ra file CSV UTF-8 có BOM.
- **`window.uploadCsvToDrive(data, fileName, options)`**: Gửi Base64 CSV đồng bộ về Google Apps Script Web App và Google Drive, tự động fallback tải file về máy giáo viên nếu offline.
- **`window.uploadExcelToDrive`**: Bridge tương thích ngược, tự động gọi `uploadCsvToDrive` để đảm bảo không gãy code cũ.
- **Báo cáo nhiều bảng/sheet**: Được phân chia tự động và trực quan bằng tiêu đề `=== TÊN PHẦN ===`, mở tốt trên mọi phần mềm bảng tính.

---

## 🏫 Bộ Chọn Lớp Đa Khối Linh Hoạt (Khối 1 - Khối 5) & Dạy Đảo Bài Toàn Repo

Để phục vụ các tình huống giảng dạy thực tế đặc thù của Giáo viên (đảo bài Khối 4 lên Khối 5, Khối 3 cho Khối 4, ôn tập hoặc dạy bù liên khối):
1. **Dropdown chọn lớp hỗ trợ 100% các lớp trong toàn trường:** Mọi bài giảng từ Khối 1 đến Khối 5 đều cho phép chọn bất kỳ lớp nào từ Khối 1 đến Khối 5 qua menu phân nhóm `<optgroup>` gọn gàng.
2. **Nạp dữ liệu học sinh tập trung:** Tự động nạp danh sách học sinh (đủ 48 lớp Khối 1–5, sĩ số cập nhật linh hoạt theo dữ liệu năm học) từ nguồn duy nhất `assets/data/students_all_2026_2027.js` (`{ hoTen, ten, ngaySinh, gioiTinh }`) và tự động phân biệt học sinh trùng họ tên `(1)`, `(2)`.
3. **Báo cáo CSV thích ứng linh hoạt:** Dù là bài giảng của khối nào, khi chọn lớp nào thì file CSV xuất ra sẽ ghi nhận chính xác Khối & Lớp thực tế đó.

---

## 📜 Ngân Hàng Câu Hỏi: Duy Nhất 1 File `quests.js` (Offline-First & DRY)

- Toàn bộ ngân hàng câu hỏi, thử thách, vụ án trắc nghiệm được tách riêng đặt tại **DUY NHẤT 1 file `quests.js`** (`window.QUESTS_DATA = [...]`) nằm ngay cạnh `index.html`.
- Bỏ hẳn file `quests.json` để triệt tiêu lỗi không đồng bộ dữ liệu (DRY) và tránh hoàn toàn lỗi chặn CORS khi mở bằng giao thức tệp `file:///...`.

---

## ⚡ Hệ thống Tự Động Lưu LocalStorage & Phục Hồi Khi Cúp Điện (Crash Recovery)

Phòng máy tính tiểu học thường xuyên gặp sự cố cúp điện đột ngột hoặc học sinh/giáo viên lỡ tắt tab trình duyệt. Hệ thống giải quyết triệt để:
1. **100% file HTML tự động lưu (Auto-Save) & Lưu chi tiết đánh giá từng em:**
   - **Lưu chi tiết 100% để đánh giá học sinh theo TT27:** Toàn bộ điểm số từng tổ/cá nhân, chuỗi thắng (dây streak), tiến trình slide/câu hỏi, câu trả lời của từng em, lỗi thao tác (misclicks, phím sai), xếp loại T/H/C và nhận xét SMAS được lưu trữ chi tiết đầy đủ vào `localStorage`.
   - Cú pháp key độc nhất: `bgtieu_hoc_k{Khoi}_tiet_{Tiet}_{Lop}_state` (hoặc `bgtieu_hoc_game_{GameId}_state`).
2. **Cảnh báo khi bộ nhớ gần đầy (Storage Quota Alert):**
   - Do chạy trên cùng domain GitHub Pages (~5MB bộ nhớ), nếu bộ nhớ đạt ngưỡng đầy, hệ thống **tự động hiện thông báo Toast để nhắc nhở Giáo viên**: *"⚠️ Bộ nhớ tạm trên trình duyệt gần đầy! Thầy/Cô hãy xuất file CSV rồi bấm '🔄 Dạy Lớp Mới' ở Sidebar để làm mới bộ nhớ cho lớp tiếp theo!"*.
   - Hệ thống tuyệt đối không tự ý xóa ngầm dữ liệu của giáo viên.
3. **Tự động khôi phục (Resume Session):**
   - Khi mở lại file HTML sau khi có điện lại hoặc mở lại trình duyệt, hệ thống tự động nhận diện phiên học dở dang và khôi phục toàn vẹn dữ liệu kèm Toast thông báo xanh ngọc.
4. **Nút "Dạy Lớp Mới" (Clear Session) an toàn:**
   - Đặt gọn gàng duy nhất 1 nút trong Sidebar của Giáo viên, có hộp thoại `confirm()` xác nhận trước khi xóa, và chỉ xóa đúng key của tiết đó (tuyệt đối không làm ảnh hưởng bài khác), giúp giải phóng bộ nhớ cho lớp học tiếp theo.

---

## 🎯 Cơ Chế Bảng Điểm Tối Giản & Can Thiệp Sửa Điểm Khi Bấm Nhầm

Để tránh tâm lý ức chế cho học sinh khi bấm nhầm hoặc cần điều chỉnh điểm công bằng:
1. **Sửa nhanh tại chỗ (Inline `<input type="number">` — Không `prompt()`, không icon bút)**: Nhấp trực tiếp vào con số điểm (hoặc chuỗi dây streak) trên thẻ tổ để biến đổi thành ô `<input type="number">`, gõ số mới rồi nhấn `Enter`/blur để lưu hoặc `Esc` để hủy. Không nhồi nhét nút mini `+50`, `+100`, `-50`, `-100`.
2. **Nút phạt ồn 1-chạm (`🤫 -10%`)**: Mỗi thẻ tổ chỉ có duy nhất 1 nút phạt ồn trừ 10% tổng điểm hiện tại, phát âm thanh cảnh báo + đọc nhanh tên tổ Tiếng Anh (`"Team 1"`, ...) kèm Toast nhắc nhở trên màn chiếu.
3. **Đồng bộ tự động tức thì**: Bảng xếp hạng (Rank, Đồng hạng Tie-Ranking), `localStorage` (`TeamHub.recordManualOffset` nếu dùng Live) và báo cáo CSV tự động tính toán lại ngay khi điểm số được điều chỉnh.

---

## 🎓 Khung Kiến Trúc Sư Phạm & Trải Nghiệm Học Sinh Tiểu Học (Universal Primary Pedagogy & UX)

Áp dụng đồng bộ cho toàn bộ 5 khối (Khối 1 đến Khối 5) và 100% chủ đề bài học:
1. **Flow bài dạy 4 pha chuẩn mực**:
   - **Pha 1 — Khởi động & Tạo tâm thế (The Hook)**: Bắt đầu bằng tình huống có vấn đề, câu chuyện, câu đố hoặc minigame ngắn để học sinh *tự khám phá và phát biểu mục tiêu bài*, tuyệt đối không áp đặt lý thuyết ngay đầu giờ.
   - **Pha 2 & 3 — Khám phá & Thực hành có Chuyển tiếp mượt mà (Transitions)**: Bắt buộc có câu nối mang tính nhân quả/logic giữa các chặng bài học, duy trì dòng chảy nhận thức tự nhiên của trẻ.
   - **Pha 4 — Chốt kiến thức 5 phút cuối (Active Recall)**: Dành trọn 5 phút cuối tiết để học sinh tự nhớ lại và nói ra các bài học cốt lõi trước, giáo viên bổ sung và chốt thẻ ghi nhớ trước khi vinh danh. Luôn chuẩn bị đủ số lượng câu hỏi/lượt củng cố cho **TẤT CẢ các tổ đang chơi** để đảm bảo công bằng điểm số.
2. **Ghi bài 1 lần duy nhất đầu giờ & CẤM Timer khi chép bài**:
   - Chỉ ghi Thứ ngày + đúng 2 chữ **`Tin học`** + Tên bài học + tóm tắt tối giản 1 đoạn ngắn (chỉ ở Tiết 1; Tiết 2+ chỉ ghi tựa bài, tuyệt đối không bắt chép lắt nhắt nhiều chặng để dành trọn thời gian thực hành máy tính).
   - **TUYỆT ĐỐI CẤM** đặt đồng hồ đếm ngược (Timer) khi học sinh chép bài để tránh ức chế tâm lý và hoảng loạn.
   - Khung chép bài nền trắng tinh khiết (`.notebook.clean`), chữ siêu to, chuẩn 1 nút Zoom `⛶` / 1 nút Tắt `✖` duy nhất.
3. **Nguyên lý Trực quan hóa (Concrete over Abstract) & Đối chiếu SGK**:
   - Cụ thể hóa mọi khái niệm trừu tượng thành ẩn dụ đời sống quen thuộc (thư mục như ngăn kéo, thuật toán như công thức bánh...); cụ thể hóa thao tác vật lý bằng so sánh cơ thể và mã màu thị giác, tránh dùng số liệu cơ học khô khan.
   - Luôn gắn badge đối chiếu tài liệu `📖 Xem Hình X - Trang Y (SGK)` ở các nội dung chi tiết để học sinh kết hợp màn chiếu lớn và sách in trên bàn.
4. **Tương tác 100% Không Đạo Cụ & Gacha Thông Minh Theo Tổ**:
   - **Tương tác Thể chất Không Đạo Cụ (Zero-Prop):** Triệt tiêu hoàn toàn đạo cụ giấy tờ (bảng con, hoa xoay ABCD...). Học sinh biểu quyết bằng cử chỉ tay trực quan (giơ 1-2-3-4 ngón tay tương ứng A-B-C-D, hai tay chữ X / vòng tay chữ O, thả tim / Like) kết hợp Gacha bốc thăm trên màn hình lớn.
   - **Gacha linh hoạt theo Tổ ("Gacha tới khi nào trúng thì thôi"):**
     - *Thực tế lớp học:* Học sinh đổi chỗ ngồi liên tục mỗi tuần/buổi học, do đó hệ thống **chủ đích KHÔNG gán tổ cố định** trong dữ liệu JSON/danh sách học sinh.
     - *Không phải lỗi:* Việc đến lượt Tổ này nhưng bấm Gacha ra tên em thuộc Tổ khác là **hoàn toàn bình thường và đúng thiết kế**, KHÔNG PHẢI LỖI.
     - Giáo viên chỉ cần **bấm nút Gacha liên tục cho tới khi nào quay trúng tên một bạn đang ngồi ở Tổ tới lượt thì chốt** (nguyên tắc *Picked ≠ Done*, bấm nhiều lần không mất lượt) hoặc chọn trực tiếp từ dropdown nếu có em xung phong.
   - **Linh hoạt 2 đến 6 Tổ:** UI có sẵn nút `[+ Thêm Tổ]` / `[- Bớt Tổ]` để điều chỉnh sĩ số tổ thi đấu linh hoạt đầu giờ.
   - **Widget chọn học sinh ở MỌI vị trí phát biểu:** Bố trí ô chọn tên + nút Gacha ở mọi hoạt động. Phân định rõ: phát biểu tự do chỉ log Telemetry cá nhân (không cộng điểm tổ); chỉ khi vào Game/Đấu trường chính thức mới tính điểm vào Tổ thi đua.
   - **Khẩu lệnh giáo viên rõ ràng, dứt khoát** (*"Hành động + Đối tượng + Thời điểm"*); cấm câu hỏi ngược do dự ("phải không?").
5. **Dàn dựng Bàn phím Máy tính Ảo Chuẩn Công Thái Học (Realistic ANSI Layout)**:
   - Khi dựng bàn phím trên HTML/CSS: Bắt buộc đúng chuẩn độ thụt lùi hàng thực tế (Q thụt so với 1, A thụt so với Q, Z thụt so với A).
   - Canh đều tuyệt đối 2 bên mép (mép trái phẳng tắp, mép phải phẳng tắp 100%, tỷ lệ tổng $15\text{U}$ mỗi hàng).
6. **Menu Điều Khiển Ẩn/Hiện Bằng Nút Hamburger (`☰`)**:
   - Cho phép các menu điều khiển, thanh công cụ giáo viên (Teacher Toolbar) hoặc sidebar quản trị được thu gọn và ẩn/hiện bằng nút Hamburger (`☰`) (dạng Drawer trượt ra/vào).
   - Tối ưu hóa 100% diện tích màn chiếu TV cho học sinh tập trung quan sát bài giảng, không bị phân tâm bởi các nút bấm kỹ thuật.

---

## 😈 Cơ Chế Phe Quỷ v2: Bất Công Công Khai (Chỉ Dành Riêng Cho Khối 5 / Lớp 5)

Áp dụng **ĐỘC QUYỀN CHO KHỐI 5** khi gặp các lớp cá biệt có học sinh cố tình phá bĩnh, chống đối (`shared/js/demon-mode.js`). *Tuyệt đối không áp dụng cho Khối 1, 2, 3, 4 vì tâm lý học sinh còn nhỏ, chỉ nên giáo dục tích cực.*
1. **Triết lý Bất Công Công Khai & Cá Thể Độc Lập:** Tuyên bố thẳng trên UI: *"Phe Quỷ luôn chịu sự bất công của hệ thống"*. Mỗi em trong Phe Quỷ là một **cá thể độc lập** sở hữu quỹ điểm cá nhân riêng `1000 Xu` (**không có "Tổ Quỷ" điểm chung**).
2. **Bãi bỏ hoàn toàn "Quỷ Vương cầm máy" & "Quỹ Cứu Trợ":** Học sinh quậy phá tuyệt đối không được cầm quyền điều khiển máy chiếu; điểm phạt được chia đều ngay lập tức cho các tổ Loài Người (không để hộp Quỹ Cứu Trợ thừa thãi).
3. **Hệ số Bất Công (Hardcore Handicap):**
   - **Đúng:** Chỉ nhận **50% điểm thưởng** (`+50 Xu` thay vì `+100 Xu`, trần tối đa không vượt sàn `1000 Xu`).
   - **Sai / Phạt trật tự:** Phạt trừ trực tiếp vào điểm cá nhân (`-100 Xu` hoặc `-150 Xu`), toàn bộ số điểm bị phạt **chia đều ngay cho các tổ Loài Người**.
   - **Gacha Bất Lợi:** Tỷ lệ gặp sự cố/virus trong game may rủi bị nâng lên **60% – 80%** (so với 20% – 30% của tổ thường).
4. **Nổ Tung 💥 (Vi phạm lần 3 hoặc `< 800 Xu`) → Slime Câm Lặng 🟢🔇 & Ân Xá `🕊️`:**
   - Khi vi phạm lần thứ 3, điểm cá nhân `< 800 Xu`, hoặc GV bấm `💥 Nổ`: toàn bộ điểm còn lại của em đó nổ tung chia đều cho các tổ Loài Người, điểm cá nhân về `0 Xu`, em bị phong ấn thành **Slime Câm Lặng 🟢🔇** (tước quyền thực hành/phát biểu, xếp loại TT27 mức **C**).
   - **Ân Xá (`🕊️ Trả về`):** Em nào nghiêm túc ngồi im chép bài, không vi phạm suốt 15–20 phút được giáo viên bấm nút trả về tổ gốc.

---

## 🖥️ Kiến Trúc Phòng Máy `TeamHub`, `Student Shell` & Phân Khu `arena/`

* **Phòng máy 3 chế độ (`shared/js/team-hub.js`, `vao/index.html`, `backend-gas/TeamHub.gs` — Áp dụng 100% toàn repo tiết dạy):**
  * Chuyển từ 1 máy TV (`legacy`) sang mô hình phòng máy tổng quát cho **100% mọi dạng bài** (trắc nghiệm, ghép chuột, luyện gõ phím WPM/Telex, Visual Novel/tình huống, mini-game tương tác, và thực hành Office `.docx`/`.pptx` dùng `ooxml-core.js`):
    **Trình duyệt máy HS chấm cục bộ (`Local Grade`) → Tự động gửi JSON kết quả (`Auto-Sync`) về máy Giáo viên → Máy GV chiếu Bảng Live (`summaryMetric`) cho cả lớp quan sát → Chỉ máy GV rà soát Slide 6–7 (`shared/js/review-export.js`) & xuất CSV lên Drive.**
  * **Cổng vào `vao/index.html` & Vỏ Học Sinh (`Student Shell`):** Học sinh vào trực tiếp qua `vao/index.html` (`role === 'team'`), bỏ qua màn Setup 3 vai trò và công cụ GV, hiển thị thanh trạng thái đỉnh ~48px, hỗ trợ sân khấu Full-focus hoặc 1 cột chia đôi màn hình (`500–600px`), tuyệt đối không lộ nút tải CSV dự phòng trước mặt học sinh.
* **Phân khu Đấu Trường Toàn Trường (`arena/`) & Kho Mini-games Độc Lập (`games/`):**
  * `arena/`: Độc lập hoàn toàn với `khoi-1..5` và `games/`, tổng hợp Bảng vàng 2 tầng theo từng năm học. Xem [arena/README.md](./arena/README.md).
  * `games/`: Kho mini-game chia sẻ độc lập cho người dùng khác, tuyệt đối không làm ảnh hưởng tới bài giảng `khoi-1..5` và `arena/`. Xem [games/README.md](./games/README.md).
