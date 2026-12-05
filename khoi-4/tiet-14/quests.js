/**
 * Ngân hàng dữ liệu Tiết 14 Khối 4: Bài 8 - Định dạng văn bản trên trang chiếu (Tiết 1)
 * Nguồn dữ liệu duy nhất (Single Source of Truth - DRY) dùng chung cho:
 *   - index.html    (Giáo viên: Mode 1 TV Game Show "Vòng Quay Nhà Thiết Kế" 6 Đơn .pptx & Mode Phòng máy Hybrid)
 *   - hoc-sinh.html (Học sinh Phòng máy độc lập chuẩn V3.1 chia đôi màn hình: 4 mốc lũy tiến công bằng)
 * Chạy 100% Offline-first, sinh & chấm tệp .pptx qua shared/js/pptx-grader.js (kế thừa OoxmlCore).
 */
window.QUESTS_DATA = {
  lessonKey: "K4_T14",
  title: "Bài 8: Định dạng văn bản trên trang chiếu (Tiết 1)",
  starterFileName: "CanhDepQueHuong_Bai8.pptx",

  warmup: {
    id: "w1",
    badge: "📖 HÌNH 28a & 28b - TRANG 34 SGK",
    title: "So sánh hai trang chiếu cùng chủ đề “Cảnh đẹp quê hương”",
    prompt: "Quan sát hai trang chiếu PowerPoint 28a (bên trái) và 28b (bên phải): Trang nào thu hút và dễ đọc hơn? Nhờ đâu?",
    answer: "Trang chiếu 28b đẹp và nổi bật hơn hẳn vì tiêu đề được định dạng cỡ chữ lớn, kiểu chữ đậm nghiêng, màu cam nổi bật; tên tác giả có màu xanh dương rõ ràng giúp người xem phân biệt ngay phần chính và phần phụ."
  },

  ribbonTools: [
    { id: "font", icon: "🔤", label: "Font (Phông chữ)", group: "Nhóm Font", desc: "Thay đổi kiểu dáng chữ (ví dụ: Times New Roman, Arial)." },
    { id: "size", icon: "🔢", label: "Font Size (Cỡ chữ)", group: "Nhóm Font", desc: "Tăng hoặc giảm kích thước to/nhỏ của chữ trên trang chiếu." },
    { id: "bold", icon: "𝐁", label: "Bold (In đậm - B)", group: "Nhóm Font", desc: "Làm nét chữ dày và đậm hơn để nhấn mạnh tiêu đề hoặc từ khóa." },
    { id: "italic", icon: "𝐼", label: "Italic (In nghiêng - I)", group: "Nhóm Font", desc: "Làm chữ nghiêng sang phải để tạo điểm nhấn thanh thoát." },
    { id: "underline", icon: "̲U", label: "Underline (Gạch chân - U)", group: "Nhóm Font", desc: "Kẻ đường gạch chân phía dưới phần văn bản được chọn." },
    { id: "color", icon: "🎨", label: "Font Color (Màu chữ - A)", group: "Nhóm Font", desc: "Thay đổi màu sắc chữ cho hài hòa, dễ đọc trên nền slide." },
    { id: "bullets", icon: "•≡", label: "Bullets (Gạch đầu dòng)", group: "Nhóm Paragraph", desc: "Tạo các dấu đầu dòng gọn gàng khi liệt kê nhiều ý." }
  ],

  practiceSgks: {
    id: "psgk1",
    badge: "📖 LUYỆN TẬP CÂU 1 - TRANG 38 SGK",
    title: "Để cụm từ “Trường em” có kiểu chữ ĐẬM và NGHIÊNG, em sử dụng nút lệnh nào?",
    options: [
      { id: "A", text: "Chỉ nút B" },
      { id: "B", text: "Chỉ nút I" },
      { id: "C", text: "Cả hai nút lệnh B và I" },
      { id: "D", text: "Nút U" }
    ],
    correctIdx: 2,
    explain: "Đáp án C chính xác! Bấm cả nút B (Bold - Đậm) và nút I (Italic - Nghiêng) giúp văn bản vừa đậm vừa nghiêng."
  },

  // =========================================================================
  // A. PHÒNG MÁY (hoc-sinh.html & labPanel): 1 TỆP DUY NHẤT — 4 MỐC LŨY TIẾN
  // =========================================================================
  starterSlides: [
    {
      slideTitle: "Cảnh đẹp quê hương",
      titleStyle: { fontSizePt: 24, bold: false, italic: false, color: "000000", fontName: "Arial", align: "ctr", bullet: false },
      bodyStyle: { fontSizePt: 20, bold: false, italic: false, color: "1F2937", fontName: "Arial", align: "ctr", bullet: false },
      lines: [
        "Nguyễn Thu An - Lớp 4A2"
      ]
    },
    {
      slideTitle: "Trường em thân yêu",
      titleStyle: { fontSizePt: 24, bold: false, italic: false, color: "000000", fontName: "Arial", align: "l", bullet: false },
      bodyStyle: { fontSizePt: 20, bold: false, italic: false, color: "1F2937", fontName: "Arial", align: "l", bullet: false },
      lines: [
        "Sân trường rộng rãi nhiều cây xanh",
        "Thư viện có nhiều sách hay",
        "Phòng Tin học sạch đẹp hiện đại"
      ]
    },
    {
      slideTitle: "Giới thiệu bản thân",
      titleStyle: { fontSizePt: 24, bold: false, italic: false, color: "000000", fontName: "Arial", align: "ctr", bullet: false },
      bodyStyle: { fontSizePt: 20, bold: false, italic: false, color: "1F2937", fontName: "Arial", align: "l", bullet: false },
      lines: [
        "Họ và tên: (Gõ tên của em)",
        "Trường: (Gõ tên trường của em)"
      ]
    }
  ],

  pptxMilestones: [
    {
      id: "m1",
      no: 1,
      pageNo: 1,
      icon: "🎨",
      shortTab: "Mốc 1",
      title: "Trang 1: Định dạng Hình 28b",
      reward: 100,
      samplePreview: {
        title: "Cảnh đẹp quê hương",
        titleCss: "font-size:1.35rem;font-weight:900;font-style:italic;color:#ea580c;",
        body: ["Nguyễn Thu An - Lớp 4A2"],
        bodyCss: "font-size:1rem;font-weight:800;color:#2563eb;"
      },
      checklist: [
        "Bôi đen tiêu đề “Cảnh đẹp quê hương” (Trang 1): chỉnh cỡ chữ lớn (≥ 36), bật B + I và đổi màu Đỏ hoặc Cam",
        "Bôi đen dòng tác giả ở dưới (Trang 1): đổi sang màu Xanh dương"
      ],
      rules: [
        {
          id: "m1_title",
          name: "Tiêu đề Trang 1 nổi bật",
          type: "slide_para_format",
          slideIndex: 0,
          target: "title",
          minSizePt: 36,
          requireBold: true,
          requireItalic: true,
          allowedColorGroups: ["RED", "ORANGE"]
        },
        {
          id: "m1_author",
          name: "Dòng tác giả màu Xanh dương",
          type: "slide_para_format",
          slideIndex: 0,
          target: "body",
          allowedColorGroups: ["BLUE"]
        }
      ]
    },
    {
      id: "m2",
      no: 2,
      pageNo: 2,
      icon: "✨",
      shortTab: "Mốc 2",
      title: "Trang 2: Tiêu đề “Trường em”",
      reward: 100,
      samplePreview: {
        title: "Trường em thân yêu",
        titleCss: "font-size:1.3rem;font-weight:900;font-style:italic;color:#dc2626;",
        body: ["Sân trường rộng rãi nhiều cây xanh", "Thư viện có nhiều sách hay", "Phòng Tin học sạch đẹp hiện đại"],
        bodyCss: "font-size:0.95rem;font-weight:700;color:#475569;"
      },
      checklist: [
        "Chuyển sang Trang 2, bôi đen tiêu đề “Trường em thân yêu”",
        "Bấm cả nút B (Đậm) và I (Nghiêng), chỉnh cỡ chữ ≥ 32 và đổi màu chữ nổi bật (khác đen)"
      ],
      rules: [
        {
          id: "m2_title_style",
          name: "Tiêu đề Trang 2 đậm, nghiêng, cỡ ≥ 32 & có màu",
          type: "slide_para_format",
          slideIndex: 1,
          target: "title",
          minSizePt: 32,
          requireBold: true,
          requireItalic: true,
          requireNonBlackColor: true
        }
      ]
    },
    {
      id: "m3",
      no: 3,
      pageNo: 2,
      icon: "•≡",
      shortTab: "Mốc 3",
      title: "Trang 2: Tạo Gạch đầu dòng (Bullets)",
      reward: 100,
      samplePreview: {
        title: "Trường em thân yêu",
        titleCss: "font-size:1.25rem;font-weight:900;font-style:italic;color:#dc2626;",
        body: ["• Sân trường rộng rãi nhiều cây xanh", "• Thư viện có nhiều sách hay", "• Phòng Tin học sạch đẹp hiện đại"],
        bodyCss: "font-size:0.96rem;font-weight:800;color:#16a34a;text-align:left;"
      },
      checklist: [
        "Bôi đen cả 3 dòng giới thiệu ở Trang 2 → bấm nút Bullets (•≡) để tạo gạch đầu dòng",
        "Đổi 3 dòng gạch đầu dòng sang màu Xanh lá (hoặc Xanh dương)"
      ],
      rules: [
        {
          id: "m3_bullets",
          name: "Gạch đầu dòng Bullets (≥ 3 dòng)",
          type: "slide_para_format",
          slideIndex: 1,
          target: "body",
          minMatchedParas: 3,
          requireBullet: true
        },
        {
          id: "m3_body_color",
          name: "Màu chữ Xanh lá hoặc Xanh dương",
          type: "slide_para_format",
          slideIndex: 1,
          target: "body",
          minMatchedParas: 3,
          allowedColorGroups: ["GREEN", "BLUE"]
        }
      ]
    },
    {
      id: "m4",
      no: 4,
      pageNo: 3,
      icon: "🏫",
      shortTab: "Mốc 4",
      title: "Trang 3: Tự giới thiệu bản thân",
      reward: 100,
      samplePreview: {
        title: "Giới thiệu bản thân",
        titleCss: "font-size:1.28rem;font-weight:900;color:#ea580c;",
        body: ["Họ và tên: Trần Minh Khôi", "Trường: Tiểu học Thân Yêu"],
        bodyCss: "font-size:1rem;font-weight:800;font-style:italic;color:#2563eb;text-align:left;"
      },
      checklist: [
        "Sang Trang 3, gõ Họ và tên + Tên trường của em (thay dòng mẫu, có dấu tiếng Việt)",
        "Định dạng đẹp cho Trang 3: cỡ chữ lớn (≥ 28), có dùng B hoặc I và đổi màu chữ nổi bật"
      ],
      rules: [
        {
          id: "m4_intro_text",
          name: "Gõ Họ tên & Tên trường có dấu",
          type: "slide_text_check",
          slideIndex: 2,
          target: "body",
          minLines: 2,
          minChars: 12,
          requireVietnamese: true,
          disallowSubstrings: ["go ten cua em", "go ten truong"]
        },
        {
          id: "m4_intro_fmt",
          name: "Định dạng cỡ ≥ 28, kiểu B/I & màu nổi bật",
          type: "slide_style_variety",
          slideIndex: 2,
          minLargeSizePt: 28,
          requireAnyBoldOrItalic: true,
          requireColoredText: true
        }
      ]
    }
  ],

  // =========================================================================
  // B. GAME SHOW TV: "VÒNG QUAY NHÀ THIẾT KẾ" — 6 ĐƠN .PPTX (ĐỦ CHO 2–6 TỔ)
  // =========================================================================
  wheelSegments: [
    { id: "w1", label: "+100 Xu", short: "100 Xu", reward: 100, color: "#2563eb", note: "Gói Khởi Động Chuẩn" },
    { id: "w2", label: "+150 Xu", short: "150 Xu", reward: 150, color: "#16a34a", note: "Gói Tăng Tốc Nhanh" },
    { id: "w3", label: "🔥 +200 Xu", short: "x2 · 200", reward: 200, color: "#ea580c", note: "Nhân Đôi Điểm Thưởng!" },
    { id: "w4", label: "+120 Xu", short: "120 Xu", reward: 120, color: "#0891b2", note: "Gói Sáng Tạo" },
    { id: "w5", label: "👑 +180 Xu", short: "180 Xu", reward: 180, color: "#7c3aed", note: "Đơn Hàng Vàng!" },
    { id: "w6", label: "💎 +250 Xu", short: "VIP 250", reward: 250, color: "#dc2626", note: "SIÊU SAO THIẾT KẾ!" }
  ],

  juryBet: {
    correctBonus: 50,
    wrongPenalty: 30
  },

  tvOrders: [
    {
      id: "ord1",
      code: "Đơn #1",
      icon: "🌄",
      title: "Trang bìa Hình 28b",
      fileName: "Don1_CanhDepQueHuong.pptx",
      samplePreview: {
        title: "Cảnh đẹp quê hương",
        titleCss: "font-size:1.35rem;font-weight:900;font-style:italic;color:#ea580c;",
        body: ["Nguyễn Thu An - Lớp 4A2"],
        bodyCss: "font-size:1rem;font-weight:800;color:#2563eb;"
      },
      tasks: [
        "Bôi đen tiêu đề “Cảnh đẹp quê hương”: chỉnh cỡ ≥ 36, bật B + I và đổi màu Đỏ hoặc Cam.",
        "Bôi đen dòng tác giả bên dưới: đổi sang màu Xanh dương."
      ],
      starterSlides: [
        {
          slideTitle: "Cảnh đẹp quê hương",
          titleStyle: { fontSizePt: 22, bold: false, italic: false, color: "000000", fontName: "Arial", align: "ctr", bullet: false },
          bodyStyle: { fontSizePt: 20, bold: false, italic: false, color: "1F2937", fontName: "Arial", align: "ctr", bullet: false },
          lines: ["Nguyễn Thu An - Lớp 4A2"]
        }
      ],
      rules: [
        { id: "o1_title", name: "Tiêu đề cỡ ≥ 36, B + I, màu Đỏ/Cam", type: "slide_para_format", slideIndex: 0, target: "title", minSizePt: 36, requireBold: true, requireItalic: true, allowedColorGroups: ["RED", "ORANGE"] },
        { id: "o1_body", name: "Dòng tác giả màu Xanh dương", type: "slide_para_format", slideIndex: 0, target: "body", allowedColorGroups: ["BLUE"] }
      ]
    },
    {
      id: "ord2",
      code: "Đơn #2",
      icon: "🏫",
      title: "Tiêu đề “Trường em”",
      fileName: "Don2_TruongEmThanYeu.pptx",
      samplePreview: {
        title: "Trường em thân yêu",
        titleCss: "font-size:1.35rem;font-weight:900;font-style:italic;color:#dc2626;",
        body: ["Nơi chắp cánh ước mơ tuổi thơ"],
        bodyCss: "font-size:1rem;font-weight:800;font-style:italic;color:#2563eb;"
      },
      tasks: [
        "Bôi đen tiêu đề “Trường em thân yêu”: bật cả B (Đậm) và I (Nghiêng), cỡ ≥ 36, màu Đỏ hoặc Cam.",
        "Bôi đen câu giới thiệu bên dưới: bật In nghiêng (I) và đổi sang màu Xanh dương."
      ],
      starterSlides: [
        {
          slideTitle: "Trường em thân yêu",
          titleStyle: { fontSizePt: 22, bold: false, italic: false, color: "000000", fontName: "Arial", align: "ctr", bullet: false },
          bodyStyle: { fontSizePt: 20, bold: false, italic: false, color: "1F2937", fontName: "Arial", align: "ctr", bullet: false },
          lines: ["Nơi chắp cánh ước mơ tuổi thơ"]
        }
      ],
      rules: [
        { id: "o2_title", name: "Tiêu đề B + I, cỡ ≥ 36, màu Đỏ/Cam", type: "slide_para_format", slideIndex: 0, target: "title", minSizePt: 36, requireBold: true, requireItalic: true, allowedColorGroups: ["RED", "ORANGE"] },
        { id: "o2_body", name: "Câu dưới In nghiêng (I) & màu Xanh dương", type: "slide_para_format", slideIndex: 0, target: "body", requireItalic: true, allowedColorGroups: ["BLUE"] }
      ]
    },
    {
      id: "ord3",
      code: "Đơn #3",
      icon: "•≡",
      title: "Danh thắng có Bullets",
      fileName: "Don3_DanhThangVietNam.pptx",
      samplePreview: {
        title: "Danh thắng Việt Nam",
        titleCss: "font-size:1.3rem;font-weight:900;color:#2563eb;",
        body: ["• Vịnh Hạ Long", "• Hồ Hoàn Kiếm", "• Sông Hương"],
        bodyCss: "font-size:0.98rem;font-weight:800;color:#16a34a;text-align:left;"
      },
      tasks: [
        "Bôi đen tiêu đề “Danh thắng Việt Nam”: cỡ ≥ 32, bật In đậm (B) và đổi màu Xanh dương.",
        "Bôi đen 3 dòng địa danh bên dưới: bật Gạch đầu dòng (Bullets •≡) và đổi sang màu Xanh lá."
      ],
      starterSlides: [
        {
          slideTitle: "Danh thắng Việt Nam",
          titleStyle: { fontSizePt: 22, bold: false, italic: false, color: "000000", fontName: "Arial", align: "l", bullet: false },
          bodyStyle: { fontSizePt: 20, bold: false, italic: false, color: "1F2937", fontName: "Arial", align: "l", bullet: false },
          lines: ["Vịnh Hạ Long", "Hồ Hoàn Kiếm", "Sông Hương"]
        }
      ],
      rules: [
        { id: "o3_title", name: "Tiêu đề cỡ ≥ 32, B, màu Xanh dương", type: "slide_para_format", slideIndex: 0, target: "title", minSizePt: 32, requireBold: true, allowedColorGroups: ["BLUE"] },
        { id: "o3_bullets", name: "3 địa danh bật Bullets & màu Xanh lá", type: "slide_para_format", slideIndex: 0, target: "body", minMatchedParas: 3, requireBullet: true, allowedColorGroups: ["GREEN"] }
      ]
    },
    {
      id: "ord4",
      code: "Đơn #4",
      icon: "🏅",
      title: "Khẩu hiệu Đậm & Gạch chân",
      fileName: "Don4_KhauHieuLopHoc.pptx",
      samplePreview: {
        title: "Chăm ngoan học giỏi",
        titleCss: "font-size:1.35rem;font-weight:900;text-decoration:underline;color:#2563eb;",
        body: ["Tập thể lớp 4 thân yêu"],
        bodyCss: "font-size:1rem;font-weight:800;color:#ea580c;"
      },
      tasks: [
        "Bôi đen tiêu đề “Chăm ngoan học giỏi”: cỡ ≥ 36, bật In đậm (B) + Gạch chân (U), màu Xanh dương.",
        "Bôi đen dòng “Tập thể lớp 4 thân yêu”: đổi sang màu Cam hoặc Đỏ."
      ],
      starterSlides: [
        {
          slideTitle: "Chăm ngoan học giỏi",
          titleStyle: { fontSizePt: 22, bold: false, italic: false, color: "000000", fontName: "Arial", align: "ctr", bullet: false },
          bodyStyle: { fontSizePt: 20, bold: false, italic: false, color: "1F2937", fontName: "Arial", align: "ctr", bullet: false },
          lines: ["Tập thể lớp 4 thân yêu"]
        }
      ],
      rules: [
        { id: "o4_title", name: "Tiêu đề cỡ ≥ 36, B + U, màu Xanh dương", type: "slide_para_format", slideIndex: 0, target: "title", minSizePt: 36, requireBold: true, requireUnderline: true, allowedColorGroups: ["BLUE"] },
        { id: "o4_body", name: "Dòng dưới màu Cam hoặc Đỏ", type: "slide_para_format", slideIndex: 0, target: "body", allowedColorGroups: ["ORANGE", "RED"] }
      ]
    },
    {
      id: "ord5",
      code: "Đơn #5",
      icon: "💻",
      title: "Nội quy phòng Tin học",
      fileName: "Don5_NoiQuyPhongMay.pptx",
      samplePreview: {
        title: "Nội quy phòng Tin học",
        titleCss: "font-size:1.3rem;font-weight:900;color:#dc2626;",
        body: ["• Ngồi đúng tư thế", "• Giữ trật tự lắng nghe", "• Tắt máy đúng cách"],
        bodyCss: "font-size:0.98rem;font-weight:800;color:#2563eb;text-align:left;"
      },
      tasks: [
        "Bôi đen tiêu đề “Nội quy phòng Tin học”: cỡ ≥ 32, bật In đậm (B), màu Đỏ hoặc Cam.",
        "Bôi đen 3 dòng nội quy: bật Gạch đầu dòng (Bullets •≡) và đổi sang màu Xanh dương."
      ],
      starterSlides: [
        {
          slideTitle: "Nội quy phòng Tin học",
          titleStyle: { fontSizePt: 22, bold: false, italic: false, color: "000000", fontName: "Arial", align: "l", bullet: false },
          bodyStyle: { fontSizePt: 20, bold: false, italic: false, color: "1F2937", fontName: "Arial", align: "l", bullet: false },
          lines: ["Ngồi đúng tư thế", "Giữ trật tự lắng nghe", "Tắt máy đúng cách"]
        }
      ],
      rules: [
        { id: "o5_title", name: "Tiêu đề cỡ ≥ 32, B, màu Đỏ/Cam", type: "slide_para_format", slideIndex: 0, target: "title", minSizePt: 32, requireBold: true, allowedColorGroups: ["RED", "ORANGE"] },
        { id: "o5_bullets", name: "3 dòng nội quy bật Bullets & màu Xanh dương", type: "slide_para_format", slideIndex: 0, target: "body", minMatchedParas: 3, requireBullet: true, allowedColorGroups: ["BLUE"] }
      ]
    },
    {
      id: "ord6",
      code: "Đơn #6",
      icon: "🌟",
      title: "Tự giới thiệu bản thân",
      fileName: "Don6_GioiThieuBanThan.pptx",
      samplePreview: {
        title: "Giới thiệu bản thân",
        titleCss: "font-size:1.3rem;font-weight:900;color:#ea580c;",
        body: ["Họ và tên: Lê Minh Anh", "Trường: Tiểu học Thân Yêu"],
        bodyCss: "font-size:1rem;font-weight:800;font-style:italic;color:#2563eb;text-align:left;"
      },
      tasks: [
        "Xóa chữ mẫu, gõ Họ và tên + Tên trường (có dấu tiếng Việt, ít nhất 2 dòng).",
        "Tự định dạng thật đẹp: cỡ chữ lớn ≥ 28, có dùng B hoặc I và đổi màu chữ nổi bật."
      ],
      starterSlides: [
        {
          slideTitle: "Giới thiệu bản thân",
          titleStyle: { fontSizePt: 22, bold: false, italic: false, color: "000000", fontName: "Arial", align: "ctr", bullet: false },
          bodyStyle: { fontSizePt: 20, bold: false, italic: false, color: "1F2937", fontName: "Arial", align: "l", bullet: false },
          lines: ["Họ và tên: (Gõ tên của em)", "Trường: (Gõ tên trường của em)"]
        }
      ],
      rules: [
        { id: "o6_text", name: "Gõ Họ tên & Tên trường có dấu", type: "slide_text_check", slideIndex: 0, target: "body", minLines: 2, minChars: 12, requireVietnamese: true, disallowSubstrings: ["go ten cua em", "go ten truong"] },
        { id: "o6_fmt", name: "Định dạng cỡ ≥ 28, B/I & màu nổi bật", type: "slide_style_variety", slideIndex: 0, minLargeSizePt: 28, requireAnyBoldOrItalic: true, requireColoredText: true }
      ]
    }
  ],

  summaryCards: [
    {
      badge: "Ý 1 • VỊ TRÍ LỆNH",
      color: "#14213d",
      bg: "#f1f5f9",
      title: "Dải lệnh Home → Nhóm Font",
      desc: "Các nút đổi <b>phông chữ, cỡ chữ, kiểu chữ (B, I, U) và màu chữ</b> đều nằm trong nhóm <b>Font</b> trên dải lệnh <b>Home</b>."
    },
    {
      badge: "Ý 2 • NGUYÊN TẮC VÀNG",
      color: "#ea580c",
      bg: "#fff7ed",
      title: "Chọn văn bản trước",
      desc: "Luôn <b>chọn (bôi đen)</b> phần văn bản trên trang chiếu trước khi bấm bất kỳ nút định dạng nào."
    },
    {
      badge: "Ý 3 • GẠCH ĐẦU DÒNG",
      color: "#16a34a",
      bg: "#f0fdf4",
      title: "Dùng Bullets trình bày ý",
      desc: "Sử dụng nút <b>Bullets</b> (nhóm Paragraph) giúp các ý liệt kê trên trang chiếu rõ ràng và đẹp mắt hơn."
    }
  ],

  consolidationQuiz: [
    {
      id: "c1",
      question: "Để định dạng phông chữ, cỡ chữ, màu chữ trên trang chiếu PowerPoint, em vào dải lệnh nào?",
      options: ["A. Insert", "B. Home (nhóm Font)", "C. Design", "D. View"],
      correctIdx: 1,
      points: 100
    },
    {
      id: "c2",
      question: "Bước đầu tiên cần làm trước khi bấm nút đổi màu hoặc cỡ chữ là gì?",
      options: ["A. Chọn phần văn bản cần định dạng", "B. Bấm dấu X thoát phần mềm", "C. Xóa trang chiếu", "D. Tắt màn hình"],
      correctIdx: 0,
      points: 100
    },
    {
      id: "c3",
      question: "Nút lệnh chữ B trong nhóm Font có chức năng gì?",
      options: ["A. Gạch chân", "B. In nghiêng", "C. In đậm", "D. Gạch đầu dòng"],
      correctIdx: 2,
      points: 100
    },
    {
      id: "c4",
      question: "Muốn trình bày danh sách các ý rõ ràng bằng dấu chấm tròn ở đầu dòng, em dùng nút nào?",
      options: ["A. Font Color", "B. Bullets", "C. Font Size", "D. Italic (I)"],
      correctIdx: 1,
      points: 100
    },
    {
      id: "c5",
      question: "Nút lệnh nào giúp đổi màu chữ trên trang chiếu?",
      options: ["A. Font Color (chữ A gạch màu)", "B. Bold (B)", "C. Underline (U)", "D. New Slide"],
      correctIdx: 0,
      points: 100
    },
    {
      id: "c6",
      question: "Khi thực hành gõ Họ tên và Tên trường lên trang chiếu, định dạng thế nào là hợp lý nhất?",
      options: [
        "A. Mỗi chữ một màu chói mắt, cỡ chữ siêu nhỏ",
        "B. Cỡ chữ đủ lớn, màu hài hòa nổi bật trên nền trang chiếu",
        "C. Viết không dấu cho nhanh",
        "D. Chỉ chọn màu chữ trùng màu nền"
      ],
      correctIdx: 1,
      points: 100
    }
  ]
};

/**
 * Helper dùng chung cho cả index.html (GV) và hoc-sinh.html (HS):
 * Tải tệp .pptx mẫu (4 mốc phòng máy hoặc từng đơn trong 6 Đơn TV) và chấm XML tự động.
 */
window.Bai8T1Grader = (function () {
  function getData() {
    return window.QUESTS_DATA || {};
  }

  async function downloadStarterPptx(customName) {
    const data = getData();
    if (!window.PptxGrader || typeof window.PptxGrader.downloadPptx !== "function") {
      throw new Error("Thiếu module PptxGrader để tạo tệp .pptx mẫu.");
    }
    const filename = customName || data.starterFileName || "CanhDepQueHuong_Bai8.pptx";
    return await window.PptxGrader.downloadPptx(filename, data.starterSlides || []);
  }

  async function downloadTvOrderPptx(order) {
    if (!order || !window.PptxGrader || typeof window.PptxGrader.downloadPptx !== "function") {
      throw new Error("Thiếu dữ liệu đơn thiết kế hoặc PptxGrader.");
    }
    return await window.PptxGrader.downloadPptx(order.fileName || "DonThietKe.pptx", order.starterSlides || []);
  }

  async function gradeAllMilestones(file) {
    const data = getData();
    const milestones = data.pptxMilestones || [];
    if (!window.PptxGrader || !window.PptxGrader.PptxGraderEngine) {
      return { ok: false, error: "Chưa nạp bộ chấm PptxGrader." };
    }
    try {
      const doc = await window.PptxGrader.PptxGraderEngine.loadDocument(file);
      const fileName = (file && file.name) ? file.name : "";
      const slidesPreview = (doc.slides || []).map((sl, idx) => ({
        page: idx + 1,
        text: String(sl.allText || "").replace(/\s+/g, " ").trim().slice(0, 180),
        lines: sl.nonEmptyLineCount || 0,
        images: (sl.pictures || []).length
      }));
      const results = {};
      milestones.forEach(m => {
        const details = (m.rules || []).map(r => window.PptxGrader.PptxGraderEngine.evaluateRule(doc, r, fileName));
        const passedCount = details.filter(d => d.passed).length;
        const totalCount = details.length;
        results[m.id] = {
          id: m.id,
          pass: totalCount > 0 ? passedCount === totalCount : true,
          passedCount,
          totalCount,
          details,
          slidesPreview
        };
      });
      return { ok: true, fileName, slideCount: doc.slideCount, slidesPreview, results };
    } catch (err) {
      return { ok: false, error: `⚠️ Không đọc được tệp .pptx: ${err.message || "Tệp không hợp lệ"}` };
    }
  }

  async function gradeTvOrder(file, order) {
    if (!order || !window.PptxGrader || !window.PptxGrader.PptxGraderEngine) {
      return { ok: false, error: "Chưa nạp bộ chấm PptxGrader." };
    }
    try {
      const doc = await window.PptxGrader.PptxGraderEngine.loadDocument(file);
      const fileName = (file && file.name) ? file.name : "";
      const details = (order.rules || []).map(r => window.PptxGrader.PptxGraderEngine.evaluateRule(doc, r, fileName));
      const passedCount = details.filter(d => d.passed).length;
      const totalCount = details.length;
      return {
        ok: true,
        fileName,
        slideCount: doc.slideCount,
        pass: totalCount > 0 ? passedCount === totalCount : true,
        passedCount,
        totalCount,
        details
      };
    } catch (err) {
      return { ok: false, error: `⚠️ Không đọc được tệp .pptx: ${err.message || "Tệp không hợp lệ"}` };
    }
  }

  return {
    downloadStarterPptx,
    downloadTvOrderPptx,
    gradeAllMilestones,
    gradeTvOrder
  };
})();
