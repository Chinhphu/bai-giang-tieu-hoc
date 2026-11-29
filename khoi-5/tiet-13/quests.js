/**
 * Ngân hàng dữ liệu Tiết 13 Khối 5: Bài 7 - Thực hành soạn thảo văn bản (Tiết 1)
 * Nguồn dữ liệu duy nhất (Single Source of Truth) + Bộ chấm XML .docx chuyên biệt cho Bài 7.
 * Chạy 100% Offline-first, tương thích hoàn toàn với ../../shared/js/ooxml-core.js và docx-grader.js.
 */
(function (window) {
  'use strict';

  // =========================================================================
  // 1. DỮ LIỆU TIẾT HỌC (SLIDE 1 -> SLIDE 5)
  // =========================================================================
  const STARTER_RAW_LINES = [
    "TRẺ EM HÔM NAY THẾ GIỚI NGÀY MAI",
    "Trẻ em hôm nay.",
    "Thế giới ngày mai.",
    "Đó là vần thơ",
    "cũng là câu hát.",
    "Đo la van tho sai chinh ta bi du mot dong.",
    "Trẻ em hôm nay.",
    "Thế giới ngày mai.",
    "Xin được nhắc ngàn lần hơn thế.",
    "Trái đất chưa im tiếng bom rơi.",
    "Xin điệp khúc triệu lần hơn thế",
    "bao trẻ em còn đói rách trên đời.",
    "Bạn có nghe trẻ em khóc trẻ em cười.",
    "Bạn có nghe trẻ em khóc trẻ em cười.",
    "Nhạc: Lê Mây",
    "Lời thơ: Phùng Ngọc Hùng"
  ];

  // 6 mảnh kỹ thuật nguyên tử phủ trọn vẹn 100% Nhiệm vụ 1 & Nhiệm vụ 2 SGK Bài 7 (Tiết 1)
  const ATOMIC_FRAGMENTS = {
    M1: {
      id: "M1",
      code: "NV1a • Dọn rác & Di chuyển",
      shortTitle: "Xóa dòng gõ lỗi & Dời tên tác giả",
      tasks: [
        "Chọn (bôi đen) và xóa sạch dòng gõ sai chính tả bị dư ở giữa bài bằng Delete hoặc Backspace.",
        "Di chuyển (Cut: Ctrl + X → Paste: Ctrl + V) 2 dòng tác giả (Nhạc: Lê Mây / Lời thơ: Phùng Ngọc Hùng) từ cuối bài lên ngay dưới tiêu đề."
      ],
      rules: [
        { id: "m1_typo", type: "typo_deleted", name: "Đã xóa dòng gõ thừa sai chính tả" },
        { id: "m1_author_move", type: "author_moved_top", name: "Đã di chuyển (Cut–Paste) 2 dòng tác giả lên ngay dưới tiêu đề (không bị lặp)" }
      ]
    },
    M2: {
      id: "M2",
      code: "NV1a • Sao chép điệp khúc",
      shortTitle: "Nhân bản điệp khúc cuối Lần 1",
      tasks: [
        "Dùng lệnh Sao chép (Copy: Ctrl + C → Paste: Ctrl + V) nhân bản 2 dòng điệp khúc “Trẻ em hôm nay.” và “Thế giới ngày mai.” xuống cuối bài (sau câu “Bạn có nghe trẻ em khóc trẻ em cười.”)."
      ],
      rules: [
        { id: "m2_chorus", type: "chorus_repeated", minPairs: 3, name: "Đã sao chép bổ sung cụm điệp khúc xuống cuối Lần 1 (đủ 3 cụm như Hình 38)" }
      ]
    },
    M3: {
      id: "M3",
      code: "NV1b • Chèn hình ảnh & Ghi nguồn",
      shortTitle: "Chèn ảnh minh họa & Ghi nguồn ảnh",
      tasks: [
        "Chèn hình ảnh minh họa (hinh-tre-em.png) vào văn bản (Insert → Pictures), chỉnh kích thước và bố trí vị trí gọn gàng (Layout Options → Square).",
        "Gõ dòng thông tin nguồn hình ảnh ở cuối văn bản: (Nguồn hình ảnh: shutterstock.com)"
      ],
      rules: [
        { id: "m3_img", type: "image_exists", name: "Đã chèn hình ảnh minh họa vào văn bản Word" },
        { id: "m3_src", type: "source_text", name: "Đã gõ dòng thông tin nguồn hình ảnh (Nguồn hình ảnh: shutterstock.com)" }
      ]
    },
    M4: {
      id: "M4",
      code: "NV1c • Định dạng tổng thể & Tiêu đề",
      shortTitle: "Phông Calibri 13 xanh & Tiêu đề đỏ đậm 16",
      tasks: [
        "Chọn toàn bộ văn bản (Ctrl + A): đổi phông chữ Calibri, cỡ chữ 13, màu chữ xanh dương.",
        "Chọn riêng tên bài hát “TRẺ EM HÔM NAY THẾ GIỚI NGÀY MAI”: kiểu chữ đậm (B), cỡ chữ 16, màu chữ đỏ."
      ],
      rules: [
        { id: "m4_body", type: "body_font_calibri_13_blue", name: "Toàn bộ nội dung bài hát: phông Calibri, cỡ 13, màu xanh dương" },
        { id: "m4_title", type: "title_format_red_16_bold", name: "Tên bài hát: in đậm (B), cỡ chữ 16, màu đỏ" }
      ]
    },
    M5: {
      id: "M5",
      code: "NV1c–d • Định dạng chi tiết & Lưu Lần 1",
      shortTitle: "In nghiêng tác giả/nguồn & Tô vàng điệp khúc",
      tasks: [
        "Chọn 2 dòng tác giả (dòng 2, 3) và dòng cuối cùng (nguồn hình ảnh): định dạng kiểu chữ nghiêng (I).",
        "Đổi màu chữ sang màu vàng (hoặc vàng cam) cho toàn bộ các cụm từ “Trẻ em hôm nay.” và “Thế giới ngày mai.” như Hình 38.",
        "Rà soát lỗi chính tả và lưu tệp với tên TreEmHomNay.docx (Ctrl + S)."
      ],
      rules: [
        { id: "m5_italic", type: "author_and_source_italic", name: "Hai dòng tác giả và dòng nguồn hình ảnh đều được in nghiêng (I)" },
        { id: "m5_yellow", type: "chorus_yellow", minPairs: 3, name: "Các cụm “Trẻ em hôm nay.” / “Thế giới ngày mai.” có màu vàng/vàng cam" }
      ]
    },
    M6: {
      id: "M6",
      code: "NV2a–b • Bổ sung Lần 1 & Lần 2",
      shortTitle: "Tạo (Lần 1), sao chép thành (Lần 2) & Xóa nguồn lặp",
      tasks: [
        "Đặt con trỏ cuối dòng 3 (Lời thơ: Phùng Ngọc Hùng), nhấn Enter xuống dòng, gõ (Lần 1) và định dạng in nghiêng (I) + gạch chân (U) như Hình 39.",
        "Sao chép toàn bộ phần văn bản từ dòng 4 (Lần 1) đến hết, dán vào vị trí cuối cùng của văn bản.",
        "Sửa (Lần 1) ở phần mới dán thành (Lần 2) và xóa bỏ dòng nguồn hình ảnh bị lặp nằm ngay trước (Lần 2). Lưu hoàn thiện tệp (Ctrl + S)."
      ],
      rules: [
        { id: "m6_lan1", type: "lan1_italic_underline", name: "Có dòng (Lần 1) được định dạng in nghiêng (I) + gạch chân (U)" },
        { id: "m6_lan2", type: "lan2_and_duplicated_body", name: "Đã sao chép bổ sung đầy đủ lời hát (Lần 2) ở cuối văn bản" },
        { id: "m6_dedup", type: "source_single_at_end", name: "Đã xóa dòng nguồn hình ảnh bị lặp trước (Lần 2) — chỉ còn 1 dòng nguồn ở cuối bài" }
      ]
    }
  };

  // Ma trận gom gói Hợp đồng linh hoạt theo đúng số tổ (2 -> 6 tổ)
  const TEAM_CONTRACT_PLANS = {
    2: [
      { title: "Hợp đồng 1: Hoàn thiện toàn bộ Nhiệm vụ 1 (Hình 38)", fragments: ["M1", "M2", "M3", "M4", "M5"], reward: 450 },
      { title: "Hợp đồng 2: Bổ sung lời hát Lần 1 – Lần 2 (Nhiệm vụ 2)", fragments: ["M6"], reward: 350 }
    ],
    3: [
      { title: "Hợp đồng 1: Dọn lỗi, di chuyển tác giả & nhân bản điệp khúc", fragments: ["M1", "M2"], reward: 300 },
      { title: "Hợp đồng 2: Chèn ảnh, ghi nguồn & định dạng chuẩn Hình 38", fragments: ["M3", "M4", "M5"], reward: 450 },
      { title: "Hợp đồng 3: Bổ sung (Lần 1) – (Lần 2) & xóa nguồn lặp (NV2)", fragments: ["M6"], reward: 350 }
    ],
    4: [
      { title: "Hợp đồng 1: Xóa lỗi, dời tác giả & sao chép điệp khúc (NV1a)", fragments: ["M1", "M2"], reward: 300 },
      { title: "Hợp đồng 2: Chèn hình ảnh minh họa & ghi nguồn ảnh (NV1b)", fragments: ["M3"], reward: 300 },
      { title: "Hợp đồng 3: Định dạng toàn bài chuẩn Hình 38 (NV1c–d)", fragments: ["M4", "M5"], reward: 400 },
      { title: "Hợp đồng 4: Bổ sung (Lần 1) – (Lần 2) & xóa nguồn lặp (NV2)", fragments: ["M6"], reward: 350 }
    ],
    5: [
      { title: "Hợp đồng 1: Xóa lỗi, dời tác giả & sao chép điệp khúc (NV1a)", fragments: ["M1", "M2"], reward: 300 },
      { title: "Hợp đồng 2: Chèn hình ảnh minh họa & ghi nguồn ảnh (NV1b)", fragments: ["M3"], reward: 250 },
      { title: "Hợp đồng 3: Định dạng phông Calibri 13 xanh & tiêu đề đỏ (NV1c)", fragments: ["M4"], reward: 300 },
      { title: "Hợp đồng 4: In nghiêng tác giả/nguồn & tô vàng điệp khúc (NV1c–d)", fragments: ["M5"], reward: 300 },
      { title: "Hợp đồng 5: Bổ sung (Lần 1) – (Lần 2) & xóa nguồn lặp (NV2)", fragments: ["M6"], reward: 350 }
    ],
    6: [
      { title: "Hợp đồng 1: Xóa dòng thừa & di chuyển tên tác giả (NV1a)", fragments: ["M1"], reward: 250 },
      { title: "Hợp đồng 2: Sao chép điệp khúc xuống cuối Lần 1 (NV1a)", fragments: ["M2"], reward: 250 },
      { title: "Hợp đồng 3: Chèn hình ảnh minh họa & ghi nguồn ảnh (NV1b)", fragments: ["M3"], reward: 250 },
      { title: "Hợp đồng 4: Định dạng Calibri 13 xanh & tiêu đề đỏ đậm (NV1c)", fragments: ["M4"], reward: 300 },
      { title: "Hợp đồng 5: In nghiêng tác giả/nguồn & tô vàng điệp khúc (NV1c–d)", fragments: ["M5"], reward: 300 },
      { title: "Hợp đồng 6: Bổ sung (Lần 1) – (Lần 2) & xóa nguồn lặp (NV2)", fragments: ["M6"], reward: 350 }
    ]
  };

  function buildContractsForTeamCount(teamCount) {
    const n = Math.max(2, Math.min(6, Number(teamCount) || 4));
    const plan = TEAM_CONTRACT_PLANS[n] || TEAM_CONTRACT_PLANS[4];
    return plan.map((item, idx) => {
      const frags = item.fragments.map(fid => ATOMIC_FRAGMENTS[fid]).filter(Boolean);
      return {
        id: `c_${n}_${idx + 1}`,
        index: idx,
        number: idx + 1,
        title: item.title,
        reward: item.reward,
        rescueReward: 150,
        fragmentIds: item.fragments.slice(),
        badges: frags.map(f => f.code),
        tasks: frags.flatMap(f => f.tasks),
        rules: frags.flatMap(f => f.rules)
      };
    });
  }

  window.QUESTS_DATA = {
    warmup: {
      id: "w1",
      badge: "📖 KHỞI ĐỘNG 5 PHÚT • ĐỐI CHIẾU BẢN NHÁP AI & MẪU HÌNH 38",
      userPrompt: "Soạn giúp tôi lời bài hát “Trẻ em hôm nay thế giới ngày mai” để đưa vào văn bản Word.",
      aiIntro: "Dưới đây là lời bài hát bạn yêu cầu:",
      aiRawLines: STARTER_RAW_LINES,
      aiFootnote: "Lưu ý: Hệ thống chỉ xuất văn bản thô (chưa định dạng phông/màu chữ, chưa chèn hình ảnh minh họa và mới chỉ có Lần 1). Bạn hãy dán vào Word để tự chỉnh sửa bố cục và trình bày theo mẫu.",
      question: "Đối chiếu văn bản thô AI vừa tạo (bên trái) với mẫu hoàn chỉnh Hình 38–39 SGK (bên phải): bản nháp còn thiếu/lỗi những gì và cần dùng những thao tác Word nào để hoàn thiện?",
      answer: "Bản nháp AI đang bị dư dòng lỗi chính tả, tên tác giả nằm sai vị trí ở cuối bài, thiếu điệp khúc lặp, chưa có ảnh minh họa + nguồn ảnh, chưa định dạng và chưa có Lần 2. Ta cần thành thạo: Chọn (bôi đen) → Xóa (Delete/Backspace) → Di chuyển (Cut–Paste) → Sao chép (Copy–Paste) → Chèn hình ảnh + ghi nguồn → Định dạng phông, cỡ, kiểu, màu chữ và lưu tệp."
    },
    starterRawLines: STARTER_RAW_LINES,
    atomicFragments: ATOMIC_FRAGMENTS,
    buildContractsForTeamCount: buildContractsForTeamCount,
    luckyWheelQuestions: [
      {
        id: "lq1",
        question: "Câu 1: Để thay đổi phông chữ của tiêu đề, em cần làm gì trước?",
        options: [
          "A. Chọn (bôi đen) tiêu đề cần định dạng",
          "B. Giảm cỡ chữ",
          "C. Lưu văn bản",
          "D. Xóa tiêu đề"
        ],
        correctIdx: 0,
        explain: "Luôn phải chọn (bôi đen) phần văn bản trước khi áp dụng mọi nút định dạng!"
      },
      {
        id: "lq2",
        question: "Câu 2: Muốn làm tiêu đề nổi bật hơn, em nên sử dụng những định dạng nào?",
        options: [
          "A. Giảm cỡ chữ",
          "B. In đậm và tăng cỡ chữ",
          "C. Xóa tiêu đề",
          "D. Chỉ đổi màu nền"
        ],
        correctIdx: 1,
        explain: "In đậm (Bold) kết hợp tăng cỡ chữ (và đổi màu nổi bật) giúp tiêu đề rõ ràng hơn."
      },
      {
        id: "lq3",
        question: "Câu 3: Để đổi màu chữ trong phần mềm soạn thảo văn bản, em chọn nút lệnh nào?",
        options: [
          "A. Màu chữ (Font Color)",
          "B. Chèn ảnh",
          "C. Lưu tệp",
          "D. In văn bản"
        ],
        correctIdx: 0,
        explain: "Nút Font Color (chữ A có gạch màu bên dưới trong nhóm Font) dùng để đổi màu chữ."
      },
      {
        id: "lq4",
        question: "Câu 4: Để thay đổi cỡ chữ, em sử dụng công cụ nào?",
        options: [
          "A. Màu nền",
          "B. Chèn bảng",
          "C. Cỡ chữ (Font Size)",
          "D. Kiểm tra chính tả"
        ],
        correctIdx: 2,
        explain: "Ô số Font Size trong nhóm lệnh Font của thẻ Home dùng để tăng hoặc giảm cỡ chữ."
      },
      {
        id: "lq5",
        question: "Câu 5: Sau khi hoàn thành việc chỉnh sửa và định dạng văn bản, em nên làm gì?",
        options: [
          "A. Xóa văn bản",
          "B. Kiểm tra lại văn bản rồi lưu tệp",
          "C. Đổi tên máy tính",
          "D. Tắt máy tính ngay"
        ],
        correctIdx: 1,
        explain: "Luôn rà soát lại lỗi chính tả, bố cục rồi nhấn Ctrl + S (Save) để không mất bài!"
      },
      {
        id: "lq6",
        question: "Câu 6: Khác nhau giữa Sao chép (Copy) và Di chuyển (Cut) một đoạn văn bản là gì?",
        options: [
          "A. Copy giữ lại đoạn gốc, còn Cut chuyển hẳn đoạn gốc sang vị trí mới",
          "B. Copy và Cut đều xóa mất văn bản",
          "C. Cut tạo ra 2 đoạn giống nhau",
          "D. Copy chỉ dùng cho hình ảnh"
        ],
        correctIdx: 0,
        explain: "Copy (Ctrl + C → Ctrl + V) nhân bản giữ nguyên bản gốc; Cut (Ctrl + X → Ctrl + V) dời hẳn đoạn gốc sang vị trí mới."
      }
    ],
    summaryCards: [
      {
        badge: "BƯỚC 1 • CHỌN & XÓA",
        color: "#16b89a",
        bg: "#ecfdf5",
        title: "Bôi đen trước khi xử lý",
        desc: "Luôn <b>chọn (bôi đen)</b> đoạn văn bản trước khi nhấn <b>Delete / Backspace</b> để xóa phần dư (như dòng lỗi chính tả hay dòng nguồn ảnh lặp) hoặc trước khi định dạng."
      },
      {
        badge: "BƯỚC 2 • COPY & CUT",
        color: "#2563eb",
        bg: "#eff6ff",
        title: "Sao chép & Di chuyển nhanh",
        desc: "<b>Sao chép (Ctrl + C → Ctrl + V)</b> để nhân bản điệp khúc và tạo lời hát (Lần 2); <b>Di chuyển (Ctrl + X → Ctrl + V)</b> để dời tên tác giả về đúng vị trí."
      },
      {
        badge: "BƯỚC 3 • CHÈN ẢNH & ĐỊNH DẠNG",
        color: "#d97706",
        bg: "#fffbeb",
        title: "Minh họa, Ghi nguồn & Lưu tệp",
        desc: "Chèn hình ảnh (<b>Insert → Pictures</b>), chỉnh kích thước/vị trí, <b>ghi rõ nguồn hình ảnh</b>, chỉnh phông – cỡ – kiểu – màu chữ rồi kiểm tra và lưu <b>TreEmHomNay.docx</b>."
      }
    ]
  };

  // =========================================================================
  // 2. BỘ CHẤM XML CHUYÊN BIỆT CHO BÀI 7 TIẾT 1 (DÙNG CHUNG OoxmlCore & DocxGrader)
  // =========================================================================
  function normText(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .replace(/[.,;:!?()—–\-_/"“”‘’\[\]]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function parseHexRgb(hexVal) {
    const raw = String(hexVal || '').trim().replace(/^#/, '').toUpperCase();
    if (raw.length !== 6 || !/^[0-9A-F]{6}$/.test(raw)) return null;
    return {
      raw,
      r: parseInt(raw.slice(0, 2), 16),
      g: parseInt(raw.slice(2, 4), 16),
      b: parseInt(raw.slice(4, 6), 16)
    };
  }

  function isBlueColor(hexVal, themeColor) {
    const rgb = parseHexRgb(hexVal);
    if (rgb) {
      if (rgb.b >= 90 && rgb.b >= rgb.r * 1.15 && rgb.b >= rgb.g * 0.9) return true;
      const blueSet = ['0070C0', '00B0F0', '002060', '4472C4', '5B9BD5', '2E75B6', '1F4E79', '0000FF', '2563EB', '1D4ED8', '0284C7', '0099CC', '0066CC', '3366FF'];
      return blueSet.includes(rgb.raw);
    }
    const t = String(themeColor || '').toLowerCase();
    return t === 'accent1' || t === 'accent5' || t === 'hyperlink' || t === 'hlink';
  }

  function isRedColor(hexVal, themeColor) {
    const rgb = parseHexRgb(hexVal);
    if (rgb) {
      if (rgb.r >= 120 && rgb.r >= rgb.g * 1.65 && rgb.r >= rgb.b * 1.65) return true;
      const redSet = ['FF0000', 'C00000', 'E00000', 'CC0000', 'DC2626', 'B91C1C', '991B1B', '800000', 'A50021'];
      return redSet.includes(rgb.raw);
    }
    const t = String(themeColor || '').toLowerCase();
    return t === 'accent3';
  }

  function isYellowOrGoldColor(hexVal, themeColor) {
    const rgb = parseHexRgb(hexVal);
    if (rgb) {
      // Pure yellow (#FFFF00), gold (#FFC000), warm amber/orange-yellow như Hình 38 (#E69F22, #ED7D31, #F59E0B, #BF9000)
      if (rgb.r >= 165 && rgb.g >= 100 && rgb.b <= 135 && (rgb.r - rgb.b) >= 65 && (rgb.g - rgb.b) >= 30) {
        return true;
      }
      const yellowSet = ['FFFF00', 'FFC000', 'FFD966', 'FFE699', 'BF9000', 'ED7D31', 'F59E0B', 'D97706', 'EAB308', 'CA8A04', 'FACC15', 'FFA500', 'E69F22', 'FFCC00'];
      return yellowSet.includes(rgb.raw);
    }
    const t = String(themeColor || '').toLowerCase();
    return t === 'accent4' || t === 'accent2';
  }

  function paragraphHasColor(p, checkerFn) {
    if (!p) return false;
    if (checkerFn(p.colorHex, p.colorTheme)) return true;
    const textRuns = (p.runs || []).filter(r => r.text && r.text.trim().length > 0);
    return textRuns.some(r => checkerFn(r.colorHex, r.colorTheme));
  }

  function paragraphSizes(p) {
    if (!p) return [];
    const textRuns = (p.runs || []).filter(r => r.text && r.text.trim().length > 0);
    const list = [
      p.fontSize,
      p.pPrSizePt,
      p.pPrSizeCsPt,
      ...textRuns.flatMap(r => [r.fontSize, r.szPt, r.szCsPt])
    ].filter(v => typeof v === 'number' && !isNaN(v));
    return list;
  }

  function paragraphFonts(p) {
    if (!p) return [];
    const textRuns = (p.runs || []).filter(r => r.text && r.text.trim().length > 0);
    return [
      p.fontFamily,
      ...textRuns.map(r => r.fontFamily)
    ].filter(Boolean).map(f => normText(f));
  }

  function paragraphIsBold(p) {
    if (!p) return false;
    const textRuns = (p.runs || []).filter(r => r.text && r.text.trim().length > 0);
    return !!p.bold || textRuns.some(r => r.bold);
  }

  function paragraphIsItalic(p) {
    if (!p) return false;
    const textRuns = (p.runs || []).filter(r => r.text && r.text.trim().length > 0);
    return !!p.italic || textRuns.some(r => r.italic);
  }

  function paragraphIsUnderline(p) {
    if (!p) return false;
    const textRuns = (p.runs || []).filter(r => r.text && r.text.trim().length > 0);
    return !!p.underline || textRuns.some(r => r.underline);
  }

  function evaluateBai7Rule(doc, rule) {
    const paras = (doc.paragraphs || []).filter(p => p.text && p.text.trim().length > 0);
    const normParas = paras.map((p, idx) => ({ p, idx, n: normText(p.text) }));

    switch (rule.type) {
      case 'typo_deleted': {
        const bad = normParas.find(x => x.n.includes('sai chinh ta') || x.n.includes('do la van tho sai'));
        return bad
          ? { id: rule.id, name: rule.name, passed: false, message: `Vẫn còn dòng gõ thừa: "${bad.p.text}" — cần bôi đen rồi nhấn Delete/Backspace.` }
          : { id: rule.id, name: rule.name, passed: true, message: 'Đã xóa sạch dòng gõ thừa sai chính tả!' };
      }

      case 'author_moved_top': {
        const titleItem = normParas.find(x => x.n.includes('tre em hom nay the gioi ngay mai'));
        const nhacItems = normParas.filter(x => x.n.includes('le may'));
        const loiItems = normParas.filter(x => x.n.includes('phung ngoc hung'));
        const bodyItem = normParas.find(x => x.n.includes('do la van tho') && !x.n.includes('sai chinh ta'));

        if (nhacItems.length === 0 || loiItems.length === 0) {
          return { id: rule.id, name: rule.name, passed: false, message: 'Thiếu dòng thông tin tác giả (Nhạc: Lê Mây / Lời thơ: Phùng Ngọc Hùng).' };
        }
        if (nhacItems.length > 1 || loiItems.length > 1) {
          return { id: rule.id, name: rule.name, passed: false, message: 'Thông tin tác giả đang bị lặp 2 lần! Hãy dùng Cut (Ctrl + X) hoặc xóa bản thừa ở cuối bài.' };
        }
        const titleIdx = titleItem ? titleItem.idx : 0;
        const bodyIdx = bodyItem ? bodyItem.idx : 999;
        const nhacIdx = nhacItems[0].idx;
        const loiIdx = loiItems[0].idx;

        if (nhacIdx > titleIdx && loiIdx > titleIdx && nhacIdx < bodyIdx && loiIdx < bodyIdx) {
          return { id: rule.id, name: rule.name, passed: true, message: 'Đã di chuyển 2 dòng tác giả lên ngay dưới tiêu đề, không bị trùng lặp!' };
        }
        return { id: rule.id, name: rule.name, passed: false, message: 'Hai dòng tác giả vẫn chưa nằm ngay dưới tiêu đề (đang ở cuối hoặc sai vị trí).' };
      }

      case 'chorus_repeated': {
        const minPairs = rule.minPairs || 3;
        const isFullTitle = (n) => n.includes('tre em hom nay the gioi ngay mai');
        const c1 = normParas.filter(x => !isFullTitle(x.n) && x.n.includes('tre em hom nay'));
        const c2 = normParas.filter(x => !isFullTitle(x.n) && x.n.includes('the gioi ngay mai'));
        const khocItems = normParas.filter(x => x.n.includes('ban co nghe tre em khoc'));
        const lastKhocIdx = khocItems.length ? khocItems[khocItems.length - 1].idx : -1;
        const hasEndChorus = c1.some(x => x.idx > lastKhocIdx) && c2.some(x => x.idx > lastKhocIdx);

        if (c1.length >= minPairs && c2.length >= minPairs && hasEndChorus) {
          return { id: rule.id, name: rule.name, passed: true, message: `Điệp khúc đã lặp đủ ${Math.min(c1.length, c2.length)} lần, có đầy đủ ở cuối bài!` };
        }
        return {
          id: rule.id,
          name: rule.name,
          passed: false,
          message: `Hiện mới có ${c1.length} dòng “Trẻ em hôm nay” và ${c2.length} dòng “Thế giới ngày mai” (cần ≥ ${minPairs} và phải dán thêm vào cuối bài).`
        };
      }

      case 'image_exists': {
        if (!doc.hasImages) {
          return { id: rule.id, name: rule.name, passed: false, message: 'Chưa thấy hình ảnh minh họa trong tệp Word (vào Insert → Pictures để chèn ảnh).' };
        }
        const wrapNote = (doc.hasSquareWrap || doc.hasTightWrap)
          ? ' (đã chỉnh bố cục Wrap Text đẹp!)'
          : ' (gợi ý: chọn ảnh → Layout Options → Square để kéo gọn sang bên phải).';
        return { id: rule.id, name: rule.name, passed: true, message: `Đã chèn hình ảnh minh họa vào văn bản${wrapNote}` };
      }

      case 'source_text': {
        const srcItems = normParas.filter(x => x.n.includes('nguon hinh anh') || x.n.includes('shutterstock'));
        return srcItems.length > 0
          ? { id: rule.id, name: rule.name, passed: true, message: `Đã ghi rõ nguồn hình ảnh: "${srcItems[srcItems.length - 1].p.text}"` }
          : { id: rule.id, name: rule.name, passed: false, message: 'Chưa thấy dòng ghi nguồn hình ảnh (VD: (Nguồn hình ảnh: shutterstock.com)).' };
      }

      case 'body_font_calibri_13_blue': {
        const bodySamples = normParas.filter(x =>
          x.n.includes('do la van tho') ||
          x.n.includes('cung la cau hat') ||
          x.n.includes('xin duoc nhac') ||
          x.n.includes('trai dat chua im') ||
          x.n.includes('ban co nghe tre em khoc')
        );
        if (bodySamples.length === 0) {
          return { id: rule.id, name: rule.name, passed: false, message: 'Không tìm thấy các câu lời bài hát để kiểm tra định dạng!' };
        }
        const errs = [];
        const calibriCount = bodySamples.filter(x => {
          const fonts = paragraphFonts(x.p);
          return fonts.length > 0 && fonts.some(f => f.includes('calibri'));
        }).length;
        if (calibriCount < Math.ceil(bodySamples.length * 0.7)) {
          errs.push('chưa đổi sang phông Calibri');
        }

        const size13Count = bodySamples.filter(x => {
          const sizes = paragraphSizes(x.p);
          return sizes.some(s => Math.abs(s - 13) <= 0.5);
        }).length;
        if (size13Count < Math.ceil(bodySamples.length * 0.7)) {
          const detected = bodySamples[0] ? (paragraphSizes(bodySamples[0].p)[0] || 'mặc định') : 'mặc định';
          errs.push(`cỡ chữ chưa là 13pt (đang nhận ${detected}pt)`);
        }

        const blueCount = bodySamples.filter(x => paragraphHasColor(x.p, isBlueColor)).length;
        if (blueCount < Math.ceil(bodySamples.length * 0.7)) {
          errs.push('chưa đổi màu chữ toàn bài sang màu xanh dương');
        }

        return errs.length === 0
          ? { id: rule.id, name: rule.name, passed: true, message: 'Toàn bộ nội dung đã chuẩn phông Calibri, cỡ chữ 13, màu xanh dương!' }
          : { id: rule.id, name: rule.name, passed: false, message: `Định dạng toàn bài chưa đạt: ${errs.join('; ')}.` };
      }

      case 'title_format_red_16_bold': {
        const titleItem = normParas.find(x => x.n.includes('tre em hom nay the gioi ngay mai'));
        if (!titleItem) {
          return { id: rule.id, name: rule.name, passed: false, message: 'Không tìm thấy dòng tiêu đề “TRẺ EM HÔM NAY THẾ GIỚI NGÀY MAI”!' };
        }
        const p = titleItem.p;
        const errs = [];
        if (!paragraphIsBold(p)) errs.push('chưa in đậm (B)');
        const sizes = paragraphSizes(p);
        if (!sizes.some(s => s >= 15.5)) {
          errs.push(`cỡ chữ chưa đạt 16pt (hiện là ${sizes[0] || 'mặc định'}pt)`);
        }
        if (!paragraphHasColor(p, isRedColor)) errs.push('chưa đổi sang màu đỏ');

        return errs.length === 0
          ? { id: rule.id, name: rule.name, passed: true, message: 'Tiêu đề đã chuẩn in đậm, cỡ chữ 16, màu đỏ!' }
          : { id: rule.id, name: rule.name, passed: false, message: `Tiêu đề còn thiếu: ${errs.join('; ')}.` };
      }

      case 'author_and_source_italic': {
        const nhac = normParas.find(x => x.n.includes('le may'));
        const loi = normParas.find(x => x.n.includes('phung ngoc hung'));
        const srcs = normParas.filter(x => x.n.includes('nguon hinh anh') || x.n.includes('shutterstock'));
        const errs = [];

        if (!nhac || !paragraphIsItalic(nhac.p)) errs.push('dòng “Nhạc: Lê Mây” chưa in nghiêng');
        if (!loi || !paragraphIsItalic(loi.p)) errs.push('dòng “Lời thơ: Phùng Ngọc Hùng” chưa in nghiêng');
        if (srcs.length === 0) errs.push('chưa có dòng nguồn hình ảnh');
        else if (!srcs.every(s => paragraphIsItalic(s.p))) errs.push('dòng nguồn hình ảnh chưa in nghiêng');

        return errs.length === 0
          ? { id: rule.id, name: rule.name, passed: true, message: 'Hai dòng tác giả và dòng nguồn hình ảnh đều đã in nghiêng (I)!' }
          : { id: rule.id, name: rule.name, passed: false, message: `Chưa đạt: ${errs.join('; ')}.` };
      }

      case 'chorus_yellow': {
        const minPairs = rule.minPairs || 3;
        const isFullTitle = (n) => n.includes('tre em hom nay the gioi ngay mai');
        const c1 = normParas.filter(x => !isFullTitle(x.n) && x.n.includes('tre em hom nay'));
        const c2 = normParas.filter(x => !isFullTitle(x.n) && x.n.includes('the gioi ngay mai'));
        const y1 = c1.filter(x => paragraphHasColor(x.p, isYellowOrGoldColor)).length;
        const y2 = c2.filter(x => paragraphHasColor(x.p, isYellowOrGoldColor)).length;

        if (y1 >= minPairs && y2 >= minPairs) {
          return { id: rule.id, name: rule.name, passed: true, message: `Đã tô màu vàng/vàng cam đầy đủ cho ${y1} dòng “Trẻ em hôm nay” và ${y2} dòng “Thế giới ngày mai”!` };
        }
        return {
          id: rule.id,
          name: rule.name,
          passed: false,
          message: `Mới tô màu vàng cho ${y1}/${minPairs} cụm “Trẻ em hôm nay” và ${y2}/${minPairs} cụm “Thế giới ngày mai”.`
        };
      }

      case 'lan1_italic_underline': {
        const lan1 = normParas.find(x => /\blan\s*1\b/.test(x.n));
        if (!lan1) {
          return { id: rule.id, name: rule.name, passed: false, message: 'Chưa thấy dòng “(Lần 1)” ở sau thông tin tác giả!' };
        }
        const errs = [];
        if (!paragraphIsItalic(lan1.p)) errs.push('chưa in nghiêng (I)');
        if (!paragraphIsUnderline(lan1.p)) errs.push('chưa gạch chân (U)');
        return errs.length === 0
          ? { id: rule.id, name: rule.name, passed: true, message: 'Đã có dòng “(Lần 1)” in nghiêng và gạch chân đúng chuẩn Hình 39!' }
          : { id: rule.id, name: rule.name, passed: false, message: `Dòng “(Lần 1)” còn thiếu định dạng: ${errs.join(', ')}.` };
      }

      case 'lan2_and_duplicated_body': {
        const lan1 = normParas.find(x => /\blan\s*1\b/.test(x.n));
        const lan2 = normParas.find(x => /\blan\s*2\b/.test(x.n));
        const bodyRepeats = normParas.filter(x => x.n.includes('xin duoc nhac ngan lan hon the'));
        const isFullTitle = (n) => n.includes('tre em hom nay the gioi ngay mai');
        const chorusRepeats = normParas.filter(x => !isFullTitle(x.n) && x.n.includes('tre em hom nay'));

        const errs = [];
        if (!lan2) errs.push('chưa có dòng “(Lần 2)”');
        else if (lan1 && lan2.idx <= lan1.idx) errs.push('“(Lần 2)” phải nằm sau “(Lần 1)”');
        if (bodyRepeats.length < 2) errs.push('chưa sao chép toàn bộ lời hát từ dòng 4 xuống Lần 2');
        if (chorusRepeats.length < 6) errs.push(`mới có ${chorusRepeats.length}/6 cụm “Trẻ em hôm nay” cho cả 2 lần hát`);

        return errs.length === 0
          ? { id: rule.id, name: rule.name, passed: true, message: 'Đã sao chép đầy đủ lời hát và đổi nhãn thành “(Lần 2)” chuẩn xác!' }
          : { id: rule.id, name: rule.name, passed: false, message: `Chưa đạt Lần 2: ${errs.join('; ')}.` };
      }

      case 'source_single_at_end': {
        const lan2 = normParas.find(x => /\blan\s*2\b/.test(x.n));
        const srcs = normParas.filter(x => x.n.includes('nguon hinh anh') || x.n.includes('shutterstock'));

        if (srcs.length === 0) {
          return { id: rule.id, name: rule.name, passed: false, message: 'Bị mất dòng nguồn hình ảnh ở cuối văn bản!' };
        }
        if (srcs.length > 1) {
          return { id: rule.id, name: rule.name, passed: false, message: `Đang bị lặp ${srcs.length} dòng nguồn hình ảnh! Hãy xóa dòng nguồn nằm trước “(Lần 2)”.` };
        }
        if (lan2 && srcs[0].idx < lan2.idx) {
          return { id: rule.id, name: rule.name, passed: false, message: 'Dòng nguồn hình ảnh đang nằm trước “(Lần 2)” — cần để ở cuối cùng sau Lần 2!' };
        }
        return { id: rule.id, name: rule.name, passed: true, message: 'Đã xóa sạch dòng nguồn hình ảnh bị lặp, chỉ giữ đúng 1 dòng nguồn ở cuối bài!' };
      }

      default:
        return { id: rule.id, name: rule.name, passed: true, message: 'Hợp lệ.' };
    }
  }

  async function gradeBai7File(file, rules) {
    if (!window.DocxGrader || typeof window.DocxGrader.loadDocument !== 'function') {
      return {
        pass: false,
        passedCount: 0,
        totalCount: rules.length,
        scorePercent: 0,
        details: [{ id: 'err', name: 'Thiếu thư viện docx-grader.js', passed: false, message: 'Không tìm thấy window.DocxGrader — hãy kiểm tra đường dẫn ../../shared/js/docx-grader.js.' }]
      };
    }
    try {
      const doc = await window.DocxGrader.loadDocument(file);
      const details = (rules || []).map(r => evaluateBai7Rule(doc, r));
      const passedCount = details.filter(d => d.passed).length;
      const totalCount = details.length;
      const pass = totalCount > 0 && passedCount === totalCount;
      const scorePercent = totalCount > 0 ? Math.round((passedCount / totalCount) * 100) : 100;
      return { pass, passedCount, totalCount, scorePercent, fileName: file.name || 'TreEmHomNay.docx', details };
    } catch (err) {
      return {
        pass: false,
        passedCount: 0,
        totalCount: (rules || []).length,
        scorePercent: 0,
        fileName: file ? file.name : '',
        details: [{ id: 'parse_err', name: 'Lỗi đọc tệp Word', passed: false, message: `Không thể đọc tệp .docx: ${err.message || err}` }]
      };
    }
  }

  // =========================================================================
  // 3. TẠO FILE WORD THÔ & ẢNH MINH HỌA OFFLINE 1-CLICK (KHÔNG CẦN INTERNET)
  // =========================================================================
  function xmlEsc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function createBai7StarterDocxBlob() {
    if (!window.OoxmlCore || !window.OoxmlCore.SimpleZipBuilder) {
      throw new Error('Cần tải ooxml-core.js để tạo tệp .docx offline.');
    }
    const zip = new window.OoxmlCore.SimpleZipBuilder();
    zip.addFile('[Content_Types].xml',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`);

    zip.addFile('_rels/.rels',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`);

    zip.addFile('word/_rels/document.xml.rels',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`);

    zip.addFile('word/styles.xml',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
    <w:rPr>
      <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>
      <w:color w:val="000000"/>
      <w:sz w:val="22"/>
      <w:szCs w:val="22"/>
    </w:rPr>
  </w:style>
</w:styles>`);

    const parasXml = STARTER_RAW_LINES.map(line =>
`    <w:p>
      <w:pPr><w:spacing w:before="0" w:after="40"/></w:pPr>
      <w:r>
        <w:rPr>
          <w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>
          <w:color w:val="000000"/>
          <w:sz w:val="22"/>
          <w:szCs w:val="22"/>
        </w:rPr>
        <w:t xml:space="preserve">${xmlEsc(line)}</w:t>
      </w:r>
    </w:p>`
    ).join('\n');

    zip.addFile('word/document.xml',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
${parasXml}
    <w:sectPr/>
  </w:body>
</w:document>`);

    return new Blob([zip.buildUint8Array()], {
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    });
  }

  function downloadBai7StarterDocx(filename = 'TreEmHomNay.docx') {
    const blob = createBai7StarterDocxBlob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 2500);
  }

  function downloadSampleEarthImage(filename = 'hinh-tre-em.png') {
    const canvas = document.createElement('canvas');
    canvas.width = 560;
    canvas.height = 560;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background sky glow
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 560, 560);
    const halo = ctx.createRadialGradient(280, 280, 120, 280, 280, 260);
    halo.addColorStop(0, '#e0f2fe');
    halo.addColorStop(1, '#ffffff');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(280, 280, 260, 0, Math.PI * 2);
    ctx.fill();

    // Earth ocean
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(280, 280, 142, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#0284c7';
    ctx.stroke();

    // Continents
    ctx.fillStyle = '#4ade80';
    ctx.beginPath();
    ctx.ellipse(230, 240, 52, 34, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(335, 295, 58, 42, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(245, 345, 36, 22, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // 8 happy children around the globe
    const shirtColors = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#a855f7', '#ec4899', '#14b8a6', '#f97316'];
    const hairColors = ['#1e293b', '#78350f', '#f59e0b', '#0f172a', '#92400e', '#451a03', '#1e293b', '#7c2d12'];
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI * 2) / 8 - Math.PI / 2;
      ctx.save();
      ctx.translate(280, 280);
      ctx.rotate(angle);

      // Legs standing on Earth
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-8, -142);
      ctx.lineTo(-10, -166);
      ctx.moveTo(8, -142);
      ctx.lineTo(10, -166);
      ctx.stroke();

      // Body / Shirt
      ctx.fillStyle = shirtColors[i % shirtColors.length];
      ctx.beginPath();
      ctx.roundRect(-16, -200, 32, 36, 10);
      ctx.fill();

      // Arms raised happily
      ctx.strokeStyle = '#fdba74';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-16, -190);
      ctx.lineTo(-34, -208);
      ctx.moveTo(16, -190);
      ctx.lineTo(34, -208);
      ctx.stroke();

      // Head
      ctx.fillStyle = '#fed7aa';
      ctx.beginPath();
      ctx.arc(0, -218, 20, 0, Math.PI * 2);
      ctx.fill();

      // Hair arc
      ctx.fillStyle = hairColors[i % hairColors.length];
      ctx.beginPath();
      ctx.arc(0, -222, 20, Math.PI, Math.PI * 2);
      ctx.fill();

      // Eyes & Smile
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(-6, -218, 2.5, 0, Math.PI * 2);
      ctx.arc(6, -218, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, -214, 7, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();

      ctx.restore();
    }

    canvas.toBlob(blob => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 2500);
    }, 'image/png');
  }

  window.Bai7Grader = {
    gradeFile: gradeBai7File,
    evaluateRule: evaluateBai7Rule,
    createStarterDocxBlob: createBai7StarterDocxBlob,
    downloadStarterDocx: downloadBai7StarterDocx,
    downloadSampleEarthImage: downloadSampleEarthImage
  };
})(typeof window !== 'undefined' ? window : globalThis);
