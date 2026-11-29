/**
 * NGÂN HÀNG DỮ LIỆU TIẾT 13 KHỐI 4: BÀI 7 - TẠO BÀI TRÌNH CHIẾU (TIẾT 2)
 * Sách Tin học 4 (Kết nối tri thức với cuộc sống) - Tuần 13
 * Mô hình 1 Laptop + 1 TV: "Cả lớp chung tay tạo 1 tệp PowerPoint thật (4 Trang = 4 Chặng tiếp sức)"
 * Kết hợp: Chấm tự động .pptx theo từng chặng (pptx-grader.js) + Chấm chéo các tổ + Bắt lỗi Gamma AI (NLS 6.2.CB2b)
 * Chạy 100% Offline-first.
 */
window.QUESTS_DATA = {
  title: "Tin học 4 – Bài 7: Tạo bài trình chiếu (Tiết 2) • Đấu Trường 4 Chặng PowerPoint",

  // 1. KHỞI ĐỘNG (5 phút): Ghép nối 4 nút lệnh PowerPoint đúng Bài 7 + Câu 1 trang 33 SGK (Telex)
  warmup: {
    title: "Khởi động: Thử tài ghép nối nút lệnh PowerPoint & Giải mã Telex",
    description: "Chọn 1 nút lệnh PowerPoint ở cột trái rồi ghép với công dụng đúng ở cột phải (+50 Xu/cặp đúng).",
    pairs: [
      {
        id: "ppt-b7-1",
        icon: "🟠 Biểu tượng PowerPoint (P)",
        name: "Khởi động phần mềm",
        desc: "Nháy đúp chuột vào biểu tượng chữ P màu cam trên màn hình nền để mở PowerPoint"
      },
      {
        id: "ppt-b7-2",
        icon: "📄 Home → New Slide",
        name: "Tạo trang chiếu mới",
        desc: "Thêm trang chiếu mới (Trang 2, Trang 3, Trang 4) cho bài trình chiếu"
      },
      {
        id: "ppt-b7-3",
        icon: "🖼️ Insert → Pictures",
        name: "Chèn hình ảnh minh họa",
        desc: "Đưa bức ảnh cảnh đẹp quê hương từ thư mục máy tính vào trang chiếu"
      },
      {
        id: "ppt-b7-4",
        icon: "💾 File → Save & Nút ❎",
        name: "Lưu tệp & Thoát an toàn",
        desc: "Lưu bài vào đúng thư mục với tên gợi nhớ rồi mới nhấp dấu X góc trên phải để thoát"
      }
    ],
    sgkQuestion: {
      id: "sgk-tr33-q1",
      badge: "📖 CÂU HỎI 1 - LUYỆN TẬP TRANG 33 SGK",
      question: "Để có từ “khiêm tốn”, em sẽ gõ như thế nào theo kiểu Telex?",
      options: [
        "A. khieem toons",
        "B. khiem toonr",
        "C. khieem toonr",
        "D. khieem toonf"
      ],
      correctIdx: 0,
      points: 100,
      explain: "Đáp án A (khieem toons) chính xác! Trong Telex: ee → ê, oo → ô, s → dấu sắc."
    }
  },

  // 2. ĐẤU TRƯỜNG 4 CHẶNG TIẾP SỨC TRÊN 1 TỆP POWERPOINT THẬT (.pptx)
  // Khớp 100% cấu trúc 4 trang chiếu ở Hình 26 - Trang 32 & Hình 27 - Trang 33 SGK
  relayStages: [
    {
      id: "stage-1",
      stageNo: 1,
      pageNo: 1,
      icon: "🏁",
      color: "#ef4444",
      shortTitle: "Trang 1: Trang bìa",
      uiTarget: "Mở PowerPoint • Bật Unikey (V) • Giữ Shift viết hoa",
      sgkRef: "Hình 26 - Trang 32 SGK",
      title: "Khởi động PowerPoint & Gõ Trang 1 (Trang bìa)",
      missionDesc: "Mở PowerPoint (bật Unikey chữ V), gõ Tiêu đề bài trình chiếu (VD: CẢNH ĐẸP QUÊ HƯƠNG EM) và dòng Họ tên / Lớp (có cả chữ hoa và chữ thường). Bấm Ctrl + S lưu nháp!",
      sampleHint: "Dòng 1: CẢNH ĐẸP QUÊ HƯƠNG EM\nDòng 2: Lớp 4/1 – Trường Tiểu học Trưng Vương",
      mockup: {
        fileName: "Presentation1.pptx",
        activeTab: "Home",
        actionTag: "Unikey (V) • Shift",
        slideTitle: "CẢNH ĐẸP QUÊ HƯƠNG EM",
        slideSub: "Lớp 4/1 – Trường Tiểu học Trưng Vương",
        tip: "Gõ tiếng Việt có dấu (đủ chữ hoa & chữ thường), bấm Ctrl + S."
      },
      points: 250,
      rules: [
        {
          id: "s1-count",
          name: "Khởi động & tạo được Trang 1",
          type: "slide_count",
          minSlides: 1
        },
        {
          id: "s1-text",
          name: "Trang 1 có tiếng Việt có dấu, đủ chữ hoa & chữ thường (≥ 2 dòng)",
          type: "slide_text_check",
          slideIndex: 0,
          minChars: 8,
          minLines: 2,
          requireVietnamese: true,
          requireUpperAndLower: true
        }
      ]
    },
    {
      id: "stage-2",
      stageNo: 2,
      pageNo: 2,
      icon: "📍",
      color: "#2563eb",
      shortTitle: "Trang 2: Địa danh",
      uiTarget: "Home → New Slide • Gõ tiếng Việt có dấu",
      sgkRef: "Hình 26 - Trang 32 SGK",
      title: "Thêm Trang 2 (New Slide) & Liệt kê địa danh quê hương",
      missionDesc: "Bấm nút Home → New Slide để tạo Trang 2. Gõ tiêu đề và liệt kê ít nhất 2 cảnh đẹp ở địa phương em (VD: Cổng Tam Quan, Công viên An Hòa, Đền thờ Nguyễn Trung Trực...). Bấm Ctrl + S!",
      sampleHint: "Tiêu đề: Một số cảnh đẹp quê hương em\n- Cổng Tam Quan Rạch Giá\n- Công viên Văn hóa An Hòa",
      mockup: {
        fileName: "Presentation1.pptx",
        activeTab: "Home",
        actionTag: "New Slide",
        slideTitle: "Một số cảnh đẹp quê hương em",
        bullets: [
          "Cổng Tam Quan Rạch Giá",
          "Công viên Văn hóa An Hòa"
        ],
        tip: "Bấm Home → New Slide tạo Trang 2, liệt kê ≥ 2 địa danh rồi bấm Ctrl + S."
      },
      points: 250,
      rules: [
        {
          id: "s2-count",
          name: "Dùng New Slide tạo được ít nhất 2 trang chiếu",
          type: "slide_count",
          minSlides: 2
        },
        {
          id: "s2-text",
          name: "Trang 2 liệt kê địa danh bằng tiếng Việt có dấu (≥ 2 dòng)",
          type: "slide_text_check",
          slideIndex: 1,
          minChars: 10,
          minLines: 2,
          requireVietnamese: true,
          requireUpperAndLower: true
        }
      ]
    },
    {
      id: "stage-3",
      stageNo: 3,
      pageNo: 3,
      icon: "🖼️",
      color: "#16a34a",
      shortTitle: "Trang 3: Ảnh & Chú thích",
      uiTarget: "New Slide • Insert → Pictures • Kéo ảnh không che chữ",
      sgkRef: "Hình 26 - Trang 32 SGK",
      title: "Thêm Trang 3, Chèn 1 hình ảnh & Gõ chú thích ảnh",
      missionDesc: "Bấm New Slide tạo Trang 3. Vào thẻ Insert → Pictures chọn ảnh cảnh đẹp từ thư mục mẫu, đặt gọn không che chữ và gõ 1 dòng chú thích tiếng Việt cho bức ảnh. Bấm Ctrl + S!",
      sampleHint: "Chú thích: Hình ảnh phong cảnh quê hương em tươi đẹp",
      mockup: {
        fileName: "Presentation1.pptx",
        activeTab: "Insert",
        actionTag: "Pictures",
        hasImage: true,
        caption: "Hình ảnh phong cảnh quê hương em tươi đẹp",
        tip: "New Slide tạo Trang 3, chèn 1 ảnh (Insert → Pictures) + gõ chú thích rồi Ctrl + S."
      },
      points: 250,
      rules: [
        {
          id: "s3-count",
          name: "Tạo được ít nhất 3 trang chiếu",
          type: "slide_count",
          minSlides: 3
        },
        {
          id: "s3-img",
          name: "Trang 3 đã chèn hình ảnh minh họa (Insert → Pictures)",
          type: "slide_image_exists",
          slideIndex: 2,
          minImages: 1
        },
        {
          id: "s3-text",
          name: "Trang 3 có dòng chú thích tiếng Việt có dấu cho ảnh",
          type: "slide_text_check",
          slideIndex: 2,
          minChars: 6,
          minLines: 1,
          requireVietnamese: true,
          requireUpperAndLower: false
        }
      ]
    },
    {
      id: "stage-4",
      stageNo: 4,
      pageNo: 4,
      icon: "💾",
      color: "#ea580c",
      shortTitle: "Trang 4: Lời mời, Lưu & Thoát",
      uiTarget: "New Slide • File → Save • Đổi tên gợi nhớ • Bấm X thoát",
      sgkRef: "Hình 27 - Trang 33 SGK",
      title: "Thêm Trang 4 (Lời mời), Lưu đúng thư mục & Thoát an toàn",
      missionDesc: "Bấm New Slide tạo Trang 4 và gõ lời mời đến thăm quê hương. Sau đó vào File → Save, mở đúng thư mục lớp, đặt tên tệp rõ ràng (VD: Canh dep que huong.pptx) rồi bấm dấu X góc trên phải để thoát an toàn!",
      sampleHint: "Lời mời: Mời các bạn hãy một lần ghé thăm quê hương em nhé! Xin cảm ơn!",
      mockup: {
        fileName: "Canh dep que huong.pptx",
        activeTab: "File",
        actionTag: "Save → ✖ Thoát",
        inviteTitle: "Mời các bạn hãy một lần ghé thăm quê hương em nhé!",
        inviteSub: "Xin cảm ơn!",
        saveFile: "Canh dep que huong.pptx",
        tip: "New Slide tạo Trang 4, gõ lời mời → File → Save đặt tên gợi nhớ → Bấm X thoát."
      },
      points: 250,
      rules: [
        {
          id: "s4-count",
          name: "Hoàn thiện đủ 4 trang chiếu theo yêu cầu SGK",
          type: "slide_count",
          minSlides: 4
        },
        {
          id: "s4-text",
          name: "Trang 4 có lời mời đến thăm bằng tiếng Việt có dấu",
          type: "slide_text_check",
          slideIndex: 3,
          minChars: 8,
          minLines: 1,
          requireVietnamese: true,
          requireUpperAndLower: false
        },
        {
          id: "s4-filename",
          name: "Lưu tệp với tên gợi nhớ (không để mặc định Presentation1)",
          type: "filename_match",
          disallowDefault: true,
          acceptedKeywords: ["canh dep", "que huong", "truong em", "rach gia", "an giang", "bai 7", "lop 4"]
        }
      ]
    }
  ],

  hsktNote: "Hỗ trợ HSKT: Tạo được 1 trang chiếu đơn giản có chữ (chữ hoa – chữ thường) và chèn 1 hình ảnh theo mẫu giáo viên hướng dẫn.",

  // 3. TRẢI NGHIỆM GAMMA.COM.AI — CHẾ ĐỘ "CẢNH SÁT BẮT LỖI AI" (NLS 6.2.CB2b + Câu 2 Tr.33 SGK)
  gammaPresets: [
    {
      id: "truongem",
      topicLabel: "🏫 Chủ đề: Giới thiệu Trường em (Câu 2 Tr.33 SGK)",
      promptText: "Tạo bài trình chiếu 4 trang giới thiệu Trường Tiểu học của em dành cho học sinh lớp 4, lưu tên tệp là Truong em.",
      slides: [
        {
          no: 1,
          title: "Trang 1: Trang bìa",
          body: "Tiêu đề: NGÔI TRƯỜNG THÂN YÊU • (Chưa ghi tên học sinh và lớp thực hiện)",
          hasBug: true,
          bugHint: "Thiếu Họ tên và Lớp! Trang bìa chuẩn SGK cần có Tiêu đề, họ tên và lớp."
        },
        {
          no: 2,
          title: "Trang 2: Giới thiệu chung về trường",
          body: "Trường em có phòng Tin học, thư viện xanh, sân trượt tuyết mùa đông và hồ bơi Olympic 10 tầng.",
          hasBug: true,
          bugHint: "AI bịa thông tin sai thực tế! Trường tiểu học của em không có sân trượt tuyết hay hồ bơi 10 tầng — cần tự sửa lại cho đúng sự thật."
        },
        {
          no: 3,
          title: "Trang 3: Hình ảnh ngôi trường",
          body: "Ảnh cổng trường rực rỡ cờ hoa + Chú thích: Cổng trường Tiểu học thân yêu của chúng em.",
          hasBug: false,
          bugHint: "Trang này hợp lý: có hình ảnh minh họa đúng chủ đề và có chú thích rõ ràng!"
        },
        {
          no: 4,
          title: "Trang 4: Cảm nghĩ & Lời cảm ơn",
          body: "Em rất yêu quý thầy cô và ngôi trường của mình. Cảm ơn thầy cô và các bạn đã lắng nghe!",
          hasBug: false,
          bugHint: "Trang này tốt: lời kết tự nhiên, phù hợp với học sinh lớp 4!"
        }
      ]
    },
    {
      id: "quehuong",
      topicLabel: "🏞️ Chủ đề: Cảnh đẹp quê hương em",
      promptText: "Tạo bài trình chiếu 4 trang giới thiệu cảnh đẹp địa phương em dành cho học sinh lớp 4.",
      slides: [
        {
          no: 1,
          title: "Trang 1: Trang bìa",
          body: "Tiêu đề: CẢNH ĐẸP QUÊ HƯƠNG EM • Thực hiện: Nhóm Lớp 4.",
          hasBug: false,
          bugHint: "Trang bìa này đã có đủ tiêu đề và người thực hiện!"
        },
        {
          no: 2,
          title: "Trang 2: Danh sách địa danh",
          body: "Quê hương em nổi tiếng với Tháp Eiffel ở Paris và Vạn Lý Trường Thành.",
          hasBug: true,
          bugHint: "AI nhầm địa điểm nước ngoài! Cần sửa lại thành các cảnh đẹp thật ở địa phương em."
        },
        {
          no: 3,
          title: "Trang 3: Hình ảnh phong cảnh",
          body: "Chèn 1 bức ảnh phong cảnh quê hương (quên chưa gõ dòng chú thích cho ảnh).",
          hasBug: true,
          bugHint: "Thiếu dòng chú thích cho hình ảnh! Theo SGK Trang 32, Trang 3 cần có ảnh kèm chú thích."
        },
        {
          no: 4,
          title: "Trang 4: Lời mời đến thăm",
          body: "Kính mời thầy cô và các bạn một lần đến thăm quê hương xinh đẹp của chúng em!",
          hasBug: false,
          bugHint: "Trang 4 đúng chuẩn lời mời đến thăm trong SGK!"
        }
      ]
    }
  ],

  // 4. CHỐT KIẾN THỨC 5 PHÚT CUỐI (3 THẺ + 4 CÂU CỦNG CỐ GỌN NHẸ ĐÚNG BÀI 7)
  summaryCards: [
    {
      badge: "BƯỚC 1 • SOẠN 4 TRANG CHIẾU",
      color: "#14213d",
      bg: "#f1f5f9",
      title: "Gõ tiếng Việt (chữ hoa, thường) & New Slide",
      desc: "Bật <b>Unikey (V)</b>, giữ <b>Shift</b> viết hoa, dùng <b>Home → New Slide</b> để tạo đủ 4 trang chiếu theo đúng bố cục."
    },
    {
      badge: "BƯỚC 2 • CHÈN ẢNH & LƯU THOÁT",
      color: "#16a34a",
      bg: "#f0fdf4",
      title: "Insert → Pictures • File → Save • Nút X",
      desc: "Chèn ảnh bằng <b>Insert → Pictures</b> không che chữ. Luôn chọn <b>File → Save</b> vào đúng thư mục rồi mới nhấp dấu <b>X</b> thoát."
    },
    {
      badge: "BƯỚC 3 • AI HỖ TRỢ (NLS 6.2.CB2b)",
      color: "#d97706",
      bg: "#fffbeb",
      title: "Dùng Gamma AI có kiểm tra & chỉnh sửa",
      desc: "AI như <b>Gamma.com.AI</b> gợi ý dàn ý rất nhanh, nhưng có thể nhầm lẫn — em luôn phải <b>đọc kiểm tra và tự chỉnh sửa</b>."
    }
  ],

  consolidationQuiz: [
    {
      id: "c1",
      question: "Để tạo thêm một trang chiếu mới (Trang 2, 3, 4) trong PowerPoint, em nháy chọn nút lệnh nào?",
      options: ["A. Home → New Slide", "B. File → Save", "C. Insert → Pictures", "D. Nháy dấu X góc trên phải"],
      correctIdx: 0,
      points: 100
    },
    {
      id: "c2",
      question: "Để chèn một hình ảnh cảnh đẹp quê hương từ máy tính vào trang chiếu, em chọn lệnh nào?",
      options: ["A. File → Open", "B. Insert → Pictures", "C. Home → New Slide", "D. View → Zoom"],
      correctIdx: 1,
      points: 100
    },
    {
      id: "c3",
      question: "Trình tự nào đúng nhất để lưu bài trình chiếu và thoát khỏi PowerPoint an toàn?",
      options: [
        "A. Nháy dấu X tắt luôn rồi mới tìm lại bài",
        "B. File → Save → Chọn thư mục & đặt tên tệp → Bấm Save → Nháy nút X thoát",
        "C. Rút dây điện máy tính ngay sau khi gõ xong",
        "D. Xóa hết trang chiếu rồi bấm Save"
      ],
      correctIdx: 1,
      points: 100
    },
    {
      id: "c4",
      question: "Khi dùng Gamma.com.AI gợi ý bài trình chiếu về Trường em, em cần làm gì trước khi sử dụng?",
      options: [
        "A. Nộp luôn không cần đọc lại",
        "B. Đọc kiểm tra và chỉnh sửa lại thông tin cho đúng với trường mình",
        "C. Tắt màn hình ngay lập tức",
        "D. Không cần lưu tệp bài làm"
      ],
      correctIdx: 1,
      points: 100
    }
  ]
};
