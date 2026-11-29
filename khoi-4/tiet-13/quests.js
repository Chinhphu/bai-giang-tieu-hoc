/**
 * NGÂN HÀNG NHIỆM VỤ & MẢNH GHÉP ĐỀ THI ĐẤU TIẾT 13 KHỐI 4
 * Môn: Tin học 4 (KNTT) - Bài 7 (Tiết 2): Tạo bài trình chiếu (PowerPoint .pptx)
 * Mô hình: "CẢ LỚP LÀM CHUNG 1 SLIDE — CHIA 4 CHẶNG — RANDOM THỨ TỰ THỰC HIỆN"
 * Nguồn dữ liệu duy nhất (Single Source of Truth) cho toàn bộ tiết học.
 * Chạy 100% Offline-first.
 */
window.QUESTS_DATA = {
  title: "Tin học 4 – Bài 7: Tạo bài trình chiếu (Tiết 2: Xưởng Thiết Kế Đề 1 Slide & Đấu Trường 4 Chặng)",

  // 1. Khởi động: Ghép nối biểu tượng lệnh PowerPoint & 2 câu hỏi vấn đáp
  warmup: {
    title: "Khởi động: Thử tài ghép nối biểu tượng lệnh PowerPoint",
    description: "Nhấp chọn 1 biểu tượng lệnh PowerPoint ở cột trái rồi ghép với công dụng chính xác ở cột phải (+50 Xu/cặp đúng).",
    pairs: [
      {
        id: "ppt-match-1",
        icon: "🅰️ Font & A▾ Color",
        name: "Phông chữ & Màu chữ (Nhóm Font)",
        desc: "Đổi kiểu chữ, cỡ chữ và màu sắc nổi bật cho Tiêu đề và Nội dung trang chiếu"
      },
      {
        id: "ppt-match-2",
        icon: "🖼️ Insert → Pictures",
        name: "Chèn Hình Ảnh (Pictures)",
        desc: "Đưa ảnh minh họa vào trang chiếu, kéo góc chỉnh cỡ vừa vặn và đặt gọn gàng không che chữ"
      },
      {
        id: "ppt-match-3",
        icon: "🎨 Design → Background",
        name: "Tô Màu Nền (Format Background)",
        desc: "Thay đổi màu nền trang chiếu hài hòa giúp chữ và hình ảnh nổi bật, dễ nhìn hơn"
      },
      {
        id: "ppt-match-4",
        icon: "💾 File → Save (Ctrl + S)",
        name: "Lưu Tệp Trình Chiếu (.pptx)",
        desc: "Lưu sản phẩm bài làm vào đúng thư mục với tên gợi nhớ trước khi nhấp nút X thoát an toàn"
      }
    ],
    questions: [
      {
        id: "warmup-q1",
        badge: "📖 HÌNH 26 - TRANG 32 SGK",
        question: "Khi thiết kế một trang chiếu giới thiệu cảnh đẹp quê hương, em cần những thành phần chính nào để người xem dễ hiểu?",
        answer: "Một trang chiếu đẹp cần có <b>Tiêu đề rõ ràng (chữ hoa/thường đúng chính tả)</b>, <b>Nội dung ngắn gọn</b>, <b>Hình ảnh minh họa cân đối</b> và <b>Màu nền hài hòa</b>."
      },
      {
        id: "warmup-q2",
        badge: "📖 HÌNH 27 - TRANG 33 SGK",
        question: "Sau khi chỉnh sửa xong trang chiếu trong PowerPoint, em phải làm gì trước khi bấm dấu X thoát phần mềm?",
        answer: "Em phải chọn <b>File → Save</b> (hoặc bấm tổ hợp phím <b>Ctrl + S</b>) để lưu lại toàn bộ thay đổi vào tệp <code>.pptx</code> rồi mới bấm nút <b>X</b> thoát."
      }
    ]
  },

  // 2. MẪU 1 SLIDE DÙNG CHUNG CHO CẢ LỚP (.pptx)
  sharedSlideTemplate: {
    id: "shared-slide-k4-t13",
    name: "Cảnh Đẹp Quê Hương Việt Nam (1 Slide Chung)",
    titleText: "cảnh đẹp quê hương việt nam",
    bodyLines: [
      "Vịnh Hạ Long: Di sản thiên nhiên kỳ vĩ với hàng nghìn đảo đá.",
      "Phố cổ Hội An: Đèn lồng rực rỡ bên dòng sông Hoài thơ mộng.",
      "Chợ nổi Cái Răng: Nét đẹp văn hóa miền Tây sông nước.",
      "Em yêu quê hương Việt Nam xanh – sạch – đẹp!"
    ],
    getRawText() {
      return [this.titleText, "", ...this.bodyLines].join("\n");
    }
  },

  // 3. KHO ĐỀ CHUNG: 4 CHẶNG TRÊN 1 SLIDE POWERPOINT (8 MẢNH / CHẶNG = 32 MẢNH)
  questBricks: {
    // CHẶNG TIÊU ĐỀ (MÀU ĐỎ #ef4444)
    titles: [
      {
        id: "t-1",
        category: "title",
        categoryLabel: "Chặng Tiêu đề",
        name: "Arial 36pt Đỏ Đậm Giữa",
        icon: "🅰️",
        color: "#ef4444",
        desc: "Chọn khung Tiêu đề → Phông Arial, Cỡ 36pt, In đậm (B), Màu Đỏ, Căn giữa (Center)",
        ruleSpec: { type: "title_format", fontFamily: "Arial", fontSize: 36, bold: true, color: "RED", align: "center" }
      },
      {
        id: "t-2",
        category: "title",
        categoryLabel: "Chặng Tiêu đề",
        name: "Times 40pt Xanh Dương Đậm Giữa",
        icon: "🔠",
        color: "#ef4444",
        desc: "Chọn khung Tiêu đề → Phông Times New Roman, Cỡ 40pt, In đậm (B), Màu Xanh dương, Căn giữa",
        ruleSpec: { type: "title_format", fontFamily: "Times New Roman", fontSize: 40, bold: true, color: "BLUE", align: "center" }
      },
      {
        id: "t-3",
        category: "title",
        categoryLabel: "Chặng Tiêu đề",
        name: "Tahoma 36pt Tím Đậm Gạch Chân",
        icon: "🎨",
        color: "#ef4444",
        desc: "Chọn khung Tiêu đề → Phông Tahoma, Cỡ 36pt, In đậm (B) + Gạch chân (U), Màu Tím, Căn giữa",
        ruleSpec: { type: "title_format", fontFamily: "Tahoma", fontSize: 36, bold: true, underline: true, color: "PURPLE", align: "center" }
      },
      {
        id: "t-4",
        category: "title",
        categoryLabel: "Chặng Tiêu đề",
        name: "Calibri 40pt Cam Đậm Giữa",
        icon: "🍊",
        color: "#ef4444",
        desc: "Chọn khung Tiêu đề → Phông Calibri, Cỡ 40pt, In đậm (B), Màu Cam, Căn giữa (Center)",
        ruleSpec: { type: "title_format", fontFamily: "Calibri", fontSize: 40, bold: true, color: "ORANGE", align: "center" }
      },
      {
        id: "t-5",
        category: "title",
        categoryLabel: "Chặng Tiêu đề",
        name: "Verdana 32pt Xanh Lá Đậm Nghiêng",
        icon: "🌿",
        color: "#ef4444",
        desc: "Chọn khung Tiêu đề → Phông Verdana, Cỡ 32pt, In đậm (B) + In nghiêng (I), Màu Xanh lá, Căn giữa",
        ruleSpec: { type: "title_format", fontFamily: "Verdana", fontSize: 32, bold: true, italic: true, color: "GREEN", align: "center" }
      },
      {
        id: "t-6",
        category: "title",
        categoryLabel: "Chặng Tiêu đề",
        name: "Arial 40pt Xanh Dương Gạch Chân",
        icon: "📘",
        color: "#ef4444",
        desc: "Chọn khung Tiêu đề → Phông Arial, Cỡ 40pt, In đậm (B) + Gạch chân (U), Màu Xanh dương, Căn giữa",
        ruleSpec: { type: "title_format", fontFamily: "Arial", fontSize: 40, bold: true, underline: true, color: "BLUE", align: "center" }
      },
      {
        id: "t-7",
        category: "title",
        categoryLabel: "Chặng Tiêu đề",
        name: "Times 36pt Đỏ Đậm Nghiêng",
        icon: "📕",
        color: "#ef4444",
        desc: "Chọn khung Tiêu đề → Phông Times New Roman, Cỡ 36pt, In đậm (B) + In nghiêng (I), Màu Đỏ, Căn giữa",
        ruleSpec: { type: "title_format", fontFamily: "Times New Roman", fontSize: 36, bold: true, italic: true, color: "RED", align: "center" }
      },
      {
        id: "t-8",
        category: "title",
        categoryLabel: "Chặng Tiêu đề",
        name: "Tahoma 40pt Cam Đậm Giữa",
        icon: "🎯",
        color: "#ef4444",
        desc: "Chọn khung Tiêu đề → Phông Tahoma, Cỡ 40pt, In đậm (B), Màu Cam, Căn giữa (Center)",
        ruleSpec: { type: "title_format", fontFamily: "Tahoma", fontSize: 40, bold: true, color: "ORANGE", align: "center" }
      }
    ],

    // CHẶNG NỘI DUNG (MÀU XANH DƯƠNG #2563eb)
    bodies: [
      {
        id: "b-1",
        category: "body",
        categoryLabel: "Chặng Nội dung",
        name: "Times 20pt + Dấu Đầu Dòng (Bullets)",
        icon: "📝",
        color: "#2563eb",
        desc: "Khung Nội dung: Phông Times New Roman, Cỡ 20pt • Bật dấu đầu dòng (Bullets) cho 3 địa danh",
        ruleSpec: {
          rules: [
            { id: "b1-base", name: "Nội dung: Phông Times New Roman, Cỡ 20pt", type: "body_format", fontFamily: "Times New Roman", fontSize: 20 },
            { id: "b1-bul", name: "Bật Gạch đầu dòng (Bullets) cho 3 địa danh", type: "body_format", matches: ["Vịnh Hạ Long", "Phố cổ Hội An", "Chợ nổi Cái Răng"], bullets: true }
          ]
        }
      },
      {
        id: "b-2",
        category: "body",
        categoryLabel: "Chặng Nội dung",
        name: "Arial 18pt + Đậm Dòng Kết Xanh Lá",
        icon: "🌿",
        color: "#2563eb",
        desc: "Khung Nội dung: Phông Arial, Cỡ 18pt • Dòng cuối (\"Em yêu quê hương...\"): In đậm (B) + Màu Xanh lá",
        ruleSpec: {
          rules: [
            { id: "b2-base", name: "Nội dung: Phông Arial, Cỡ 18pt", type: "body_format", fontFamily: "Arial", fontSize: 18 },
            { id: "b2-end", name: "Dòng kết: In đậm (B) + Màu Xanh lá", type: "body_format", match: "Em yêu quê hương", bold: true, color: "GREEN" }
          ]
        }
      },
      {
        id: "b-3",
        category: "body",
        categoryLabel: "Chặng Nội dung",
        name: "Tahoma 20pt + Nghiêng Dòng Kết Tím",
        icon: "🔮",
        color: "#2563eb",
        desc: "Khung Nội dung: Phông Tahoma, Cỡ 20pt • Dòng cuối (\"Em yêu quê hương...\"): In nghiêng (I) + Màu Tím",
        ruleSpec: {
          rules: [
            { id: "b3-base", name: "Nội dung: Phông Tahoma, Cỡ 20pt", type: "body_format", fontFamily: "Tahoma", fontSize: 20 },
            { id: "b3-end", name: "Dòng kết: In nghiêng (I) + Màu Tím", type: "body_format", match: "Em yêu quê hương", italic: true, color: "PURPLE" }
          ]
        }
      },
      {
        id: "b-4",
        category: "body",
        categoryLabel: "Chặng Nội dung",
        name: "Calibri 20pt + Đậm Gạch Chân Kết",
        icon: "📋",
        color: "#2563eb",
        desc: "Khung Nội dung: Phông Calibri, Cỡ 20pt • Dòng cuối (\"Em yêu quê hương...\"): In đậm (B) + Gạch chân (U)",
        ruleSpec: {
          rules: [
            { id: "b4-base", name: "Nội dung: Phông Calibri, Cỡ 20pt", type: "body_format", fontFamily: "Calibri", fontSize: 20 },
            { id: "b4-end", name: "Dòng kết: In đậm (B) + Gạch chân (U)", type: "body_format", match: "Em yêu quê hương", bold: true, underline: true }
          ]
        }
      },
      {
        id: "b-5",
        category: "body",
        categoryLabel: "Chặng Nội dung",
        name: "Verdana 18pt + Bullets & Xanh Dương",
        icon: "💠",
        color: "#2563eb",
        desc: "Khung Nội dung: Phông Verdana, Cỡ 18pt, bật Bullets • Dòng cuối: Màu Xanh dương + In đậm (B)",
        ruleSpec: {
          rules: [
            { id: "b5-base", name: "Nội dung: Phông Verdana, Cỡ 18pt", type: "body_format", fontFamily: "Verdana", fontSize: 18 },
            { id: "b5-bul", name: "Bật Bullets cho 3 địa danh", type: "body_format", matches: ["Vịnh Hạ Long", "Phố cổ Hội An", "Chợ nổi Cái Răng"], bullets: true },
            { id: "b5-end", name: "Dòng kết: Màu Xanh dương + In đậm (B)", type: "body_format", match: "Em yêu quê hương", bold: true, color: "BLUE" }
          ]
        }
      },
      {
        id: "b-6",
        category: "body",
        categoryLabel: "Chặng Nội dung",
        name: "Times 18pt + Gạch Chân 3 Địa Danh",
        icon: "📜",
        color: "#2563eb",
        desc: "Khung Nội dung: Phông Times New Roman, Cỡ 18pt • Bôi đen 3 dòng địa danh chọn Gạch chân (U)",
        ruleSpec: {
          rules: [
            { id: "b6-base", name: "Nội dung: Phông Times New Roman, Cỡ 18pt", type: "body_format", fontFamily: "Times New Roman", fontSize: 18 },
            { id: "b6-u", name: "Gạch chân (U) 3 dòng địa danh", type: "body_format", matches: ["Vịnh Hạ Long", "Phố cổ Hội An", "Chợ nổi Cái Răng"], underline: true }
          ]
        }
      },
      {
        id: "b-7",
        category: "body",
        categoryLabel: "Chặng Nội dung",
        name: "Arial 20pt + Màu Đỏ Đậm Dòng Kết",
        icon: "🔖",
        color: "#2563eb",
        desc: "Khung Nội dung: Phông Arial, Cỡ 20pt • Dòng cuối (\"Em yêu quê hương...\"): Màu Đỏ + In đậm (B)",
        ruleSpec: {
          rules: [
            { id: "b7-base", name: "Nội dung: Phông Arial, Cỡ 20pt", type: "body_format", fontFamily: "Arial", fontSize: 20 },
            { id: "b7-end", name: "Dòng kết: Màu Đỏ + In đậm (B)", type: "body_format", match: "Em yêu quê hương", bold: true, color: "RED" }
          ]
        }
      },
      {
        id: "b-8",
        category: "body",
        categoryLabel: "Chặng Nội dung",
        name: "Tahoma 18pt + Giữa Cam Dòng Kết",
        icon: "🪶",
        color: "#2563eb",
        desc: "Khung Nội dung: Phông Tahoma, Cỡ 18pt • Dòng cuối: Căn giữa (Center) + Màu Cam + In nghiêng (I)",
        ruleSpec: {
          rules: [
            { id: "b8-base", name: "Nội dung: Phông Tahoma, Cỡ 18pt", type: "body_format", fontFamily: "Tahoma", fontSize: 18 },
            { id: "b8-end", name: "Dòng kết: Căn giữa + Màu Cam + In nghiêng (I)", type: "body_format", match: "Em yêu quê hương", align: "center", color: "ORANGE", italic: true }
          ]
        }
      }
    ],

    // CHẶNG HÌNH ẢNH (MÀU XANH LÁ #16a34a)
    images: [
      {
        id: "img-1",
        category: "image",
        categoryLabel: "Chặng Hình ảnh",
        name: "Ảnh Đặt Bên Phải + Phóng To",
        icon: "🖼️",
        color: "#16a34a",
        desc: "Kéo ảnh minh họa sang BÊN PHẢI trang chiếu và kéo góc để phóng to cân đối, không che chữ",
        ruleSpec: { type: "image_arrange", position: "right", minWidthEmu: 2200000 }
      },
      {
        id: "img-2",
        category: "image",
        categoryLabel: "Chặng Hình ảnh",
        name: "Ảnh Bên Phải + Viền Màu Đẹp",
        icon: "🖼️",
        color: "#16a34a",
        desc: "Kéo ảnh sang BÊN PHẢI trang chiếu → Thẻ Picture Format → Picture Border chọn viền màu nổi bật",
        ruleSpec: { type: "image_arrange", position: "right", hasBorder: true }
      },
      {
        id: "img-3",
        category: "image",
        categoryLabel: "Chặng Hình ảnh",
        name: "Ảnh Đặt Bên Trái + Phóng To",
        icon: "🖼️",
        color: "#16a34a",
        desc: "Kéo ảnh sang BÊN TRÁI trang chiếu (dời khung chữ sang phải nếu cần) và phóng to cân đối",
        ruleSpec: { type: "image_arrange", position: "left", minWidthEmu: 2200000 }
      },
      {
        id: "img-4",
        category: "image",
        categoryLabel: "Chặng Hình ảnh",
        name: "Ảnh Bên Phải + Khung Đổ Bóng",
        icon: "🖼️",
        color: "#16a34a",
        desc: "Kéo ảnh sang BÊN PHẢI → Thẻ Picture Format → Picture Styles → Chọn khung bo góc hoặc đổ bóng",
        ruleSpec: { type: "image_arrange", position: "right", hasStyle: true }
      },
      {
        id: "img-5",
        category: "image",
        categoryLabel: "Chặng Hình ảnh",
        name: "Ảnh Khung Bầu Dục / Bo Tròn Phải",
        icon: "🖼️",
        color: "#16a34a",
        desc: "Kéo ảnh sang BÊN PHẢI → Picture Styles → Chọn khung hình bầu dục/tròn (Oval/Rounded)",
        ruleSpec: { type: "image_arrange", position: "right", hasStyle: true }
      },
      {
        id: "img-6",
        category: "image",
        categoryLabel: "Chặng Hình ảnh",
        name: "Ảnh Bên Trái + Viền Màu (Border)",
        icon: "🖼️",
        color: "#16a34a",
        desc: "Kéo ảnh sang BÊN TRÁI trang chiếu → Picture Format → Picture Border → Kẻ viền màu cho ảnh",
        ruleSpec: { type: "image_arrange", position: "left", hasBorder: true }
      },
      {
        id: "img-7",
        category: "image",
        categoryLabel: "Chặng Hình ảnh",
        name: "Ảnh Phóng To + Hiệu Ứng Đổ Bóng",
        icon: "🖼️",
        color: "#16a34a",
        desc: "Kéo góc phóng to ảnh minh họa cho rõ nét → Picture Effects (hoặc Picture Styles) → Tạo đổ bóng",
        ruleSpec: { type: "image_arrange", minWidthEmu: 2200000, hasStyle: true }
      },
      {
        id: "img-8",
        category: "image",
        categoryLabel: "Chặng Hình ảnh",
        name: "Ảnh Bên Phải + Viền & Khung Nghệ Thuật",
        icon: "🖼️",
        color: "#16a34a",
        desc: "Đặt ảnh BÊN PHẢI → Tạo viền màu (Picture Border) VÀ chọn 1 kiểu khung (Picture Styles)",
        ruleSpec: { type: "image_arrange", position: "right", hasBorder: true, hasStyle: true }
      }
    ],

    // CHẶNG NỀN & HIỆU ỨNG (MÀU TÍM #7c3aed)
    styles: [
      {
        id: "st-1",
        category: "style",
        categoryLabel: "Chặng Nền & Hiệu ứng",
        name: "Màu Nền Trang Chiếu (Solid Fill)",
        icon: "🎨",
        color: "#7c3aed",
        desc: "Thẻ Design → Format Background → Solid fill → Chọn 1 màu nền dịu nhẹ (không để trắng trơn)",
        ruleSpec: { type: "slide_style", requireBgColor: true }
      },
      {
        id: "st-2",
        category: "style",
        categoryLabel: "Chặng Nền & Hiệu ứng",
        name: "Màu Nền Chuyển Sắc (Gradient)",
        icon: "🌈",
        color: "#7c3aed",
        desc: "Thẻ Design → Format Background → Gradient fill → Tô nền chuyển sắc hài hòa cho trang chiếu",
        ruleSpec: { type: "slide_style", requireBgGradient: true }
      },
      {
        id: "st-3",
        category: "style",
        categoryLabel: "Chặng Nền & Hiệu ứng",
        name: "Hiệu Ứng Chuyển Trang (Transitions)",
        icon: "✨",
        color: "#7c3aed",
        desc: "Thẻ Transitions → Chọn 1 hiệu ứng chuyển trang chiếu mượt mà (ví dụ: Fade, Push, Wipe...)",
        ruleSpec: { type: "slide_style", requireTransition: true }
      },
      {
        id: "st-4",
        category: "style",
        categoryLabel: "Chặng Nền & Hiệu ứng",
        name: "Tô Nền Khung Tiêu Đề (Shape Fill)",
        icon: "🖍️",
        color: "#7c3aed",
        desc: "Chọn khung TIÊU ĐỀ → Thẻ Shape Format (hoặc Format) → Shape Fill → Tô màu nền nổi bật cho khung",
        ruleSpec: { type: "slide_style", requireShapeFill: true, target: "title" }
      },
      {
        id: "st-5",
        category: "style",
        categoryLabel: "Chặng Nền & Hiệu ứng",
        name: "Kẻ Viền Khung Nội Dung (Outline)",
        icon: "🔲",
        color: "#7c3aed",
        desc: "Chọn khung NỘI DUNG → Thẻ Shape Format (hoặc Format) → Shape Outline → Kẻ khung viền màu",
        ruleSpec: { type: "slide_style", requireShapeOutline: true, target: "body" }
      },
      {
        id: "st-6",
        category: "style",
        categoryLabel: "Chặng Nền & Hiệu ứng",
        name: "Màu Nền Slide + Chuyển Trang",
        icon: "🌟",
        color: "#7c3aed",
        desc: "Đổi màu nền trang chiếu (Format Background) VÀ chọn thêm 1 hiệu ứng chuyển trang (Transitions)",
        ruleSpec: { type: "slide_style", requireBgColor: true, requireTransition: true }
      },
      {
        id: "st-7",
        category: "style",
        categoryLabel: "Chặng Nền & Hiệu ứng",
        name: "Nền + Viền Cho Khung Tiêu Đề",
        icon: "🏷️",
        color: "#7c3aed",
        desc: "Chọn khung TIÊU ĐỀ → Tô màu nền (Shape Fill) VÀ kẻ viền khung (Shape Outline)",
        ruleSpec: { type: "slide_style", requireShapeFill: true, requireShapeOutline: true, target: "title" }
      },
      {
        id: "st-8",
        category: "style",
        categoryLabel: "Chặng Nền & Hiệu ứng",
        name: "Tô Nền Dịu Khung Nội Dung",
        icon: "💎",
        color: "#7c3aed",
        desc: "Chọn khung NỘI DUNG → Thẻ Shape Format → Shape Fill → Tô màu nền nhạt làm nổi bật chữ",
        ruleSpec: { type: "slide_style", requireShapeFill: true, target: "body" }
      }
    ]
  },

  // 4. TỔNG KẾT 5 PHÚT VÀNG CUỐI TIẾT (3 THẺ + 6 CÂU HỎI ĐỦ CHO MỌI TỔ)
  summaryCards: [
    {
      badge: "BƯỚC 1 • NỘI DUNG & CHỮ",
      color: "#14213d",
      bg: "#f1f5f9",
      title: "Tiêu đề nổi bật, nội dung rõ ràng",
      desc: "Tiêu đề cỡ lớn (32–40pt), căn giữa; nội dung tiếng Việt có dấu, cỡ vừa (18–20pt) dễ đọc từ xa."
    },
    {
      badge: "BƯỚC 2 • ẢNH & MÀU NỀN",
      color: "#16a34a",
      bg: "#f0fdf4",
      title: "Ảnh cân đối, màu nền hài hòa",
      desc: "Đặt ảnh gọn gàng không che mất chữ, thêm viền/khung ảnh và chọn màu nền trang chiếu dịu mắt."
    },
    {
      badge: "BƯỚC 3 • LƯU & THOÁT AN TOÀN",
      color: "#ea580c",
      bg: "#fff7ed",
      title: "Lưu tệp (.pptx) trước khi thoát",
      desc: "Luôn chọn <b>File → Save</b> (hoặc bấm <b>Ctrl + S</b>) vào đúng thư mục rồi mới nhấp nút <b>X</b> thoát phần mềm."
    }
  ],

  consolidationQuiz: [
    {
      id: "c1",
      question: "Để lưu tệp bài trình chiếu PowerPoint (.pptx) đang mở một cách nhanh nhất, em nhấn tổ hợp phím nào?",
      options: ["A. Ctrl + S", "B. Ctrl + Z", "C. Alt + F4 ngay lập tức", "D. Delete"],
      correctIdx: 0,
      points: 100
    },
    {
      id: "c2",
      question: "Để thay đổi màu nền cho trang chiếu PowerPoint, em vào thẻ nào trên thanh công cụ?",
      options: ["A. Thẻ Design → Format Background", "B. Thẻ View → Zoom", "C. Thẻ File → Print", "D. Thẻ Insert → Table"],
      correctIdx: 0,
      points: 100
    },
    {
      id: "c3",
      question: "Khi muốn phóng to hoặc thu nhỏ hình ảnh trên trang chiếu mà không làm ảnh bị méo, em nên kéo chuột ở đâu?",
      options: ["A. Cạnh giữa bên trên", "B. Một trong 4 góc của hình ảnh", "C. Chính giữa bức ảnh", "D. Thanh công cụ phía dưới"],
      correctIdx: 1,
      points: 100
    },
    {
      id: "c4",
      question: "Nút lệnh nào giúp em thoát khỏi phần mềm PowerPoint sau khi đã lưu bài an toàn?",
      options: ["A. Biểu tượng đĩa mềm 💾", "B. Biểu tượng dấu X ở góc trên phải", "C. Biểu tượng dấu trừ —", "D. Biểu tượng kính lúp 🔍"],
      correctIdx: 1,
      points: 100
    },
    {
      id: "c5",
      question: "Khi đặt hình ảnh minh họa lên trang chiếu có sẵn chữ, điều quan trọng nhất cần tránh là gì?",
      options: ["A. Đặt ảnh gọn sang một bên", "B. Để hình ảnh đè che mất dòng chữ nội dung", "C. Chọn viền ảnh đẹp mắt", "D. Cân chỉnh kích thước vừa vặn"],
      correctIdx: 1,
      points: 100
    },
    {
      id: "c6",
      question: "Cỡ chữ nào sau đây phù hợp nhất cho dòng TIÊU ĐỀ chính trên một trang chiếu PowerPoint?",
      options: ["A. Cỡ 10pt", "B. Cỡ 12pt", "C. Cỡ 36pt – 40pt", "D. Cỡ 8pt"],
      correctIdx: 2,
      points: 100
    }
  ]
};
