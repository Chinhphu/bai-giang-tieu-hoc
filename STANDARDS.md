# CẨM NANG QUY CHUẨN KỸ THUẬT & SƯ PHẠM TOÀN HỆ THỐNG (STANDARDS.md)
> **Dự án:** Slide bài giảng tương tác Tin học Tiểu học (Khối 1 - Khối 5)  
> **Phiên bản:** 2.0 (Chuẩn hóa toàn diện 2026-2027)  
> **Trạng thái:** Tài liệu sống (Living Document) — Sẵn sàng mở rộng và cập nhật theo yêu cầu của Giáo viên.

---

## 📑 MỤC LỤC
1. [Kiến trúc Tổng thể & Cấu trúc Thư mục](#1-kiến-trúc-tổng-thể--cấu-trúc-thư-mục)
2. [Bộ Quy tắc An toàn Tiết học & Chống Reload](#2-bộ-quy-tắc-an-toàn-tiết-học--chống-reload)
3. [Quy chuẩn Sư phạm: Flow Bài Dạy, UX Tiểu Học, Ghi Bài & Chốt Kiến Thức](#3-quy-chuẩn-sư-phạm-flow-bài-dạy-ux-tiểu-học-ghi-bài--chốt-kiến-thức)
4. [Vòng đời Gọi tên (Turn Lifecycle) & Cơ chế Gacha](#4-vòng-đời-gọi-tên-turn-lifecycle--cơ-chế-gacha)
5. [Hệ thống Đo lường Hành vi (Telemetry) & Đánh giá TT27 / SMAS](#5-hệ-thống-đo-lường-hành-vi-telemetry--đánh-giá-tt27--smas)
6. [Hệ thống Báo cáo CSV Chuẩn UTF-8 BOM & Đồng bộ Drive](#6-hệ-thống-báo-cáo-csv-chuẩn-utf-8-bom--đồng-bộ-drive)
7. [Design System & Bản sắc Typography theo Khối](#7-design-system--bản-sắc-typography-theo-khối)
   - 7.1 [Ma trận Nhận diện từng Khối](#71-ma-trận-nhận-diện-từng-khối)
   - 7.2 [Thông số Kỹ thuật Màn chiếu TV Lớp học (Tối Ưu Cho Người Ngồi Xa 8–10m)](#72-thông-số-kỹ-thuật-màn-chiếu-tv-lớp-học-tối-ưu-cho-người-ngồi-xa-810m)
   - 7.3 [Quy chuẩn Menu Điều Khiển & Thanh Công Cụ Giáo Viên: Cho Phép Ẩn/Hiện Bằng Nút Hamburger (`☰`)](#73-quy-chuẩn-menu-điều-khiển--thanh-công-cụ-giáo-viên-cho-phép-ẩnhiện-bằng-nút-hamburger-)
   - 7.4 [Quy Chuẩn Tinh Lọc Giao Diện (Zero-Clutter UI Copy), Chống Lỗi Scrollbar Bóp Nghẹt Element & Bố Cục 2 Cột Tỉ Lệ Vàng (1/3 — 2/3)](#74-quy-chuẩn-tinh-lọc-giao-diện-zero-clutter-ui-copy-chống-lỗi-scrollbar-bóp-nghẹt-element--bố-cục-2-cột-tỉ-lệ-vàng-13--23)
8. [Hệ thống Âm thanh Web Audio API (Offline Synthesizer) & Giọng đọc Tên Tổ (TTS)](#8-hệ-thống-âm-thanh-web-audio-api-offline-synthesizer--giọng-đọc-tên-tổ-tts)
   - 8.1 [Quy Chuẩn Bắt Buộc Khi Bấm Trừ Điểm: Tiếng Động Cảnh Báo + Chỉ Đọc Nhanh Tên Tổ Bằng Tiếng Anh Mặc Định (Web Speech API)](#81-quy-chuẩn-bắt-buộc-khi-bấm-trừ-điểm-tiếng-động-cảnh-báo--chỉ-đọc-nhanh-tên-tổ-bằng-tiếng-anh-mặc-định-web-speech-api)
9. [Hệ thống Lưu trữ LocalStorage Bắt Buộc & Phục Hồi Khi Cúp Điện (Crash Recovery & Auto-Save)](#9-hệ-thống-lưu-trữ-localstorage-bắt-buộc--phục-hồi-khi-cúp-điện-crash-recovery--auto-save)
10. [Hệ thống Điểm Khởi Đầu 1000đ, Xếp Rank Đồng Hạng & Can Thiệp Sửa Điểm/Chuỗi Dây Khi Thao Tác Nhầm](#10-hệ-thống-điểm-khởi-đầu-1000đ-xếp-rank-đồng-hạng--can-thiệp-sửa-điểmchuỗi-dây-khi-thao-tác-nhầm)
11. [Hệ thống Quản lý Quests & Câu hỏi bằng File quests.js Duy Nhất](#11-hệ-thống-quản-lý-quests--câu-hỏi-bằng-file-questsjs-duy-nhất)
12. [Hệ thống Tính Năng Ẩn: Cơ Chế "Phe Quỷ" Bất Công Công Khai (Chỉ Dành Riêng Cho Khối 5)](#12-hệ-thống-tính-năng-ẩn-cơ-chế-phe-quỷ-bất-công-công-khai-chỉ-áp-dụng-riêng-cho-khối-5--lớp-5)
13. [Hệ thống Dàn Dựng Bàn Phím Máy Tính Ảo Chuẩn Công Thái Học (Realistic ANSI Keyboard Layout)](#13-hệ-thống-dàn-dựng-bàn-phím-máy-tính-ảo-chuẩn-công-thái-học-realistic-ansi-keyboard-layout)
14. [Hệ thống Chọn Lớp Đa Khối Linh Hoạt & Nạp Dữ Liệu Học Sinh Toàn Repo](#14-hệ-thống-chọn-lớp-đa-khối-linh-hoạt--nạp-dữ-liệu-học-sinh-toàn-repo)
15. [Giao thức Cập nhật Quy chuẩn (Living Document Protocol)](#15-giao-thức-cập-nhật-quy-chuẩn-living-document-protocol)
16. [Quy Chuẩn Phòng Máy (`TeamHub`), Chấm Local Mọi Dạng Bài (`Local Grade → Auto-Sync`), Cổng Vào (`/vao/`) & Rà Soát Slide 6–7 (`review-export.js`)](#16-quy-chuẩn-phòng-máy-teamhub-chấm-local-mọi-dạng-bài-local-grade--auto-sync-cổng-vào-vao--rà-soát-slide-67-review-exportjs)

---

## 1. KIẾN TRÚC TỔNG THỂ & CẤU TRÚC THƯ MỤC

### 1.1 Cây thư mục dự án
```text
bai-giang-tieu-hoc/
├── AGENTS.md                  # Chỉ thị tối cao cho AI Agent
├── STANDARDS.md               # Cẩm nang kỹ thuật & sư phạm toàn diện (File này)
├── README.md                  # Hướng dẫn nhanh cho người dùng
├── assets/
│   ├── data/                  # Danh sách học sinh toàn trường niên khóa 2026-2027 (48 lớp, sĩ số cập nhật linh hoạt)
│   │   └── students_all_2026_2027.js
│   ├── fonts/                 # Bộ font Google Fonts (.woff2) chạy 100% offline
│   └── images/
│       └── minh-hoa/          # Kho ảnh minh họa dùng chung toàn hệ thống
├── shared/
│   ├── template.html          # Bộ khung bài giảng chuẩn duy nhất toàn hệ thống
│   ├── css/
│   │   ├── fonts.css          # Bộ @font-face cục bộ (.woff2) dùng chung (cả arena/)
│   │   └── core.css           # CSS cơ bản toàn hệ thống
│   └── js/
│       ├── core.js            # Toast, Fullscreen Overlay, CSV UTF-8 BOM, học sinh đa khối
│       ├── sfx.js             # Bộ tổng hợp âm thanh Web Audio API dùng chung
│       ├── confetti.js        # Hiệu ứng pháo hoa HTML5 Canvas nội bộ
│       ├── ui-components.js   # Bộ Web Components thống nhất (<lesson-*>, alias <khoi5-*>, <khoi3-setup>)
│       ├── demon-mode.js      # Logic Phe Quỷ v2 (Độc quyền dành riêng cho Khối 5)
│       ├── ooxml-core.js      # Lõi ZIP, màu sắc, XML & setupOfficeDropzone dùng chung (.docx/.pptx)
│       ├── docx-grader.js     # Bộ chấm XML Word offline kế thừa OoxmlCore
│       ├── pptx-grader.js     # Bộ chấm XML PowerPoint offline kế thừa OoxmlCore
│       ├── lesson-catalog.js  # Danh mục 55 bài giảng trung tâm & định tuyến GV/HS V3
│       ├── team-hub.js        # Trạm điều phối 2 Mode GV (1 TV / Phòng máy Hybrid) & thu bài Live
│       ├── student-shell.js   # Bộ khung độc lập cho trang Học sinh (hoc-sinh.html)
│       ├── review-export.js   # Render Slide 6-7 (Bảng vàng, Rà soát TT27/SMAS) & xuất CSV Multi-Section
│       └── prevent-reload.js  # Bộ bảo vệ chống bấm nhầm phím/chuột làm mất dữ liệu
├── gv/                        # Cổng điều hành trung tâm dành cho Giáo viên (xác nhận 1 chạm, không PIN)
│   └── index.html
├── vao/                       # Cổng vào tiết học thống nhất cho máy HS phòng máy
│   └── index.html
├── backend-gas/               # Mã nguồn Google Apps Script (Code.gs, TeamHub.gs)
├── khoi-1/ ... khoi-5/        # Thư mục bài giảng 5 khối lớp
│   ├── shared/                # Giao diện/tiện ích đặc thù của khối (style.css, components.js riêng Khối 1)
│   ├── theme/                 # Theme CSS đặc thù của khối (Khối 2, Khối 4)
│   ├── tiet-01/               # Thư mục tiết học
│   │   ├── quests.js          # Nguồn câu hỏi / đề bài duy nhất (DRY)
│   │   ├── index.html         # Bản Giáo viên (Mode 1 TV & Mode Phòng máy Hybrid)
│   │   └── hoc-sinh.html      # Bản Học sinh Phòng máy độc lập (Chuẩn V3)
│   └── tiet-35/
├── arena/                     # Phân khu Đấu Trường Đua Top Toàn Trường (độc lập, xem arena/README.md)
└── games/                     # Phân khu mini-games độc lập dùng chung cho người khác (xem games/README.md)
```

### 1.2 Triển Khai GitHub Pages & Kiến Trúc Tự Chủ Tài Nguyên (Zero-External CDN & Self-Contained)
* Hệ thống bài giảng được triển khai và truy cập trực tuyến chính thức qua **GitHub Pages (`https://<username>.github.io/<repo>/...`)**.
* **CẤM tuyệt đối việc nhúng CDN bên ngoài** (`cdnjs`, `jsdelivr`, `unpkg`, font awesome...).
* **Lý do:** Tường lửa mạng trường học thường chặn các CDN quốc tế, hoặc đường truyền chập chờn. Việc đóng gói toàn bộ tài nguyên nội bộ giúp bài giảng nạp siêu tốc, độc lập hoàn toàn và chạy ổn định 100% trên lớp.
* **BẮT BUỘC 100% Relative Paths:** Tuyệt đối không dùng đường dẫn tuyệt đối bắt đầu bằng `/` (như `/assets/...`), luôn dùng đường dẫn tương đối (`../../assets/...`) để tương thích hoàn toàn với subpath của GitHub Pages.
* Tất cả hiệu ứng Confetti, âm thanh, xuất CSV phải hoàn toàn xử lý bằng JavaScript nội bộ.
* Toàn bộ Google Fonts (Baloo 2, Nunito, Quicksand, Be Vietnam Pro) được lưu trữ cục bộ dưới dạng file `.woff2` tại `assets/fonts/`, khai báo `@font-face` tập trung tại `shared/css/fonts.css` và được nạp tự động qua `shared/css/core.css`. Tuyệt đối không dùng CDN font ngoài và không để thiếu font làm rơi về font mặc định Segoe UI. Sử dụng Emoji/Unicode chuẩn hóa thay cho font icon ngoài.
* **Kho ảnh minh họa & tệp Office:** Toàn bộ hình ảnh minh họa đặt tập trung tại `assets/images/minh-hoa/` (tham chiếu bằng `../../assets/images/minh-hoa/...`), không để rải rác trong thư mục `tiet-X/`. Không lưu tệp `.docx`/`.pptx` nhị phân trong repo; tệp thực hành mẫu sinh động bằng JS qua `OoxmlCore.SimpleZipBuilder` và các vùng kéo thả tệp dùng thống nhất **`OoxmlCore.setupOfficeDropzone`**.

---

## 2. BỘ QUY TẮC AN TOÀN TIẾT HỌC & CHỐNG RELOAD

### 2.1 File nạp bắt buộc trong `<head>`
```html
<!-- Bộ chống reload và Helper xuất file CSV đồng bộ Google Drive chuẩn toàn hệ thống -->
<script src="../../shared/js/prevent-reload.js"></script>
<script src="../../shared/js/core.js"></script>
```

### 2.2 Các hành vi bị vô hiệu hóa tự động & Ngoại lệ cho Giáo viên
1. **Phím Reload của học sinh:** `F5`, `Ctrl+R`, `Cmd+R` → Chặn tức thì, hiện toast cảnh báo màu đỏ trên cùng màn hình để bảo vệ dữ liệu tiết dạy.
2. **Ngoại lệ Hard Reload cho Giáo viên:** Khi giáo viên vừa cập nhật mã nguồn trên GitHub Pages và cần ép trình duyệt làm mới cache nạp code mới nhất: Giữ phím `Shift` khi reload (**`Ctrl + Shift + R`** hoặc **`Ctrl + Shift + F5`**) → Hệ thống cho phép tải lại ngay lập tức.
3. **Phím Điều hướng lùi:** `Alt+Mũi tên trái`, `Alt+Mũi tên phải`, `Backspace` ngoài ô input/textarea → Chặn để tránh bị back về trang trước làm mất điểm số.
4. **Chuột phải (Context menu):** Bị khóa để tránh học sinh bấm nhầm *"Tải lại"* hoặc mở kiểm tra mã nguồn (*Giáo viên nếu cần mở menu chuột phải gốc: giữ `Shift + Chuột phải`*).

### 2.3 Cơ chế cho phép Reload có chủ đích (Bypass)
Khi giáo viên bấm nút "Làm lại từ đầu" hoặc "Bắt đầu tiết mới", code JavaScript PHẢI gọi hàm bypass trước:
```javascript
window.allowPageReload(); // Mở khóa cảnh báo beforeunload
location.reload();
```

---

## 3. QUY CHUẨN SƯ PHẠM: FLOW BÀI DẠY, UX TIỂU HỌC, GHI BÀI & CHỐT KIẾN THỨC
*(Áp dụng nhất quán cho toàn bộ 5 khối lớp từ Khối 1 đến Khối 5 và mọi chủ đề bài học)*

### 3.1 Khâu Khởi Động & Tạo Tâm Thế Học Tập (The Hook / Lead-in)
* **Bản chất sư phạm:**
  * Học sinh tiểu học chỉ tiếp thu tốt nhất khi trí tò mò được kích hoạt và có nhu cầu tự thân muốn tìm hiểu kiến thức mới.
  * **TUYỆT ĐỐI CẤM:** Không được vừa bước vào tiết là mở slide bài mới, đọc tựa bài hoặc truyền thụ lý thuyết một chiều.
* **Quy chuẩn thiết kế Slide Khởi động (Hook Slide):**
  * BẮT BUỘC khởi đầu bằng một tình huống có vấn đề, câu đố gợi mở, hình ảnh so sánh đối lập, câu chuyện nhân vật hoặc minigame ngắn để học sinh *tự quan sát, tự phán đoán và tự gọi tên chủ đề/mục tiêu của bài học*.
  * **Định hướng theo lứa tuổi:**
    * *Khối 1 & Khối 2:* Nhân vật hoạt hình gặp tình huống rắc rối, câu đố hình ảnh, đoán bóng đồ vật, bài vần tương tác.
    * *Khối 3:* Tình huống so sánh đúng/sai trong đời sống, thử thách phán đoán nhanh, câu đố logic trực quan.
    * *Khối 4 & Khối 5:* Vụ án công nghệ thực tế, tình huống giả định cần giải cứu/tối ưu hệ thống, nghịch lý an toàn mạng hoặc bài toán cần công cụ tin học giải quyết.

### 3.2 Cầu Nối Chuyển Tiếp Sư Phạm Giữa Các Hoạt Động (Seamless Pedagogical Transitions)
* **Bản chất sư phạm:**
  * Duy trì dòng chảy nhận thức xuyên suốt (Flow state), tránh để bài học bị "gãy khúc" hoặc tạo cảm giác rời rạc giữa các phần.
* **Quy chuẩn chuyển tiếp:**
  * Giữa các chặng trong tiết học (từ Khám phá sang Luyện tập, từ Thao tác cá nhân sang Thi đua tổ đội, từ Lý thuyết sang Thực hành máy), slide và kịch bản sư phạm BẮT BUỘC có **1–2 câu dẫn mang tính nhân quả/logic phát triển kiến thức**.
  * Câu chuyển tiếp phải trả lời được cho học sinh: *Tại sao sau khi biết kiến thức A, chúng mình lại cần khám phá tiếp kỹ năng B? Hoạt động trước đã giúp ích gì để giải quyết thử thách tiếp theo?*

### 3.3 Trang Ghi bài vào vở — Thực Hành Tối Đa, Lý Thuyết & Chép Bài Tối Thiểu (Chép 1 Lần Duy Nhất)
Học sinh tiểu học cần nhìn rõ từ khoảng cách xa (8–10m cuối lớp) để hạ bút chép đúng tựa bài và kiến thức vào vở:
* **Ý nghĩa sư phạm cốt lõi:**
  * Thời lượng tiết học Tin học tiểu học chỉ có **35 phút**. Bản chất môn Tin học là rèn luyện năng lực và kỹ năng thực hành (thao tác chuột, bàn phím, tương tác phần mềm). Toàn bộ lý thuyết, hình ảnh và các bước thực hiện đều đã có trong SGK.
  * Học sinh tiểu học viết chữ rất chậm. Nếu bắt học sinh chép bài dài hoặc chia nhỏ bắt chép bài nhiều lần trong tiết học, các em sẽ mất 10–15 phút chỉ để tìm bút, mở vở → xé nát mạch tư duy công nghệ và mất hơn một nửa thời gian thực hành máy tính.
* **Quy chuẩn Ghi Bài 1 Lần Duy Nhất (Đồng bộ 100% Khối 1 – Khối 5):**
  * **Đầu giờ:** Ghi Thứ ngày tháng năm (tự động theo ngày dạy thực tế) + **`Tin học`** (CHỈ GHI ĐÚNG 2 CHỮ `Tin học`, giữ nguyên hoa/thường `Tin học`, **TUYỆT ĐỐI KHÔNG** thêm chữ `Môn:`, **KHÔNG** in hoa `TIN HỌC`, **KHÔNG** kèm Khối hay Lớp như `Tin học 3`, `Tin học · Khối 4`) + *Tên bài học (Tiết mấy)*.
  * **Nếu là Tiết 1 (Tiết mở đầu lý thuyết):** Cho chép **1 LẦN DUY NHẤT** ngay trang ghi bài đầu giờ, nội dung cô đọng tối đa chỉ **1 đoạn vài chữ ngắn gọn** (ví dụ: *Định dạng kí tự trong nhóm Font (thẻ Home); bố trí hình ảnh bằng nút Layout Options (Square).*). **TUYỆT ĐỐI KHÔNG ghi thêm tiêu đề "Nội dung ghi bài" hay "Kiến thức cốt lõi"** rườm rà. Dùng dấu mũi tên Unicode (`→`), cấm dùng mã LaTeX (`$\to$`). Chép xong trong 1–2 phút → học sinh cất vở vào ngăn bàn để dành trọn thời gian còn lại thực hành trên máy!
  * **Nếu là Tiết 2 trở đi (Tiết thực hành/luyện tập):** Học sinh chỉ ghi Thứ ngày + `Tin học` + Tên bài (Tiết 2) → **TUYỆT ĐỐI KHÔNG BẮT CHÉP THÊM LÝ THUYẾT NÀO NỮA**, dành trọn 100% thời lượng cho luyện tập thực hành trên máy tính!
* **Nền trắng tinh khiết (`#ffffff`):**
  * TUYỆT ĐỐI CẤM trang trí rườm rà (không kẻ hoa văn, không kẻ ô ly gây rối mắt khi chiếu máy chiếu mờ, không đổ bóng lòe loẹt).
  * Chữ có thể tô màu phân cấp nổi bật trên nền trắng (Thứ ngày: xám/xanh dịu, Môn học: xanh dương đậm, Tên bài: đỏ/cam nổi bật).
* **Typography Siêu To (Super-sized Typography):**
  * Thứ ngày tháng: `28px` – `34px` (đậm `700`).
  * Tên môn học (`Tin học`): `36px` – `44px` (đậm `900`, giữ nguyên dạng chữ `Tin học` — không `text-transform: uppercase`).
  * Tựa đề bài học: `50px` – `64px` (đậm `900`, in hoa).
  * Dòng ghi nhớ/tóm tắt: `30px` – `38px` (đậm `800`, giãn dòng `1.6`).
* **TUYỆT ĐỐI CẤM đặt Đồng hồ đếm ngược (Timer) khi học sinh chép bài:**
  * Cấm kỵ tuyệt đối việc ra khẩu lệnh: *"Các em có đúng 3 phút chép bài"* kèm widget đồng hồ đếm ngược tích tắc nhảy giây trên màn hình.
  * Áp lực thời gian khiến học sinh hoảng loạn chép ẩu, chữ xấu và triệt tiêu khả năng tiếp thu. Giáo viên điều phối nhịp độ chép bài bằng cách quan sát thực tế trong lớp.
* **BẮT BUỘC có nút Chế độ Toàn Màn Hình (Fullscreen Toggle) — Chuẩn Pop-up Toàn Màn Hình (Full-screen Overlay Modal) 1 Nút Zoom / 1 Nút Tắt Duy Nhất:**
  * **Bản chất kỹ thuật:** Tuyệt đối **không phụ thuộc vào API browser fullscreen (F11)** vốn hay bị trình duyệt chặn, hỏi quyền cấp phép hoặc lỗi zoom trên màn chiếu TV. Màn hình chép bài toàn màn hình được thiết kế dưới dạng một **Pop-up Modal Toàn Màn Hình (Full-screen Overlay Modal)** ghim cố định trùm kín 100% diện tích màn hình TV (`position: fixed; inset: 0; width: 100vw; height: 100vh; z-index: 9999999; background: #ffffff; display: flex; flex-direction: column; align-items: center; justify-content: flex-start; padding: 100px 40px 60px; overflow-y: auto; box-sizing: border-box;`). Bắt buộc cho phép cuộn trang (`overflow-y: auto`) và phần đệm trên (`padding-top: 90px - 100px`) phải lớn hơn vị trí của nút tắt (`top: 20px - 24px`) để nội dung không bao giờ bị nút đóng che khuất khi chữ nhiều hoặc màn hình có chiều cao hạn chế.
  * **Trạng thái bình thường:** Chỉ hiển thị **DUY NHẤT 1 NÚT ZOOM** `⛶` (`.btn-fs-toggle`, `title="Chế độ toàn màn hình chép bài"`). **TUYỆT ĐỐI KHÔNG DÙNG CHỮ TRÊN NÚT** để tối giản giao diện màn chiếu. Nút tắt `btn-fs-close` bắt buộc ẩn hoàn toàn (`display: none !important;`).
  * **Trạng thái Pop-up toàn màn hình:** Khung ghi bài phóng to chiếm trọn 100% màn hình TV (`100vw x 100vh`), che phủ hoàn toàn sidebar và các thanh điều hướng. Chỉ hiển thị **DUY NHẤT 1 NÚT TẮT** `✖` (`.btn-fs-close`, `title="Thu nhỏ (Esc)"`) ghim cố định ở góc trên bên phải màn hình (`position: fixed; top: 20px; right: 28px; z-index: 10000000;`). **TUYỆT ĐỐI KHÔNG DÙNG CHỮ TRÊN NÚT TẮT / THU NHỎ**.
  * **TUYỆT ĐỐI CẤM:** Không được đổi tên nút Zoom thành nút tắt thứ hai (`btn.innerHTML = '✖'`). Khi ở chế độ phóng to, nút Zoom ban đầu bắt buộc phải tự động ẩn đi (`display: none !important;`) để trên màn hình không bao giờ xuất hiện 2 nút tắt thừa thãi. Hỗ trợ phím `Esc` để đóng pop-up.

Mẫu HTML chuẩn (dùng chung toàn bộ 5 khối):
```html
<div class="notebook clean" id="notebook-slide-2">
    <button type="button" class="btn-fs-toggle" onclick="window.toggleNotebookFullscreen('#notebook-slide-2')" title="Chế độ toàn màn hình chép bài">⛶</button>
    <button type="button" class="btn-fs-close" onclick="window.toggleNotebookFullscreen('#notebook-slide-2')" title="Thu nhỏ (Esc)">✖</button>
    <div class="nb-date currentDateDisplay" id="current-date-line">Đang cập nhật ngày...</div>
    <div class="nb-subject">Tin học</div>
    <div class="nb-title">BÀI X: [TÊN BÀI HỌC] (TIẾT 1)</div>
    <div class="nb-content">
        [1 đoạn vài chữ ngắn gọn, súc tích nhất của bài học (chỉ dùng cho Tiết 1; Tiết 2+ bỏ .nb-content)]
    </div>
</div>
```

Script cập nhật ngày tháng Tiếng Việt & Fullscreen Toggle (đã tích hợp sẵn trong `shared/js/core.js`):
```javascript
// shared/js/core.js tự động gọi window.updateVietnameseDate() khi DOMContentLoaded
// và cung cấp sẵn hàm window.toggleNotebookFullscreen(selector) kèm phím Esc:
window.updateVietnameseDate();
// Khi bấm nút ⛶ / ✖: gọi window.toggleNotebookFullscreen('#notebook-slide-2')
// CSS core.css tự động ẩn .btn-fs-toggle và hiện .btn-fs-close khi có class .fullscreen-mode
```

### 3.4 Quy Chuẩn Ghi Bài 1 Lần Duy Nhất — Bãi Bỏ Chép Bài Chặng (No Progressive Chunking)
* **Bãi bỏ việc bắt học sinh chép bài lắt nhắt nhiều chặng:**
  * Việc cứ sau mỗi hoạt động nhỏ lại bắt dừng máy tính, lôi vở và bút ra chép 1-2 dòng khiến mạch học bị xé vụn, học sinh phải liên tục đổi tay từ chuột/bàn phím sang cầm bút, làm triệt tiêu sự hào hứng và lãng phí thời lượng quý giá của tiết học.
* **Chức năng của các thẻ ghi nhớ (`.memo-card` / `.note-box`) xuyên suốt bài giảng:**
  * Các thẻ ghi nhớ xuất hiện sau các hoạt động khám phá hoặc thực hành **chỉ đóng vai trò là Mỏ neo trực quan (Visual Anchor)** trên màn chiếu để học sinh đối chiếu hoặc đọc lướt khi làm bài.
  * **TUYỆT ĐỐI KHÔNG bắt học sinh dừng tay để mở vở chép lại** các nội dung này. Toàn bộ nội dung cần ghi vào vở đã được chép hoàn tất 1 lần duy nhất ở đầu giờ.

### 3.5 Nguyên Lý Trực Quan Hóa Khái Niệm & Kỹ Năng (Concrete over Abstract)
* **Bản chất tâm lý học lứa tuổi:**
  * Học sinh tiểu học (6–11 tuổi) đang ở giai đoạn tư duy thao tác cụ thể (Jean Piaget). Các em không thể tiếp thu tốt các khái niệm thông qua số đo cơ học trừu tượng, thông số kỹ thuật khô khan hay định nghĩa hàn lâm.
* **Chiến lược chuyển thể trực quan:**
  1. **Ẩn dụ đời sống quen thuộc (Real-world Analogies):**
     * Thư mục $\rightarrow$ Ngăn kéo tủ đựng tài liệu có dán nhãn.
     * Tệp (file) $\rightarrow$ Từng cuốn vở/bức tranh bỏ vào ngăn kéo.
     * Dung lượng (MB, GB) $\rightarrow$ Kích thước bình chứa nước/balo đi học.
     * Thuật toán $\rightarrow$ Công thức từng bước làm bánh hoặc cách pha một ly sữa.
     * Mạng Internet $\rightarrow$ Mạng lưới đường giao thông kết nối các ngôi nhà.
  2. **Thị giác hóa & Mã màu (Color-coding & Visual Landmarks):**
     * Dùng màu sắc và biểu tượng trực quan thay cho việc gọi tên khô khan (ví dụ: gán mã màu cho phím, dán sticker màu phân biệt nút thiết bị, dùng icon minh họa chức năng phần mềm).
  3. **Thao tác mẫu thực tế & Đối chiếu hành vi (Visual Demonstration):**
     * Thay vì đưa ra các con số khoảng cách trừu tượng (như `20cm`, `50cm`), giáo viên dùng thước đo cơ thể gần gũi (gang tay, sải tay, tầm mắt) hoặc làm mẫu trực quan hành vi đúng và hành vi sai để học sinh tự quan sát và phân tích tại chỗ.

### 3.6 Nguyên Tắc Kết Hợp Đa Phương Tiện & Sách Giáo Khoa (Multimodal SGK Scaffolding)
* **Bản chất sư phạm:**
  * Slide màn chiếu TV giải quyết tính tương tác, dẫn dắt câu chuyện và trò chơi hóa (gamification).
  * Sách giáo khoa (SGK) trên bàn học sinh là điểm tựa tri thức chuẩn mực và bền vững.
* **Quy chuẩn đối chiếu:**
  * Trong điều kiện phòng máy tính rộng hoặc màn hình TV bị lóa sáng ban ngày, học sinh ngồi xa sẽ khó nhìn rõ các chi tiết nhỏ hoặc sơ đồ phức tạp.
  * Bất cứ khi nào xuất hiện sơ đồ chi tiết, bảng dữ liệu, văn bản đọc hiểu hoặc nhiệm vụ thực hành: Slide luôn có badge hoặc dòng nhắc đối chiếu rõ ràng:
    ```html
    <div class="sgk-pill">📖 Xem Hình X - Trang Y (SGK)</div>
    ```
  * Giáo viên rèn luyện cho học sinh thói quen kết hợp nhịp nhàng giữa quan sát màn hình chung và tự đối chiếu trên tài liệu cá nhân.

### 3.7 Quản Lý Lớp & Tương Tác 100% Không Đạo Cụ (Zero-Prop Physical Interaction)
* **Chống mô hình thụ động "1 em trả lời — cả lớp ngồi xem":**
  * Trong giờ học tương tác, nếu giáo viên chỉ gọi từng em phát biểu thì 30–35 em còn lại sẽ dễ mất tập trung, nói chuyện riêng hoặc chơi game ngoài luồng.
* **Triết lý Zero-Effort — Tương tác 100% Không Đạo Cụ Vật Lý (Zero-Prop Interaction):**
  * **TUYỆT ĐỐI CẤM:** Không yêu cầu hay gợi ý giáo viên/học sinh mang vác chuẩn bị đạo cụ vật lý rườm rà (bông hoa xoay trắc nghiệm ABCD, bảng con, thẻ màu tín hiệu, phấn viết...). Toàn bộ giáo án phải vận hành trơn tru theo triết lý "Zero-Effort" (100% Web-based, chỉ cần màn chiếu và máy tính).
  * **Tương tác Thể chất qua Cử chỉ Ký hiệu Tay (Hand Gestures & Body Language):**
    * **Chọn A - B - C - D:** Cả lớp cùng suy nghĩ và đồng loạt giơ **1 - 2 - 3 - 4 ngón tay** biểu quyết đáp án tương ứng.
    * **Đúng / Sai & Tán thành / Phản đối:** Giơ chéo hai tay tạo chữ **X** (Sai / Không đồng ý) hoặc vòng hai tay tạo chữ **O** (Đúng / Đồng ý), làm biểu tượng Thả tim hoặc Giơ ngón cái (Like).
    * **Đồng loạt 100% động não:** Giáo viên chỉ mất đúng 2 giây quét mắt quanh phòng máy là nắm bắt chính xác mức độ hiểu bài của 100% học sinh (Formative Assessment) mà không tốn công phát/thu/dọn dẹp đạo cụ.
  * **Kết hợp Gacha Màn Hình Lớn:** Sau khi cả lớp thể hiện cử chỉ tay, giáo viên bấm nút Gacha bốc ngẫu nhiên 1 em lên chốt đáp án hoặc thực hiện thử thách trên máy.
* **Khuếch đại trực quan bằng công nghệ lớp học (nếu có trang bị):**
  * Tận dụng Đèn chiếu vật thể (Document Camera) hoặc tính năng chia sẻ màn hình máy chủ để chiếu phóng to các thao tác mẫu tinh vi (thao tác ngón tay trên phím/chuột, cấu tạo linh kiện phần cứng, mẫu sản phẩm đồ họa/Scratch/soạn thảo) lên màn hình lớn cho toàn bộ lớp quan sát rõ nét.
* **Nghệ thuật Khẩu lệnh Sư phạm Dứt khoát (Decisive Directives):**
  * Giáo viên là người làm chủ không gian phòng máy. Khẩu lệnh đưa ra phải ngắn gọn, dứt khoát và định hướng hành động rõ ràng (*"Hành động + Đối tượng + Thời điểm"*, ví dụ: *"Cả lớp mở sách trang 20"*, *"Hai tay đặt lên bàn phím"*).
  * **TUYỆT ĐỐI CẤM** dùng những câu hỏi ngược lại học sinh mang tính do dự, nước đôi (*"Hình này phải không các em?", "Làm vậy đúng không ta?"*). Slide và kịch bản sư phạm phải dùng các câu khẳng định chuẩn xác, truyền sự tự tin cho học sinh.

### 3.7.1 Quy Chuẩn Vấn Đáp Thao Tác Quy Trình (Scrambled Steps Ordering)
* **Bản chất tâm lý & Sư phạm:** Học sinh tiểu học chưa có khả năng diễn đạt lưu loát từng bước thao tác kỹ thuật dài dòng. Nếu bắt học sinh đứng lên trả lời miệng hoặc học vẹt 4 bước thực hiện, các em sẽ lúng túng, ngập ngừng, làm chùng không khí lớp học.
* **Quy chuẩn Trắc nghiệm Sắp xếp Thứ tự:**
  * Đối với các câu hỏi khám phá quy trình/thao tác (ví dụ 3–4 bước thao tác trên phần mềm):
  1. **Hiển thị các bước xáo trộn (Scrambled Cards):** Chiếu 4 thẻ bước lộn xộn, đánh mã `(A), (B), (C), (D)`.
  2. **Gọi học sinh đứng lên chọn thứ tự:** Giáo viên dùng ô chọn học sinh + nút Gacha `🎲` để gọi một em đứng lên lựa chọn.
  3. **Cung cấp 4 phương án trắc nghiệm thứ tự:** Các phương án thứ tự to rõ (ví dụ: `1️⃣ (A) → (B) → (D) → (C)`, `2️⃣ (B) → (D) → (C) → (A)`...).
  4. **Nhấp chọn & Phản hồi trực quan:** Giáo viên hoặc học sinh nhấp vào phương án được chọn → Nút đổi màu (Xanh nếu đúng, Đỏ nếu sai), phát âm thanh khen thưởng `playWin()` / `playFail()`, hiển thị lời giải thích sư phạm cốt lõi (nhấn mạnh thao tác nào luôn phải làm đầu tiên, ví dụ: *Luôn chọn bôi đen trước!*) và tự động ghi nhận Telemetry (T / H) cho học sinh.

### 3.8 Màn Hình Chốt Kiến Thức & Quy Trình 5 Phút Vàng (Consolidation Flow)
* **Vị trí bắt buộc:** Liền trước slide Bảng vàng vinh danh (Slide kế cuối).
* **Quy trình Sư phạm 5 Phút Vàng Cuối Tiết:**
  * BẮT BUỘC dành trọn vẹn 5 phút cuối giờ để củng cố kiến thức, tuyệt đối không dạy lấn giờ hoặc cắt xén phần này.
  * **Quy tắc: Học sinh tự nhớ lại trước (Active Recall) $\rightarrow$ Giáo viên bổ sung & Chốt lại sau:** Giáo viên đặt câu hỏi mở gợi ý để học sinh tự tóm tắt lại 2–3 bài học/kỹ năng quan trọng nhất hôm nay (ví dụ: *"Hôm nay chúng mình đã khám phá được những bí kíp quan trọng nào?"*). Khi học sinh nêu đúng và đủ, cả lớp vỗ tay; nếu còn thiếu, giáo viên gợi mở cho bạn khác bổ sung rồi mới bấm hiển thị các thẻ ghi nhớ trên màn hình.
  * **Đủ câu hỏi lấy điểm thi đua cho TẤT CẢ các tổ:** Nếu phần chốt bài có lồng ghép các câu hỏi củng cố / ghi nhớ lấy điểm thi đua, **BẮT BUỘC phải chuẩn bị đủ số lượng câu hỏi/lượt củng cố cho TẤT CẢ các tổ đang tham gia** (ví dụ lớp có 4 tổ thì có tối thiểu 4 câu hỏi, chia đều mỗi tổ 1 lượt). Đảm bảo mọi tổ đều có cơ hội cộng điểm công bằng trước khi tổng kết bảng vàng chung cuộc.
* **Nguyên tắc thiết kế Slide chốt:**
  * Design tối giản, ít chữ, chữ lớn (tiêu đề `28px` – `34px`, nội dung `22px` – `26px`, in đậm).
  * Phân bố dạng lưới **2, 3 hoặc 4 card** (`.summary-card-grid.grid-2`, `.grid-3`, `.grid-4`):
```html
<section class="slide fs" id="slide-summary">
    <div class="tag" style="background:#10b981; color:#fff;">💡 Ghi nhớ bài học · Chốt kiến thức</div>
    <h1>💡 EM GHI NHỚ ([X] QUY TẮC CỐT LÕI)</h1>

    <div class="summary-card-grid grid-3">
        <!-- Card 1 -->
        <div class="summary-card" style="border-top-color: #d97706;">
            <div class="sc-badge" style="background:#fef3c7; color:#b45309;">Ý 1</div>
            <div class="sc-title" style="color:#b45309;">TIÊU ĐỀ NGẮN 1</div>
            <div class="sc-desc">Nội dung 1-2 câu chốt, in đậm <b>từ khóa quan trọng</b>.</div>
        </div>
        <!-- Card 2 -->
        <div class="summary-card" style="border-top-color: #2563eb;">
            <div class="sc-badge" style="background:#dbeafe; color:#1d4ed8;">Ý 2</div>
            <div class="sc-title" style="color:#1d4ed8;">TIÊU ĐỀ NGẮN 2</div>
            <div class="sc-desc">Nội dung 1-2 câu chốt, in đậm <b>từ khóa quan trọng</b>.</div>
        </div>
        <!-- Card 3 -->
        <div class="summary-card" style="border-top-color: #7c3aed;">
            <div class="sc-badge" style="background:#ede9fe; color:#6d28d9;">Ý 3</div>
            <div class="sc-title" style="color:#6d28d9;">TIÊU ĐỀ NGẮN 3</div>
            <div class="sc-desc">Nội dung 1-2 câu chốt, in đậm <b>từ khóa quan trọng</b>.</div>
        </div>
    </div>

    <div style="margin-top: 24px;">
        <button class="btn-action mint" onclick="goSlide(1)">
            🏆 XEM BẢNG VÀNG VINH DANH ▶
        </button>
    </div>
</section>
```

---

## 4. VÒNG ĐỜI GỌI TÊN (TURN LIFECYCLE) & CƠ CHẾ GACHA

### 4.1 Mô hình 3 trạng thái của Học sinh
$$\text{1. Chờ (Waiting)} \xrightarrow[\text{Bấm Gacha lại để quay tiếp}]{Bốc\ thăm\ Gacha\ /\ Chọn} \text{2. Lên máy (Staged)} \xrightarrow{Trả\ lời\ xong\ /\ Xác\ nhận} \text{3. Đã hoàn thành (Done)}$$

* **Bản chất của Gacha:** Gacha thực chất là hành động chọn (select) ngẫu nhiên một em học sinh và **bật Pop-up siêu to (Giant Modal)** lên màn chiếu để tạo không khí sôi nổi cho cả lớp.
* **KHÔNG tạo nút "Đổi em khác" rườm rà:** 
  * Nút bấm Gacha luôn sẵn sàng trên thanh điều khiển.
  * Nếu học sinh được gọi vắng mặt, chưa sẵn sàng, hoặc chưa đúng em mong muốn: Giáo viên chỉ cần **bấm lại nút Gacha** để hệ thống bốc tiếp bạn khác.
* **Nguyên tắc "Làm xong mới tính" (Picked ≠ Done):**
  * Việc bấm Gacha nhiều lần để chọn người hoàn toàn không làm mất lượt của học sinh.
  * Chỉ khi học sinh **nhập đáp án, click tấn công hoặc giáo viên bấm Xác nhận kết quả**, hệ thống mới chính thức chuyển em đó sang mảng `playedStudents` (Done) và ghi nhận vào lịch sử / CSV.

### 4.2 Ứng dụng Gacha theo Chế độ Tiết học & Cơ Chế "Gacha Tới Khi Nào Trúng Thì Thôi"
1. **Chế độ Toàn lớp / Cá nhân (Đấu quái toán, Luyện chuột, Gõ phím tiếp sức):**
   * Bấm Gacha tự động bốc ngẫu nhiên từ mảng học sinh chưa tham gia (`remainingStudents`).
   * Pop-up hiện tên thật to để cả lớp cùng quan sát bạn bước lên máy tính.
2. **Chế độ Thi đua Theo Tổ ("Gacha tới khi nào trúng thì thôi"):**
   * **Thực tế lớp học & Lý do KHÔNG gán tổ cố định:** Trong thực tế giảng dạy tiểu học, mỗi lần giáo viên gặp lại bất kỳ lớp nào (mỗi tuần, mỗi buổi học) là lớp đó lại đổi chỗ ngồi một lần (do GVCN sắp xếp lại vị trí hoặc học sinh tự đổi máy). Do đó, hệ thống **CHỦ ĐÍCH KHÔNG GÁN TỔ NGAY TỪ ĐẦU** cho học sinh trong tệp `students_all_2026_2027.js` hay danh sách lớp.
   * **Không phải là lỗi (NOT A BUG):** Việc đến lượt thi của Tổ này nhưng bấm Gacha lại hiện tên học sinh đang ngồi ở Tổ khác là **hoàn toàn bình thường và đúng chủ đích thiết kế**. AI Agent TUYỆT ĐỐI KHÔNG xem đây là lỗi và không được tự ý ép gán cứng học sinh vào tổ hay khóa bộ lọc Gacha theo tổ giả định trong code.
   * **Quy trình bấm Gacha của Giáo viên:** Giáo viên bấm nút Gacha liên tục cho đến khi hiện ra tên một em đang ngồi ở **Tổ đang đến lượt** thì dừng lại và chốt em đó lên bảng (*"Gacha tới khi nào trúng thì thôi"*).
   * **Nguyên tắc an toàn lượt:** Nhờ nguyên tắc *Picked ≠ Done*, việc bấm Gacha nhiều lần để tìm đúng bạn thuộc tổ hoàn toàn không làm mất lượt của các bạn đã hiện tên trước đó.
   * Giáo viên cũng có thể chọn trực tiếp từ dropdown danh sách nếu có em trong tổ xung phong giơ tay.

### 4.3 Bố Trí Widget Chọn Học Sinh & Phân Tách Điểm Số (Logging vs Team Scoring)
* **Widget Chọn Học Sinh Ở MỌI Vị Trí Phát Biểu:**
  * Bất cứ hoạt động nào cần học sinh giơ tay phát biểu (Khởi động, Khám phá kiến thức mới, Vấn đáp gợi mở, Chốt bài hay Minigame): BẮT BUỘC luôn bố trí cụm Widget:
    * Ô chọn tên nhanh (Dropdown/Select hoặc Input autocomplete) + Nút `🎲` quay ngẫu nhiên (**chỉ hiển thị duy nhất emoji xúc xắc `🎲`, TUYỆT ĐỐI KHÔNG CÓ CHỮ**, dùng `title="Bốc thăm ngẫu nhiên / Gọi tên"`).
* **Phân Tách Rạch Ròi: Log Telemetry Cá Nhân vs Điểm Số Tổ Thi Đua:**
  * **1. Khi phát biểu tự do (Khởi động, Khám phá, Vấn đáp giữa giờ, Chốt bài):** Thao tác chọn học sinh và ghi nhận câu trả lời **CHỈ DÙNG ĐỂ GHI NHẬN (LOG) VÀO TELEMETRY CÁ NHÂN** (ghi nhận em đó đã phát biểu, đúng/sai, xếp loại TT27 để xuất file CSV cuối tiết). **TUYỆT ĐỐI KHÔNG tự động cộng/trừ điểm vào Tổ** để giữ cho thang điểm thi đua không bị loãng hoặc mất cân bằng.
  * **2. Chỉ khi bước vào VÒNG ĐẤU GAME / THỬ THÁCH CHÍNH THỨC:** Điểm số câu trả lời mới được kích hoạt cộng/trừ vào điểm số của Tổ thi đua!

### 4.4 Cơ Chế Bấm Vào Tổ Nào Chuyển Lượt Qua Tổ Đó (Click-to-Switch Turn — Xử Lý Tình Huống Tổ Chưa Sẵn Sàng)
* **Ý nghĩa sư phạm & Thực tế phòng máy:**
  * Trong một tiết học 35 phút, luồng câu hỏi hoặc trò chơi thường tự động xoay tua lần lượt (Tổ 1 $\rightarrow$ Tổ 2 $\rightarrow$ Tổ 3 $\rightarrow$ Tổ 4...).
  * Tuy nhiên, trên lớp luôn có các tình huống bất ngờ:
    * Học sinh thuộc tổ đang đến lượt chưa sẵn sàng, chưa kịp chuẩn bị hoặc lúng túng cần thêm thời gian hội ý.
    * Máy tính của tổ đó đang gặp sự cố kết nối hoặc học sinh xin phép ra ngoài.
    * Tổ khác đang rất hăng hái xung phong giải cứu hoặc cướp quyền trả lời trước.
  * Nếu hệ thống ép buộc phải đi tuần tự và không cho đổi lượt, giáo viên sẽ bị "kẹt lượt", làm chậm tiến độ bài học và giảm hứng thú của cả lớp.
* **Quy chuẩn kỹ thuật bắt buộc:**
  1. **Thao tác 1-chạm (Single Click on Team Card):**
     * Khi Giáo viên nhấp chuột trực tiếp vào bất kỳ thẻ Tổ nào trên Bảng điểm Sidebar / Trận địa / Đấu trường, hệ thống lập tức chuyển trạng thái `activeTurn` / `activeTeam` sang tổ đó.
     * Thẻ tổ được click lập tức nhận class `.turn` hoặc `.active`, đổi viền sáng nổi bật, hiển thị icon 🎯 hoặc badge `👉 ĐANG TỚI LƯỢT`.
     * Hiện Toast thông báo: `🎯 Đã chuyển lượt sang [Tên Tổ]!`.
     * Tự động lưu trạng thái lượt mới vào `localStorage`.
  2. **Bảo vệ bằng `event.stopPropagation()` trên các nút con:**
     * Thẻ tổ thường chứa các nút chức năng nhỏ: Nút Phạt ồn (`🤫 -10%`), Ô sửa điểm inline (`.team-card-score` / `<input>`), Dropdown chọn học sinh (`<select>`), Nút xúc xắc (`🎲`).
     * TẤT CẢ các phần tử con này **bắt buộc phải có `event.stopPropagation()`** để khi giáo viên bấm vào sửa điểm hay chọn học sinh thì **KHÔNG** bị kích hoạt nhầm sự kiện chuyển lượt của thẻ cha.
  3. **Đoạn mã chuẩn (Template):**
     ```javascript
     function switchActiveTeam(idx) {
         if (idx < 0 || idx >= teams.length) return;
         gameState.activeTeam = idx; // hoặc turn = idx;
         renderTeamsSidebar();
         if (typeof toast === 'function') {
             toast(`🎯 Đã chuyển lượt sang ${teams[idx].name}!`);
         }
         if (window.sessionManager) {
             window.sessionManager.save({ ...getState() });
         }
     }
     ```

---

## 5. HỆ THỐNG ĐO LƯỜNG HÀNH VI (TELEMETRY) & ĐÁNH GIÁ TT27 / SMAS

### 5.1 Phân luồng Actor-based Tracking
Hệ thống phải tự nhận biết ai đang là người điều khiển máy:

| Tiêu chí | Trường hợp A: Học sinh lên máy (`Actor: Student`) | Trường hợp B: Giáo viên bấm máy (`Actor: Teacher`) |
| :--- | :--- | :--- |
| **Bối cảnh** | Tiết luyện thao tác chuột, gõ số/tính toán, vượt ải cá nhân | Tiết thi đua theo tổ, giảng bài chung, câu hỏi toàn lớp |
| **Đo thao tác vật lý** | **BẬT FULL:** Bấm trượt, nhầm chuột phải, spam click, thời gian di chuột, phím sai, backspaces | **TẮT HOÀN TOÀN** (Không đo thao tác vật lý của giáo viên) |
| **Nhật ký sư phạm** | Ghi nhận câu trả lời, đúng/sai, số lỗi kỹ năng | Ghi nhận Tổ nào, Em nào, Câu hỏi, Đúng/Sai, Điểm số |
| **Đánh giá TT27** | Tự động sinh mức **T / H / C** và câu nhận xét SMAS chi tiết | Đánh giá theo mức độ tham gia và câu trả lời đúng |

### 5.2 Thuật toán phân loại Thông tư 27 (Cho Học sinh thao tác máy)
```javascript
function evaluateTT27({ isCorrect, misclicks, rightClicks, spamClicks, invalidKeys, backspaces, mouseTime }) {
    const errorCount = misclicks + rightClicks + spamClicks + invalidKeys;
    
    // 1. Hoàn thành Tốt (T)
    if (isCorrect && errorCount <= 1 && backspaces <= 1) {
        return {
            rating: 'T',
            comment: 'Nắm chắc kiến thức, thao tác chuột và bàn phím rất chuẩn xác, nhanh nhẹn.'
        };
    }
    
    // 2. Hoàn thành (H)
    if (isCorrect || errorCount <= 4) {
        let note = 'Thực hiện được yêu cầu bài học';
        if (misclicks > 1) note += ', cần rèn thêm kỹ năng cầm chuột ngắm chuẩn';
        if (invalidKeys > 0) note += ', chú ý nhìn đúng hàng phím số';
        return {
            rating: 'H',
            comment: note + '.'
        };
    }
    
    // 3. Chưa hoàn thành (C)
    return {
        rating: 'C',
        comment: 'Thao tác còn ngập ngừng, bấm nhầm phím/chuột nhiều lần, cần giáo viên hướng dẫn thêm.'
    };
}
```

---

## 6. HỆ THỐNG BÁO CÁO CSV CHUẨN UTF-8 BOM & ĐỒNG BỘ DRIVE

### 6.1 Định dạng tên file chuẩn thống nhất (Sắp xếp thời gian tự nhiên & Đồng bộ Khối thực tế)
```text
KetQua_TinHoc{Khoi}_Lop_{Lop}_Tiet_{Tiet}_Ngay_{YYYY}-{MM}-{DD}_{HH}h{MM}p{SS}s.csv
```
* **Khối:** `1`, `2`, `3`, `4`, `5`.
* **Lớp:** Ký tự `/` hoặc `_` tự động đổi thành dấu `-` (Ví dụ: `2/2` thành `2-2`, `4_1` thành `4-1`).
* **Tiết:** Định dạng 2 chữ số (Ví dụ: `Tiet_09`).
* **Thời gian & Ngày chuẩn ISO:** `Ngay_{YYYY}-{MM}-{DD}_{HH}h{MM}p{SS}s` (Ví dụ: `Ngay_2026-11-03_16h45p10s`).
* **Quy tắc Đảo bài / Dạy chéo khối (Tự động nhận diện Khối thực tế):** Khi giáo viên mang bài giảng Khối này dạy cho lớp Khối khác (ví dụ: bài Khối 5 nhưng chọn lớp `4_1` / `4-1`), hàm `buildExportFileName` và hệ thống xuất báo cáo **tự động xác định `{Khoi}` dựa theo chữ số đầu của mã lớp được chọn** (ví dụ `4_1` -> `{Khoi} = 4`, sinh ra `KetQua_TinHoc4_Lop_4-1_...csv`), bảo đảm báo cáo lưu trữ và gửi lên Google Drive phản ánh chuẩn xác 100% lớp học sinh thực tế đang học.
* **Lợi thế:** Khi giáo viên mở thư mục trên Windows hoặc Google Drive và bấm sắp xếp theo Tên (Sort by Name), toàn bộ các file báo cáo sẽ tự động xếp theo đúng trình tự thời gian tăng dần hoặc giảm dần một cách chuẩn xác 100%.

### 6.2 Cấu trúc Multi-Section CSV (UTF-8 có BOM `\uFEFF`)
Để mở trực tiếp trên Excel Tiếng Việt không bao giờ bị lỗi font và không cần SheetJS `.xlsx`:
```text
"=== PHẦN 1: BẢNG XẾP HẠNG TỔ ==="
"Thứ Hạng","Huy Chương","Danh Hiệu","Tổ / Đội","Điểm Số","Đồng Hạng","Ghi Chú"
"Hạng 1","Huy chương Vàng","ĐỒNG QUÁN QUÂN","TỔ 1","1100","Có (Đồng điểm)","Xuất sắc"
"Hạng 1","Huy chương Vàng","ĐỒNG QUÁN QUÂN","TỔ 3","1100","Có (Đồng điểm)","Xuất sắc"
"Hạng 3","Huy chương Đồng","HẠNG BA","TỔ 2","1050","Không","Hoàn thành tốt"

"=== PHẦN 2: ĐÁNH GIÁ THEO DÕI HỌC SINH (TT27 / SMAS) ==="
"STT","Họ và Tên","Lớp","Câu hỏi","Kết quả","Bấm trượt","Di chuột (s)","Đánh giá TT27","Nhận xét SMAS"
"1","Nguyễn Văn A","2-2","60 - 20 = 40","Đúng","0","2.3","T","Nắm chắc kiến thức, thao tác chuột rất chuẩn xác."
```
* **Quy tắc An Toàn Excel Đời Cũ (Biểu tượng Huy chương trong CSV):**
  * Trong giao diện HTML vẫn hiển thị sinh động bằng emoji (`🥇`, `🥈`, `🥉`, `🌟`, `🎖️`).
  * Nhưng trong cột **"Huy Chương" xuất ra file CSV**, BẮT BUỘC ghi bằng văn bản thuần (`Huy chương Vàng`, `Huy chương Bạc`, `Huy chương Đồng`, `Huy hiệu Khuyến khích`...) để tránh bị lỗi hiển thị thành ô vuông trắng `□` trên các bản Microsoft Excel 2010/2013/2016 máy bàn trường học.

### 6.3 Hàm API dùng chung (`shared/js/core.js`)
* `window.buildExportFileName({ grade, classId, lesson, prefix, date })`
* `window.exportToCsv(dataOrSections, fileName)`: Tải trực tiếp file CSV UTF-8 có BOM về máy giáo viên.
* `window.uploadCsvToDrive(dataOrSections, fileName)`: Mã hóa Base64 và bắn ngầm lên Google Apps Script Web App. Tự động chuyển hướng tải file về máy giáo viên nếu offline / mất mạng.

---

## 7. DESIGN SYSTEM & BẢN SẮC TYPOGRAPHY THEO KHỐI

### 7.1 Ma trận Nhận diện từng Khối
Sự khác biệt giữa các khối là **chủ đích thiết kế**, nhưng **TRONG NỘI BỘ MỘT KHỐI PHẢI ĐỒNG NHẤT 100%**:

| Khối | Font chữ Chuẩn | Màu Chủ Đạo | Màu Điểm Nhấn | Layout / Khung Slide |
| :--- | :--- | :--- | :--- | :--- |
| **Khối 1** | `'Baloo 2', 'Nunito', sans-serif` | Cam tươi `#f97316` | Vàng chanh, Xanh lá | Sân khấu chính + Mini Sidebar |
| **Khối 2** | `'Nunito', sans-serif` | Xanh dương `#0284c7` | Vàng `#f59e0b`, Đỏ `#dc2626` | Slide cuộn `.slide.active` + Bottom Navbar chân trang |
| **Khối 3** | `'Quicksand', sans-serif`| Xanh tím `#4361ee` | Vàng cam `#ffb703` | 2 cột: Màn hình chính (`.main`) + Sidebar ráp PC |
| **Khối 4** | `'Be Vietnam Pro', sans-serif` | Xanh Navy `#14213d` | Cam đất, Xanh lá | Header Tab đỉnh + Grid 2 cột |
| **Khối 5** | `'Be Vietnam Pro', sans-serif` | Xanh mint `#16b89a` | Xanh dương `#3178f6` | Web Components chuẩn Tiết 07 |

* **Linh hoạt Vị trí Sidebar (Bên Trái hoặc Bên Phải) & Nút Hamburger (`☰`):**
  * Bố cục Sidebar có thể đặt ở **Bên Trái hoặc Bên Phải** tùy theo bản sắc/thiết kế của từng khối lớp:
    - *Khối 3:* Sử dụng bố cục 2 cột cố định: Màn hình chính bên trái (`.main`) + Sidebar điểm số & công cụ ở bên phải (`.sidebar-right`).
    - *Khối 1, Khối 2, Khối 4, Khối 5:* Có thể dùng Mini Sidebar, Bottom Navbar hoặc Drawer trượt ẩn/hiện.
  * **QUY TẮC BẢO ĐẢM KHÔNG DƯ THỪA:** Nếu khối lớp đã có Sidebar hiển thị ở một bên (ví dụ Khối 3 đã có Sidebar bên phải), **TUYỆT ĐỐI KHÔNG sinh thêm Drawer trượt bên đối diện** (như tạo thêm drawer trượt bên trái làm thừa thãi, xung đột layout và giấu mất công cụ). Mọi công cụ thiết lập lớp học, chọn học sinh, chuyển lượt, phạt ồn và nút "🔄 Dạy Lớp Mới" được tích hợp trực tiếp, sạch sẽ trên Sidebar hiện hữu của khối đó.
  * Khi bài học cần giải phóng 100% diện tích màn chiếu (Zero Distraction), nút Hamburger (`☰`) có thể được dùng làm công tắc thu gọn / mở rộng chính Sidebar đó.

### 7.2 Thông số Kỹ thuật Màn chiếu TV Lớp học (Tối Ưu Cho Người Ngồi Xa 8–10m)
* **Tối thiểu hóa chi tiết & Cho mọi thứ to lên:** Không nhồi nhét quá nhiều chi tiết vụn vặt, icon trang trí hay viền rườm rà. Tận dụng cơ chế cuộn trang dọc tự nhiên (`overflow-y: auto`) để mở rộng chiều cao, cho các phần tử to rõ tối đa giúp học sinh ngồi ở cự ly 8–10m cuối lớp nhìn rõ mồn một.
* **Tiêu đề Slide (`.slide-title`):** Cỡ `2.4rem` – `3.5rem` (`36px` – `48px`), `font-weight: 800 - 900`.
* **Chữ Nội dung & Câu hỏi (`p`, `.desc`):** Cỡ `1.3rem` – `1.6rem` (`19px` – `24px`), `font-weight: 700 - 800`, `line-height: 1.6`.
* **Bảng điểm Tổ trên Sidebar:** Tên tổ $\ge 20\text{px} - 22\text{px}$, Điểm số $\ge 24\text{px} - 28\text{px}$. Chiều rộng sidebar khi mở đạt $340\text{px} - 360\text{px}$ để các phần tử to rõ không bị co rúm hay chèn ép.
* **Nút bấm Hành động (`button`):** Cỡ `1.2rem` – `1.6rem` (`16px` – `20px`), độ dày `800 - 900`, padding tối thiểu `10px 20px`, bo góc `10px – 999px`.
* **Đệm chân trang (Padding-bottom):** Bắt buộc chừa tối thiểu `120px` đến `140px` ở đáy trang để không bị thanh điều hướng che lấp nội dung.
* **Tối ưu không gian bằng Menu Hamburger / Toggle (`☰`):** Cho phép ẩn/hiện thanh công cụ/sidebar để nhường 100% diện tích màn chiếu cho bài giảng khi cần.
* **Tương phản:** Nền sáng dịu mắt (xanh nhạt/kem/trắng xám), chữ tối màu (xanh navy đậm/đen xám), không dùng viền neon tương phản gắt làm mỏi mắt học sinh.

### 7.3 Quy Chuẩn Menu Điều Khiển & Thanh Công Cụ Giáo Viên: Cho Phép Ẩn/Hiện Bằng Nút Hamburger (`☰`)

#### 7.3.1 Lý do Sư phạm & Tối ưu Màn chiếu TV Lớp học
* **Sân khấu bài giảng là ưu tiên tuyệt đối:** Màn hình TV và máy chiếu tại các phòng máy tính tiểu học thường có tỷ lệ hiển thị và chiều cao hạn chế (16:9 hoặc 1366x768 / 1920x1080). Trọng tâm của tiết học là nội dung bài giảng, hình ảnh minh họa sinh động và câu chữ cỡ lớn để học sinh ngồi ở cự ly 8–10m cuối lớp nhìn rõ và nắm bắt kịp thời.
* **Giấu công cụ quản trị khỏi tầm mắt học sinh (Zero Distraction):** Các tính năng kỹ thuật dành riêng cho Giáo viên (như chọn lớp học, đổi câu hỏi, đổi hình ảnh quái vật, tải bài mẫu docx, kích hoạt Phe Quỷ, nạp CSV phụ trợ, xem báo cáo SMAS, sao lưu Drive, nút `🔄 Dạy Lớp Mới`...) không cần thiết phải hiển thị liên tục trước mắt học sinh. Việc để lộ quá nhiều nút bấm kỹ thuật vừa làm thu hẹp không gian trình chiếu, vừa gây rối mắt và làm phân tán sự tập trung của trẻ.

#### 7.3.2 Cơ Chế Ẩn/Hiện Bằng Nút Hamburger (`☰`)
* **Toàn quyền áp dụng:** Hệ thống **CHO PHÉP VÀ KHUYẾN KHÍCH** chuyển các thanh điều khiển, thanh công cụ giáo viên (Teacher Toolbar) hoặc sidebar quản trị thành giao diện trượt / ngăn kéo (Drawer / Collapsible Panel) đóng mở bằng nút Hamburger (`☰`).
* **Cấu trúc UI chuẩn:**
  1. **Nút Hamburger (`.btn-hamburger-toggle`):** BẮT BUỘC là **nút vuông độc lập (Square button tỷ lệ 1:1, khoảng 44px - 48px, KHÔNG CHỮ)**, chỉ chứa icon (`☰` khi đang đóng, `◀` hoặc `✕` khi đang mở). Nút luôn ghim cố định nổi trên overlay (`position: fixed; top: 12px - 14px; left: 12px - 14px; z-index: 100020;`; riêng Khối 3 có Sidebar bên phải thì ghim góc trên bên phải tương ứng). TUYỆT ĐỐI CẤM lồng nút vào thanh topbar hay container khác.
  2. **Nút Điều Khiển Duy Nhất (Single Master Toggle):** Đây là công tắc duy nhất để đóng/mở sidebar. TUYỆT ĐỐI CẤM tạo thêm nút ẩn/thu gọn riêng bên trong Sidebar (như nút "◀ Thu gọn" trong header sidebar) gây lặp thừa thãi.
  3. **Lớp phủ nền mờ (`.teacher-drawer-overlay` / Backdrop):** Khi dùng dạng Drawer trượt toàn phần, phủ toàn màn hình (`position: fixed; inset: 0; background: rgba(15, 23, 42, 0.6); backdrop-filter: blur(6px); z-index: 100010;`), giúp làm nổi bật menu khi mở.
  4. **Ngăn kéo điều khiển (`.teacher-drawer` hoặc Sidebar):** Trượt ra từ mép trái màn hình với animation mượt mà (`transition: all 0.28s cubic-bezier(0.16, 1, 0.3, 1);`).
  5. **Nội dung bên trong:** Gom nhóm trực quan theo từng khu vực:
     - 🏆 *Điểm số & Thi đua:* Bảng điểm các tổ (click inline để sửa điểm, nút phạt ồn `🤫 -10%`).
     - 🏫 *Quản lý lớp học:* Chọn lớp, xem danh sách học sinh, bốc thăm Gacha.
     - 🛠️ *Công cụ tiết học:* Tải đề bài docx, đấu trường ma vương, xuất CSV, xóa session.
  6. **Cơ chế đóng linh hoạt:** Bấm lại chính nút vuông ở góc trên bên trái, hoặc click ra vùng overlay bên ngoài, hoặc nhấn phím `Esc`.

#### 7.3.3 Benchmark Điển Hình
* **Khối 5 Tiết 11** (`khoi-5/tiet-11/index.html`): Áp dụng chuẩn nút vuông Hamburger cố định góc trên bên trái (không chữ), loại bỏ hoàn toàn các nút thừa, tối ưu 100% diện tích màn chiếu cho bài giảng.
* **Khối 2 Tiết 10** (`khoi-2/tiet-10/index.html`): Áp dụng mô hình Hamburger Drawer giúp màn hình trận đấu toán học rộng rãi 100%, học sinh tập trung tối đa vào đề bài và hiệu ứng chiến đấu.

### 7.4 Quy Chuẩn Tinh Lọc Giao Diện (Zero-Clutter UI Copy), Chống Lỗi Scrollbar Bóp Nghẹt Element & Bố Cục 2 Cột Tỉ Lệ Vàng (1/3 — 2/3)

#### 7.4.1 Triết Lý Zero-Clutter UI Copy — Slide Bài Giảng Không Phải Sách Hướng Dẫn Kỹ Thuật
* **Đặc thù màn chiếu lớp học:** Màn hình TV/máy chiếu phòng máy tính tiểu học được quan sát từ khoảng cách 8–10m. Không gian màn chiếu là tài nguyên quý giá nhất trong tiết học. Giao diện slide phải **thoáng đãng, tinh gọn tối đa, các khối hành động to rõ**, tuyệt đối **KHÔNG nhồi nhét các đoạn văn mô tả lê thê, chú thích trong ngoặc đơn, nhãn thừa thãi hay câu chữ hướng dẫn kỹ thuật dài dòng**.
* **Các quy tắc cắt bỏ bắt buộc:**
  1. **Không giải thích cơ chế ngầm:** Tuyệt đối không ghi các câu giải thích cách vận hành code của hệ thống (ví dụ: *"Mảnh ghép cùng loại sẽ tự động đá nhau ra"*, *"(Tiêu đề + Đoạn văn + Ảnh + Bonus)"*, *"⏱️ Đếm ngược 1 phút trên thanh đỉnh..."*). Giáo viên hướng dẫn ngắn gọn bằng lời và học sinh tự ngầm hiểu khi thao tác thực tế.
  2. **Không dùng nhãn thừa khi đã có Placeholder:** Khi ô nhập liệu `<input>` đã có `placeholder="..."` rõ nghĩa (ví dụ `placeholder="Đặt tên bộ đề..."`), **TUYỆT ĐỐI KHÔNG thêm thẻ nhãn `<label>` đặt tên bên trên** gây chật chội chiều dọc.
  3. **Không đặt tiêu đề chú thích kiểu nhật ký:** Tuyệt đối không ghi các tiêu đề thừa như *"📋 CÁC MẢNH GHÉP YÊU CẦU ĐÃ CHỌN:"*. Chỉ cần tiêu đề khối ngắn gọn (`Bộ Đề Tổ X`) hoặc khung thẻ trực quan.
  4. **Banner khóa / Trạng thái tối giản:** Khi khu vực bị khóa hoặc chờ sẵn sàng, chỉ hiển thị biểu tượng lớn (`🔒` hoặc `✅`) + 1 dòng khẩu lệnh ngắn gọn, dứt khoát (Ví dụ: `🔒 BẤM "▶ SẴN SÀNG" ĐỂ MỞ KHO CHỌN ĐỀ (1 PHÚT)`), tuyệt đối không viết cả đoạn văn giải thích lý do dài dòng.

#### 7.4.2 Quy Chuẩn Thanh Điều Khiển / Toolbar — Chống Lỗi Scrollbar Bóp Nghẹt Element
* **Nguyên nhân bug chí mạng trên Windows Chrome:** Thuộc tính `overflow-x: auto` hoặc `overflow: hidden` khi đặt trên các thanh toolbar/tab bar có padding hẹp kết hợp với thanh cuộn mặc định 17px của Windows sẽ **cướp mất không gian bên trong**, làm thụt hơn một nửa chiều cao thực tế của thanh bar và **chém cụt ngang thân các nút bấm**. Nếu thanh bar còn đặt `position: sticky; top: X` tính toán lệch chiều cao thanh đỉnh sẽ bị chui tọt dưới mép thanh đỉnh.
* **Quy tắc thiết kế thanh điều khiển chuẩn mực:**
  1. **Hợp nhất thành 1 Panel duy nhất (Unified Panel):** Tuyệt đối không xếp chồng 2–3 thanh ngang rời rạc (thanh chọn tổ riêng, thanh gọi học sinh riêng, thanh nút hành động riêng) làm nuốt trọn không gian chiều dọc. Gom toàn bộ vào **1 thanh điều khiển duy nhất (`.builder-unified-panel`)** phân thành cụm trái (chọn tổ) và cụm phải (học sinh + nút sẵn sàng/xong).
  2. **Luôn đặt `overflow: visible;`:** Thiết lập `min-height: 54px - 58px; padding: 10px 16px; overflow: visible; flex-wrap: wrap;`. **Tuyệt đối không để scrollbar xuất hiện làm bóp méo nút bấm.** Mọi nút bấm và dropdown phải hiển thị 100% nguyên vẹn, sắc nét.

#### 7.4.3 Quy Chuẩn Bố Cục 2 Cột Tỉ Lệ Vàng (1/3 — 2/3) & CẤM Gộp Cột Bằng Media Query Trên Slide Màn Chiếu TV
* **Phạm vi áp dụng:** Quy tắc này **chỉ áp dụng cho màn chiếu TV (`legacy` / `teacher`)**. Ở chế độ PC học sinh (`role === 'team'`, `Student Shell` — Mục 16), hệ thống **được phép dùng bố cục 1 cột linh hoạt** (tận dụng `92–95%` chiều rộng khi toàn màn hình và tự co gọn khi chia đôi màn hình `Win + ⬅️ / ➡️`).
* **Tỉ lệ vàng 1/3 — 2/3 cho màn hình chia đôi trên màn chiếu TV:** Đối với màn hình xưởng thiết kế/làm bài gồm 1 bên là Khay bài làm của tổ và 1 bên là Kho tài nguyên/Mảnh ghép chung:
  * **Cột trái (Khay làm bài / Bộ đề):** Chiếm **1/3** (`grid-template-columns: 1fr 2fr;` hoặc `~33%`).
  * **Cột phải (Kho mảnh ghép / Lưới thẻ):** Chiếm **2/3** (`~67%`).
* **TUYỆT ĐỐI CẤM dùng Media Query gộp thành 1 cột dọc (`grid-template-columns: 1fr`) trên màn chiếu TV:**
  * Màn hình laptop giáo viên và TV phòng máy thường có độ phân giải 1366x768 hoặc 1280x720 (stage còn khoảng 900px – 1000px sau khi trừ sidebar 350px).
  * Nếu đặt `@media (max-width: 1200px) { grid-template-columns: 1fr; }`, giao diện sẽ tự động sập thành 1 cột dọc dài lê thê > 1400px, ép người dùng phải cuộn lên cuộn xuống liên tục và phá nát bố cục quan sát.
  * Bố cục 2 cột song song 1/3 — 2/3 trên màn chiếu TV **phải được duy trì cố định trên mọi độ phân giải màn chiếu**!

---

## 8. HỆ THỐNG ÂM THANH WEB AUDIO API (OFFLINE SYNTHESIZER) & GIỌNG ĐỌC TÊN TỔ (TTS)

100% hiệu ứng âm thanh được tổng hợp từ Web Audio API nội bộ trong trình duyệt (`shared/js/sfx.js` cung cấp `window.SFX.{click, correct, wrong, penalty, gacha, success, win}()`), tuyệt đối không dùng file `.mp3` hay API âm thanh ngoài:
* **Đúng / Khen thưởng (`playCorrect` / `SFX.correct()`):** Hợp âm chuông vang Đô - Mi - Sol (C5 - E5 - G5, 523Hz - 659Hz - 784Hz sóng Sine/Triangle).
* **Sai / Báo lỗi (`playWrong` / `playBuzzer` / `SFX.wrong()`):** Âm trầm giật 130Hz - 90Hz hoặc 220Hz - 170Hz (sóng Sawtooth).
* **Chiến thắng (`playVictoryFanfare` / `SFX.win()`):** Chuỗi nốt kèn trumpet mừng thắng cuộc.
* **Cảnh báo mất trật tự / Phạt trừ điểm (`playNoiseAlert` / `playPenaltySound` / `SFX.penalty()`):** Xung âm cảnh báo nhắc nhở cả lớp giữ trật tự và báo hiệu trừ điểm.
* **Click / Thao tác nhẹ (`playClick` / `SFX.click()`):** Xung âm ngắn 680Hz - 800Hz trong ~0.05–0.06 giây.
* **Nút Mute:** Luôn hỗ trợ phím tắt hoặc nút góc để giáo viên tắt tiếng nhanh khi cần giảng bài.

### 8.1 Quy Chuẩn Bắt Buộc Khi Bấm Trừ Điểm: Tiếng Động Cảnh Báo + Chỉ Đọc Nhanh Tên Tổ Bằng Tiếng Anh Mặc Định (Web Speech API)
* **Mục đích sư phạm & Thực tế đa thiết bị:**
  * Khi giáo viên bấm trừ điểm (nút phạt ồn `🤫 -10%`, trừ điểm trả lời sai/cá cược, nút trừ điểm nhanh, phạt Phe Quỷ `⚡ Phạt`), việc chỉ nhảy số âm thầm dễ khiến học sinh cuối lớp không kịp chú ý.
  * Trên đa số máy tính Windows/Chrome tại trường học, hệ điều hành **mặc định chỉ cài sẵn giọng đọc Tiếng Anh** (không có sẵn gói giọng Tiếng Việt). Vì vậy, thay vì phụ thuộc vào gói ngôn ngữ Tiếng Việt hoặc file `.mp3`, hệ thống **quy đổi tên tổ sang Tiếng Anh mặc định (`"Team 1"`, `"Team 2"`, ..., `"Team 6"` hoặc `"Demon"`)** để **mọi máy, mọi trình duyệt, kể cả mất mạng đều đọc chuẩn 100%**.
* **Quy chuẩn bắt buộc:**
  1. **Phát tiếng động trước:** Kích hoạt âm thanh trừ điểm/cảnh báo (`SFX.penalty()` / `playPenaltySound()` / `playNoiseAlert()`).
  2. **Chỉ đọc tên tổ bằng Tiếng Anh, đọc nhanh (`window.speechSynthesis`):** Ngay sau tiếng động (trễ rất ngắn `~100ms`), đọc duy nhất tên quy đổi:
     * `"Tổ 1"` / `"Đội 1"` / `"Nhóm 1"` $\rightarrow$ **`"Team 1"`**, `"Tổ 2"` $\rightarrow$ **`"Team 2"`**, ...
     * `"Phe Quỷ"` / `"Tổ Quỷ"` $\rightarrow$ **`"Demon"`** (nếu phạt cá nhân tên học sinh có dấu Tiếng Việt mà máy không có voice `vi*` thì đọc `"Demon"` để tránh giọng Anh đọc méo tên).
     * Thiết lập tốc độ đọc nhanh (`utter.rate = 1.25`), `utter.lang = 'en-US'`, chọn voice Tiếng Anh (`en-US` / `en`).
  3. **An toàn kỹ thuật (Zero-Crash & Offline-Safe):**
     * Kiểm tra `'speechSynthesis' in window` và **tôn trọng trạng thái Mute**.
     * Gọi `window.speechSynthesis.cancel()` trước khi `speak()` để ngắt câu đọc cũ, tránh dồn hàng đợi khi giáo viên bấm trừ điểm liên tiếp.
     * Bọc toàn bộ trong `try...catch` để an toàn tuyệt đối trên mọi trình duyệt.
* **Mẫu hàm helper chuẩn:**
  ```javascript
  function announcePointDeduction(targetName, amount, unit = 'điểm', options = {}) {
    if (window.isMuted) return; // Tôn trọng trạng thái tắt tiếng
    if (!options.skipSound) {
      try {
        if (window.SFX && typeof window.SFX.penalty === 'function') window.SFX.penalty();
        else if (typeof window.playPenaltySound === 'function') window.playPenaltySound();
        else if (typeof window.playNoiseAlert === 'function') window.playNoiseAlert();
      } catch (_) {}
    }

    if (amount !== undefined && Math.abs(Math.round(Number(amount) || 0)) <= 0) return;
    if (typeof window.speechSynthesis === 'undefined') return;

    const cleanName = String(targetName || 'Tổ')
      .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE00}-\u{FE0F}\u{200D}]/gu, '')
      .replace(/\s+/g, ' ')
      .trim();

    let text = 'Team';
    let lang = 'en-US';
    const teamMatch = cleanName.match(/^(?:tổ|đội|nhóm|team|group)\s*(\d+)/i);
    if (teamMatch) {
      text = `Team ${teamMatch[1]}`;
    } else if (/quỷ|demon/i.test(cleanName)) {
      text = 'Demon';
    } else {
      text = 'Demon'; // Hoặc dùng voice vi-VN nếu máy có sẵn
    }

    setTimeout(() => {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = lang;
        utter.rate = 1.25; // Đọc nhanh
        utter.pitch = 1.0;
        utter.volume = 1.0;
        const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
        const enVoice = voices.find(v => v.lang && /^en[-_]us$/i.test(v.lang))
          || voices.find(v => v.lang && v.lang.toLowerCase().startsWith('en'));
        if (enVoice) utter.voice = enVoice;
        window.speechSynthesis.speak(utter);
      } catch (_) {}
    }, 100);
  }
  ```

---

## 9. HỆ THỐNG LƯU TRỮ LOCALSTORAGE BẮT BUỘC & PHỤC HỒI KHI CÚP ĐIỆN (CRASH RECOVERY & AUTO-SAVE)

### 9.1 Nguyên tắc "100% HTML Auto-Save & Crash Recovery"
* **Bối cảnh thực tế tại trường tiểu học:** Phòng máy vi tính tại trường tiểu học thường xuyên đối mặt với sự cố cúp điện đột ngột, aptomat tự ngắt khi quá tải, học sinh vấp dây nguồn làm sập máy, hoặc vô tình tắt nhầm tab/trình duyệt. Nếu dữ liệu điểm số, danh sách học sinh và tiến trình đang học bị mất sạch, Giáo viên và học sinh sẽ vô cùng hụt hẫng và tiết học bị đổ vỡ.
* **Quy chuẩn bắt buộc:**
  * **100% file HTML của bài học và mini-game** BẮT BUỘC phải cài đặt cơ chế tự động lưu trữ (Auto-Save) vào `localStorage`.
  * **LƯU CHI TIẾT 100% ĐỂ ĐÁNH GIÁ TỪNG EM (Theo Thông tư 27 & SMAS):** Bắt buộc phải lưu đầy đủ chi tiết lịch sử phát biểu, câu hỏi, đúng/sai, số lần click trượt, lỗi bàn phím, xếp loại TT27 (T/H/C) và câu nhận xét SMAS của từng học sinh. Dữ liệu này chỉ nặng khoảng 15–25 KB/lớp, hoàn toàn nhẹ và đủ chỗ cho hàng trăm tiết học.
  * **Cơ Chế Cảnh Báo Khi Bộ Nhớ Gần Đầy (Storage Quota Alert):** Mọi lệnh `localStorage.setItem` phải bọc trong `try...catch`. Nếu dung lượng bộ nhớ LocalStorage của domain đạt ngưỡng đầy (>= 4MB hoặc gặp `QuotaExceededError`), hệ thống **phát thông báo rõ ràng cho Giáo viên**: *"⚠️ Bộ nhớ tạm trên trình duyệt gần đầy! Thầy/Cô hãy kiểm tra xuất file CSV rồi bấm '🔄 Dạy Lớp Mới' ở Sidebar để làm mới bộ nhớ cho lớp tiếp theo nhé!"*. Tuyệt đối không tự động xóa ngầm dữ liệu khi chưa có sự xác nhận của giáo viên.
  * Mỗi khi có bất kỳ sự thay đổi trạng thái nào (điểm số các tổ/cá nhân, chuỗi dây streak thắng, slide hiện tại, học sinh đã được gọi, câu hỏi đã hoàn thành, telemetry), hệ thống phải tự động serialize và ghi ngay vào `localStorage`.
  * Khi trang web được mở lại (sau khi có điện trở lại hoặc mở lại trình duyệt), hệ thống tự động kiểm tra `localStorage`. Nếu phát hiện phiên học đang dang dở, hệ thống **tự động phục hồi nguyên trạng thái (Restore Session)** và hiển thị Toast màu xanh ngọc:
    ```text
    ⚡ Đã tự động khôi phục dữ liệu phiên học trước do sự cố tắt máy/cúp điện!
    ```

### 9.2 Quy ước cấu trúc Key
Mọi dữ liệu lưu phiên làm việc trên trình duyệt bắt buộc phải có tiền tố định danh đầy đủ, tuyệt đối không dùng tên chung chung (`state`, `game_data`) gây ghi đè chéo:
```text
bgtieu_hoc_k{Khoi}_tiet_{Tiet}_{Lop}_state
```
*Ví dụ:* `bgtieu_hoc_k2_tiet_09_2-2_state`, `bgtieu_hoc_k3_tiet_06_3-1_state`, `bgtieu_hoc_game_caro_state`.

### 9.3 Schema dữ liệu lưu trữ tiêu chuẩn
*Hệ thống hỗ trợ linh hoạt từ 2 đến 6 tổ (Mặc định 4 tổ, kèm nút thêm/bớt tổ).*
```json
{
  "grade": "2",
  "lesson": "09",
  "classId": "2_2",
  "updatedAt": "2026-11-03T16:30:00.000Z",
  "currentSlideIndex": 3,
  "teams": [
    { "id": 1, "name": "Tổ 1", "score": 1150, "streak": 2 },
    { "id": 2, "name": "Tổ 2", "score": 1050, "streak": 0 },
    { "id": 3, "name": "Tổ 3", "score": 1150, "streak": 1 },
    { "id": 4, "name": "Tổ 4", "score": 1000, "streak": 0 }
  ],
  "playedStudents": ["Nguyễn Văn A", "Trần Thị B"],
  "remainingStudents": ["Lê Văn C", "Phạm Thị D"],
  "completedQuests": [1, 2],
  "telemetryRecords": [
    {
      "studentName": "Nguyễn Văn A",
      "question": "60 - 20",
      "isCorrect": true,
      "rating": "T",
      "comment": "Nắm chắc kiến thức, thao tác chuột chuẩn xác."
    }
  ]
}
```

### 9.4 Quy Chuẩn Khởi Động Không Rào Cản (Zero Friction) & Nút Dạy Lớp Mới Duy Nhất
* **1. Màn hình Setup sạch sẽ & Khởi động không rào cản (Zero Friction Entry):**
  * **TUYỆT ĐỐI CẤM:** Không hiển thị banner hỏi han phức tạp (`setup-resume-banner`) hoặc hiện pop-up `confirm()` chặn đường khi giáo viên bấm *"VÀO TIẾT HỌC 🚀"*. Thao tác vào lớp phải lập tức, trơn tru.
  * **Cơ chế phục hồi êm dịu (Silent Crash Recovery):** Khi giáo viên chọn lớp và bấm vào bài, nếu phát hiện có dữ liệu cũ của lớp đó (do cúp điện, sập nguồn hoặc tắt tab dở dang), hệ thống tự động khôi phục toàn bộ điểm số/tiến trình và hiện Toast xanh ngọc báo hiệu: *"⚡ Đã tự động khôi phục dữ liệu phiên học trước!"*. Nếu không có dữ liệu cũ, hệ thống tự động khởi tạo tiết học mới tinh 1000 điểm.
* **2. TUYỆT ĐỐI CẤM Nút Xóa Dữ Liệu Trên Thanh Topbar Chiếu Cho Học Sinh:**
  * Topbar trên cùng là không gian máy chiếu dành cho học sinh xem (tiêu đề, thanh điều hướng bài học). Tuyệt đối không đặt nút `🗑️ Xóa phiên` hoặc các nút quản trị phá hủy dữ liệu lên đây gây rối mắt và mất mỹ quan sư phạm.
* **3. DUY NHẤT 1 Nút `🔄 Dạy Lớp Mới` Trong Sidebar Giáo Viên:**
  * Đặt duy nhất 1 nút tại chân bảng điều khiển Sidebar ẩn/hiện của Giáo viên: `🔄 Dạy Lớp Mới`.
  * **Quy trình Xác nhận Gọn gàng (1 câu duy nhất):**
    ```javascript
    function resetLessonSession() {
        if (!confirm('Bắt đầu tiết dạy mới cho lớp tiếp theo? Toàn bộ điểm và tiến trình của lớp này sẽ được làm mới.')) return;
        localStorage.removeItem(STORAGE_KEY);
        if (window.allowPageReload) window.allowPageReload();
        location.reload();
    }
    ```
  * **Xóa chính xác phạm vi:** Chỉ xóa đúng key `STORAGE_KEY` của chính bài học và lớp đó.
  * **TUYỆT ĐỐI CẤM:** Không được gọi `localStorage.clear()` làm ảnh hưởng các bài giảng hoặc khối lớp khác.

### 9.5 Mẫu Code Quản Lý State Chuẩn Hóa
```javascript
const STORAGE_KEY = `bgtieu_hoc_k${CURRENT_GRADE}_tiet_${CURRENT_LESSON}_${CURRENT_CLASS}_state`;

// 1. Tự động lưu ngầm mỗi khi có thay đổi
function saveState() {
    try {
        const payload = {
            classId: currentClass,
            currentSlide: currentSlideIndex,
            teams: teamsData,
            playedStudents: Array.from(playedStudentsSet),
            completedActivities: Array.from(completedSet),
            timestamp: Date.now()
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
        console.warn('Lưu state thất bại:', e);
    }
}

// 2. Tự động phục hồi êm dịu khi vào tiết (Zero Friction)
function restoreStateIfExists() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return false;
        const data = JSON.parse(raw);
        if (data && data.teams) {
            teamsData = data.teams;
            currentSlideIndex = data.currentSlide || 0;
            if (data.playedStudents) playedStudentsSet = new Set(data.playedStudents);
            renderScoreboard();
            showToast('⚡ Đã tự động khôi phục dữ liệu phiên học trước!');
            return true;
        }
    } catch (e) {
        console.warn('Khôi phục thất bại:', e);
    }
    return false;
}

// 3. Nút Dạy Lớp Mới duy nhất trong Sidebar
function resetLessonSession() {
    if (!confirm('Bắt đầu tiết dạy mới cho lớp tiếp theo? Toàn bộ điểm và tiến trình của lớp này sẽ được làm mới.')) return;
    localStorage.removeItem(STORAGE_KEY);
    if (window.allowPageReload) window.allowPageReload();
    location.reload();
}
```

---

## 10. HỆ THỐNG ĐIỂM KHỞI ĐẦU (1000Đ), XẾP RANK ĐỒNG HẠNG & CAN THIỆP SỬA ĐIỂM/CHUỖI DÂY KHI THAO TÁC NHẦM

### 10.1 Điểm Khởi Đầu Mặc Định 1000đ (Base Score)
* **Phạm vi áp dụng:**
  * Áp dụng cho các tiết học hoặc mini-game có hệ thống tính điểm thi đua: đấu tổ, trả lời trắc nghiệm/vấn đáp cộng-trừ điểm, đấu trường đối kháng, mô hình đầu tư/startup (ví dụ: Khối 5 Shark Tank IT, Khối 4 Đấu trường, Khối 3 Cắt cáp...).
  * **KHÔNG** bắt buộc ở những tiết chỉ tính số lượng linh kiện thu thập được, đếm số màn chơi hoàn thành, hoặc câu hỏi checkbox Đạt / Chưa đạt.
* **Cú pháp hằng số chuẩn & Bố trí nút linh hoạt 2–6 Tổ:**
  * **Linh hoạt số lượng Tổ (2 đến 6 Tổ):** Thay vì fix cứng 4 tổ, giao diện cài đặt đầu giờ luôn có nút `[+ Thêm Tổ]` / `[- Bớt Tổ]` (cho phép cấu hình linh hoạt từ 2 đến 6 tổ tùy theo quy mô lớp hoặc kích hoạt thêm Phe Quỷ khi áp dụng ở Khối 5).
  ```javascript
  const STARTING_SCORE = 1000;
  // Cấu hình khởi tạo mặc định (linh hoạt mở rộng 2 - 6 tổ)
  const defaultTeamConfigs = [
    { id: 1, name: 'Tổ 1', score: STARTING_SCORE, color: '#3b82f6' },
    { id: 2, name: 'Tổ 2', score: STARTING_SCORE, color: '#10b981' },
    { id: 3, name: 'Tổ 3', score: STARTING_SCORE, color: '#f59e0b' },
    { id: 4, name: 'Tổ 4', score: STARTING_SCORE, color: '#ec4899' },
    { id: 5, name: 'Tổ 5', score: STARTING_SCORE, color: '#8b5cf6' },
    { id: 6, name: 'Tổ 6', score: STARTING_SCORE, color: '#06b6d4' }
  ];
  let currentTeams = defaultTeamConfigs.slice(0, 4); // Mặc định 4 tổ ban đầu
  ```
* **Ý nghĩa sư phạm:**
  1. **Tạo tâm thế tích cực ngay đầu giờ:** Học sinh không bắt đầu từ con số 0 tròn trĩnh mà bước vào giờ học với tâm lý hãnh diện vì mỗi đội đều đã sở hữu một số vốn khởi điểm 1000 điểm tài nguyên/năng lượng.
  2. **Triệt tiêu nguy cơ điểm âm:** Khi học sinh trả lời sai hoặc bị trừ điểm trật tự (-20đ, -50đ, -100đ), tổng điểm vẫn là một số dương an toàn. Các em không bị cảm giác rơi vào "bế tắc" hay chán nản bỏ cuộc.
  3. **Bảng điểm tối giản (Thống nhất Mục 10.3):** Điều chỉnh điểm bằng cách click trực tiếp vào số điểm (`<input type="number">`, không `prompt()`, không icon `✏️`) kết hợp duy nhất 1 nút phạt ồn `🤫 -10%`; **TUYỆT ĐỐI CẤM** nhồi nhét hàng loạt nút mini `+50`, `+100`, `-50`, `-100`, `Đặt lại sàn 1000đ`.

### 10.2 Cơ Chế Xếp Rank Đồng Hạng Chuẩn Sư Phạm (Tie-Ranking Algorithm)
* **Triết lý Sư phạm cốt lõi:**
  * Trẻ em tiểu học có lòng tự trọng và tinh thần thi đua rất cao nhưng cũng rất dễ bị tổn thương tâm lý.
  * Khi hai hoặc nhiều tổ/học sinh cùng đạt điểm số ngang nhau (ví dụ: cả Tổ 1 và Tổ 3 cùng đạt 1150đ), việc xếp Tổ 1 đứng trên Tổ 3 chỉ vì số thứ tự hay thứ tự mảng JavaScript là hoàn toàn **thiếu công bằng**.
  * Quy tắc bắt buộc: **Bằng điểm $\rightarrow$ Cùng thứ hạng, cùng danh hiệu, cùng nhận huy chương/cúp vinh danh**.

* **Thuật toán Xếp hạng Tiêu chuẩn (Standard Competition Ranking):**
  ```javascript
  function calculateRankings(teamList) {
    if (!teamList || !teamList.length) return [];

    // 1. Sắp xếp điểm giảm dần
    const sorted = [...teamList].sort((a, b) => (Number(b.score) || 0) - (Number(a.score) || 0));

    const rankTemplates = [
      { rank: 1, medal: '🥇', csvMedal: 'Huy chương Vàng', title: 'QUÁN QUÂN', sharedTitle: 'ĐỒNG QUÁN QUÂN', themeClass: 'rank-1', border: '#facc15' },
      { rank: 2, medal: '🥈', csvMedal: 'Huy chương Bạc', title: 'Á QUÂN', sharedTitle: 'ĐỒNG Á QUÂN', themeClass: 'rank-2', border: '#94a3b8' },
      { rank: 3, medal: '🥉', csvMedal: 'Huy chương Đồng', title: 'HẠNG BA', sharedTitle: 'ĐỒNG HẠNG BA', themeClass: 'rank-3', border: '#d97706' },
      { rank: 4, medal: '🌟', csvMedal: 'Khuyến khích', title: 'KHUYẾN KHÍCH', sharedTitle: 'KHUYẾN KHÍCH', themeClass: 'rank-4', border: '#3b82f6' },
      { rank: 5, medal: '🎖️', csvMedal: 'Nỗ lực', title: 'NỖ LỰC', sharedTitle: 'NỖ LỰC', themeClass: 'rank-5', border: '#10b981' },
      { rank: 6, medal: '🎗️', csvMedal: 'Gắn kết', title: 'GẮN KẾT', sharedTitle: 'GẮN KẾT', themeClass: 'rank-6', border: '#64748b' }
    ];

    let currentRankIdx = 0;
    return sorted.map((team, idx, arr) => {
      const score = Number(team.score) || 0;

      // Nếu bằng điểm đội trước đó: giữ nguyên thứ hạng
      if (idx > 0 && score === (Number(arr[idx - 1].score) || 0)) {
        // Cùng thứ hạng với đội trước
      } else {
        currentRankIdx = idx;
      }

      // Kiểm tra có đội khác cùng điểm hay không
      const isShared = arr.filter(item => (Number(item.score) || 0) === score).length > 1;
      const tpl = rankTemplates[currentRankIdx] || rankTemplates[rankTemplates.length - 1];
      const title = isShared && currentRankIdx < 3 ? tpl.sharedTitle : tpl.title;

      return {
        ...team,
        score,
        rank: currentRankIdx + 1,
        isShared,
        medal: tpl.medal,
        csvMedal: tpl.csvMedal,
        title: title,
        border: tpl.border,
        badgeText: isShared ? `Đồng Hạng ${tpl.rank}` : `Hạng ${tpl.rank}`
      };
    });
  }
  ```

* **Hiển thị Vinh Danh trên Màn chiếu TV Lớp học — BẮT BUỘC XẾP DỌC (VERTICAL STACK — CẤM LƯỚI NGANG):**
  * **Lý do sư phạm & Hiển thị nhìn xa:**
    * Màn chiếu TV trong phòng máy cần hiển thị to rõ cho học sinh ngồi xa 8–10m.
    * Bảng vinh danh dạng lưới ngang (`grid` 4–6 cột) làm từng thẻ tổ bị ép hẹp bề ngang, chữ tên tổ, cúp huy chương và số điểm bị co cụm li ti, khó nhìn và thiếu sự trang trọng.
    * **BẮT BUỘC thiết kế xếp dọc (Vertical Stack, `flex-direction: column`):** Mỗi tổ chiếm trọn 1 hàng ngang rộng rãi, xếp từ trên xuống dưới theo thứ bậc.
  * **Cấu trúc HTML/CSS chuẩn (Mẫu Tiết 07 Khối 5):**
    * Container `.rankings-box`: `display: flex; flex-direction: column; gap: 14px; width: 100%; max-width: 920px; margin: 10px auto 20px;`
    * Mỗi thẻ `.rank-card`: Là 1 hàng ngang `display: flex; align-items: center; justify-content: space-between; border-radius: 20px; padding: 14px 28px;`
    * Cấu trúc 3 cụm ngang:
      1. `.rank-left`: Huy chương lớn `🥇/🥈/🥉` ($\ge 42\text{px} - 46\text{px}$) + Badge pill thứ hạng (`Hạng 1`, `Đồng Hạng 1`...).
      2. `.rank-mid`: Tên tổ to đậm (`font-size: 28px - 32px`, font-weight 900) + Danh hiệu (`QUÁN QUÂN`, `ĐỒNG Á QUÂN`, `HOÀN THÀNH XUẤT SẮC`...).
      3. `.rank-right`: Con số điểm to rõ (`font-size: 36px - 40px`, font-weight 900) + Đơn vị `XU` / `ĐIỂM`.
  * **Banner chúc mừng chiến thắng (`winnerBanner`):**
    * Khi có 1 đội nhất: `🏆 CHÚC MỪNG TỔ 1 LÀ QUÁN QUÂN (1200 ĐIỂM)! 🏆`
    * Khi có từ 2 đội đồng điểm cao nhất: `🏆 ĐỒNG QUÁN QUÂN: TỔ 1 & TỔ 3 (CÙNG ĐẠT 1200 ĐIỂM)! 🏆`
  * **Thẻ xếp hạng (`rank-card`):**
    * Hiển thị cùng huy chương 🥇, cùng màu viền vàng `#facc15`, và huy hiệu ghi rõ: `👑 ĐỒNG QUÁN QUÂN` hoặc `Đồng Hạng Nhất`.

* **Đồng bộ Dữ liệu Báo cáo CSV (An toàn Excel cũ):**
  * Phần bảng xếp hạng trong file CSV bắt buộc phản ánh chuẩn xác cơ chế đồng hạng và dùng văn bản thuần cho cột Huy Chương:
    ```csv
    "Thứ Hạng","Huy Chương","Danh Hiệu","Tổ / Đội","Điểm Số","Đồng Hạng","Ghi Chú"
    "Hạng 1","Huy chương Vàng","ĐỒNG QUÁN QUÂN","TỔ 1","1100","Có (Đồng điểm)","Xuất sắc"
    "Hạng 1","Huy chương Vàng","ĐỒNG QUÁN QUÂN","TỔ 3","1100","Có (Đồng điểm)","Xuất sắc"
    "Hạng 3","Huy chương Đồng","HẠNG BA","TỔ 2","1050","Không","Hoàn thành tốt"
    ```

### 10.3 Cơ Chế Can Thiệp Sửa Điểm, Chuỗi Dây (Streak) & Thứ Hạng Khi Thao Tác Nhầm (Manual Score & Streak Correction)
* **Ý nghĩa sư phạm & Thực tiễn lớp học:**
  * Trong một tiết học sôi động với 30-40 học sinh tiểu học, việc xảy ra nhầm lẫn là điều khó tránh khỏi:
    * Học sinh cuống tay bấm nhầm chuột vào ô đáp án sai hoặc trượt câu hỏi.
    * Giáo viên bấm nhầm nút cộng điểm cho Tổ 2 thay vì Tổ 1.
    * Nhấp đúp chuột vô tình kích hoạt cộng điểm 2 lần liên tiếp.
    * Chuỗi thắng liên tục (dây streak / combo) bị đứt oan hoặc tăng nhầm.
  * Nếu hệ thống không cho phép sửa điểm hay chuỗi thắng tại chỗ, học sinh sẽ có cảm giác bất công, ấm ức, làm phân tâm và gián đoạn không khí học tập.
* **Quy chuẩn kỹ thuật bắt buộc:**
  Mọi bài học có hệ thống tính điểm, xếp hạng hoặc chuỗi streak BẮT BUỘC phải cung cấp công cụ cho phép Giáo viên can thiệp nhanh theo quy chuẩn tối giản (tránh rác UI):
  1. **Sửa điểm trực tiếp bằng Ô Nhập Liệu (Inline Input Field — Không dùng Prompt, Không Emoji Bút):**
     * **TUYỆT ĐỐI CẤM:** Không được nhồi nhét hàng loạt nút mini `+50`, `+100`, `-50`, `-100`, `🔄 1000đ`... trên từng thẻ tổ làm chật chội sidebar và gây phân tâm thị giác cho học sinh.
     * **TUYỆT ĐỐI CẤM:** Không dùng hộp thoại `prompt()` của trình duyệt (thô cứng, dễ bị browser chặn). Không thêm emoji bút chì `✏️` thừa thãi.
     * Cho phép Giáo viên nhấp trực tiếp vào con số điểm trên thẻ tổ (`.team-card-score`). Phần tử này lập tức chuyển hóa thành một ô nhập số `<input type="number" class="team-score-input">` ngay tại chỗ, tự động focus và bôi đen số cũ.
     * Khi nhấn phím `Enter` hoặc nhấp chuột ra ngoài (`blur`), hệ thống tự động lưu số điểm mới. Khi nhấn `Esc`, hủy bỏ sửa điểm và giữ nguyên giá trị cũ.
     * Đoạn mã chuẩn:
       ```javascript
       function startInlineScoreEdit(teamId, event) {
           if (event) event.stopPropagation();
           const span = document.getElementById(`team-score-span-${teamId}`);
           const input = document.getElementById(`team-score-input-${teamId}`);
           if (!span || !input) return;

           span.style.display = 'none';
           input.style.display = 'inline-block';
           input.focus();
           input.select();

           let committed = false;
           const finish = () => {
               if (committed) return;
               committed = true;
               const val = parseInt(input.value, 10);
               const team = STATE.teams.find(t => t.id === teamId);
               if (team && !isNaN(val)) {
                   team.score = Math.max(0, val);
                   onScoreUpdated();
               }
               renderTeams();
           };
           input.onkeydown = (e) => {
               if (e.key === 'Enter') { e.preventDefault(); finish(); }
               else if (e.key === 'Escape') { e.preventDefault(); committed = true; renderTeams(); }
           };
           input.onblur = finish;
       }
       ```
  2. **Tính năng Phạt ồn 1-chạm (Noise Penalty — Trừ 10% khi mất trật tự):**
     * Mỗi thẻ tổ bố trí **DUY NHẤT 1 nút phạt ồn nhỏ gọn** (`🤫 -10%`).
     * Khi tổ học sinh ồn ào hoặc mất trật tự, giáo viên bấm nút này để trừ chính xác 10% trên tổng điểm hiện tại của tổ:  
       $$\text{Điểm trừ} = \text{round}(\text{Score} \times 0.1), \quad \text{Score mới} = \max(0, \text{Score} - \text{Điểm trừ})$$
     * **BẮT BUỘC có Toast + Âm thanh cảnh báo + Giọng đọc tên tổ Tiếng Anh mặc định (Mục 8.1):** Mọi thao tác bấm trừ điểm (bao gồm nút phạt ồn `🤫 -10%` và các nút trừ điểm trong game) bắt buộc kích hoạt âm thanh cảnh báo (`SFX.penalty()` / `playNoiseAlert()`), giọng đọc nhanh qua `window.speechSynthesis` (`en-US`, `rate = 1.25`) **chỉ đọc tên tổ quy đổi sang Tiếng Anh mặc định** (`"Team 1"`, `"Team 2"`, ... để chạy chuẩn trên mọi máy Windows/Chrome), và hiện thông báo Toast rõ ràng trên màn hình lớn:  
       *Ví dụ: `📢 [Tổ 1] Mất trật tự / Ồn ào: Đã bị trừ 10% (-100 Xu), điểm hiện tại còn: 900 Xu! 🤫`*  
       Giúp cả lớp tự giác nhắc nhau trật tự mà giáo viên không cần phải quát mắng.
  3. **Tự động tính toán lại và đồng bộ tức thì:**
     * Ngay khi điểm hoặc chuỗi streak được chỉnh sửa / phạt:
       1. Gọi lại `window.calculateRankings(STATE.teams)` để cập nhật lại tức thì bảng xếp hạng, huy chương 🥇🥈🥉, và danh hiệu vinh danh.
       2. Gọi `saveSessionState()` để tự động lưu ngay vào `localStorage` (đề phòng cúp điện).
       3. Cập nhật dữ liệu chuẩn bị xuất file CSV cuối tiết.
       4. Hiển thị Toast thông báo xác nhận.

### 10.4 Quy Chuẩn Luồng Giảng Dạy: Lên Lần Lượt Từng Em Trên Bảng — CẤM "Chấm Hàng Loạt" (Ở Chế Độ `legacy`)
* **Luồng tương tác trên lớp (`legacy`):** Học sinh được gọi lên bảng lần lượt từng em (qua dropdown chọn tên hoặc bốc thăm Gacha) để trực tiếp thao tác máy, giải quyết ticket hoặc trả lời câu hỏi.
* **CẤM Chấm Hàng Loạt thủ công (Batch Auto-grader) ở chế độ `legacy`:** Tuyệt đối không đưa các tính năng upload 35 file zip/docx thủ công lên máy giáo viên để chấm đồng loạt trong slide bài giảng truyền thống (`legacy`), gây rối giao diện và phá vỡ luồng sư phạm tương tác trực tiếp.
* **Phân biệt với `TeamHub`:** Quy tắc này không mâu thuẫn với `TeamHub` — nơi trình duyệt của từng máy học sinh tự chấm cục bộ (`Local Grade`) rồi chỉ đẩy JSON kết quả gọn nhẹ (`Auto-Sync`) về Bảng Chiếu Live trên máy Giáo viên.

---

## 11. HỆ THỐNG QUẢN LÝ QUESTS & CÂU HỎI BẰNG FILE `quests.js` DUY NHẤT

### 11.1 Nguyên tắc "Không nhồi nhét câu hỏi vào HTML" & Triệt tiêu lỗi Duplicate (DRY)
* **Vấn đề của phương án cũ (quests.json song song quests.js):** Việc duy trì song song 2 file chứa cùng nội dung (`quests.json` và `quests.js`) vi phạm nghiêm trọng nguyên tắc DRY (Don't Repeat Yourself). Khi giáo viên sửa câu hỏi ở file `.json` nhưng quên sửa file `.js`, hệ thống nạp lệch phiên bản $\rightarrow$ học sinh vẫn nhìn thấy câu hỏi cũ chưa sửa!
* **Quy chuẩn mới tối ưu 100%:**
  * **Bỏ hẳn file `quests.json`**, chỉ dùng **DUY NHẤT 1 file `quests.js`** nằm ngay cạnh file `index.html`.
  * Toàn bộ câu hỏi, thử thách, tình huống vụ án, trắc nghiệm được khai báo trực tiếp vào biến toàn cục:
    ```javascript
    // File: quests.js (Đặt ngay cạnh index.html)
    window.QUESTS_DATA = [
        {
            id: 1,
            title: "Vụ án 01: Sự cố thư mục",
            question: "Thư mục dùng để làm gì trong máy tính?",
            options: ["Lưu trữ và sắp xếp tệp", "Xem hoạt hình", "Tắt máy tính", "Lau màn hình"],
            answer: 0,
            hint: "Xem lại bài học về Ngăn kéo tủ hồ sơ",
            points: 100
        }
    ];
    ```
  * Cấu trúc mảng/object JavaScript trong `quests.js` hoàn toàn tương đồng với JSON, cực kỳ trực quan, giáo viên có thể mở bằng Notepad/VS Code để thêm/sửa câu hỏi trong 30 giây.

### 11.2 Cơ chế Nạp Đồng Bộ Siêu Gọn Nhẹ
* Trong thẻ `<head>` của `index.html`, chỉ cần nhúng duy nhất 1 dòng:
  ```html
  <script src="quests.js"></script>
  ```
* Trong mã nguồn JavaScript điều khiển, sử dụng trực tiếp:
  ```javascript
  const QUESTS = window.QUESTS_DATA || [];
  ```
* **Lợi ích vượt trội:**
  1. **Nạp dữ liệu đồng bộ tức thì:** Không cần code `fetch()` / `async-await` rườm rà, loại bỏ hoàn toàn nguy cơ bất đồng bộ race-condition khi nạp slide.
  2. **Chỉnh sửa 1 nơi duy nhất:** Giáo viên sửa xong là hiệu lực tức thì, không bao giờ lo lệch phiên bản.
  3. **Khả năng tương thích tuyệt đối:** Chạy hoàn hảo trên cả GitHub Pages lẫn khi mở cục bộ.

---

## 12. HỆ THỐNG TÍNH NĂNG ẨN: CƠ CHẾ "PHE QUỶ" BẤT CÔNG CÔNG KHAI (CHỈ ÁP DỤNG RIÊNG CHO KHỐI 5 / LỚP 5)

### 12.1 Đặc Quyền Độc Quyền Dành Riêng Cho Khối 5 (Lớp 5)
* **Đặc quyền độc quyền của Khối 5:** Cơ chế Phe Quỷ (`shared/js/demon-mode.js`) được thiết kế **ĐỘC QUYỀN VÀ CHỈ ÁP DỤNG CHO HỌC SINH KHỐI 5 (LỚP 5)**.
* **Lý do sư phạm lứa tuổi:**
  * **Học sinh Khối 1 đến Khối 4 (6 – 9 tuổi):** Tâm sinh lý còn non nớt, dễ tủi thân, chưa có khả năng tự điều chỉnh cảm xúc phức tạp. Việc bị đưa vào "Phe Quỷ", chịu luật "bất công công khai", trừ điểm nặng hay hạ xếp loại C dễ gây sang chấn tâm lý, mặc cảm hoặc tiêu cực học đường. Ở Khối 1–4, giáo viên chỉ áp dụng kỷ luật tích cực: nhắc nhở nhẹ nhàng, kiểm tra tư thế (như widget cầm chuột ở Khối 1), hoặc trừ điểm nhẹ.
  * **Học sinh Khối 5 (10 – 11 tuổi):** Bước vào giai đoạn tiền dậy thì, học sinh có cá tính mạnh, bắt đầu hình thành tâm lý nổi loạn, thích tụ tập bè phái quậy phá ngầm, thích thể hiện cái tôi trước bạn bè hoặc thách thức giáo viên. Cơ chế "Bất công công khai" được may đo riêng cho lứa tuổi này: đánh trúng tâm lý sĩ diện, khiến hành vi quậy phá không còn là chỗ để "làm ngầu" mà trở thành sự thiệt thòi cay đắng và làm lợi trực tiếp cho các bạn khác (chia đều điểm phạt cho các tổ Loài Người).
* **TUYỆT ĐỐI CẤM:** Không được kích hoạt hoặc tích hợp Phe Quỷ vào bất kỳ bài học nào của Khối 1, Khối 2, Khối 3 và Khối 4.
* **Hình thức kích hoạt:** Chỉ áp dụng trong các tiết Khối 5 có học sinh cá biệt (qua query URL `?mode=mavuong`, sessionStorage hoặc phím tắt ẩn của Giáo viên `Ctrl + Alt + D`).

### 12.2 Bối cảnh Sư phạm Thực Tế & Triết Lý "Bất Công Công Khai" (Asymmetric Debuff / Hardcore Handicap)
* **Bài học đắt giá từ thực tế lớp học:**
  * Ban đầu, cơ chế Phe Quỷ với giao diện ngầu, hiệu ứng sấm sét tím huyền bí và phần thưởng "Quỷ Vương lên bục giảng cầm chuột điều khiển máy chiếu tiết sau" đã gây tác dụng ngược nghiêm trọng:
  * Học sinh cá biệt coi việc vào Phe Quỷ là **đặc quyền VIP**, cố tình quậy phá để được sang Phe Quỷ tranh ngôi "Quỷ Vương", biến hình phạt thành sàn diễn cá nhân.
* **Đập bỏ tư tưởng "Tôn vinh ngầm" — Chuyển sang "Bất Công Công Khai" (Phe Quỷ v2):**
  * Hệ thống tuyên bố thẳng thắn trên giao diện UI và trong nội quy: **"Phe Quỷ luôn chịu sự bất công của hệ thống"**.
  * **Mỗi em là một cá thể độc lập — CẤM "Điểm Tổ Chung":** Phe Quỷ không phải là một tổ hợp tác có điểm chung ("Tổ Quỷ"). Mỗi học sinh bị đưa vào Phe Quỷ sở hữu quỹ điểm cá nhân riêng biệt khởi điểm `1000 Xu`; lỗi vi phạm, hình phạt và cơ chế Nổ Tung 💥 tính trực tiếp trên từng em.
  * Phe Quỷ không phải sân chơi hào nhoáng, mà là một chế độ chấp cực nặng (Hardcore Handicap) khiến kẻ phá bĩnh lập tức nhận ra: quậy phá chỉ mang lại thiệt thòi cay đắng cho bản thân và chia điểm trực tiếp cho các tổ Loài Người.

### 12.3 Bộ Luật Bất Công Công Khai (Asymmetric Debuff Rules)
Mỗi cá thể trong Phe Quỷ phải tuân theo 3 hệ số bất công tuyệt đối:
1. **Trả lời Đúng — Nhận Thưởng 50% (Hoặc Chuộc Tội):**
   * Khi trả lời đúng câu hỏi hoặc vượt thử thách, học sinh Phe Quỷ chỉ được nhận **50% điểm thưởng** (`+50 Xu` thay vì `+100 Xu` như các tổ Loài Người).
   * Điểm này chỉ có ý nghĩa "chuộc tội" bù lại các lỗi vi phạm; trần điểm cá nhân **tuyệt đối không được vượt mốc sàn `1000 Xu`**. Muốn tranh cúp với các bạn chỉ có con đường cải tạo hoàn lương để trở về tổ gốc!
2. **Trả lời Sai / Vi phạm Trật tự — Phạt `-100 Xu` / `-150 Xu` & Chia Đều Ngay Cho Loài Người (Bỏ "Quỹ Cứu Trợ"):**
   * Bị phạt trừ trực tiếp vào quỹ điểm cá nhân với mức chuẩn: **`-100 Xu`** (lỗi mất trật tự/nói leo, không chép bài/ngồi chơi, hoặc thực hành FAIL/BUG) hoặc **`-150 Xu`** (cố tình quậy phá/cà khịa/phá bĩnh).
   * **Chia đều ngay lập tức cho các tổ Loài Người:** Toàn bộ số điểm bị phạt này được **chia đều ngay lập tức cho các tổ Loài Người** (`+X Xu/tổ`). **TUYỆT ĐỐI KHÔNG để hộp "Quỹ Cứu Trợ" thừa thãi** trên Sidebar/Topbar.
3. **Gacha Bất Lợi (Bad Luck Multiplier):**
   * Trong các mini-game có yếu tố may rủi, xúc xắc, rương bí ẩn hoặc kinh tế (như *IT Tycoon*): Tỷ lệ gặp sự cố, dính virus, mất lượt hoặc bẫy đen đủi của Phe Quỷ mặc định bị nâng lên **60% – 80%** (trong khi các tổ bình thường chỉ 20% – 30%).

### 12.4 Bãi Bỏ Hoàn Toàn Danh Hiệu "Quỷ Vương Cầm Máy" (No King, No Power)
* **Xóa bỏ hoàn toàn đặc quyền bục giảng:**
  * **TUYỆT ĐỐI CẤM:** Không bao giờ trao quyền lên bục giảng cầm chuột điều khiển máy chiếu tiết sau cho học sinh cá biệt thuộc Phe Quỷ. Học sinh quậy phá không được phép nắm giữ bất kỳ quyền lực điều khiển lớp học nào.
* **Bãi bỏ quy trình 3 bậc xét duyệt rườm rà:**
  * Bỏ toàn bộ cơ chế sắc phong Quỷ Vương, so lỗi vi phạm, soi vở tại chỗ để tranh ngai vàng, và vòng đấu Gacha 1-1 đoạt vương.
  * Phe Quỷ là nơi cách ly kỷ luật và cải tạo hành vi, không phải đấu trường tranh ngôi thứ danh vọng.

### 12.5 Đơn Giản Hóa Bảng Điểm: Ngưỡng Rớt Sàn (< 800 Xu), Nổ Tung 💥 & Nút Hoàn Lương (Ân Xá)
* **Bỏ cơ chế "Zero-Sum Quỷ hút máu Quỷ":**
  * Cơ chế hút máu cắn trộm giữa các con quỷ gây mất thời gian giải thích luật và dễ kích động tranh cãi thù hằn cá nhân trong lớp học tiểu học.
  * Đơn giản hóa: Mỗi em trong Phe Quỷ có quỹ điểm cá nhân riêng (bắt đầu từ sàn `1000 Xu`). Trả lời đúng cộng nhẹ (`+50 Xu`, trần tối đa `1000 Xu`), vi phạm bị phạt `-100 Xu` hoặc `-150 Xu` và chia đều ngay cho các tổ Loài Người.
* **Nổ Tung 💥 (Vi phạm lần 3 hoặc < 800 Xu) → Hóa Slime Câm Lặng 🟢🔇:**
  * Khi học sinh Phe Quỷ vi phạm lần thứ 3, hoặc điểm cá nhân rớt xuống dưới **`800 Xu`**, hoặc giáo viên chủ động bấm `💥 Nổ`: toàn bộ số điểm còn lại của em đó nổ tung chia đều cho các tổ Loài Người, điểm cá nhân về `0 Xu`, và em bị phong ấn thành **Slime Câm Lặng 🟢🔇** (tước quyền thực hành/phát biểu, ngồi im chép bài đến hết giờ).
  * Học sinh hóa Slime hoặc kết thúc tiết dưới `800 Xu` bị xếp loại TT27 là **C (Chưa hoàn thành)** kèm nhận xét kỷ luật trung thực gửi GVCN và phụ huynh.
* **Nút Hoàn Lương / Thanh Tẩy (Ân Xá 🕊️):**
  * Nếu một em ở Phe Quỷ (chưa nổ tung hoặc đã kịp thời sửa đổi) ngồi im chép bài nghiêm túc, tập trung chú ý và **không bị trừ điểm trong suốt 15–20 phút liên tục**:
  * Giáo viên bấm nút **`🕊️ Trả về` / Ân Xá**: Em đó được xóa khỏi danh sách Phe Quỷ trở về tổ gốc trong sự hoan nghênh của cả lớp.

### 12.6 Vòng Xoay Lượt Chơi & Gacha Bắt Buộc (Turn Rotation & Enforced Gacha)
* **Xếp lượt ngang hàng:**
  * Khi lớp có học sinh trong Phe Quỷ chưa hóa Slime, lượt của Phe Quỷ được xếp vào vòng quay câu hỏi/thực hành:
    $$\text{Tổ 1} \longrightarrow \text{Tổ 2} \longrightarrow \text{Tổ 3} \longrightarrow \text{Tổ 4} \longrightarrow \mathbf{\text{Phe Quỷ (Debuff)}} \longrightarrow \dots$$
* **CẤM Giơ tay tự do ở Lượt Quỷ:**
  * Ở lượt của Phe Quỷ, giao diện hiển thị cảnh báo đỏ/tím đậm kèm dòng chữ: *"⚠️ LƯỢT ĐẤU PHE QUỶ — HỆ SỐ BẤT CÔNG KÍCH HOẠT"*.
  * Khóa quyền xung phong tự do. Giáo viên bấm nút `🎲` (`title="Bốc thăm ngẫu nhiên Phe Quỷ"`) để hệ thống tự động bốc ngẫu nhiên một em chưa hóa Slime trong danh sách Phe Quỷ lên bảng trả lời hoặc thực hành.

### 12.6.1 Quy Chuẩn Bắt Buộc Về Bộ Giao Diện Tương Tác Phe Quỷ (Demon UI/UX Components)
Mọi bài học của Khối 5 khi hỗ trợ Phe Quỷ BẮT BUỘC phải trang bị đầy đủ bộ giao diện điều khiển thực tế, tuyệt đối CẤM chỉ code ngầm hoặc để thẻ rỗng:
1. **Nguyên Tắc Cốt Lõi: Mỗi Đứa Trong Phe Quỷ Là Một Tổ Độc Lập — CẤM "Điểm Tổ Chung":**
   * Phe Quỷ KHÔNG PHẢI là một tổ hợp tác đoàn kết! Đây là nơi quản thúc cách ly các cá nhân cá biệt để bảo vệ điểm số của các tổ Loài Người.
   * **TUYỆT ĐỐI KHÔNG có "Điểm tổ chung của Tổ Quỷ":** Mỗi học sinh trong Phe Quỷ là một cá thể độc lập, sở hữu quỹ điểm cá nhân riêng biệt (khởi điểm 1000 Xu). Điểm số, lỗi vi phạm và hình phạt tính trực tiếp trên đầu từng con quỷ.
2. **Quy Chế NỔ TUNG (Self-Destruct / Phản Phệ Slime & Chia Điểm Cho Loài Người):**
   * **Khi nào một đứa trong Phe Quỷ bị nổ tung?**
     * Tự động kích hoạt khi vi phạm lần thứ 3 (Quá tam ba bận) HOẶC khi điểm số cá nhân bị trừ rớt sàn (< 800 Xu).
     * Hoặc Giáo viên chủ động bấm nút `💥 Nổ Tung` ngay cạnh tên em đó khi em quậy phá đỉnh điểm không hợp tác.
   * **Cơ chế thi hành khi Nổ Tung:**
     * Toàn bộ số điểm còn lại của con quỷ đó **BỊ NỔ TUNG BÙM 💥** và **chia đều ngay lập tức cho tất cả các tổ Loài Người**! **TUYỆT ĐỐI KHÔNG để hộp "Quỹ Cứu Trợ" thừa thãi** trên Sidebar/Topbar gây rối mắt.
     * Điểm số cá nhân của em lập tức về **0 Xu**.
     * Em bị giáng cấp thành **"Slime Câm Lặng 🟢🔇"**: Bị tước toàn bộ quyền tham gia phát biểu/thực hành, phải ngồi im chép bài nghiêm túc đến hết giờ, và bị ghi nhận xếp loại TT27 mức **C (Chưa hoàn thành)** gửi biên bản cho GVCN/phụ huynh.
     * Màn chiếu TV kích hoạt **Banner Sấm Sét Nổ Tung đỏ rực**: `💥 [TÊN HỌC SINH] ĐÃ BỊ NỔ TUNG (-[X] XU)! Điểm phạt chia đều cho Loài Người! Em bị phong ấn thành Slime Câm Lặng 🔇!`
3. **Nút `😈 Phe Quỷ` trên Sidebar:** Đặt ngay trong khu vực công cụ của Giáo viên (cùng cụm Thêm HS, Quản lí HS). Click chuột là mở ngay Modal Add Phe Quỷ mà không cần nhớ phím tắt ngầm `Ctrl + Alt + D`.
4. **Modal Add Phe Quỷ Tối Giản — Chuẩn Danh Sách Dọc (Single Vertical List) & 1 Nút Done Duy Nhất:**
   * **TUYỆT ĐỐI CẤM Ô TEXT INPUT:** Không tạo ô gõ chữ nhập tên học sinh thủ công vì danh sách lớp đã có sẵn đầy đủ từ tệp `students_all_2026_2027.js` đồng bộ toàn trường.
   * **TUYỆT ĐỐI CẤM PHÂN MẢNH 2 BẢNG:** Không chia đôi thành bảng cả lớp dạng chip rồi bảng danh sách quỷ bên dưới gây lu bu rườm rà.
   * **Cấu trúc chuẩn mực:** Chỉ gồm **DUY NHẤT 1 DANH SÁCH XẾP DỌC** chứa toàn bộ học sinh trong lớp:
     - Mỗi học sinh là 1 hàng (row) xếp dọc theo thứ tự danh sách lớp (STT, Tên học sinh, Nút trạng thái bên phải).
     - **Học sinh bình thường:** Nền tối dịu, bên phải có nút `+ Thêm vào Quỷ` $\rightarrow$ bấm là đày ngay sang Phe Quỷ với 1000 Xu cá nhân riêng.
     - **Học sinh đang ở Phe Quỷ:** Hàng đổi màu tím nổi bật (`😈 [Tên em] ([Score] Xu)`), bên phải có nút đỏ `✕ Xóa khỏi Quỷ` $\rightarrow$ bấm là xóa ngay khỏi Phe Quỷ, đưa em trở lại làm học sinh bình thường.
   * **Chân Modal chỉ có DUY NHẤT 1 NÚT `✅ Xong` (Done):** Bấm là đóng pop-up lại ngay tức khắc, không có các nút lưu / hoàn tất rườm rà.
5. **Khu Vực Phe Quỷ Trên Sidebar (Quản Lý Từng Con Quỷ):**
   * Không hiển thị thẻ "Tổ Quỷ" giả tạo với 1 điểm chung. Thay vào đó hiển thị danh sách từng con quỷ:
     - Tên: `😈 [Tên em]` (hoặc `🟢 [Tên em] 🔇` nếu đã hóa Slime).
     - Điểm cá nhân: `[Điểm] Xu` (sửa điểm inline nếu cần).
     - Nút `⚡ Phạt`: Phạt nhanh lỗi vi phạm (-100 Xu).
     - Nút `💥 Nổ`: Kích hoạt Nổ Tung tức khắc chia điểm cho Loài Người.
     - Nút `🕊️ Trả về`: Xóa khỏi Phe Quỷ.
6. **Pop-up Trừng Phạt Nhanh 1-Chạm (`#demon-punish-modal`):**
   * Mở khi bấm nút `⚡ Phạt` bên cạnh tên em quỷ.
   * Gồm 3 nút hành vi vi phạm phổ biến (bấm là thi hành ngay trong 1 giây mà không phải gõ phím):
     * `🗣️ Mất trật tự / Nói leo / Cười cợt: -100 Xu`
     * `✍️ Không chép bài vào vở / Ngồi chơi: -100 Xu`
     * `🤡 Cố tình quậy phá / Cà khịa / Phá bĩnh: -150 Xu`
   * Bấm xong: Trừ điểm em đó, nếu vi phạm $\ge 3$ lần hoặc điểm $< 800$ Xu thì tự động kích hoạt **NỔ TUNG**.
7. **Gacha Phe Quỷ:**
   * Khi đến lượt Phe Quỷ: Nút `🎲` (`title="Bốc thăm ngẫu nhiên Phe Quỷ"`, tuân thủ quy chuẩn chỉ hiển thị emoji `🎲` không chữ) chỉ bốc thăm trong số các em quỷ chưa bị biến thành Slime. Nếu chưa có ai ở Phe Quỷ, tự động mở Modal Add Phe Quỷ để giáo viên thêm trước.

8. **Quyền Thực Hành Máy Tính Của Phe Quỷ (Vé Thử Thách Ma Giới Chặng 1 & 2):**
   * Học sinh Phe Quỷ vẫn có quyền được học và thực hành Tin học (chỉ khi hóa Slime mới bị tước quyền).
   * Trong Chặng 1 và Chặng 2, nếu lớp có học sinh Phe Quỷ, hệ thống tự động kích hoạt **Vé Thử Thách Của Phe Quỷ (Lượt Ma Giới - ticket.teamId: 99)** vào danh sách thi đấu.
   * Đến lượt Phe Quỷ: Bấm `🎲` để bốc 1 em quỷ lên máy làm bài Word. Các tổ Loài Người tham gia cược Đoán ĐẠT hay Bắt LỖI.
   * Máy Auto-Grader chấm: PASS thì cộng điểm cá nhân (trần 1000 Xu); FAIL/BUG thì trừ điểm cá nhân (-100 Xu), điểm phạt chia đều cho Loài Người, kiểm tra nổ tung nếu rớt sàn (< 800 Xu) hoặc vi phạm lần 3.

### 12.7 Kiến Trúc Kỹ Thuật & Phương Thức Kích Hoạt Ẩn
1. **Truy cập trực tiếp qua GitHub Pages (`index-mavuong.html`):**
   * Trong thư mục tiết học (ví dụ: `khoi-5/tiet-10/`), file phụ `index-mavuong.html` đóng vai trò redirect:
     ```html
     <!DOCTYPE html>
     <html lang="vi">
     <head>
         <meta charset="UTF-8">
         <title>Triệu Hồi Đấu Trường Ma Vương</title>
         <script>
             sessionStorage.setItem('bg_demon_mode', 'true');
             location.replace('index.html?mode=mavuong');
         </script>
     </head>
     <body>Đang nạp Đấu Trường Ma Vương...</body>
     </html>
     ```
2. **Kích hoạt thông qua URL Query Parameter:**
   * Trong file chính `index.html`:
     ```javascript
     const urlParams = new URLSearchParams(window.location.search);
     const IS_DEMON_MODE = urlParams.get('mode') === 'mavuong' || sessionStorage.getItem('bg_demon_mode') === 'true';
     ```
3. **Phím tắt ẩn của Giáo viên (Bật/Tắt tức thì trong lớp):**
   * Giáo viên bấm tổ hợp phím `Ctrl + Alt + D` (Demon Mode) hoặc click nhanh 4 lần vào Logo môn học ở góc trên bên trái để mở modal quản lý Phe Quỷ:
     * Danh sách dọc chọn nhanh học sinh để thêm vào Phe Quỷ (`1000 Xu` cá nhân) hoặc ân xá trả về (`🕊️`).
     * Các nút thao tác trực tiếp trên từng em: phạt nhanh `⚡` (`-100 Xu` / `-150 Xu`, chia đều ngay cho các tổ Loài Người), kích hoạt nổ tung `💥` (hóa Slime Câm Lặng 🟢🔇).

### 12.8 Báo Cáo CSV Riêng Biệt & Hệ Thống Nhận Xét Nghiêm Khắc (Anti-Sugarcoating)
* **Nguyên tắc "Không tô hồng" (Zero Sugarcoating):**
  * Những học sinh bị đưa vào Phe Quỷ đã có những hành vi phá bĩnh, cố ý làm mất trật tự nghiêm trọng. Do đó, trong file báo cáo CSV xuất ra, **TUYỆT ĐỐI CẤM** áp dụng các câu khen ngợi tích cực sáo rỗng (*"Ngoan ngoãn", "Chăm chỉ", "Nhanh nhẹn", "Hoàn thành tốt"*...).
  * Dữ liệu phải phản ánh trung thực và khách quan hiện trạng hành vi để Giáo viên bộ môn có bằng chứng xác thực làm việc với GVCN và Phụ huynh học sinh.
* **Tách riêng Section Báo cáo trong File CSV:**
  Hệ thống tự động bổ sung một sheet/bảng độc lập ở cuối file CSV xuất ra:
  ```text
  "=== PHẦN 3: HỒ SƠ THEO DÕI HÀNH VI & KỶ LUẬT (PHE QUỶ) ==="
  "STT","Họ và Tên","Lớp","Điểm Cuối Tiết","Trạng Thái","Số Lần Phạt","Đánh Giá TT27","Nhận Xét Kỷ Luật / SMAS"
  "1","Nguyễn Văn X","5-1","850 Xu","Chưa hoàn lương","2","H","Còn vi phạm trật tự, chịu án phạt Phe Quỷ; cần nhắc nhở thêm ý thức giờ học."
  "2","Trần Văn Y","5-1","0 Xu","Slime Câm Lặng (Nổ tung)","3","C","Cố ý gây mất trật tự vi phạm 3 lần/rớt sàn dưới 800 Xu và hóa Slime Câm Lặng; cần GVCN và gia đình phối hợp chấn chỉnh."
  "3","Lê Văn Z","5-1","1000 Xu","Đã Ân Xá Hoàn Lương","1","H","Ban đầu có vi phạm nhưng đã tiếp thu tốt, nghiêm túc học tập và được ân xá."
  ```
* **Ma trận Sinh Câu Nhận Xét Kỷ Luật Tự Động:**
  1. **Nổ tung hóa Slime hoặc rớt dưới mốc sàn (< 800 Xu):** Đánh giá TT27 mức **C (Chưa hoàn thành)**. Nhận xét: *"Vi phạm kỷ luật giờ học (từ 3 lỗi hoặc tổng điểm rớt sàn dưới 800 Xu) và hóa Slime Câm Lặng; chưa hoàn thành yêu cầu tiết học, cần GVCN và gia đình phối hợp chấn chỉnh."*
  2. **Chưa được ân xá (Điểm 800 – 1000 Xu nhưng chưa hoàn lương):** Đánh giá TT27 mức **H (Hoàn thành)** hoặc **C**. Nhận xét: *"Chưa tập trung chú ý nghe giảng, còn hiện tượng nói chuyện riêng phải chịu chế độ Phe Quỷ; chưa hoàn thành tốt việc ghi chép bài."*
  3. **Được ân xá hoàn lương:** Đánh giá TT27 mức **H (Hoàn thành)**. Nhận xét: *"Có vi phạm ban đầu nhưng đã kịp thời chấn chỉnh ý thức, ngồi im chép bài nghiêm túc và được ân xá trở về tổ."*

---

## 13. HỆ THỐNG DÀN DỰNG BÀN PHÍM MÁY TÍNH ẢO CHUẨN CÔNG THÁI HỌC (REALISTIC ANSI KEYBOARD LAYOUT)

### 13.1 Tầm Quan Trọng Sư Phạm & Thị Giác
* Trong chương trình Tin học Tiểu học (đặc biệt Khối 1, Khối 2, Khối 3), việc nhận biết khu vực bàn phím, phân biệt các hàng phím (Hàng số, Hàng phím chữ trên, Hàng phím cơ sở, Hàng phím chữ dưới) và rèn luyện kỹ năng gõ 10 ngón là nội dung cốt lõi.
* Nếu giao diện bàn phím mô phỏng trên HTML/CSS bị dựng sai lệch (các phím xếp thẳng tưng như bảng tính Excel, hoặc các hàng phím thò thụt lồi lõm không đều), học sinh sẽ hình thành nhận thức thị giác sai lệch so với bàn phím vật lý thực tế trước mặt.

### 13.2 Quy Chuẩn Độ Thụt Lùi Hàng Phím Tiêu Chuẩn (Physical Key Staggering - Chuẩn ANSI)
Mỗi hàng phím trên bàn phím máy tính thực tế đều có tỷ lệ đơn vị (Unit - $1\text{U}$ tương ứng độ rộng 1 phím chữ tiêu chuẩn). Tổng độ rộng của mỗi hàng là $15\text{U}$:

1. **Hàng 1 (Hàng phím số):**
   * Bắt đầu bằng phím `~` ($1\text{U}$), các phím số `1` đến `0`, `-`, `=` (mỗi phím $1\text{U}$).
   * Kết thúc bằng phím `Backspace` rộng **$2\text{U}$** để khép kín hàng ($13 \times 1\text{U} + 2\text{U} = 15\text{U}$).
2. **Hàng 2 (Hàng phím chữ trên - QWERTY Row):**
   * Bắt đầu bằng phím `Tab` rộng **$1.5\text{U}$** $\rightarrow$ Độ rộng $1.5\text{U}$ này tự động đẩy phím `Q` **thụt vào trong** so với phím `1`.
   * Tiếp theo là 12 phím chữ/ký tự: `Q W E R T Y U I O P [ ] \` ($12 \times 1\text{U}$).
   * Phím `\` ở cuối rộng $1.5\text{U}$ để vừa khít $15\text{U}$ ($1.5\text{U} + 12\text{U} + 1.5\text{U} = 15\text{U}$).
3. **Hàng 3 (Hàng phím cơ sở - Home Row ASDF):**
   * Bắt đầu bằng phím `Caps Lock` rộng **$1.75\text{U}$** $\rightarrow$ Độ rộng $1.75\text{U}$ đẩy phím `A` **thụt sâu hơn** phím `Q`.
   * Tiếp theo là 11 phím: `A S D F G H J K L ; '` ($11 \times 1\text{U}$). Hai phím `F` và `J` có gờ định vị ngón trỏ.
   * Kết thúc bằng phím `Enter` rộng **$2.25\text{U}$** khép kín mép phải ($1.75\text{U} + 11\text{U} + 2.25\text{U} = 15\text{U}$).
4. **Hàng 4 (Hàng phím chữ dưới - Bottom Row ZXCV):**
   * Bắt đầu bằng phím `Shift Trái` rộng **$2.25\text{U}$** $\rightarrow$ Độ rộng $2.25\text{U}$ đẩy phím `Z` **thụt sâu hơn** phím `A`.
   * Tiếp theo là 10 phím: `Z X C V B N M , . /` ($10 \times 1\text{U}$).
   * Kết thúc bằng phím `Shift Phải` rộng **$2.75\text{U}$** khép kín mép phải ($2.25\text{U} + 10\text{U} + 2.75\text{U} = 15\text{U}$).
5. **Hàng 5 (Hàng phím chức năng đáy - Spacebar Row):**
   * Cụm phím trái: `Ctrl` ($1.25\text{U}$), `Win` ($1.25\text{U}$), `Alt` ($1.25\text{U}$).
   * Phím `Space (Phím Cách)` ở giữa: Rộng **$6.25\text{U}$**.
   * Cụm phím phải: `Alt` ($1.25\text{U}$), `Win` ($1.25\text{U}$), `Menu` ($1.25\text{U}$), `Ctrl` ($1.25\text{U}$).
   * Tổng cộng: $3 \times 1.25\text{U} + 6.25\text{U} + 4 \times 1.25\text{U} = 15\text{U}$.

### 13.3 Canh Đều Tuyệt Đối 2 Mép Biên (Justified Flat Edges - 100% Width)
* **CẤM:** Tuyệt đối không để bàn phím có mép trái hoặc mép phải bị thò thụt zíc zắc xộc xệch.
* **Kỹ thuật CSS Flexbox tiêu chuẩn:**
  * Mỗi hàng phím `.kb-row` sử dụng `display: flex; width: 100%; gap: 6px;`.
  * Mỗi phím `.key` sử dụng `flex: var(--u, 1);` để tự động chia tỷ lệ chính xác và co giãn hoàn hảo theo độ phân giải màn hình.

Mẫu CSS chuẩn:
```css
.virtual-keyboard {
    width: 100%;
    max-width: 960px;
    margin: 0 auto;
    padding: 16px;
    background: #1e293b;
    border-radius: 16px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.3);
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.kb-row {
    display: flex;
    width: 100%;
    gap: 6px;
}

.key {
    position: relative;
    flex: var(--u, 1);
    height: 52px;
    background: #334155;
    color: #f8fafc;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.1rem;
    font-weight: 700;
    box-shadow: 0 3px 0 #0f172a;
    user-select: none;
    transition: all 0.1s ease;
}

.key.u-1-25 { --u: 1.25; }
.key.u-1-5  { --u: 1.5; }
.key.u-1-75 { --u: 1.75; }
.key.u-2    { --u: 2; }
.key.u-2-25 { --u: 2.25; }
.key.u-2-75 { --u: 2.75; }
.key.u-space{ --u: 6.25; }

/* Hai phím có gờ định vị F & J */
.key.has-bump::after {
    content: '';
    position: absolute;
    bottom: 6px;
    width: 12px;
    height: 3px;
    background: #94a3b8;
    border-radius: 2px;
}
```

---

## 14. HỆ THỐNG CHỌN LỚP ĐA KHỐI LINH HOẠT & NẠP DỮ LIỆU HỌC SINH TOÀN REPO

### 14.1 Bối Cảnh Thực Tế & Nhu Cầu Đảo Bài / Dạy Chéo Khối
* Trong thực tiễn giảng dạy bộ môn Tin học tại trường tiểu học, giáo viên thường xuyên phải đối mặt với các tình huống biến động:
  * Đảo bài học nâng cao của Khối 4 lên cho Khối 5 học trước.
  * Đảo bài nền tảng của Khối 3 cho Khối 4 học bù/ôn tập.
  * Tổ chức các tiết thi đấu, ngoại khóa hoặc chuyên đề liên khối.
  * Dạy thay, dạy bù giữa các lớp thuộc các khối khác nhau.
* Nếu giao diện bài giảng bị khóa cứng chỉ cho chọn lớp của khối đó (ví dụ bài Khối 5 chỉ chọn được 5/1 -> 5/6), giáo viên sẽ bị bế tắc khi đem bài dạy cho lớp Khối khác.

### 14.2 Quy Chuẩn Bộ Chọn Lớp Đa Khối (Universal Multi-Grade Class Picker)
* **Toàn bộ bài giảng (Khối 1 -> Khối 5)** trong repo BẮT BUỘC cung cấp dropdown chọn lớp chứa **toàn bộ 48 lớp trong trường từ Khối 1 đến Khối 5** (tự động render qua `window.renderAllClassOptions()` / `window.enhanceClassSelects()` trong `shared/js/core.js`):
  - `Khối 1`: Lớp 1/1 – 1/10 (`1_1` – `1_10`)
  - `Khối 2`: Lớp 2/1 – 2/9 (`2_1` – `2_9`)
  - `Khối 3`: Lớp 3/1 – 3/10 (`3_1` – `3_10`)
  - `Khối 4`: Lớp 4/1 – 4/9 (`4_1` – `4_9`)
  - `Khối 5`: Lớp 5/1 – 5/10 (`5_1` – `5_10`)
* **Lớp mặc định thông minh:** Khi mở trang, lớp được chọn sẵn mặc định theo khối của bài học (ví dụ: bài Khối 5 mặc định `5_1`, Khối 4 mặc định `4_1`, Khối 3 mặc định `3_2`, Khối 2 mặc định `2_2`, Khối 1 mặc định `1_6`).

### 14.3 Cơ Chế Nạp Dữ Liệu Tập Trung & Xử Lý Trùng Họ Tên
* Hệ thống nạp dữ liệu từ **1 nguồn duy nhất** `../../assets/data/students_all_2026_2027.js` (`window.SCHOOL_STUDENTS_2026_2027`), mỗi học sinh gồm `{ hoTen, ten, ngaySinh, gioiTinh }`.
* Sử dụng `window.getClassStudents()`, `window.getStudentNamesMap()`, `window.loadLessonStudents()` hoặc `window.getClassStudentDetails()` từ `shared/js/core.js`.
* Tự động xử lý phân biệt các em trùng họ tên trong cùng lớp bằng cách thêm hậu tố số thứ tự `(1)`, `(2)` trực tiếp trong dữ liệu.

### 14.4 Xuất Báo Cáo CSV & Gửi Google Drive Tương Thích Hoàn Hảo
* Khi giáo viên chọn một lớp bất kỳ (kể cả khác khối với bài giảng), tên file CSV sinh ra sẽ tự động phản ánh đúng **Khối và Lớp thực tế đang học**:
  - Ví dụ: Bài Khối 5 nhưng dạy cho Lớp 4/2 -> Tên file: `KetQua_TinHoc4_Lop_4-2_Tiet_...csv`.
  - Cột "Lớp" trong bảng đánh giá chi tiết (TT27 / SMAS) ghi nhận đúng `4-2`.

---

## 15. GIAO THỨC CẬP NHẬT QUY CHUẨN (LIVING DOCUMENT PROTOCOL)

* Cả hai tài liệu **`AGENTS.md`** và **`STANDARDS.md`** đều là **Tài liệu sống (Living Documents)**.
* Trong quá trình giảng dạy và phát triển bài giảng mới, khi Giáo viên phát hiện một quy tắc sư phạm mới, một mẹo hay hoặc muốn điều chỉnh bất kỳ thông số nào:
  1. Giáo viên chỉ cần đưa ra yêu cầu: *"Cập nhật vào quy chuẩn: [nội dung mới]..."*.
  2. AI Agent có nhiệm vụ ngay lập tức cập nhật, hiệu đính và bổ sung vào đúng các mục tương ứng trong cả `AGENTS.md` và `STANDARDS.md`.
  3. Mọi bài giảng được tạo sau thời điểm đó sẽ tự động tuân thủ theo phiên bản quy chuẩn mới nhất này.

---

## 16. QUY CHUẨN PHÒNG MÁY (`TeamHub`), CHẤM LOCAL MỌI DẠNG BÀI (`Local Grade → Auto-Sync`), CỔNG VÀO (`vao/index.html`) & RÀ SOÁT SLIDE 6–7 (`review-export.js`) — ÁP DỤNG 100% TOÀN REPO TIẾT DẠY

### 16.1 Định Nghĩa Lại `TeamHub` Là Lớp Đồng Bộ Kết Quả Tổng Quát (Transport Layer)
* **TUYỆT ĐỐI không đóng khung `TeamHub` vào riêng bài nộp file Word/PowerPoint.**
* Cơ chế chuẩn thống nhất cho **100% các dạng hoạt động** (trắc nghiệm, ghép chuột, luyện gõ phím WPM/Telex, Visual Novel/tình huống, trò chơi tương tác, và thực hành Office `.docx`/`.pptx`):
  $$\text{Trình duyệt máy HS chấm cục bộ (Local Grade)} \longrightarrow \text{Tự động gửi JSON (Auto-Sync)} \longrightarrow \text{Máy GV chiếu Live} \longrightarrow \text{GV rà soát Slide 6–7 \& Xuất CSV lên Drive}$$
* Đổi tên luồng từ `Drop → Grade → Auto-Submit` thành **`Local Grade → Auto-Sync`** (chỉ riêng bài thực hành Office mới có thêm bước kéo thả tệp `.docx`/`.pptx` vào `OoxmlCore.setupOfficeDropzone`).

### 16.2 Kiến Trúc V3: Tách Bạch 2 Role (`Giáo viên` / `Học sinh`) & 2 Mode Dạy Học (`1 TV` / `Phòng máy Hybrid`)
* **1. Tách riêng Cổng & Trang của Giáo viên và Học sinh (`gv/index.html`, `vao/index.html`, `hoc-sinh.html`):**
  * **Cổng Giáo Viên (`gv/index.html` + `shared/js/lesson-catalog.js`):** Xác nhận 1 chạm “Vào Cổng Điều Hành” (không dùng PIN, ghi nhớ trên Laptop riêng của GV), cho phép chọn Lớp (đủ 48 lớp hỗ trợ dạy chéo khối) + chọn Mode dạy (`📺 1 Laptop + 1 TV` hoặc `💻 Dạy trên Phòng máy`) và mở nhanh bất kỳ tiết nào trong 55 tiết đã phát hành (kèm nút `👁️ Bản HS` để xem thử giao diện học sinh).
  * **Trang Giáo Viên (`khoi-X/tiet-YY/index.html`):** Màn hình Setup chỉ hiển thị **2 Mode dạy của Giáo viên** (`1 Laptop + 1 TV` và `Dạy trên Phòng máy`). Tích hợp **Chốt chặn đảo ngược (`Inverted Teacher-Lock Guard`)**: mọi máy chưa mở khóa thiết bị Giáo viên (`!isTeacherUnlocked()`, kể cả máy phòng máy vừa cài lại Windows có `localStorage` trắng tinh) khi mở `index.html` đều tự bật màn chọn 1 chạm có nút xanh đẩy về `hoc-sinh.html` và nút `👩‍🏫 Tôi là Giáo viên` (kèm `☑️ Ghi nhớ Laptop/TV Giáo viên`). Đã bỏ hoàn toàn mã PIN.
  * **Cổng Học Sinh (`vao/index.html`) & Trang Học Sinh Độc Lập (`khoi-X/tiet-YY/hoc-sinh.html` + `shared/js/student-shell.js`):**
    * Học sinh vào qua `/vao/` sẽ được định tuyến thẳng tới `hoc-sinh.html` (đối với các tiết chuẩn V3 như `K2_T12`, `K4_T13`, `K5_T13`, `K5_T14`, và tương thích lùi qua `?role=team` cho các tiết còn lại).
    * `hoc-sinh.html` nạp dữ liệu chung từ `quests.js` và khung `student-shell.js`, **tuyệt đối không chứa bất kỳ giao diện/công cụ/đáp án nào của Giáo viên**.
    * Khi nhập mã tiết thủ công trên `vao/index.html`, hệ thống bắt buộc kèm chọn Lớp và đối chiếu `LessonCatalog` để không bao giờ nộp nhầm lớp hoặc mở nhầm tiết 0KB.
* **2. Luồng Giáo Viên Hybrid trong `Mode Phòng máy` (`mode = 'lab'`):**
  * Ngay khi GV bấm vào tiết ở `Mode Phòng máy`, hệ thống tự động phát cổng `/vao/` (`publishActiveRoomToPortal`) cho lớp đang dạy.
  * **Kết hợp linh hoạt theo chặng (Hybrid):** Các slide chung cả lớp (Khởi động, Ghi bài, Vòng quay / Chốt kiến thức cuối giờ) vẫn gọi Gacha `🎲` và tính điểm Tổ bình thường; riêng **slide Thực hành chính** mặc định bật công tắc **`👁️ Làm mẫu: BẬT`** (`TeamHub.isPracticeDemoActive()`, thao tác mẫu trên TV không đòi chọn HS và không cộng điểm/log ảo vào Tổ, có thể chuyển nhanh sang `🎯 Chấm trên TV` nếu cần) kèm nút **`📡 Bảng Đua Live`** hiển thị tiến độ các Tổ & Nhóm ở cự ly 8–10m.
* **3. Kiến Trúc Phi Số Máy (`Zero-PC-Number V3.1`) — Định Danh Theo `Tổ + Nhóm Tên HS` (`GRP-TX-HASH`) & Gộp Điểm Tổ Công Bằng:**
  * **TUYỆT ĐỐI KHÔNG yêu cầu chọn `Số máy` (`Máy 01..35`)** vì phòng máy thực tế không dán số, máy hay hư/cài lại Win và số lượng máy hoạt động biến động. Mọi máy con hoàn toàn stateless, cài Win xong mở `/vao/` là chạy ngay nhờ `DEFAULT_CONFIG.GAS_URL` nhúng cứng trong `shared/js/team-hub.js`.
  * Khi vào bài, học sinh chỉ chạm đúng 2 bước: **`Tổ 1..6`** (`teamName`) + **Thẻ tên các bạn ngồi chung máy** (`members`). Hệ thống băm mã trạm tất định `GRP-T{n}-{HASH10}` (`stationType: 'group'`) từ tên các thành viên đã sắp xếp A–Z và sinh tên hiển thị gọn (`Minh Khôi, Bảo Ngọc`) để Bảng Đua Live của GV nhận diện ngay nhóm nào đang làm bài.
  * **Khôi phục đám mây khi đổi máy hỏng (`Cloud Resume`):** Vì `Auto-Sync` gửi tiến độ lên Sheet sau mỗi bước/chặng, nếu máy hỏng giữa giờ phải sang máy khác, HS chọn lại đúng Tổ & Tên sẽ sinh đúng mã `GRP` cũ, tự động gọi `fetchCloudStationProgress` (`onCloudResume`) để kéo lại tiến độ đã nộp và tiếp tục cập nhật đè lên đúng dòng cũ trên Sheet (không đẻ ra dòng rác 0 điểm).
  * **Gộp Điểm Tổ Công Bằng, Bỏ Qua Dòng Nhầm & Luân Phiên Cầm Chuột:**
    * `TeamHub.applyLiveSubmissions` gộp điểm thực hành của các nhóm thuộc cùng 1 Tổ theo **trung bình cộng công bằng về đúng `Tổ 1..6`** (bảo toàn 100% điểm TV & điểm phạt ồn `manualOffset`), đồng thời ghi nhận TT27/SMAS cho **tất cả các thành viên ngồi chung trên từng máy**.
    * Trên `📡 Bảng Đua Live`, GV có nút **`🙈 Bỏ qua`** (và `Hiện lại`) để loại dòng máy hỏng ghép nhóm hoặc HS chọn nhầm tên khỏi phép tính `Xu TB` của Tổ.
    * Trên `StudentShell`, khi `members.length >= 2`, đưa **danh sách thả xuống (`<select>`) chọn người cầm chuột** (**`🖱️ Cầm chuột: [Tên bạn ▾]`** nổi bật màu vàng/cam) lên thẳng thanh trạng thái đỉnh (`~48px`) để HS tự chọn linh hoạt (không ép luân phiên cứng) và ghi nhận đúng `performer` khi nộp bài.

### 16.3 Chuẩn Payload Chung, Quy Tắc Kích Hoạt `Auto-Sync` & Máy Học Sinh Sạch Sẽ
* **Chuẩn Payload kết quả chung mọi dạng bài trả về cho `TeamHub`:**
  ```javascript
  {
    activityType: 'mouse' | 'typing' | 'quiz' | 'story' | 'office_file',
    progress: { done, total },
    score,
    summaryMetric, // Chuỗi ngắn tự thích ứng: "46 WPM • 95%", "8/10 câu", "3/4 bước ✅"
    passed,
    items: [{ id, label, shortLabel, performer, done, passed, score, note }]
  }
  ```
  `summaryMetric` được **Bảng Chiếu Live trên máy GV** hiển thị to rõ (cự ly 8–10m) cho cả lớp theo dõi tiến độ và thi đua, sau đó đổ thẳng sang `ReviewExport` (Slide 6–7) xuất CSV lên Drive.
* **Quy tắc kích hoạt `Auto-Sync` (chống nghẽn Google Apps Script khi 20–35 máy nộp cùng lúc):**
  * **Không bắn request theo từng cú click/phím lẻ;** luôn lưu `localStorage` liên tục và tự động gửi (bắt buộc có hàng đợi `pendingResubmit` + debounce + retry khi `isSubmitting === true`) **tại mỗi mốc chốt**: hoàn thành 1 màn gõ phím, xong 1 chặng/bộ câu hỏi trắc nghiệm/chuột/truyện, hoặc ngay sau khi bộ chấm XML trả kết quả (**gửi cả Đạt lẫn Chưa đạt** để máy GV nắm tiến độ và có đủ dữ liệu phân loại `T / H / C`).
* **Sạch sẽ tuyệt đối trên máy học sinh (`role === 'team'`):**
  * Bỏ nút nộp thủ công ở sidebar và **KHÔNG hiển thị nút/link tải file `.csv` dự phòng trước mặt học sinh** (khi rớt mạng chỉ lưu tạm `localStorage`, hiện chấm cam nhỏ và tự gửi lại ngầm; nút xuất cứu hộ nếu cần chỉ giấu qua phím tắt/menu ẩn cho GV).
  * `gameReward` / mở khóa nút **"🎮 Mở Kho Game Thưởng"** trong `TeamHub.initRuntime(cfg)` là **tùy chọn mở rộng (optional)**, mặc định không bắt buộc.
* **Lưu trữ theo Mã Nhóm Tất Định (`GRP-TX-HASH`) & Chống ghi đè dòng Sheet:**
  * Không lưu cố định `Số máy` vật lý vào máy con. Trên `backend-gas/TeamHub.gs`, `buildGroupKey` gộp dòng theo `'GRP|' + clientId` (khi `stationType === 'group'` hoặc `clientId` bắt đầu bằng `GRP-`), đồng thời hỗ trợ `?action=get_station` (với fallback tương thích ngược sang `?action=list`) để khôi phục tiến độ khi nhóm chuyển máy hỏng giữa giờ.
  * Dữ liệu nháp `localStorage` gắn theo `(lessonKey, classId, groupId, todayIso)`: nhiều nhóm hoặc nhiều ca dùng chung cùng 1 máy trong ngày không bị lẫn bài; sang ngày mới tự làm sạch.

### 16.4 Gom Logic Nạp Live & Bảo Toàn Điểm Chỉnh Tay
* Dùng chung `TeamHub.applyLiveSubmissions(state, items, opts)` để nạp bài Live vào Bảng vàng & Nhật ký (hỗ trợ cả mô hình 4–6 Tổ lẫn 20–35 Máy).
* Mọi thao tác phạt ồn (`-10%`) hoặc sửa điểm trực tiếp (Sidebar / Slide 7) phải gọi `TeamHub.recordManualOffset(state, teamName, delta)` để áp dụng công thức `startingScore + liveScore + manualOffset`, tuyệt đối không bị ghi đè mất điểm phạt/thưởng khi nạp Live lại.

### 16.5 Slide 6–7 Rà Soát TT27 / SMAS & Xuất CSV Dùng Chung (`shared/js/review-export.js`)
* Chỉ máy Giáo viên thực hiện khâu tổng kết: **100% các tiết dạy toàn repo** nhúng `../../shared/js/review-export.js` và khởi tạo `ReviewExport.createController(...)` để quản lý thống nhất:
  1. **Slide 6:** Bảng vàng vinh danh xếp dọc chuẩn đồng hạng (`calculateRankings`).
  2. **Slide 7 (`#slide-7`):** Lưới sửa điểm Tổ/Máy, thanh tìm kiếm + bộ lọc (`Tất cả` / `Đã thực hành` / `Chưa thực hành`), pills sửa mức `T / H / C / Chưa`, ô sửa trực tiếp nhận xét `SMAS`, nút `🔄 Tính lại theo Nhật ký`.
  3. **Xuất CSV Multi-Section:** Đóng gói bảng xếp hạng + nhật ký + đánh giá HS toàn lớp (+ section `demonConfig` cho Khối 5) gọi `window.uploadCsvToDrive` và `LessonExport.buildFileName`.

### 16.6 Dropzone `OoxmlCore`, Khóa Chống Spam Tải Tệp, Hướng Dẫn Office Tách Đôi & DOM Hooks Chuẩn
* **Dropzone thống nhất (riêng bài thực hành Office):** Dùng `window.OoxmlCore.setupOfficeDropzone(...)` cho mọi bài thực hành `.docx`/`.pptx`.
* **Khóa nút tải tệp chống tải trùng `(1)..(4)`:** Mọi nút tải tệp thực hành / ảnh mẫu cho HS phải disable ngắn (~3–5 giây) sau khi bấm, sau đó đổi sang trạng thái `"✅ Đã tải vào Downloads"` kèm link phụ nhỏ `"Tải lại nếu lỡ xóa"`. Với bài sửa nối tiếp nhiều bước trên cùng 1 tệp Word/PPT, từ Bước 2 trở đi thu gọn/ẩn nút tải file gốc để tránh tải đè mất bài.
* **Hướng dẫn thao tác tệp Office tách đôi đúng thời điểm (CẤM gộp cả 3 bước thành khối dày chữ sát nút tải):**
  * **Ngay dưới nút `1. Tải bài về máy`:** Chỉ ghi đúng **1 dòng ngắn**: `Mở tệp vừa tải → bấm nút vàng [Enable Editing] (nếu có).`
  * **Ngay trong khung kiểm tra/nộp tệp `.docx`/`.pptx` ở dưới cùng:** Mới hiển thị hướng dẫn: `Bấm [Ctrl + S] trong Word/PowerPoint → Chọn hoặc kéo tệp ở mục [Downloads] vào đây.`
* **DOM Hooks chuẩn cần giữ nguyên ở mọi tiết mới:**
  * Setup: `#setup-screen` (`.setup-card` / `.setup-box`), `#classSel`, `#teamCountSel`, `#startScoreInput`, `.btn-start-lesson`.
  * Nav & Sidebar: `.top-nav`, `.top-lesson-meta`, `.nav-tabs`, `.nav-tab[data-slide="6"]`, `.nav-tab[data-slide="7"]`, `#sidebarPanel` hoặc `#sidebar`.
  * Slide 6–7: `#winnerBanner`, `#leaderboardList`, `#btn-slide6-export`, `#btn-slide6-review`, `#reviewTeamsGrid`, `#reviewStudentStats`, `#reviewSearchInput`, `.review-filter-btn[data-rfilter]`, `#reviewStudentsTbody`.

### 16.7 Chuẩn UI Tự Học Cho Học Sinh (`vao/index.html` & `hoc-sinh.html` / `Student Shell` — Áp Dụng 100% Tiết Dạy Toàn Repo)
* **Phong cách chung (`Linear Guided + Tactile Flat` cho HS Tiểu học):**
  * **Mục tiêu cốt lõi:** Học sinh lớp 3–4–5 tự nhìn vào là biết thao tác, tự đọc hiểu bài và tự làm mà không cần hỏi thầy.
  * **Nút bấm vật lý (`Tactile Affordance`):** Mọi nút hành động chính/phụ của học sinh đều nhìn rõ là bấm được — **chiều cao tối thiểu `48px`**, bo góc `14–16px`, viền rõ, bóng đổ đáy `4–5px` lún xuống khi `:active`; khoảng cách giữa 2 nút **`>= 16px`** để tránh bấm trượt chuột.
  * **Cỡ chữ & Đọc lướt:** Chữ hướng dẫn/checklist tối thiểu **`16px–17px`** (Khối 1–2 **`>= 18px`**), `line-height >= 1.5`, độ tương phản cao. **CẤM** viết chuỗi nhiều dấu mũi tên dài dính chùm trong 1 dòng; tách dòng ngắn, in đậm động từ hành động và đóng khung nổi bật phím tắt (`Ctrl + X`, `Ctrl + V`, `Ctrl + S`) hoặc từ khóa cần tìm.
* **Chống xếp chồng tầng banner & Tối ưu chia đôi màn hình (`Student Shell`):**
  * **Khung chính mở rộng linh hoạt (`92–95%` chiều rộng, `max-width` hợp lý, không khóa cứng `100vh`):** Thoáng mắt khi mở toàn màn hình và tự co gọn mượt mà không bị bóp nghẹt khi chia đôi màn hình (`Win + ⬅️ / ➡️`).
  * **Không xếp chồng nhiều thanh/banner màu mè trên đầu bài:** Đưa **danh sách thả xuống (`<select>`) chọn người cầm chuột** (**`🖱️ Cầm chuột: [Tên bạn ▾]`** nổi bật + nút `Sửa nhóm`) lên thẳng thanh trạng thái đỉnh (`~48px`) để HS tự chọn (không ép luân phiên cứng, không tạo hộp vàng riêng bên dưới); gọn hóa thanh chọn mốc (`Mốc 1..4`) thành **Stepper dạng viên thuốc mảnh**.
  * **Giản lược thao tác — bỏ bấm tick thủ công:** Các thẻ bước đánh số tròn (`1`, `2`, `3`) là **thẻ chỉ đọc (tĩnh, không bấm được)**; khi HS thả tệp kiểm tra, **máy chấm tự bật ✅ xanh hoặc ❌ đỏ (kèm 1 dòng báo thiếu ngắn)** trực tiếp lên từng bước tương ứng.
* **Quy chuẩn tối giản cho Cổng vào (`vao/index.html`):**
  * Đưa **Tên bài học và thẻ Lớp** lên trọng tâm lớn nhất (`24–28px`); bỏ tiêu đề phụ dư thừa (*"Cổng Vào Tiết Học"*), bỏ câu giải thích dài dòng, bỏ đồng hồ giây và bỏ các nhãn giải thích phủ định (*"Không cần số máy"*).
  * Khi đã phát hiện tiết học đang mở: **Ẩn hoàn toàn nút `Kiểm tra lại`** (chỉ hiện nút này ở trạng thái chưa thấy tiết học).
  * Đưa phần **`Nhập mã tiết thủ công`** ra ngoài thẻ chính dưới dạng liên kết nhỏ mờ ở chân trang (dành cho GV xử lý khi mạng lỗi).
  * Nút vào học chính dùng chuẩn Tactile cao **`>= 60px`**, nhãn trực diện **`BẮT ĐẦU HỌC ➔`**.
* **Quy hoạch riêng theo từng Khối khi ở chế độ PC tự làm:**
  * **Khối 1 & 2:** Sân chơi Full-focus trực quan 100% (1 bài tập chuột/phím ở giữa + thanh tiến độ `3/10` ở trên); chữ `>= 18px`, nút Tactile lớn; bỏ Tổ, Gacha, đồng hồ đếm giây, modal chuyển lượt; tự hiểu bằng hình/icon + 2–5 chữ (không phụ thuộc `speechSynthesis`).
  * **Khối 3:** Chế độ đọc truyện/tình huống Full-focus độc lập (khung minh họa + thoại ngắn `>= 16px` + 3 nút chọn lớn chuẩn Tactile); bỏ bảng Tâm trạng 4 tổ, bỏ chọn HS từng lượt, bỏ thanh giải cứu & xếp hạng ở sidebar.
  * **Khối 4:** Bố cục linh hoạt `92–95%` chiều rộng chia đôi mượt với PowerPoint (không khóa `100vh`): hình mẫu Slide thu gọn + 2–3 bước đánh số tròn tĩnh (`1, 2, 3`, cỡ `16–17px`, máy chấm tự bật ✅/❌ trực tiếp) + hướng dẫn tệp tách đôi + 1 khung thả `.pptx` chấm cục bộ & Auto-Sync. Mục AI bắt lỗi: bỏ `<textarea readonly>`, bấm thẻ lệnh là chạy và hiện luôn 4 slide để bấm tìm lỗi.
  * **Khối 5:** Bố cục linh hoạt `92–95%` chiều rộng chia đôi mượt với Word: thanh mốc dạng viên thuốc mảnh + các bước đánh số tròn tĩnh (`1, 2, 3`, cỡ `16–17px`, tách dòng ngắn, nổi bật phím tắt; máy chấm tự bật ✅/❌ trực tiếp lên từng bước) + hướng dẫn tệp tách đôi (`Enable Editing` dưới nút tải; `Ctrl + S → Downloads` trong khung thả `.docx`) + khóa nút tải + tự chấm cục bộ & Auto-Sync ngay.
