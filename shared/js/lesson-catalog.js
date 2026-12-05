/**
 * =========================================================================
 * LESSON-CATALOG.JS - DANH MỤC BÀI GIẢNG TRUNG TÂM TOÀN HỆ THỐNG (V3)
 * =========================================================================
 * Mục đích:
 *  - Nguồn dữ liệu tập trung cho Cổng Giáo Viên (/gv/) và Cổng Học Sinh (/vao/).
 *  - Loại bỏ hoàn toàn nguy cơ mở nhầm vào các thư mục tiết học 0KB chưa phát hành.
 *  - Định tuyến thông minh theo Role (Giáo viên -> index.html | Học sinh -> hoc-sinh.html).
 *  - Tương thích lùi 100% cho các tiết chưa tách file hoc-sinh.html riêng.
 *  - 100% Offline-first & Đường dẫn tương đối chuẩn GitHub Pages.
 * =========================================================================
 */
(function (window) {
    'use strict';

    if (typeof window === 'undefined') return;

    const LESSONS = [
        // ================= KHỐI 1 (5 TIẾT ĐÃ PHÁT HÀNH) =================
        { key: 'K1_T01', code: '101', grade: 1, tiet: '01', path: 'khoi-1/tiet-01', title: 'Tiết 01: Làm quen với chuột máy tính', type: 'mouse', hasStudentPage: false },
        { key: 'K1_T05', code: '105', grade: 1, tiet: '05', path: 'khoi-1/tiet-05', title: 'Tiết 05: Trạm Gacha nháy đúp chuột (Bài 5)', type: 'mouse', hasStudentPage: false },
        { key: 'K1_T08', code: '108', grade: 1, tiet: '08', path: 'khoi-1/tiet-08', title: 'Tiết 08: Vui học bảng chữ cái cùng máy tính (Bài 7 - Tiết 2)', type: 'game', hasStudentPage: false },
        { key: 'K1_T09', code: '109', grade: 1, tiet: '09', path: 'khoi-1/tiet-09', title: 'Tiết 09: Đoàn tàu vui nhộn – Tiếp sức đếm quả', type: 'game', hasStudentPage: false },
        { key: 'K1_T10', code: '110', grade: 1, tiet: '10', path: 'khoi-1/tiet-10', title: 'Tiết 10: Đoàn tàu bất tận – Về ga kho báu', type: 'game', hasStudentPage: false },

        // ================= KHỐI 2 (12 TIẾT ĐÃ PHÁT HÀNH) =================
        { key: 'K2_T02', code: '202', grade: 2, tiet: '02', path: 'khoi-2/tiet-02', title: 'Tiết 02: Hàng phím cơ sở – Thi đấu Lớp 2', type: 'typing', hasStudentPage: false },
        { key: 'K2_T03', code: '203', grade: 2, tiet: '03', path: 'khoi-2/tiet-03', title: 'Tiết 03: Thực hành hàng phím cơ sở', type: 'typing', hasStudentPage: false },
        { key: 'K2_T04', code: '204', grade: 2, tiet: '04', path: 'khoi-2/tiet-04', title: 'Tiết 04: Bài 3 – Hàng phím trên', type: 'typing', hasStudentPage: false },
        { key: 'K2_T05', code: '205', grade: 2, tiet: '05', path: 'khoi-2/tiet-05', title: 'Tiết 05: Ếch xanh bắt phím (Bài 3)', type: 'typing', hasStudentPage: false },
        { key: 'K2_T06', code: '206', grade: 2, tiet: '06', path: 'khoi-2/tiet-06', title: 'Tiết 06: Bài 4 – Hàng phím dưới (Tiết 1)', type: 'typing', hasStudentPage: false },
        { key: 'K2_T07', code: '207', grade: 2, tiet: '07', path: 'khoi-2/tiet-07', title: 'Tiết 07: Bài 4 – Hàng phím dưới (Tiết 2)', type: 'typing', hasStudentPage: false },
        { key: 'K2_T08', code: '208', grade: 2, tiet: '08', path: 'khoi-2/tiet-08', title: 'Tiết 08: Bài 5 – Kết hợp các hàng phím với phím Shift', type: 'typing', hasStudentPage: false },
        { key: 'K2_T09', code: '209', grade: 2, tiet: '09', path: 'khoi-2/tiet-09', title: 'Tiết 09: Bài 6 – Vui học Toán cùng máy tính (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K2_T10', code: '210', grade: 2, tiet: '10', path: 'khoi-2/tiet-10', title: 'Tiết 10: Bài 6 – Vui học Toán cùng máy tính (Tiết 2)', type: 'quiz', hasStudentPage: false },
        { key: 'K2_T11', code: '211', grade: 2, tiet: '11', path: 'khoi-2/tiet-11', title: 'Tiết 11: Bài 7 – Vui học Tiếng Anh cùng máy tính (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K2_T12', code: '212', grade: 2, tiet: '12', path: 'khoi-2/tiet-12', title: 'Tiết 12: Bài 7 – Vui học Tiếng Anh cùng máy tính (Tiết 2)', type: 'quiz', hasStudentPage: true },
        { key: 'K2_T13', code: '213', grade: 2, tiet: '13', path: 'khoi-2/tiet-13', title: 'Tiết 13: Ôn tập luyện chuột & gõ bàn phím', type: 'typing', hasStudentPage: false },

        // ================= KHỐI 3 (13 TIẾT ĐÃ PHÁT HÀNH) =================
        { key: 'K3_T02', code: '302', grade: 3, tiet: '02', path: 'khoi-3/tiet-02', title: 'Tiết 02: Bài 1 – Thông tin và quyết định (Tiết 2)', type: 'story', hasStudentPage: false },
        { key: 'K3_T03', code: '303', grade: 3, tiet: '03', path: 'khoi-3/tiet-03', title: 'Tiết 03: Bài 2 – Quá trình xử lí thông tin (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K3_T04', code: '304', grade: 3, tiet: '04', path: 'khoi-3/tiet-04', title: 'Tiết 04: Bài 2 – Xử lí thông tin (Tiết 2)', type: 'quiz', hasStudentPage: false },
        { key: 'K3_T05', code: '305', grade: 3, tiet: '05', path: 'khoi-3/tiet-05', title: 'Tiết 05: Bài 3 – Máy tính và em (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K3_T06', code: '306', grade: 3, tiet: '06', path: 'khoi-3/tiet-06', title: 'Tiết 06: Bài 3 – Xưởng ráp PC (Tiết 2)', type: 'game', hasStudentPage: false },
        { key: 'K3_T07', code: '307', grade: 3, tiet: '07', path: 'khoi-3/tiet-07', title: 'Tiết 07: Bài 4 – Làm việc với máy tính (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K3_T08', code: '308', grade: 3, tiet: '08', path: 'khoi-3/tiet-08', title: 'Tiết 08: Bài 4 – Osu! Luyện chuột phản xạ (Tiết 2)', type: 'mouse', hasStudentPage: false },
        { key: 'K3_T09', code: '309', grade: 3, tiet: '09', path: 'khoi-3/tiet-09', title: 'Tiết 09: Bài 4 – Làm việc với máy tính (Tiết 3)', type: 'quiz', hasStudentPage: false },
        { key: 'K3_T10', code: '310', grade: 3, tiet: '10', path: 'khoi-3/tiet-10', title: 'Tiết 10: Bài 5 – Sử dụng bàn phím: 4 Khu vực & Gờ F-J (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K3_T11', code: '311', grade: 3, tiet: '11', path: 'khoi-3/tiet-11', title: 'Tiết 11: Bài 5 – Đường đua tiếp sức 10 ngón (Tiết 2)', type: 'typing', hasStudentPage: false },
        { key: 'K3_T12', code: '312', grade: 3, tiet: '12', path: 'khoi-3/tiet-12', title: 'Tiết 12: Bài 5 – Sử dụng bàn phím: Tam hạng tranh hùng (Tiết 3)', type: 'typing', hasStudentPage: false },
        { key: 'K3_T13', code: '313', grade: 3, tiet: '13', path: 'khoi-3/tiet-13', title: 'Tiết 13: Bài 6 – Khám phá thông tin trên Internet (Tiết 1)', type: 'story', hasStudentPage: false },
        { key: 'K3_T14', code: '314', grade: 3, tiet: '14', path: 'khoi-3/tiet-14', title: 'Tiết 14: Bài 6 – Khám phá thông tin trên Internet (Tiết 2)', type: 'story', hasStudentPage: false, tvOnly: true },

        // ================= KHỐI 4 (13 TIẾT ĐÃ PHÁT HÀNH) =================
        { key: 'K4_T03', code: '403', grade: 4, tiet: '03', path: 'khoi-4/tiet-03', title: 'Tiết 03: Bài 2 – Gõ bàn phím đúng cách (Tiết 1)', type: 'typing', hasStudentPage: false },
        { key: 'K4_T04', code: '404', grade: 4, tiet: '04', path: 'khoi-4/tiet-04', title: 'Tiết 04: Bài 2 – Đại chiến gõ tiếp sức (Tiết 2)', type: 'typing', hasStudentPage: false },
        { key: 'K4_T05', code: '405', grade: 4, tiet: '05', path: 'khoi-4/tiet-05', title: 'Tiết 05: Bài 3 – Thông tin trên trang Web (Caro Trí Tuệ)', type: 'quiz', hasStudentPage: false },
        { key: 'K4_T06', code: '406', grade: 4, tiet: '06', path: 'khoi-4/tiet-06', title: 'Tiết 06: Bài 3 – Mạng nhện an toàn (Tiết 2)', type: 'quiz', hasStudentPage: false },
        { key: 'K4_T07', code: '407', grade: 4, tiet: '07', path: 'khoi-4/tiet-07', title: 'Tiết 07: Bài 4 – Tìm kiếm thông tin trên Internet (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K4_T08', code: '408', grade: 4, tiet: '08', path: 'khoi-4/tiet-08', title: 'Tiết 08: Bài 4 – Tìm kiếm thông tin trên Internet (Tiết 2)', type: 'quiz', hasStudentPage: false },
        { key: 'K4_T09', code: '409', grade: 4, tiet: '09', path: 'khoi-4/tiet-09', title: 'Tiết 09: Bài 5 – Thao tác với tệp và thư mục (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K4_T10', code: '410', grade: 4, tiet: '10', path: 'khoi-4/tiet-10', title: 'Tiết 10: Bài 5 – Thao tác với tệp và thư mục (Tiết 2)', type: 'quiz', hasStudentPage: false },
        { key: 'K4_T11', code: '411', grade: 4, tiet: '11', path: 'khoi-4/tiet-11', title: 'Tiết 11: Bài 6 – Sử dụng phần mềm khi được phép', type: 'story', hasStudentPage: false },
        { key: 'K4_T12', code: '412', grade: 4, tiet: '12', path: 'khoi-4/tiet-12', title: 'Tiết 12: Bài 7 – Tạo bài trình chiếu (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K4_T13', code: '413', grade: 4, tiet: '13', path: 'khoi-4/tiet-13', title: 'Tiết 13: Bài 7 – Tạo bài trình chiếu PowerPoint & AI (Tiết 2)', type: 'pptx', hasStudentPage: true },
        { key: 'K4_T14', code: '414', grade: 4, tiet: '14', path: 'khoi-4/tiet-14', title: 'Tiết 14: Bài 8 – Định dạng văn bản trên trang chiếu (Tiết 1)', type: 'pptx', hasStudentPage: true },
        { key: 'K4_T15', code: '415', grade: 4, tiet: '15', path: 'khoi-4/tiet-15', title: 'Tiết 15: Bài 8 – Định dạng văn bản trên trang chiếu (Tiết 2)', type: 'quiz', hasStudentPage: false },

        // ================= KHỐI 5 (12 TIẾT ĐÃ PHÁT HÀNH) =================
        { key: 'K5_T03', code: '503', grade: 5, tiet: '03', path: 'khoi-5/tiet-03', title: 'Tiết 03: Bài 2 – Tìm kiếm thông tin trên website (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K5_T04', code: '504', grade: 5, tiet: '04', path: 'khoi-5/tiet-04', title: 'Tiết 04: Bài 2 – Tìm kiếm thông tin trên website (Tiết 2)', type: 'quiz', hasStudentPage: false },
        { key: 'K5_T05', code: '505', grade: 5, tiet: '05', path: 'khoi-5/tiet-05', title: 'Tiết 05: Bài 3 – Tìm kiếm thông tin trong giải quyết vấn đề (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K5_T06', code: '506', grade: 5, tiet: '06', path: 'khoi-5/tiet-06', title: 'Tiết 06: Bài 3 – Điệp vụ tìm kiếm & nhận diện trang web (Tiết 2)', type: 'quiz', hasStudentPage: false },
        { key: 'K5_T07', code: '507', grade: 5, tiet: '07', path: 'khoi-5/tiet-07', title: 'Tiết 07: Bài 4 – Cây thư mục (Tiết 1)', type: 'quiz', hasStudentPage: false },
        { key: 'K5_T08', code: '508', grade: 5, tiet: '08', path: 'khoi-5/tiet-08', title: 'Tiết 08: Bài 4 – Cây thư mục (Tiết 2)', type: 'quiz', hasStudentPage: false },
        { key: 'K5_T09', code: '509', grade: 5, tiet: '09', path: 'khoi-5/tiet-09', title: 'Tiết 09: Bài 5 – Bản quyền nội dung thông tin (Tiết 1)', type: 'story', hasStudentPage: false },
        { key: 'K5_T10', code: '510', grade: 5, tiet: '10', path: 'khoi-5/tiet-10', title: 'Tiết 10: Bài 5 – Bản quyền nội dung thông tin (Tiết 2: Tòa Án)', type: 'story', hasStudentPage: false },
        { key: 'K5_T11', code: '511', grade: 5, tiet: '11', path: 'khoi-5/tiet-11', title: 'Tiết 11: Bài 6 – Định dạng kí tự & bố trí hình ảnh (Tiết 1)', type: 'docx', hasStudentPage: false },
        { key: 'K5_T12', code: '512', grade: 5, tiet: '12', path: 'khoi-5/tiet-12', title: 'Tiết 12: Bài 6 – Định dạng kí tự & bố trí hình ảnh (Tiết 2)', type: 'docx', hasStudentPage: false },
        { key: 'K5_T13', code: '513', grade: 5, tiet: '13', path: 'khoi-5/tiet-13', title: 'Tiết 13: Bài 7 – Thực hành soạn thảo văn bản Word (Tiết 1)', type: 'docx', hasStudentPage: true },
        { key: 'K5_T14', code: '514', grade: 5, tiet: '14', path: 'khoi-5/tiet-14', title: 'Tiết 14: Bài 7 – Thực hành soạn thảo văn bản Word (Tiết 2)', type: 'docx', hasStudentPage: true }
    ];

    const TYPE_LABELS = {
        mouse: { icon: '🖱️', label: 'Luyện Chuột' },
        typing: { icon: '⌨️', label: 'Bàn Phím' },
        game: { icon: '🎮', label: 'Trò Chơi' },
        quiz: { icon: '🎯', label: 'Tương Tác / Quiz' },
        story: { icon: '📖', label: 'Tình Huống' },
        pptx: { icon: '📊', label: 'PowerPoint (.pptx)' },
        docx: { icon: '📝', label: 'Word (.docx)' }
    };

    function cleanPath(p) {
        return String(p || '')
            .replace(/\\/g, '/')
            .replace(/^\/+|\/+$/g, '')
            .replace(/\/(index|hoc-sinh)\.html$/i, '');
    }

    function findByKey(lessonKey) {
        const k = String(lessonKey || '').trim().toUpperCase();
        return LESSONS.find(x => x.key === k) || null;
    }

    function findByPath(lessonPath) {
        const cp = cleanPath(lessonPath).toLowerCase();
        return LESSONS.find(x => x.path.toLowerCase() === cp) || null;
    }

    function parseCodeInput(rawCode) {
        const raw = String(rawCode || '').trim();
        if (!raw) return null;
        let grade = '';
        let tiet = '';
        const m3 = raw.match(/^([1-5])(\d{1,2})$/);
        const mFlex = raw.match(/^[kK]?([1-5])[-_tT\s]+(\d{1,2})$/);
        if (m3) {
            grade = Number(m3[1]);
            tiet = String(Number(m3[2])).padStart(2, '0');
        } else if (mFlex) {
            grade = Number(mFlex[1]);
            tiet = String(Number(mFlex[2])).padStart(2, '0');
        } else {
            return null;
        }
        const key = `K${grade}_T${tiet}`;
        return {
            validSyntax: true,
            grade,
            tiet,
            key,
            path: `khoi-${grade}/tiet-${tiet}`,
            lesson: findByKey(key)
        };
    }

    function findByCode(rawCode) {
        const parsed = parseCodeInput(rawCode);
        return parsed ? parsed.lesson : null;
    }

    function listByGrade(grade) {
        if (!grade || grade === 'all') return LESSONS.slice();
        const g = Number(grade);
        return LESSONS.filter(x => x.grade === g);
    }

    function buildTeacherUrl(lessonOrPath, opts = {}) {
        const item = typeof lessonOrPath === 'string'
            ? (findByPath(lessonOrPath) || findByKey(lessonOrPath) || { path: cleanPath(lessonOrPath) })
            : lessonOrPath;
        if (!item || !item.path) return '';
        const basePrefix = opts.basePrefix !== undefined ? opts.basePrefix : '../';
        const isFileProto = typeof window.location !== 'undefined' && window.location.protocol === 'file:';
        const entry = isFileProto ? '/index.html' : '/';
        const q = new URLSearchParams();
        if (item.tvOnly) {
            q.set('mode', 'tv');
        } else if (opts.mode === 'lab') {
            q.set('mode', 'lab');
        } else if (opts.mode === 'tv') {
            q.set('mode', 'tv');
        }
        if (opts.classId) q.set('class', opts.classId);
        const qs = q.toString();
        return `${basePrefix}${cleanPath(item.path)}${entry}${qs ? '?' + qs : ''}`;
    }

    function buildStudentUrl(lessonOrPath, opts = {}) {
        const rawPath = typeof lessonOrPath === 'string' ? cleanPath(lessonOrPath) : cleanPath(lessonOrPath && lessonOrPath.path);
        const item = (typeof lessonOrPath === 'object' && lessonOrPath)
            ? (findByKey(lessonOrPath.key) || findByPath(rawPath) || lessonOrPath)
            : (findByPath(rawPath) || findByKey(lessonOrPath));
        const targetPath = (item && item.path) ? cleanPath(item.path) : rawPath;
        if (!targetPath) return '';

        const basePrefix = opts.basePrefix !== undefined ? opts.basePrefix : '../';
        const useDedicatedStudentPage = Boolean(
            (item && item.hasStudentPage) ||
            opts.forceStudentPage ||
            (typeof lessonOrPath === 'string' && /hoc-sinh\.html/i.test(lessonOrPath))
        );

        const q = new URLSearchParams();
        if (useDedicatedStudentPage) {
            if (opts.classId) q.set('class', opts.classId);
            const qs = q.toString();
            return `${basePrefix}${targetPath}/hoc-sinh.html${qs ? '?' + qs : ''}`;
        }

        // Tương thích lùi cho các bài chưa tách hoc-sinh.html riêng
        const isFileProto = typeof window.location !== 'undefined' && window.location.protocol === 'file:';
        const entry = isFileProto ? '/index.html' : '/';
        q.set('role', 'team');
        if (opts.classId) q.set('class', opts.classId);
        return `${basePrefix}${targetPath}${entry}?${q.toString()}`;
    }

    window.LESSON_CATALOG = LESSONS;
    window.LessonCatalog = {
        all: () => LESSONS.slice(),
        listByGrade,
        findByKey,
        findByPath,
        findByCode,
        isTvOnly: (lessonOrKey) => {
            const item = typeof lessonOrKey === 'string'
                ? (findByKey(lessonOrKey) || findByPath(lessonOrKey))
                : lessonOrKey;
            return Boolean(item && item.tvOnly);
        },
        parseCodeInput,
        getTypeMeta: (type) => TYPE_LABELS[type] || TYPE_LABELS.quiz,
        buildTeacherUrl,
        buildStudentUrl
    };
})(window);
