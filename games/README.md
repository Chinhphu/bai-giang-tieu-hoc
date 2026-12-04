# 🎮 KHO MINI-GAMES CHIA SẺ ĐỘC LẬP (`games/`)

> **Phân khu:** Trưng Vương Game Hub — Cổng trò chơi tương tác dùng chung cho giáo viên các môn học khác  
> **Ranh giới bắt buộc:** Hoạt động **độc lập hoàn toàn** với hệ thống slide bài giảng Tin học (`khoi-1` – `khoi-5`) và phân khu Đấu Trường (`arena/`).

---

## 🎯 1. NGUYÊN TẮC CÁCH LY (ISOLATION BOUNDARY)

1. **Không ảnh hưởng hệ thống bài dạy & `arena/`:**
   - Mọi thay đổi, chỉnh sửa hoặc thêm game trong `games/` chỉ nằm gọn trong thư mục `games/`.
   - **Tuyệt đối không** sửa đổi `khoi-1` – `khoi-5`, `arena/`, hay các module chuyên biệt của phòng máy Tin học khi làm việc với `games/`.
   - Không tự ý gắn liên kết từ `games/` sang `khoi-1..5` hoặc `arena/`.
2. **Tài nguyên dùng chung tối thiểu:**
   - Chỉ kế thừa thụ động từ gốc repo: `../shared/css/core.css` (qua `games/shared/style.css`), `../shared/js/prevent-reload.js`, và `../shared/js/core.js`.
   - 100% Offline-First, không dùng CDN ngoài, 100% đường dẫn tương đối.

---

## 📂 2. CẤU TRÚC THƯ MỤC `games/`

```text
games/
├── README.md                  # Tài liệu quy chuẩn riêng cho phân khu games/ (File này)
├── index.html                 # Cổng Game Hub: tải CSV mẫu, nạp bộ câu hỏi CSV, chọn số đội (2–6)
├── shared/
│   ├── common.js              # GameHubStorage (đồng bộ câu hỏi & số đội qua localStorage)
│   └── style.css              # Giao diện dùng chung cho toàn bộ các mini-game trong games/
├── caro-3x3/
│   └── index.html             # Cờ Caro Trí Tuệ (trắc nghiệm chiếm ô)
├── go-phim-tiep-suc/
│   └── index.html             # Gõ Phím Tiếp Sức (tốc độ nhập từ/chuỗi ký tự)
└── lat-the-gacha/
    └── index.html             # Lật Thẻ Gacha (trả lời câu hỏi & mở hộp quà)
```

---

## ⚙️ 3. CƠ CHẾ NẠP CÂU HỎI CSV & LƯU TRỮ (`games/shared/common.js`)

- Giáo viên truy cập `games/index.html`, tải tệp CSV mẫu (UTF-8 có BOM `\uFEFF`, các cột `NOI_DUNG`, `DAP_AN`, `SAI_1`..`SAI_4`), nhập câu hỏi rồi kéo thả lại lên trang Hub.
- Dữ liệu được lưu tại `localStorage` qua `window.GameHubStorage`:
  - `bgtieu_hoc_games_shared_data`: Danh sách câu hỏi đã nạp.
  - `bgtieu_hoc_games_team_count`: Số đội thi đấu (2–6 đội).
- Có nút **🗑️ Xóa dữ liệu đã lưu** để dọn sạch riêng dữ liệu của `games/` mà không chạm tới `localStorage` của bài giảng `khoi-1..5`.
