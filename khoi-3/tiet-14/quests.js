/**
 * Ngân hàng dữ liệu Tiết 14 Khối 3: Bài 6 - Khám phá thông tin trên Internet (Tiết 2)
 * Hành Trình Internet — Phần 2: Chiến Dịch Lễ Kết Nạp Đội Viên
 * Cốt truyện thống nhất 4 Tập, loại bỏ hỏi ngang sương, phủ đủ KHBD & SGK (tr.31-33), NLS 1.2.CB1a & AI 3.A3.1.a.
 */
window.QUESTS_DATA = {
  warmup: [
    {
      id: "w1",
      title: "Mở màn Phần 2: Từ gia đình bạn Khoa đến Chiến dịch lớp 3A",
      prompt: "Tiết trước, gia đình bạn Khoa đã dùng Internet để xem bóng đá, đọc tin tức, tìm công thức nấu ăn và giải trí. Hôm nay, nhóm bạn lớp 3A (An, Minh, Lan) nhận nhiệm vụ chuẩn bị cho Lễ Kết nạp Đội viên tuần tới — chúng mình cùng mở khóa Kính Lúp Soi Nguồn để giúp các bạn nhé!",
      answer: "Sẵn sàng! Quy tắc vàng trước khi khởi hành: Luôn xin phép bố mẹ hoặc thầy cô trước khi truy cập Internet."
    }
  ],

  gateQuizzes: [
    {
      id: "kd1",
      icon: "📺",
      standardRef: "SGK Tr.31",
      question: "Trước khi giúp nhóm bạn lớp 3A, hãy kiểm tra hành trang: Những nội dung nào dưới đây em có thể xem được khi truy cập Internet?",
      options: [
        "1. Chỉ xem được duy nhất lịch thi đấu bóng đá.",
        "2. Chỉ xem được các bộ phim hoạt hình thiếu nhi.",
        "3. Lịch thi đấu bóng đá, phim hoạt hình thiếu nhi và video giới thiệu danh lam thắng cảnh.",
        "4. Chỉ xem được những bức ảnh em tự vẽ lưu trên máy tính."
      ],
      correctIdx: 2,
      explain: "Chính xác! Internet có rất nhiều chương trình tin tức, thể thao, phim hoạt hình và khám phá thế giới!"
    },
    {
      id: "kd2",
      icon: "🛡️",
      standardRef: "SGK Tr.33",
      question: "Để được phép bật máy tính và truy cập Internet chuẩn bị cho buổi lễ, điều kiện đầu tiên nhóm bạn lớp 3A cần làm là gì?",
      options: [
        "1. Tự ý mở trình duyệt và bấm vào mọi đường link quảng cáo.",
        "2. Xin phép và thực hiện dưới sự hướng dẫn của thầy cô hoặc bố mẹ.",
        "3. Tắt hết đèn trong phòng để người lớn không biết.",
        "4. Nhập số điện thoại của bố mẹ vào trang web lạ để nhận quà."
      ],
      correctIdx: 1,
      explain: "Chuẩn rồi! Học sinh lớp 3 luôn phải được thầy cô hoặc bố mẹ cho phép và hướng dẫn khi dùng Internet."
    },
    {
      id: "kd3",
      icon: "🌐",
      standardRef: "SGK Tr.32",
      question: "Vì sao nhóm bạn lớp 3A lại cần dùng đến Internet thay vì chỉ tìm thông tin trong sách vở cũ?",
      options: [
        "1. Vì Internet là kho thông tin khổng lồ và được cập nhật thường xuyên.",
        "2. Vì mọi thông tin trên Internet lúc nào cũng đúng 100%.",
        "3. Vì Internet tự động làm hết bài tập giúp học sinh.",
        "4. Vì sách giáo khoa không có chữ nào."
      ],
      correctIdx: 0,
      explain: "Internet là kho thông tin khổng lồ, đa dạng và luôn được cập nhật tin tức mới nhất!"
    },
    {
      id: "kd4",
      icon: "💻",
      standardRef: "HĐ2 SGK Tr.31",
      question: "Thông tin nào dưới đây KHÔNG có sẵn trong máy tính của lớp mà các bạn phải lên Internet để tra cứu?",
      options: [
        "1. Bức ảnh chụp cả lớp vừa lưu trong ổ đĩa D:",
        "2. Dự báo thời tiết tuần tới tại địa phương để chọn nơi tổ chức lễ.",
        "3. Danh sách tên học sinh lớp 3A đã gõ sẵn trên màn hình nền.",
        "4. Thư mục bài tập Tin học của riêng em."
      ],
      correctIdx: 1,
      explain: "Dự báo thời tiết thay đổi từng ngày nên không có sẵn trong máy, cần tra cứu trực tiếp trên Internet!"
    },
    {
      id: "kd5",
      icon: "🔍",
      standardRef: "NLS 1.2.CB1a",
      question: "Trong chiến dịch hôm nay, chiếc 'Kính Lúp Soi Nguồn' được trao cho mỗi tổ dùng để làm gì?",
      options: [
        "1. Phóng to chữ trên màn hình cho khỏi mỏi mắt.",
        "2. Kiểm tra xem nguồn tin có đáng tin cậy, phù hợp lứa tuổi và bắt lỗi Bot AI nói sai.",
        "3. Tìm cách tải thật nhiều trò chơi bạo lực về máy.",
        "4. Đổi màu nền của bàn phím máy tính."
      ],
      correctIdx: 1,
      explain: "Mở khóa thành công! Kính Lúp Soi Nguồn giúp biệt đội phân biệt nguồn tin chính thống, an toàn và kiểm chứng lời AI!"
    },
    {
      id: "kd6",
      icon: "🤝",
      standardRef: "An toàn mạng",
      question: "Nếu đang tìm tài liệu trên Internet mà bất ngờ gặp hình ảnh đáng sợ hoặc lời lẽ đe dọa, em phải xử lý thế nào?",
      options: [
        "1. Giấu kín một mình vì sợ bị bố mẹ mắng.",
        "2. Bấm tiếp vào các nút nhấp nháy xem chuyện gì xảy ra.",
        "3. Dừng lại ngay và chia sẻ với bố mẹ hoặc thầy cô tin cậy.",
        "4. Nhắn tin cãi nhau với trang web đó."
      ],
      correctIdx: 2,
      explain: "Tuyệt vời! Luôn chia sẻ ngay với người lớn tin cậy khi gặp bất kỳ nội dung xấu hay dọa nạt nào trên Internet!"
    }
  ],

  vnEpisodes: [
    {
      id: "ep1",
      episodeNum: 1,
      defaultTeam: 1,
      title: "Tập 1: Bạn An Tìm Nghi Thức & Soi Thời Tiết",
      topic: "HĐ2 • Thông tin trong máy vs Internet & Dự báo thời tiết",
      theme: {
        accent: "#38bdf8",
        glow: "rgba(14, 165, 233, 0.28)",
        badgeBg: "#0c4a6e"
      },
      memoTitle: "GHI NHỚ TẬP 1",
      memoText: "Có những thông tin không có sẵn trong máy tính nhưng có thể tìm thấy trên Internet (như video hướng dẫn, bài hát Đội, dự báo thời tiết cập nhật).",
      stages: [
        {
          stageNum: 1,
          title: "Chặng 1.1: Kho Dữ Liệu Trống Trơn",
          situation: "Thứ Hai tuần tới lớp 3A tổ chức <span class=\"vn-kw\">Lễ Kết nạp Đội viên</span>. Bạn An và <span class=\"vn-kw\">[Tên HS]</span> mở máy tính của lớp để tìm video <span class=\"vn-kw\">cách quàng khăn quàng đỏ đúng nghi thức Đội</span> và bài hát truyền thống của Đội. Hai bạn nên tìm ở đâu?",
          isTeamVote: false,
          visualWidget: { type: "video_hint" },
          choices: [
            {
              text: "Xin phép thầy cô hoặc bố mẹ truy cập Internet để tìm video nghi thức và bài hát Đội.",
              moodDelta: 20,
              shieldDelta: 10,
              sourceType: "internet",
              sourceLabel: "🌐 Tra cứu Internet",
              propName: "Video Nghi thức Đội",
              propIcon: "🧣",
              reaction: "sparkle",
              comment: "Chính xác! Những video nghi thức chưa từng lưu sẵn trong máy tính thì có thể tìm thấy dễ dàng trên Internet."
            },
            {
              text: "Mở Thùng rác (Recycle Bin) hoặc ổ đĩa C: để tìm vì máy tính nào cũng tự có sẵn mọi video.",
              moodDelta: -25,
              shieldDelta: -35,
              sourceType: "guess",
              sourceLabel: "💻 Tìm sai chỗ",
              propName: "Thư mục trống rỗng",
              propIcon: "📁",
              reaction: "crying",
              comment: "Chưa đúng rồi! Máy tính không tự có sẵn mọi video trên đời nếu chưa từng được tải hoặc lưu vào."
            }
          ]
        },
        {
          stageNum: 2,
          title: "Chặng 1.2: Quyết Định Địa Điểm Tổ Chức",
          situation: "An vừa mở được bảng <span class=\"vn-kw\">dự báo thời tiết</span> tuần tới trên Internet. <span class=\"vn-kw\">[Tên HS]</span> hãy quan sát kĩ cột ngày <span class=\"vn-kw\">Thứ Hai</span> trên bảng để giúp lớp An chọn địa điểm làm lễ cho phù hợp nhé!",
          isTeamVote: false,
          visualWidget: {
            type: "weather_table",
            highlightDay: "Thứ Hai",
            data: [
              { day: "Thứ Hai", temp: "22°–26°", icon: "⛈️", desc: "Có mây, có mưa rào và dông" },
              { day: "Thứ Ba",  temp: "26°–30°", icon: "☀️", desc: "Ít mây, trời nắng" },
              { day: "Thứ Tư",  temp: "24°–28°", icon: "⛈️", desc: "Có mây, có mưa rào và dông" },
              { day: "Thứ Năm", temp: "23°–27°", icon: "⛈️", desc: "Có mây, có mưa rào và dông" },
              { day: "Thứ Sáu", temp: "22°–26°", icon: "⛈️", desc: "Có mây, có mưa rào và dông" }
            ]
          },
          choices: [
            {
              text: "Tổ chức ở trong lớp học, vì bảng tin Thứ Hai báo có mưa rào và dông.",
              moodDelta: 20,
              shieldDelta: 10,
              sourceType: "internet",
              sourceLabel: "🌦️ Đọc chuẩn bản tin",
              propName: "Lễ trong lớp ấm cúng",
              propIcon: "🏫",
              reaction: "sparkle",
              comment: "Tuyệt vời! Nhờ xem dự báo thời tiết cập nhật trên Internet, lớp An chủ động tổ chức trong lớp để tránh mưa dông."
            },
            {
              text: "Tổ chức ngoài sân trường, vì nhìn bảng tin thấy Thứ Hai ít mây, trời nắng đẹp.",
              moodDelta: -25,
              shieldDelta: -35,
              sourceType: "guess",
              sourceLabel: "🎲 Nhìn nhầm sang Thứ Ba",
              propName: "Sân trường mưa dông",
              propIcon: "⛈️",
              reaction: "crying",
              comment: "Ôi không! Trời nắng là ngày Thứ Ba cơ, còn Thứ Hai có biểu tượng sấm sét và mưa dông ⛈️ đấy!"
            }
          ]
        }
      ],
      endings: {
        e1: {
          title: "Biệt Đội Thám Tử Số Xuất Sắc",
          desc: "[Tên HS] và bạn An đã tìm đúng video nghi thức Đội và đọc chuẩn xác bản tin thời tiết để bảo vệ Lễ Kết nạp Đội viên!"
        },
        e2: {
          title: "Người Dùng Cẩn Trọng",
          desc: "[Tên HS] đã hoàn thành nhiệm vụ cùng bạn An, nhớ quan sát thật kĩ bảng tin trước khi chốt kế hoạch nhé!"
        },
        e3: {
          title: "Lạc Lối Trong Mê Cung Tin Giả",
          desc: "Buổi lễ suýt bị ướt mưa vì đọc nhầm bản tin thời tiết rồi! Hãy nhờ thầy cô và bố mẹ hướng dẫn thêm nhé!"
        }
      }
    },

    {
      id: "ep2",
      episodeNum: 2,
      defaultTeam: 2,
      title: "Tập 2: Bạn Minh & Kính Lúp Soi Nguồn",
      topic: "HĐ3 • Chọn thông tin phù hợp lứa tuổi & Nguồn tin cậy",
      theme: {
        accent: "#22c55e",
        glow: "rgba(34, 197, 94, 0.28)",
        badgeBg: "#14532d"
      },
      memoTitle: "GHI NHỚ TẬP 2",
      memoText: "Không phải thông tin nào trên Internet cũng đúng và phù hợp lứa tuổi. Hãy chọn nguồn chính thống, nhờ người lớn giúp khi gặp bài khó hiểu và báo ngay nếu gặp nội dung xấu.",
      stages: [
        {
          stageNum: 1,
          title: "Chặng 2.1: Trang Web Toàn Chữ Khó Hiểu",
          situation: "Trong giờ ra chơi, bạn Minh than với Khoa và <span class=\"vn-kw\">[Tên HS]</span>: \"Tối qua tớ lên Internet tìm <span class=\"vn-kw\">cách phân loại thực vật theo đặc điểm của rễ</span> để làm bài tập, nhưng toàn ra tài liệu khoa học dài ngoằng, khó hiểu quá!\" Minh nên làm gì?",
          isTeamVote: false,
          choices: [
            {
              text: "Nhờ mẹ hoặc thầy cô hướng dẫn tìm trang kiến thức dành riêng cho học sinh lớp 3.",
              moodDelta: 20,
              shieldDelta: 10,
              sourceType: "internet",
              sourceLabel: "👩‍👦 Hỏi người lớn",
              propName: "Bài học dễ hiểu",
              propIcon: "🌱",
              reaction: "sparkle",
              comment: "Đúng rồi! Khi gặp nội dung khó hiểu, em nên nhờ bố mẹ hoặc thầy cô trợ giúp để chọn trang phù hợp lứa tuổi."
            },
            {
              text: "Cứ chép nguyên văn đoạn tài liệu dài khó hiểu đó vào vở cho xong bài.",
              moodDelta: -25,
              shieldDelta: -35,
              sourceType: "guess",
              sourceLabel: "📄 Chép máy móc",
              propName: "Trang chữ rối rắm",
              propIcon: "📄",
              reaction: "crying",
              comment: "Chép lại những gì mình không hiểu sẽ không giúp em nắm được bài đâu!"
            }
          ]
        },
        {
          stageNum: 2,
          title: "Chặng 2.2: Chọn Kênh Video Cho Bạn An",
          situation: "Nghe tin bạn An cần gấp video <span class=\"vn-kw\">Cách thắt khăn quàng đỏ</span> để tập luyện, Minh liền tìm giúp nhưng thấy 2 video khác nhau. <span class=\"vn-kw\">[Tên HS]</span> hãy bật <span class=\"vn-kw\">Kính Lúp Soi Nguồn</span> chọn giúp Minh nhé!",
          isTeamVote: false,
          visualWidget: {
            type: "source_inspector",
            videos: [
              {
                thumb: "🏅",
                title: "Hướng dẫn thắt khăn quàng đỏ chuẩn nghi thức Đội",
                channel: "Hội đồng Đội Thiếu niên Tiền phong (Kênh chính thức)",
                desc: "Video minh họa từng bước rõ ràng, chuẩn quy định Đội."
              },
              {
                thumb: "🤪",
                title: "Thắt khăn quàng kiểu siêu nhân cực ngầu",
                channel: "User_99812 (Tài khoản lạ, không rõ nguồn gốc)",
                desc: "Nội dung chế vui, không đúng nghi thức Đội viên."
              }
            ]
          },
          choices: [
            {
              text: "Chọn Video 1 của Hội đồng Đội Thiếu niên — nguồn chính thống, đáng tin cậy.",
              moodDelta: 20,
              shieldDelta: 10,
              sourceType: "internet",
              sourceLabel: "🏅 Kênh chính thống",
              propName: "Kính Lúp Soi Nguồn Chuẩn",
              propIcon: "🔍",
              reaction: "sparkle",
              comment: "Xuất sắc! Video của tổ chức Đội Thiếu niên là nguồn chính thống, đáng tin cậy và đúng nghi thức."
            },
            {
              text: "Chọn Video 2 của tài khoản User_99812 vì thấy hình minh họa vui nhộn hơn.",
              moodDelta: -25,
              shieldDelta: -35,
              sourceType: "guess",
              sourceLabel: "⚠️ Nguồn không rõ",
              propName: "Video sai nghi thức",
              propIcon: "⚠️",
              reaction: "crying",
              comment: "Cẩn thận! Tài khoản lạ không rõ nguồn gốc hướng dẫn sai nghi thức Đội, làm theo sẽ bị sai mất!"
            }
          ]
        },
        {
          stageNum: 3,
          title: "Chặng 2.3: Cửa Sổ Quảng Cáo Bật Lên",
          situation: "Khi Minh đang tìm thêm hình ảnh minh họa cho buổi lễ, màn hình hiện ra 3 trang web gợi ý bên dưới. Trang nào có nội dung <span class=\"vn-kw\">KHÔNG PHÙ HỢP</span> với học sinh tiểu học mà Minh phải tránh xa và báo người lớn?",
          isTeamVote: false,
          choices: [
            {
              text: "Trang web có hình ảnh đánh nhau bạo lực, lời lẽ đe dọa.",
              moodDelta: 20,
              shieldDelta: 10,
              sourceType: "internet",
              sourceLabel: "🚫 Nội dung độc hại",
              propName: "Lá chắn An Toàn Mạng",
              propIcon: "🛡️",
              reaction: "sparkle",
              comment: "Chính xác! Nội dung bạo lực, đe dọa rất nguy hiểm. Khi gặp, em phải dừng lại ngay và báo cho bố mẹ hoặc thầy cô!"
            },
            {
              text: "Trang thông tin giới thiệu các trò chơi dân gian Việt Nam.",
              moodDelta: -25,
              shieldDelta: -35,
              sourceType: "local",
              sourceLabel: "🏮 Trang lành mạnh",
              propName: "Trò chơi dân gian",
              propIcon: "🏮",
              reaction: "worried",
              comment: "Trang trò chơi dân gian rất vui và bổ ích cho thiếu nhi, không phải trang độc hại đâu!"
            },
            {
              text: "Trang thông tin về lịch sử, địa lí địa phương.",
              moodDelta: -25,
              shieldDelta: -35,
              sourceType: "local",
              sourceLabel: "📚 Trang học tập",
              propName: "Kiến thức địa phương",
              propIcon: "📚",
              reaction: "worried",
              comment: "Trang lịch sử, địa lí giúp em mở mang kiến thức quê hương, hoàn toàn phù hợp lứa tuổi!"
            }
          ]
        }
      ],
      endings: {
        e1: {
          title: "Biệt Đội Thám Tử Số Xuất Sắc",
          desc: "[Tên HS] và bạn Minh đã chọn đúng nguồn tin chính thống và chặn đứng trang web độc hại!"
        },
        e2: {
          title: "Người Dùng Cẩn Trọng",
          desc: "[Tên HS] đã giúp Minh vượt qua thử thách soi nguồn, nhớ luôn hỏi người lớn khi gặp nội dung lạ nhé!"
        },
        e3: {
          title: "Lạc Lối Trong Mê Cung Tin Giả",
          desc: "Ôi! Suýt nữa thì bấm nhầm video lạ rồi. Hãy nhờ bố mẹ và thầy cô hướng dẫn cách chọn trang an toàn nhé!"
        }
      }
    },

    {
      id: "ep3",
      episodeNum: 3,
      defaultTeam: 3,
      title: "Tập 3: Bạn Lan & Bẫy Của Bot AI 'Biết Tuốt'",
      topic: "Luyện tập • Nhận biết AI có thể sai & Đặc điểm Internet",
      theme: {
        accent: "#f59e0b",
        glow: "rgba(245, 158, 11, 0.28)",
        badgeBg: "#78350f"
      },
      memoTitle: "GHI NHỚ TẬP 3",
      memoText: "AI trả lời rất nhanh nhưng có thể dịch sai hoặc đưa tin không đúng — em cần đọc lại, kiểm tra sách học và hỏi thầy cô. Thông tin trên Internet đa dạng nhưng KHÔNG phải lúc nào cũng chính xác.",
      stages: [
        {
          stageNum: 1,
          title: "Chặng 3.1: Khẩu Hiệu Tiếng Anh Bị Dịch Bậy",
          situation: "Bạn Lan phụ trách viết khẩu hiệu tiếng Anh chào mừng buổi lễ. Lan mở <span class=\"vn-kw\">Bot AI \"Biết Tuốt\"</span> để hỏi nghĩa câu <span class=\"vn-kw\">\"Welcome to our school\"</span> (Chào mừng đến với trường của chúng em), nhưng Bot AI lại dịch bậy thành <span class=\"vn-kw\">\"Chúc mừng năm mới\"</span>! <span class=\"vn-kw\">[Tên HS]</span> khuyên Lan nên làm gì?",
          isTeamVote: false,
          visualWidget: {
            type: "ai_chat_bubble",
            botQuote: "Bíp bíp! 'Welcome to our school' nghĩa là 'Chúc mừng năm mới'! Tớ trả lời trong 0.5 giây, ghi vào băng rôn ngay đi!",
            warningNote: "Soi bằng Kính Lúp: Câu đúng phải là 'Chào mừng đến với trường của chúng em'."
          },
          choices: [
            {
              text: "[Kiểm tra sách & Hỏi cô giáo] — Không tin ngay vì AI có thể dịch sai; đọc lại, tra sách và hỏi cô.",
              moodDelta: 20,
              shieldDelta: 10,
              sourceType: "internet",
              sourceLabel: "📚 Kiểm chứng thông tin",
              propName: "Bắt lỗi Bot AI thành công",
              propIcon: "🔍",
              reaction: "sparkle",
              comment: "Chuẩn xác! AI trả lời rất nhanh nhưng vẫn có thể mắc lỗi dịch sai nghĩa. Em luôn phải đọc lại, kiểm tra sách học và hỏi thầy cô!"
            },
            {
              text: "[Tin ngay & Ghi lên băng rôn] — Vì AI là trí tuệ nhân tạo siêu thông minh nên không bao giờ sai.",
              moodDelta: -25,
              shieldDelta: -35,
              sourceType: "guess",
              sourceLabel: "🤖 Tin lời Bot AI",
              propName: "Băng rôn dịch sai",
              propIcon: "💥",
              reaction: "crying",
              comment: "Dính bẫy rồi! Treo băng rôn 'Chúc mừng năm mới' vào Lễ Kết nạp Đội là sai bét đấy!"
            }
          ]
        },
        {
          stageNum: 2,
          title: "Chặng 3.2: Bóc Mẽ Lời Nói Dối Của Bot AI",
          situation: "Bị Lan và <span class=\"vn-kw\">[Tên HS]</span> vạch trần lỗi dịch sai, Bot AI liền tung ra 3 câu khẳng định về thông tin trên Internet để đánh lạc hướng cả nhóm. Câu nào dưới đây là <span class=\"vn-kw\">SAI SỰ THẬT</span> (không phải đặc điểm của thông tin trên Internet)?",
          isTeamVote: false,
          visualWidget: {
            type: "ai_chat_bubble",
            botQuote: "Hừm, các bạn tinh mắt đấy! Thử xem có nhận ra câu nào KHÔNG PHẢI đặc điểm của Internet không nhé!",
            warningNote: "Nhớ lại câu chuyện Bot AI vừa đưa tin sai ở Chặng 3.1!"
          },
          choices: [
            {
              text: "Mọi thông tin trên Internet đều đáng tin cậy và luôn chính xác.",
              moodDelta: 20,
              shieldDelta: 10,
              sourceType: "internet",
              sourceLabel: "⚡ Vạch trần tin sai",
              propName: "Huy hiệu Phản Biện",
              propIcon: "⚡",
              reaction: "sparkle",
              comment: "Tuyệt vời! Trên Internet có cả tin sai lệch (như chính Bot AI vừa dịch sai), nên KHÔNG phải thông tin nào cũng luôn chính xác!"
            },
            {
              text: "Thông tin trên Internet được cập nhật thường xuyên.",
              moodDelta: -25,
              shieldDelta: -35,
              sourceType: "local",
              sourceLabel: "📰 Đặc điểm đúng",
              propName: "Tin tức cập nhật",
              propIcon: "📰",
              reaction: "worried",
              comment: "Câu này ĐÚNG sự thật rồi (như dự báo thời tiết cập nhật hằng ngày). Ta đang tìm câu SAI SỰ THẬT cơ!"
            },
            {
              text: "Thông tin trên Internet rất đa dạng và phong phú.",
              moodDelta: -25,
              shieldDelta: -35,
              sourceType: "local",
              sourceLabel: "🌐 Đặc điểm đúng",
              propName: "Kho thông tin đa dạng",
              propIcon: "🌐",
              reaction: "worried",
              comment: "Internet đúng là có thông tin rất đa dạng và phong phú. Hãy tìm câu khẳng định sai nhé!"
            }
          ]
        }
      ],
      endings: {
        e1: {
          title: "Biệt Đội Thám Tử Số Xuất Sắc",
          desc: "[Tên HS] và bạn Lan đã cứu nguy cho băng rôn buổi lễ và vạch trần mọi lời nói dối của Bot AI!"
        },
        e2: {
          title: "Người Dùng Cẩn Trọng",
          desc: "[Tên HS] đã phá bẫy Bot AI thành công! Luôn nhớ kiểm tra sách học và hỏi thầy cô trước khi tin AI nhé!"
        },
        e3: {
          title: "Lạc Lối Trong Mê Cung Tin Giả",
          desc: "Bot AI 'Biết Tuốt' đã lừa được tổ mình rồi! Đừng bao giờ tin ngay câu trả lời của AI mà chưa kiểm chứng nhé!"
        }
      }
    },

    {
      id: "ep4",
      episodeNum: 4,
      defaultTeam: 4,
      title: "Tập 4: Về Đích — Hoàn Thiện Cẩm Nang Đội Viên",
      topic: "Tổng kết & Vận dụng thực hành an toàn",
      theme: {
        accent: "#a855f7",
        glow: "rgba(168, 85, 247, 0.28)",
        badgeBg: "#581c87"
      },
      memoTitle: "GHI NHỚ TẬP 4",
      memoText: "Internet giúp em học tập, tra cứu tin tức và liên lạc với người thân ở xa. Khi về nhà, hãy nhờ bố mẹ hoặc thầy cô mở các chương trình phù hợp lứa tuổi.",
      stages: [
        {
          stageNum: 1,
          title: "Chặng 4.1: Tổng Kết Chiến Công Của Internet",
          situation: "Trước khi nộp bản kế hoạch Lễ Kết nạp Đội viên cho cô Tổng phụ trách, cả nhóm cùng điểm lại xem Internet có thể giúp ích trong những việc nào dưới đây. <span class=\"vn-kw\">[Tên HS]</span> hãy chọn phương án đúng nhất!",
          isTeamVote: false,
          choices: [
            {
              text: "Xem lại bàn thắng đẹp của đội bóng; tra kỷ lục xoay Rubik 3×3×3 thế giới; gọi điện hỏi thăm ông bà ở xa.",
              moodDelta: 20,
              shieldDelta: 10,
              sourceType: "internet",
              sourceLabel: "🌍 Ứng dụng chuẩn xác",
              propName: "Sổ Tay Kết Nối",
              propIcon: "🌍",
              reaction: "sparkle",
              comment: "Chính xác! Còn việc quét nhà giúp mẹ là việc làm trực tiếp bằng tay ngoài đời, không dùng Internet."
            },
            {
              text: "Tự động cầm chổi quét sạch lớp học và xếp bàn ghế giúp các bạn sau giờ học.",
              moodDelta: -25,
              shieldDelta: -35,
              sourceType: "guess",
              sourceLabel: "🎲 Nhầm việc ngoài đời",
              propName: "Cây chổi ngoài đời",
              propIcon: "🧹",
              reaction: "crying",
              comment: "Internet chỉ cung cấp thông tin và kết nối, không thể tự cầm chổi quét lớp thay chúng mình đâu!"
            }
          ]
        },
        {
          stageNum: 2,
          title: "Chặng 4.2: Bước Cuối Cùng — Mở Kênh Kĩ Năng Sống",
          situation: "Kế hoạch đã hoàn tất! Cô giáo cho phép cả nhóm mở máy tính xem một video <span class=\"vn-kw\">Kĩ năng sống thiếu nhi</span> để thư giãn trước giờ vào lớp. <span class=\"vn-kw\">[Tên HS]</span> hãy chạm đúng biểu tượng trên màn hình:",
          isTeamVote: false,
          visualWidget: {
            type: "safe_desktop",
            icons: [
              { emoji: "🌐", label: "Góc Kĩ Năng Sống (Thầy/cô cho phép)", danger: false },
              { emoji: "🗑️", label: "Thùng rác (Recycle Bin)", danger: false },
              { emoji: "❗", label: "QuangCao_NhanQua.exe (Tệp lạ)", danger: true }
            ]
          },
          choices: [
            {
              text: "Mở Trình duyệt Web: Góc Kĩ Năng Sống Thiếu Nhi (Đã được thầy/cô cho phép).",
              moodDelta: 20,
              shieldDelta: 10,
              sourceType: "internet",
              sourceLabel: "🌐 Trình duyệt an toàn",
              propName: "Huy Hiệu Đội Viên Nhí",
              propIcon: "🎖️",
              reaction: "sparkle",
              comment: "Hoàn thành xuất sắc chiến dịch! Về nhà, em nhớ nhờ người thân mở các chương trình phù hợp lứa tuổi nhé!"
            },
            {
              text: "Bấm thử vào tệp lạ QuangCao_NhanQua.exe có dấu chấm than đỏ.",
              moodDelta: -25,
              shieldDelta: -35,
              sourceType: "guess",
              sourceLabel: "⚠️ Bấm nhầm tệp lạ",
              propName: "Cảnh báo virus",
              propIcon: "⚠️",
              reaction: "crying",
              comment: "Nguy hiểm! Tuyệt đối không bấm vào tệp lạ không rõ nguồn gốc kẻo máy tính bị nhiễm vi-rút!"
            }
          ]
        }
      ],
      endings: {
        e1: {
          title: "Biệt Đội Thám Tử Số Xuất Sắc",
          desc: "[Tên HS] cùng An, Minh, Lan đã hoàn thành xuất sắc chiến dịch Lễ Kết nạp Đội viên! Nhận ngay Huy hiệu Vàng An Toàn Mạng!"
        },
        e2: {
          title: "Người Dùng Cẩn Trọng",
          desc: "[Tên HS] đã về đích an toàn! Hãy tiếp tục giữ thói quen kiểm chứng nguồn tin khi dùng Internet ở nhà nhé!"
        },
        e3: {
          title: "Lạc Lối Trong Mê Cung Tin Giả",
          desc: "Suýt chút nữa thì bấm nhầm tệp lạ ở phút chót rồi! Về nhà nhớ luôn có bố mẹ hoặc thầy cô đồng hành nhé!"
        }
      }
    }
  ],

  summaryCards: [
    {
      badge: "Ý 1 • CHỌN LỌC NGUỒN TIN",
      color: "#2563eb",
      bg: "#eff6ff",
      title: "Kiểm tra nguồn đáng tin cậy",
      desc: "Thông tin trên Internet rất phong phú nhưng <b>không phải nguồn nào cũng đúng và phù hợp</b>. Hãy chọn nguồn chính thống (như tổ chức Đội)."
    },
    {
      badge: "Ý 2 • AN TOÀN KHI DÙNG",
      color: "#16a34a",
      bg: "#f0fdf4",
      title: "Xin phép & báo người lớn",
      desc: "Phải được <b>bố mẹ, thầy cô cho phép</b>; nếu gặp nội dung bạo lực, đe dọa hoặc điều làm em sợ hãi, hãy <b>chia sẻ ngay với người lớn tin cậy</b>."
    },
    {
      badge: "Ý 3 • HIỂU ĐÚNG VỀ AI",
      color: "#d97706",
      bg: "#fffbeb",
      title: "AI có thể mắc lỗi",
      desc: "Chatbot AI trả lời rất nhanh nhưng <b>có thể dịch sai nghĩa hoặc đưa tin sai</b>; em cần đọc lại, kiểm tra sách học và hỏi thầy cô."
    }
  ],

  consolidationQuiz: [
    {
      id: "c1",
      question: "Tình huống 1: Cuối tuần gia đình em định đi dã ngoại. Xem thông tin nào trên Internet giúp bố mẹ chuẩn bị áo mưa hay mũ nắng?",
      options: [
        "A. Xem bảng dự báo thời tiết cuối tuần tại địa phương",
        "B. Xem phim hoạt hình thiếu nhi",
        "C. Nghe bài hát truyền thống của Đội",
        "D. Xem bảng điểm môn Toán học kì I"
      ],
      correctIdx: 0,
      points: 100
    },
    {
      id: "c2",
      question: "Tình huống 2: Em muốn tìm hiểu về lịch sử ngôi trường của mình nhưng tìm thấy 2 bài viết. Em nên tin bài viết nào hơn?",
      options: [
        "A. Bài viết trên Cổng thông tin điện tử chính thức của nhà trường",
        "B. Bình luận của một tài khoản lạ không tên tuổi trên mạng",
        "C. Một trang quảng cáo bán đồ chơi",
        "D. Tin đồn chưa rõ ai viết"
      ],
      correctIdx: 0,
      points: 100
    },
    {
      id: "c3",
      question: "Tình huống 3: Khi em hỏi Chatbot AI về ngày thành lập Đội Thiếu niên Tiền phong Hồ Chí Minh, AI đưa ra một con số. Em nên làm gì?",
      options: [
        "A. Tin ngay lập tức vì AI không bao giờ nhầm lẫn",
        "B. Kiểm tra lại trong sách giáo khoa, tài liệu Đội hoặc hỏi thầy cô",
        "C. Gửi con số đó cho cả lớp chép theo mà không cần xem lại",
        "D. Xóa luôn trình duyệt web"
      ],
      correctIdx: 1,
      points: 100
    },
    {
      id: "c4",
      question: "Tình huống 4: Đang xem video học tập thì một người lạ nhắn tin đe dọa làm em sợ hãi. Hành động nào là an toàn nhất?",
      options: [
        "A. Giấu kín không nói cho ai biết",
        "B. Nhắn tin đe dọa lại người đó",
        "C. Kể ngay cho bố mẹ hoặc thầy cô tin cậy để được giúp đỡ",
        "D. Tắt tivi và bỏ học"
      ],
      correctIdx: 2,
      points: 100
    },
    {
      id: "c5",
      question: "Tình huống 5: Vì sao chị gái bạn Khoa thường lên Internet tìm hiểu thông tin trước khi đi mua một món đồ mới? (Vận dụng SGK tr.33)",
      options: [
        "A. Để biết trước công dụng, giá cả và chọn được món đồ phù hợp",
        "B. Để máy tính tự đi ra cửa hàng mua đồ giúp chị",
        "C. Vì ở cửa hàng không có món đồ nào cả",
        "D. Để làm đầy bộ nhớ của máy tính"
      ],
      correctIdx: 0,
      points: 100
    },
    {
      id: "c6",
      question: "Tình huống 6: Khi tìm tài liệu làm bài tập, em bấm nhầm vào một trang toàn chữ chuyên ngành rất khó hiểu. Em nên xử lý thế nào?",
      options: [
        "A. Cố gắng chép hết dù không hiểu gì",
        "B. Nhờ bố mẹ hoặc thầy cô tìm giúp trang có nội dung phù hợp với học sinh lớp 3",
        "C. Bỏ luôn không làm bài tập nữa",
        "D. Bấm đại vào các quảng cáo bên cạnh"
      ],
      correctIdx: 1,
      points: 100
    }
  ]
};