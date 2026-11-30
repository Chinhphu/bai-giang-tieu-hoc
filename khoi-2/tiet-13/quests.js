/**
 * =========================================================================
 * NGÂN HÀNG THỬ THÁCH TỔNG HỢP - TIẾT 13–14: LUYỆN CHUỘT & GÕ BÀN PHÍM (KHỐI 2)
 * Tổng hợp kiến thức & kỹ năng từ Tiết 01 đến Tiết 12 (88 Quests):
 *   1. mouse_click   : 16 quests (Nháy đúp chuột & Chọn 3 thẻ)
 *   2. mouse_drag    : 12 quests (Kéo thả chuột ghép cặp tranh-từ / phép tính)
 *   3. keyboard_word : 36 quests (Gõ 1 từ tiếng Anh ngắn 3-6 chữ cái)
 *   4. keyboard_math : 24 quests (Gõ 1 phép tính Toán lớp 2 - số & dấu +, -, =)
 * 100% Offline-First (file:/// compatible)
 * =========================================================================
 */

window.QUESTS_DATA = {
    // ---------------------------------------------------------------------
    // 1. LUYỆN CHUỘT: NHÁY CHUỘT & NHÁY ĐÚP CHUỘT (mouse_click - 16 quests)
    // ---------------------------------------------------------------------
    mouse_click: [
        // --- Nhóm 1A: Nháy đúp chuột (double_click - 8 quests) ---
        {
            id: "mc_dbl_01",
            subtype: "double_click",
            title: "Nháy đúp: Con mèo",
            instruction: "Nháy đúp chuột: 🐱 cat",
            targetId: "cat",
            items: [
                { id: "dog", icon: "🐶", label: "dog" },
                { id: "cat", icon: "🐱", label: "cat" },
                { id: "bird", icon: "🐦", label: "bird" },
                { id: "fish", icon: "🐟", label: "fish" }
            ]
        },
        {
            id: "mc_dbl_02",
            subtype: "double_click",
            title: "Nháy đúp: Chuột máy tính",
            instruction: "Nháy đúp chuột: 🖱️ mouse",
            targetId: "mouse",
            items: [
                { id: "screen", icon: "🖥️", label: "screen" },
                { id: "keyboard", icon: "⌨️", label: "keyboard" },
                { id: "mouse", icon: "🖱️", label: "mouse" },
                { id: "laptop", icon: "💻", label: "laptop" }
            ]
        },
        {
            id: "mc_dbl_03",
            subtype: "double_click",
            title: "Nháy đúp: Quyển sách",
            instruction: "Nháy đúp chuột: 📘 book",
            targetId: "book",
            items: [
                { id: "pen", icon: "🖊️", label: "pen" },
                { id: "ruler", icon: "📏", label: "ruler" },
                { id: "bag", icon: "🎒", label: "bag" },
                { id: "book", icon: "📘", label: "book" }
            ]
        },
        {
            id: "mc_dbl_04",
            subtype: "double_click",
            title: "Nháy đúp: Phép tính = 12",
            instruction: "Nháy đúp phép tính bằng 12",
            targetId: "eq12",
            items: [
                { id: "eq10", icon: "☁️", label: "8+3" },
                { id: "eq12", icon: "☁️", label: "9+3" },
                { id: "eq14", icon: "☁️", label: "7+6" },
                { id: "eq15", icon: "☁️", label: "8+8" }
            ]
        },
        {
            id: "mc_dbl_05",
            subtype: "double_click",
            title: "Nháy đúp: Quả táo",
            instruction: "Nháy đúp chuột: 🍎 apple",
            targetId: "apple",
            items: [
                { id: "banana", icon: "🍌", label: "banana" },
                { id: "orange", icon: "🍊", label: "orange" },
                { id: "apple", icon: "🍎", label: "apple" },
                { id: "lemon", icon: "🍋", label: "lemon" }
            ]
        },
        {
            id: "mc_dbl_06",
            subtype: "double_click",
            title: "Nháy đúp: Xe buýt",
            instruction: "Nháy đúp chuột: 🚌 bus",
            targetId: "bus",
            items: [
                { id: "car", icon: "🚗", label: "car" },
                { id: "bus", icon: "🚌", label: "bus" },
                { id: "bike", icon: "🚲", label: "bike" },
                { id: "train", icon: "🚆", label: "train" }
            ]
        },
        {
            id: "mc_dbl_07",
            subtype: "double_click",
            title: "Nháy đúp: Mặt trời",
            instruction: "Nháy đúp chuột: ☀️ sun",
            targetId: "sun",
            items: [
                { id: "moon", icon: "🌙", label: "moon" },
                { id: "star", icon: "⭐", label: "star" },
                { id: "cloud", icon: "☁️", label: "cloud" },
                { id: "sun", icon: "☀️", label: "sun" }
            ]
        },
        {
            id: "mc_dbl_08",
            subtype: "double_click",
            title: "Nháy đúp: Phép tính = 15",
            instruction: "Nháy đúp phép tính bằng 15",
            targetId: "eq15",
            items: [
                { id: "eq15", icon: "⭐", label: "8+7" },
                { id: "eq13", icon: "⭐", label: "9+4" },
                { id: "eq11", icon: "⭐", label: "6+5" },
                { id: "eq14", icon: "⭐", label: "7+7" }
            ]
        },

        // --- Nhóm 1B: Chọn nhiều thẻ (multi_click - 8 quests) ---
        {
            id: "mc_pick_01",
            subtype: "multi_click",
            title: "Chọn 3 Động vật",
            instruction: "Chọn 3 thẻ: Động vật",
            targetIds: ["monkey", "rabbit", "tiger"],
            items: [
                { id: "monkey", icon: "🐒", label: "monkey" },
                { id: "apple", icon: "🍎", label: "apple" },
                { id: "rabbit", icon: "🐇", label: "rabbit" },
                { id: "pencil", icon: "✏️", label: "pencil" },
                { id: "tiger", icon: "🐯", label: "tiger" },
                { id: "mouse", icon: "🖱️", label: "mouse" }
            ]
        },
        {
            id: "mc_pick_02",
            subtype: "multi_click",
            title: "Chọn 3 Thiết bị máy tính",
            instruction: "Chọn 3 thẻ: Máy tính",
            targetIds: ["screen", "keyboard", "mouse"],
            items: [
                { id: "banana", icon: "🍌", label: "banana" },
                { id: "screen", icon: "🖥️", label: "screen" },
                { id: "zebra", icon: "🦓", label: "zebra" },
                { id: "keyboard", icon: "⌨️", label: "keyboard" },
                { id: "book", icon: "📘", label: "book" },
                { id: "mouse", icon: "🖱️", label: "mouse" }
            ]
        },
        {
            id: "mc_pick_03",
            subtype: "multi_click",
            title: "Chọn 3 Phép tính = 10",
            instruction: "Chọn 3 bóng bằng 10",
            targetIds: ["t1", "t2", "t3"],
            items: [
                { id: "t1", icon: "🎈", label: "6+4" },
                { id: "f1", icon: "🎈", label: "7+4" },
                { id: "t2", icon: "🎈", label: "15-5" },
                { id: "f2", icon: "🎈", label: "9+2" },
                { id: "t3", icon: "🎈", label: "8+2" },
                { id: "f3", icon: "🎈", label: "12-3" }
            ]
        },
        {
            id: "mc_pick_04",
            subtype: "multi_click",
            title: "Chọn 3 Từ hàng phím cơ sở",
            instruction: "Chọn 3 từ hàng cơ sở",
            targetIds: ["dad", "sad", "ask"],
            items: [
                { id: "dad", icon: "👨", label: "DAD" },
                { id: "cat", icon: "🐱", label: "CAT" },
                { id: "sad", icon: "😢", label: "SAD" },
                { id: "sun", icon: "☀️", label: "SUN" },
                { id: "ask", icon: "🙋", label: "ASK" },
                { id: "box", icon: "📦", label: "BOX" }
            ]
        },
        {
            id: "mc_pick_05",
            subtype: "multi_click",
            title: "Chọn 3 Trái cây",
            instruction: "Chọn 3 thẻ: Trái cây",
            targetIds: ["apple", "banana", "orange"],
            items: [
                { id: "apple", icon: "🍎", label: "apple" },
                { id: "dog", icon: "🐶", label: "dog" },
                { id: "banana", icon: "🍌", label: "banana" },
                { id: "ruler", icon: "📏", label: "ruler" },
                { id: "orange", icon: "🍊", label: "orange" },
                { id: "bus", icon: "🚌", label: "bus" }
            ]
        },
        {
            id: "mc_pick_06",
            subtype: "multi_click",
            title: "Chọn 3 Đồ dùng học tập",
            instruction: "Chọn 3 thẻ: Đồ dùng học tập",
            targetIds: ["book", "pen", "bag"],
            items: [
                { id: "fish", icon: "🐟", label: "fish" },
                { id: "book", icon: "📘", label: "book" },
                { id: "lemon", icon: "🍋", label: "lemon" },
                { id: "pen", icon: "🖊️", label: "pen" },
                { id: "cat", icon: "🐱", label: "cat" },
                { id: "bag", icon: "🎒", label: "bag" }
            ]
        },
        {
            id: "mc_pick_07",
            subtype: "multi_click",
            title: "Chọn 3 Phép tính = 20",
            instruction: "Chọn 3 thẻ bằng 20",
            targetIds: ["m1", "m2", "m3"],
            items: [
                { id: "m1", icon: "🍀", label: "10+10" },
                { id: "w1", icon: "🍀", label: "10+5" },
                { id: "m2", icon: "🍀", label: "30-10" },
                { id: "w2", icon: "🍀", label: "25-10" },
                { id: "m3", icon: "🍀", label: "15+5" },
                { id: "w3", icon: "🍀", label: "12+6" }
            ]
        },
        {
            id: "mc_pick_08",
            subtype: "multi_click",
            title: "Chọn 3 Thẻ màu sắc",
            instruction: "Chọn 3 thẻ: Màu sắc",
            targetIds: ["red", "blue", "green"],
            items: [
                { id: "red", icon: "🔴", label: "red" },
                { id: "sun", icon: "☀️", label: "sun" },
                { id: "blue", icon: "🔵", label: "blue" },
                { id: "cup", icon: "☕", label: "cup" },
                { id: "green", icon: "🟢", label: "green" },
                { id: "hat", icon: "👒", label: "hat" }
            ]
        }
    ],

    // ---------------------------------------------------------------------
    // 2. LUYỆN CHUỘT: KÉO THẢ CHUỘT GHÉP CẶP (mouse_drag - 12 quests)
    // ---------------------------------------------------------------------
    mouse_drag: [
        {
            id: "md_01",
            title: "Ghép cặp: Tin học",
            instruction: "Kéo từ vào đúng hình",
            pairs: [
                { id: "mouse", icon: "🖱️", word: "mouse", vi: "Chuột máy tính" },
                { id: "screen", icon: "🖥️", word: "screen", vi: "Màn hình" },
                { id: "keyboard", icon: "⌨️", word: "keyboard", vi: "Bàn phím" },
                { id: "laptop", icon: "💻", word: "laptop", vi: "Máy tính xách tay" }
            ]
        },
        {
            id: "md_02",
            title: "Ghép cặp: Động vật",
            instruction: "Kéo từ vào đúng hình",
            pairs: [
                { id: "monkey", icon: "🐒", word: "monkey", vi: "Con khỉ" },
                { id: "rabbit", icon: "🐇", word: "rabbit", vi: "Con thỏ" },
                { id: "tiger", icon: "🐯", word: "tiger", vi: "Con hổ" },
                { id: "elephant", icon: "🐘", word: "elephant", vi: "Con voi" }
            ]
        },
        {
            id: "md_03",
            title: "Ghép cặp: Học tập",
            instruction: "Kéo từ vào đúng hình",
            pairs: [
                { id: "book", icon: "📘", word: "book", vi: "Quyển sách" },
                { id: "pencil", icon: "✏️", word: "pencil", vi: "Bút chì" },
                { id: "ruler", icon: "📏", word: "ruler", vi: "Thước kẻ" },
                { id: "bag", icon: "🎒", word: "bag", vi: "Cặp sách" }
            ]
        },
        {
            id: "md_04",
            title: "Ghép cặp: Trái cây",
            instruction: "Kéo từ vào đúng hình",
            pairs: [
                { id: "apple", icon: "🍎", word: "apple", vi: "Quả táo" },
                { id: "banana", icon: "🍌", word: "banana", vi: "Quả chuối" },
                { id: "orange", icon: "🍊", word: "orange", vi: "Quả cam" },
                { id: "lemon", icon: "🍋", word: "lemon", vi: "Quả chanh" }
            ]
        },
        {
            id: "md_05",
            title: "Ghép cặp: Phép cộng",
            instruction: "Kéo kết quả vào phép tính",
            pairs: [
                { id: "p1", icon: "9+4=", word: "13", vi: "Mười ba" },
                { id: "p2", icon: "8+7=", word: "15", vi: "Mười lăm" },
                { id: "p3", icon: "12-5=", word: "7", vi: "Bảy" },
                { id: "p4", icon: "30+20=", word: "50", vi: "Năm mươi" }
            ]
        },
        {
            id: "md_06",
            title: "Ghép cặp: Thú cưng",
            instruction: "Kéo từ vào đúng hình",
            pairs: [
                { id: "cat", icon: "🐱", word: "cat", vi: "Con mèo" },
                { id: "dog", icon: "🐶", word: "dog", vi: "Con chó" },
                { id: "bird", icon: "🐦", word: "bird", vi: "Con chim" },
                { id: "fish", icon: "🐟", word: "fish", vi: "Con cá" }
            ]
        },
        {
            id: "md_07",
            title: "Ghép cặp: Màu sắc",
            instruction: "Kéo từ vào đúng hình",
            pairs: [
                { id: "red", icon: "🔴", word: "red", vi: "Màu đỏ" },
                { id: "blue", icon: "🔵", word: "blue", vi: "Màu xanh dương" },
                { id: "green", icon: "🟢", word: "green", vi: "Màu xanh lá" },
                { id: "yellow", icon: "🟡", word: "yellow", vi: "Màu vàng" }
            ]
        },
        {
            id: "md_08",
            title: "Ghép cặp: Xe cộ",
            instruction: "Kéo từ vào đúng hình",
            pairs: [
                { id: "car", icon: "🚗", word: "car", vi: "Xe ô tô" },
                { id: "bus", icon: "🚌", word: "bus", vi: "Xe buýt" },
                { id: "bike", icon: "🚲", word: "bike", vi: "Xe đạp" },
                { id: "train", icon: "🚆", word: "train", vi: "Tàu hỏa" }
            ]
        },
        {
            id: "md_09",
            title: "Ghép cặp: Đồ ăn",
            instruction: "Kéo từ vào đúng hình",
            pairs: [
                { id: "milk", icon: "🥛", word: "milk", vi: "Ly sữa" },
                { id: "cake", icon: "🎂", word: "cake", vi: "Bánh kem" },
                { id: "egg", icon: "🥚", word: "egg", vi: "Quả trứng" },
                { id: "bread", icon: "🍞", word: "bread", vi: "Bánh mì" }
            ]
        },
        {
            id: "md_10",
            title: "Ghép cặp: Thiên nhiên",
            instruction: "Kéo từ vào đúng hình",
            pairs: [
                { id: "sun", icon: "☀️", word: "sun", vi: "Mặt trời" },
                { id: "moon", icon: "🌙", word: "moon", vi: "Mặt trăng" },
                { id: "star", icon: "⭐", word: "star", vi: "Ngôi sao" },
                { id: "tree", icon: "🌳", word: "tree", vi: "Cây xanh" }
            ]
        },
        {
            id: "md_11",
            title: "Ghép cặp: Số đếm",
            instruction: "Kéo từ tiếng Anh vào đúng số",
            pairs: [
                { id: "one", icon: "1️⃣", word: "one", vi: "Số một" },
                { id: "two", icon: "2️⃣", word: "two", vi: "Số hai" },
                { id: "five", icon: "5️⃣", word: "five", vi: "Số năm" },
                { id: "ten", icon: "🔟", word: "ten", vi: "Số mười" }
            ]
        },
        {
            id: "md_12",
            title: "Ghép cặp: Phép trừ",
            instruction: "Kéo kết quả vào phép tính",
            pairs: [
                { id: "s1", icon: "14-6=", word: "8", vi: "Tám" },
                { id: "s2", icon: "16-7=", word: "9", vi: "Chín" },
                { id: "s3", icon: "50-20=", word: "30", vi: "Ba mươi" },
                { id: "s4", icon: "90-40=", word: "50", vi: "Năm mươi" }
            ]
        }
    ],

    // ---------------------------------------------------------------------
    // 3. LUYỆN GÕ PHÍM: GÕ 1 TỪ TIẾNG ANH (keyboard_word - 36 quests)
    // Tổng hợp từ ngắn hàng phím cơ sở/trên/dưới (tiet-02..07) & Bài 7 (tiet-11..12)
    // ---------------------------------------------------------------------
    keyboard_word: [
        { id: "kw_01", word: "cat", vi: "Con mèo", icon: "🐱", source: "Hàng phím cơ sở & dưới" },
        { id: "kw_02", word: "dog", vi: "Con chó", icon: "🐶", source: "Hàng phím cơ sở & trên" },
        { id: "kw_03", word: "sun", vi: "Mặt trời", icon: "☀️", source: "Hàng phím cơ sở, trên, dưới" },
        { id: "kw_04", word: "red", vi: "Màu đỏ", icon: "🔴", source: "Hàng phím trên & cơ sở" },
        { id: "kw_05", word: "box", vi: "Cái hộp", icon: "📦", source: "Hàng phím dưới & trên" },
        { id: "kw_06", word: "bus", vi: "Xe buýt", icon: "🚌", source: "Hàng phím dưới & trên" },
        { id: "kw_07", word: "hat", vi: "Cái mũ", icon: "👒", source: "Hàng phím cơ sở & trên" },
        { id: "kw_08", word: "cup", vi: "Cái cốc", icon: "☕", source: "Hàng phím dưới & trên" },
        { id: "kw_09", word: "dad", vi: "Bố / Ba", icon: "👨", source: "Hàng phím cơ sở" },
        { id: "kw_10", word: "ask", vi: "Hỏi bài", icon: "🙋", source: "Hàng phím cơ sở" },
        { id: "kw_11", word: "book", vi: "Quyển sách", icon: "📘", source: "Bài 7: Đồ dùng học tập" },
        { id: "kw_12", word: "pen", vi: "Cây bút", icon: "🖊️", source: "Bài 7: Đồ dùng học tập" },
        { id: "kw_13", word: "fish", vi: "Con cá", icon: "🐟", source: "Từ vựng Lớp 2" },
        { id: "kw_14", word: "bird", vi: "Con chim", icon: "🐦", source: "Từ vựng Lớp 2" },
        { id: "kw_15", word: "mouse", vi: "Chuột máy tính", icon: "🖱️", source: "Bài 7: Thiết bị Tin học" },
        { id: "kw_16", word: "screen", vi: "Màn hình", icon: "🖥️", source: "Bài 7: Thiết bị Tin học" },
        { id: "kw_17", word: "laptop", vi: "Máy tính xách tay", icon: "💻", source: "Bài 7: Thiết bị Tin học" },
        { id: "kw_18", word: "apple", vi: "Quả táo", icon: "🍎", source: "Bài 7: Trái cây" },
        { id: "kw_19", word: "tiger", vi: "Con hổ", icon: "🐯", source: "Bài 7: Động vật" },
        { id: "kw_20", word: "rabbit", vi: "Con thỏ", icon: "🐇", source: "Bài 7: Động vật" },
        { id: "kw_21", word: "monkey", vi: "Con khỉ", icon: "🐒", source: "Bài 7: Động vật" },
        { id: "kw_22", word: "zebra", vi: "Ngựa vằn", icon: "🦓", source: "Bài 7: Động vật" },
        { id: "kw_23", word: "pencil", vi: "Bút chì", icon: "✏️", source: "Bài 7: Đồ dùng học tập" },
        { id: "kw_24", word: "ruler", vi: "Thước kẻ", icon: "📏", source: "Bài 7: Đồ dùng học tập" },
        { id: "kw_25", word: "green", vi: "Màu xanh lá", icon: "🟢", source: "Bài 7: Màu sắc" },
        { id: "kw_26", word: "lemon", vi: "Quả chanh", icon: "🍋", source: "Bài 7: Trái cây" },
        { id: "kw_27", word: "sad", vi: "Buồn bã", icon: "😢", source: "Hàng phím cơ sở" },
        { id: "kw_28", word: "bag", vi: "Cặp sách", icon: "🎒", source: "Hàng phím cơ sở & dưới" },
        { id: "kw_29", word: "car", vi: "Xe ô tô", icon: "🚗", source: "Từ vựng Lớp 2" },
        { id: "kw_30", word: "bike", vi: "Xe đạp", icon: "🚲", source: "Từ vựng Lớp 2" },
        { id: "kw_31", word: "blue", vi: "Màu xanh dương", icon: "🔵", source: "Bài 7: Màu sắc" },
        { id: "kw_32", word: "milk", vi: "Ly sữa", icon: "🥛", source: "Từ vựng Lớp 2" },
        { id: "kw_33", word: "cake", vi: "Bánh kem", icon: "🎂", source: "Từ vựng Lớp 2" },
        { id: "kw_34", word: "star", vi: "Ngôi sao", icon: "⭐", source: "Từ vựng Lớp 2" },
        { id: "kw_35", word: "tree", vi: "Cây xanh", icon: "🌳", source: "Từ vựng Lớp 2" },
        { id: "kw_36", word: "banana", vi: "Quả chuối", icon: "🍌", source: "Bài 7: Trái cây" }
    ],

    // ---------------------------------------------------------------------
    // 4. LUYỆN GÕ PHÍM: GÕ 1 PHÉP TÍNH TOÁN HỌC (keyboard_math - 24 quests)
    // Tổng hợp từ Bài 5 (Shift) & Bài 6 (Toán Lớp 2 - Tiết 09, 10)
    // ---------------------------------------------------------------------
    keyboard_math: [
        { id: "km_01", equation: "9+2=11", hint: "9 cộng 2 bằng 11", icon: "🧮" },
        { id: "km_02", equation: "9+4=13", hint: "9 cộng 4 bằng 13", icon: "🧮" },
        { id: "km_03", equation: "9+6=15", hint: "9 cộng 6 bằng 15", icon: "🧮" },
        { id: "km_04", equation: "8+5=13", hint: "8 cộng 5 bằng 13", icon: "🧮" },
        { id: "km_05", equation: "8+7=15", hint: "8 cộng 7 bằng 15", icon: "🧮" },
        { id: "km_06", equation: "7+6=13", hint: "7 cộng 6 bằng 13", icon: "🧮" },
        { id: "km_07", equation: "6+6=12", hint: "6 cộng 6 bằng 12", icon: "🧮" },
        { id: "km_08", equation: "11-3=8", hint: "11 trừ 3 bằng 8", icon: "📐" },
        { id: "km_09", equation: "12-5=7", hint: "12 trừ 5 bằng 7", icon: "📐" },
        { id: "km_10", equation: "14-6=8", hint: "14 trừ 6 bằng 8", icon: "📐" },
        { id: "km_11", equation: "15-7=8", hint: "15 trừ 7 bằng 8", icon: "📐" },
        { id: "km_12", equation: "16-8=8", hint: "16 trừ 8 bằng 8", icon: "📐" },
        { id: "km_13", equation: "20+30=50", hint: "20 cộng 30 bằng 50", icon: "🔢" },
        { id: "km_14", equation: "40+50=90", hint: "40 cộng 50 bằng 90", icon: "🔢" },
        { id: "km_15", equation: "70-20=50", hint: "70 trừ 20 bằng 50", icon: "🔢" },
        { id: "km_16", equation: "80-30=50", hint: "80 trừ 30 bằng 50", icon: "🔢" },
        { id: "km_17", equation: "9+5=14", hint: "9 cộng 5 bằng 14", icon: "🧮" },
        { id: "km_18", equation: "8+8=16", hint: "8 cộng 8 bằng 16", icon: "🧮" },
        { id: "km_19", equation: "7+8=15", hint: "7 cộng 8 bằng 15", icon: "🧮" },
        { id: "km_20", equation: "13-4=9", hint: "13 trừ 4 bằng 9", icon: "📐" },
        { id: "km_21", equation: "15-6=9", hint: "15 trừ 6 bằng 9", icon: "📐" },
        { id: "km_22", equation: "17-9=8", hint: "17 trừ 9 bằng 8", icon: "📐" },
        { id: "km_23", equation: "30+40=70", hint: "30 cộng 40 bằng 70", icon: "🔢" },
        { id: "km_24", equation: "90-60=30", hint: "90 trừ 60 bằng 30", icon: "🔢" }
    ]
};