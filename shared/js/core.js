/**
 * =========================================================================
 * BỘ HỖ TRỢ BÀI GIẢNG DÙNG CHUNG TOÀN HỆ THỐNG (CORE SHARED)
 * =========================================================================
 * - Bộ xuất báo cáo CSV UTF-8 có BOM (\uFEFF) & Đồng bộ Google Drive qua GAS.
 * - Quy cách đặt tên file chuẩn ISO sắp xếp tự nhiên theo thời gian:
 *   KetQua_TinHoc{Khoi}_Lop_{Lop}_Tiet_{Tiet}_Ngay_{YYYY}-{MM}-{DD}_{HH}h{MM}p{SS}s.csv
 * - Tiện ích cập nhật ngày tháng Tiếng Việt tự động cho Slide 1 (updateVietnameseDate).
 * =========================================================================
 */

(function initLessonCore() {
    if (typeof window === 'undefined') return;

    const _coreScriptEl = (typeof document !== 'undefined') ? document.currentScript : null;
    const _studentsAllUrl = (_coreScriptEl && _coreScriptEl.src)
        ? new URL('../../assets/data/students_all_2026_2027.js', _coreScriptEl.src).href
        : '../../assets/data/students_all_2026_2027.js';

    // HẰNG SỐ ĐIỂM SÀN MẶC ĐỊNH TOÀN HỆ THỐNG (QUY CHUẨN 12)
    window.STARTING_SCORE = 1000;

    // 0. HỆ THỐNG THÔNG BÁO TOAST DÙNG CHUNG TOÀN HỆ THỐNG
    let _coreToastTimer = null;
    if (typeof window.toast !== 'function') {
        window.toast = function (message, duration = 2600, background = '#0284c7') {
            let el = document.getElementById('toast');
            if (!el) {
                el = document.createElement('div');
                el.id = 'toast';
                el.className = 'toast';
                document.body.appendChild(el);
            }
            el.innerHTML = message;
            const bg = (background && String(background).startsWith('var(')) ? background : (background || '#0284c7');
            el.style.background = bg;
            el.style.display = 'inline-flex';
            if (!el.dataset.coreStyled && !getComputedStyle(el).position.includes('fixed')) {
                el.style.cssText += ';position:fixed;top:24px;left:50%;transform:translateX(-50%);color:#fff;padding:12px 24px;border-radius:9999px;box-shadow:0 10px 25px rgba(0,0,0,0.28);font-family:"Be Vietnam Pro",system-ui,sans-serif;font-size:15px;font-weight:700;z-index:9999999;pointer-events:none;align-items:center;gap:8px;text-align:center;border:2px solid rgba(255,255,255,0.3);max-width:90vw;';
                el.dataset.coreStyled = '1';
            }
            el.classList.add('show');
            window.clearTimeout(_coreToastTimer);
            _coreToastTimer = window.setTimeout(() => {
                el.classList.remove('show');
                el.style.display = 'none';
            }, duration);
        };
    }

    if (typeof window.showToast !== 'function') {
        window.showToast = function (message, type = 'info', duration = 3000) {
            const bg = (type === 'ok' || type === 'success') ? '#16a34a' :
                       (type === 'warn' || type === 'warning' || type === 'gold') ? '#d97706' :
                       (type === 'bad' || type === 'error' || type === 'coral') ? '#dc2626' : '#0284c7';
            return window.toast(message, duration, bg);
        };
    }

    // 1. TIỆN ÍCH NGÀY THÁNG TIẾNG VIỆT TỰ ĐỘNG
    window.updateVietnameseDate = function (targetId = 'current-date-line') {
        const now = new Date();
        const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
        const dayName = days[now.getDay()];
        const date = String(now.getDate()).padStart(2, '0');
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const year = now.getFullYear();

        const dateStr = `${dayName}, ngày ${date} tháng ${month} năm ${year}`;
        
        // Cập nhật cho tất cả các phần tử ngày tháng tìm thấy
        const selectors = [
            `#${targetId}`,
            '#currentDateDisplay',
            '#current-date-line',
            '#intro-date',
            '#notebookDateDisplay',
            '#date-display',
            '.date-display',
            '.nb-date',
            '.date-header',
            '.intro-date',
            '.current-date-line',
            '.lesson-date',
            '.notebookDateDisplay',
            '.date-badge',
            '.date-line span'
        ];
        
        const elements = document.querySelectorAll(selectors.join(', '));
        elements.forEach(el => {
            el.textContent = dateStr;
        });

        return dateStr;
    };

    // 2. THUẬT TOÁN XẾP HẠNG ĐỒNG HẠNG CHUẨN SƯ PHẠM (QUY CHUẨN 13)
    window.calculateRankings = function (teamList) {
        if (!teamList || !teamList.length) return [];

        const sorted = [...teamList].sort((a, b) => (Number(b.score) || 0) - (Number(a.score) || 0));

        const rankTemplates = [
            { rank: 1, medal: '🥇', csvMedal: 'Huy chương Vàng', title: 'QUÁN QUÂN', sharedTitle: 'ĐỒNG QUÁN QUÂN', themeClass: 'rank-1', border: '#facc15' },
            { rank: 2, medal: '🥈', csvMedal: 'Huy chương Bạc', title: 'Á QUÂN', sharedTitle: 'ĐỒNG Á QUÂN', themeClass: 'rank-2', border: '#94a3b8' },
            { rank: 3, medal: '🥉', csvMedal: 'Huy chương Đồng', title: 'HẠNG BA', sharedTitle: 'ĐỒNG HẠNG BA', themeClass: 'rank-3', border: '#d97706' },
            { rank: 4, medal: '🌟', csvMedal: 'Huy hiệu Khuyến khích', title: 'KHUYẾN KHÍCH', sharedTitle: 'KHUYẾN KHÍCH', themeClass: 'rank-4', border: '#3b82f6' },
            { rank: 5, medal: '🎖️', csvMedal: 'Huy hiệu Nỗ lực', title: 'NỖ LỰC', sharedTitle: 'NỖ LỰC', themeClass: 'rank-5', border: '#10b981' },
            { rank: 6, medal: '🎗️', csvMedal: 'Huy hiệu Gắn kết', title: 'GẮN KẾT', sharedTitle: 'GẮN KẾT', themeClass: 'rank-6', border: '#64748b' }
        ];

        let currentRankIdx = 0;
        return sorted.map((team, idx, arr) => {
            const score = Number(team.score) || 0;

            if (idx > 0 && score === (Number(arr[idx - 1].score) || 0)) {
                // Cùng thứ hạng với đội trước
            } else {
                currentRankIdx = idx;
            }

            const isShared = arr.filter(item => (Number(item.score) || 0) === score).length > 1;
            const tpl = rankTemplates[currentRankIdx] || rankTemplates[rankTemplates.length - 1];
            const title = isShared && currentRankIdx < 3 ? tpl.sharedTitle : tpl.title;

            return {
                ...team,
                score,
                rank: currentRankIdx + 1,
                isShared,
                medal: tpl.medal,
                csvMedal: tpl.csvMedal || (tpl.rank === 1 ? 'Huy chương Vàng' : tpl.rank === 2 ? 'Huy chương Bạc' : tpl.rank === 3 ? 'Huy chương Đồng' : 'Huy hiệu Khuyến khích'),
                title: title,
                themeClass: tpl.themeClass,
                border: tpl.border,
                badgeText: isShared ? `Đồng Hạng ${tpl.rank}` : `Hạng ${tpl.rank}`
            };
        });
    };

    // 3. POP-UP TOÀN MÀN HÌNH CHÉP BÀI (OVERLAY MODAL CHUẨN AGENTS.MD, KHÔNG DÙNG NATIVE F11)
    window.toggleNotebookFullscreen = function (triggerOrTarget) {
        let box = null;

        if (triggerOrTarget) {
            if (typeof triggerOrTarget === 'string') {
                box = document.querySelector(triggerOrTarget);
            } else if (triggerOrTarget instanceof HTMLElement) {
                if (triggerOrTarget.classList.contains('notebook') ||
                    triggerOrTarget.classList.contains('notebook-paper') ||
                    triggerOrTarget.classList.contains('notebook-box') ||
                    triggerOrTarget.classList.contains('notebook-clean-wrapper') ||
                    triggerOrTarget.classList.contains('blackboard') ||
                    triggerOrTarget.id === 'boardWrap' ||
                    triggerOrTarget.id === 'slide-2-notebook-box') {
                    box = triggerOrTarget;
                } else {
                    const parentSlide = triggerOrTarget.closest('.slide, .screen, section, main, body');
                    if (parentSlide) {
                        box = parentSlide.querySelector('.notebook.clean, .notebook-clean, #slide-2-notebook-box, .notebook-paper, .notebook-box, .notebook-clean-wrapper, .blackboard, .notebook-content, #boardWrap, .notebook');
                    }
                }
            }
        }

        if (!box) {
            const activeSlide = document.querySelector('.slide.active, .slide.on, .screen.active, .screen.on, .slide:not([style*="display: none"]):not([style*="display:none"])');
            if (activeSlide) {
                box = activeSlide.querySelector('.notebook.clean, .notebook-clean, #slide-2-notebook-box, .notebook-paper, .notebook-box, .notebook-clean-wrapper, .blackboard, .notebook-content, #boardWrap, .notebook');
            }
        }

        if (!box) {
            box = document.querySelector('#slide-2-notebook-box, .notebook.clean, .notebook-clean, .notebook-paper, .notebook-box, .notebook-clean-wrapper, .blackboard, .notebook-content, #boardWrap, .notebook');
        }

        if (!box) return;

        let closeBtn = box.querySelector('.btn-fs-close');
        if (!closeBtn) {
            closeBtn = document.createElement('button');
            closeBtn.type = 'button';
            closeBtn.className = 'btn-fs-close';
            closeBtn.title = 'Thu nhỏ (Esc)';
            closeBtn.innerHTML = '✖';
            closeBtn.onclick = (e) => {
                e.stopPropagation();
                window.toggleNotebookFullscreen(box);
            };
            box.prepend(closeBtn);
        }

        const isCurrentlyFullscreen = box.classList.contains('fullscreen-mode');

        if (!isCurrentlyFullscreen) {
            box.classList.add('fullscreen-mode');
            document.body.classList.add('has-notebook-fullscreen');
            box.scrollTop = 0;

            document.querySelectorAll('.btn-fs-toggle, [data-action="toggle-notebook-fs"]').forEach(btn => {
                btn.style.display = 'none';
            });
        } else {
            box.classList.remove('fullscreen-mode');
            document.body.classList.remove('has-notebook-fullscreen');

            document.querySelectorAll('.btn-fs-toggle, [data-action="toggle-notebook-fs"]').forEach(btn => {
                btn.style.display = '';
                btn.innerHTML = '⛶';
                btn.title = 'Chế độ toàn màn hình chép bài';
            });
        }
    };

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const fsBox = document.querySelector('.fullscreen-mode');
            if (fsBox) {
                window.toggleNotebookFullscreen(fsBox);
            }
        }
    });

    // 4. TRÌNH QUẢN LÝ TRẠNG THÁI LOCALSTORAGE & PHỤC HỒI KHI CÚP ĐIỆN (QUY CHUẨN 10 & 11)
    window.createSessionStateManager = function ({
        storageKey,
        defaultState = {},
        onRestore = null,
        onClear = null,
        autoRestoreMsg = '⚡ Đã tự động khôi phục dữ liệu phiên học trước do sự cố tắt máy/cúp điện!'
    }) {
        if (!storageKey) {
            console.error('createSessionStateManager: Cần cung cấp storageKey duy nhất!');
            return null;
        }

        const notify = (msg, type = 'info') => {
            if (typeof window.showToast === 'function') {
                window.showToast(msg, type);
            } else if (typeof window.toast === 'function') {
                const bg = (type === 'ok' || type === 'success') ? '#16a34a' :
                           (type === 'warn' || type === 'warning') ? '#d97706' :
                           (type === 'bad' || type === 'error') ? '#dc2626' : '#2563eb';
                window.toast(msg, 3500, bg);
            } else {
                console.log(`[SessionState] ${msg}`);
            }
        };

        const save = (state) => {
            try {
                const payload = {
                    ...state,
                    __savedAt: new Date().toISOString()
                };
                localStorage.setItem(storageKey, JSON.stringify(payload));
            } catch (err) {
                console.warn('Lỗi khi lưu SessionState vào LocalStorage:', err);
                if (err && (err.name === 'QuotaExceededError' || err.code === 22 || err.code === 1014)) {
                    notify('⚠️ BỘ NHỚ TRÌNH DUYỆT ĐÃ ĐẦY! Thầy/Cô vui lòng xuất file CSV rồi bấm "🔄 Dạy Lớp Mới" ở Sidebar để làm mới bộ nhớ cho lớp tiếp theo nhé!', 'warn');
                }
            }
        };

        // Hàm kiểm tra dung lượng ước tính của LocalStorage để cảnh báo sớm
        const checkQuota = () => {
            try {
                let total = 0;
                for (let x in localStorage) {
                    if (Object.prototype.hasOwnProperty.call(localStorage, x)) {
                        total += ((localStorage[x] && localStorage[x].length) || 0) * 2; // UTF-16
                    }
                }
                // Hạn mức thông thường của trình duyệt là ~5MB. Nếu >= 4MB thì nhắc nhở
                if (total >= 4 * 1024 * 1024) {
                    const mbUsed = (total / (1024 * 1024)).toFixed(1);
                    notify(`⚠️ Bộ nhớ tạm trên trình duyệt gần đầy (${mbUsed}MB / ~5MB)! Thầy/Cô hãy xuất CSV và bấm "🔄 Dạy Lớp Mới" ở Sidebar để giải phóng nhé!`, 'warn');
                }
            } catch (e) {}
        };

        const load = () => {
            try {
                const raw = localStorage.getItem(storageKey);
                if (!raw) return null;
                return JSON.parse(raw);
            } catch (err) {
                console.warn('Lỗi khi đọc SessionState từ LocalStorage:', err);
                return null;
            }
        };

        const restore = () => {
            checkQuota();
            const saved = load();
            if (saved) {
                if (typeof onRestore === 'function') {
                    onRestore(saved);
                }
                if (autoRestoreMsg) {
                    setTimeout(() => notify(autoRestoreMsg, 'ok'), 300);
                }
                return saved;
            }
            return null;
        };

        const clear = (confirmMsg = '⚠️ Bạn có chắc chắn muốn xóa dữ liệu đã lưu của tiết này để bắt đầu lớp mới không?') => {
            if (confirm(confirmMsg)) {
                try {
                    localStorage.removeItem(storageKey);
                    notify('✅ Đã xóa dữ liệu phiên học thành công!', 'ok');
                    if (typeof onClear === 'function') {
                        onClear();
                    } else {
                        setTimeout(() => {
                            if (typeof window.allowPageReload === 'function') window.allowPageReload();
                            location.reload();
                        }, 500);
                    }
                } catch (err) {
                    console.warn('Lỗi khi xóa SessionState:', err);
                }
            }
        };

        return {
            key: storageKey,
            save,
            load,
            restore,
            tryAutoRestore: restore,
            clear
        };
    };

    /* =========================================================================
     * QUY CHUẨN VÒNG ĐỜI GỌI TÊN: BẮT BUỘC CHỌN HỌC SINH (AGENTS.md MỤC 4)
     * Dùng chung toàn repo cho mọi khối lớp (Khối 1 - Khối 5)
     * ========================================================================= */

    /**
     * Bắt buộc phải chọn học sinh trước khi thực hiện hành động.
     * @param {string|HTMLElement} target - contextId (ví dụ 'warmup-1' sẽ tìm #sel-warmup-1), ID phần tử, hoặc DOM select element
     * @param {string} actionDesc - Tên hành động để hiển thị thông báo (ví dụ 'mở đáp án', 'ghi nhận đánh giá', 'bắt đầu quest')
     * @returns {boolean} true nếu hợp lệ, false nếu chưa chọn
     */
    window.requireStudent = function (target, actionDesc = 'tiếp tục', opts = {}) {
        if (opts && opts.allowLabDemo && window.TeamHub && typeof window.TeamHub.isPracticeDemoActive === 'function' && window.TeamHub.isPracticeDemoActive()) {
            return true;
        }
        if (window.TeamHub && typeof window.TeamHub.getRole === 'function' && window.TeamHub.getRole() === 'team') {
            const prof = typeof window.TeamHub.getStationProfile === 'function' ? window.TeamHub.getStationProfile() : null;
            if (prof && Array.isArray(prof.members) && prof.members.length > 0) {
                return true;
            }
        }
        let el = null;
        if (typeof target === 'string') {
            el = document.getElementById(`sel-${target}`) || document.getElementById(target);
        } else if (target && target.nodeType) {
            el = target;
        }

        const studentVal = el ? (el.value || '').trim() : '';
        if (!studentVal) {
            if (el) {
                el.classList.add('select-highlight-error');
                el.focus();
                setTimeout(() => el.classList.remove('select-highlight-error'), 1800);
            }
            const msg = `⚠️ Vui lòng chọn hoặc bấm 🎲 gọi tên học sinh trước khi ${actionDesc}!`;
            if (typeof window.showToast === 'function') {
                window.showToast(msg, 'warning');
            } else if (typeof window.toast === 'function') {
                window.toast(msg, 3200, '#ef4444');
            } else {
                alert(msg);
            }
            if (window.AudioSys && typeof window.AudioSys.playFail === 'function') {
                window.AudioSys.playFail();
            }
            return false;
        }
        return true;
    };

    /**
     * Mở / ẩn đáp án (.rev) có kiểm tra bắt buộc đã gọi học sinh trước.
     * @param {HTMLElement} revEl - Thẻ đáp án (.rev)
     * @param {string|HTMLElement} contextOrSelect - contextId hoặc ô select học sinh
     */
    window.toggleRev = function (revEl, contextOrSelect) {
        if (!revEl) return;
        if (contextOrSelect) {
            if (!window.requireStudent(contextOrSelect, 'mở đáp án')) {
                return;
            }
        }
        revEl.classList.toggle('show');
        if (revEl.classList.contains('show') && window.AudioSys && typeof window.AudioSys.playTick === 'function') {
            window.AudioSys.playTick();
        }
    };

    /**
     * Kiểm tra 100% đánh giá chéo giữa các tổ (Peer Assessment Pre-Check).
     * @param {Array} otherTeams - Danh sách các tổ còn lại cần đánh giá.
     * @param {Object} votesMap - Bản đồ lưu lượt biểu quyết { [teamId]: 'PASS' | 'BUG', ... }
     * @param {Function} getRowElFn - Hàm trả về DOM element hàng của tổ (ví dụ: (id) => document.getElementById(`bet-row-...`))
     * @returns {boolean} true nếu 100% các tổ đã biểu quyết, false nếu còn thiếu.
     */
    window.checkPeerAssessmentComplete = function (otherTeams, votesMap = {}, getRowElFn = null) {
        if (!otherTeams || otherTeams.length === 0) return true;
        const unvoted = otherTeams.filter(t => !votesMap[t.id]);
        if (unvoted.length > 0) {
            const unvotedNames = unvoted.map(t => t.name).join(', ');
            if (typeof getRowElFn === 'function') {
                unvoted.forEach(t => {
                    const row = getRowElFn(t.id);
                    if (row) {
                        row.classList.add('peer-check-error', 'bet-row-unvoted-error');
                        setTimeout(() => row.classList.remove('peer-check-error', 'bet-row-unvoted-error'), 2200);
                    }
                });
            }
            const msg = `⚠️ Còn [${unvotedNames}] chưa đánh giá chéo! Vui lòng chọn kết quả cho tất cả các tổ trước khi chấm.`;
            if (typeof window.showToast === 'function') {
                window.showToast(msg, 'warning');
            } else if (typeof window.toast === 'function') {
                window.toast(msg, 3500, '#ef4444');
            } else {
                alert(msg);
            }
            if (window.AudioSys && typeof window.AudioSys.playFail === 'function') {
                window.AudioSys.playFail();
            }
            return false;
        }
        return true;
    };


    let _cachedViVoice = null;
    let _cachedEnVoice = null;

    function refreshSpeechVoices() {
        try {
            if (typeof window.speechSynthesis === 'undefined' || typeof window.speechSynthesis.getVoices !== 'function') {
                return [];
            }
            const voices = window.speechSynthesis.getVoices() || [];
            if (!voices.length) return voices;
            _cachedEnVoice =
                voices.find(v => v.lang && /^en[-_]us$/i.test(v.lang)) ||
                voices.find(v => v.lang && /^en([-_]|$)/i.test(v.lang)) ||
                _cachedEnVoice;
            _cachedViVoice =
                voices.find(v => v.lang && /^vi([-_]|$)/i.test(v.lang) && /natural|online|hoaimy|namminh|linh|lan|an/i.test(v.name || '')) ||
                voices.find(v => v.lang && /^vi[-_]vn$/i.test(v.lang)) ||
                voices.find(v => v.lang && v.lang.toLowerCase().startsWith('vi')) ||
                voices.find(v => /vietnam|tiếng việt|tieng viet/i.test(v.name || '')) ||
                _cachedViVoice;
            return voices;
        } catch (_) {
            return [];
        }
    }

    function resolveDeductionSpeech(targetName) {
        const cleanName = String(targetName || '')
            .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE00}-\u{FE0F}\u{200D}]/gu, '')
            .replace(/\s+/g, ' ')
            .trim();

        const teamMatch = cleanName.match(/^(?:tổ|đội|nhóm|team|group)\s*(\d+)/i);
        if (teamMatch) {
            return { text: `Team ${teamMatch[1]}`, lang: 'en-US', voice: _cachedEnVoice };
        }
        if (/quỷ|demon/i.test(cleanName)) {
            return { text: 'Demon', lang: 'en-US', voice: _cachedEnVoice };
        }
        if (cleanName && _cachedViVoice) {
            return { text: cleanName, lang: 'vi-VN', voice: _cachedViVoice };
        }
        if (cleanName && /^[\x20-\x7E]+$/.test(cleanName)) {
            return { text: cleanName, lang: 'en-US', voice: _cachedEnVoice };
        }
        return { text: 'Demon', lang: 'en-US', voice: _cachedEnVoice };
    }

    try {
        if (typeof window.speechSynthesis !== 'undefined') {
            refreshSpeechVoices();
            if (typeof window.speechSynthesis.addEventListener === 'function') {
                window.speechSynthesis.addEventListener('voiceschanged', refreshSpeechVoices);
            } else if ('onvoiceschanged' in window.speechSynthesis) {
                window.speechSynthesis.onvoiceschanged = refreshSpeechVoices;
            }
        }
    } catch (_) {}

    /**
     * Phát tiếng động cảnh báo kết hợp giọng đọc nhanh tên tổ bằng Tiếng Anh mặc định ("Team 1", "Team 2"...) khi bấm trừ điểm.
     * Tuân thủ Mục 8.1 STANDARDS.md: chạy chuẩn trên mọi máy Windows/Chrome mặc định, 100% offline, tôn trọng Mute, zero-crash.
     * @param {string} targetName - Tên tổ (vd 'Tổ 1') hoặc học sinh bị trừ điểm
     * @param {number} amount - Số điểm bị trừ (dương; nếu truyền <= 0 thì không đọc)
     * @param {string} unit - Giữ tương thích tham số cũ
     * @param {Object} options - { skipSound?: boolean, delayMs?: number, queue?: boolean, rate?: number }
     */
    window.announcePointDeduction = function (targetName, amount, unit = 'điểm', options = {}) {
        const opts = options || {};
        if (window.isMuted || window.muted || window.soundMuted || (window.AudioSys && window.AudioSys.muted)) {
            return;
        }

        if (!opts.skipSound) {
            let played = false;
            try {
                if (window.SFX && typeof window.SFX.penalty === 'function') {
                    window.SFX.penalty();
                    played = true;
                } else if (window.AudioSys && typeof window.AudioSys.playNoiseAlert === 'function') {
                    window.AudioSys.playNoiseAlert();
                    played = true;
                } else if (window.AudioSys && typeof window.AudioSys.playFail === 'function') {
                    window.AudioSys.playFail();
                    played = true;
                } else if (typeof window.playPenaltySound === 'function') {
                    window.playPenaltySound();
                    played = true;
                }
            } catch (_) {}

            if (!played) {
                try {
                    const AudioCtx = window.AudioContext || window.webkitAudioContext;
                    if (AudioCtx) {
                        const c = new AudioCtx();
                        const now = c.currentTime;
                        const osc = c.createOscillator();
                        const gain = c.createGain();
                        osc.type = 'sawtooth';
                        osc.frequency.setValueAtTime(260, now);
                        osc.frequency.exponentialRampToValueAtTime(140, now + 0.25);
                        gain.gain.setValueAtTime(0.14, now);
                        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.27);
                        osc.connect(gain);
                        gain.connect(c.destination);
                        osc.start(now);
                        osc.stop(now + 0.29);
                        osc.onended = () => { try { c.close(); } catch (_) {} };
                    }
                } catch (_) {}
            }
        }

        if (amount !== undefined && Math.abs(Math.round(Number(amount) || 0)) <= 0) return;
        if (typeof window.speechSynthesis === 'undefined') return;

        const delayMs = typeof opts.delayMs === 'number' ? Math.max(0, opts.delayMs) : 100;
        const rate = typeof opts.rate === 'number' ? opts.rate : 1.25;

        setTimeout(() => {
            try {
                if (window.isMuted || window.muted || window.soundMuted || (window.AudioSys && window.AudioSys.muted)) {
                    return;
                }
                refreshSpeechVoices();
                const speech = resolveDeductionSpeech(targetName);
                if (!opts.queue) {
                    window.speechSynthesis.cancel();
                }
                const utter = new SpeechSynthesisUtterance(speech.text);
                utter.lang = speech.lang;
                utter.rate = rate;
                utter.pitch = 1.0;
                utter.volume = 1.0;
                if (speech.voice) utter.voice = speech.voice;
                window.speechSynthesis.speak(utter);
            } catch (_) {}
        }, delayMs);
    };

    // Tự động kích hoạt khi DOM sẵn sàng
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => window.updateVietnameseDate());
    } else {
        window.updateVietnameseDate();
    }
})();

(function initLessonExport() {
    if (typeof window === 'undefined' || window.LessonExport) return;

    const GAS_UPLOAD_URL = 'https://script.google.com/macros/s/AKfycbywqn9mgeON9fTqp3xmnGbuqWW-eChABhvaotV4qHezosaqlYuWpF0c4vnB7APkuXBSRw/exec';

    function buildExportFileName({ grade = '1', classId = '1_1', lesson = '01', prefix = null, date = new Date() } = {}) {
        let c = String(classId || '').trim();
        c = c.replace(/^(?:l[oớ]p)[_\s-]*/i, '');
        c = c.replace(/\//g, '-').replace(/_/g, '-');
        c = c.replace(/[^a-zA-Z0-9\-]/g, '');

        // Tự động nhận diện khối thực tế từ ký tự đầu của mã lớp nếu có (hỗ trợ đảo bài/dạy chéo khối)
        let inferredGrade = null;
        const gradeMatch = c.match(/^[1-5]/);
        if (gradeMatch) inferredGrade = gradeMatch[0];

        const g = inferredGrade || (String(grade).replace(/\D/g, '') || '1');
        if (!c) c = `${g}-1`;

        let l = String(lesson || '').trim().replace(/^(?:ti[eế]t)[_\s-]*/i, '');
        const lMatch = l.match(/\d+/);
        l = lMatch ? String(lMatch[0]).padStart(2, '0') : '01';

        const pad = n => String(n).padStart(2, '0');
        const d = (date instanceof Date && !isNaN(date.getTime())) ? date : new Date();
        const hh = pad(d.getHours());
        const mm = pad(d.getMinutes());
        const ss = pad(d.getSeconds());
        const timeStr = `${hh}h${mm}p${ss}s`;

        const dd = pad(d.getDate());
        const mo = pad(d.getMonth() + 1);
        const yyyy = d.getFullYear();
        const sortDateStr = `Ngay_${yyyy}-${mo}-${dd}_${timeStr}`;

        let mainPrefix = prefix;
        if (!mainPrefix || /^KetQua_TinHoc\d*$/i.test(mainPrefix)) {
            mainPrefix = `KetQua_TinHoc${g}`;
        }
        return `${mainPrefix}_Lop_${c}_Tiet_${l}_${sortDateStr}.csv`;
    }

    function escapeCsv(val) {
        if (val === null || val === undefined) return '';
        const s = String(val);
        if (s.includes('"') || s.includes(',') || s.includes('\n') || s.includes('\r')) {
            return `"${s.replace(/"/g, '""')}"`;
        }
        return s;
    }

    function tableToCsv(data) {
        if (!Array.isArray(data) || data.length === 0) return '';
        if (Array.isArray(data[0])) {
            return data.map(row => (Array.isArray(row) ? row : [row]).map(escapeCsv).join(',')).join('\r\n');
        }
        const columns = Object.keys(data[0] || {});
        const header = columns.map(escapeCsv).join(',');
        const body = data.map(row => columns.map(col => escapeCsv(row[col])).join(',')).join('\r\n');
        return header + (body ? '\r\n' + body : '');
    }

    function convertToCsv(data) {
        if (typeof data === 'string') return data;
        if (!Array.isArray(data) || data.length === 0) return '';

        const isMultiSection = data.every(item => {
            if (Array.isArray(item) && item.length === 2 && typeof item[0] === 'string' && (Array.isArray(item[1]) || typeof item[1] === 'object')) return true;
            if (item && typeof item === 'object' && (item.title || item.name || item.sheetName) && (item.data || item.rows)) return true;
            return false;
        });

        if (isMultiSection) {
            return data.map(section => {
                let title = '';
                let sheetData = [];
                if (Array.isArray(section)) {
                    title = section[0];
                    sheetData = section[1];
                } else {
                    title = section.title || section.name || section.sheetName || 'Mục';
                    sheetData = section.data || section.rows || [];
                }
                const banner = `=== ${title.toUpperCase()} ===`;
                const tableCsv = tableToCsv(sheetData);
                return `"${banner}"\r\n` + tableCsv;
            }).join('\r\n\r\n');
        }

        return tableToCsv(data);
    }

    function normalizeExportFileName(fileName) {
        let name = String(fileName || 'Bao_Cao.csv').trim();
        if (name.toLowerCase().endsWith('.xlsx') || name.toLowerCase().endsWith('.xls')) {
            name = name.replace(/\.xlsx?$/i, '.csv');
        } else if (!name.toLowerCase().endsWith('.csv')) {
            name += '.csv';
        }

        // Tự động nhận diện và đồng bộ số Khối trong tiền tố KetQua_TinHocX theo mã lớp thực tế
        // Ví dụ: KetQua_TinHoc5_Lop_4-2_... -> KetQua_TinHoc4_Lop_4-2_...
        const match = name.match(/KetQua_TinHoc\d*(_Lop_([1-5])[-_].*)/i);
        if (match) {
            const actualGrade = match[2];
            const restOfName = match[1];
            name = `KetQua_TinHoc${actualGrade}${restOfName}`;
        }
        return name;
    }

    const LESSON_CONTEXT_MARKER = 'NGỮ CẢNH BÀI HỌC';

    function cleanDomText(source, maxLen = 500) {
        const raw = typeof source === 'string'
            ? source
            : (source && (source.innerText || source.textContent) ? (source.innerText || source.textContent) : '');
        const normalized = String(raw || '').replace(/\s+/g, ' ').trim();
        if (!normalized) return '';
        if (maxLen > 0 && normalized.length > maxLen) {
            return normalized.slice(0, maxLen - 3).trim() + '...';
        }
        return normalized;
    }

    function parseExportFileMeta(fileName) {
        const name = String(fileName || '').trim();
        const gradeMatch = name.match(/KetQua_TinHoc(\d+)/i);
        const classMatch = name.match(/_Lop_([1-5][-_][A-Za-z0-9]+)/i);
        const lessonMatch = name.match(/_Tiet_(\d+)/i);
        const dateMatch = name.match(/_Ngay_(\d{4})-(\d{2})-(\d{2})_(\d{2})h(\d{2})p(\d{2})s/i);

        const grade = gradeMatch ? gradeMatch[1] : (classMatch ? classMatch[1].charAt(0) : '');
        const className = classMatch ? classMatch[1].replace(/[-_]/g, '/') : '';
        const lessonNo = lessonMatch ? lessonMatch[1] : '';
        let dateTimeStr = '';
        if (dateMatch) {
            dateTimeStr = `${dateMatch[3]}/${dateMatch[2]}/${dateMatch[1]} ${dateMatch[4]}:${dateMatch[5]}:${dateMatch[6]}`;
        } else {
            const now = new Date();
            const pad = n => String(n).padStart(2, '0');
            dateTimeStr = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
        }
        return { grade, className, lessonNo, dateTimeStr };
    }

    function collectLessonContext(fileName) {
        const custom = (typeof window !== 'undefined' && window.LESSON_CONTEXT && typeof window.LESSON_CONTEXT === 'object')
            ? window.LESSON_CONTEXT
            : {};
        const meta = parseExportFileMeta(fileName);
        const docTitle = (typeof document !== 'undefined' && document.title) ? cleanDomText(document.title, 220) : '';

        let nbTitle = '';
        let nbContent = '';
        let memoNotes = [];
        let activities = [];

        if (typeof document !== 'undefined') {
            nbTitle = cleanDomText(document.querySelector('#notebook-slide-2 .nb-title, .notebook .nb-title, .nb-title'), 220);
            nbContent = cleanDomText(document.querySelector('#notebook-slide-2 .nb-content, .notebook .nb-content, .nb-content'), 450);

            const seenMemo = new Set();
            document.querySelectorAll('.memo-card, .note-box, .knowledge-card').forEach(el => {
                if (memoNotes.length >= 3) return;
                const txt = cleanDomText(el, 220);
                if (txt && txt !== nbContent && !seenMemo.has(txt)) {
                    seenMemo.add(txt);
                    memoNotes.push(txt);
                }
            });

            const skipNavPattern = /^(xuất|lưu|làm mới|toàn màn hình|thu nhỏ|đóng|hướng dẫn|âm thanh|cài đặt|bắt đầu|quay lại|tiếp theo)$/i;
            const seenAct = new Set();
            document.querySelectorAll('nav button, .nav-item, .slide-nav button, .sidebar-nav button, [data-go], [data-slide]').forEach(el => {
                const txt = cleanDomText(el, 60);
                if (!txt || txt.length < 2 || skipNavPattern.test(txt)) return;
                if (!seenAct.has(txt)) {
                    seenAct.add(txt);
                    activities.push(txt);
                }
            });
        }

        const lessonTitle = custom.title || nbTitle || docTitle || 'Bài giảng Tin học Tiểu học';
        const gradeVal = custom.grade || meta.grade;
        const classVal = custom.className || meta.className;
        const lessonVal = custom.lessonNo || meta.lessonNo;
        const knowledgeVal = custom.knowledge || nbContent || (memoNotes.length ? memoNotes.join(' | ') : '');
        const activitiesVal = Array.isArray(custom.activities)
            ? custom.activities.join(' | ')
            : (custom.activities || activities.slice(0, 10).join(' | '));

        const rows = [
            { 'Thông Tin': 'Môn học', 'Nội Dung': 'Tin học Tiểu học (CTGDPT 2018)' },
            { 'Thông Tin': 'Khối / Lớp', 'Nội Dung': [gradeVal ? `Khối ${gradeVal}` : '', classVal ? `Lớp ${classVal}` : ''].filter(Boolean).join(' - ') || 'Chưa xác định' },
            { 'Thông Tin': 'Tiết học', 'Nội Dung': lessonVal ? `Tiết ${lessonVal}` : 'Chưa xác định' },
            { 'Thông Tin': 'Tên bài học', 'Nội Dung': lessonTitle }
        ];

        if (docTitle && docTitle !== lessonTitle) {
            rows.push({ 'Thông Tin': 'Tiêu đề bài giảng đầy đủ', 'Nội Dung': docTitle });
        }
        if (custom.topic) {
            rows.push({ 'Thông Tin': 'Chủ đề / Mạch kiến thức', 'Nội Dung': cleanDomText(custom.topic, 300) });
        }
        if (custom.objectives) {
            rows.push({ 'Thông Tin': 'Mục tiêu bài học', 'Nội Dung': cleanDomText(custom.objectives, 450) });
        }
        if (knowledgeVal) {
            rows.push({ 'Thông Tin': 'Kiến thức trọng tâm (Ghi bài / Ghi nhớ)', 'Nội Dung': knowledgeVal });
        }
        if (nbContent && memoNotes.length > 0) {
            rows.push({ 'Thông Tin': 'Điểm nhấn / Lưu ý thực hành', 'Nội Dung': memoNotes.join(' | ') });
        }
        if (activitiesVal) {
            rows.push({ 'Thông Tin': 'Tiến trình / Các hoạt động trong tiết', 'Nội Dung': activitiesVal });
        }

        rows.push(
            { 'Thông Tin': 'Ngày giờ dạy / xuất báo cáo', 'Nội Dung': meta.dateTimeStr },
            { 'Thông Tin': 'Quy ước đánh giá & ký hiệu', 'Nội Dung': 'TT27: T = Hoàn thành tốt, H = Hoàn thành, C = Chưa hoàn thành, Chưa phát biểu = Chưa có lượt lên máy/phát biểu trong tiết (không phải vắng học). Xu = Điểm thi đua theo tổ. SMAS = Gợi ý nhận xét học bạ/sổ liên lạc.' },
            { 'Thông Tin': 'Tên tệp báo cáo', 'Nội Dung': normalizeExportFileName(fileName) }
        );

        return rows;
    }

    function ensureCsvHasLessonContext(csvInput, fileName) {
        const contextSection = {
            title: `PHẦN 0: ${LESSON_CONTEXT_MARKER} & HƯỚNG DẪN ĐỌC BÁO CÁO`,
            data: collectLessonContext(fileName)
        };

        if (typeof csvInput === 'string') {
            const cleanRaw = csvInput.replace(/^\uFEFF/, '');
            if (cleanRaw.includes(LESSON_CONTEXT_MARKER)) {
                return cleanRaw;
            }
            return convertToCsv([contextSection]) + (cleanRaw ? '\r\n\r\n' + cleanRaw : '');
        }

        if (Array.isArray(csvInput)) {
            const isMultiSection = csvInput.length > 0 && csvInput.every(item => {
                if (Array.isArray(item) && item.length === 2 && typeof item[0] === 'string' && (Array.isArray(item[1]) || typeof item[1] === 'object')) return true;
                if (item && typeof item === 'object' && (item.title || item.name || item.sheetName) && (item.data || item.rows)) return true;
                return false;
            });

            if (isMultiSection) {
                const alreadyHas = csvInput.some(sec => {
                    const t = Array.isArray(sec) ? sec[0] : (sec.title || sec.name || sec.sheetName || '');
                    return String(t).includes(LESSON_CONTEXT_MARKER);
                });
                const sections = alreadyHas ? csvInput : [contextSection, ...csvInput];
                return convertToCsv(sections);
            }

            if (csvInput.length > 0) {
                return convertToCsv([
                    contextSection,
                    { title: 'KẾT QUẢ CHI TIẾT TIẾT HỌC', data: csvInput }
                ]);
            }
            return convertToCsv([contextSection]);
        }

        return convertToCsv([contextSection]);
    }

    function downloadCsv(csvContent, fileName) {
        const name = normalizeExportFileName(fileName);
        const csv = ensureCsvHasLessonContext(csvContent, name);
        const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    async function uploadCsvToDrive(csvData, fileName) {
        const name = normalizeExportFileName(fileName);
        const csv = ensureCsvHasLessonContext(csvData, name);

        const showMsg = (msg, type = 'info') => {
            const bg = (type === 'ok' || type === 'success') ? '#16a34a' :
                       (type === 'warn' || type === 'warning') ? '#d97706' :
                       (type === 'bad' || type === 'error') ? '#dc2626' : '#2563eb';
            if (typeof window.showToast === 'function') {
                window.showToast(msg, type);
            } else if (typeof window.toast === 'function') {
                window.toast(msg, 3500, bg);
            } else {
                console.log(msg);
            }
        };

        showMsg('☁️ Đang đồng bộ nhật ký CSV lên Google Drive...', 'info');

        try {
            const utf8Bytes = new TextEncoder().encode('\uFEFF' + csv);
            let binary = '';
            for (let i = 0; i < utf8Bytes.byteLength; i++) {
                binary += String.fromCharCode(utf8Bytes[i]);
            }
            const base64Data = btoa(binary);

            const payload = {
                fileName: name,
                fileData: base64Data,
                mimeType: 'text/csv;charset=utf-8'
            };

            const response = await fetch(GAS_UPLOAD_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify(payload)
            });

            const result = await response.json();
            if (result && result.status === 'success') {
                showMsg('✅ Đã lưu file CSV vào Drive (Thư mục Log tiết học)!', 'ok');
                return result;
            } else {
                throw new Error((result && result.message) || 'Lỗi phản hồi từ Google Apps Script');
            }
        } catch (err) {
            console.warn('Không thể gửi lên Google Drive, chuyển sang tải file CSV trực tiếp:', err);
            downloadCsv(csv, name);
            showMsg(`📥 Đã tự động lưu file CSV về máy: ${name}`, 'warn');
        }
    }

    const LessonExport = {
        buildFileName: buildExportFileName,
        escapeCsv,
        tableToCsv,
        convertToCsv,
        collectLessonContext,
        ensureLessonContext: ensureCsvHasLessonContext,
        download: downloadCsv,
        uploadToDrive: uploadCsvToDrive,
        calculateRankings: window.calculateRankings
    };

    window.LessonExport = LessonExport;
    window.buildExportFileName = buildExportFileName;
    window.exportToCsv = downloadCsv;
    window.uploadCsvToDrive = uploadCsvToDrive;
    // Cầu nối tương thích ngược
    window.uploadExcelToDrive = function (wbOrData, fileName) {
        return uploadCsvToDrive(wbOrData, fileName);
    };

    /* =========================================================================
     * QUY CHUẨN BỘ CHỌN LỚP ĐA KHỐI (KHỐI 1 - KHỐI 5, 48 LỚP) & DỮ LIỆU HỌC SINH TOÀN REPO
     * ========================================================================= */
    const ALL_SCHOOL_CLASSES = [
        {
            grade: 1,
            name: 'Khối 1',
            classes: Array.from({ length: 10 }, (_, i) => ({ id: `1_${i + 1}`, name: `Lớp 1/${i + 1}` }))
        },
        {
            grade: 2,
            name: 'Khối 2',
            classes: Array.from({ length: 9 }, (_, i) => ({ id: `2_${i + 1}`, name: `Lớp 2/${i + 1}` }))
        },
        {
            grade: 3,
            name: 'Khối 3',
            classes: Array.from({ length: 10 }, (_, i) => ({ id: `3_${i + 1}`, name: `Lớp 3/${i + 1}` }))
        },
        {
            grade: 4,
            name: 'Khối 4',
            classes: Array.from({ length: 9 }, (_, i) => ({ id: `4_${i + 1}`, name: `Lớp 4/${i + 1}` }))
        },
        {
            grade: 5,
            name: 'Khối 5',
            classes: Array.from({ length: 10 }, (_, i) => ({ id: `5_${i + 1}`, name: `Lớp 5/${i + 1}` }))
        }
    ];

    window.ALL_SCHOOL_CLASSES = ALL_SCHOOL_CLASSES;

    // Sinh danh sách <optgroup> và <option> cho thẻ <select>
    window.renderAllClassOptions = function (selectedClassKey = '') {
        const norm = s => String(s || '').replace(/[^a-z0-9]/gi, '_').toLowerCase();
        const selNorm = norm(selectedClassKey);
        return ALL_SCHOOL_CLASSES.map(group => {
            const options = group.classes.map(cls => {
                const isSelected = norm(cls.id) === selNorm;
                return `<option value="${cls.id}" ${isSelected ? 'selected' : ''}>${cls.name}</option>`;
            }).join('\n        ');
            return `<optgroup label="${group.name}">\n        ${options}\n      </optgroup>`;
        }).join('\n      ');
    };

    // Bộ nhớ đệm danh sách học sinh toàn trường
    let _allStudentsDataCache = null;
    let _studentsScriptPromise = null;

    function _extractStudentName(item, fallbackIdx = 0) {
        if (typeof item === 'string') return item.trim();
        if (item && typeof item === 'object') {
            return String(item.hoTen || item.name || item.fullName || item.displayName || (fallbackIdx ? `Học sinh ${fallbackIdx}` : '')).trim();
        }
        return fallbackIdx ? `Học sinh ${fallbackIdx}` : '';
    }

    function _findClassArray(src, classKey, defaultKey = '1_6') {
        const norm = s => String(s || '').replace(/[^a-z0-9]/gi, '_').toLowerCase();
        const tryKeys = [classKey, norm(classKey), defaultKey, norm(defaultKey)].filter(Boolean);
        for (const k of tryKeys) {
            if (Array.isArray(src[k]) && src[k].length) return src[k];
            const found = Object.keys(src).find(sk => norm(sk) === norm(k));
            if (found && Array.isArray(src[found]) && src[found].length) return src[found];
        }
        return [];
    }

    window.clearStudentCache = function () {
        _allStudentsDataCache = null;
    };

    // Nạp file JS hợp nhất students_all_2026_2027.js qua <script> (hoạt động 100% cả GitHub Pages lẫn file:///)
    window.ensureSchoolStudentsLoaded = function () {
        if (window.SCHOOL_STUDENTS_2026_2027 && typeof window.SCHOOL_STUDENTS_2026_2027 === 'object') {
            return Promise.resolve(window.SCHOOL_STUDENTS_2026_2027);
        }
        if (_studentsScriptPromise) return _studentsScriptPromise;
        if (typeof document === 'undefined') return Promise.resolve({});

        _studentsScriptPromise = new Promise(resolve => {
            const s = document.createElement('script');
            s.src = _studentsAllUrl;
            s.onload = () => resolve(window.SCHOOL_STUDENTS_2026_2027 || {});
            s.onerror = () => resolve({});
            (document.head || document.documentElement).appendChild(s);
        });
        return _studentsScriptPromise;
    };

    // Lấy nhanh mảng tên học sinh (string[]) của một lớp từ nguồn tập trung
    window.getClassStudents = function (classKey, defaultKey = '1_6') {
        const src = (_allStudentsDataCache && Object.keys(_allStudentsDataCache).length)
            ? _allStudentsDataCache
            : (window.SCHOOL_STUDENTS_2026_2027 || {});
        return _findClassArray(src, classKey, defaultKey)
            .map((item, idx) => _extractStudentName(item, idx + 1))
            .filter(Boolean);
    };

    // Lấy bản đồ { classKey: string[] } đã chuẩn hóa tên để tương thích các bài giảng dùng FALLBACK_STUDENTS
    window.getStudentNamesMap = function () {
        const src = (_allStudentsDataCache && Object.keys(_allStudentsDataCache).length)
            ? _allStudentsDataCache
            : (window.SCHOOL_STUDENTS_2026_2027 || {});
        const map = {};
        Object.keys(src).forEach(cls => {
            const arr = Array.isArray(src[cls]) ? src[cls] : [];
            map[cls] = arr.map((item, idx) => _extractStudentName(item, idx + 1)).filter(Boolean);
        });
        return map;
    };

    // Lấy danh sách đầy đủ thông tin học sinh ({ hoTen, ten, ngaySinh, gioiTinh }) của một lớp
    window.getClassStudentDetails = function (classKey, defaultKey = '1_6') {
        const src = (_allStudentsDataCache && Object.keys(_allStudentsDataCache).length)
            ? _allStudentsDataCache
            : (window.SCHOOL_STUDENTS_2026_2027 || {});
        return _findClassArray(src, classKey, defaultKey).map((item, idx) => {
            const hoTen = _extractStudentName(item, idx + 1);
            if (item && typeof item === 'object') {
                return {
                    hoTen,
                    ten: String(item.ten || '').trim(),
                    ngaySinh: String(item.ngaySinh || '').trim(),
                    gioiTinh: String(item.gioiTinh || '').trim()
                };
            }
            const parts = hoTen.replace(/\s*\(\d+\)$/, '').trim().split(/\s+/);
            return {
                hoTen,
                ten: parts[parts.length - 1] || '',
                ngaySinh: '',
                gioiTinh: ''
            };
        });
    };

    // Chỉ kiểm tra/đánh số trùng họ tên khi giáo viên THÊM HỌC SINH THỦ CÔNG trên lớp
    window.formatUniqueStudentName = function (rawName, existingNames = []) {
        const trimmed = String(rawName || '').trim();
        if (!trimmed) return '';
        if (/\s*\([0-9A-Za-z]+\)$/.test(trimmed)) return trimmed;
        const used = new Set(
            (existingNames || [])
                .map(x => _extractStudentName(x).toLowerCase())
                .filter(Boolean)
        );
        if (!used.has(trimmed.toLowerCase())) return trimmed;
        let idx = 2;
        while (used.has(`${trimmed} (${idx})`.toLowerCase())) idx++;
        return `${trimmed} (${idx})`;
    };

    // Nạp toàn bộ dữ liệu học sinh của cả 5 khối (tổng hợp 48 lớp từ students_all_2026_2027.js)
    window.loadAllStudents = async function () {
        if (_allStudentsDataCache && Object.keys(_allStudentsDataCache).length > 0) {
            return _allStudentsDataCache;
        }
        if (window.SCHOOL_STUDENTS_2026_2027 && Object.keys(window.SCHOOL_STUDENTS_2026_2027).length > 0) {
            _allStudentsDataCache = window.SCHOOL_STUDENTS_2026_2027;
            return _allStudentsDataCache;
        }

        const jsData = await window.ensureSchoolStudentsLoaded();
        if (jsData && Object.keys(jsData).length > 0) {
            _allStudentsDataCache = jsData;
            return _allStudentsDataCache;
        }
        return {};
    };

    // Nạp danh sách học sinh theo mã lớp (tên trùng đã đánh số sẵn (1), (2) trong dữ liệu)
    window.loadLessonStudents = async function (classKey, basePath = '../../assets/data/') {
        const rawKey = String(classKey || '1_6').trim();
        const norm = s => String(s || '').replace(/[^a-z0-9]/gi, '_').toLowerCase();
        const normKey = norm(rawKey);

        const gradeMatch = normKey.match(/^[1-5]/);
        const grade = gradeMatch ? gradeMatch[0] : '1';

        const allData = await window.loadAllStudents(basePath);
        const rawList = _findClassArray(allData, rawKey, '');

        return rawList.map((item, idx) => {
            const trimmed = _extractStudentName(item, idx + 1);
            const obj = (item && typeof item === 'object') ? item : {};
            return {
                id: idx + 1,
                name: trimmed,
                rawName: trimmed,
                displayName: trimmed,
                ten: String(obj.ten || '').trim(),
                ngaySinh: String(obj.ngaySinh || '').trim(),
                gioiTinh: String(obj.gioiTinh || '').trim(),
                code: `HS${grade}_${String(idx + 1).padStart(2, '0')}`
            };
        });
    };

    // =========================================================================
    // TRANSPARENT FETCH INTERCEPTOR FOR STUDENT DATA
    // Trả trực tiếp dữ liệu từ students_all_2026_2027.js cho bất kỳ trang cũ nào
    // còn gọi fetch('...students_*.json') (tránh 404 vì đã gộp về 1 file JS duy nhất).
    // =========================================================================
    const _origFetch = (typeof window !== 'undefined' && window.fetch) ? window.fetch.bind(window) : null;
    if (_origFetch) {
        window.fetch = async function (input, init) {
            const url = (typeof input === 'string') ? input : (input && input.url ? input.url : '');
            const isStudentJson = /students_.*\.json/i.test(url);

            if (!isStudentJson) {
                return _origFetch(input, init);
            }

            const allData = await window.loadAllStudents();
            const flatAll = {};
            Object.keys(allData || {}).forEach(cls => {
                const arr = Array.isArray(allData[cls]) ? allData[cls] : [];
                flatAll[cls] = arr.map((item, idx) => _extractStudentName(item, idx + 1)).filter(Boolean);
            });
            return new Response(JSON.stringify(flatAll), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        };
    }

    // =========================================================================
    // AUTO-ENHANCE CLASS SELECTORS TRÊN MỌI TRANG
    // Tự động tìm kiếm các thẻ <select> chọn lớp và nâng cấp thành menu đa khối
    // đầy đủ 48 lớp có <optgroup> phân nhóm Khối 1 - Khối 5.
    // =========================================================================
    window.enhanceClassSelects = function () {
        const selectors = [
            '#class-select',
            '#classSelect',
            '#settings-class-select',
            '#selectClass',
            '#setupClassSelect',
            '#drawerClassSelect',
            '#classSel',
            '#s-class',
            '#classSelectTiet5',
            '#cls',
            '#selCls',
            '#clsSel',
            '.k1-class-select'
        ];

        selectors.forEach(sel => {
            const elements = document.querySelectorAll(sel);
            elements.forEach(el => {
                if (!el || el.dataset.allClassesEnhanced === 'true') return;
                if (el.tagName === 'SELECT') {
                    const currentVal = el.value || el.getAttribute('default-class') || '';
                    el.innerHTML = window.renderAllClassOptions(currentVal);
                    if (currentVal) el.value = currentVal;
                    el.dataset.allClassesEnhanced = 'true';
                }
            });
        });
    };

    if (typeof document !== 'undefined') {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', window.enhanceClassSelects);
        } else {
            setTimeout(window.enhanceClassSelects, 10);
        }
    }
})();
