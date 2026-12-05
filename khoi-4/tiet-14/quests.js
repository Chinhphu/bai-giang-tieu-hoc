/**
 * Ngân hàng dữ liệu Tiết 14 Khối 4: Bài 8 - Định dạng văn bản trên trang chiếu (Tiết 1)
 * Nguồn dữ liệu duy nhất (Single Source of Truth - DRY) dùng chung cho:
 *   - index.html (Giáo viên: Mode 1 TV & Mode Phòng máy Hybrid)
 *   - hoc-sinh.html (Học sinh Phòng máy độc lập chuẩn V3.1 chia đôi màn hình)
 * Chạy 100% Offline-first, sinh tệp .pptx mẫu bằng PptxGrader (OoxmlCore).
 */
window.QUESTS_DATA = {
  lessonKey: "K4_T14",
  title: "Bài 8: Định dạng văn bản trên trang chiếu (Tiết 1)",
  starterFileName: "CanhDepQueHuong_Bai8.pptx",

  warmup: {
    id: "w1",
    badge: "📖 HÌNH 28a & 28b - TRANG 34 SGK",
    title: "So sánh hai trang chiếu cùng chủ đề “Cảnh đẹp quê hương”",
    prompt: "Quan sát Hình 28a (bên trái) và Hình 28b (bên phải): Hai trang chiếu có gì khác nhau và trang nào dễ nhìn, ấn tượng hơn?",
    answer: "Trang chiếu 28b đẹp và nổi bật hơn vì tiêu đề được định dạng cỡ chữ lớn hơn, màu cam nổi bật, kiểu chữ đậm nghiêng; tên tác giả cũng có màu xanh dương rõ ràng giúp người xem phân biệt ngay phần chính và phần phụ."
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

  // Tệp PowerPoint gốc sinh động bằng JS (chưa định dạng đẹp & chưa bật Bullets)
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

  // 4 Mốc thực hành PowerPoint thật (.pptx) — Chấm lũy tiến trên cùng 1 tệp CanhDepQueHuong_Bai8.pptx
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

  // Mini-game dự phòng/khởi động tay trên TV: Bác Sĩ Trang Chiếu (6 ca mô phỏng Ribbon)
  slideDoctorCases: [
    {
      id: "doc1",
      patient: "Ca 1 • Tiêu đề mờ nhạt",
      instruction: "Chọn dòng TIÊU ĐỀ rồi chỉnh: Cỡ chữ Lớn (40) + In đậm (B) + Màu Đỏ.",
      targetLine: "title",
      initialState: {
        title: { text: "CẢNH ĐẸP QUÊ HƯƠNG", size: 22, bold: false, italic: false, underline: false, color: "#64748b", bullets: false },
        body: { text: "Nguyễn Thu An - Lớp 4A2", size: 22, bold: false, italic: false, underline: false, color: "#334155", bullets: false }
      },
      required: { size: 40, bold: true, italic: false, underline: false, color: "#dc2626", bullets: false },
      points: 100
    },
    {
      id: "doc2",
      patient: "Ca 2 • Tên tác giả đơn điệu",
      instruction: "Chọn dòng NỘI DUNG (tên tác giả) rồi chỉnh: In nghiêng (I) + Màu Xanh dương.",
      targetLine: "body",
      initialState: {
        title: { text: "CẢNH ĐẸP QUÊ HƯƠNG", size: 40, bold: true, italic: false, underline: false, color: "#dc2626", bullets: false },
        body: { text: "Lê Đăng Khoa - Lớp 4A2", size: 24, bold: false, italic: false, underline: false, color: "#475569", bullets: false }
      },
      required: { bold: false, italic: true, underline: false, color: "#2563eb", bullets: false },
      points: 100
    },
    {
      id: "doc3",
      patient: "Ca 3 • Cụm từ “Trường em” (SGK Tr.38)",
      instruction: "Chọn dòng TIÊU ĐỀ “TRƯỜNG EM” rồi chỉnh: Vừa Đậm (B) vừa Nghiêng (I) + Cỡ chữ 40.",
      targetLine: "title",
      initialState: {
        title: { text: "TRƯỜNG EM THÂN YÊU", size: 24, bold: false, italic: false, underline: false, color: "#14213d", bullets: false },
        body: { text: "Nơi chắp cánh ước mơ tuổi thơ", size: 22, bold: false, italic: false, underline: false, color: "#334155", bullets: false }
      },
      required: { bold: true, italic: true, underline: false, size: 40, bullets: false },
      points: 100
    },
    {
      id: "doc4",
      patient: "Ca 4 • Danh sách thiếu Gạch đầu dòng",
      instruction: "Chọn phần NỘI DUNG liệt kê địa danh rồi bật nút Gạch đầu dòng (Bullets) + Màu Xanh lá.",
      targetLine: "body",
      initialState: {
        title: { text: "DANH THẮNG QUÊ HƯƠNG", size: 36, bold: true, italic: false, underline: false, color: "#2563eb", bullets: false },
        body: { text: "Sông Hương • Đồi Vọng Cảnh • Núi Ngự Bình", size: 22, bold: false, italic: false, underline: false, color: "#334155", bullets: false }
      },
      required: { bold: false, italic: false, underline: false, bullets: true, color: "#16a34a" },
      points: 100
    },
    {
      id: "doc5",
      patient: "Ca 5 • Nhấn mạnh câu khẩu hiệu",
      instruction: "Chọn dòng TIÊU ĐỀ rồi bật: In đậm (B) + Gạch chân (U) + Màu Xanh dương.",
      targetLine: "title",
      initialState: {
        title: { text: "CHĂM NGOAN HỌC GIỎI", size: 32, bold: false, italic: false, underline: false, color: "#475569", bullets: false },
        body: { text: "Tập thể lớp 4A1", size: 22, bold: false, italic: true, underline: false, color: "#334155", bullets: false }
      },
      required: { bold: true, italic: false, underline: true, color: "#2563eb", bullets: false },
      points: 100
    },
    {
      id: "doc6",
      patient: "Ca 6 • Chữ tiêu đề quá nhỏ",
      instruction: "Chọn dòng TIÊU ĐỀ rồi phóng lên Cỡ chữ 40 + In đậm (B) + Màu Đỏ.",
      targetLine: "title",
      initialState: {
        title: { text: "EM YÊU TIN HỌC", size: 16, bold: false, italic: false, underline: false, color: "#1e293b", bullets: false },
        body: { text: "Học mà chơi - Chơi mà học", size: 22, bold: false, italic: false, underline: false, color: "#334155", bullets: false }
      },
      required: { size: 40, bold: true, italic: false, underline: false, color: "#dc2626", bullets: false },
      points: 100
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
 * Tải tệp thực hành gốc .pptx và chấm lũy tiến 4 mốc Bài 8 (Tiết 1).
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

  async function gradeMilestone(file, milestoneId) {
    const out = await gradeAllMilestones(file);
    if (!out.ok) return out;
    const one = out.results[milestoneId];
    if (!one) return { ok: false, error: "Không tìm thấy mốc chấm điểm." };
    return Object.assign({ ok: true, fileName: out.fileName, slideCount: out.slideCount }, one);
  }

  return {
    downloadStarterPptx,
    gradeAllMilestones,
    gradeMilestone
  };
})();
