# BỘ QUY CHUẨN & CHỈ THỊ BẮT BUỘC DÀNH CHO AI AGENT (AGENTS.md)
> **Dự án:** Slide bài giảng tương tác Tin học Tiểu học (Khối 1 - Khối 5) & Mini-games  
> **Áp dụng cho:** Tất cả các AI Agent (Antigravity, Claude Code, Cursor, Copilot...) khi thao tác, sửa đổi hoặc sinh mới bất kỳ bài giảng nào trong kho mã nguồn này.
> **Tính chất:** Tài liệu sống (Living Document) — Sẵn sàng tiếp nhận cập nhật, bổ sung quy tắc mới từ Giáo viên bất cứ lúc nào.

---

## 🎯 1. NGUYÊN TẮC TỐI THƯỢNG (THE PRIME DIRECTIVES)

Mọi mã nguồn do AI sinh ra hoặc chỉnh sửa BẮT BUỘC phải tuân thủ tuyệt đối các nguyên tắc sau:

### 1. Triển Khai GitHub Pages & Kiến Trúc Tự Chủ Tài Nguyên (Zero-External CDN & Self-Contained)
* **Môi trường vận hành chính thức:** Hệ thống slide bài giảng được triển khai và truy cập trực tuyến 100% qua **GitHub Pages (`https://<username>.github.io/<repo>/...`)**.
* **TUYỆT ĐỐI CẤM CDN NGOÀI:** Không được nhúng bất kỳ thư viện bên ngoài nào qua CDN (ví dụ: `cdnjs`, `jsdelivr`, `unpkg`, `xlsx.full.min.js`, `canvas-confetti`, FontAwesome...).
* **LÝ DO:** Mạng Internet tại các trường tiểu học thường xuyên thiết lập tường lửa chặn các dịch vụ CDN quốc tế, hoặc kết nối chập chờn. Việc đóng gói toàn bộ tài nguyên trong repo giúp trang web nạp siêu tốc, độc lập hoàn toàn và ổn định 100% khi trình chiếu trên lớp.
* **BẮT BUỘC DÙNG ĐƯỜNG DẪN TƯƠNG ĐỐI (100% RELATIVE PATHS):** 
  * Tuyệt đối không dùng đường dẫn tuyệt đối bắt đầu bằng dấu gạch chéo `/` (ví dụ `/assets/...` hay `/shared/...`) vì GitHub Pages chạy dưới dạng subpath (`...github.io/<repo-name>/...`), đường dẫn tuyệt đối sẽ trỏ ra ngoài repo và gây lỗi 404! Luôn dùng `../../assets/...` hoặc `../shared/...`.
* **GIẢI PHÁP NỘI BỘ:**
  * Xuất CSV: Dùng thuần JavaScript có sẵn trong `shared/js/core.js`.
  * Hiệu ứng pháo hoa Confetti: Dùng Canvas HTML5 nội bộ (tham khảo mẫu Khối 2 Tiết 09).
  * Âm thanh (SFX): Dùng 100% Web Audio API synthesizer sinh sóng âm, không dùng file `.mp3` ngoài.
  * Font chữ (Baloo 2, Nunito, Quicksand, Be Vietnam Pro): Lưu trữ 100% offline file `.woff2` tại `assets/fonts/` và nạp qua `shared/css/core.css`. Tuyệt đối không dùng CDN font ngoài và không để thiếu font làm rơi về font mặc định Segoe UI.
  * Sinh & Chấm tệp Office (`.docx`, `.pptx` offline): BẮT BUỘC kế thừa bộ lõi dùng chung **`shared/js/ooxml-core.js`** (`window.OoxmlCore` — gồm `SimpleZipBuilder`, `SimpleZipReader`, `classifyColorGroup`, và thống nhất dùng **`OoxmlCore.setupOfficeDropzone`** cho mọi vùng kéo thả) nạp **trước** `shared/js/docx-grader.js` hoặc `shared/js/pptx-grader.js`. Tuyệt đối không copy-paste lại mã nguồn ZIP/Color/Dropzone giữa các module. Không lưu tệp `.docx`/`.pptx` nhị phân vào repo — tệp thực hành mẫu phải được sinh động bằng JS qua `SimpleZipBuilder`.
  * Thu bài phòng máy (`shared/js/team-hub.js`) & Bảng vàng / Rà soát Slide 6–7 / CSV (`shared/js/review-export.js`): Dùng chung cho **100% mọi tiết dạy Khối 1–5**, không viết lặp lại logic Live hay Rà soát TT27/SMAS trong file HTML từng tiết.
  * **Kho ảnh minh họa dùng chung (`assets/images/minh-hoa/`):** Toàn bộ hình ảnh minh họa của các tiết học đặt tập trung tại `assets/images/minh-hoa/` và tham chiếu bằng đường dẫn tương đối (`../../assets/images/minh-hoa/<ten-anh>.png`), không để rải rác trong từng thư mục `tiet-X/`.

### 2. An toàn & Chống mất dữ liệu (`prevent-reload`) & Ngoại lệ Hard Reload cho Giáo viên
* Mọi file HTML của tiết học bắt buộc phải nhúng file bảo vệ trong thẻ `<head>`:
  ```html
  <script src="../../shared/js/prevent-reload.js"></script>
  <script src="../../shared/js/core.js"></script>
  ```
* Hệ thống tự động chặn học sinh bấm nhầm: `F5`, `Ctrl+R`, `Alt+Mũi tên`, `Backspace` ngoài ô nhập, và chuột phải.
* **NGOẠI LỆ CHO GIÁO VIÊN TRÊN GITHUB PAGES:**
  * **Hard Reload (`Ctrl + Shift + R` hoặc `Ctrl + Shift + F5`):** Khi giáo viên vừa cập nhật mã nguồn trên GitHub Pages và cần ép trình duyệt làm mới cache để nạp bản mới nhất, hệ thống **cho phép tải lại ngay khi giữ phím `Shift`**.
  * **Menu ngữ cảnh gốc:** Giữ `Shift + Chuột phải`.
  * Khi giáo viên chủ động muốn làm lại/tải lại trang bằng code: Phải gọi hàm `window.allowPageReload()` trước khi gọi `location.reload()`.

### 3. Quy chuẩn Trang Ghi bài vào vở — Thực Hành Tối Đa, Lý Thuyết & Chép Bài Tối Thiểu (Chép 1 Lần Duy Nhất)
* **Ý nghĩa sư phạm cốt lõi môn Tin học (CTGDPT 2018):**
  * Thời lượng tiết học Tin học tiểu học chỉ có **35 phút**. Bản chất môn Tin học là môn học rèn luyện **năng lực và kỹ năng thực hành** (thao tác chuột, bàn phím, tương tác phần mềm, tư duy giải quyết vấn đề). Toàn bộ lý thuyết, hình ảnh minh họa và các bước thực hiện 1-2-3-4 đều đã in rất đẹp và đầy đủ trong Sách giáo khoa (SGK).
  * Học sinh tiểu học viết chữ rất chậm. Nếu bắt học sinh chép bài dài hoặc chia nhỏ bắt chép bài nhiều lần trong tiết học, các em sẽ mất 10–15 phút chỉ để tìm bút, mở vở, loay hoay chép bài → xé nát mạch tư duy công nghệ và cướp mất hơn một nửa thời gian quý báu được chạm tay vào máy tính.
* **Quy chuẩn Vàng: GHI BÀI ĐÚNG 1 LẦN DUY NHẤT:**
  * **1. Cấu trúc nội dung ghi bài chuẩn mực (Thống nhất 100% toàn bộ Khối 1 – Khối 5):**
    * **Thứ, ngày ... tháng ... năm ...** (Tiếng Việt tự động qua `updateVietnameseDate()`)
    * **Tên môn học — CHỈ GHI ĐÚNG 2 CHỮ: `Tin học`** (Viết đúng chữ hoa/thường `Tin học`, **TUYỆT ĐỐI KHÔNG** viết in hoa toàn bộ `TIN HỌC`, **KHÔNG** thêm chữ `Môn:`, **KHÔNG** thêm số Khối hay Lớp như `Tin học 3`, `Tin học · Khối 4`, `Lớp 4` vì hệ thống dùng chung cho dạy chéo khối/đảo bài).
    * **Tên bài học (Tiết mấy)**: Ví dụ: `BÀI 6: ĐỊNH DẠNG KÍ TỰ VÀ BỐ TRÍ HÌNH ẢNH TRONG VĂN BẢN (TIẾT 1)`.
    * **Nội dung lý thuyết cốt lõi (Nếu là Tiết 1 / Tiết mở đầu):** Cho học sinh chép **ĐÚNG 1 LẦN DUY NHẤT** ngay trang ghi bài đầu giờ, nội dung cô đọng tối đa chỉ **1 đoạn vài chữ ngắn gọn** (ví dụ: *Định dạng kí tự trong nhóm Font (thẻ Home); bố trí hình ảnh bằng nút Layout Options (Square).*). **TUYỆT ĐỐI KHÔNG ghi thêm tiêu đề "Nội dung ghi bài"** rườm rà. Dùng dấu mũi tên Unicode (`→`), cấm dùng mã LaTeX (`$\to$`). Chép xong trong 1–2 phút đầu giờ → học sinh **cất vở vào ngăn bàn** để toàn bộ thời gian còn lại tập trung 100% vào khám phá và thực hành trên máy tính!
    * **Nếu là Tiết 2 trở đi (Tiết thực hành / luyện tập):** Học sinh chỉ ghi Thứ ngày + `Tin học` + Tên bài (Tiết 2) → **TUYỆT ĐỐI KHÔNG BẮT CHÉP THÊM LÝ THUYẾT NÀO NỮA**, dành trọn vẹn 30–35 phút cho học sinh luyện tập thực hành trên máy tính!
    * **Đồng bộ Layout chuẩn duy nhất:** Mọi tiết ở Khối 1–5 đều dùng chung cấu trúc `<div class="notebook clean" id="notebook-slide-2">` (`.nb-date`, `.nb-subject`, `.nb-title`, và `.nb-content` chỉ khi là Tiết 1) kết hợp nút `⛶` góc trên phải và nút `✖` ở chế độ toàn màn hình từ `shared/css/core.css`.
  * **2. BÃI BỎ Cơ Chế "Ghi Bài Chặng" (Progressive Chunking Writing):**
    * **TUYỆT ĐỐI CẤM** việc học xong một hoạt động lại bắt dừng máy, lôi vở ra chép 1-2 dòng rồi lại cất vở nhiều lần trong một tiết học. Việc đổi qua đổi lại liên tục giữa chuột/bàn phím và bút viết làm gián đoạn nghiêm trọng sự hứng thú và làm giảm hiệu suất thực hành của học sinh.
    * Xuyên suốt bài giảng, các thẻ `.memo-card` / `.note-box` chỉ đóng vai trò là **mỏ neo trực quan (Visual Anchor)** trên màn chiếu để học sinh đối chiếu hoặc đọc lướt, **tuyệt đối không bắt học sinh dừng tay để mở vở chép lại**.
  * **3. Tiêu chuẩn Kỹ thuật Trang Ghi Bài:**
    * **Chữ phải đủ to cho học sinh cuối lớp (8–10m):** Tựa bài $\ge 44\text{px} - 60\text{px}$, Thứ ngày $\ge 28\text{px} - 34\text{px}$, Nội dung ghi $\ge 30\text{px} - 38\text{px}$, in đậm từ khóa quan trọng.
    * **Thiết kế tối giản, sạch sẽ:** Nền trắng tinh khiết (`#ffffff`), TUYỆT ĐỐI CẤM trang trí cầu kỳ, không kẻ hoa văn/ô ly rườm rà gây rối mắt khi máy chiếu mờ, không bóng đổ phức tạp. Chữ phân cấp màu sắc rõ ràng (Thứ ngày xám/xanh dịu, Môn học xanh dương, Tên bài đỏ/đậm).
    * **TUYỆT ĐỐI CẤM Đồng hồ đếm ngược (Timer) khi chép bài:** Không tạo áp lực thời gian khiến học sinh hoảng loạn chép ẩu. Để học sinh chép với nhịp độ tự nhiên dưới sự quan sát của giáo viên.
    * **BẮT BUỘC có nút Chế độ Toàn Màn Hình (Fullscreen Toggle) — Chuẩn Pop-up Toàn Màn Hình (Full-screen Overlay Modal) 1 Nút Zoom / 1 Nút Tắt Duy Nhất:**
      * **Bản chất kỹ thuật:** Tuyệt đối **không phụ thuộc vào API browser fullscreen (F11)** vốn hay bị trình duyệt chặn, hỏi quyền cấp phép hoặc lỗi zoom trên màn chiếu TV. Màn hình chép bài toàn màn hình phải được thiết kế dưới dạng một **Pop-up Modal Toàn Màn Hình (Full-screen Overlay Modal)** ghim cố định trùm kín 100% diện tích màn hình TV (`position: fixed; inset: 0; width: 100vw; height: 100vh; z-index: 9999999; background: #ffffff; display: flex; flex-direction: column; align-items: center; justify-content: flex-start; padding: 100px 40px 60px; overflow-y: auto; box-sizing: border-box;`). Bắt buộc cho phép cuộn trang (`overflow-y: auto`) và phần đệm trên (`padding-top: 90px - 100px`) phải lớn hơn vị trí của nút tắt (`top: 20px - 24px`) để nội dung không bao giờ bị nút đóng che khuất khi chữ nhiều hoặc màn hình có chiều cao hạn chế.
      * **Khi bình thường:** Chỉ hiển thị **DUY NHẤT 1 NÚT ZOOM** `⛶` (`title="Chế độ toàn màn hình chép bài"`). **TUYỆT ĐỐI KHÔNG DÙNG CHỮ TRÊN NÚT** để tối giản không gian màn chiếu. Nút tắt `✖` phải ẩn hoàn toàn (`display: none !important;`).
      * **Khi bật Pop-up phóng to:** Pop-up ghi bài chiếm trọn 100% màn hình TV (`100vw x 100vh`), che phủ hoàn toàn sidebar và các thanh điều khiển gây phân tâm. Chữ tự động phóng to tối đa theo chuẩn nhìn xa. Chỉ hiển thị **DUY NHẤT 1 NÚT TẮT** `✖` (`title="Thu nhỏ (Esc)"`) ghim cố định ở góc trên bên phải màn hình (`position: fixed; top: 20px; right: 28px; z-index: 10000000;`). **TUYỆT ĐỐI KHÔNG DÙNG CHỮ TRÊN NÚT TẮT / THU NHỎ**. Nút Zoom ban đầu tự động ẩn đi (`display: none !important;`), TUYỆT ĐỐI CẤM đổi tên nút zoom thành nút tắt thứ hai gây thừa thãi lặp lại.
      * Hỗ trợ phím `Esc` để đóng Pop-up quay về bình thường bất cứ lúc nào.

### 4. Vòng đời Gọi tên (Turn Lifecycle: Picked ≠ Done) & Cơ chế Gacha
Trạng thái học sinh tuân theo chu trình 3 bước:
$$\text{Chờ (Waiting)} \xrightarrow{\text{Bốc thăm Gacha / Chọn}} \text{Lên máy (Staged)} \xrightarrow{\text{Thực hiện xong}} \text{Đã hoàn thành (Done)}$$
* **Nguyên tắc "Chọn là chọn, làm xong mới tính" (Picked ≠ Done):**
  * Gacha bản chất là thao tác chọn (select) ngẫu nhiên một em và **bật Pop-up siêu to (Giant Modal)** lên màn chiếu để cả lớp cùng thấy và hào hứng.
  * **KHÔNG tạo thêm nút "Đổi em khác" rườm rà:** Nếu học sinh được gọi vắng mặt, chưa sẵn sàng, hoặc chưa thuộc tổ đang đến lượt: Giáo viên chỉ cần **bấm lại nút Gacha** để hệ thống quay tiếp ra tên em khác.
  * Việc bấm Gacha nhiều lần không làm mất lượt của học sinh. Học sinh chỉ chính thức chuyển sang danh sách **Đã hoàn thành (Done)** và ghi nhận vào lịch sử / CSV khi đã **nhập đáp án, tấn công, hoàn thành bài, hoặc giáo viên bấm Xác nhận**.
* **BẮT BUỘC Nút Gacha Chỉ Dùng Duy Nhất Emoji Xúc Xắc `🎲` (Không Có Chữ):**
  * Toàn bộ nút bấm bốc thăm/gacha học sinh trên toàn repo **CHỈ HIỂN THỊ DUY NHẤT EMOJI XÚC XẮC `🎲`**, tuyệt đối **KHÔNG CÓ CHỮ ĐI KÈM** (không để "Gọi ngẫu nhiên", "Bốc thăm", "Gacha", "Quay tên", v.v.).
  * Thuộc tính giải thích phải dùng tooltip: `title="Bốc thăm ngẫu nhiên / Gọi tên"`.
  * **Lý do:** Tối giản thị giác, tiết kiệm diện tích tối đa trên màn chiếu TV, tránh tràn dòng làm vỡ bố cục trên các màn hình có độ phân giải hạn chế.
* **BẮT BUỘC Có Ô Chọn Học Sinh + Gacha Ở MỌI Phân Đoạn Có Phát Biểu:**
  * Bất cứ chỗ nào trong tiết học cần học sinh giơ tay phát biểu (Khởi động, Khám phá kiến thức, Vấn đáp gợi mở, Chốt bài hay Game): **LUÔN PHẢI CÓ Ô CHỌN TÊN HỌC SINH + NÚT GACHA** để giáo viên chủ động chọn đúng em hoặc quay ngẫu nhiên.
* **Phân Tách Rạch Ròi: Log Telemetry Cá Nhân vs Điểm Số Thi Đua Của Tổ:**
  * **1. Khi phát biểu tự do (Khởi động, Khám phá, Vấn đáp giữa giờ, Chốt bài):** Thao tác chọn học sinh **CHỈ DÙNG ĐỂ GHI NHẬN (LOG) DỮ LIỆU CÁ NHÂN** (ghi nhận em đó đã tham gia, đúng/sai, xếp loại TT27 để xuất CSV cuối tiết). **TUYỆT ĐỐI KHÔNG tự động cộng/trừ điểm vào Tổ** để tránh làm loãng hoặc mất cân bằng bảng điểm thi đua.
  * **2. Chỉ khi bước vào VÒNG ĐẤU GAME / THỬ THÁCH CHÍNH THỨC:** Điểm số câu trả lời mới được kích hoạt cộng/trừ vào điểm số của Tổ thi đua!
* **Ứng dụng linh hoạt theo chế độ & Quy chuẩn "Gacha tới khi trúng thì thôi":**
  * **Thực tế lớp học & Lý do tuyệt đối KHÔNG gán tổ cố định:** Mỗi lần giáo viên gặp lại bất kỳ lớp nào thì lớp đó lại đổi chỗ ngồi một lần (do GVCN xếp lại chỗ hoặc học sinh tự đổi vị trí trong phòng máy). Do đó, hệ thống **QUYẾT ĐỊNH KHÔNG GÁN TỔ NGAY TỪ ĐẦU** cho học sinh trong tệp dữ liệu `students_all_2026_2027.js` hay danh sách lớp.
  * **Chế độ Toàn lớp / Cá nhân:** Bấm Gacha để quay ngẫu nhiên cả lớp, ưu tiên em chưa tham gia.
  * **Chế độ Thi đua Theo Tổ ("Gacha tới khi nào trúng thì thôi"):** 
    * Việc lượt thi của Tổ này nhưng quay Gacha lại trúng học sinh đang ngồi ở Tổ khác là **HOÀN TOÀN BÌNH THƯỜNG VÀ ĐÚNG CHỦ ĐÍCH THIẾT KẾ**, tuyệt đối **KHÔNG PHẢI LÀ LỖI (NOT A BUG)**. AI Agent TUYỆT ĐỐI KHÔNG tự ý ép buộc gán cứng học sinh vào tổ hay khóa bộ lọc Gacha theo tổ giả định trong code.
    * Khi đến lượt một Tổ, Giáo viên chỉ cần **bấm nút Gacha liên tục cho đến khi quay trúng tên một em thuộc Tổ đang tới lượt thì dừng lại và chốt em đó lên bảng** (*"Gacha tới khi nào trúng thì thôi"*).
    * Nhờ nguyên tắc *Picked ≠ Done*, việc bấm Gacha lướt qua nhiều bạn hoàn toàn không làm mất lượt của các bạn đó.
    * Ngoài ra, nếu có em trong tổ xung phong giơ tay, Giáo viên có thể chọn trực tiếp tên em đó từ danh sách dropdown.
* **Cơ Chế Bấm Vào Tổ Nào Chuyển Lượt Qua Tổ Đó (Click-to-Switch Turn — Linh Hoạt Khi Tổ Chưa Sẵn Sàng):**
  * **Thực tiễn lớp học:** Trong giờ học, thường xuyên xảy ra tình huống tổ đang đến lượt chưa sẵn sàng (học sinh đang lúng túng, chưa thảo luận xong, vắng mặt hoặc gặp trục trặc kỹ thuật), trong khi một tổ khác đang rất hào hứng xung phong.
  * **QUY TẮC BẮT BUỘC:** Mọi màn hình thi đấu / bảng điểm Sidebar / trận địa theo tổ **PHẢI CHO PHÉP Giáo viên bấm (click) trực tiếp vào bất kỳ thẻ Tổ nào để chuyển lượt ngay tức khắc sang Tổ đó** (`setTurn(idx)` / `switchActiveTeam(idx)` / `switchTeamTurn(teamId)`).
  * **UX / Kỹ thuật bắt buộc:**
    * Thẻ tổ phải có con trỏ bàn tay (`cursor: pointer`), hiệu ứng hover nhún nhẹ.
    * Khi bấm vào, thẻ tổ lập tức nhận trạng thái active (class `.active` / `.turn`, đổi viền sáng, hiện icon 🎯 hoặc badge "👉 ĐANG TỚI LƯỢT").
    * Bật thông báo Toast nhẹ trên màn chiếu: *Ví dụ: `🎯 Đã chuyển lượt sang Tổ X!`*
    * Tự động lưu lượt mới vào `localStorage` (thông qua `sessionManager.save`).
    * **Chuyển nhanh sang Lượt Demo (teamId: 0) và Phe Quỷ (teamId: 99):** Do Thầy/Cô Demo và Phe Quỷ không nằm trong danh sách các tổ học sinh bình thường, hệ thống **bắt buộc hỗ trợ bấm trực tiếp vào tiêu đề 😈 PHE QUỶ trên Sidebar để nhảy sang lượt Quỷ (`switchTeamTurn(99)`)** và **bấm vào badge `Đội thi: ...` trên đầu thẻ Ticket để quay nhanh về lượt Demo (`switchTeamTurn(0)`)**.
    * **Chống bấm nhầm (stopPropagation):** Các nút bấm chức năng bên trong thẻ tổ (như nút Phạt ồn `🤫 -10%`, ô sửa điểm inline `<input>` / `.team-card-score`, dropdown chọn học sinh `<select>`, nút xúc xắc `🎲`) BẮT BUỘC phải có `event.stopPropagation()` để khi giáo viên bấm sửa điểm hoặc phạt không bị vô tình chuyển lượt.
* **BẮT BUỘC Chọn Học Sinh Trước Khi: Hiện Đáp Án / Ghi Nhận Đúng Sai / Bắt Đầu Quest:**
  * **Mục đích sư phạm:** Tránh việc giáo viên hoặc học sinh vô tình bấm xem trước đáp án, ghi nhận điểm ảo khi chưa có bạn nào phát biểu, hoặc bấm đồng hồ chạy khi chưa có học sinh lên máy.
  * **Quy tắc chặn tuyệt đối:**
    * **Hiện đáp án (Reveal):** Khi nhấp vào các thẻ ẩn mở đáp án (`.rev`, summary cards có đáp án), hệ thống phải kiểm tra ô chọn học sinh của câu hỏi đó. Nếu chưa chọn học sinh: **Chặn không cho mở đáp án**, bật Toast cảnh báo `⚠️ Vui lòng chọn hoặc bấm 🎲 gọi tên học sinh trước khi mở đáp án!`, đồng thời rung nhẹ (shake animation) và viền đỏ ô chọn học sinh.
    * **Ghi nhận Đúng/Sai (Đánh giá TT27):** Bắt buộc phải có tên học sinh trong ô chọn mới cho phép bấm `Ghi nhận ĐÚNG (Mức T)` hoặc `Chưa đúng (Mức H)`. Nếu để trống: chặn lại, báo Toast và rung viền đỏ.
    * **Bắt đầu Quest / Bấm giờ làm bài:** Khi bấm nút `▶ Bắt Đầu Thực Hiện` hoặc `▶ Bắt Đầu & Tải Đề Bài`: Bắt buộc phải có học sinh đại diện của tổ lên máy (chọn tên hoặc bấm `🎲`). Nếu để trống: chặn lại, không tải đề, không chạy đồng hồ, hiện Toast `⚠️ Vui lòng chọn học sinh đại diện lên máy (hoặc bấm 🎲 Gacha) trước khi bắt đầu!`.
    * **Ngoại lệ duy nhất:** Lượt làm mẫu (Demo) của Giáo viên (vì Thầy/Cô tự làm mẫu nên không cần chọn học sinh).
* **Kiểm Tra 100% Đánh Giá Chéo Các Tổ Trước Khi Chạy Auto-Grader (Peer Assessment Pre-Check):**
  * Đối với các tiết học hoặc game có cơ chế các tổ quan sát bài làm và đánh giá chéo nhau (Đoán ĐẠT / Bắt LỖI):
  * Trước khi giáo viên bấm nút chạy Auto-Grader chấm điểm: Hệ thống **BẮT BUỘC kiểm tra 100% các tổ còn lại đã hoàn tất biểu quyết đánh giá chéo**.
  * **Lưu ý kỹ thuật lọc danh sách các tổ cược:** Phải lọc danh sách các tổ đánh giá chéo bằng `teams.filter(t => !t.isDemon && t.id !== ticket.teamId)` để khi tới lượt Phe Quỷ (`ticket.teamId === 99`), toàn bộ các tổ Loài Người (Tổ 1, 2, 3, 4...) đều được yêu cầu đánh giá đầy đủ, tránh bug fallback `teams[0]` làm sót Tổ 1.
  * Nếu còn bất kỳ tổ nào chưa chọn: Hệ thống **chặn không cho chấm điểm**, hiển thị Toast cảnh báo: `⚠️ Còn [Tên các tổ còn thiếu] chưa đánh giá chéo! Vui lòng chọn kết quả cho tất cả các tổ trước khi chấm.` và rung viền đỏ các hàng của các tổ chưa đánh giá để giáo viên nhìn thấy ngay trên màn chiếu.

### 5. Bộ đo lường hành vi (Telemetry) theo Vai trò người điều khiển (`Actor-based`)
* **Trường hợp A: Học sinh trực tiếp thao tác trên máy (`Actor: Student`)**
  * Bật toàn bộ cảm biến Telemetry: Bấm trượt (misclicks), nhầm chuột phải, spam click, thời gian di chuột (giây), phím chữ sai trong ô số, số lần xóa sửa (backspace).
  * Tự động tính toán xếp loại Thông tư 27 (**T** - Hoàn thành tốt, **H** - Hoàn thành, **C** - Chưa hoàn thành) và tự sinh câu nhận xét SMAS sư phạm.
* **Trường hợp B: Giáo viên điều khiển máy / Đấu theo tổ (`Actor: Teacher`)**
  * **Vô hiệu hóa việc đếm thao tác vật lý** (không đếm click trượt/phím sai của giáo viên).
  * Chỉ track nhật ký sư phạm: Tổ nào, Em nào trả lời, Câu hỏi, Đúng/Sai, Thời gian suy nghĩ, Biến động điểm (+/-), Đánh giá.

### 6. Xuất Báo cáo CSV Chuẩn UTF-8 có BOM (`\uFEFF`) & Đảo thứ tự thời gian Sort (Đồng bộ Khối & Lớp Thực Tế)
* **100% CSV UTF-8 có BOM (`\uFEFF`)**, không dùng định dạng `.xlsx`.
* **Cú pháp tên file chuẩn theo thứ tự Năm-Tháng-Ngày-Giờ-Phút-Giây (Dễ sort trong thư mục):**
  ```text
  KetQua_TinHoc{Khoi}_Lop_{Lop}_Tiet_{Tiet}_Ngay_{YYYY}-{MM}-{DD}_{HH}h{MM}p{SS}s.csv
  ```
  *(Ví dụ: `KetQua_TinHoc2_Lop_2-2_Tiet_09_Ngay_2026-11-03_16h45p10s.csv`)*
  * **Tự động nhận diện Khối & Lớp thực tế khi dạy chéo khối / đảo bài:** Trong các trường hợp giáo viên mang bài Khối 5 dạy cho Khối 4 (hoặc Khối 3 cho Khối 4, v.v.), tên file CSV và bảng đánh giá **BẮT BUỘC tự động suy luận Khối theo mã lớp thực tế được chọn** (ví dụ: bài Khối 5 nhưng chọn lớp `4_2` thì Khối tự động là `4` → `KetQua_TinHoc4_Lop_4-2_Tiet_...csv`).
  * **Lợi ích:** Tên file tự động sắp xếp theo thứ tự thời gian từ cũ đến mới (hoặc mới đến cũ) khi sắp xếp theo Tên (Name) trong Windows File Explorer hoặc Google Drive, đồng thời quản lý chuẩn xác lớp học sinh thực tế.
* **Cấu trúc multi-section:** Phân chia các sheet/bảng bằng dòng tiêu đề `=== TÊN PHẦN ===`.
* **Cơ chế gửi:** Sử dụng hàm `window.uploadCsvToDrive(data, fileName)` gửi ngầm lên Google Apps Script Web App. Nếu mất mạng hoặc lỗi kết nối, hệ thống **tự động fallback** tải file CSV trực tiếp về máy giáo viên.

### 7. Dữ Liệu Học Sinh Toàn Trường & Bộ Chọn Lớp Linh Hoạt Đa Khối (Khối 1 - Khối 5)
* **Thực tế giảng dạy đảo bài / dạy chéo khối:** Giáo viên tiểu học thường xuyên gặp các tình huống đặc biệt: đảo bài Khối 4 lên dạy Khối 5, bài Khối 3 mang dạy Khối 4, dạy ôn tập liên khối hoặc dạy bù bài giữa các khối lớp.
* **QUY CHUẨN BẮT BUỘC — Bộ Chọn Lớp Đa Khối (Universal Multi-Grade Class Picker):**
  * **1. Chọn lớp toàn trường từ Khối 1 đến Khối 5:** Mọi bài giảng trong toàn bộ repo (dù là bài của Khối 1, 2, 3, 4 hay 5) **BẮT BUỘC cho phép chọn linh hoạt toàn bộ các lớp trong trường từ Khối 1 đến Khối 5**, TUYỆT ĐỐI KHÔNG giới hạn chỉ chọn lớp của khối bài giảng đó.
  * **2. Gom nhóm trực quan (`<optgroup>`):** Ô chọn lớp trong thanh cấu hình / Sidebar được gom nhóm rõ ràng đầy đủ **48 lớp toàn trường**:
    * `Khối 1`: 1/1 – 1/10 (mã `1_1` đến `1_10`)
    * `Khối 2`: 2/1 – 2/9 (mã `2_1` đến `2_9`)
    * `Khối 3`: 3/1 – 3/10 (mã `3_1` đến `3_10`)
    * `Khối 4`: 4/1 – 4/9 (mã `4_1` đến `4_9`)
    * `Khối 5`: 5/1 – 5/10 (mã `5_1` đến `5_10`)
  * **3. Lớp mặc định thông minh:** Khi mở bài giảng, lớp mặc định được chọn theo khối của bài (ví dụ: bài Khối 5 mặc định `5_1`, Khối 4 mặc định `4_1`, Khối 3 mặc định `3_2`, Khối 2 mặc định `2_2`, Khối 1 mặc định `1_6`).
  * **4. Nạp dữ liệu tập trung từ 1 tệp JS duy nhất:**
    Hệ thống tự động nạp danh sách học sinh từ tệp duy nhất `../../assets/data/students_all_2026_2027.js` (`window.SCHOOL_STUDENTS_2026_2027`), mỗi học sinh gồm `{ hoTen, ten, ngaySinh, gioiTinh }` (trùng họ tên trong lớp đã đánh số `(1)`, `(2)`). Dùng `window.getClassStudents()` / `window.getStudentNamesMap()` / `window.loadLessonStudents()` / `window.getClassStudentDetails()` từ `shared/js/core.js`.
  * **5. Nạp dữ liệu 100% không phụ thuộc mạng / CORS:** Do nạp trực tiếp qua thẻ `<script>` từ `students_all_2026_2027.js`, hệ thống hoạt động ổn định 100% cả trên GitHub Pages lẫn mở offline `file:///`.
  * **6. Danh sách phẳng theo lớp — Tuyệt đối KHÔNG gán tổ cố định:** Do học sinh đổi chỗ ngồi liên tục sau mỗi tuần/buổi học, dữ liệu chỉ lưu trữ thông tin cá nhân của học sinh theo lớp, TUYỆT ĐỐI KHÔNG gán cứng thuộc tính tổ (`team`). Việc bốc thăm theo tổ vận hành theo cơ chế *"Gacha tới khi nào trúng thì thôi"*.
  * **7. Thêm học sinh vãng lai:** Luôn cung cấp Modal hoặc ô cho giáo viên thêm nhanh/bổ sung học sinh vãng lai khi cần.

### 8. Định danh Typography & Bản sắc theo từng Khối (Grade Identity)
Sự khác biệt giữa các khối là **chủ đích thiết kế**, nhưng **TRONG CÙNG MỘT KHỐI PHẢI ĐỒNG NHẤT 100%**:

| Khối | Font chữ Bắt buộc | Bảng màu chủ đạo | Bố cục chuẩn |
| :--- | :--- | :--- | :--- |
| **Khối 1** | `'Baloo 2', 'Nunito', sans-serif` | Cam tươi (`#f97316`), Vàng chanh, Xanh lá | Sân khấu chính + Sidebar mini học sinh |
| **Khối 2** | `'Nunito', sans-serif` | Xanh dương (`#0284c7`), Đỏ chiến đấu, Vàng sao | Slide cuộn flexbox + Bottom Navbar chân trang |
| **Khối 3** | `'Quicksand', sans-serif` | Xanh tím (`#4361ee`), Vàng cam (`#ffb703`), Xám vỏ PC | 2 cột: Màn hình chính (`.main`) + Sidebar ráp PC |
| **Khối 4** | `'Be Vietnam Pro', sans-serif`| Xanh Navy (`#14213d`), Trắng ngà, Cam đất | Header tab trên đỉnh + Grid 2 cột |
| **Khối 5** | `'Be Vietnam Pro', sans-serif`| Xanh ngọc Mint (`#16b89a`), Xanh dương, Xám đậm | Web Components chuẩn Tiết 07 (`<khoi5-...>`) |

* Khi code bài mới cho Khối X, BẮT BUỘC dùng đúng font và style của Khối X. Tuyệt đối không lấy style Khối này cắm vào Khối kia.
* **Linh hoạt Menu điều khiển & Nút Hamburger (`☰`):** Dù bố cục từng khối có nét đặc trưng riêng (Sidebar mini, Flexbox, 2 cột, Header Tab hay Web Components), **tất cả các menu điều khiển, thanh công cụ Giáo viên (Teacher Toolbar), bảng điều khiển quản trị hoặc sidebar điều hướng ĐỀU CHO PHÉP thiết kế ẩn/hiện bằng nút Hamburger (`☰`)** (ví dụ dạng Side Drawer trượt ra/vào). Điều này giúp tối ưu 100% diện tích màn chiếu cho học sinh tập trung vào bài giảng.

### 9. Kích thước & Tối ưu Màn chiếu TV Lớp học (Tối Ưu Cho Học Sinh Cuối Lớp 8–10m)
* **Tối thiểu hóa element & Cho mọi thứ to lên:** Không nhồi nhét quá nhiều chi tiết vụn vặt, icon trang trí hoặc văn bản nhỏ. Tận dụng cơ chế cuộn trang dọc tự nhiên (`overflow-y: auto`) để mở rộng không gian và phóng to toàn bộ phần tử lên mức tối đa.
* **Tiêu đề Slide:** `2.4rem` – `3.5rem` (`36px` – `48px`, đậm `800`–`900`), nhìn rõ từ khoảng cách 8–10 mét cuối lớp.
* **Chữ nội dung & câu hỏi:** `1.3rem` – `1.6rem` (`19px` – `24px`, độ đậm tối thiểu `700`–`800`, line-height `1.6`).
* **Bảng điểm Tổ trên Sidebar:** Tên tổ $\ge 20\text{px} - 22\text{px}$, Điểm số $\ge 24\text{px} - 28\text{px}$ đậm nét nổi bật. Chiều rộng sidebar khi mở đạt $340\text{px} - 360\text{px}$ để các phần tử to rõ không bị co rúm.
* **Nút bấm / Thao tác:** Tối thiểu `1.2rem` – `1.5rem` (`16px` – `20px`), padding tối thiểu `10px 20px`, có hiệu ứng hover và active nhún nút rõ ràng.
* **Chân trang:** Bắt buộc có khoảng đệm chân trang (`padding-bottom: 120px` đến `140px`) để không bao giờ bị thanh điều hướng che khuất nội dung.
* **Tối ưu không gian bằng Menu Hamburger / Toggle (`☰`):** Cho phép ẩn/hiện thanh công cụ/sidebar để nhường 100% diện tích màn chiếu cho bài giảng khi cần.
* **Tỷ lệ:** Thiết kế co giãn linh hoạt (responsive flex), tối ưu cho tỷ lệ 16:9 của TV lớp học (độ phân giải 1366x768 hoặc 1920x1080).

### 10. Bắt Buộc Lưu Trạng Thái Vào LocalStorage — LƯU CHI TIẾT 100% ĐÁNH GIÁ TỪNG EM & CẢNH BÁO KHI ĐẦY
* **100% File HTML / Tiết học / Mini-game BẮT BUỘC tự động lưu trạng thái (Auto-Save):**
  * Trong phòng máy tính trường tiểu học, sự cố cúp điện đột ngột, sập aptomat, vấp dây nguồn máy tính hoặc học sinh/giáo viên vô tình tắt nhầm tab/trình duyệt xảy ra rất thường xuyên.
  * Mọi biến động trạng thái (điểm số các tổ/cá nhân, chuỗi thắng/dây streak, tiến trình slide/câu hỏi hiện tại, danh sách học sinh đã gọi / còn lại, nhật ký telemetry) **phải được tự động ghi ngay vào `localStorage`**.
* **BẮT BUỘC LƯU CHI TIẾT 100% ĐỂ ĐÁNH GIÁ HỌC SINH (Theo Thông tư 27 & SMAS):**
  * **CẤM tóm tắt sơ sài hoặc cắt xén:** Dữ liệu từng học sinh phát biểu câu nào, đúng/sai, số lần click trượt, lỗi bàn phím, thời gian thao tác, xếp loại TT27 (**T / H / C**) và nhận xét SMAS cụ thể của cả 35–40 em **bắt buộc phải được lưu chi tiết đầy đủ 100%** vào LocalStorage để làm bằng chứng đánh giá học tập.
  * Toàn bộ dữ liệu chi tiết của 1 lớp chỉ khoảng 15–25 KB (hoàn toàn nhẹ tênh trong hạn mức 5MB của trình duyệt, đủ lưu hàng trăm tiết học).
  * **CẤM ghi rác tọa độ rê chuột (`mousemove`):** Không lưu tọa độ chuột liên tục 60fps để tránh phình dữ liệu vô nghĩa.
* **Cơ Chế Cảnh Báo Bộ Nhớ Trình Duyệt Gần Đầy (Storage Quota Warning):**
  * Do toàn bộ các bài giảng trên GitHub Pages cùng chia sẻ một kho LocalStorage chung (~5MB):
  * Mọi lệnh `localStorage.setItem` bắt buộc phải bọc trong khối `try...catch` để bắt lỗi `QuotaExceededError`.
  * **Nếu phát hiện bộ nhớ gần đầy (>= 4MB hoặc gặp QuotaExceededError):** Hệ thống **lập tức hiện thông báo Toast / Cảnh báo rõ ràng cho Giáo viên**:
    *Ví dụ: `⚠️ Bộ nhớ tạm trên trình duyệt gần đầy! Thầy/Cô hãy kiểm tra xuất file CSV rồi bấm "🔄 Dạy Lớp Mới" ở Sidebar để làm mới bộ nhớ cho lớp tiếp theo nhé!`*
  * **TUYỆT ĐỐI CẤM tự động xóa ngầm dữ liệu của giáo viên khi chưa bấm nút xác nhận.**
* **Cơ chế Tự Động Phục Hồi Êm Dịu (Silent Crash Recovery — Zero Friction):**
  * Khi giáo viên chọn lớp và bấm *"VÀO TIẾT HỌC 🚀"*, nếu có dữ liệu phiên dở dang, hệ thống tự động khôi phục ngay lập tức và hiện 1 Toast thông báo màu xanh ngọc: *"⚡ Đã tự động khôi phục dữ liệu phiên trước của Lớp X!"*.
  * **TUYỆT ĐỐI CẤM** hiện banner cảnh báo trên màn hình Setup hoặc bật popup `confirm()` hỏi dồn dập (*"Bạn muốn tiếp tục hay xóa dữ liệu cũ..."*). Việc này gây phiền toái, làm mất thời gian và khiến giáo viên ức chế khi vào tiết.
* **Cú pháp Key an toàn — Tránh xung đột giữa các bài:**
  ```javascript
  const STORAGE_KEY = `bgtieu_hoc_k${grade}_tiet_${lesson}_${classId}_state`;
  // Ví dụ: bgtieu_hoc_k2_tiet_09_2-2_state hoặc bgtieu_hoc_game_caro_state
  ```
  Tuyệt đối không dùng tên chung chung như `state`, `game_data`, `tv_data` gây ghi đè dữ liệu giữa các bài giảng khác nhau.

### 11. Quy Chuẩn Nút Làm Mới Tiết Học / Dạy Lớp Mới (Clean Session Reset)
* **Phạm vi áp dụng:** BẮT BUỘC có mặt trên **100% file HTML của bài học và mini-game**.
* **Vị trí & Thiết kế — Duy Nhất 1 Nút Trong Sidebar:**
  * **DUY NHẤT 1 NÚT** đặt gọn gàng trong Sidebar (thanh công cụ quản trị của Giáo viên), có nhãn thống nhất: `🔄 Dạy Lớp Mới`.
  * **TUYỆT ĐỐI CẤM đặt nút xóa phiên trên thanh Topbar** (màn chiếu chính trước mặt học sinh). Màn chiếu phải luôn sạch sẽ, không để lộ các nút kỹ thuật xóa dữ liệu.
* **Cơ chế xác nhận an toàn 1 chạm:**
  * Khi giáo viên chủ động bấm nút `🔄 Dạy Lớp Mới`: Chỉ hiển thị 1 câu xác nhận ngắn gọn: `confirm('Bắt đầu tiết dạy mới cho lớp tiếp theo?')`.
  * Khi nhấn OK: Chỉ xóa đúng key `STORAGE_KEY` của chính bài học đó và reload trang về màn hình Setup.
  * **TUYỆT ĐỐI CẤM:** Không được gọi `localStorage.clear()` hoặc xóa dữ liệu của bài học khác trên cùng máy tính.

### 12. Điểm Khởi Đầu 1000đ, Cấu Hình 2–6 Tổ & Quy Chuẩn Bảng Điểm Tối Giản (Click Sửa Điểm & Phạt 10% Khi Ồn)
* **Phạm vi áp dụng:** Chỉ setup ở những tiết học hoặc mini-game có hệ thống tính điểm thi đua (đấu tổ, trả lời câu hỏi cộng/trừ điểm, đấu trường đối kháng, minigame cá cược/mua sắm...). KHÔNG áp dụng gượng ép cho các tiết thuần túy tích lũy linh kiện, checkbox hay bài tập đúng/sai không dùng thang điểm số.
* **Giá trị mặc định:** `const STARTING_SCORE = 1000;` (mỗi tổ hoặc học sinh bắt đầu với 1000 điểm sàn).
* **Linh hoạt từ 2 đến 6 Tổ:** UI luôn có sẵn các nút `[+ Thêm Tổ]` / `[- Bớt Tổ]` ở đầu giờ trước khi vào trận để giáo viên linh hoạt cấu hình theo sĩ số lớp (từ 2 đến 6 tổ) hoặc kích hoạt thêm Phe Quỷ (đối với Khối 5).
* **Mục đích sư phạm:**
  * Tạo tâm lý phấn khởi, tự tin ngay từ đầu giờ học ("mỗi đội đều có sẵn vốn 1000 điểm năng lượng/khởi nghiệp").
  * **Chống điểm âm:** Khi học sinh bị trừ điểm hoặc phạt vi phạm (-20đ, -50đ, -100đ...), tổng điểm vẫn giữ ở mức dương, không làm các em nản lòng hay tự ti.
* **QUY CHUẨN BẢNG ĐIỂM TỔ TỐI GIẢN (MINIMALIST SCOREBOARD — TRÁNH RÁC UI):**
  * **TUYỆT ĐỐI CẤM:** Không được nhồi nhét hàng loạt nút bấm mini `+50`, `+100`, `-50`, `-100`, `🔄 1000`... trên từng thẻ tổ. Việc này làm giao diện chật chội, rối mắt và tạo quá nhiều phần tử dư thừa trên màn hình/sidebar.
  * **Cơ chế Sửa điểm Trực tiếp Bằng Ô Nhập Liệu (Inline Input Field — Không Dùng Prompt, Không Emoji Bút):**
    * Mỗi thẻ tổ chỉ hiển thị Tên tổ to rõ ($\ge 20\text{px}$) và Con số điểm to rõ ($\ge 24\text{px} - 28\text{px}$).
    * **TUYỆT ĐỐI CẤM:** Không dùng hộp thoại `prompt()` của trình duyệt (dễ bị chặn, giao diện thô cứng). TUYỆT ĐỐI KHÔNG gắn emoji cây bút chì `✏️` thừa thãi trên màn hình.
    * **Biến đổi trực tiếp thành ô nhập liệu tại chỗ:** Khi Giáo viên click vào con số điểm (`.team-card-score`), phần tử điểm số lập tức biến thành một ô `<input type="number">` ngay trên thẻ tổ (`kiểu ô nhập liệu`), tự động focus và bôi đen số điểm cũ.
    * **Thao tác nhanh bàn phím:** Giáo viên gõ điểm mới rồi nhấn phím `Enter` (hoặc nhấp chuột ra ngoài) → lưu ngay điểm mới, cập nhật bảng điểm và lưu `localStorage`. Nhấn phím `Esc` → hủy sửa điểm, giữ nguyên số cũ.
  * **Tính năng Phạt ồn 1-chạm (Noise Penalty — Trừ 10% khi ồn ào/mất trật tự):**
    * Khi học sinh các tổ nói chuyện riêng, gây ồn hoặc hò hét mất trật tự trong lớp: Trên mỗi thẻ tổ có **DUY NHẤT 1 nút phạt ồn nhỏ gọn** (`🤫 -10%`).
    * **Cơ chế tính phạt:** Trừ chính xác 10% trên tổng số điểm hiện tại của tổ đó:  
      $$\text{Điểm trừ} = \text{round}(\text{Score} \times 0.1), \quad \text{Score mới} = \max(0, \text{Score} - \text{Điểm trừ})$$
    * **BẮT BUỘC có Toast thông báo răn đe trên màn chiếu:** Khi bấm phạt, hệ thống hiện thông báo Toast rõ ràng:  
      *Ví dụ: `📢 [Tổ 1] Mất trật tự / ồn ào: Đã bị trừ 10% (-100 Xu), điểm hiện tại còn: 900 Xu! 🤫`*  
      Cả lớp nhìn thấy thông báo trên màn hình lớn sẽ lập tức tự giác nhắc nhau trật tự, giúp giáo viên quản lý lớp hiệu quả mà không cần lớn tiếng nhắc nhở.
    * Tự động lưu lịch sử trừ phạt vào nhật ký telemetry và `localStorage`.
  * **BẮT BUỘC Phát Tiếng Động + Giọng Đọc Tên Tổ Tiếng Anh Mặc Định (`"Team 1"`, Đọc Nhanh) Khi Bấm Trừ Điểm:**
    * Mọi thao tác **bấm trừ điểm** trong tiết học hoặc mini-game (bấm nút phạt ồn `🤫 -10%`, trừ điểm trả lời sai / cá cược, nút trừ điểm nhanh, phạt Phe Quỷ `⚡ Phạt`...) **BẮT BUỘC phải phát ra tiếng động cảnh báo** (`SFX.penalty()` / `playPenaltySound()` / `playNoiseAlert()` qua Web Audio API) **kèm giọng đọc qua Web Speech API (`window.speechSynthesis`, hoàn toàn offline, không dùng `.mp3` hay API ngoài)**.
    * **Quy tắc đọc bắt buộc (Chạy 100% trên mọi máy Windows/Chrome mặc định):**
      * **Đọc Tiếng Anh mặc định để tương thích mọi máy:** Do các máy Windows/Chrome trường học mặc định chỉ cài sẵn giọng Tiếng Anh (không có sẵn gói giọng Tiếng Việt), hệ thống tự động quy đổi tên tổ sang Tiếng Anh: `"Tổ 1"` $\rightarrow$ **`"Team 1"`**, `"Tổ 2"` $\rightarrow$ **`"Team 2"`**, ..., `"Phe Quỷ"` $\rightarrow$ **`"Demon"`**.
      * **Chỉ đọc tên tổ, đọc nhanh, dứt khoát:** Chỉ đọc duy nhất `"Team [Số]"` (không đọc dài dòng `"bị trừ ... điểm"`), thiết lập tốc độ đọc nhanh (`utter.rate = 1.25`), phát ngay sau tiếng động (`~100ms`), gán `utter.lang = 'en-US'` và chọn voice Tiếng Anh (`en-US` / `en`). Riêng khi phạt cá nhân ở **Phe Quỷ Khối 5** (nếu máy không có voice `vi*`), tự đọc `"Demon"` để tránh giọng Anh đọc méo tên (tuyệt đối không đọc `"Demon"` ở Khối 1–4).
    * **An toàn & Chống dồn giọng:** Gọi `speechSynthesis.cancel()` trước khi đọc lượt mới; tôn trọng nút tắt tiếng (Mute) và bọc `try...catch` an toàn.

### 13. Cơ Chế Xếp Rank Đồng Hạng & Vinh Danh Công Bằng (Tie-Ranking)
* **Ý nghĩa sư phạm:** Học sinh tiểu học rất nhạy cảm với việc phân định thứ hạng. Khi các tổ hoặc học sinh bằng điểm nhau, **TUYỆT ĐỐI CẤM** dùng thứ tự ngẫu nhiên hoặc chỉ số mảng để ép một bên xuống hạng dưới.
* **Quy chuẩn Xếp hạng & Vinh danh (Standard Competition Ranking):**
  * Sắp xếp danh sách điểm giảm dần (`sort((a, b) => b.score - a.score)`).
  * Nếu điểm của tổ hiện tại bằng điểm tổ trước đó → giữ nguyên thứ hạng (`rank`), không tăng thứ hạng giả tạo.
  * Khi có từ 2 đội trở lên cùng điểm số, tự động chuyển danh hiệu vinh danh sang thể thức **ĐỒNG HẠNG**:
    * Cùng điểm cao nhất: **"ĐỒNG QUÁN QUÂN"** (cùng nhận cúp vàng 🥇, banner vinh danh ghi rõ tên cả hai tổ: `🏆 ĐỒNG QUÁN QUÂN: TỔ 1 & TỔ 2 (CÙNG ĐẠT 1050 ĐIỂM)! 🏆`).
    * Bằng điểm thứ nhì: **"ĐỒNG Á QUÂN"** 🥈.
    * Bằng điểm thứ ba: **"ĐỒNG HẠNG BA"** 🥉.
    * Các thứ hạng sau: **"KHUYẾN KHÍCH"** 🌟 / **"NỖ LỰC"** 🎖️.
* **QUY CHUẨN BẢNG VÀNG VINH DANH (LEADERBOARD): BẮT BUỘC XẾP DỌC (VERTICAL STACK — CẤM XẾP LƯỚI NGANG):**
  * **Lý do sư phạm & Hiển thị màn chiếu TV:**
    * Khi xếp các thẻ vinh danh dạng lưới ngang (`grid` nhiều cột), bề ngang mỗi thẻ bị bóp hẹp, tên tổ, huy chương và điểm số bị co cụm, rất khó quan sát từ khoảng cách xa 8–10m cuối phòng máy.
    * Ngược lại, **xếp dọc từ trên xuống dưới (Vertical Stack)** giúp mỗi tổ là 1 hàng ngang rộng rãi, phản ánh thứ bậc từ cao xuống thấp một cách trang trọng, trực quan và công bằng.
  * **Bố cục chuẩn mực (Tham khảo Tiết 07 Khối 5):**
    * Khung chứa `.rankings-box`: `width: 100%; max-width: 920px; display: flex; flex-direction: column; gap: 14px; margin: 10px auto 20px;`
    * Mỗi thẻ tổ `.rank-card`: Là 1 hàng ngang `display: flex; align-items: center; justify-content: space-between; border-radius: 20px; padding: 14px 28px;`
    * **Cấu trúc 3 cụm ngang chuẩn:**
      1. **Bên trái (`.rank-left`):** Huy chương lớn `🥇/🥈/🥉` ($\ge 42\text{px} - 46\text{px}$) + Badge thứ hạng (`Hạng 1`, `Đồng Hạng 1`...).
      2. **Ở giữa (`.rank-mid`):** Tên tổ chữ to (`font-size: 28px - 32px`, font-weight 900) + Danh hiệu (`QUÁN QUÂN`, `ĐỒNG Á QUÂN`, `HOÀN THÀNH XUẤT SẮC`...).
      3. **Bên phải (`.rank-right`):** Con số điểm to nổi bật (`font-size: 36px - 40px`, font-weight 900) + Đơn vị `XU` / `ĐIỂM`.
    * Phân cấp màu sắc theo thứ hạng: Hạng 1 viền vàng rực rỡ + nền gradient vàng nhẹ, Hạng 2 bạc/xanh biển, Hạng 3 đồng/cam, Hạng 4-6 xanh ngọc / tím / xám.
* **Đồng bộ Báo cáo CSV:** Bảng xếp hạng trong file CSV phải có cột *"Đồng Hạng"* (`Có (Đồng điểm)` / `Không`), hiển thị thứ hạng chuẩn (`Hạng 1`, `Hạng 1`, `Hạng 3`...) và cột "Huy Chương" dùng văn bản thuần (`Huy chương Vàng`, `Huy chương Bạc`, `Huy chương Đồng`), tuyệt đối không phân biệt đối xử khi bằng điểm.

### 14. Màn Hình Chốt Kiến Thức / Ghi Nhớ Cuối Tiết (Summary Screen before Leaderboard)
* **Vị trí bắt buộc:** Cuối bất cứ tiết học nào, **ngay trước slide Bảng vàng vinh danh**, BẮT BUỘC có một màn hình để chốt lại những kiến thức trọng tâm đã học của tiết đó (kiểu "Em ghi nhớ" / "Chốt kiến thức").
* **Quy trình Sư phạm 5 Phút Vàng Cuối Tiết (Active Recall & Consolidation Flow):**
  * **Bắt buộc dành trọn 5 phút cuối tiết** cho khâu củng cố, tuyệt đối không dạy lấn giờ hoặc cắt xén phần này.
  * **Học sinh tự nhớ lại trước (Active Recall) $\rightarrow$ Giáo viên bổ sung & Chốt lại sau:** Giáo viên đặt câu hỏi gợi mở để học sinh tự tóm tắt lại 2–3 bài học/kỹ năng quan trọng nhất hôm nay (ví dụ: *"Hôm nay chúng mình đã khám phá được những bí kíp quan trọng nào?"*). Chỉ khi học sinh tự nói ra và các bạn cùng lớp bổ sung đầy đủ, giáo viên mới bấm mở các thẻ tóm tắt trên slide để khắc sâu kiến thức.
  * **Đủ câu hỏi lấy điểm công bằng cho TẤT CẢ các tổ:** Nếu khâu chốt kiến thức có phần câu hỏi củng cố / ghi nhớ lấy điểm thi đua, **BẮT BUỘC phải thiết kế đủ số lượng câu hỏi/lượt củng cố cho TẤT CẢ các tổ đang chơi** (ví dụ lớp có 4 tổ thì có tối thiểu 4 câu hoặc mỗi tổ 1 lượt), đảm bảo mọi tổ đều có cơ hội ghi điểm công bằng trước khi tổng kết bảng vàng vinh danh.
* **Nguyên tắc thiết kế:**
  * Design đơn giản, nền sạch sẽ, ít chữ, chữ rất lớn (nhìn rõ từ xa 8–10m).
  * Bố cục lưới thẻ trực quan: Chia thành **2, 3 hoặc 4 card** (`.summary-card-grid.grid-2`, `.grid-3`, `.grid-4`) tùy thuộc số lượng ý trọng tâm cần nhớ của bài.
  * Mỗi card chỉ gồm: Nhãn/Icon + Tiêu đề ngắn + 1 đến 2 câu chốt cô đọng, in đậm từ khóa quan trọng.
* **Luồng chuyển slide:** Học sinh và giáo viên cùng đọc to chốt bài xong → Bấm nút *"🏆 Xem Bảng Vàng Vinh Danh ▶"* để sang màn hình vinh danh và kết thúc tiết.

### 15. Quản Lý Quests & Câu Hỏi Bằng File `quests.js` Duy Nhất (Single Quests File - DRY)
* **CẤM:** Tuyệt đối KHÔNG nhúng cứng (hardcode) hàng chục hoặc hàng trăm dòng mảng dữ liệu câu hỏi, tình huống, vụ án, thẻ bài trực tiếp vào file HTML/JS của bài giảng.
* **Quy chuẩn DUY NHẤT 1 file `quests.js` (Bỏ hẳn `quests.json`):**
  * Việc duy trì song song 2 file (`quests.json` và `quests.js`) vi phạm nguyên tắc DRY, dễ dẫn đến tình trạng sửa file `.json` nhưng quên sửa file `.js`, dẫn đến lệch phiên bản.
  * Toàn bộ ngân hàng câu hỏi, thử thách, kịch bản phải được đặt trong **DUY NHẤT 1 file `quests.js`** nằm ngay cạnh `index.html`:
    ```javascript
    window.QUESTS_DATA = [
      { id: 1, question: "...", options: ["A", "B", "C", "D"], answer: 0, points: 100 }
    ];
    ```
  * Nhúng file qua `<script src="quests.js"></script>` trong `<head>`: nạp dữ liệu đồng bộ tức thì trước khi khởi tạo DOM/ứng dụng, giáo viên mở sửa trực tiếp như JSON mà không phải đồng bộ 2 nơi.

### 16. Quy Chuẩn Tính Năng Ẩn: Cơ Chế "Phe Quỷ" Bất Công Công Khai (Chỉ Dành Riêng Cho Khối 5 / Lớp 5)
* **Đặc Quyền Dành Riêng Cho Khối 5 (Lớp 5):**
  * Cơ chế Phe Quỷ (`shared/js/demon-mode.js`) được thiết kế **ĐỘC QUYỀN DÀNH RIÊNG CHO HỌC SINH KHỐI 5** (học sinh 10–11 tuổi có cá tính mạnh, bắt đầu có tâm lý nổi loạn tiền dậy thì, thích thể hiện cái tôi và quậy phá theo nhóm).
  * **TUYỆT ĐỐI CẤM ÁP DỤNG cho Khối 1, 2, 3, 4:** Học sinh các khối 1–4 còn quá nhỏ, tâm lý nhạy cảm, dễ tủi thân và tiêu cực nếu bị gắn mác "Phe Quỷ" hay chịu chế độ phạt nặng. Ở các khối 1–4 chỉ áp dụng kỷ luật tích cực, nhắc nhở nhẹ nhàng và động viên sự tiến bộ.
* **Nguyên Tắc Cốt Lõi: Mỗi Đứa Trong Phe Quỷ Là Một Tổ Độc Lập — CẤM "Điểm Tổ Chung":**
  * Phe Quỷ KHÔNG PHẢI là một tổ hợp tác đoàn kết! Đây là nơi quản thúc cách ly các cá nhân cá biệt để bảo vệ điểm số của các tổ Loài Người.
  * **TUYỆT ĐỐI KHÔNG có "Điểm tổ chung của Tổ Quỷ":** Mỗi học sinh trong Phe Quỷ là một cá thể độc lập, sở hữu quỹ điểm cá nhân riêng biệt (khởi điểm 1000 Xu). Điểm số, lỗi vi phạm và hình phạt tính trực tiếp trên đầu từng con quỷ.
* **Bộ Luật Bất Công (Hardcore Handicap) & Xóa Bỏ Hộp "Quỹ Cứu Trợ" Thừa Thãi:**
  1. **Trả lời đúng:** Chỉ nhận **50% điểm thưởng** (+50đ thay vì +100đ), trần điểm tối đa không vượt sàn 1000đ. Quỷ chỉ có thể "chuộc tội", không bao giờ được phép tranh cúp Quán quân với các tổ Loài Người.
  2. **Trả lời sai / Vi phạm trật tự:** Bị phạt trừ điểm cá nhân (-100đ hoặc -150đ), toàn bộ số điểm phạt này được **chia đều ngay lập tức cho các tổ Loài Người** (`+X Xu/tổ`). **TUYỆT ĐỐI KHÔNG để hộp "Quỹ Cứu Trợ" thừa thãi** trên Sidebar/Topbar gây rối mắt.
  3. **Gacha Bất Lợi:** Tỷ lệ dính bug/sự cố của Phe Quỷ luôn bị đẩy lên 60% – 80%.
  4. **Bãi Bỏ Hoàn Toàn Danh Hiệu "Quỷ Vương Cầm Máy":** Học sinh quậy phá tuyệt đối không được trao bất kỳ quyền lực điều khiển máy chiếu lớp học nào.
* **QUYỀN THỰC HÀNH MÁY TÍNH CỦA PHE QUỶ (VÉ THỬ THÁCH MA GIỚI TRONG CHẶNG 1 & 2):**
  * **Ý nghĩa sư phạm:** Học sinh cá biệt vẫn có quyền được học và thực hành Tin học (chỉ khi bị nổ tung thành Slime mới bị tước quyền). Việc cho các em lên máy làm bài Word vừa giúp các em rèn luyện kỹ năng, vừa tạo cơ hội chuộc tội gỡ điểm, biến tiết học thành một trận đấu kịch tính cao độ.
  * **Vòng thi thực hành Chặng 1 & 2:** Nếu lớp có học sinh Phe Quỷ (`demonRecords.length > 0`), hệ thống tự động kích hoạt **Vé Thử Thách Của Phe Quỷ (Lượt Ma Giới)** vào danh sách thi đấu.
  * **Đến lượt Phe Quỷ:**
    - Bấm nút `🎲` (`title="Bốc thăm ngẫu nhiên Phe Quỷ"`) → Bốc ngẫu nhiên 1 em quỷ (chưa hóa Slime) **lên máy tính thực hành**.
    - Em quỷ tải tệp thực hành `.docx` của bài về máy để làm.
    - Toàn bộ các tổ Loài Người quan sát và tham gia Sàn cược: `👍 Đoán ĐẠT` hay `🐛 Bắt LỖI`.
    - Máy Auto-Grader chấm:
      + **Nếu PASS:** Em quỷ được cộng điểm cá nhân (+earnedBonus, trần tối đa 1000 Xu để bảo toàn mạng sống).
      + **Nếu BUG / FAIL:** Em quỷ bị phạt trừ -100 Xu cá nhân, tăng 1 lần vi phạm; 100 Xu phạt chia đều cho Loài Người. Tự động kích hoạt **NỔ TUNG** nếu vi phạm lần 3 hoặc điểm $< 800$ Xu!
      + Các tổ Loài Người: Đoán đúng được cộng điểm cược (+50đ / +100đ), đoán sai bị trừ điểm.
* **QUY CHẾ NỔ TUNG (SELF-DESTRUCT / PHẢN PHỆ SLIME & CHIA ĐIỂM CHO LOÀI NGƯỜI):**
  * **Khi nào một đứa trong Phe Quỷ bị nổ tung?**
    1. **Tự động kích hoạt khi vi phạm lần thứ 3 (Quá tam ba bận)** HOẶC **khi điểm số cá nhân bị trừ rớt sàn (< 800 Xu)**.
    2. **Hoặc Giáo viên chủ động bấm nút `💥 Nổ Tung`** ngay cạnh tên em đó khi em quậy phá đỉnh điểm không hợp tác.
  * **Cơ chế thi hành khi Nổ Tung:**
    * Toàn bộ số điểm còn lại của con quỷ đó **BỊ NỔ TUNG BÙM 💥** và **chia đều ngay lập tức cho tất cả các tổ Loài Người**! (**TUYỆT ĐỐI KHÔNG để hộp "Quỹ Cứu Trợ" thừa thãi**.)
    * Điểm số cá nhân của em lập tức về **0 Xu**.
    * Em bị giáng cấp thành **"Slime Câm Lặng 🟢🔇"**: Bị tước toàn bộ quyền tham gia phát biểu/thực hành, phải ngồi im chép bài nghiêm túc đến hết giờ, và bị ghi nhận xếp loại TT27 mức **C (Chưa hoàn thành)** gửi biên bản cho GVCN/phụ huynh.
    * Màn chiếu TV kích hoạt **Banner Sấm Sét Nổ Tung đỏ rực**: `💥 [TÊN HỌC SINH] ĐÃ BỊ NỔ TUNG (-[X] XU)! Điểm phạt chia đều cho Loài Người! Em bị phong ấn thành Slime Câm Lặng 🔇!`
* **QUY CHUẨN GIAO DIỆN TƯƠNG TÁC PHE QUỶ TỐI GIẢN (DEMON UI/UX COMPONENTS):**
  * **1. Nút `😈 Phe Quỷ` trên Sidebar:**
    * Nằm trực quan trong cụm `🛠️ CÔNG CỤ TIẾT HỌC` của Sidebar, bấm là mở ngay Bảng Add Phe Quỷ.
  * **2. Modal Add Phe Quỷ Tối Giản — Chuẩn Danh Sách Dọc (Single Vertical List) & 1 Nút Xong Duy Nhất:**
    * **TUYỆT ĐỐI CẤM Ô TEXT INPUT:** Không tạo ô gõ chữ nhập tên học sinh thủ công vì danh sách lớp đã có sẵn đầy đủ từ tệp `students_all_2026_2027.js` đồng bộ toàn trường.
    * **TUYỆT ĐỐI CẤM PHÂN MẢNH 2 BẢNG:** Không chia đôi thành bảng cả lớp dạng chip rồi bảng danh sách quỷ bên dưới gây lu bu rườm rà.
    * **Cấu trúc chuẩn mực:** Chỉ gồm **DUY NHẤT 1 DANH SÁCH XẾP DỌC** chứa toàn bộ học sinh trong lớp:
      - Mỗi học sinh là 1 hàng (row) xếp dọc theo thứ tự danh sách lớp (STT, Tên học sinh, Nút trạng thái bên phải).
      - **Học sinh bình thường:** Nền tối dịu, bên phải có nút `+ Thêm vào Quỷ` $\rightarrow$ bấm là đày ngay sang Phe Quỷ với 1000 Xu cá nhân riêng.
      - **Học sinh đang ở Phe Quỷ:** Hàng đổi màu tím nổi bật (`😈 [Tên em] ([Score] Xu)`), bên phải có nút đỏ `✕ Xóa khỏi Quỷ` $\rightarrow$ bấm là xóa ngay khỏi Phe Quỷ, đưa em trở lại làm học sinh bình thường.
    * **Chân Modal chỉ có DUY NHẤT 1 NÚT `✅ Xong` (Done):** Bấm là đóng pop-up lại ngay tức khắc, không có các nút lưu / hoàn tất rườm rà.
  * **3. Khu Vực Phe Quỷ Trên Sidebar (Quản Lý Từng Con Quỷ):**
    * Không hiển thị thẻ "Tổ Quỷ" giả tạo với 1 điểm chung. Thay vào đó hiển thị danh sách từng con quỷ:
      - Tên: `😈 [Tên em]` (hoặc `🟢 [Tên em] 🔇` nếu đã hóa Slime).
      - Điểm cá nhân: `[Điểm] Xu` (sửa điểm inline nếu cần).
      - Nút `⚡ Phạt`: Phạt nhanh lỗi vi phạm (-100 Xu).
      - Nút `💥 Nổ`: Kích hoạt Nổ Tung tức khắc chia điểm cho Loài Người.
      - Nút `🕊️ Trả về`: Xóa khỏi Phe Quỷ.
  * **4. Pop-up Trừng Phạt Nhanh 1-Chạm (`#demon-punish-modal`):**
    * Bấm nút `⚡ Phạt` $\rightarrow$ Mở pop-up chọn 1 trong 3 lỗi (thi hành trong 1 giây):
      - `🗣️ Mất trật tự / Nói leo / Cười cợt: -100 Xu`
      - `✍️ Không chép bài vào vở / Ngồi chơi: -100 Xu`
      - `🤡 Cố tình quậy phá / Cà khịa / Phá bĩnh: -150 Xu`
    * Bấm xong: Trừ điểm em đó, nếu vi phạm $\ge 3$ lần hoặc điểm $< 800$ Xu thì tự động kích hoạt **NỔ TUNG**.
  * **5. Gacha Phe Quỷ:**
    * Khi đến lượt Phe Quỷ: Nút `🎲` (`title="Bốc thăm ngẫu nhiên Phe Quỷ"`, tuân thủ quy chuẩn chỉ dùng duy nhất emoji `🎲` không chữ) chỉ bốc thăm trong số các em quỷ chưa bị biến thành Slime. Nếu chưa có ai ở Phe Quỷ, tự động mở Modal Add Phe Quỷ để giáo viên thêm trước.
* **Báo cáo CSV Riêng Biệt & Nhận Xét Nghiêm Khắc (Anti-Sugarcoating):**
  * Tách riêng bảng: `=== THEO DÕI HÀNH VI & KỶ LUẬT (PHE QUỶ) ===`.
  * Xếp loại TT27: Mặc định là **C (Chưa hoàn thành)** nếu bị nổ tung/rớt sàn, hoặc **H (Hoàn thành nhưng cần rèn luyện thêm ý thức)** nếu chưa nổ tung. Nhận xét trung thực gửi GVCN/phụ huynh.
  * **TUYỆT ĐỐI CẤM** dùng các câu khen ngợi tích cực sáo rỗng cho học sinh thuộc Phe Quỷ.
* **Phương thức kích hoạt ẩn (Zero Overhead):**
  * Kích hoạt qua file wrapper `tiet-X/index-mavuong.html` (`index.html?mode=mavuong`) hoặc phím tắt ẩn của Giáo viên (`Ctrl + Alt + D` hoặc click 4 lần vào logo) ngay trong `index.html` của Khối 5.

### 17. Cơ Chế Can Thiệp Sửa Điểm, Dây Thắng (Streak) & Xếp Hạng Thủ Công Khi Bấm Nhầm (Manual Score & Streak Override)
* **Ý nghĩa sư phạm:** Trong giờ học thực tế, học sinh hoặc giáo viên rất dễ bấm nhầm: học sinh lỡ tay nhấp nhầm đáp án, giáo viên bấm nhầm nút cộng/trừ điểm hoặc chấm nhầm tổ, chuột bị double-click, v.v. Nếu hệ thống cứng nhắc không cho sửa, học sinh sẽ ức chế, tranh cãi, làm gián đoạn tiết học.
* **Quy tắc bắt buộc:**
  * Mọi chỉ số quyết định thứ hạng thi đua (Điểm số của tổ, Điểm cá nhân, Chuỗi thắng/dây streak, Số sao/huy hiệu) **BẮT BUỘC phải cho phép Giáo viên can thiệp chỉnh sửa nhanh chóng**.
  * **Hình thức can thiệp trực quan (Thống nhất 100% với Mục 1.12):**
    * **Sửa điểm trực tiếp tại chỗ (Inline `<input type="number">` — Không dùng `prompt()`, không icon `✏️`):** Giáo viên nhấp trực tiếp vào con số điểm/streak trên thẻ tổ để biến đổi ngay thành ô `<input type="number">` tại chỗ, tự động focus và bôi đen giá trị cũ; gõ số mới rồi nhấn `Enter` (hoặc nhấp ra ngoài) để lưu, nhấn `Esc` để hủy. **TUYỆT ĐỐI CẤM** nhồi nhét hàng loạt nút mini `+50`, `+100`, `-50`, `-100`, `Đặt lại sàn 1000đ` hoặc gắn icon `✏️` thừa thãi.
    * **Nút phạt ồn 1-chạm duy nhất (`🤫 -10%`):** Mỗi thẻ tổ chỉ bố trí duy nhất 1 nút phạt ồn trừ 10% điểm hiện tại kèm âm thanh cảnh báo, đọc tên tổ và Toast răn đe.
  * **Tự động tính toán lại và đồng bộ tức thì:**
    * Ngay sau khi can thiệp sửa giá trị: Hàm tính toán thứ hạng (`calculateRankings`) phải chạy lại ngay, tự động cập nhật lại danh hiệu (Quán quân, Đồng hạng, huy chương 🥇🥈🥉).
    * Tự động lưu giá trị mới vào `localStorage` ngay lập tức để bảo vệ dữ liệu nếu cúp điện.
    * Đồng bộ số liệu chính xác vào dữ liệu xuất file CSV cuối tiết.

### 18. Khung Kiến Trúc Sư Phạm & Thiết Kế Trải Nghiệm Học Sinh Tiểu Học (Universal Primary Pedagogy & UX - Khối 1 đến Khối 5)
Áp dụng cho 100% tiết học ở tất cả các chủ đề (Lý thuyết, Phần cứng, Luyện kỹ năng, Ứng dụng văn phòng, Lập trình Scratch, Đồ họa, An toàn số):

* **1. Khâu Khởi động & Tạo tâm thế (The Hook / Lead-in) — CẤM vào bài trực diện:**
  * **Mục đích:** Kích hoạt trí tò mò tự nhiên và tâm thế chủ động của học sinh trước khi tiếp cận tri thức mới.
  * **Quy chuẩn:** Mọi bài học bắt buộc khởi đầu bằng 1 tình huống có vấn đề trong đời sống, câu chuyện/nhân vật dẫn dắt, hình ảnh so sánh đối lập, câu đố gợi mở hoặc minigame ngắn để học sinh *tự khám phá và tự phát biểu mục tiêu bài học*. Cấm tuyệt đối mở đầu áp đặt một chiều: *"Hôm nay chúng ta học bài..."*.
* **2. Cầu nối Chuyển tiếp Sư phạm (Seamless Pedagogical Transitions):**
  * **Mục đích:** Đảm bảo tính mạch lạc, liền mạch và phát triển nhận thức tự nhiên của học sinh tiểu học.
  * **Quy chuẩn:** Giữa các chặng/hoạt động (từ Khám phá sang Luyện tập, từ Thao tác sang Vận dụng, từ Lý thuyết sang Thực hành), kịch bản slide và lời dẫn giáo viên bắt buộc có **câu nối mang tính nhân quả/logic sư phạm**. Tuyệt đối không chuyển slide đột ngột khiến học sinh bị hẫng và đứt mạch tư duy.
* **3. Nguyên lý Trực quan hóa Khái niệm & Kỹ năng (Concrete over Abstract):**
  * **Mục đích:** Phù hợp với đặc điểm tâm lý lứa tuổi tiểu học (giai đoạn tư duy thao tác cụ thể — Jean Piaget).
  * **Quy chuẩn:**
    * **Cấm:** Không dùng các thông số kỹ thuật khô khan, số đo cơ học trừu tượng, hay định nghĩa mang tính giáo điều hàn lâm.
    * **Giải pháp chuyển thể:**
      * *Khái niệm trừu tượng:* Cụ thể hóa bằng phép ẩn dụ đời sống quen thuộc (ví dụ: Thư mục như ngăn kéo tủ, Dung lượng như bình chứa nước, Thuật toán như công thức làm bánh, Mạng Internet như mạng lưới đường giao thông).
      * *Kỹ năng & Thao tác vật lý:* Cụ thể hóa bằng vật thể trực quan (thước đo cơ thể như sải tay/gang tay thay vì số đo cm; mã màu/nhãn dán thị giác trên phím và thiết bị thay vì chỉ gọi tên; làm mẫu trực quan hành vi đúng/sai để học sinh tự so sánh).
* **4. Nguyên tắc Kết hợp Đa phương tiện & Sách giáo khoa (Multimodal SGK Scaffolding):**
  * **Mục đích:** Khắc phục rào cản phòng máy (màn hình xa, lóa sáng) và rèn thói quen sử dụng tài liệu học tập chuẩn.
  * **Quy chuẩn:** Slide màn chiếu đóng vai trò trực quan hóa và gamification, không thay thế hoàn toàn SGK. Khi xuất hiện sơ đồ chi tiết, hình ảnh giải phẫu, văn bản dài hoặc bài thực hành: Slide luôn có badge đối chiếu rõ ràng: `📖 Xem Hình X - Trang Y (SGK)` để học sinh kết hợp nhịp nhàng giữa màn chiếu lớn và sách in trên bàn.
* **5. Tương tác 100% Không Đạo Cụ Vật Lý (Zero-Prop Physical Interaction):**
  * **Mục đích:** Triệt tiêu hoàn toàn mô hình thụ động "1 em được gọi trả lời, cả lớp ngồi nhìn/mất trật tự".
  * **Triết lý Zero-Effort (100% Web-based):**
    * **TUYỆT ĐỐI CẤM:** Không yêu cầu hay gợi ý giáo viên/học sinh mang vác chuẩn bị đạo cụ vật lý rườm rà (bông hoa xoay trắc nghiệm ABCD, bảng con, thẻ màu tín hiệu, phấn viết...). Toàn bộ giáo án vận hành trơn tru theo triết lý "Zero-Effort" (chỉ cần màn chiếu TV và máy tính).
    * **Cử chỉ Ký hiệu Tay (Hand Gestures & Body Language):**
      * **Chọn A - B - C - D:** Cả lớp cùng suy nghĩ và đồng loạt giơ **1 - 2 - 3 - 4 ngón tay** biểu quyết đáp án tương ứng.
      * **Đúng / Sai & Tán thành / Phản đối:** Giơ chéo hai tay tạo chữ **X** (Sai / Không đồng ý) hoặc vòng hai tay tạo chữ **O** (Đúng / Tán thành), làm biểu tượng Thả tim hoặc Giơ ngón cái (Like).
      * **Đồng loạt 100% động não:** Giáo viên chỉ mất 2 giây quét mắt quanh phòng máy là nắm bắt chính xác mức độ hiểu bài của toàn thể học sinh (Formative Assessment) mà không tốn công phát/thu/dọn dẹp đạo cụ.
    * **Kết hợp Gacha Màn Hình Lớn:** Sau khi cả lớp biểu quyết bằng cử chỉ tay, giáo viên bấm nút Gacha bốc 1 em lên chốt đáp án trên máy.
* **6. Nghệ thuật Khẩu lệnh Sư phạm Dứt khoát (Decisive Classroom Directives):**
  * **Mục đích:** Thiết lập kỷ luật tích cực và sự tập trung cao độ trong phòng máy.
  * **Quy chuẩn:** Giáo viên là người làm chủ và điều phối nhịp độ. Khẩu lệnh đưa ra phải ngắn gọn, mang tính định hướng hành động dứt khoát (*"Hành động + Đối tượng + Thời điểm"*). Tuyệt đối tránh các câu hỏi đuôi do dự, hỏi ngược nước đôi ("phải không?"). Nội dung hiển thị trên slide phải là các câu khẳng định chuẩn xác, truyền cảm hứng.
* **7. Không Đếm Ngược / Trừ Điểm Tốc Độ Khi Vừa Làm Vừa Học Thao Tác:**
  * **Phạm vi áp dụng:** Các chặng thực hành làm quen thao tác phần mềm mới (Word, PowerPoint, Scratch... đặc biệt ở Khối 3–4).
  * **Quy chuẩn:** Khi học sinh đang ở giai đoạn **vừa làm vừa học thao tác**, **TUYỆT ĐỐI KHÔNG** đặt đồng hồ đếm ngược hay trừ điểm theo thời gian ở các chặng thực hành (chỉ dùng cơ chế tính điểm tốc độ ở các đấu trường thuần túy khi học sinh đã thành thạo kỹ năng). Điểm thưởng từng chặng nên cố định để học sinh bình tĩnh thực hiện đúng quy trình.

### 19. Quy Chuẩn Dàn Dựng Bàn Phím Máy Tính Ảo Chuẩn Công Thái Học (Realistic ANSI Keyboard Layout)
* **Phạm vi áp dụng:** Bất kỳ bài học nào (đặc biệt Khối 1, 2, 3 làm quen bàn phím, gõ 10 ngón, nhận diện các hàng phím) hoặc mini-game luyện gõ phím có giao diện bàn phím mô phỏng trên HTML/CSS.
* **1. ĐÚNG CHUẨN ĐỘ THỤT HÀNG THỰC TẾ (Standard Key Staggering):**
  * TUYỆT ĐỐI CẤM xếp các phím thẳng tưng như bảng tính Excel hoặc lộn xộn khiến học sinh hiểu sai cấu tạo bàn phím thật.
  * Các hàng phím BẮT BUỘC phải thụt lùi chuẩn xác theo công thái học bàn phím vật lý tiêu chuẩn (ANSI):
    * **Hàng 1 (Hàng phím số):** Bắt đầu bằng `~`, `1` đến `0`, `-`, `=`, kết thúc bằng phím `Backspace` rộng ($2\text{U}$).
    * **Hàng 2 (Hàng phím chữ trên - QWERTY):** Bắt đầu bằng phím `Tab` rộng ($1.5\text{U}$) $\rightarrow$ đẩy phím `Q` **thụt vào trong** so với phím `1`.
    * **Hàng 3 (Hàng phím cơ sở - Home Row ASDF):** Bắt đầu bằng phím `Caps Lock` rộng ($1.75\text{U}$) $\rightarrow$ đẩy phím `A` **thụt sâu hơn** phím `Q`. Phím `Enter` lớn ($2.25\text{U}$) ở cuối hàng.
    * **Hàng 4 (Hàng phím chữ dưới - Bottom Row ZXCV):** Bắt đầu bằng phím `Shift Trái` rộng ($2.25\text{U}$) $\rightarrow$ đẩy phím `Z` **thụt sâu hơn** phím `A`. Phím `Shift Phải` lớn ($2.75\text{U}$) ở cuối hàng.
    * **Hàng 5 (Hàng phím chức năng đáy - Spacebar):** Bắt đầu bằng `Ctrl` ($1.25\text{U}$), `Win` ($1.25\text{U}$), `Alt` ($1.25\text{U}$), phím `Space` dài ở giữa ($6.25\text{U}$), khép lại bằng `Alt`, `Win`, `Menu`, `Ctrl`.
* **2. CANH ĐỀU TUYỆT ĐỐI 2 BÊN MÉP (Justified Flat Edges - 100% Width):**
  * **CẤM:** Không được để mép ngoài của các hàng phím thò thụt, lồi lõm xộc xệch kỳ lạ.
  * **Quy chuẩn CSS:** Mỗi hàng phím (`.kb-row`) phải có tổng tỷ lệ phím tương đương chính xác 15 units ($15\text{U}$) và luôn chiếm trọn `width: 100%` (dùng Flexbox với `flex: var(--u, 1)` hoặc CSS Grid tỷ lệ). Mép trái thẳng tắp và mép phải phẳng tắp 100%!

### 20. Quy Chuẩn Nút Hamburger (`☰`) & Điều Khiển Sidebar / Menu: Nút Vuông Độc Lập Ở Cạnh Trên Bên Trái
* **Bối cảnh & Ý nghĩa sư phạm trên màn chiếu TV:**
  * Màn hình TV và máy chiếu tại các phòng máy tiểu học thường có chiều cao và tỷ lệ hiển thị giới hạn (16:9 hoặc độ phân giải 1366x768 / 1920x1080). Ưu tiên số một của giao diện là **dành 100% diện tích cho sân khấu bài giảng**, giúp cỡ chữ nội dung luôn đạt độ lớn tối ưu ($\ge 1.3\text{rem} - 1.6\text{rem}$), hình ảnh trực quan rõ nét để học sinh ngồi ở cuối lớp (khoảng cách 8–10m) nhìn rõ và tập trung hoàn toàn.
  * Việc ghim cố định các thanh công cụ điều khiển hoặc sidebar có thể làm chật chội sân khấu và gây phân tâm thị giác cho học sinh. Vì vậy, hệ thống cho phép ẩn/hiện Sidebar hoặc Menu công cụ bằng Nút Hamburger.
* **Quy chuẩn Thiết Kế Nút Hamburger Chuẩn Mực:**
  * **1. Nút Vuông Độc Lập (Không Chữ):**
    * Nút Hamburger BẮT BUỘC là một **nút vuông đơn lẻ (Square button tỷ lệ 1:1, kích thước $44\text{px} \times 44\text{px}$ hoặc $48\text{px} \times 48\text{px}$)**, bo góc nhẹ ($8\text{px} - 10\text{px}$).
    * **TUYỆT ĐỐI KHÔNG có chữ:** Chỉ hiển thị icon duy nhất (`☰` khi đang đóng, `◀` hoặc `✕` khi đang mở). TUYỆT ĐỐI CẤM gắn thêm chữ rườm rà như *"Ẩn Sidebar"*, *"Hiện Bảng Điểm"*, *"Menu Giáo Viên"*...
  * **2. Luôn Hiển Thị Cố Định Ở Cạnh Trên Bên Trái:**
    * Nút ghim cố định ở góc trên bên trái màn hình (`position: fixed; top: 12px - 14px; left: 12px - 14px; z-index: 100020;`, luôn nổi trên overlay drawer; riêng Khối 3 có Sidebar bên phải thì đặt nút vuông cố định góc trên bên phải tương ứng để không lệch trục đóng mở).
    * **TUYỆT ĐỐI CẤM lồng nút vào container hay thanh khác:** Không được nhét nút này vào bên trong thanh `header-topbar`, thanh header, thanh tab hay bất kỳ khung chứa nào. Nút phải đứng độc lập ở góc màn hình.
  * **3. Nút Điều Khiển Duy Nhất (Single Master Toggle) — TUYỆT ĐỐI CẤM Nút Ẩn Riêng Trong Sidebar:**
    * Nút vuông cạnh trên bên trái chính là **công tắc duy nhất** để điều khiển trạng thái mở/đóng của Sidebar:
      * Khi Sidebar đang mở: Nhấn nút vuông này → Sidebar thu gọn/ẩn về bên trái (icon đổi thành `☰`).
      * Khi Sidebar đang ẩn: Nhấn nút vuông này → Sidebar trượt/mở ra (icon đổi thành `◀` hoặc `✕`).
    * **CẤM sinh thêm nút ẩn/thu gọn riêng bên trong Sidebar:** Không tạo nút *"◀ Thu gọn"* hay nút đóng riêng bên trong header của Sidebar gây thừa thãi lặp lại.
  * **4. Trải nghiệm mượt mà & Không đè phần tử:**
    * Khi Sidebar mở: Header của Sidebar có phần đệm lề trái (`padding-left: 52px - 54px`) để tiêu đề Sidebar đứng ngay cạnh nút vuông mà không bị đè lên nhau.
    * Khi Sidebar đóng: Thanh topbar (hoặc nội dung slide bên phải) tự động đệm lề trái (`padding-left: 60px - 64px`) để các huy hiệu/nội dung không bị nút vuông che khuất.
  * **Benchmark tham khảo:** Chuẩn Tiết 11 Khối 5 (`khoi-5/tiet-11/index.html`) với `.btn-hamburger-toggle` cố định top-left, tự động co giãn không gian trình chiếu.

### 21. Quy Chuẩn Luồng Giảng Dạy Tương Tác: Lên Lần Lượt Từng Em Trên Bảng — CẤM "Chấm Hàng Loạt"
* **Bản chất tiết học tương tác tiểu học:** 
  * Tiết dạy trên màn chiếu TV / bảng tương tác vận hành theo mô hình: **Giáo viên gọi lần lượt từng em học sinh lên bảng** (thông qua dropdown chọn tên hoặc bốc thăm ngẫu nhiên bằng Gacha) để trực tiếp thao tác, trả lời câu hỏi, giải quyết tình huống săn bug, hoặc tương tác với phần mềm.
* **TUYỆT ĐỐI CẤM chức năng "Chấm Hàng Loạt" thủ công (Batch Auto-grader) ở chế độ `legacy`:**
  * Không bao giờ thêm các tính năng như nộp file zip, upload hàng loạt 35 file docx/pptx của cả lớp lên máy giáo viên để chấm đồng loạt trên slide bài giảng (`legacy`).
  * Quy tắc này **không mâu thuẫn với `TeamHub`**: trong mô hình phòng máy `TeamHub`, mỗi máy học sinh tự chấm cục bộ (`Local Grade`) ngay trên trình duyệt của mình rồi chỉ đẩy dữ liệu JSON kết quả gọn nhẹ (`Auto-Sync`) về Bảng Chiếu Live trên máy Giáo viên.

### 22. Quy Chuẩn Vấn Đáp Quy Trình Thao Tác (Khám Phá): Show Bước Lộn Xộn & Chọn Thứ Tự Trắc Nghiệm
* **Bản chất tâm lý & Sư phạm:** Học sinh tiểu học chưa có khả năng diễn đạt lưu loát từng bước thao tác kỹ thuật dài dòng. Nếu bắt học sinh đứng lên trả lời miệng hoặc học vẹt 4 bước thực hiện, các em sẽ lúng túng, ngập ngừng, làm chùng không khí lớp học.
* **Quy chuẩn Trắc nghiệm Sắp xếp Thứ tự (Scrambled Steps):**
  * Đối với các câu hỏi khám phá quy trình/thao tác (ví dụ 3–4 bước thao tác trên phần mềm):
  * **1. Hiển thị các bước xáo trộn (Scrambled Cards):** Chiếu 4 thẻ bước lộn xộn, đánh mã `(A), (B), (C), (D)`.
  * **2. Gọi học sinh đứng lên chọn thứ tự:** Giáo viên dùng ô chọn học sinh + nút Gacha `🎲` để gọi một em đứng lên lựa chọn.
  * **3. Cung cấp 4 phương án trắc nghiệm thứ tự:** Các phương án thứ tự to rõ (ví dụ: `1️⃣ (A) → (B) → (D) → (C)`, `2️⃣ (B) → (D) → (C) → (A)`...).
  * **4. Nhấp chọn & Phản hồi trực quan:** Giáo viên hoặc học sinh nhấp vào phương án được chọn → Nút đổi màu (Xanh nếu đúng, Đỏ nếu sai), phát âm thanh khen thưởng `playWin()` / `playFail()`, hiển thị lời giải thích sư phạm cốt lõi (nhấn mạnh thao tác nào luôn phải làm đầu tiên, ví dụ: *Luôn chọn bôi đen trước!*) và tự động ghi nhận Telemetry (T / H) cho học sinh.

### 23. Quy Chuẩn Tinh Lọc Giao Diện (Zero-Clutter UI Copy), Chống Lỗi Scrollbar Bóp Nghẹt Element & Bố Cục 2 Cột Cố Định (1/3 — 2/3)
* **1. Triết Lý Zero-Clutter UI Copy — Slide Bài Giảng Không Phải Sách Hướng Dẫn Kỹ Thuật:**
  * **Đặc thù màn chiếu lớp học:** Màn hình TV/máy chiếu phòng máy tiểu học được quan sát từ cự ly xa (8–10m). Giao diện slide phải **thoáng đãng, tinh gọn tối đa, các khối hành động to rõ**, tuyệt đối **KHÔNG nhồi nhét các đoạn văn mô tả lê thê, chú thích trong ngoặc đơn, nhãn thừa thãi hay câu chữ hướng dẫn kỹ thuật dài dòng**.
  * **Các quy tắc cắt bỏ bắt buộc:**
    * **Không giải thích cơ chế ngầm:** Tuyệt đối không ghi các câu giải thích cách vận hành code của hệ thống (ví dụ: *"Mảnh ghép cùng loại sẽ tự động đá nhau ra"*, *"(Tiêu đề + Đoạn văn + Ảnh + Bonus)"*, *"⏱️ Đếm ngược 1 phút trên thanh đỉnh..."*). Giáo viên hướng dẫn ngắn gọn bằng lời và học sinh tự ngầm hiểu khi thao tác thực tế.
    * **Không dùng nhãn thừa khi đã có Placeholder:** Khi ô nhập liệu `<input>` đã có `placeholder="..."` rõ nghĩa (ví dụ `placeholder="Đặt tên bộ đề..."`), **TUYỆT ĐỐI KHÔNG thêm thẻ nhãn `<label>` đặt tên bên trên** gây chật chội chiều dọc.
    * **Không đặt tiêu đề chú thích kiểu nhật ký:** Tuyệt đối không ghi các tiêu đề thừa như *"📋 CÁC MẢNH GHÉP YÊU CẦU ĐÃ CHỌN:"*. Chỉ cần tiêu đề khối ngắn gọn (`Bộ Đề Tổ X`) hoặc khung thẻ trực quan.
    * **Banner khóa / Trạng thái tối giản:** Khi khu vực bị khóa hoặc chờ sẵn sàng, chỉ hiển thị biểu tượng lớn (`🔒` hoặc `✅`) + 1 dòng khẩu lệnh ngắn gọn, dứt khoát (Ví dụ: `🔒 BẤM "▶ SẴN SÀNG" ĐỂ MỞ KHO CHỌN ĐỀ (1 PHÚT)`), tuyệt đối không viết cả đoạn văn giải thích lý do dài dòng.
* **2. Quy Chuẩn Thanh Điều Khiển / Toolbar — Chống Lỗi Scrollbar Bóp Nghẹt Element:**
  * **Nguyên nhân bug chí mạng trên Windows Chrome:** Thuộc tính `overflow-x: auto` hoặc `overflow: hidden` khi đặt trên các thanh toolbar/tab bar có padding hẹp kết hợp với thanh cuộn mặc định 17px của Windows sẽ **cướp mất không gian bên trong**, làm thụt hơn một nửa chiều cao thực tế của thanh bar và **chém cụt ngang thân các nút bấm**. Nếu thanh bar còn đặt `position: sticky; top: X` tính toán lệch chiều cao thanh đỉnh sẽ bị chui tọt dưới mép thanh đỉnh.
  * **Quy tắc thiết kế thanh điều khiển chuẩn mực:**
    * **Hợp nhất thành 1 Panel duy nhất (Unified Panel):** Tuyệt đối không xếp chồng 2–3 thanh ngang rời rạc (thanh chọn tổ riêng, thanh gọi học sinh riêng, thanh nút hành động riêng) làm nuốt trọn không gian chiều dọc. Gom toàn bộ vào **1 thanh điều khiển duy nhất (`.builder-unified-panel`)** phân thành cụm trái (chọn tổ) và cụm phải (học sinh + nút sẵn sàng/xong).
    * **Luôn đặt `overflow: visible;`:** Thiết lập `min-height: 54px - 58px; padding: 10px 16px; overflow: visible; flex-wrap: wrap;`. **Tuyệt đối không để scrollbar xuất hiện làm bóp méo nút bấm.** Mọi nút bấm và dropdown phải hiển thị 100% nguyên vẹn, sắc nét.
* **3. Quy Chuẩn Bố Cục 2 Cột Tỉ Lệ Vàng (1/3 — 2/3) & CẤM Gộp Cột Bằng Media Query Trên Slide Màn Chiếu TV:**
  * **Phạm vi áp dụng:** Quy tắc này **chỉ áp dụng cho màn chiếu TV (`legacy` / `teacher`)**. Ở chế độ PC học sinh (`role === 'team'`, `Student Shell` — Mục 25), hệ thống **được phép dùng bố cục 1 cột linh hoạt** (tận dụng `92–95%` chiều rộng khi toàn màn hình và tự co gọn khi chia đôi màn hình `Win + ⬅️ / ➡️`).
  * **Tỉ lệ vàng 1/3 — 2/3 cho màn hình chia đôi trên màn chiếu TV:** Đối với màn hình xưởng thiết kế/làm bài gồm 1 bên là Khay bài làm của tổ và 1 bên là Kho tài nguyên/Mảnh ghép chung:
    * **Cột trái (Khay làm bài / Bộ đề):** Chiếm **1/3** (`grid-template-columns: 1fr 2fr;` hoặc `~33%`).
    * **Cột phải (Kho mảnh ghép / Lưới thẻ):** Chiếm **2/3** (`~67%`).
  * **TUYỆT ĐỐI CẤM dùng Media Query gộp thành 1 cột dọc (`grid-template-columns: 1fr`) trên màn chiếu TV:**
    * Màn hình laptop giáo viên và TV phòng máy thường có độ phân giải 1366x768 hoặc 1280x720 (stage còn khoảng 900px – 1000px sau khi trừ sidebar 350px).
    * Nếu đặt `@media (max-width: 1200px) { grid-template-columns: 1fr; }`, giao diện sẽ tự động sập thành 1 cột dọc dài lê thê > 1400px, ép người dùng phải cuộn lên cuộn xuống liên tục và phá nát bố cục quan sát.
    * Bố cục 2 cột song song 1/3 — 2/3 trên màn chiếu TV **phải được duy trì cố định trên mọi độ phân giải màn chiếu**!

### 24. Quy Chuẩn Phòng Máy Tổng Quát (`TeamHub`: Chấm Local Mọi Dạng Bài → Chiếu Live → GV Xuất CSV), Cổng Vào (`vao/index.html`) & Rà Soát Slide 6–7 (`review-export.js`) (Áp Dụng Toàn Repo 100% Tiết Dạy)
* **1. Định nghĩa lại `TeamHub` là lớp đồng bộ kết quả tổng quát (Transport Layer):**
  * **TUYỆT ĐỐI KHÔNG đóng khung `TeamHub` vào riêng bài nộp file Word/PowerPoint.**
  * Cơ chế chuẩn áp dụng cho **100% các dạng hoạt động** (trắc nghiệm, ghép chuột, luyện gõ phím WPM/Telex, Visual Novel/tình huống, trò chơi tương tác, và thực hành Office `.docx`/`.pptx`):
    **Trình duyệt máy học sinh chấm cục bộ (`Local Grade`) → Tự động gửi JSON kết quả (`Auto-Sync`) về máy Giáo viên → Máy Giáo viên chiếu bảng Live chung cho cả lớp quan sát → Chỉ máy Giáo viên rà soát (Slide 6–7) và xuất CSV lên Google Drive.**
  * Luồng chuẩn mang tên **`Local Grade → Auto-Sync`** (chỉ riêng bài thực hành Office mới có thêm bước kéo thả tệp `.docx`/`.pptx` vào `OoxmlCore.setupOfficeDropzone`).
* **2. Kiến trúc V3 — Tách Bạch 2 Role (`Giáo viên` vs `Học sinh`) & 2 Mode Dạy Học (`1 TV` vs `Phòng máy Hybrid`):**
  * **Tách hẳn 2 Cổng & 2 Trang độc lập (Triệt tiêu rò rỉ UI/đáp án GV sang máy HS):**
    * **Cổng Giáo Viên (`gv/index.html` + `shared/js/lesson-catalog.js`):** Bảng điều phối (KHÔNG dùng PIN — chỉ 1 nút xác nhận “Vào Cổng Điều Hành” kèm ghi nhớ Laptop GV) cho GV chọn nhanh Lớp (48 lớp) + Chế độ dạy (`📺 1 Laptop + 1 TV` hoặc `💻 Dạy trên Phòng máy`) + Danh sách 55 tiết đã phát hành (chặn 100% mở nhầm thư mục 0KB).
    * **Trang Giáo Viên (`khoi-X/tiet-YY/index.html`):** Màn Setup chỉ hiển thị 2 Mode dạy dành cho GV (`1 Laptop + 1 TV` và `Dạy trên Phòng máy`), tích hợp **Chốt chặn đảo ngược (`Inverted Teacher-Lock Guard`)**: mặc định MỌI máy chưa mở khóa thiết bị Giáo viên (`!isTeacherUnlocked()`, kể cả máy HS vừa cài lại Windows có `localStorage` trắng tinh) khi mở `index.html` đều hiện màn chọn 1 chạm: nút xanh chuyển hướng về `hoc-sinh.html` + nút `👩‍🏫 Tôi là Giáo viên` (kèm `☑️ Ghi nhớ Laptop/TV Giáo viên`). **Đã bỏ hoàn toàn mã PIN** — không thêm lại ô nhập PIN ở bất kỳ đâu.
    * **Cổng Học Sinh (`vao/index.html`) & Trang Học Sinh Độc Lập (`khoi-X/tiet-YY/hoc-sinh.html` + `shared/js/student-shell.js`):** Học sinh vào từ `/vao/` sẽ đi thẳng vào `hoc-sinh.html` (dùng chung dữ liệu `quests.js`, nhẹ tênh, **không nạp bất kỳ code/DOM/đáp án nào của Giáo viên**; các tiết cũ chưa tách `hoc-sinh.html` vẫn tương thích lùi qua `?role=team`). Khung nhập mã tiết thủ công trên `/vao/` bắt buộc kèm chọn Lớp và kiểm tra `LessonCatalog`.
  * **Luồng Giáo Viên Hybrid trong `Mode Phòng máy` (`mode = 'lab'` / `role = 'teacher'`):**
    * Tự động phát cổng `/vao/` (`publishActiveRoomToPortal`) ngay khi GV bấm vào tiết học (và tự cập nhật khi GV đổi lớp).
    * **Kết hợp linh hoạt (Hybrid):** Các chặng chung trên TV (Khởi động, Ghi bài, Vòng quay / Chốt kiến thức 5 phút cuối) vẫn cho phép GV gọi Gacha và cộng điểm Tổ cả lớp như bình thường; riêng **chặng Thực hành chính** mặc định bật công tắc **`👁️ Làm mẫu: BẬT`** (`TeamHub.isPracticeDemoActive()`, không đòi chọn HS và không cộng điểm/log ảo vào Tổ, có thể gạt sang `🎯 Chấm trên TV` bất cứ lúc nào) kết hợp **`📡 Bảng Đua Live`** chiếu to ở cự ly 8–10m.
  * **Kiến Trúc Phi Số Máy (`Zero-PC-Number V3.1`) — Định Danh Theo `Tổ + Nhóm Tên HS` (`GRP-TX-HASH`) & Gộp Điểm Tổ Công Bằng:**
    * **TUYỆT ĐỐI KHÔNG bắt học sinh chọn `Số máy` (`Máy 01..35`)** (vì thực tế phòng máy không dán số, máy hay hư/cài lại Win và số lượng máy sống thất thường). Mọi máy con hoàn toàn stateless (`Zero-Config`), cài lại Windows xong chỉ cần mở `/vao/` là chạy ngay nhờ `DEFAULT_CONFIG.GAS_URL` nhúng cứng trong `shared/js/team-hub.js`.
    * **Chỉ 2 chạm khi vào bài:** Học sinh chạm chọn **`Tổ 1..6`** (`teamName`) và **Thẻ tên các bạn đang ngồi chung máy** (`members`).
    * **Mã Nhóm Tất Định (`buildDeterministicGroupId` / `stationType: 'group'`):** Hệ thống chuẩn hóa & sắp xếp A–Z tên các thành viên để băm ra khóa `GRP-T{n}-{HASH10}` cùng tên hiển thị gọn (`buildGroupStationName`, VD: `Minh Khôi, Bảo Ngọc`). Hai máy cùng Tổ khác học sinh sẽ có 2 mã khác nhau (0 ghi đè); khi máy bị treo/sập phải đổi sang máy khác, chọn lại đúng Tổ & Tên sẽ ra **đúng mã `GRP` cũ**, tự động gọi `fetchCloudStationProgress` (`onCloudResume`) để kéo lại tiến độ đã đồng bộ từ Google Sheets và nộp nối tiếp lên đúng dòng cũ (không sinh dòng rác 0 điểm).
    * **Gộp Điểm Tổ Công Bằng, Bỏ Qua Dòng Nhầm & Luân Phiên Cầm Chuột:**
      * Khi nạp Live (`TeamHub.applyLiveSubmissions`), hệ thống **gộp điểm thực hành về đúng `Tổ 1..6` theo trung bình cộng các nhóm hợp lệ của Tổ đó** (công bằng dù Tổ ít máy phải ghép 3–4 HS/máy so với Tổ nhiều máy, bảo toàn 100% điểm TV & phạt ồn `manualOffset`), đồng thời ghi nhận TT27/nhật ký cho **100% thành viên ngồi chung máy**.
      * Trên `📡 Bảng Đua Live`, GV có nút **`🙈 Bỏ qua`** cạnh từng nhóm (và nút **`Hiện lại`**) để loại ngay các dòng máy hỏng đổi ghép nhóm hoặc HS bấm nhầm tên khỏi phép tính `Xu TB` của Tổ.
      * Trên `StudentShell`, khi nhóm có `>= 2` bạn ngồi chung máy, hiển thị **danh sách thả xuống (`<select>`) chọn người cầm chuột** (**`🖱️ Cầm chuột: [Tên bạn ▾]`** nổi bật màu vàng/cam) **ngay trên thanh trạng thái đỉnh (~48px)** để các em tự chọn linh hoạt (không ép luân phiên cứng) và ghi nhận đúng `performer` khi nộp bài.
    * **Chuẩn Payload kết quả chung & Bảng Chiếu Live (`getStageItems` / `TeamHub` Payload):**
      ```javascript
      {
        activityType: 'mouse' | 'typing' | 'quiz' | 'story' | 'office_file',
        teamName: 'Tổ 1' .. 'Tổ 6',
        progress: { done, total },
        score,
        summaryMetric, // Chuỗi ngắn tự thích ứng, VD: "46 WPM • 95%", "8/10 câu", "3/4 bước ✅"
        passed,
        items: [{ id, label, shortLabel, performer, teamName, done, passed, score, note }]
      }
      ```
    * **Quy tắc kích hoạt `Auto-Sync` (chống nghẽn Google Apps Script khi 20–35 máy nộp cùng lúc):** Không bắn request theo từng cú click/phím lẻ; lưu liên tục `localStorage` và tự động đồng bộ (`pendingResubmit` + debounce + retry, **gửi cả Đạt lẫn Chưa đạt**) tại mỗi mốc chốt chặng hoặc ngay sau khi chấm tệp Office.
    * **Sạch sẽ tuyệt đối trên máy học sinh:** Không nút nộp thủ công ở sidebar, **không hiển thị nút/link tải `.csv` dự phòng trước mặt học sinh**, không bắt chọn lại `<select>` tên ở từng chặng.
* **3. Nạp bài Live & Bảo toàn điểm chỉnh tay (`TeamHub.applyLiveSubmissions` & `recordManualOffset`):**
  * Gọi hàm dùng chung `TeamHub.applyLiveSubmissions(state, items, opts)` thay vì viết lại trong HTML từng bài.
  * Mọi thao tác phạt ồn (`-10%`) hoặc chỉnh điểm tay (Sidebar / Slide 7) phải gọi `TeamHub.recordManualOffset(state, teamName, delta)` để công thức `startingScore + liveScore + manualOffset` không làm mất điểm phạt/thưởng khi GV nạp Live lại.
* **4. Slide 6–7 Rà Soát TT27/SMAS & Xuất CSV (`shared/js/review-export.js`):**
  * Chỉ máy Giáo viên thực hiện khâu tổng kết: nhúng `../../shared/js/review-export.js` và dùng `ReviewExport.createController(...)` cho **Slide 6 (Bảng vàng đồng hạng)**, **Slide 7 (Chỉnh điểm Tổ/Máy, lọc/tìm HS, pills `T / H / C / Chưa`, sửa tay nhận xét `SMAS`, tính lại theo Nhật ký)** và **Xuất CSV Multi-Section** qua `window.uploadCsvToDrive` + `LessonExport.buildFileName` (hỗ trợ `demonConfig` cho Khối 5).
* **5. Dropzone, Khóa Chống Spam Tải Tệp & Hướng Dẫn Tệp Office Tách Đôi Đúng Thời Điểm (Riêng Bài Thực Hành Office):**
  * Thống nhất dùng `window.OoxmlCore.setupOfficeDropzone(...)` cho mọi vùng kéo thả `.docx`/`.pptx`.
  * Mọi nút tải tệp thực hành / ảnh mẫu cho HS BẮT BUỘC có **khóa chống bấm liên tiếp** (disable ngắn ~3–5 giây chống tải trùng `(1), (2)...`), sau đó đổi sang trạng thái `"✅ Đã tải vào Downloads"` kèm link phụ nhỏ `"Tải lại nếu lỡ xóa"`. Với bài sửa nối tiếp trên cùng 1 tệp Word/PPT, từ Bước 2 trở đi ẩn/thu gọn nút tải file gốc để HS không tải đè mất bài.
  * **Tách đôi hướng dẫn tệp Office theo đúng trình tự thao tác (CẤM gộp cả 3 bước thành khối dài ngay dưới nút tải):**
    * **Ngay dưới nút `1. Tải bài về máy`:** Chỉ ghi đúng **1 dòng ngắn**: `Mở tệp vừa tải → bấm nút vàng [Enable Editing] (nếu có).`
    * **Ngay trong khung nộp/kiểm tra tệp `.docx`/`.pptx` ở dưới cùng:** Mới hiển thị hướng dẫn: `Bấm [Ctrl + S] trong Word/PowerPoint → Chọn hoặc kéo tệp ở mục [Downloads] vào đây.`
* **6. Bộ DOM Hooks Chuẩn Cho `TeamHub` & `ReviewExport` (Áp Dụng Toàn Bộ Tiết Dạy):**
  * **Setup:** `#setup-screen` (`.setup-card` hoặc `.setup-box`), `#classSel`, `#teamCountSel`, `#startScoreInput`, `.btn-start-lesson`.
  * **Workspace & Nav:** `.top-nav`, `.top-lesson-meta`, `.nav-tabs`, `.nav-tab[data-slide="6"]`, `.nav-tab[data-slide="7"]`, Sidebar `#sidebarPanel` hoặc `#sidebar`.
  * **Slide 6–7:** `#winnerBanner`, `#leaderboardList`, `#btn-slide6-export`, `#btn-slide6-review`, `#reviewTeamsGrid`, `#reviewStudentStats`, `#reviewSearchInput`, `.review-filter-btn[data-rfilter]`, `#reviewStudentsTbody`.
* **7. Ngoại Lệ Tiết Thuần Lý Thuyết — Chỉ Dạy 1 Laptop + 1 TV (`tvOnly`):**
  * **Khi nào được dùng:** Tiết **không có thao tác thực hành nào để HS tự làm trên PC** (toàn bộ hoạt động là vấn đáp / giơ ngón tay / chọn phương án chung trên TV, ví dụ Khối 3 Tiết 14). Mở phòng máy cho loại tiết này chỉ sinh dữ liệu rác và bắt HS chạy nguyên trang GV.
  * **Cách khai báo (bắt buộc cả 2 chỗ):** (1) Thêm `tvOnly: true` vào mục tiết trong `shared/js/lesson-catalog.js`; (2) Gọi `TeamHub.mountSetup({ ..., tvOnly: true })` trong `index.html` của tiết.
  * **Hệ quả tự động:** Màn Setup chỉ còn nhãn `📺 Tiết lý thuyết: dạy 1 Laptop + 1 TV` (ẩn nút `💻 Dạy trên Phòng máy`, link xem bản HS, màn chặn máy HS); `?mode=lab` / `?role=team` bị ép về `legacy`; Cổng `/gv/` chỉ hiện nút `📺 Dạy 1 TV` + nhãn `📺 Chỉ dạy TV`; Cổng `/vao/` từ chối mã tiết và báo HS không cần vào máy; không phát cổng `/vao/`.
  * **Vẫn giữ nguyên:** Nhúng `team-hub.js` + `review-export.js`, Slide 6–7 Rà soát TT27/SMAS & Xuất CSV. **KHÔNG** gọi `TeamHub.initRuntime`, không viết `getStageItems` / `applyLiveSubmissions` / nhánh `role === 'team'` trong tiết `tvOnly`, không tạo `hoc-sinh.html`.
  * Khi tiết được bổ sung hoạt động thực hành trên PC thì phải gỡ `tvOnly` và áp dụng lại đầy đủ quy chuẩn Phòng máy ở trên.

### 25. Quy Chuẩn UI Tự Học Cho Học Sinh Trên PC (`vao/index.html` & `hoc-sinh.html` / `Student Shell` — Áp Dụng Toàn Repo 100% Tiết Dạy)
* **Phong cách chung (`Linear Guided + Tactile Flat` cho HS Tiểu học):**
  * **Mục tiêu cốt lõi:** Học sinh lớp 3–4–5 tự nhìn vào là biết thao tác, tự đọc hiểu bài và tự làm được mà không cần hỏi thầy. Giữ nguyên bộ "đồ chơi" đầy đủ (Đấu giá, Cổ đông, Chấm chéo, Phe Quỷ, Gacha, Vòng Quay, Bảng vàng) cho chế độ TV của GV; khi chạy trên PC học sinh (`role === 'team'` / `hoc-sinh.html`) tách sang **Vỏ Học Sinh tối giản**.
  * **Nút bấm vật lý (`Tactile Affordance`):** Mọi nút hành động chính/phụ của học sinh đều phải nhìn rõ là bấm được — **chiều cao tối thiểu `48px`**, bo góc `14–16px`, viền rõ, bóng đổ đáy `4–5px` lún xuống khi `:active`; khoảng cách giữa 2 nút **`>= 16px`** để tránh bấm trượt chuột.
  * **Cỡ chữ & Đọc lướt:** Nội dung hướng dẫn/checklist trên máy học sinh **tối thiểu `16px–17px`** (Khối 1–2 **`>= 18px`**), `line-height >= 1.5`, độ tương phản cao. **CẤM** viết một chuỗi nhiều dấu mũi tên dài dính chùm trong cùng một dòng; phải tách dòng ngắn, in đậm động từ hành động và đóng khung nổi bật phím tắt (`Ctrl + X`, `Ctrl + V`, `Ctrl + S`) hoặc từ khóa cần tìm.
* **1. Quy chuẩn tối giản cho Cổng vào (`vao/index.html`) & Xóa "cửa ải hành chính":**
  * **Cổng vào (`vao/index.html`):**
    * Đưa **Tên bài học và thẻ Lớp** lên làm trọng tâm lớn nhất (`24–28px`); bỏ tiêu đề phụ dư thừa (*"Cổng Vào Tiết Học"*), bỏ câu giải thích dài dòng, bỏ đồng hồ giây và bỏ các nhãn giải thích phủ định (*"Không cần số máy"*).
    * Khi đã phát hiện tiết học đang mở: **Ẩn hoàn toàn nút `Kiểm tra lại`** (chỉ hiện nút này ở trạng thái chưa thấy tiết học).
    * Đưa phần **`Nhập mã tiết thủ công`** ra ngoài thẻ chính dưới dạng liên kết nhỏ mờ ở chân trang (dành cho GV xử lý khi mạng lỗi).
    * Nút vào học chính dùng chuẩn Tactile cao **`>= 60px`**, nhãn trực diện **`BẮT ĐẦU HỌC ➔`**.
  * **Cửa vào bài (`hoc-sinh.html`):** **Tuyệt đối không hiển thị màn Setup của GV**, không hiện `Cài Link Thu Bài`, `Điểm sàn` hay `Dọn dữ liệu máy`. Màn vào cửa chỉ còn đúng 2 bước chạm (TUYỆT ĐỐI không hỏi `Số máy`): (1) Chạm chọn **`Tổ 1..6`**, (2) Chạm chọn nhanh thẻ tên 1 chạm của các bạn ngồi chung máy; nút **`🚀 VÀO LÀM BÀI NGAY`** nằm trung tâm duy nhất.
* **2. Chống Xếp Chồng Tầng Banner, Thanh Trạng Thái Đỉnh (~48px) & Tối Ưu Chia Đôi Màn Hình:**
  * **Xóa bỏ hoàn toàn Sidebar (`310–355px`) và thanh 5–7 tab slide** khi ở chế độ học sinh; vào thẳng khu thực hành chính.
  * **Không xếp chồng nhiều thanh thông báo/banner màu mè trên đầu bài thực hành:**
    * Dùng duy nhất **1 thanh trạng thái/tiến độ siêu mảnh trên đỉnh (~48px)**: `[🚩 Tổ X | 🖱️ Cầm chuột: [Tên bạn ▾] + nút Sửa nhóm | Tiến độ | ☁️ Đã gửi thầy]` (kèm chấm cam nhỏ khi chờ gửi lại offline). Khi nhóm có `>= 2` bạn, dùng **danh sách thả xuống (`<select>`)** ngay trên thanh đỉnh để HS tự chọn ai đang cầm chuột (KHÔNG gán cứng/ép luân phiên tự động theo mốc) và lưu đúng tên bạn đó làm `performer`; không tạo thêm hộp banner vàng riêng bên dưới.
    * Gọn hóa thanh chọn mốc (`Mốc 1..4`) thành **thanh tiến trình (`Stepper`) dạng viên thuốc mảnh** để tiết kiệm diện tích dọc; không lặp lại thanh tiến độ đã có trên thanh đỉnh.
  * **Khung chính mở rộng linh hoạt & 2 kiểu sân khấu (KHÔNG khóa cứng `100vh`):**
    * Khung chính tận dụng **`92–95%` chiều rộng** (`max-width` hợp lý, ví dụ `880–960px` cho bài thực hành chia đôi màn hình và `~1020px` cho Full-focus) để thoáng mắt khi mở toàn màn hình và tự co gọn mượt mà không bị bóp nghẹt khi học sinh chia đôi màn hình (`Win + ⬅️ / ➡️`).
    * **Toàn màn hình (Full-focus):** Dành cho game chuột, luyện gõ phím WPM/Telex, trắc nghiệm, Visual Novel/tình huống.
    * **Bố cục thực hành phần mềm ngoài (Word/PowerPoint/Paint):** Trên là đề/các bước ngắn, dưới là khung kiểm tra `.docx`/`.pptx` để HS đặt Chrome nửa trái, phần mềm nửa phải.
    * **KHÔNG khóa cứng `height: 100vh; overflow: hidden`:** Giảm tối đa số lượng chữ và element để trang tự gọn không tràn; nếu màn hình nhỏ thì **cho phép cuộn bình thường (`overflow-y: auto`)**, tuyệt đối không cắt xén làm mất nút thao tác/nộp bài.
* **3. "Trẻ con hóa" ngôn ngữ & Tối Giản Thao Tác (Bỏ Tick Thủ Công — Máy Chấm Tự Bật ✅/❌ Trực Tiếp Lên Bước):**
  * Đổi sạch từ vựng kỹ thuật/GV sang ngôn ngữ hành động của trẻ: `Hợp đồng 1 (NV1a)` → `Bước 1`, `Chấm XML tự động` → `Kiểm tra bài`, `Tải Word thô` → `1. Tải bài về máy`; bỏ chữ `Prompt`, `Cổ đông`, `Đấu giá`, `TT27`, `SMAS`, `Tệp thực hành trên máy GV`.
  * Cắt bỏ hoàn toàn đoạn `lead-text` 3–4 dòng, `.econ-note`, chip mã bài và `<textarea readonly>` lặp lại đề.
  * **TUYỆT ĐỐI BỎ thao tác bấm tick thủ công trên từng bước đề bài** (tránh quá tải thao tác chuyển cửa sổ và tránh hiểu nhầm "tick xanh là đã nộp xong bài"):
    * Các thẻ bước đánh số tròn (`1`, `2`, `3`) ở trạng thái **chỉ đọc (tĩnh, không bấm được)** để HS tập trung làm thẳng trong phần mềm.
    * Khi HS thả tệp `.docx`/`.pptx` kiểm tra: **chính máy chấm tự động bật trạng thái ✅ (nền xanh) hoặc ❌ (nền đỏ kèm 1 dòng gợi ý sửa ngắn)** trực tiếp lên từng bước tương ứng!
* **4. Luồng `Local Grade → Auto-Sync` (Không Nút Nộp Thủ Công, Không Lộ CSV Dự Phòng):**
  * Không dùng các nút trung gian thừa (`Chấm bài`, `Chốt chặng`, `Nộp về GV` ở sidebar) và **TUYỆT ĐỐI KHÔNG hiển thị nút/link tải `.csv` dự phòng trước mặt học sinh** (nếu cần xuất cứu hộ cho GV thì ẩn sau phím tắt/menu ẩn).
  * Ngay tại mỗi mốc chốt (hoàn thành 1 màn gõ phím, xong 1 chặng trắc nghiệm/chuột/truyện, hoặc ngay sau khi kéo thả `.docx`/`.pptx` vào bộ chấm XML): trình duyệt chấm cục bộ (**gửi cả Đạt lẫn Chưa đạt**):
    * Chưa đạt (với bài thực hành hoặc mốc cần sửa): hiện khung đỏ thật ngắn chỉ đúng ý cần sửa (nếu là bài Office nhắc `Ctrl + S` rồi nộp lại), đồng thời vẫn đồng bộ tiến độ để GV nắm trên Bảng Chiếu Live.
    * Đạt: khen ngắn gọn + nút xanh `Sang Bước tiếp ▶` (nếu còn bước), đồng thời **âm thầm `Auto-Sync`** về máy GV (có queue `pendingResubmit` + debounce + retry). Nút mở kho game thưởng (`gameReward`) nếu cấu hình chỉ là **tùy chọn mở rộng (optional)**.
* **5. Quy hoạch riêng theo từng Khối khi ở chế độ PC tự làm:**
  * **Khối 1 & 2:** Full-screen sân chơi trực quan (1 bài tập chuột/phím ở giữa + thanh tiến độ `3/10` ở trên); cỡ chữ `>= 18px`, nút Tactile lớn; bỏ Tổ, Gacha, đồng hồ đếm giây, modal chuyển lượt; phải tự hiểu bằng hình/icon + 2–5 chữ (không phụ thuộc `speechSynthesis` vì phòng máy hay tắt loa).
  * **Khối 3:** Chế độ đọc truyện/tình huống độc lập Full-focus (khung minh họa + thoại ngắn `>= 16px` + 3 nút chọn lớn chuẩn Tactile); bỏ bảng Tâm trạng 4 tổ, bỏ chọn HS từng lượt, bỏ thanh giải cứu & xếp hạng ở sidebar.
  * **Khối 4:** Bố cục linh hoạt `92–95%` chiều rộng chia đôi tốt với PowerPoint (ảnh mẫu Slide thu gọn + 2–3 bước đánh số tròn tĩnh `1, 2, 3` cỡ `16–17px` tự bật ✅/❌ khi chấm + hướng dẫn tách đôi nút tải / khung thả `.pptx` chấm cục bộ & Auto-Sync). Mục AI bắt lỗi: bỏ `<textarea readonly>`, bấm chọn thẻ lệnh là AI chạy và hiện luôn 4 slide để bấm tìm lỗi.
  * **Khối 5:** Bố cục linh hoạt `92–95%` chiều rộng chia đôi tốt với Word: thanh mốc dạng viên thuốc mảnh + các bước đánh số tròn tĩnh `1, 2, 3` cỡ `16–17px` (tách dòng ngắn, làm nổi bật phím tắt; máy chấm tự bật ✅/❌ trực tiếp lên từng bước) + hướng dẫn tách đôi (1 dòng `Enable Editing` dưới nút tải; `Ctrl + S → Downloads` ngay trong khung thả `.docx`) + khóa nút tải + tự chấm cục bộ & Auto-Sync ngay.

---

## 🛠️ 2. QUY TRÌNH 5 BƯỚC KHI TẠO HOẶC CHỈNH SỬA TIẾT HỌC MỚI

Khi nhận được yêu cầu viết tiết học mới từ người dùng (ví dụ: *"Tạo Tiết 10 Khối 2: Bài 7 - ..."*), AI phải thực hiện đúng 5 bước:

1. **Bước 1 — Xác định Khối & Bản sắc:** Đọc bảng ở Mục 1.8 để chọn đúng Font chữ, Theme CSS, và Bố cục của Khối đó. Lưu ý: Sidebar / bảng điều khiển có thể nằm bên trái hoặc bên phải tùy theo bản sắc từng khối (ví dụ Khối 3 là 2 cột với Sidebar bên phải). Khi một khối đã có Sidebar hiển thị ở một bên, TUYỆT ĐỐI KHÔNG sinh thêm Drawer trượt bên đối diện gây dư thừa và xung đột layout; tích hợp công cụ giáo viên và điểm số trực tiếp trên Sidebar hiện hữu của khối đó. Có thể dùng nút Hamburger (`☰`) để thu gọn/mở rộng chính Sidebar đó khi cần giải phóng không gian màn chiếu TV cho học sinh.
2. **Bước 2 — Nạp Khung sườn Chuẩn (Boilerplate):** 
   * Tham khảo bộ khung chuẩn toàn hệ thống tại `shared/template.html` (kết hợp `../shared/style.css` hoặc `../theme/style.css` của khối nếu có) và `../../shared/js/ui-components.js`.
   * Chèn đúng 2 file bảo vệ: `../../shared/js/prevent-reload.js` và `../../shared/js/core.js`.
3. **Bước 3 — Nạp Dữ liệu Học sinh & Thiết lập Chế độ (Hỗ trợ Linh Hoạt Từ Khối 1 Đến Khối 5):**
   * **Bộ chọn lớp linh hoạt toàn trường:** Dropdown chọn lớp hỗ trợ đầy đủ các lớp từ Khối 1 đến Khối 5 (gom nhóm `<optgroup>` rõ ràng theo từng khối), lớp mặc định theo khối của bài học nhưng giáo viên có thể chuyển sang bất kỳ lớp nào khi đảo bài.
   * **Nạp dữ liệu tương ứng:** Tự động nạp danh sách từ nguồn tập trung `../../assets/data/students_all_2026_2027.js` qua `window.loadLessonStudents()` / `window.getClassStudents()` (hỗ trợ đủ 48 lớp).
   * Xác định tiết này là **Chế độ Toàn lớp cá nhân** (gacha tự động, bật full telemetry) hay **Chế độ Đấu theo tổ** (chọn tên thủ công hoặc `spinGacha(teamId)`, ghi log sư phạm).
   * **Bố trí Widget chọn học sinh:** Bất kỳ slide/hoạt động nào có học sinh phát biểu đều bố trí dropdown chọn tên + nút Gacha (chỉ log telemetry, không cộng điểm tổ khi phát biểu tự do; chỉ cộng điểm khi vào game chính thức).
   * **Nếu tiết học có tính điểm:** Khởi tạo điểm sàn mặc định `STARTING_SCORE = 1000`, hỗ trợ nút linh hoạt từ 2 đến 6 tổ (`[+ Thêm Tổ]` / `[- Bớt Tổ]`), và tích hợp hàm tính thứ hạng xử lý đồng hạng (`calculateRankings`). Đồng thời cung cấp công cụ sửa điểm/chuỗi streak khi bấm nhầm.
   * **Tự động lưu LocalStorage & Nút `🔄 Dạy Lớp Mới`:** Thiết lập cơ chế tự động lưu trạng thái (Auto-Save) vào LocalStorage với key chuẩn để phục hồi sau khi cúp điện, kèm duy nhất 1 nút `🔄 Dạy Lớp Mới` trong Sidebar có xác nhận `confirm()`.
   * **Quests & Câu hỏi:** Đặt toàn bộ ngân hàng câu hỏi/vụ án vào **DUY NHẤT 1 file `quests.js`** (`window.QUESTS_DATA = [...]`), tuyệt đối KHÔNG dùng `quests.json` và không hardcode vào HTML.
4. **Bước 4 — Thiết kế Flow Bài Dạy Sư Phạm & Ghi Bài 1 Lần Duy Nhất:**
   * **Khởi động (Hook Slide):** Bắt đầu bằng tình huống/câu đố gợi mở, không áp đặt dạy bài mới ngay.
   * **Slide ghi bài đầu giờ:** Nền trắng tinh khiết, chữ siêu to, có nút phóng to 100% toàn màn hình (`⛶`), KHÔNG đặt đồng hồ đếm ngược (Timer), nội dung ghi tối giản chắt lọc từ khóa (ghi 1 lần duy nhất đầu giờ; Tiết 2+ chỉ ghi tựa bài).
   * **Hoạt động Khám phá & Thực hành:** Có câu chuyển tiếp mượt mà giữa các chặng, có badge đối chiếu `📖 Hình X - Trang Y SGK`, tương tác 100% không đạo cụ (Zero-Prop ký hiệu tay), chuyển hóa khái niệm/kỹ năng thành hình ảnh trực quan đời sống. Nếu có bàn phím ảo phải canh đều 2 mép và thụt hàng ANSI chuẩn. (Mọi `.memo-card` nếu có chỉ làm mỏ neo trực quan trên màn chiếu, không bắt chép lại.)
   * **Chốt kiến thức 5 phút cuối:** Bắt buộc đặt ngay trước Slide Bảng vàng vinh danh (thiết kế 2-3-4 card to, rõ, ít chữ; quy trình Active Recall: học sinh tự nhớ lại trước, giáo viên bổ sung sau; thiết kế đủ câu hỏi cho tất cả các tổ tham gia thi đua).
5. **Bước 5 — Tích hợp Xuất Báo cáo CSV:**
   * Gắn nút xuất CSV / Đồng bộ Drive ở màn hình tổng kết sử dụng `window.LessonExport` hoặc `window.uploadCsvToDrive` (đảm bảo bảng xếp hạng thể hiện đúng cơ chế đồng hạng).

---

## 📋 3. BẢNG TỰ KIỂM TRA TRƯỚC KHI BÀN GIAO (PRE-FLIGHT CHECKLIST)

Trước khi gửi phản hồi hoàn thành cho Giáo viên, AI phải tự rà soát:
- [ ] Không có link CDN bên ngoài nào (`cdnjs`, `jsdelivr`, `unpkg`,...) trong mã nguồn? Toàn bộ đường dẫn là Relative Path (không dùng đường dẫn tuyệt đối dạng `/assets/...`)?
- [ ] Đã nhúng `prevent-reload.js` và `core.js` chưa? Đã hỗ trợ ngoại lệ Hard Reload `Ctrl + Shift + R` cho giáo viên làm mới cache GitHub Pages chưa?
- [ ] Font chữ có đúng chuẩn của Khối đó không?
- [ ] Bố cục Sidebar đặt đúng bên theo bản sắc từng khối (ví dụ Khối 3 là Sidebar bên phải)? Đã tránh sinh thêm Drawer đối diện gây dư thừa? Nút Hamburger (`☰`) nếu có đóng vai trò thu gọn/mở rộng chính Sidebar đó?
- [ ] Mọi chỗ có học sinh phát biểu đều có ô chọn học sinh + nút Gacha chưa? (Chỉ log telemetry, không cộng điểm tổ khi phát biểu tự do)
- [ ] Nếu đấu theo tổ: Đã hỗ trợ cơ chế bốc thăm linh hoạt (học sinh đổi chỗ ngồi mỗi tuần nên không gán tổ cố định; giáo viên bấm Gacha nhiều lần tới khi nào trúng bạn thuộc tổ đang tới lượt thì chốt hoặc chọn nhanh từ danh sách, không xem việc ra bạn tổ khác là lỗi) chưa?
- [ ] UI thi đua có nút linh hoạt từ 2 đến 6 tổ (`[+ Thêm Tổ]` / `[- Bớt Tổ]`) chưa?
- [ ] Đã bắt buộc chọn học sinh trước khi hiện đáp án / ghi nhận đúng sai / bắt đầu quest chưa? (Có hiệu ứng rung viền đỏ và Toast cảnh báo khi vi phạm)
- [ ] Nếu có hoạt động đánh giá chéo các tổ: Đã kiểm tra 100% các tổ hoàn tất biểu quyết trước khi cho phép bấm chấm điểm Auto-Grader chưa?
- [ ] Tương tác 100% không đạo cụ (Zero-Prop): Sử dụng ký hiệu tay (ngón tay 1-2-3-4 cho ABCD, X/O, thả tim) + Gacha, không dùng bảng con/hoa xoay/đạo cụ giấy tờ?
- [ ] Có Slide khởi động (Hook) khơi gợi tò mò đầu giờ chưa? (Không mở đầu áp đặt một chiều)
- [ ] Có câu chuyển tiếp logic, mượt mà giữa các hoạt động/chặng trong bài chưa?
- [ ] Trang ghi bài vào vở dùng đúng layout chuẩn `.notebook.clean`, nền trắng tinh khiết, dòng môn chỉ ghi đúng 2 chữ **`Tin học`** (không `Môn:`, không ghi Khối/Lớp, không `TIN HỌC`), chữ đủ to cho học sinh cuối lớp và có nút toàn màn hình (`⛶`) ở góc trên phải không?
- [ ] Ghi bài đúng 1 lần duy nhất ở đầu giờ (Tiết 1 tóm gọn 1-2 câu ngắn, Tiết 2+ chỉ ghi tựa bài; tuyệt đối KHÔNG bắt chép lắt nhắt nhiều chặng để dành tối đa thời gian thực hành máy tính)?
- [ ] TUYỆT ĐỐI KHÔNG có đồng hồ đếm ngược (Timer) ở phần chép bài và ở các chặng thực hành vừa làm vừa học thao tác mới? Nội dung chép có chắt lọc từ khóa tối giản chưa?
- [ ] Nếu bài có sinh/chấm tệp `.docx` hoặc `.pptx`: Đã nạp `shared/js/ooxml-core.js` trước `docx-grader.js` / `pptx-grader.js` để dùng chung lõi ZIP/Color/Dropzone (DRY) chưa?
- [ ] Có badge đối chiếu tài liệu Sách giáo khoa (`📖 SGK Trang...`) ở các nội dung chi tiết không?
- [ ] Khái niệm trừu tượng/kỹ năng có được trực quan hóa gần gũi với lứa tuổi (so sánh đời sống, mã màu, làm mẫu) thay vì số liệu khô khan không?
- [ ] Nếu có bàn phím ảo: Đã canh đều phẳng 2 bên mép và đúng độ thụt hàng công thái học ANSI (Q thụt so với 1, A thụt so với Q, Z thụt so với A) chưa?
- [ ] Khẩu lệnh và lời dẫn sư phạm có dứt khoát, mang tính định hướng hành động rõ ràng không? (Không hỏi ngược nước đôi)
- [ ] Trước bảng vinh danh đã có slide chốt kiến thức / ghi nhớ (2-3-4 card, ít chữ, chữ lớn, dành trọn 5 phút cuối cho học sinh Active Recall) chưa? Có đủ câu hỏi củng cố cho tất cả các tổ tham gia không?
- [ ] Toàn bộ quests / câu hỏi đã được tách ra DUY NHẤT 1 file `quests.js` (`window.QUESTS_DATA = [...]`) bên cạnh, KHÔNG dùng `quests.json` và không tích hợp vào HTML chưa?
- [ ] Logic gọi tên có đảm bảo nguyên tắc: *Trả lời xong mới tính là hoàn thành* (Picked ≠ Done)?
- [ ] Cảm biến đo thao tác (Telemetry) có đặt đúng ngữ cảnh (chỉ bật khi học sinh trực tiếp bấm máy)?
- [ ] Điểm khởi đầu mặc định có được thiết lập 1000đ (đối với các tiết/game có hệ thống tính điểm) không?
- [ ] Bảng điểm tổ tối giản: Không có nút +/- 50, +/- 100 rác UI? Đã hỗ trợ click trực tiếp vào điểm để nhập sửa điểm và nút phạt ồn `🤫 -10%` kèm Toast thông báo chưa?
- [ ] Âm thanh & Giọng đọc khi trừ điểm: Mọi nút bấm trừ điểm (phạt ồn `🤫 -10%`, trừ điểm sai/cá cược, phạt Phe Quỷ...) đều phát tiếng động cảnh báo (Web Audio API) **kèm giọng đọc nhanh tên tổ bằng Tiếng Anh mặc định** (`"Team 1"`, `"Team 2"`..., `"Demon"` qua `window.speechSynthesis`, `en-US`, `rate ~ 1.25` để chạy chuẩn trên mọi máy Windows/Chrome), có `cancel()` chống dồn hàng đợi, tôn trọng Mute và bọc `try...catch` chưa?
- [ ] Luồng bài dạy ở chế độ `legacy` là gọi học sinh lên bảng lần lượt từng em, tuyệt đối KHÔNG có tính năng upload 35 file "Chấm hàng loạt" thủ công gây dư thừa trên UI (không mâu thuẫn với `TeamHub` chấm local tại từng máy HS)?
- [ ] Bảng vàng vinh danh (Leaderboard) được thiết kế xếp dọc (Vertical Stack, flex-column, mỗi tổ 1 hàng ngang), TUYỆT ĐỐI CẤM xếp lưới ngang (grid)?
- [ ] Bảng xếp hạng và xuất CSV có cơ chế xử lý đồng hạng (bằng điểm → cùng hạng, cùng cúp/huy chương, danh hiệu "Đồng Quán quân / Đồng Á quân") không?
- [ ] Nếu là Khối 5 và kích hoạt Phe Quỷ: Đã tuân thủ cơ chế Bất Công Công Khai (chỉ áp dụng Khối 5, tuyệt đối không áp dụng Khối 1-4; không trao quyền Quỷ Vương cầm máy, mỗi em Quỷ có quỹ điểm cá nhân riêng khởi điểm 1000 Xu, phạt `-100 Xu` / `-150 Xu` chia đều cho Loài Người không tạo Quỹ Cứu Trợ, vi phạm >= 3 lần hoặc < 800 Xu sẽ Nổ Tung 💥 chia điểm cho các tổ Loài Người và hóa Slime Câm Lặng 🟢🔇) và có đầy đủ bộ UI chuẩn (Nút `😈 Phe Quỷ` trên Sidebar, Modal 1 danh sách xếp dọc với duy nhất 1 nút `✅ Xong`, Pop-up trừng phạt nhanh 1-chạm, Gacha `🎲` trong phe) chưa?
- [ ] Bộ chọn lớp có hỗ trợ linh hoạt toàn bộ các lớp từ Khối 1 đến Khối 5 (gom nhóm `<optgroup>` theo khối, phục vụ hoàn hảo tình huống đảo bài/dạy chéo khối) không?
- [ ] Tên file CSV xuất ra có đúng quy cách `KetQua_TinHoc{Khoi}_Lop_{Lop}_Tiet_{Tiet}...` và tự động cập nhật đúng Khối & Lớp thực tế của lớp được chọn khi dạy chéo khối không?
- [ ] 100% file HTML đã có cơ chế tự động lưu LocalStorage (Auto-Save) phòng cúp điện/sập nguồn chưa? Đã lưu chi tiết 100% dữ liệu từng học sinh (TT27) và có cơ chế cảnh báo khi bộ nhớ gần đầy để bấm `🔄 Dạy Lớp Mới` chưa?
- [ ] 100% file HTML đã có duy nhất 1 nút `🔄 Dạy Lớp Mới` trong Sidebar (có xác nhận `confirm()` và thông báo, không đặt trên Topbar) chưa?
- [ ] Giao diện đã tinh lọc tối đa chữ mô tả (Zero-Clutter), không nhồi nhét văn bản giải thích cơ chế ngầm, nhãn thừa thãi hay câu chữ kỹ thuật lê thê làm rác màn chiếu?
- [ ] Thanh điều khiển/chọn tổ có thiết kế thoáng đãng, hợp nhất (`min-height: 54px - 58px; overflow: visible;`), tuyệt đối KHÔNG bị lỗi scrollbar Windows chém cụt nút bấm?
- [ ] Bố cục chia đôi Khay làm bài & Kho tài nguyên trên màn chiếu TV (`legacy`/`teacher`) có tuân thủ chuẩn 2 cột cố định tỉ lệ 1/3 - 2/3 (CẤM dùng media query sập thành 1 cột dọc; riêng PC học sinh `Student Shell` được phép dùng 1 cột chia đôi màn hình)?
- [ ] **Phòng máy `TeamHub` & `ReviewExport` (100% tiết dạy, trừ ngoại lệ `tvOnly` — xem §24.7):** Đã nhúng `team-hub.js` và `review-export.js`, trả về đủ payload chuẩn (`activityType`, `progress`, `score`, `summaryMetric`, `passed`, `items`), gửi cả Đạt lẫn Chưa đạt tại các mốc chốt, hiển thị `summaryMetric` rõ trên Bảng Chiếu Live máy GV, để `role === 'teacher'` là Demo thuần, và giữ `applyLiveSubmissions` + `recordManualOffset` + lưu trữ 2 tầng chưa?
- [ ] **UI Tự Học Cho Học Sinh (`vao/index.html` & `hoc-sinh.html` / `Student Shell`, 100% tiết dạy):**
  * Nút bấm chuẩn Tactile (`height >= 48px`, `border-radius: 14–16px`, bóng đáy `4–5px` lún khi `:active`, khoảng cách giữa 2 nút `>= 16px`); chữ hướng dẫn/checklist tối thiểu `16–17px` (Khối 1–2 `>= 18px`), `line-height >= 1.5`, tách dòng ngắn + nổi bật phím tắt (cấm chuỗi mũi tên dài dính chùm).
  * Khung chính mở rộng linh hoạt (`92–95%` chiều rộng, không khóa cứng `100vh`); không xếp chồng nhiều banner trên đầu trang (đưa `<select>` chọn `🖱️ Cầm chuột: [Tên bạn ▾]` lên thẳng thanh đỉnh ~48px để HS tự chọn không ép cứng, thanh chọn mốc dạng viên thuốc mảnh).
  * Các bước đề bài đánh số tròn (`1, 2, 3`) ở trạng thái tĩnh (bỏ hẳn bấm tick thủ công), máy chấm tự bật ✅/❌ trực tiếp lên từng bước sau khi kiểm tra tệp; ẩn nút nộp thủ công & **không lộ nút/link tải CSV dự phòng trước mặt HS**; luồng `Local Grade → Auto-Sync` (`pendingResubmit` + debounce + retry).
  * Cổng vào `vao/index.html`: Tên bài + thẻ Lớp to rõ (`24–28px`), bỏ tiêu đề phụ/đồng hồ giây/nhãn phủ định (*"Không cần số máy"*), ẩn nút `Kiểm tra lại` khi đã thấy lớp, đưa `Nhập mã tiết thủ công` xuống chân trang dạng link nhỏ mờ, nút chính Tactile `>= 60px` (`BẮT ĐẦU HỌC ➔`).
- [ ] **Dropzone & Tải tệp thực hành Office:** Đã thống nhất dùng `OoxmlCore.setupOfficeDropzone(...)`, gắn khóa chống bấm liên tiếp cho mọi nút tải tệp/ảnh mẫu kèm link phụ tải lại, và **tách đôi hướng dẫn đúng thời điểm** (1 dòng `Enable Editing` dưới nút tải; `Ctrl + S → Downloads` ngay trong khung kiểm tra dưới cùng) chưa?

---

## 🔄 4. GIAO THỨC CẬP NHẬT QUY CHUẨN (LIVING DOCUMENT PROTOCOL)

* `AGENTS.md` và `STANDARDS.md` là **Tài liệu sống**.
* Bất cứ khi nào Giáo viên nói: *"Cập nhật quy chuẩn mới...", "Thêm quy tắc...", "Đổi cách làm này..."*, AI Agent phải:
  1. Lắng nghe và xác nhận chính xác ý định sư phạm / kỹ thuật của Giáo viên.
  2. Lập tức cập nhật trực tiếp vào cả hai tệp `AGENTS.md` và `STANDARDS.md`.
  3. Áp dụng quy chuẩn mới này cho các tác vụ tiếp theo mà không cần nhắc lại.

---

## 🏆 5. QUY CHUẨN PHÂN KHU ĐẤU TRƯỜNG ĐUA TOP TOÀN TRƯỜNG (`arena/*`)

### 5.1 Phân Tách Ranh Giới Độc Lập
* Phân khu `arena/` hoạt động hoàn toàn độc lập với hệ thống slide bài học (`khoi-1` đến `khoi-5`) và phân khu mini-games chia sẻ cho người khác (`games/` — có quy chuẩn riêng tại [games/README.md](./games/README.md), tuyệt đối không được ảnh hưởng tới bài dạy `khoi-1..5` và `arena/`).
* **TUYỆT ĐỐI KHÔNG SỬA ĐỔI:** Giữ nguyên 100% thư mục `games/` và hệ thống bài giảng `khoi-1` đến `khoi-5` khi phát triển `arena/` (trang chủ gốc `index.html` đã được gỡ bỏ). Tuyệt đối không tự ý gắn link từ `games/` hay bài giảng sang `arena/`.
* Mọi minigame đua top toàn trường mới đều phải nằm gọn trong thư mục con của `arena/` (ví dụ: `arena/_template/`, `arena/speed-click/`...).
* Code backend của hệ thống đua top nằm tập trung tại `backend-gas/Code.gs`.

### 5.2 Kế Thừa Bộ Lõi Dùng Chung (`arena/shared/`)
Mọi minigame trong `arena/` BẮT BUỘC phải nhúng và sử dụng các thư viện chuẩn trong `arena/shared/`:
* `arena/shared/config.js`: Lưu trữ tập trung `GAS_ENDPOINT`, `CSV_LEADERBOARD_URL`, `SECRET_SALT`, `SCHOOL_YEAR`.
* `arena/shared/student-picker.js`: Component chọn học sinh Khối -> Lớp -> Tên học sinh từ `assets/data/students_all_${SCHOOL_YEAR}.js`.
  - Giữ nguyên 100% hậu tố trùng tên `(1)`, `(2)`.
  - Hỗ trợ tham số URL `?khoi=X` để tự động chọn khối.
  - Lưu vào `sessionStorage` để học sinh chỉ cần chọn 1 lần duy nhất khi chơi nhiều minigame.
* `arena/shared/rank-api.js`:
  - `RankAPI.submit({ gameId, score, meta })`: Tự động lấy học sinh từ `StudentPicker`, tạo chữ ký băm SHA-256 từ `ten + lop + gameId + score + SECRET_SALT` (Web Crypto API).
  - Gửi POST với `Content-Type: text/plain` (JSON stringified bên trong) lên `GAS_ENDPOINT` để triệt tiêu lỗi CORS preflight với Google Apps Script.
  - Lưu tạm điểm vào `localStorage` (Optimistic UI) để giao diện hiển thị ngay lập tức.
  - `RankAPI.fetchLeaderboard({ gameId, scope, filterValue })`: Tải CSV từ `CSV_LEADERBOARD_URL` (kèm `?t=Date.now()`), tự động trộn với điểm Optimistic trong `localStorage` để bù trừ độ trễ 3-5 phút của Google CDN.
* `arena/shared/rank-board.js`: Component render Bảng vàng danh dự với bục Top 3 🥇🥈🥉, tab lọc Toàn Trường / Khối / Lớp, và highlight học sinh đang đăng nhập.
* `arena/shared/arena.css`: CSS dùng chung, nạp font ngoại tuyến `Baloo 2` và `Be Vietnam Pro` từ `assets/fonts/`.

### 5.3 Backend Google Apps Script (`backend-gas/Code.gs`)
* Sử dụng `LockService.getScriptLock()` với thời gian chờ 30 giây để chống xung đột race-condition khi cả phòng 40 máy nộp điểm cùng lúc.
* Kiểm tra chữ ký SHA-256 khớp tuyệt đối mới cho phép `appendRow` vào tab `Raw_Scores`.
* Tab `Leaderboard` trên Google Sheets sử dụng công thức `QUERY` / `MAX` để tổng hợp điểm cao nhất theo học sinh, sau đó Publish to web dưới dạng CSV.

### 5.4 Quy Trình Nhân Bản Minigame Mới
* Khi tạo một game mới đua top trong `arena/`:
  1. Sao chép toàn bộ thư mục `arena/_template/` thành thư mục game mới (ví dụ `arena/game-moi/`).
  2. Đổi hằng số `GAME_ID` trong `game.js` thành mã game mới duy nhất.
  3. Xây dựng luật chơi, tính điểm và gọi `RankAPI.submit({ gameId, score, meta })` khi kết thúc.

### 5.5 Quy Chuẩn Đóng Sổ Theo Năm Học (Season Reset & Archive Protocol)
* **Tuyệt đối KHÔNG load dồn điểm giữa các năm học:** Tránh lệch khối/lớp khi học sinh lên lớp hoặc ra trường, tránh làm học sinh mới mất động lực đua top, và tránh phình to dung lượng file CSV.
* **Mỗi năm học là một mùa giải (Season) độc lập:**
  - Đầu tháng 9 hằng năm: Nhân bản Google Sheets cũ lưu trữ (ví dụ `Rank_TinHoc_2026_2027`), xóa sạch dữ liệu tab `Raw_Scores` của file Sheet chính đang chạy (giữ nguyên cấu trúc cột và URL Web App).
  - Đổi biến `SCHOOL_YEAR` trong `arena/shared/config.js` sang năm học mới và nạp tệp dữ liệu học sinh mới `assets/data/students_all_${SCHOOL_YEAR}.js`.
  - Bảng rank chính thức luôn reset trắng 100% đầu năm; có thể mở rộng nút "Bảng Vàng Lưu Trữ" ở `arena/index.html` trỏ về CSV của mùa cũ.
  - Xem tài liệu hướng dẫn chi tiết tại 👉 **[arena/README.md](./arena/README.md)**.

### 5.6 Quy Chuẩn 2 Tầng Bảng Xếp Hạng & Sao Danh Vọng (2-Tier Leaderboard)
* **Tầng 1 (Từng Game riêng biệt):** Lọc theo `gameId`, **chỉ lấy High Score (điểm cao nhất)** của mỗi học sinh để xếp hạng (Top Trường / Khối / Lớp). Tuyệt đối không cộng dồn nhiều ván chơi.
* **Tầng 2 (Bảng Vàng Tổng Hợp `arena/index.html`):** Tuyệt đối **không cộng điểm thô** giữa các game khác nhau (do lệch thang điểm). Hệ thống tự động **quy đổi thứ hạng từng game thành Sao Danh Vọng ⭐** (Top 1: 100⭐, Top 2: 80⭐, Top 3: 60⭐, Top 4-5: 40⭐, Top 6-10: 25⭐, tham gia: 10⭐) và cộng tổng Sao để vinh danh.
* **1 Nguồn Dữ Liệu Duy Nhất:** Google Sheets chỉ cần duy nhất 1 tab `Leaderboard` chung có cột `GameID` xuất ra 1 file CSV. Frontend `RankAPI` tự động phân tách và tính toán theo `gameId`.



