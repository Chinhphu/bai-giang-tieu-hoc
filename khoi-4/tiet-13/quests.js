/**
 * NGÂN HÀNG DỮ LIỆU TIẾT 13 KHỐI 4: BÀI 7 - TẠO BÀI TRÌNH CHIẾU (TIẾT 2)
 * Mô hình 1 Laptop + 1 TV: "Cả lớp chung tay tạo 1 tệp PowerPoint thật (4 Trang = 4 Chặng tiếp sức)"
 * Kết hợp: Chấm tự động .pptx theo từng chặng (pptx-grader.js) + Chấm chéo các tổ + Mô phỏng AI Tạo Slide & Bắt lỗi
 * Chạy 100% Offline-first.
 */
window.QUESTS_DATA = {
  title: "Tin học 4 – Bài 7: Tạo bài trình chiếu (Tiết 2) • Đấu Trường 4 Chặng PowerPoint",

  // 1. KHỞI ĐỘNG (5 phút): Ghép nối 4 nút lệnh PowerPoint + Thử thách gõ Telex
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
    telexQuestion: {
      id: "warmup-telex-q1",
      badge: "⌨️ THỬ THÁCH GÕ TIẾNG VIỆT (TELEX)",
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
  relayStages: [
    {
      id: "stage-1",
      stageNo: 1,
      pageNo: 1,
      icon: "🏁",
      color: "#ef4444",
      shortTitle: "Trang 1: Trang bìa",
      uiTarget: "Mở PowerPoint • Bật Unikey (V) • Giữ Shift viết hoa",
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
          name: "Hoàn thiện đủ 4 trang chiếu đúng bố cục",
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

  // 3. MÔ PHỎNG AI TẠO BÀI TRÌNH CHIẾU (.PPTX) & BẮT LỖI (KHÔNG DÙNG THƯƠNG HIỆU THẬT)
  aiSimulator: {
    topics: [
      {
        id: "truongem",
        label: "🏫 Chủ đề: Giới thiệu Trường em",
        imageTheme: "school",
        prompts: [
          {
            id: "truongem-a",
            choiceLabel: "A",
            shortTag: "Lệnh quá ngắn gọn",
            promptText: "Tạo bài trình chiếu giới thiệu trường em.",
            contextNote: "Câu lệnh quá ngắn: thiếu tên em, lớp, tên trường thật và yêu cầu số trang.",
            fileName: "AI_TruongEm_LenhA.pptx",
            slides: [
              {
                no: 1,
                label: "Trang 1: Trang bìa",
                slideTitle: "NGÔI TRƯỜNG THÂN YÊU",
                body: "Bài trình chiếu giới thiệu về trường học.",
                pptxLines: ["Bài trình chiếu giới thiệu về trường học."],
                hasImage: false,
                hasBug: true,
                bugHint: "Thiếu Họ tên và Lớp học sinh! Vì câu lệnh không ghi rõ em tên gì, lớp nào nên AI bỏ trống."
              },
              {
                no: 2,
                label: "Trang 2: Giới thiệu chung",
                slideTitle: "Cơ sở vật chất của trường",
                body: "Trường em có phòng Tin học, thư viện xanh, sân trượt tuyết mùa đông và hồ bơi Olympic 10 tầng.",
                pptxLines: [
                  "• Phòng Tin học và thư viện xanh.",
                  "• Có sân trượt tuyết mùa đông và hồ bơi Olympic 10 tầng."
                ],
                hasImage: false,
                hasBug: true,
                bugHint: "AI tự bịa thông tin sai thực tế! Trường tiểu học của em không có sân trượt tuyết hay hồ bơi 10 tầng."
              },
              {
                no: 3,
                label: "Trang 3: Hình ảnh ngôi trường",
                slideTitle: "Hình ảnh ngôi trường",
                body: "Cổng trường Tiểu học thân yêu của chúng em.",
                pptxLines: ["Cổng trường Tiểu học thân yêu của chúng em."],
                hasImage: true,
                hasBug: false,
                bugHint: "Trang 3 hợp lý: có hình ảnh minh họa và dòng chú thích rõ ràng!"
              },
              {
                no: 4,
                label: "Trang 4: Lời cảm ơn",
                slideTitle: "Cảm nghĩ & Lời cảm ơn",
                body: "Em rất yêu quý thầy cô và ngôi trường của mình. Cảm ơn thầy cô và các bạn đã lắng nghe!",
                pptxLines: [
                  "Em rất yêu quý thầy cô và ngôi trường của mình.",
                  "Cảm ơn thầy cô và các bạn đã lắng nghe!"
                ],
                hasImage: false,
                hasBug: false,
                bugHint: "Trang 4 tốt: lời kết tự nhiên, phù hợp với học sinh lớp 4!"
              }
            ]
          },
          {
            id: "truongem-b",
            choiceLabel: "B",
            shortTag: "Có số trang & lớp 4",
            promptText: "Tạo bài trình chiếu 4 trang giới thiệu Trường Tiểu học dành cho học sinh lớp 4.",
            contextNote: "Có số trang và khối lớp, nhưng thiếu tên em, tên trường và địa phương thật.",
            fileName: "AI_TruongEm_LenhB.pptx",
            slides: [
              {
                no: 1,
                label: "Trang 1: Trang bìa",
                slideTitle: "TRƯỜNG TIỂU HỌC CỦA EM",
                body: "Thực hiện: Nhóm học sinh khối 4 (Chưa có tên và lớp cụ thể).",
                pptxLines: ["Thực hiện: Nhóm học sinh khối 4"],
                hasImage: false,
                hasBug: true,
                bugHint: "Trang bìa vẫn thiếu Họ tên cụ thể và tên Lớp (VD: Lớp 4/1)!"
              },
              {
                no: 2,
                label: "Trang 2: Vị trí & Quy mô",
                slideTitle: "Vị trí ngôi trường",
                body: "Ngôi trường nằm ở trung tâm thủ đô Tokyo, có tòa nhà cao 50 tầng bằng kính.",
                pptxLines: [
                  "• Nằm tại trung tâm thủ đô Tokyo.",
                  "• Tòa nhà cao 50 tầng bằng kính hiện đại."
                ],
                hasImage: false,
                hasBug: true,
                bugHint: "AI đoán sai địa điểm và quy mô trường vì câu lệnh chưa cho biết tên trường và nơi em học!"
              },
              {
                no: 3,
                label: "Trang 3: Góc sân trường",
                slideTitle: "Góc sân trường",
                body: "Khung cảnh tươi đẹp quanh ngôi trường em yêu.",
                pptxLines: ["Khung cảnh tươi đẹp quanh ngôi trường em yêu."],
                hasImage: true,
                hasBug: false,
                bugHint: "Trang 3 hợp lý: có ảnh minh họa kèm dòng chú thích bên dưới."
              },
              {
                no: 4,
                label: "Trang 4: Lời kết",
                slideTitle: "Lời kết",
                body: "Kính chúc quý đối tác và ban giám đốc công ty kinh doanh phát đạt!",
                pptxLines: ["Kính chúc quý đối tác và ban giám đốc công ty kinh doanh phát đạt!"],
                hasImage: false,
                hasBug: true,
                bugHint: "Sai văn phong đối tượng! Lời kết giống báo cáo công ty chứ không phù hợp học sinh lớp 4."
              }
            ]
          },
          {
            id: "truongem-c",
            choiceLabel: "C",
            shortTag: "Khá chi tiết",
            promptText: "Hãy tạo bài trình chiếu 4 trang về Trường Tiểu học thân yêu của lớp 4, trang cuối có lời cảm ơn.",
            contextNote: "Câu lệnh khá rõ, nhưng vẫn thiếu tên trường thật, tên em và quên yêu cầu chú thích ảnh.",
            fileName: "AI_TruongEm_LenhC.pptx",
            slides: [
              {
                no: 1,
                label: "Trang 1: Trang bìa",
                slideTitle: "TRƯỜNG TIỂU HỌC THÂN YÊU",
                body: "Họ và tên: [Điền tên em] – Lớp: 4/...",
                pptxLines: ["Họ và tên: [Điền tên em] – Lớp: 4/..."],
                hasImage: false,
                hasBug: true,
                bugHint: "Trang bìa vẫn để trống [Điền tên em] và 4/... vì câu lệnh thiếu thông tin cá nhân thật!"
              },
              {
                no: 2,
                label: "Trang 2: Giới thiệu trường",
                slideTitle: "Những điều em thích ở trường",
                body: "Trường Tiểu học Ánh Dương có thầy cô tận tâm, thư viện xanh và phòng máy tính sạch đẹp.",
                pptxLines: [
                  "• Trường Tiểu học Ánh Dương thân yêu.",
                  "• Thầy cô tận tâm, thư viện xanh và phòng máy tính sạch đẹp."
                ],
                hasImage: false,
                hasBug: true,
                bugHint: "AI tự nghĩ ra tên trường giả ('Trường Tiểu học Ánh Dương')! Em phải sửa đúng tên trường mình."
              },
              {
                no: 3,
                label: "Trang 3: Ảnh minh họa",
                slideTitle: "Ảnh minh họa",
                body: "(Chỉ có hình ảnh, AI quên không ghi dòng chú thích cho ảnh)",
                pptxLines: [],
                hasImage: true,
                hasBug: true,
                bugHint: "Thiếu dòng chú thích cho hình ảnh! Câu lệnh không dặn viết chú thích nên AI để trống."
              },
              {
                no: 4,
                label: "Trang 4: Cảm ơn",
                slideTitle: "Cảm ơn",
                body: "Cảm ơn thầy cô và các bạn đã theo dõi bài trình chiếu của em!",
                pptxLines: ["Cảm ơn thầy cô và các bạn đã theo dõi bài trình chiếu của em!"],
                hasImage: false,
                hasBug: false,
                bugHint: "Trang 4 này hợp lý: đúng lời cảm ơn tự nhiên dành cho thầy cô và các bạn!"
              }
            ]
          }
        ]
      },
      {
        id: "quehuong",
        label: "🏞️ Chủ đề: Cảnh đẹp quê hương em",
        imageTheme: "landscape",
        prompts: [
          {
            id: "quehuong-a",
            choiceLabel: "A",
            shortTag: "Lệnh quá ngắn gọn",
            promptText: "Làm giúp tôi slide cảnh đẹp quê hương.",
            contextNote: "Thiếu họ tên, lớp, tên địa phương thật, số trang và đối tượng lớp 4.",
            fileName: "AI_QueHuong_LenhA.pptx",
            slides: [
              {
                no: 1,
                label: "Trang 1: Trang bìa",
                slideTitle: "CẢNH ĐẸP QUÊ HƯƠNG",
                body: "Tài liệu tham khảo tổng hợp.",
                pptxLines: ["Tài liệu tham khảo tổng hợp."],
                hasImage: false,
                hasBug: true,
                bugHint: "Thiếu Họ tên và Lớp! Câu mô tả lại giống tài liệu của người lớn."
              },
              {
                no: 2,
                label: "Trang 2: Địa danh",
                slideTitle: "Các địa danh nổi tiếng",
                body: "Quê hương em nổi tiếng với Tháp Eiffel ở Paris và Vạn Lý Trường Thành.",
                pptxLines: [
                  "• Tháp Eiffel ở thủ đô Paris.",
                  "• Vạn Lý Trường Thành hùng vĩ."
                ],
                hasImage: false,
                hasBug: true,
                bugHint: "AI nhầm sang danh thắng nước ngoài! Vì câu lệnh không nói quê em ở tỉnh/thành nào."
              },
              {
                no: 3,
                label: "Trang 3: Hình ảnh",
                slideTitle: "Phong cảnh",
                body: "(Chỉ có hình ảnh phong cảnh, chưa có dòng chú thích cho ảnh)",
                pptxLines: [],
                hasImage: true,
                hasBug: true,
                bugHint: "Thiếu dòng chú thích tiếng Việt cho hình ảnh!"
              },
              {
                no: 4,
                label: "Trang 4: Lời mời",
                slideTitle: "Lời mời đến thăm",
                body: "Kính mời thầy cô và các bạn một lần đến thăm quê hương xinh đẹp của chúng em!",
                pptxLines: ["Kính mời thầy cô và các bạn một lần đến thăm quê hương xinh đẹp của chúng em!"],
                hasImage: false,
                hasBug: false,
                bugHint: "Trang 4 hợp lý: lời mời đến thăm thân thiện, đúng chủ đề!"
              }
            ]
          },
          {
            id: "quehuong-b",
            choiceLabel: "B",
            shortTag: "Có số trang & lớp 4",
            promptText: "Tạo bài trình chiếu 4 trang giới thiệu cảnh đẹp địa phương em dành cho học sinh lớp 4.",
            contextNote: "Có số trang và khối lớp, nhưng thiếu tên tỉnh/thành và danh thắng thật của địa phương.",
            fileName: "AI_QueHuong_LenhB.pptx",
            slides: [
              {
                no: 1,
                label: "Trang 1: Trang bìa",
                slideTitle: "CẢNH ĐẸP QUÊ HƯƠNG EM",
                body: "Thực hiện: Nhóm Lớp 4 (Chưa ghi rõ tên học sinh và trường).",
                pptxLines: ["Thực hiện: Nhóm Lớp 4"],
                hasImage: false,
                hasBug: true,
                bugHint: "Chưa ghi rõ họ tên học sinh, lớp cụ thể (VD: 4/1) và tên trường!"
              },
              {
                no: 2,
                label: "Trang 2: Điểm đến tiêu biểu",
                slideTitle: "Những điểm đến tiêu biểu",
                body: "Quê em có biển xanh Phú Quốc, đồi thông Đà Lạt và Cầu Vàng Bà Nà trên cùng một con phố.",
                pptxLines: [
                  "• Biển xanh Phú Quốc và đồi thông Đà Lạt.",
                  "• Cầu Vàng Bà Nà nằm ngay trên cùng một con phố."
                ],
                hasImage: false,
                hasBug: true,
                bugHint: "AI ghép lộn xộn địa danh của nhiều tỉnh thành khác nhau! Cần sửa đúng địa danh quê em."
              },
              {
                no: 3,
                label: "Trang 3: Hình ảnh phong cảnh",
                slideTitle: "Hình ảnh quê hương",
                body: "Hình ảnh phong cảnh quê hương em tươi đẹp.",
                pptxLines: ["Hình ảnh phong cảnh quê hương em tươi đẹp."],
                hasImage: true,
                hasBug: false,
                bugHint: "Trang 3 hợp lý: có hình ảnh minh họa kèm chú thích rõ ràng!"
              },
              {
                no: 4,
                label: "Trang 4: Lời mời",
                slideTitle: "Cảm ơn & Lời mời",
                body: "Mời các bạn hãy một lần ghé thăm quê hương em nhé! Xin cảm ơn!",
                pptxLines: ["Mời các bạn hãy một lần ghé thăm quê hương em nhé! Xin cảm ơn!"],
                hasImage: false,
                hasBug: false,
                bugHint: "Trang 4 chuẩn lời mời đến thăm thân thiện!"
              }
            ]
          },
          {
            id: "quehuong-c",
            choiceLabel: "C",
            shortTag: "Khá chi tiết",
            promptText: "Tạo 4 trang PowerPoint về cảnh đẹp quê hương cho học sinh lớp 4, trang 3 có ảnh, trang 4 có lời mời.",
            contextNote: "Dù đã dặn đủ 4 trang, ảnh và lời mời, nhưng vẫn thiếu dữ liệu tên địa phương thật & tên em.",
            fileName: "AI_QueHuong_LenhC.pptx",
            slides: [
              {
                no: 1,
                label: "Trang 1: Trang bìa",
                slideTitle: "QUÊ HƯƠNG TƯƠI ĐẸP",
                body: "Người trình bày: Học sinh ẩn danh",
                pptxLines: ["Người trình bày: Học sinh ẩn danh"],
                hasImage: false,
                hasBug: true,
                bugHint: "AI tự ghi 'Học sinh ẩn danh' vì câu lệnh không cung cấp tên em và lớp!"
              },
              {
                no: 2,
                label: "Trang 2: Địa danh nổi bật",
                slideTitle: "Địa danh nổi bật",
                body: "Địa phương X có dòng sông A và công viên B rất đẹp.",
                pptxLines: [
                  "• Dòng sông A thơ mộng tại Địa phương X.",
                  "• Công viên B xanh mát."
                ],
                hasImage: false,
                hasBug: true,
                bugHint: "AI điền ký hiệu giả ('Địa phương X, sông A, công viên B') do thiếu tên địa danh thật!"
              },
              {
                no: 3,
                label: "Trang 3: Khung cảnh thiên nhiên",
                slideTitle: "Khung cảnh thiên nhiên",
                body: "Bức ảnh thiên nhiên tươi đẹp của quê hương.",
                pptxLines: ["Bức ảnh thiên nhiên tươi đẹp của quê hương."],
                hasImage: true,
                hasBug: false,
                bugHint: "Trang 3 hợp lý: có hình ảnh và chú thích!"
              },
              {
                no: 4,
                label: "Trang 4: Hẹn gặp lại",
                slideTitle: "Hẹn gặp lại",
                body: "Hẹn gặp quý khách tại hội thảo du lịch quốc tế năm 2030!",
                pptxLines: ["Hẹn gặp quý khách tại hội thảo du lịch quốc tế năm 2030!"],
                hasImage: false,
                hasBug: true,
                bugHint: "Lời mời sai ngữ cảnh học sinh lớp 4! Lời mời đúng cần mời thầy cô, bạn bè ghé thăm quê hương."
              }
            ]
          }
        ]
      }
    ]
  },

  // 4. CHỐT KIẾN THỨC 5 PHÚT CUỐI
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
      badge: "BƯỚC 3 • DÙNG AI CÓ KIỂM TRA",
      color: "#d97706",
      bg: "#fffbeb",
      title: "Dùng AI hỗ trợ có kiểm tra & chỉnh sửa",
      desc: "Công cụ AI gợi ý dàn ý và tạo tệp rất nhanh, nhưng vì thiếu ngữ cảnh thật nên dễ sai sót — em luôn phải <b>đọc kiểm tra và tự chỉnh sửa</b>."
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
      question: "Khi dùng trợ lý AI tạo gợi ý bài trình chiếu về Trường em, em cần làm gì trước khi sử dụng?",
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
