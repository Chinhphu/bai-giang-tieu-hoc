/**
 * =========================================================================
 * TEAM-HUB.JS - TRẠM THU BÀI LIVE THEO TỔ / MÁY (DÙNG CHUNG TOÀN HỆ THỐNG)
 * =========================================================================
 * Kiến trúc:
 *  - Hỗ trợ 3 chế độ ở màn hình Setup (không ảnh hưởng luồng cũ):
 *    1) 'legacy'  : Dạy 1 máy TV như cũ (Mặc định - tắt hoàn toàn TeamHub)
 *    2) 'teacher' : Máy Giáo viên (Chiếu Demo y chang HS + Bảng Thu Bài Live)
 *    3) 'team'    : Máy Tổ / Nhóm (Chấm local tại máy, nộp 1 lần về Google Sheet)
 *  - Hỗ trợ cả 4-5 Tổ lẫn 20-30 Máy (2-3 HS/máy) với clientId chống ghi đè.
 *  - 100% Self-contained, có SHA-256 thuần JS chạy được cả trên file:/// lẫn HTTPS.
 * =========================================================================
 */
(function (window, document) {
    'use strict';

    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    const DEFAULT_CONFIG = {
        // Dán URL Web App (/exec) sau khi triển khai backend-gas/TeamHub.gs vào đây:
        GAS_URL: 'https://script.google.com/macros/s/AKfycbzaWtcL-LkBanO6iItwWGia8118hTmiSSTF7iqfQatUAj-9SKC7zi1AHVNNJm24um3JvQ/exec',
        SECRET_SALT: 'TieuHoc_TeamHub_Secret_2026_2027!@#',
        TEACHER_PIN: '2002'
    };

    const LS_GAS_URL_KEY = 'bgtieu_hoc_teamhub_gas_url_v1';
    const LS_PROFILE_PREFIX = 'bgtieu_hoc_teamhub_profile_';
    const LS_PC_STATION_KEY = 'bgtieu_hoc_teamhub_pc_station_v1';
    const LS_TRUSTED_TEACHER_KEY = 'bgtieu_hoc_trusted_teacher_device_v1';
    const SS_CLIENT_ID_KEY = 'bgtieu_hoc_teamhub_client_id_v1';
    const SS_TEACHER_UNLOCKED_KEY = 'bgtieu_hoc_teamhub_teacher_unlocked_v1';

    window.TEAM_HUB_CONFIG = Object.assign({}, DEFAULT_CONFIG, window.TEAM_HUB_CONFIG || {});

    /* ================= TIỆN ÍCH CƠ BẢN & SHA-256 THUẦN JS ================= */
    function esc(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function toLocalIsoDate(d = new Date()) {
        const dt = (d instanceof Date && !isNaN(d.getTime())) ? d : new Date();
        const pad = n => String(n).padStart(2, '0');
        return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
    }

    function getTodayIso() {
        return toLocalIsoDate(new Date());
    }

    const CLASS_SELECT_CANDIDATE_IDS = [
        'classSel', 's-class', 'setupClassSel', 'classSelect',
        'class-select', 'clsSel', 'setupClassSelect', 'drawerClassSelect'
    ];

    function resolveSetupClassSelect() {
        if (hubState.classSelectId) {
            const explicit = document.getElementById(hubState.classSelectId);
            if (explicit && explicit.tagName === 'SELECT') return explicit;
        }
        const inSetup = document.querySelector('#setup-screen select[id*="class" i], #setup-screen select[id*="cls" i]');
        if (inSetup) return inSetup;
        for (let i = 0; i < CLASS_SELECT_CANDIDATE_IDS.length; i++) {
            const el = document.getElementById(CLASS_SELECT_CANDIDATE_IDS[i]);
            if (el && el.tagName === 'SELECT') return el;
        }
        return null;
    }

    function getSetupClassId() {
        const classSel = resolveSetupClassSelect();
        return (classSel && classSel.value) || hubState.urlClassId || hubState.classId || '4_1';
    }

    function syncRuntimeClassIdFromDom() {
        for (let i = 0; i < CLASS_SELECT_CANDIDATE_IDS.length; i++) {
            const el = document.getElementById(CLASS_SELECT_CANDIDATE_IDS[i]);
            if (el && el.tagName === 'SELECT' && /^[1-5]_\d+$/.test(String(el.value || '').trim())) {
                // Ưu tiên dropdown ngoài #setup-screen nếu đã vào bài học
                const inHiddenSetup = el.closest('#setup-screen') && el.closest('#setup-screen').style.display === 'none';
                if (!inHiddenSetup) {
                    hubState.classId = el.value.trim();
                    return hubState.classId;
                }
            }
        }
        return hubState.classId;
    }

    function loadPcStationProfile() {
        try {
            return JSON.parse(localStorage.getItem(LS_PC_STATION_KEY) || 'null');
        } catch (_) {
            return null;
        }
    }

    function savePcStationProfile(stationName, stationType, extra = {}) {
        try {
            const prev = loadPcStationProfile() || {};
            const pcNumber = extra.pcNumber || (/^Máy\s+\d+/i.test(stationName || '') ? stationName : (prev.pcNumber || ''));
            const teamName = extra.teamName !== undefined ? extra.teamName : (prev.teamName || '');
            localStorage.setItem(LS_PC_STATION_KEY, JSON.stringify({
                pcNumber,
                stationName,
                stationType,
                teamName,
                updatedAt: new Date().toISOString()
            }));
        } catch (_) {}
    }

    function loadScopedProfile(lessonKey, classId) {
        try {
            const saved = JSON.parse(localStorage.getItem(LS_PROFILE_PREFIX + lessonKey) || 'null');
            if (!saved) return null;
            const today = getTodayIso();
            if (saved.date === today && saved.classId === classId) {
                return saved;
            }
        } catch (_) {}
        return null;
    }

    function loadScopedMembers(lessonKey, classId) {
        const prof = loadScopedProfile(lessonKey, classId);
        return (prof && Array.isArray(prof.members)) ? prof.members : [];
    }

    function purgeStaleLessonStorage(storagePrefix) {
        if (!storagePrefix) return;
        const today = getTodayIso();
        try {
            const keysToRemove = [];
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (!k || !k.startsWith(storagePrefix)) continue;
                const raw = localStorage.getItem(k);
                if (!raw) continue;
                try {
                    const parsed = JSON.parse(raw);
                    if (parsed && parsed.__savedAt) {
                        const savedLocalDate = toLocalIsoDate(new Date(parsed.__savedAt));
                        if (savedLocalDate !== today) {
                            keysToRemove.push(k);
                        }
                    }
                } catch (_) {}
            }
            keysToRemove.forEach(k => localStorage.removeItem(k));
        } catch (_) {}
    }

    function notify(msg, type = 'info') {
        if (typeof window.showToast === 'function') {
            window.showToast(msg, type);
        } else if (typeof window.toast === 'function') {
            window.toast(msg);
        } else {
            console.log('[TeamHub]', msg);
        }
    }

    function getOrCreateClientId() {
        try {
            let cid = localStorage.getItem(SS_CLIENT_ID_KEY) || sessionStorage.getItem(SS_CLIENT_ID_KEY);
            if (!cid) {
                const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
                const timePart = Date.now().toString(36).slice(-3).toUpperCase();
                cid = `M-${rand}${timePart}`;
            }
            localStorage.setItem(SS_CLIENT_ID_KEY, cid);
            sessionStorage.setItem(SS_CLIENT_ID_KEY, cid);
            return cid;
        } catch (_) {
            return `M-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
        }
    }

    // SHA-256 thuần JS (UTF-8) để chạy chuẩn xác cả trên file:/// và HTTP LAN không có crypto.subtle
    function sha256PureJs(asciiStr) {
        const utf8 = unescape(encodeURIComponent(asciiStr));
        const rightRotate = (value, amount) => (value >>> amount) | (value << (32 - amount));
        const maxWord = Math.pow(2, 32);
        const words = [];
        const asciiBitLength = utf8.length * 8;
        let hash = [];
        const k = [];
        let primeCounter = 0;
        const isComposite = {};

        for (let candidate = 2; primeCounter < 64; candidate++) {
            if (!isComposite[candidate]) {
                for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
                hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
                k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
            }
        }

        let padded = utf8 + '\x80';
        while ((padded.length % 64) - 56) padded += '\x00';
        for (let i = 0; i < padded.length; i++) {
            const j = padded.charCodeAt(i);
            if (j >> 8) return '';
            words[i >> 2] |= j << (((3 - i) % 4) * 8);
        }
        words[words.length] = (asciiBitLength / maxWord) | 0;
        words[words.length] = asciiBitLength;

        for (let j = 0; j < words.length;) {
            const w = words.slice(j, (j += 16));
            const oldHash = hash.slice(0);

            for (let i = 0; i < 64; i++) {
                const w15 = w[i - 15];
                const w2 = w[i - 2];
                const a = hash[0];
                const e = hash[4];
                const temp1 = hash[7]
                    + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
                    + ((e & hash[5]) ^ (~e & hash[6]))
                    + k[i]
                    + (w[i] = (i < 16) ? w[i] : (
                        w[i - 16]
                        + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3))
                        + w[i - 7]
                        + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
                    ) | 0);
                const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22))
                    + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));

                hash = [(temp1 + temp2) | 0].concat(hash);
                hash[4] = (hash[4] + temp1) | 0;
                hash.pop();
            }

            for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
        }

        let out = '';
        for (let i = 0; i < 8; i++) {
            for (let j = 3; j >= 0; j--) {
                const b = (hash[i] >> (j * 8)) & 255;
                out += (b < 16 ? '0' : '') + b.toString(16);
            }
        }
        return out;
    }

    async function computeSha256Hex(message) {
        try {
            if (window.crypto && window.crypto.subtle && typeof TextEncoder !== 'undefined') {
                const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(message));
                return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
            }
        } catch (_) {}
        return sha256PureJs(message);
    }

    function getGasUrl() {
        try {
            const saved = localStorage.getItem(LS_GAS_URL_KEY);
            if (saved && /^https:\/\/script\.google\.com\/macros\/s\//i.test(saved.trim())) {
                return saved.trim();
            }
        } catch (_) {}
        return String((window.TEAM_HUB_CONFIG && window.TEAM_HUB_CONFIG.GAS_URL) || '').trim();
    }

    function saveGasUrl(url) {
        const clean = String(url || '').trim();
        try {
            if (clean) localStorage.setItem(LS_GAS_URL_KEY, clean);
            else localStorage.removeItem(LS_GAS_URL_KEY);
        } catch (_) {}
        window.TEAM_HUB_CONFIG.GAS_URL = clean;
    }

    function parseMembersInput(rawText) {
        const parts = String(rawText || '')
            .split(/[\n,;]+/)
            .map(s => s.trim())
            .filter(Boolean);
        return Array.from(new Set(parts));
    }

    function normalizeMemberKey(name) {
        return String(name || '')
            .trim()
            .replace(/\s+/g, ' ')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/đ/gi, 'd')
            .toLowerCase();
    }

    function shortenVietnameseName(fullName) {
        const parts = String(fullName || '').trim().split(/\s+/).filter(Boolean);
        if (parts.length <= 2) return parts.join(' ');
        return parts.slice(-2).join(' ');
    }

    function sortMembersCanonically(members) {
        const clean = Array.from(new Set(
            (Array.isArray(members) ? members : [])
                .map(m => String(m || '').trim().replace(/\s+/g, ' '))
                .filter(Boolean)
        ));
        return clean.sort((a, b) => normalizeMemberKey(a).localeCompare(normalizeMemberKey(b)));
    }

    function buildGroupStationName(teamName, members) {
        const sorted = sortMembersCanonically(members);
        if (sorted.length === 0) return String(teamName || 'Nhóm HS').trim();
        const shortNames = sorted.map(shortenVietnameseName);
        if (shortNames.length === 1) return shortNames[0];
        if (shortNames.length === 2) return `${shortNames[0]}, ${shortNames[1]}`;
        return `${shortNames[0]}, ${shortNames[1]} (+${shortNames.length - 2})`;
    }

    function buildDeterministicGroupId(teamName, members, fallbackClientId) {
        const sortedNorm = sortMembersCanonically(members)
            .map(normalizeMemberKey)
            .filter(Boolean);
        if (sortedNorm.length === 0) {
            return fallbackClientId || getOrCreateClientId();
        }
        const teamMatch = String(teamName || '').match(/\d+/);
        const teamCode = teamMatch ? `T${teamMatch[0]}` : 'T0';
        const hashHex = sha256PureJs(`${teamCode}|${sortedNorm.join('|')}`).slice(0, 10).toUpperCase();
        return `GRP-${teamCode}-${hashHex}`;
    }

    /* ================= TRẠNG THÁI NỘI BỘ TEAMHUB ================= */
    const hubState = {
        setupMounted: false,
        runtimeInitialized: false,
        role: 'legacy', // 'legacy' (1 TV) | 'teacher' (Phòng máy - GV) | 'team' (Máy HS)
        stationType: 'group', // 'group' (Tổ + Nhóm HS) | 'machine' | 'team'
        pcNumber: '',
        stationName: 'Tổ 1',
        teamName: 'Tổ 1',
        members: [],
        clientId: getOrCreateClientId(),
        lessonKey: '',
        lessonTitle: '',
        storagePrefix: '',
        classSelectId: '',
        classId: '4_1',
        urlClassId: '',
        runtimeCfg: null,
        attempts: 0,
        lastSubmittedAt: '',
        lastSubmitOk: false,
        pendingRetry: false,
        pendingResubmit: false,
        debounceTimer: null,
        retryTimer: null,
        isSubmitting: false,
        cameFromStudentPortal: false,
        studentShellActive: false,
        // Phía Giáo viên (Hybrid Lab Mode)
        practiceDemoActive: true,
        autoPublishedOnce: false,
        liveItems: [],
        ignoredClientIds: new Set(),
        liveLoading: false,
        liveError: '',
        liveFingerprint: '',
        liveFilterOnlyFail: false,
        liveViewMode: 'auto', // 'auto' | 'cards' | 'matrix'
        liveInspectClientId: null,
        pollTimer: null
    };

    /* ================= INJECT CSS RIÊNG BIỆT (#th-*) ================= */
    function injectStyles() {
        if (document.getElementById('th-hub-styles')) return;
        const style = document.createElement('style');
        style.id = 'th-hub-styles';
        style.textContent = `
            .th-setup-box {
                background: #eff6ff;
                border: 2.5px solid #3b82f6;
                border-radius: 16px;
                padding: 12px 14px;
                margin-bottom: 12px;
                text-align: left;
            }
            .th-setup-head {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                margin-bottom: 8px;
                flex-wrap: wrap;
            }
            .th-setup-title {
                font-weight: 900;
                font-size: 0.98rem;
                color: #1e3a8a;
            }
            .th-gas-btn {
                background: #ffffff;
                border: 1.5px solid #93c5fd;
                color: #1d4ed8;
                border-radius: 999px;
                padding: 4px 10px;
                font-size: 0.78rem;
                font-weight: 800;
                cursor: pointer;
            }
            .th-gas-btn:hover { background: #dbeafe; }
            .th-role-grid {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 8px;
            }
            .th-role-grid.three-cols {
                grid-template-columns: repeat(3, minmax(0, 1fr));
            }
            .th-team-standings-strip {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
                gap: 10px;
                margin-bottom: 14px;
            }
            .th-team-stand-card {
                background: linear-gradient(135deg, #14213d, #1e3a8a);
                color: #ffffff;
                border-radius: 16px;
                padding: 12px 14px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                border: 2px solid #38bdf8;
                box-shadow: 0 6px 16px rgba(20, 33, 61, 0.16);
            }
            .th-live-metric-hero {
                background: #eff6ff;
                border: 1.5px solid #93c5fd;
                color: #1e3a8a;
                border-radius: 10px;
                padding: 6px 10px;
                font-size: 1rem;
                font-weight: 900;
                text-align: center;
            }
            .th-student-guard-overlay {
                position: fixed;
                inset: 0;
                background: radial-gradient(circle at 20% 20%, #0f172a 0%, #1e293b 100%);
                z-index: 99999;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 20px;
            }
            .th-role-btn {
                background: #ffffff;
                border: 2px solid #cbd5e1;
                border-radius: 12px;
                padding: 9px 8px;
                text-align: center;
                cursor: pointer;
                transition: all 0.15s ease;
                color: #1e293b;
            }
            .th-role-btn:hover { border-color: #60a5fa; transform: translateY(-1px); }
            .th-role-btn.active {
                background: #14213d;
                border-color: #14213d;
                color: #ffd84d;
                box-shadow: 0 4px 10px rgba(20, 33, 61, 0.2);
            }
            .th-role-ico { font-size: 1.25rem; display: block; margin-bottom: 2px; }
            .th-role-name { font-size: 0.85rem; font-weight: 900; display: block; line-height: 1.2; }
            .th-role-sub { font-size: 0.72rem; font-weight: 700; opacity: 0.82; display: block; margin-top: 2px; }

            .th-team-fields {
                margin-top: 10px;
                padding-top: 10px;
                border-top: 1.5px dashed #93c5fd;
                display: flex;
                flex-direction: column;
                gap: 8px;
            }
            .th-field-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
                flex-wrap: wrap;
            }
            .th-field-row label {
                font-weight: 800;
                font-size: 0.9rem;
                color: #1e293b;
            }
            .th-input, .th-select, .th-textarea {
                user-select: text !important;
                -webkit-user-select: text !important;
                padding: 8px 12px;
                border-radius: 10px;
                border: 2px solid #94a3b8;
                font-weight: 700;
                font-size: 0.92rem;
                color: #0f172a;
                background: #ffffff;
                font-family: inherit;
            }
            .th-textarea { width: 100%; resize: vertical; min-height: 58px; line-height: 1.4; }
            .th-quick-chips {
                display: flex;
                flex-wrap: wrap;
                gap: 5px;
                max-height: 112px;
                overflow-y: auto;
                background: #ffffff;
                border: 1.5px solid #cbd5e1;
                border-radius: 10px;
                padding: 6px;
            }
            .th-chip {
                font-size: 0.76rem;
                font-weight: 800;
                padding: 3px 8px;
                border-radius: 999px;
                border: 1.5px solid #cbd5e1;
                background: #f8fafc;
                color: #334155;
                cursor: pointer;
            }
            .th-chip.picked {
                background: #dcfce7;
                border-color: #16a34a;
                color: #14532d;
            }

            /* Topbar badges & Live button */
            .th-top-badge {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                padding: 5px 12px;
                border-radius: 999px;
                font-size: 0.85rem;
                font-weight: 900;
                background: #fef3c7;
                color: #92400e;
                border: 2px solid #f59e0b;
            }
            .th-top-badge.demo {
                background: #e0f2fe;
                color: #075985;
                border-color: #38bdf8;
            }
            .th-btn-live {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                padding: 6px 14px;
                border-radius: 999px;
                background: linear-gradient(135deg, #10b981, #059669);
                color: #ffffff;
                font-weight: 900;
                font-size: 0.86rem;
                border: 2px solid #a7f3d0;
                box-shadow: 0 3px 10px rgba(16, 185, 129, 0.35);
                cursor: pointer;
            }
            .th-btn-live:hover { transform: translateY(-1px); }

            /* Sidebar máy Tổ */
            .th-station-card {
                background: #ffffff;
                border: 3px solid #14213d;
                border-radius: 18px;
                padding: 14px;
                display: flex;
                flex-direction: column;
                gap: 10px;
            }
            .th-station-head {
                background: #14213d;
                color: #ffd84d;
                border-radius: 12px;
                padding: 10px 12px;
                text-align: center;
            }
            .th-station-name { font-size: 1.25rem; font-weight: 900; }
            .th-station-members { font-size: 0.82rem; font-weight: 700; color: #e2e8f0; margin-top: 3px; line-height: 1.35; }
            .th-progress-list { display: flex; flex-direction: column; gap: 6px; }
            .th-prog-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                padding: 8px 10px;
                border-radius: 10px;
                border: 2px solid #e2e8f0;
                background: #f8fafc;
                font-size: 0.86rem;
                font-weight: 800;
            }
            .th-prog-row.pass { background: #f0fdf4; border-color: #22c55e; color: #14532d; }
            .th-prog-row.fail { background: #fef2f2; border-color: #ef4444; color: #991b1b; }
            .th-btn-submit {
                width: 100%;
                padding: 13px 14px;
                border-radius: 14px;
                background: linear-gradient(135deg, #16a34a, #15803d);
                color: #ffffff;
                font-size: 1.02rem;
                font-weight: 900;
                box-shadow: 0 4px 0 #14532d;
                cursor: pointer;
            }
            .th-btn-submit:hover { transform: translateY(-1px); }
            .th-btn-csv-backup {
                width: 100%;
                padding: 9px 12px;
                border-radius: 11px;
                background: #f1f5f9;
                color: #1e293b;
                border: 2px solid #cbd5e1;
                font-size: 0.85rem;
                font-weight: 800;
                cursor: pointer;
            }
            .th-submit-status {
                font-size: 0.82rem;
                font-weight: 800;
                padding: 8px 10px;
                border-radius: 10px;
                text-align: center;
                line-height: 1.4;
            }
            .th-submit-status.ok { background: #dcfce7; color: #166534; border: 1.5px solid #86efac; }
            .th-submit-status.warn { background: #fef3c7; color: #92400e; border: 1.5px solid #fcd34d; }
            .th-submit-status.idle { background: #f1f5f9; color: #475569; border: 1.5px solid #cbd5e1; }

            /* ================= STUDENT SHELL (~48px TOPBAR & CLEAN STAGE) ================= */
            #th-student-topbar {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                height: 48px;
                background: #14213d;
                color: #ffffff;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
                padding: 0 14px;
                z-index: 99990;
                box-shadow: 0 3px 10px rgba(15, 23, 42, 0.22);
                font-family: 'Be Vietnam Pro', system-ui, sans-serif;
            }
            .th-st-group {
                display: flex;
                align-items: center;
                gap: 8px;
                min-width: 0;
            }
            .th-st-station {
                background: rgba(255, 216, 77, 0.16);
                color: #ffd84d;
                border: 1.5px solid rgba(255, 216, 77, 0.45);
                padding: 3px 10px;
                border-radius: 999px;
                font-size: 0.84rem;
                font-weight: 900;
                white-space: nowrap;
            }
            .th-st-progress {
                font-size: 0.86rem;
                font-weight: 800;
                color: #e2e8f0;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .th-st-sync {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                font-size: 0.8rem;
                font-weight: 800;
                padding: 4px 10px;
                border-radius: 999px;
                background: rgba(255, 255, 255, 0.12);
                color: #f8fafc;
                white-space: nowrap;
            }
            .th-st-sync.ok { background: rgba(22, 163, 74, 0.25); color: #bbf7d0; }
            .th-st-sync.pending { background: rgba(245, 158, 11, 0.25); color: #fde68a; }
            .th-st-dot {
                width: 9px;
                height: 9px;
                border-radius: 50%;
                background: #22c55e;
                display: inline-block;
                flex-shrink: 0;
            }
            .th-st-sync.pending .th-st-dot {
                background: #f97316;
                box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.35);
            }
            body.th-student-shell {
                padding-top: 52px !important;
                height: auto !important;
                min-height: 100vh !important;
                overflow-y: auto !important;
            }
            html:has(body.th-student-shell) {
                height: auto !important;
                min-height: 100vh !important;
                overflow-y: auto !important;
            }
            body.th-student-shell #app,
            body.th-student-shell #game-screen {
                height: auto !important;
                min-height: calc(100vh - 52px) !important;
                overflow: visible !important;
            }
            body.th-student-shell .top-nav,
            body.th-student-shell .nav-tabs,
            body.th-student-shell #sidebarPanel,
            body.th-student-shell #sidebar,
            body.th-student-shell aside.side,
            body.th-student-shell .btn-hamburger-toggle {
                display: none !important;
            }
            body.th-student-shell.th-shell-split .main,
            body.th-student-shell.th-shell-split .stage,
            body.th-student-shell.th-shell-split .stage-wrap,
            body.th-student-shell.th-shell-split .workspace-main {
                max-width: 600px !important;
                width: 100% !important;
                height: auto !important;
                overflow: visible !important;
                margin: 0 auto !important;
                padding: 12px 12px 32px !important;
            }
            body.th-student-shell.th-shell-full .main,
            body.th-student-shell.th-shell-full .stage,
            body.th-student-shell.th-shell-full .stage-wrap,
            body.th-student-shell.th-shell-full .workspace-main {
                max-width: 1120px !important;
                width: 100% !important;
                height: auto !important;
                overflow: visible !important;
                margin: 0 auto !important;
                padding: 12px 16px 32px !important;
            }

            /* Modal Thu Bài Live cho GV & Modal Cài đặt GAS URL */
            .th-modal-backdrop {
                position: fixed;
                inset: 0;
                background: rgba(15, 23, 42, 0.72);
                display: none;
                align-items: center;
                justify-content: center;
                padding: 16px;
                z-index: 99998;
            }
            .th-modal-backdrop.open { display: flex; }
            .th-modal-box {
                background: #ffffff;
                border: 4px solid #14213d;
                border-radius: 22px;
                width: 100%;
                max-width: 1120px;
                max-height: 90vh;
                display: flex;
                flex-direction: column;
                overflow: hidden;
                box-shadow: 0 24px 60px rgba(0, 0, 0, 0.4);
            }
            .th-modal-header {
                background: #14213d;
                color: #ffffff;
                padding: 14px 18px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
                flex-wrap: wrap;
            }
            .th-modal-body {
                padding: 16px 18px;
                overflow-y: auto;
                flex: 1;
                background: #f8fafc;
            }
            .th-modal-footer {
                padding: 12px 18px;
                background: #ffffff;
                border-top: 2px solid #e2e8f0;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
                flex-wrap: wrap;
            }
            .th-toolbar {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
                flex-wrap: wrap;
                margin-bottom: 12px;
            }
            .th-stat-pills { display: flex; gap: 8px; flex-wrap: wrap; }
            .th-stat-pill {
                padding: 5px 12px;
                border-radius: 999px;
                font-size: 0.84rem;
                font-weight: 900;
                background: #e2e8f0;
                color: #0f172a;
            }
            .th-cards-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(285px, 1fr));
                gap: 12px;
            }
            .th-live-card {
                background: #ffffff;
                border: 2.5px solid #cbd5e1;
                border-radius: 16px;
                padding: 14px;
                display: flex;
                flex-direction: column;
                gap: 8px;
            }
            .th-live-card.pass { border-color: #22c55e; }
            .th-live-card.fail { border-color: #f59e0b; }
            .th-stage-pills { display: flex; gap: 5px; flex-wrap: wrap; }
            .th-sp {
                font-size: 0.76rem;
                font-weight: 900;
                padding: 3px 8px;
                border-radius: 8px;
                background: #e2e8f0;
                color: #334155;
            }
            .th-sp.pass { background: #dcfce7; color: #166534; }
            .th-sp.fail { background: #fee2e2; color: #991b1b; }

            .th-matrix-table {
                width: 100%;
                border-collapse: collapse;
                background: #ffffff;
                border-radius: 12px;
                overflow: hidden;
                border: 2px solid #cbd5e1;
                font-size: 0.88rem;
            }
            .th-matrix-table th {
                background: #1e293b;
                color: #ffd84d;
                padding: 9px 10px;
                text-align: left;
                font-weight: 900;
            }
            .th-matrix-table td {
                padding: 8px 10px;
                border-bottom: 1px solid #e2e8f0;
                font-weight: 700;
                vertical-align: middle;
            }
            .th-matrix-table tr:hover td { background: #f1f5f9; }
            .th-btn-sm {
                padding: 5px 10px;
                border-radius: 8px;
                font-size: 0.8rem;
                font-weight: 900;
                cursor: pointer;
                border: 1.5px solid #cbd5e1;
                background: #ffffff;
                color: #0f172a;
            }
            .th-btn-sm.primary { background: #2563eb; color: #ffffff; border-color: #2563eb; }
            .th-btn-sm.green { background: #16a34a; color: #ffffff; border-color: #16a34a; }
            .th-btn-sm.active { background: #14213d; color: #ffd84d; border-color: #14213d; }

            .th-inspect-box {
                background: #ffffff;
                border: 2.5px solid #2563eb;
                border-radius: 16px;
                padding: 14px;
                margin-bottom: 14px;
            }
            .th-preview-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
                gap: 8px;
                margin-top: 8px;
            }
            .th-preview-slide {
                background: #f8fafc;
                border: 1.5px solid #cbd5e1;
                border-radius: 10px;
                padding: 8px 10px;
                font-size: 0.82rem;
                line-height: 1.4;
            }
            .th-picker-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(195px, 1fr));
                gap: 10px;
                margin-top: 10px;
            }
            .th-picker-item {
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 11px 13px;
                border-radius: 12px;
                border: 2px solid #cbd5e1;
                background: #ffffff;
                color: #0f172a;
                font-size: 0.96rem;
                font-weight: 800;
                text-align: left;
                cursor: pointer;
                transition: all 0.12s ease;
            }
            .th-picker-item:hover { border-color: #3b82f6; background: #eff6ff; }
            .th-picker-item.picked {
                background: #dcfce7;
                border-color: #16a34a;
                color: #14532d;
                box-shadow: 0 3px 8px rgba(22, 163, 74, 0.18);
            }
            .th-btn-pick-big {
                padding: 7px 14px;
                border-radius: 10px;
                background: #2563eb;
                color: #ffffff;
                font-size: 0.88rem;
                font-weight: 900;
                border: 0;
                cursor: pointer;
                box-shadow: 0 2px 6px rgba(37, 99, 235, 0.25);
            }
            .th-btn-pick-big:hover { background: #1d4ed8; }
            .th-floating-teacher-bar {
                position: fixed;
                top: 10px;
                right: 14px;
                z-index: 9400;
                display: inline-flex;
                align-items: center;
                gap: 6px;
                flex-wrap: wrap;
                background: rgba(15, 23, 42, 0.92);
                border: 2px solid #38bdf8;
                border-radius: 999px;
                padding: 5px 8px;
                box-shadow: 0 8px 24px rgba(15, 23, 42, 0.35);
                backdrop-filter: blur(6px);
            }
            .th-floating-teacher-bar.collapsed .th-ft-item {
                display: none !important;
            }
            .th-ft-toggle {
                background: rgba(255, 255, 255, 0.14);
                color: #f8fafc;
                border: 1.5px solid rgba(255, 255, 255, 0.28);
                border-radius: 999px;
                padding: 4px 9px;
                font-size: 0.78rem;
                font-weight: 900;
                cursor: pointer;
            }
            .th-ft-toggle:hover { background: rgba(255, 255, 255, 0.25); }
            @media print {
                .th-floating-teacher-bar { display: none !important; }
            }
            @media (max-width: 640px) {
                .th-role-grid { grid-template-columns: 1fr; }
                .th-picker-grid { grid-template-columns: 1fr; }
            }
        `;
        document.head.appendChild(style);
    }

    /* ================= GẮN CẤU HÌNH VÀO MÀN HÌNH SETUP ================= */
    function isTeacherUnlocked() {
        try {
            return localStorage.getItem(LS_TRUSTED_TEACHER_KEY) === '1' ||
                sessionStorage.getItem(SS_TEACHER_UNLOCKED_KEY) === '1';
        } catch (_) {
            return false;
        }
    }

    function requestTeacherPin(onSuccess, opts = {}) {
        if (isTeacherUnlocked()) {
            if (typeof onSuccess === 'function') onSuccess();
            return;
        }
        const expectedPin = String((window.TEAM_HUB_CONFIG && window.TEAM_HUB_CONFIG.TEACHER_PIN) || DEFAULT_CONFIG.TEACHER_PIN);
        let modal = document.getElementById('th-pin-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'th-pin-modal';
            modal.className = 'th-modal-backdrop';
            modal.innerHTML = `
                <div class="th-modal-box" style="max-width:420px;">
                    <div class="th-modal-header">
                        <strong style="font-size:1.05rem;">🔒 Xác nhận Giáo viên</strong>
                        <button type="button" class="th-btn-sm" id="th-pin-close">✖ Đóng</button>
                    </div>
                    <div class="th-modal-body" style="display:flex;flex-direction:column;gap:10px;">
                        <div style="font-size:0.92rem;font-weight:800;color:#1e293b;">
                            Nhập mật khẩu Giáo viên để mở khóa thiết bị trình chiếu:
                        </div>
                        <input id="th-pin-input" class="th-input" type="password" inputmode="numeric" autocomplete="off" placeholder="Nhập mật khẩu..." style="width:100%;font-size:1.15rem;text-align:center;letter-spacing:4px;">
                        <label id="th-pin-remember-wrap" style="display:flex;align-items:center;justify-content:center;gap:7px;font-size:0.84rem;font-weight:800;color:#334155;cursor:pointer;">
                            <input type="checkbox" id="th-pin-remember" checked style="width:16px;height:16px;cursor:pointer;">
                            <span>Ghi nhớ đây là Laptop/TV Giáo viên (không hỏi lại)</span>
                        </label>
                        <div id="th-pin-err" style="font-size:0.86rem;font-weight:800;color:#dc2626;min-height:18px;text-align:center;"></div>
                    </div>
                    <div class="th-modal-footer" style="justify-content:flex-end;">
                        <button type="button" class="th-btn-sm" id="th-pin-cancel">Hủy</button>
                        <button type="button" class="th-btn-sm green" id="th-pin-submit" style="padding:9px 18px;">🔓 Mở khóa</button>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
            const closePin = () => modal.classList.remove('open');
            modal.addEventListener('click', e => { if (e.target === modal) closePin(); });
            document.getElementById('th-pin-close').addEventListener('click', closePin);
            document.getElementById('th-pin-cancel').addEventListener('click', closePin);
        }

        const inp = document.getElementById('th-pin-input');
        const errEl = document.getElementById('th-pin-err');
        const submitBtn = document.getElementById('th-pin-submit');
        const rememberWrap = document.getElementById('th-pin-remember-wrap');
        const rememberChk = document.getElementById('th-pin-remember');
        if (rememberWrap) rememberWrap.style.display = opts.ephemeral ? 'none' : 'flex';
        if (rememberChk) rememberChk.checked = !opts.ephemeral;

        const verify = () => {
            const val = String(inp.value || '').trim();
            if (val === expectedPin) {
                if (!opts.ephemeral) {
                    try {
                        sessionStorage.setItem(SS_TEACHER_UNLOCKED_KEY, '1');
                        if (rememberChk && rememberChk.checked) {
                            localStorage.setItem(LS_TRUSTED_TEACHER_KEY, '1');
                        }
                    } catch (_) {}
                }
                modal.classList.remove('open');
                notify('🔓 Đã xác nhận mật khẩu Giáo viên!', 'ok');
                if (typeof onSuccess === 'function') onSuccess();
            } else {
                errEl.textContent = '❌ Sai mật khẩu! Chỉ Giáo viên mới được chọn chế độ này.';
                inp.select();
                inp.focus();
                if (window.SFX && window.SFX.wrong) window.SFX.wrong();
            }
        };

        submitBtn.onclick = verify;
        inp.onkeydown = e => {
            if (e.key === 'Enter') { e.preventDefault(); verify(); }
            else if (e.key === 'Escape') { modal.classList.remove('open'); }
        };

        inp.value = '';
        errEl.textContent = '';
        modal.classList.add('open');
        setTimeout(() => inp.focus(), 50);
    }

    function readUrlRoleHints() {
        try {
            const params = new URLSearchParams(window.location.search || '');
            const r = (params.get('role') || '').toLowerCase();
            const mode = (params.get('mode') || '').toLowerCase();

            if (mode === 'lab') {
                hubState.role = isTeacherUnlocked() ? 'teacher' : 'legacy';
                hubState.wantLabModeFromUrl = true;
            } else if (mode === 'tv') {
                hubState.role = 'legacy';
            } else if (r === 'teacher' && isTeacherUnlocked()) {
                hubState.role = 'teacher';
            } else if (r === 'team' || r === 'machine' || r === 'student') {
                hubState.role = 'team';
                hubState.cameFromStudentPortal = true;
            }

            const teamParam = params.get('team');
            const stationParam = params.get('station');
            const classParam = params.get('class');
            if (classParam && /^[1-5]_\d+$/.test(classParam.trim())) {
                hubState.urlClassId = classParam.trim();
            }
            if (stationParam) {
                hubState.pcNumber = stationParam.trim();
                hubState.stationName = stationParam.trim();
                hubState.stationType = 'machine';
            }
            if (teamParam && /^\d+$/.test(teamParam)) {
                hubState.teamName = `Tổ ${teamParam}`;
            }
        } catch (_) {}
    }

    function buildPcNumberOptionsHtml(selectedPc) {
        const machines = Array.from({ length: 35 }, (_, i) => `Máy ${String(i + 1).padStart(2, '0')}`);
        const fallback = machines.includes(selectedPc) ? selectedPc : 'Máy 01';
        return machines.map(m => `<option value="${m}" ${fallback === m ? 'selected' : ''}>🖥️ ${m}</option>`).join('');
    }

    function buildTeamOptionsHtml(selectedTeam) {
        const teams = Array.from({ length: 6 }, (_, i) => `Tổ ${i + 1}`);
        const fallback = teams.includes(selectedTeam) ? selectedTeam : 'Tổ 1';
        return teams.map(t => `<option value="${t}" ${fallback === t ? 'selected' : ''}>🚩 ${t}</option>`).join('');
    }

    let _pickerClassStudents = [];

    async function loadClassStudentsList(classId) {
        let list = [];
        try {
            if (typeof window.loadLessonStudents === 'function') {
                const loaded = await window.loadLessonStudents(classId, '../../assets/data/');
                if (Array.isArray(loaded)) list = loaded.map(s => s.displayName || s.name);
            }
        } catch (_) {}
        if (!list.length && typeof window.getClassStudents === 'function') {
            list = window.getClassStudents(classId, classId) || [];
        }
        return list;
    }

    function renderStudentPickerList() {
        const grid = document.getElementById('th-picker-grid');
        const countEl = document.getElementById('th-picker-count');
        const searchEl = document.getElementById('th-picker-search');
        const ta = document.getElementById('th-members-input');
        if (!grid || !ta) return;

        const q = (searchEl ? searchEl.value : '').trim().toLowerCase();
        const pickedList = parseMembersInput(ta.value);
        const pickedSet = new Set(pickedList);

        if (countEl) countEl.textContent = `Đã chọn: ${pickedList.length} bạn`;

        const filtered = q
            ? _pickerClassStudents.filter(n => n.toLowerCase().includes(q))
            : _pickerClassStudents;

        if (filtered.length === 0) {
            grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:24px;color:#64748b;font-weight:800;">Không tìm thấy tên phù hợp. Bạn có thể đóng khung này để tự gõ tên vào ô!</div>`;
            return;
        }

        grid.innerHTML = filtered.map(name => {
            const isPicked = pickedSet.has(name);
            return `
                <button type="button" class="th-picker-item ${isPicked ? 'picked' : ''}" data-name="${esc(name)}">
                    <span style="font-size:1.1rem;">${isPicked ? '✅' : '⬜'}</span>
                    <span>${esc(name)}</span>
                </button>`;
        }).join('');

        grid.querySelectorAll('.th-picker-item').forEach(btn => {
            btn.addEventListener('click', () => {
                const name = btn.dataset.name;
                const current = parseMembersInput(ta.value);
                const idx = current.indexOf(name);
                if (idx >= 0) current.splice(idx, 1);
                else current.push(name);
                ta.value = current.join(', ');
                renderStudentPickerList();
            });
        });
    }

    async function openStudentPickerModal() {
        const classSel = resolveSetupClassSelect();
        const classId = classSel ? (classSel.value || hubState.classId || '4_1') : (hubState.classId || '4_1');

        let modal = document.getElementById('th-picker-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'th-picker-modal';
            modal.className = 'th-modal-backdrop';
            modal.innerHTML = `
                <div class="th-modal-box" style="max-width:860px;">
                    <div class="th-modal-header">
                        <strong style="font-size:1.1rem;" id="th-picker-title">👥 Chọn thành viên ngồi máy này</strong>
                        <button type="button" class="th-btn-sm" id="th-picker-close">✖ Đóng</button>
                    </div>
                    <div class="th-modal-body">
                        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:8px;">
                            <input id="th-picker-search" class="th-input" type="text" placeholder="🔍 Gõ tên để tìm nhanh..." style="flex:1;min-width:220px;">
                            <span id="th-picker-count" class="th-stat-pill" style="background:#dcfce7;color:#166534;">Đã chọn: 0 bạn</span>
                            <button type="button" class="th-btn-sm" id="th-picker-clear">🗑️ Bỏ chọn hết</button>
                        </div>
                        <div id="th-picker-grid" class="th-picker-grid"></div>
                    </div>
                    <div class="th-modal-footer">
                        <span style="font-size:0.85rem;font-weight:700;color:#475569;">💡 Bấm chọn tất cả các bạn đang ngồi chung máy/tổ này rồi bấm Xong.</span>
                        <button type="button" class="th-btn-sm green" id="th-picker-done" style="padding:10px 22px;font-size:0.98rem;">✅ Xong</button>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
            modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });
            document.getElementById('th-picker-close').addEventListener('click', () => modal.classList.remove('open'));
            document.getElementById('th-picker-done').addEventListener('click', () => modal.classList.remove('open'));
            document.getElementById('th-picker-search').addEventListener('input', renderStudentPickerList);
            document.getElementById('th-picker-clear').addEventListener('click', () => {
                const ta = document.getElementById('th-members-input');
                if (ta) ta.value = '';
                renderStudentPickerList();
            });
        }

        const titleEl = document.getElementById('th-picker-title');
        if (titleEl) titleEl.textContent = `👥 Chọn thành viên Lớp ${classId.replace('_', '/')}`;
        const searchEl = document.getElementById('th-picker-search');
        if (searchEl) searchEl.value = '';
        modal.classList.add('open');

        const grid = document.getElementById('th-picker-grid');
        if (grid) grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:24px;font-weight:800;color:#475569;">⏳ Đang tải danh sách lớp...</div>`;

        _pickerClassStudents = await loadClassStudentsList(classId);
        renderStudentPickerList();
    }

    function resolveStudentRedirectForCurrentLesson() {
        try {
            const path = detectLessonPath().replace(/\/+$/, '');
            const cls = hubState.urlClassId || hubState.classId || '';
            if (window.LessonCatalog && path) {
                const found = window.LessonCatalog.findByPath(path) || window.LessonCatalog.findByKey(hubState.lessonKey);
                if (found && found.hasStudentPage) {
                    return `hoc-sinh.html${cls ? '?class=' + encodeURIComponent(cls) : ''}`;
                }
            }
            if (hubState.hasStudentPage) {
                return `hoc-sinh.html${cls ? '?class=' + encodeURIComponent(cls) : ''}`;
            }
            const q = new URLSearchParams(window.location.search || '');
            q.set('role', 'team');
            if (cls) q.set('class', cls);
            return `${window.location.pathname}?${q.toString()}`;
        } catch (_) {
            return '../../vao/index.html';
        }
    }

    function mountStudentPcGuardIfNeeded() {
        // Đảo ngược chốt chặn (Zero-PC-Number V3.1):
        // MỌI máy chưa mở khóa Giáo viên (kể cả máy HS vừa ghost/cài lại Win có localStorage trắng tinh)
        // khi mở trực tiếp index.html đều thấy nút xanh đẩy về trang Học sinh + ô nhập PIN cho Giáo viên!
        if (hubState.role === 'team' || isTeacherUnlocked()) return false;
        if (/hoc-sinh\.html/i.test(window.location.pathname || '')) return false;

        let guard = document.getElementById('th-student-pc-guard');
        if (guard) return true;
        guard = document.createElement('div');
        guard.id = 'th-student-pc-guard';
        guard.className = 'th-student-guard-overlay';
        const studentUrl = resolveStudentRedirectForCurrentLesson();
        const expectedPin = String((window.TEAM_HUB_CONFIG && window.TEAM_HUB_CONFIG.TEACHER_PIN) || DEFAULT_CONFIG.TEACHER_PIN);
        guard.innerHTML = `
            <div style="background:#ffffff;border:4px solid #38bdf8;border-radius:26px;padding:26px 24px 22px;max-width:480px;width:100%;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,0.45);">
                <div style="font-size:2.4rem;">🎓</div>
                <h2 style="margin:6px 0 6px;color:#0f172a;font-size:1.38rem;font-weight:900;">Khu vực trình chiếu Giáo viên</h2>
                <p style="margin:0 0 16px;color:#475569;font-weight:700;font-size:0.93rem;line-height:1.45;">
                    Nếu con là <b>Học sinh</b>, bấm nút màu xanh bên dưới để vào đúng trang làm bài nhé!
                </p>
                <a href="${esc(studentUrl)}" style="display:block;width:100%;padding:15px 18px;border-radius:15px;background:linear-gradient(135deg,#16a34a,#15803d);color:#ffffff;font-weight:900;font-size:1.14rem;text-decoration:none;box-shadow:0 5px 0 #14532d;margin-bottom:16px;">
                    🚀 VÀO TRANG LÀM BÀI CỦA HỌC SINH
                </a>
                <div style="border-top:2px dashed #cbd5e1;padding-top:14px;text-align:left;">
                    <div style="font-size:0.84rem;font-weight:900;color:#1e3a8a;margin-bottom:8px;text-align:center;">
                        🔒 Dành cho Giáo viên mở khóa Laptop / TV giảng dạy:
                    </div>
                    <div style="display:flex;gap:8px;align-items:center;">
                        <input id="th-guard-pin-inp" class="th-input" type="password" inputmode="numeric" autocomplete="off" placeholder="Nhập PIN GV..." style="flex:1;font-size:1.05rem;text-align:center;letter-spacing:3px;">
                        <button type="button" id="th-guard-pin-go" class="th-btn-sm primary" style="padding:10px 16px;font-size:0.9rem;white-space:nowrap;">🔓 Mở khóa</button>
                    </div>
                    <label style="display:flex;align-items:center;justify-content:center;gap:6px;margin-top:9px;font-size:0.8rem;font-weight:800;color:#475569;cursor:pointer;">
                        <input type="checkbox" id="th-guard-remember" checked style="width:15px;height:15px;cursor:pointer;">
                        <span>Ghi nhớ Laptop/TV Giáo viên (lần sau vào thẳng)</span>
                    </label>
                    <div id="th-guard-pin-err" style="font-size:0.82rem;font-weight:800;color:#dc2626;min-height:16px;text-align:center;margin-top:5px;"></div>
                </div>
            </div>
        `;
        document.body.appendChild(guard);

        const pinInp = document.getElementById('th-guard-pin-inp');
        const pinGo = document.getElementById('th-guard-pin-go');
        const pinErr = document.getElementById('th-guard-pin-err');
        const rememberChk = document.getElementById('th-guard-remember');

        const tryUnlock = () => {
            const val = String(pinInp.value || '').trim();
            if (val === expectedPin) {
                try {
                    sessionStorage.setItem(SS_TEACHER_UNLOCKED_KEY, '1');
                    if (rememberChk && rememberChk.checked) {
                        localStorage.setItem(LS_TRUSTED_TEACHER_KEY, '1');
                    }
                } catch (_) {}
                guard.remove();
                if (hubState.wantLabModeFromUrl) hubState.role = 'teacher';
                syncSetupRoleUi();
                notify('🔓 Đã mở khóa chế độ Giáo viên!', 'ok');
            } else {
                pinErr.textContent = '❌ Sai mã PIN Giáo viên!';
                pinInp.select();
                pinInp.focus();
                if (window.SFX && window.SFX.wrong) window.SFX.wrong();
            }
        };

        pinGo.addEventListener('click', tryUnlock);
        pinInp.addEventListener('keydown', e => {
            if (e.key === 'Enter') { e.preventDefault(); tryUnlock(); }
        });
        return true;
    }

    function syncSetupRoleUi() {
        document.querySelectorAll('.th-role-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.role === hubState.role);
        });
        const teamFields = document.getElementById('th-team-fields');
        if (teamFields) teamFields.style.display = (hubState.role === 'team') ? 'flex' : 'none';

        // Ẩn số tổ & điểm khởi đầu khi đang ở máy Tổ/Nhóm để giao diện gọn cho HS
        const hideForTeam = (hubState.role === 'team');
        ['teamCountSel', 'teamCount', 's-teams', 'startScoreInput', 's-score'].forEach(id => {
            const el = document.getElementById(id);
            const row = el ? el.closest('.setup-row') : null;
            if (row) row.style.display = hideForTeam ? 'none' : '';
        });

        // Student Shell cửa vào: khi mở qua vao/index.html (?role=team), ẩn sạch cửa ải Setup & nút GV
        const isPortalStudent = hubState.cameFromStudentPortal && hubState.role === 'team';
        const setupHead = document.querySelector('#th-setup-box .th-setup-head');
        const roleGrid = document.querySelector('#th-setup-box .th-role-grid');
        const clearBtnWrap = document.getElementById('th-setup-clear-data')?.parentElement;
        if (setupHead) setupHead.style.display = isPortalStudent ? 'none' : '';
        if (roleGrid) roleGrid.style.display = isPortalStudent ? 'none' : '';
        if (clearBtnWrap) clearBtnWrap.style.display = isPortalStudent ? 'none' : 'flex';
        if (isPortalStudent) {
            const startBtn = document.querySelector('#setup-screen .btn-start-lesson, #setup-screen .btn-setup, #setup-screen button[onclick*="start"], #startScreen button[onclick*="confirmStart"], #intro-slide .btn-enter, #s-welcome button[onclick*="start"]');
            if (startBtn) startBtn.textContent = '🚀 VÀO LÀM BÀI';
        }

        const gasStatus = document.getElementById('th-gas-badge');
        if (gasStatus) {
            const url = getGasUrl();
            gasStatus.textContent = url ? '⚙️ Đã nối Link Sheet' : '⚙️ Cài Link Thu Bài';
            gasStatus.style.borderColor = url ? '#16a34a' : '#f59e0b';
            gasStatus.style.color = url ? '#166534' : '#b45309';
        }
    }

    function mountSetup(opts = {}) {
        if (hubState.setupMounted) return;
        injectStyles();
        readUrlRoleHints();
        hubState.lessonKey = opts.lessonKey || 'LESSON';
        hubState.lessonTitle = opts.lessonTitle || document.title;
        hubState.hasStudentPage = !!opts.hasStudentPage;
        if (opts.storagePrefix) hubState.storagePrefix = opts.storagePrefix;
        if (opts.classSelectId) hubState.classSelectId = opts.classSelectId;

        mountStudentPcGuardIfNeeded();

        // Nếu bài đã có hoc-sinh.html riêng mà URL lại mở index.html?role=team -> chuyển thẳng sang hoc-sinh.html!
        if (hubState.role === 'team' && !/hoc-sinh\.html/i.test(window.location.pathname || '')) {
            const catItem = window.LessonCatalog && (window.LessonCatalog.findByKey(hubState.lessonKey) || window.LessonCatalog.findByPath(detectLessonPath()));
            if (opts.hasStudentPage || (catItem && catItem.hasStudentPage)) {
                const cls = hubState.urlClassId || getSetupClassId();
                window.location.replace(`hoc-sinh.html${cls ? '?class=' + encodeURIComponent(cls) : ''}`);
                return;
            }
        }

        const setupCard = document.querySelector('#setup-screen .setup-card, #setup-screen .setup-box');
        if (!setupCard) return;

        if (hubState.urlClassId) {
            const classSel = resolveSetupClassSelect();
            if (classSel && Array.from(classSel.options).some(o => o.value === hubState.urlClassId)) {
                classSel.value = hubState.urlClassId;
            }
        }

        const activeClassId = getSetupClassId();
        hubState.classId = activeClassId;

        // 1. Khôi phục Tổ gần nhất trên máy (không dùng Số máy cố định)
        const pcProf = loadPcStationProfile();
        if (pcProf) {
            if (pcProf.teamName) hubState.teamName = pcProf.teamName;
            else if (/^Tổ\s+\d+/i.test(pcProf.stationName || '')) hubState.teamName = pcProf.stationName;
        }
        hubState.stationType = 'group';

        // 2. Chỉ khôi phục danh sách thành viên nếu ĐÚNG LỚP & ĐÚNG NGÀY HÔM NAY
        const scopedProf = loadScopedProfile(hubState.lessonKey, activeClassId);
        if (scopedProf) {
            if (Array.isArray(scopedProf.members)) hubState.members = scopedProf.members;
            if (scopedProf.teamName) hubState.teamName = scopedProf.teamName;
        } else {
            hubState.members = [];
        }
        hubState.stationName = buildGroupStationName(hubState.teamName, hubState.members);
        hubState.clientId = buildDeterministicGroupId(hubState.teamName, hubState.members, hubState.clientId);
        if (hubState.storagePrefix) purgeStaleLessonStorage(hubState.storagePrefix);

        if (hubState.wantLabModeFromUrl && !isTeacherUnlocked() && !document.getElementById('th-student-pc-guard')) {
            requestTeacherPin(() => {
                hubState.role = 'teacher';
                syncSetupRoleUi();
            });
        }

        const startBtn = setupCard.querySelector('.btn-start-lesson, .btn-setup, button[onclick*="start"]');
        const box = document.createElement('div');
        box.className = 'th-setup-box';
        box.id = 'th-setup-box';
        box.innerHTML = `
            <div class="th-setup-head">
                <span class="th-setup-title">🎛️ Chế độ giảng dạy (Giáo viên)</span>
                <div style="display:flex;gap:6px;align-items:center;">
                    <a href="../../gv/index.html" class="th-gas-btn" style="text-decoration:none;" title="Về Cổng Điều Hành Giáo Viên (/gv/)">🏠 Cổng GV</a>
                    <button type="button" class="th-gas-btn" id="th-gas-badge" title="Cấu hình link Google Apps Script (TeamHub.gs)">⚙️ Cài Link Thu Bài</button>
                </div>
            </div>
            <div class="th-role-grid">
                <button type="button" class="th-role-btn" data-role="legacy">
                    <span class="th-role-ico">📺</span>
                    <span class="th-role-name">1 Laptop + 1 TV</span>
                    <span class="th-role-sub">Dạy trình chiếu tại lớp</span>
                </button>
                <button type="button" class="th-role-btn" data-role="teacher">
                    <span class="th-role-ico">💻</span>
                    <span class="th-role-name">Dạy trên Phòng máy</span>
                    <span class="th-role-sub">Mở cổng /vao/ + Thu bài Live</span>
                </button>
            </div>
            <div class="th-team-fields" id="th-team-fields" style="display:none;">
                <div class="th-field-row">
                    <label for="th-team-sel">1. Thuộc Tổ thi đua:</label>
                    <select id="th-team-sel" class="th-select">${buildTeamOptionsHtml(hubState.teamName)}</select>
                </div>
                <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
                        <label for="th-members-input" style="font-weight:800;font-size:0.92rem;color:#1e293b;">2. 👥 Tên các bạn ngồi máy này:</label>
                        <button type="button" class="th-btn-pick-big" id="th-btn-toggle-pick">📋 Chạm chọn tên trong lớp</button>
                    </div>
                    <textarea id="th-members-input" class="th-textarea" style="min-height:62px;font-size:0.95rem;" placeholder="Bấm nút xanh ở trên để chạm chọn tên...">${esc(hubState.members.join(', '))}</textarea>
                </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;gap:8px;flex-wrap:wrap;">
                <a id="th-preview-student-link" href="${esc(opts.hasStudentPage ? 'hoc-sinh.html' : '?role=team')}" target="_blank" style="color:#2563eb;font-size:0.76rem;font-weight:800;text-decoration:none;">👁️ Xem thử giao diện Học sinh</a>
                <button type="button" id="th-setup-clear-data" style="background:transparent;border:0;color:#94a3b8;font-size:0.74rem;font-weight:700;cursor:pointer;padding:2px 4px;" title="Dành cho Giáo viên (cần mật khẩu): Xóa dữ liệu đã lưu trên trình duyệt máy này">🔒 Dọn dữ liệu máy</button>
            </div>
        `;

        if (startBtn && startBtn.parentNode === setupCard) {
            setupCard.insertBefore(box, startBtn);
        } else {
            setupCard.appendChild(box);
        }

        box.querySelectorAll('.th-role-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const nextRole = btn.dataset.role;
                if (nextRole === 'teacher') {
                    requestTeacherPin(() => {
                        hubState.role = 'teacher';
                        syncSetupRoleUi();
                    });
                    return;
                }
                hubState.role = nextRole;
                syncSetupRoleUi();
            });
        });

        const tmSel = document.getElementById('th-team-sel');
        const syncStationFields = () => {
            if (tmSel) {
                hubState.teamName = tmSel.value || 'Tổ 1';
            }
            hubState.stationType = 'group';
        };
        if (tmSel) tmSel.addEventListener('change', syncStationFields);
        syncStationFields();

        document.getElementById('th-btn-toggle-pick').addEventListener('click', openStudentPickerModal);

        document.getElementById('th-gas-badge').addEventListener('click', () => {
            if (getGasUrl() && !isTeacherUnlocked()) {
                requestTeacherPin(openGasConfigModal);
                return;
            }
            openGasConfigModal();
        });
        document.getElementById('th-setup-clear-data').addEventListener('click', clearStationLocalData);
        const classSelEl = resolveSetupClassSelect();
        if (classSelEl) {
            const updateStudentPreviewHref = (cls) => {
                const lnk = document.getElementById('th-preview-student-link');
                if (!lnk) return;
                lnk.href = opts.hasStudentPage
                    ? `hoc-sinh.html?class=${encodeURIComponent(cls)}`
                    : `?role=team&class=${encodeURIComponent(cls)}`;
            };
            updateStudentPreviewHref(activeClassId);
            classSelEl.addEventListener('change', () => {
                const nextCls = classSelEl.value || hubState.classId || '4_1';
                hubState.classId = nextCls;
                hubState.members = loadScopedMembers(hubState.lessonKey, nextCls);
                const memInput = document.getElementById('th-members-input');
                if (memInput) memInput.value = hubState.members.join(', ');
                updateStudentPreviewHref(nextCls);
            });
        }
        syncSetupRoleUi();
        hubState.setupMounted = true;
    }

    function readSetupProfile(opts = {}) {
        if (opts && opts.classSelectId) hubState.classSelectId = opts.classSelectId;
        const currentChosenClass = getSetupClassId();
        if (hubState.role === 'teacher' && !isTeacherUnlocked()) {
            requestTeacherPin(() => syncSetupRoleUi());
            return { valid: false, classId: currentChosenClass };
        }
        if (hubState.role !== 'team') {
            hubState.classId = currentChosenClass;
            return { valid: true, classId: currentChosenClass, mode: hubState.role === 'teacher' ? 'lab' : 'tv' };
        }
        const tmSel = document.getElementById('th-team-sel');
        const chosenTeam = tmSel ? tmSel.value : (hubState.teamName || 'Tổ 1');
        const members = parseMembersInput(document.getElementById('th-members-input')?.value || '');

        if (members.length === 0) {
            notify('⚠️ Vui lòng chạm chọn ít nhất 1 tên học sinh ngồi máy này!', 'warn');
            openStudentPickerModal();
            return { valid: false, classId: currentChosenClass };
        }

        const activeClassId = getSetupClassId();
        const groupLabel = buildGroupStationName(chosenTeam, members);
        const groupClientId = buildDeterministicGroupId(chosenTeam, members, hubState.clientId);
        hubState.classId = activeClassId;
        hubState.pcNumber = '';
        hubState.stationName = groupLabel;
        hubState.stationType = 'group';
        hubState.teamName = chosenTeam;
        hubState.members = members;
        hubState.clientId = groupClientId;

        savePcStationProfile(groupLabel, 'group', { pcNumber: '', teamName: chosenTeam });
        try {
            localStorage.setItem(LS_PROFILE_PREFIX + hubState.lessonKey, JSON.stringify({
                date: getTodayIso(),
                classId: activeClassId,
                groupId: groupClientId,
                stationName: groupLabel,
                teamName: chosenTeam,
                members: hubState.members
            }));
        } catch (_) {}

        return { valid: true, classId: activeClassId, mode: 'student' };
    }

    /* ================= MODAL CÀI ĐẶT LINK APPS SCRIPT ================= */
    function openGasConfigModal() {
        let modal = document.getElementById('th-gas-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'th-gas-modal';
            modal.className = 'th-modal-backdrop';
            modal.innerHTML = `
                <div class="th-modal-box" style="max-width:620px;">
                    <div class="th-modal-header">
                        <strong style="font-size:1.05rem;">⚙️ Liên kết Google Apps Script (TeamHub.gs)</strong>
                        <button type="button" class="th-btn-sm" id="th-gas-close">✖ Đóng</button>
                    </div>
                    <div class="th-modal-body" style="display:flex;flex-direction:column;gap:10px;">
                        <p style="margin:0;font-size:0.9rem;color:#334155;font-weight:700;line-height:1.45;">
                            Dán đường link Web App (<code>.../exec</code>) sau khi triển khai <b>backend-gas/TeamHub.gs</b>. Nếu bạn đã dán trực tiếp vào <code>shared/js/team-hub.js</code> thì mọi máy trên GitHub Pages sẽ tự nhận luôn không cần nhập lại.
                        </p>
                        <input id="th-gas-url-input" class="th-input" type="url" placeholder="https://script.google.com/macros/s/.../exec" style="width:100%;">
                        <div id="th-gas-test-msg" style="font-size:0.86rem;font-weight:800;color:#475569;"></div>
                    </div>
                    <div class="th-modal-footer">
                        <button type="button" class="th-btn-sm" id="th-gas-test">🔍 Kiểm tra kết nối</button>
                        <button type="button" class="th-btn-sm green" id="th-gas-save">💾 Lưu link trên máy này</button>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
            modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });
            document.getElementById('th-gas-close').addEventListener('click', () => modal.classList.remove('open'));
            document.getElementById('th-gas-save').addEventListener('click', () => {
                saveGasUrl(document.getElementById('th-gas-url-input').value);
                syncSetupRoleUi();
                modal.classList.remove('open');
                notify('✅ Đã lưu link thu bài Google Sheet!', 'ok');
            });
            document.getElementById('th-gas-test').addEventListener('click', async () => {
                const url = document.getElementById('th-gas-url-input').value.trim();
                const msgEl = document.getElementById('th-gas-test-msg');
                if (!url) { msgEl.textContent = '⚠️ Vui lòng nhập URL trước.'; return; }
                msgEl.textContent = '⏳ Đang kiểm tra...';
                try {
                    const res = await fetch(url);
                    const json = await res.json();
                    msgEl.style.color = json.status === 'ok' ? '#16a34a' : '#d97706';
                    msgEl.textContent = json.message || 'Kết nối thành công!';
                } catch (err) {
                    msgEl.style.color = '#dc2626';
                    msgEl.textContent = `❌ Không kết nối được: ${err.message}`;
                }
            });
        }
        document.getElementById('th-gas-url-input').value = getGasUrl();
        document.getElementById('th-gas-test-msg').textContent = '';
        modal.classList.add('open');
    }

    function returnToSetupScreen() {
        if (typeof window.allowPageReload === 'function') window.allowPageReload();
        window.location.reload();
    }

    function clearStationLocalData() {
        requestTeacherPin(() => {
            if (!window.confirm('Xóa toàn bộ bài làm & thông tin đã lưu tạm của tiết này trên máy?')) return;
            try {
                const toRemove = [];
                const prefix = hubState.storagePrefix;
                for (let i = 0; i < localStorage.length; i++) {
                    const k = localStorage.key(i);
                    if (!k || k === LS_GAS_URL_KEY || k === SS_CLIENT_ID_KEY) continue;
                    if (k === LS_PROFILE_PREFIX + hubState.lessonKey || (prefix && k.startsWith(prefix))) {
                        toRemove.push(k);
                    }
                }
                toRemove.forEach(k => localStorage.removeItem(k));
                sessionStorage.removeItem(SS_TEACHER_UNLOCKED_KEY);
            } catch (_) {}
            notify('🧹 Đã xóa dữ liệu lưu tạm trên máy này!', 'ok');
            setTimeout(returnToSetupScreen, 350);
        }, { ephemeral: true });
    }

    /* ================= RUNTIME: CHẾ ĐỘ MÁY TỔ / MÁY HỌC SINH ================= */
    function bindHiddenEmergencyShortcut() {
        if (window.__TH_EMERGENCY_KEY_BOUND__) return;
        window.__TH_EMERGENCY_KEY_BOUND__ = true;
        document.addEventListener('keydown', e => {
            if (hubState.role !== 'team') return;
            if (e.ctrlKey && e.altKey && e.shiftKey && (e.key === 'C' || e.key === 'c')) {
                e.preventDefault();
                requestTeacherPin(() => downloadBackupCsv(), { ephemeral: true });
            }
        });
        window.addEventListener('online', () => {
            if (hubState.role === 'team' && hubState.pendingRetry && !hubState.isSubmitting) {
                submitStationWork({ silent: true });
            }
        });
    }

    function applyStudentShell(shellCfg) {
        if (hubState.role !== 'team') return;
        const opts = (shellCfg && typeof shellCfg === 'object') ? shellCfg : {};
        const layout = opts.layout === 'split-screen' ? 'split-screen' : 'full-focus';
        hubState.studentShellActive = true;

        document.body.classList.add('th-student-shell');
        document.body.classList.toggle('th-shell-split', layout === 'split-screen');
        document.body.classList.toggle('th-shell-full', layout !== 'split-screen');

        if (Array.isArray(opts.hideSelectors)) {
            opts.hideSelectors.forEach(sel => {
                document.querySelectorAll(sel).forEach(el => { el.style.display = 'none'; });
            });
        }

        let bar = document.getElementById('th-student-topbar');
        if (!bar) {
            bar = document.createElement('div');
            bar.id = 'th-student-topbar';
            bar.innerHTML = `
                <div class="th-st-group">
                    <span class="th-st-station" id="th-st-station-label">🛡️ ${esc(hubState.stationName)}</span>
                    <span class="th-st-progress" id="th-st-progress-label">Đang làm bài</span>
                </div>
                <div class="th-st-group">
                    <span class="th-st-sync" id="th-st-sync-pill" title="Trạng thái gửi kết quả về máy Giáo viên">
                        <span class="th-st-dot"></span>
                        <span id="th-st-sync-text">☁️ Sẵn sàng</span>
                    </span>
                </div>
            `;
            document.body.appendChild(bar);
        }
        updateStudentTopbar();
    }

    function updateStudentTopbar(syncState, syncText) {
        const stEl = document.getElementById('th-st-station-label');
        if (stEl) {
            stEl.textContent = `🚩 ${hubState.teamName || 'Tổ 1'} · 👥 ${hubState.stationName || ''}`;
        }
        const progEl = document.getElementById('th-st-progress-label');
        const pillEl = document.getElementById('th-st-sync-pill');
        const textEl = document.getElementById('th-st-sync-text');
        if (progEl && hubState.runtimeCfg) {
            const payload = buildUniversalMetrics();
            progEl.textContent = payload.summaryMetric || `${payload.passedCount}/${payload.totalCount} xong`;
        }
        if (syncState && hubState.runtimeCfg && typeof hubState.runtimeCfg.onSyncStatusChange === 'function') {
            try { hubState.runtimeCfg.onSyncStatusChange(syncState, syncText); } catch (_) {}
        }
        if (pillEl && textEl && syncState) {
            pillEl.classList.remove('ok', 'pending');
            if (syncState === 'ok') pillEl.classList.add('ok');
            else if (syncState === 'pending') pillEl.classList.add('pending');
            textEl.textContent = syncText || (syncState === 'ok' ? '☁️ Đã gửi thầy' : '🟠 Chờ gửi lại...');
        }
    }

    function buildUniversalMetrics() {
        const cfg = hubState.runtimeCfg || {};
        const items = typeof cfg.getStageItems === 'function' ? (cfg.getStageItems() || []) : [];
        const totalScore = typeof cfg.getTotalScore === 'function'
            ? (Number(cfg.getTotalScore()) || 0)
            : items.reduce((s, x) => s + (Number(x.score) || 0), 0);
        const doneCount = items.filter(x => x && x.done).length;
        const passedCount = items.filter(x => x && x.done && (x.pass || x.passed)).length;
        const totalCount = items.length;
        const summaryMetric = typeof cfg.getSummaryMetric === 'function'
            ? String(cfg.getSummaryMetric() || '')
            : (totalCount > 0 ? `${passedCount}/${totalCount} bước ✅` : `${totalScore} điểm`);
        const activityType = cfg.activityType || 'office_file';
        return { items, totalScore, doneCount, passedCount, totalCount, summaryMetric, activityType };
    }

    function initTeamRuntimeUI(cfg) {
        bindHiddenEmergencyShortcut();

        if (cfg && cfg.studentShell) {
            applyStudentShell(cfg.studentShell);
            refreshStationProgress();
            return;
        }

        const topMeta = document.querySelector('.top-lesson-meta') || document.querySelector('.top-nav > div');
        if (topMeta && !document.getElementById('th-station-top-badge')) {
            const badge = document.createElement('span');
            badge.id = 'th-station-top-badge';
            badge.className = 'th-top-badge';
            badge.style.marginLeft = '8px';
            badge.textContent = `🛡️ ${hubState.stationName} (${hubState.members.length} bạn)`;
            topMeta.appendChild(badge);
        }

        // Biến Sidebar phải thành Bảng Tiến Độ của riêng Tổ/Máy (tuyệt đối không lộ nút tải CSV dự phòng trước mặt HS)
        const sidebar = document.getElementById('sidebarPanel') || document.getElementById('sidebar');
        if (sidebar) {
            const topGapStyle = sidebar.id === 'sidebar' ? 'margin-top:46px;' : '';
            sidebar.innerHTML = `
                <div class="th-station-card" style="${topGapStyle}">
                    <div class="th-station-head">
                        <div class="th-station-name">🛡️ ${esc(hubState.stationName)}</div>
                        <div class="th-station-members">👥 ${esc(hubState.members.join(' · '))}</div>
                    </div>
                    <div style="font-size:0.86rem;font-weight:900;color:#1e293b;display:flex;justify-content:space-between;">
                        <span>📋 Tiến độ làm bài</span>
                        <span id="th-team-total-score" style="color:#ea580c;">0 Xu</span>
                    </div>
                    <div class="th-progress-list" id="th-team-progress-list"></div>
                    <div id="th-submit-status-box" class="th-submit-status idle">
                        ☁️ Tự động gửi kết quả về máy Thầy/Cô sau mỗi bước!
                    </div>
                    <div id="th-game-reward-wrap" style="display:none;">
                        <button type="button" class="th-btn-submit" id="th-btn-unlock-game" style="background:linear-gradient(135deg,#f59e0b,#d97706);color:#0f172a;box-shadow:0 4px 0 #b45309;">
                            🎮 Mở Kho Game Thưởng
                        </button>
                    </div>
                </div>
            `;
        }
        refreshStationProgress();
    }

    function refreshStationProgress() {
        if (hubState.role !== 'team' || !hubState.runtimeCfg) return;
        const { items, totalScore } = buildUniversalMetrics();
        if (hubState.studentShellActive) {
            updateStudentTopbar();
        }
        const listEl = document.getElementById('th-team-progress-list');
        const scoreEl = document.getElementById('th-team-total-score');
        if (!listEl) return;

        if (scoreEl) scoreEl.textContent = `${totalScore} Xu`;

        listEl.innerHTML = items.map(it => {
            const passed = !!(it.pass || it.passed);
            const cls = it.done ? (passed ? 'pass' : 'fail') : '';
            const icon = it.done ? (passed ? '✅' : '❌') : '⏳';
            const right = it.done ? (passed ? `+${it.score} Xu` : 'Chưa đạt') : 'Chưa xong';
            return `
                <div class="th-prog-row ${cls}">
                    <span>${icon} ${esc(it.shortLabel || it.label)}</span>
                    <span>${esc(right)}</span>
                </div>`;
        }).join('');
    }

    function scheduleAutoSync(debounceMs = 600) {
        if (hubState.role !== 'team' || !hubState.runtimeCfg) return;
        refreshStationProgress();
        clearTimeout(hubState.debounceTimer);
        hubState.debounceTimer = setTimeout(() => {
            submitStationWork({ silent: true });
        }, Math.max(150, Number(debounceMs) || 600));
    }

    function buildStationClientId(baseClientId, stationName) {
        const clean = String(stationName || 'TEAM')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/đ/gi, 'd')
            .replace(/[^a-zA-Z0-9]+/g, '')
            .toUpperCase()
            .slice(0, 10) || 'TEAM';
        return `${baseClientId}-${clean}`;
    }

    async function submitStationWork(opts = {}) {
        if (hubState.role !== 'team' || !hubState.runtimeCfg) return;
        if (hubState.isSubmitting) {
            hubState.pendingResubmit = true;
            return;
        }
        const gasUrl = getGasUrl();
        if (!gasUrl) {
            hubState.pendingRetry = true;
            updateStudentTopbar('pending', '🟠 Đã lưu trên máy');
            return;
        }

        const { items, totalScore, doneCount, passedCount, totalCount, summaryMetric, activityType } = buildUniversalMetrics();
        const allPass = totalCount > 0 ? (passedCount === totalCount) : false;

        // Gom slidesPreview từ chặng mới nhất có dữ liệu slide
        let slidesPreview = [];
        for (let i = items.length - 1; i >= 0; i--) {
            if (Array.isArray(items[i].slidesPreview) && items[i].slidesPreview.length > 0) {
                slidesPreview = items[i].slidesPreview;
                break;
            }
        }

        hubState.attempts += 1;
        const effectiveTeamName = hubState.teamName || 'Tổ 1';
        const effectiveStationName = buildGroupStationName(effectiveTeamName, hubState.members);
        const submissionClientId = buildDeterministicGroupId(effectiveTeamName, hubState.members, hubState.clientId);
        hubState.stationName = effectiveStationName;
        hubState.clientId = submissionClientId;
        const salt = (window.TEAM_HUB_CONFIG && window.TEAM_HUB_CONFIG.SECRET_SALT) || DEFAULT_CONFIG.SECRET_SALT;
        const signInput = `${hubState.lessonKey}|${hubState.classId}|${submissionClientId}|${effectiveStationName}|${totalScore}|${salt}`;
        const signature = await computeSha256Hex(signInput);

        const mappedDetails = items.length > 0
            ? items.map(it => ({
                id: it.id,
                label: it.shortLabel || it.label,
                student: it.performer || it.student || (hubState.members[0] || ''),
                teamName: effectiveTeamName,
                done: !!it.done,
                pass: !!(it.pass || it.passed),
                score: Number(it.score) || 0,
                fileName: it.fileName || '',
                note: it.note || '',
                summaryMetric,
                rules: it.details || []
            }))
            : [{
                id: 'meta_0',
                label: 'Khởi tạo máy trạm',
                student: hubState.members[0] || '',
                teamName: effectiveTeamName,
                done: false,
                pass: false,
                score: 0,
                summaryMetric,
                rules: []
            }];

        const payload = {
            lessonKey: hubState.lessonKey,
            sessionDate: getTodayIso(),
            classId: hubState.classId,
            clientId: submissionClientId,
            stationName: effectiveStationName,
            stationType: 'group',
            teamName: effectiveTeamName,
            members: hubState.members,
            activityType,
            progress: { done: doneCount, total: totalCount },
            summaryMetric,
            score: totalScore,
            passedCount,
            totalCount,
            pass: allPass,
            passed: allPass,
            attempts: hubState.attempts,
            details: mappedDetails,
            slidesPreview,
            signature
        };

        const statusBox = document.getElementById('th-submit-status-box');
        hubState.isSubmitting = true;
        hubState.pendingResubmit = false;
        updateStudentTopbar('pending', '⏳ Đang gửi thầy...');
        if (statusBox) {
            statusBox.className = 'th-submit-status warn';
            statusBox.textContent = '⏳ Đang gửi kết quả về máy Giáo viên...';
        }

        // Trễ ngẫu nhiên nhẹ (0-900ms) + tự thử lại tối đa 2 lần để tránh nghẽn khi 20-30 máy gửi cùng lúc
        const sleep = ms => new Promise(r => setTimeout(r, ms));
        let lastErr = null;
        try {
            await sleep(Math.floor(Math.random() * 900));
            for (let tryNo = 1; tryNo <= 3; tryNo++) {
                try {
                    const res = await fetch(gasUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                        body: JSON.stringify(payload)
                    });
                    const json = await res.json();
                    if (json && json.status === 'success') {
                        hubState.lastSubmitOk = true;
                        hubState.pendingRetry = false;
                        hubState.lastSubmittedAt = new Date().toLocaleTimeString('vi-VN');
                        clearTimeout(hubState.retryTimer);
                        updateStudentTopbar('ok', `☁️ Đã gửi thầy (${hubState.lastSubmittedAt})`);
                        if (statusBox) {
                            statusBox.className = 'th-submit-status ok';
                            statusBox.innerHTML = `☁️ Đã gửi thành công lúc <b>${hubState.lastSubmittedAt}</b>!`;
                        }
                        const rewardCfg = hubState.runtimeCfg && hubState.runtimeCfg.gameReward;
                        const rewardWrap = document.getElementById('th-game-reward-wrap');
                        const rewardBtn = document.getElementById('th-btn-unlock-game');
                        if (rewardCfg && rewardWrap && rewardBtn) {
                            const unlocked = !!rewardCfg.alwaysUnlock || (rewardCfg.requireAllPass === false
                                ? passedCount >= (Number(rewardCfg.minPassCount) || 1)
                                : allPass);
                            if (unlocked) {
                                rewardWrap.style.display = 'block';
                                rewardBtn.textContent = rewardCfg.label || '🎮 Mở Kho Game Thưởng';
                                rewardBtn.onclick = () => {
                                    if (typeof rewardCfg.onOpen === 'function') {
                                        rewardCfg.onOpen(payload, json);
                                    } else if (rewardCfg.url) {
                                        window.open(rewardCfg.url, rewardCfg.target || '_blank');
                                    }
                                };
                            }
                        }
                        if (hubState.runtimeCfg && typeof hubState.runtimeCfg.onSubmitSuccess === 'function') {
                            try { hubState.runtimeCfg.onSubmitSuccess(payload, json); } catch (_) {}
                        }
                        if (!opts.silent) {
                            if (window.SFX && window.SFX.win) window.SFX.win();
                            if (window.confetti) window.confetti({ particleCount: 55, spread: 75 });
                            notify(`✅ ${hubState.stationName} đã gửi kết quả về Giáo viên!`, 'ok');
                        }
                        return;
                    }
                    lastErr = new Error((json && json.message) || 'Máy chủ từ chối');
                    if (json && json.status === 'busy' && tryNo < 3) {
                        await sleep(1200 * tryNo);
                        continue;
                    }
                    break;
                } catch (err) {
                    lastErr = err;
                    if (tryNo < 3) await sleep(1000 * tryNo);
                }
            }
            throw lastErr || new Error('Không thể gửi kết quả');
        } catch (err) {
            hubState.pendingRetry = true;
            updateStudentTopbar('pending', '🟠 Đã lưu máy · Tự gửi lại');
            if (statusBox) {
                statusBox.className = 'th-submit-status warn';
                statusBox.innerHTML = `🟠 Mạng đang chậm — kết quả đã lưu an toàn trên máy và sẽ tự gửi lại!`;
            }
            clearTimeout(hubState.retryTimer);
            hubState.retryTimer = setTimeout(() => {
                if (hubState.role === 'team' && hubState.pendingRetry && !hubState.isSubmitting) {
                    submitStationWork({ silent: true });
                }
            }, 12000);
        } finally {
            hubState.isSubmitting = false;
            if (hubState.pendingResubmit) {
                hubState.pendingResubmit = false;
                setTimeout(() => submitStationWork({ silent: true }), 250);
            }
        }
    }

    async function fetchCloudStationProgress(opts = {}) {
        const gasUrl = getGasUrl();
        if (!gasUrl) return null;
        const lessonKey = opts.lessonKey || hubState.lessonKey;
        const classId = opts.classId || hubState.classId;
        const clientId = opts.clientId || hubState.clientId;
        const dateVal = opts.date || getTodayIso();
        if (!lessonKey || !classId || !clientId) return null;

        try {
            const directUrl = `${gasUrl}?action=get_station&lessonKey=${encodeURIComponent(lessonKey)}&classId=${encodeURIComponent(classId)}&date=${encodeURIComponent(dateVal)}&clientId=${encodeURIComponent(clientId)}&_t=${Date.now()}`;
            const res = await fetch(directUrl);
            const json = await res.json();
            if (json && json.status === 'success') {
                return json.item || null;
            }
            // Fallback tương thích ngược nếu GAS đang chạy bản cũ chưa có action=get_station
            const listUrl = `${gasUrl}?action=list&lessonKey=${encodeURIComponent(lessonKey)}&classId=${encodeURIComponent(classId)}&date=${encodeURIComponent(dateVal)}&_t=${Date.now()}`;
            const listRes = await fetch(listUrl);
            const listJson = await listRes.json();
            if (listJson && listJson.status === 'success' && Array.isArray(listJson.items)) {
                return listJson.items.find(it => it && it.clientId === clientId) || null;
            }
        } catch (_) {}
        return null;
    }

    function getIgnoreStorageKey() {
        const dateInput = document.getElementById('th-live-date');
        const dateVal = (dateInput && dateInput.value) || getTodayIso();
        return `bgtieu_hoc_th_ignored_${hubState.lessonKey}_${hubState.classId}_${dateVal}`;
    }

    function loadIgnoredClientIds() {
        try {
            const raw = sessionStorage.getItem(getIgnoreStorageKey());
            const arr = raw ? JSON.parse(raw) : [];
            hubState.ignoredClientIds = new Set(Array.isArray(arr) ? arr : []);
        } catch (_) {
            hubState.ignoredClientIds = new Set();
        }
    }

    function saveIgnoredClientIds() {
        try {
            sessionStorage.setItem(getIgnoreStorageKey(), JSON.stringify(Array.from(hubState.ignoredClientIds || [])));
        } catch (_) {}
    }

    function getActiveLiveItems() {
        const all = hubState.liveItems || [];
        return all.filter(it => !hubState.ignoredClientIds.has(it.clientId));
    }

    function downloadBackupCsv() {
        if (!hubState.runtimeCfg || typeof window.exportToCsv !== 'function') return;
        const items = hubState.runtimeCfg.getStageItems ? hubState.runtimeCfg.getStageItems() : [];
        const rows = items.map((it, i) => ({
            'STT': i + 1,
            'Tổ / Máy': hubState.stationName,
            'Thành Viên': hubState.members.join(', '),
            'Chặng': it.label,
            'Trạng Thái': it.done ? (it.pass ? 'Đạt' : 'Chưa đạt') : 'Chưa làm',
            'Điểm': it.score || 0,
            'Chi Tiết': (it.details || []).join(' | ')
        }));
        const safeStation = hubState.stationName.replace(/\s+/g, '-');
        const fname = `DuPhong_${hubState.lessonKey}_${hubState.classId}_${safeStation}.csv`;
        window.exportToCsv(rows, fname);
        notify(`📥 Đã tải file dự phòng ${fname}`, 'ok');
    }

    function detectLessonPath() {
        if (hubState.runtimeCfg && hubState.runtimeCfg.lessonPath) {
            return String(hubState.runtimeCfg.lessonPath).replace(/^\/+/, '');
        }
        try {
            const m = String(window.location.pathname || '').match(/((?:khoi-\d+|games|arena)\/[^/]+(?:\/[^/]+)*?)(?:\/(?:index|hoc-sinh)\.html)?\/?$/i);
            if (m && m[1]) return m[1].replace(/\/?$/, '/');
        } catch (_) {}
        return '';
    }

    async function publishActiveRoomToPortal(opts = {}) {
        const silent = !!(opts && opts.silent);
        syncRuntimeClassIdFromDom();
        const gasUrl = getGasUrl();
        if (!gasUrl) {
            if (!silent) notify('⚠️ Chưa có Link Google Sheet (TeamHub.gs)!', 'warn');
            return false;
        }
        const lessonPath = detectLessonPath();
        if (!lessonPath) {
            if (!silent) notify('⚠️ Không nhận diện được đường dẫn bài học!', 'warn');
            return false;
        }
        const catItem = window.LessonCatalog && (window.LessonCatalog.findByKey(hubState.lessonKey) || window.LessonCatalog.findByPath(lessonPath));
        const hasStudentPage = Boolean(hubState.hasStudentPage || (hubState.runtimeCfg && hubState.runtimeCfg.hasStudentPage) || (catItem && catItem.hasStudentPage));

        const btn = document.getElementById('th-btn-open-portal');
        const oldHtml = btn ? btn.innerHTML : '';
        if (btn && !silent) { btn.disabled = true; btn.textContent = '⏳ Đang mở cổng...'; }

        try {
            const salt = (window.TEAM_HUB_CONFIG && window.TEAM_HUB_CONFIG.SECRET_SALT) || DEFAULT_CONFIG.SECRET_SALT;
            const signInput = `ROOM|${lessonPath}|${hubState.classId}|${salt}`;
            const signature = await computeSha256Hex(signInput);
            const res = await fetch(gasUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({
                    action: 'set_room',
                    lessonPath,
                    lessonKey: hubState.lessonKey,
                    lessonTitle: hubState.lessonTitle,
                    classId: hubState.classId,
                    hasStudentPage,
                    signature
                })
            });
            const json = await res.json();
            if (json && json.status === 'success') {
                if (btn) btn.textContent = '✅ Cổng /vao/ đang mở';
                if (!silent && window.SFX && window.SFX.click) window.SFX.click();
                notify(`📢 Đã mở cổng /vao/ cho Lớp ${String(hubState.classId).replace('_', '/')} (${hubState.lessonKey})!`, 'ok', 3600);
                setTimeout(() => { if (btn && oldHtml) btn.innerHTML = oldHtml; }, 3500);
                return true;
            }
            throw new Error((json && json.message) || 'Không mở được cổng');
        } catch (err) {
            if (btn && oldHtml) btn.innerHTML = oldHtml;
            if (!silent) notify(`❌ Lỗi mở cổng HS: ${err.message}`, 'bad');
            return false;
        } finally {
            if (btn) btn.disabled = false;
        }
    }

    async function closePortalRoom() {
        const gasUrl = getGasUrl();
        if (!gasUrl) return false;
        try {
            const salt = (window.TEAM_HUB_CONFIG && window.TEAM_HUB_CONFIG.SECRET_SALT) || DEFAULT_CONFIG.SECRET_SALT;
            const signature = await computeSha256Hex(`CLOSE_ROOM|${salt}`);
            const res = await fetch(gasUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({ action: 'close_room', signature })
            });
            const json = await res.json();
            if (json && json.status === 'success') {
                notify('🔕 Đã đóng cổng học sinh (/vao/)!', 'ok');
                return true;
            }
        } catch (_) {}
        return false;
    }

    function setPracticeDemoActive(nextVal) {
        hubState.practiceDemoActive = !!nextVal;
        const btn = document.getElementById('th-btn-demo-toggle');
        if (btn) {
            btn.textContent = hubState.practiceDemoActive ? '👁️ Làm mẫu: BẬT' : '🎯 Chấm trên TV';
            btn.style.background = hubState.practiceDemoActive ? '#e0f2fe' : '#fef3c7';
            btn.style.color = hubState.practiceDemoActive ? '#075985' : '#92400e';
            btn.style.borderColor = hubState.practiceDemoActive ? '#38bdf8' : '#f59e0b';
        }
        if (hubState.runtimeCfg && typeof hubState.runtimeCfg.onDemoModeChanged === 'function') {
            try { hubState.runtimeCfg.onDemoModeChanged(hubState.practiceDemoActive); } catch (_) {}
        }
    }

    /* ================= RUNTIME: CHẾ ĐỘ MÁY GIÁO VIÊN (HYBRID LAB + THU BÀI LIVE) ================= */
    function buildTeacherActionButtons(extraClass = '') {
        const demoToggleBtn = document.createElement('button');
        demoToggleBtn.type = 'button';
        demoToggleBtn.id = 'th-btn-demo-toggle';
        demoToggleBtn.className = `th-top-badge demo ${extraClass}`.trim();
        demoToggleBtn.style.cursor = 'pointer';
        demoToggleBtn.title = 'Khi BẬT Làm mẫu: Giáo viên thao tác thử chặng Thực hành trên TV sẽ không đòi chọn HS và không cộng điểm ảo vào Tổ';
        demoToggleBtn.textContent = hubState.practiceDemoActive ? '👁️ Làm mẫu: BẬT' : '🎯 Chấm trên TV';
        demoToggleBtn.addEventListener('click', () => {
            setPracticeDemoActive(!hubState.practiceDemoActive);
            notify(hubState.practiceDemoActive
                ? '👁️ Đã bật Chế độ Làm mẫu cho chặng Thực hành (Không cộng điểm ảo vào Tổ)!'
                : '🎯 Đã chuyển sang Chấm điểm trực tiếp trên màn chiếu TV!', 'info');
        });

        const portalBtn = document.createElement('button');
        portalBtn.type = 'button';
        portalBtn.id = 'th-btn-open-portal';
        portalBtn.className = `th-btn-live ${extraClass}`.trim();
        portalBtn.style.background = 'linear-gradient(135deg, #2563eb, #1d4ed8)';
        portalBtn.style.borderColor = '#93c5fd';
        portalBtn.title = 'Phát bài & lớp này sang trang /vao/ để máy HS bấm 1 cái là vào thẳng';
        portalBtn.textContent = '📢 Mở cổng HS';
        portalBtn.addEventListener('click', () => publishActiveRoomToPortal({ silent: false }));

        const liveBtn = document.createElement('button');
        liveBtn.type = 'button';
        liveBtn.id = 'th-btn-open-live';
        liveBtn.className = `th-btn-live ${extraClass}`.trim();
        liveBtn.innerHTML = '📡 Bảng Đua Live (<span id="th-live-count">0</span>)';
        liveBtn.addEventListener('click', openTeacherLiveModal);

        return { demoToggleBtn, portalBtn, liveBtn };
    }

    function bindRuntimeClassChangeWatcher() {
        if (window.__TH_RUNTIME_CLASS_WATCHER__) return;
        window.__TH_RUNTIME_CLASS_WATCHER__ = true;
        document.addEventListener('change', e => {
            const el = e.target;
            if (!el || el.tagName !== 'SELECT') return;
            if (CLASS_SELECT_CANDIDATE_IDS.includes(el.id) && /^[1-5]_\d+$/.test(String(el.value || '').trim())) {
                hubState.classId = el.value.trim();
                if (hubState.role === 'teacher' && getGasUrl()) {
                    publishActiveRoomToPortal({ silent: true });
                    fetchLiveSubmissions(true);
                }
            }
        });
    }

    function initTeacherRuntimeUI() {
        bindRuntimeClassChangeWatcher();

        const topNav = document.querySelector('.top-nav');
        if (!document.getElementById('th-btn-open-live')) {
            if (topNav) {
                const wrap = document.createElement('div');
                wrap.style.cssText = 'display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;';
                const { demoToggleBtn, portalBtn, liveBtn } = buildTeacherActionButtons();
                wrap.appendChild(demoToggleBtn);
                wrap.appendChild(portalBtn);
                wrap.appendChild(liveBtn);
                const navTabs = topNav.querySelector('.nav-tabs');
                if (navTabs) topNav.insertBefore(wrap, navTabs);
                else topNav.appendChild(wrap);
            } else {
                const dock = document.createElement('div');
                dock.id = 'th-teacher-floating-bar';
                dock.className = 'th-floating-teacher-bar';

                const { demoToggleBtn, portalBtn, liveBtn } = buildTeacherActionButtons('th-ft-item');

                const toggleBtn = document.createElement('button');
                toggleBtn.type = 'button';
                toggleBtn.className = 'th-ft-toggle';
                toggleBtn.title = 'Thu gọn / Mở rộng thanh điều khiển Phòng máy';
                toggleBtn.textContent = '➖';
                toggleBtn.addEventListener('click', () => {
                    const isCol = dock.classList.toggle('collapsed');
                    toggleBtn.textContent = isCol ? '📡 Phòng máy' : '➖';
                });

                dock.appendChild(demoToggleBtn);
                dock.appendChild(portalBtn);
                dock.appendChild(liveBtn);
                dock.appendChild(toggleBtn);
                document.body.appendChild(dock);
            }
        }

        ensureTeacherLiveModal();
        if (!hubState.autoPublishedOnce && getGasUrl()) {
            hubState.autoPublishedOnce = true;
            publishActiveRoomToPortal({ silent: true });
        }
        fetchLiveSubmissions(true);

        if (hubState.pollTimer) clearInterval(hubState.pollTimer);
        hubState.pollTimer = setInterval(() => {
            if (!document.hidden && getGasUrl()) fetchLiveSubmissions(true);
        }, 12000);
    }

    function ensureTeacherLiveModal() {
        if (document.getElementById('th-live-modal')) return;
        const modal = document.createElement('div');
        modal.id = 'th-live-modal';
        modal.className = 'th-modal-backdrop';
        modal.innerHTML = `
            <div class="th-modal-box">
                <div class="th-modal-header">
                    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                        <strong style="font-size:1.12rem;">📡 BẢNG THU BÀI LIVE CÁC TỔ / MÁY</strong>
                        <span id="th-live-meta" style="font-size:0.84rem;background:rgba(255,255,255,0.16);padding:3px 10px;border-radius:999px;font-weight:800;"></span>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px;">
                        <button type="button" class="th-btn-sm" id="th-live-gas-cfg">⚙️ Link Sheet</button>
                        <button type="button" class="th-btn-sm" id="th-live-close">✖ Đóng (Demo tiếp)</button>
                    </div>
                </div>
                <div class="th-modal-body">
                    <div class="th-toolbar">
                        <div class="th-stat-pills" id="th-live-stats"></div>
                        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                            <input type="date" id="th-live-date" class="th-input" style="padding:5px 9px;font-size:0.82rem;">
                            <button type="button" class="th-btn-sm" id="th-view-cards">🃏 Thẻ</button>
                            <button type="button" class="th-btn-sm" id="th-view-matrix">📊 Bảng gọn</button>
                            <button type="button" class="th-btn-sm" id="th-filter-fail">⚠️ Chưa đạt</button>
                            <button type="button" class="th-btn-sm primary" id="th-live-refresh">🔄 Cập nhật</button>
                        </div>
                    </div>
                    <div id="th-live-inspector"></div>
                    <div id="th-live-content"></div>
                </div>
                <div class="th-modal-footer">
                    <span style="font-size:0.85rem;font-weight:700;color:#475569;">
                        💡 Sau khi thu bài, bấm nút bên phải để cộng điểm vào Bảng Vàng và xuất 1 file CSV lên Drive.
                    </span>
                    <button type="button" class="th-btn-sm green" id="th-live-apply" style="padding:10px 16px;font-size:0.94rem;">
                        ⚡ Nạp kết quả vào Bảng Vàng & Nhật Ký Lớp
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        document.getElementById('th-live-date').value = getTodayIso();
        modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });
        document.getElementById('th-live-close').addEventListener('click', () => modal.classList.remove('open'));
        document.getElementById('th-live-gas-cfg').addEventListener('click', openGasConfigModal);
        document.getElementById('th-live-refresh').addEventListener('click', () => fetchLiveSubmissions(false));
        document.getElementById('th-live-date').addEventListener('change', () => fetchLiveSubmissions(false));
        document.getElementById('th-view-cards').addEventListener('click', () => { hubState.liveViewMode = 'cards'; renderTeacherLiveModal(); });
        document.getElementById('th-view-matrix').addEventListener('click', () => { hubState.liveViewMode = 'matrix'; renderTeacherLiveModal(); });
        document.getElementById('th-filter-fail').addEventListener('click', () => { hubState.liveFilterOnlyFail = !hubState.liveFilterOnlyFail; renderTeacherLiveModal(); });
        document.getElementById('th-live-apply').addEventListener('click', applyLiveSubmissionsToLesson);
    }

    function openTeacherLiveModal() {
        ensureTeacherLiveModal();
        document.getElementById('th-live-modal').classList.add('open');
        fetchLiveSubmissions(false);
    }

    async function fetchLiveSubmissions(silent) {
        if (silent && hubState.liveLoading) return;
        syncRuntimeClassIdFromDom();
        const gasUrl = getGasUrl();
        if (!gasUrl) {
            hubState.liveError = 'Chưa dán link Web App (TeamHub.gs). Bấm "⚙️ Link Sheet" góc trên phải để cấu hình.';
            if (!silent) renderTeacherLiveModal();
            return;
        }

        const dateInput = document.getElementById('th-live-date');
        const dateVal = dateInput ? dateInput.value : getTodayIso();
        const url = `${gasUrl}?action=list&lessonKey=${encodeURIComponent(hubState.lessonKey)}&classId=${encodeURIComponent(hubState.classId)}&date=${encodeURIComponent(dateVal)}&_t=${Date.now()}`;

        hubState.liveLoading = true;
        if (!silent) renderTeacherLiveModal();

        let dataChanged = false;
        try {
            const res = await fetch(url);
            const json = await res.json();
            if (json && json.status === 'success') {
                const nextItems = Array.isArray(json.items) ? json.items : [];
                const nextFp = nextItems.map(it => `${it.clientId}:${it.submittedAt}:${it.score}`).join('|');
                dataChanged = nextFp !== hubState.liveFingerprint;
                const prevLen = hubState.liveItems.length;
                hubState.liveItems = nextItems;
                hubState.liveFingerprint = nextFp;
                hubState.liveError = '';
                if (silent && dataChanged && nextItems.length > prevLen && prevLen >= 0 && hubState.runtimeInitialized) {
                    if (nextItems.length > 0 && prevLen > 0) {
                        notify(`📡 Có bài nộp mới (${nextItems.length} Tổ/Máy đã nộp)!`, 'info');
                    }
                }
            } else {
                hubState.liveError = (json && json.message) || 'Không đọc được dữ liệu từ Google Sheet.';
                dataChanged = true;
            }
        } catch (err) {
            hubState.liveError = `Lỗi kết nối: ${err.message}`;
            dataChanged = true;
        } finally {
            hubState.liveLoading = false;
            loadIgnoredClientIds();
            const activeCount = getActiveLiveItems().length;
            const countEl = document.getElementById('th-live-count');
            if (countEl) countEl.textContent = String(activeCount);
            if (!silent || dataChanged) {
                renderTeacherLiveModal();
            }
            if (dataChanged && hubState.runtimeCfg && typeof hubState.runtimeCfg.onLiveUpdated === 'function') {
                hubState.runtimeCfg.onLiveUpdated(getActiveLiveItems());
            }
        }
    }

    function extractItemTeamName(it) {
        if (!it) return '';
        if (it.teamName && /^Tổ\s*\d+/i.test(String(it.teamName).trim())) {
            return String(it.teamName).trim();
        }
        if (Array.isArray(it.details) && it.details.length > 0 && it.details[0] && it.details[0].teamName) {
            return String(it.details[0].teamName).trim();
        }
        if (/^Tổ\s*\d+/i.test(String(it.stationName || '').trim())) {
            return String(it.stationName).trim();
        }
        const m = String(it.stationName || '').match(/(Tổ\s*\d+)/i);
        return m ? m[1] : '';
    }

    function extractItemSummaryMetric(it) {
        if (!it) return '';
        if (it.summaryMetric) return String(it.summaryMetric);
        if (Array.isArray(it.details) && it.details.length > 0 && it.details[0] && it.details[0].summaryMetric) {
            return String(it.details[0].summaryMetric);
        }
        return `${it.passedCount || 0}/${it.totalCount || 0} bước ✅`;
    }

    function computeTeamRollups(items) {
        const byTeam = new Map();
        (items || []).forEach(it => {
            const tName = extractItemTeamName(it);
            if (!tName) return;
            const normKey = tName.toLowerCase();
            if (!byTeam.has(normKey)) {
                byTeam.set(normKey, { name: tName, pcCount: 0, passCount: 0, sumScore: 0, avgScore: 0 });
            }
            const bucket = byTeam.get(normKey);
            bucket.pcCount += 1;
            if (it.pass) bucket.passCount += 1;
            bucket.sumScore += (Number(it.score) || 0);
        });
        const list = Array.from(byTeam.values()).map(b => {
            b.avgScore = b.pcCount > 0 ? Math.round((b.sumScore / b.pcCount) / 5) * 5 : 0;
            return b;
        });
        list.sort((a, b) => a.name.localeCompare(b.name, 'vi', { numeric: true }));
        return list;
    }

    function renderTeacherLiveModal() {
        const contentEl = document.getElementById('th-live-content');
        const statsEl = document.getElementById('th-live-stats');
        const metaEl = document.getElementById('th-live-meta');
        const inspEl = document.getElementById('th-live-inspector');
        if (!contentEl) return;

        if (metaEl) metaEl.textContent = `Lớp ${String(hubState.classId).replace('_', '/')} • ${hubState.lessonKey}`;

        loadIgnoredClientIds();
        const rawAll = hubState.liveItems || [];
        const all = getActiveLiveItems();
        const ignoredCount = rawAll.length - all.length;
        const passAllCount = all.filter(it => it.pass).length;
        const needHelpCount = all.length - passAllCount;

        const countEl = document.getElementById('th-live-count');
        if (countEl) countEl.textContent = String(all.length);

        if (statsEl) {
            statsEl.innerHTML = `
                <span class="th-stat-pill">👥 Nhóm đang làm/nộp: ${all.length}</span>
                <span class="th-stat-pill" style="background:#dcfce7;color:#166534;">✅ Đạt hết: ${passAllCount}</span>
                <span class="th-stat-pill" style="background:#fef3c7;color:#92400e;">⚠️ Cần hỗ trợ: ${needHelpCount}</span>
                ${ignoredCount > 0 ? `<button type="button" id="th-restore-ignored" class="th-btn-sm" style="background:#f1f5f9;color:#475569;">🙈 Đã bỏ qua: ${ignoredCount} · Hiện lại</button>` : ''}
            `;
            document.getElementById('th-restore-ignored')?.addEventListener('click', () => {
                hubState.ignoredClientIds.clear();
                saveIgnoredClientIds();
                renderTeacherLiveModal();
                notify('👁️ Đã khôi phục hiển thị toàn bộ các nhóm đã bỏ qua!', 'info');
            });
        }

        const useMatrix = hubState.liveViewMode === 'matrix' || (hubState.liveViewMode === 'auto' && all.length > 9);
        document.getElementById('th-view-cards')?.classList.toggle('active', !useMatrix);
        document.getElementById('th-view-matrix')?.classList.toggle('active', useMatrix);
        document.getElementById('th-filter-fail')?.classList.toggle('active', hubState.liveFilterOnlyFail);

        // Inspector chi tiết 1 tổ/máy
        if (inspEl) {
            const target = all.find(it => it.clientId === hubState.liveInspectClientId);
            if (!target) {
                inspEl.innerHTML = '';
            } else {
                const tTeam = extractItemTeamName(target);
                const visibleDetails = (target.details || []).filter(d => d && d.id !== 'meta_0');
                const rulesHtml = visibleDetails.map(d => `
                    <div style="padding:6px 8px;border-radius:8px;background:${d.pass ? '#f0fdf4' : '#fef2f2'};border:1.5px solid ${d.pass ? '#86efac' : '#fca5a5'};margin-bottom:6px;">
                        <div style="font-weight:900;font-size:0.86rem;color:${d.pass ? '#166534' : '#991b1b'};">
                            ${d.pass ? '✅' : '❌'} ${esc(d.label)} (${d.score || 0} Xu)${d.student ? ` · 👤 ${esc(d.student)}` : ''}${d.fileName ? ` • 📎 ${esc(d.fileName)}` : ''}
                        </div>
                        ${(d.rules || []).map(r => `<div style="font-size:0.8rem;color:#334155;margin-top:2px;">• ${esc(r)}</div>`).join('')}
                    </div>
                `).join('');

                const slidesHtml = (target.slidesPreview || []).length > 0
                    ? `<div class="th-preview-grid">${target.slidesPreview.map(sl => `
                        <div class="th-preview-slide">
                            <div style="font-weight:900;color:#1e3a8a;">Trang ${sl.page} · 🖼️ ${sl.images || 0} ảnh · ${sl.lines || 0} dòng</div>
                            <div style="color:#334155;margin-top:3px;">${esc(sl.text || '(Trống)')}</div>
                        </div>
                    `).join('')}</div>`
                    : `<div style="font-size:0.82rem;color:#64748b;margin-top:6px;">(Không có dữ liệu xem trước trang chiếu)</div>`;

                inspEl.innerHTML = `
                    <div class="th-inspect-box">
                        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                            <strong style="color:#1e3a8a;font-size:1rem;">🔍 Chi tiết: ${esc(target.stationName)}${tTeam ? ` · ${esc(tTeam)}` : ''} (${esc(target.members.join(', '))})</strong>
                            <button type="button" class="th-btn-sm" id="th-close-inspect">Đóng soi</button>
                        </div>
                        ${rulesHtml}
                        <div style="font-weight:900;font-size:0.86rem;color:#0f172a;margin-top:8px;">📄 Nội dung trích xuất từ bài làm trên máy học sinh:</div>
                        ${slidesHtml}
                    </div>
                `;
                document.getElementById('th-close-inspect').addEventListener('click', () => {
                    hubState.liveInspectClientId = null;
                    renderTeacherLiveModal();
                });
            }
        }

        if (hubState.liveError) {
            contentEl.innerHTML = `<div style="background:#fef2f2;border:2px solid #fca5a5;color:#991b1b;padding:14px;border-radius:14px;font-weight:800;">${esc(hubState.liveError)}</div>`;
            return;
        }
        if (hubState.liveLoading && all.length === 0) {
            contentEl.innerHTML = `<div style="text-align:center;padding:30px;font-weight:800;color:#475569;">⏳ Đang tải danh sách bài nộp...</div>`;
            return;
        }

        const filtered = hubState.liveFilterOnlyFail ? all.filter(it => !it.pass) : all;
        if (filtered.length === 0) {
            contentEl.innerHTML = `<div style="text-align:center;padding:32px;background:#ffffff;border:2px dashed #cbd5e1;border-radius:16px;font-weight:800;color:#64748b;">Chưa có máy nào gửi tiến độ cho Lớp ${esc(String(hubState.classId).replace('_', '/'))} hôm nay.</div>`;
            return;
        }

        const rollups = computeTeamRollups(all);
        const standingsHtml = rollups.length > 0
            ? `<div class="th-team-standings-strip">
                ${rollups.map(r => `
                    <div class="th-team-stand-card">
                        <div>
                            <div style="font-size:1.1rem;font-weight:900;color:#ffd84d;">🚩 ${esc(r.name)}</div>
                            <div style="font-size:0.78rem;font-weight:800;color:#cbd5e1;">${r.passCount}/${r.pcCount} nhóm xong</div>
                        </div>
                        <div style="text-align:right;">
                            <div style="font-size:1.35rem;font-weight:900;color:#4ade80;">+${r.avgScore}</div>
                            <div style="font-size:0.72rem;font-weight:800;color:#94a3b8;">Xu TB</div>
                        </div>
                    </div>
                `).join('')}
               </div>`
            : '';

        if (useMatrix) {
            contentEl.innerHTML = standingsHtml + `
                <table class="th-matrix-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Tổ · Nhóm HS</th>
                            <th>Thành viên đầy đủ</th>
                            <th>Kết quả</th>
                            <th>Điểm</th>
                            <th>Giờ gửi</th>
                            <th>Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${filtered.map((it, idx) => {
                            const tTeam = extractItemTeamName(it);
                            const metric = extractItemSummaryMetric(it);
                            const realDetails = (it.details || []).filter(d => d && d.id !== 'meta_0');
                            return `
                            <tr>
                                <td>${idx + 1}</td>
                                <td>${tTeam ? `<span style="background:#fef3c7;color:#92400e;padding:2px 7px;border-radius:999px;font-size:0.76rem;font-weight:900;">🚩 ${esc(tTeam)}</span> ` : ''}<b>👥 ${esc(it.stationName)}</b></td>
                                <td>${esc(it.members.join(', '))}</td>
                                <td>
                                    <div style="font-weight:900;color:#1e3a8a;margin-bottom:3px;">${esc(metric)}</div>
                                    <div class="th-stage-pills">
                                        ${realDetails.map((d, i) => `<span class="th-sp ${d.done ? (d.pass ? 'pass' : 'fail') : ''}">B${i + 1} ${d.done ? (d.pass ? '✓' : '✗') : '·'}</span>`).join('')}
                                    </div>
                                </td>
                                <td style="color:#ea580c;font-weight:900;font-size:1rem;">${it.score} Xu</td>
                                <td>${esc(it.displayTime)}</td>
                                <td style="white-space:nowrap;">
                                    <button type="button" class="th-btn-sm primary th-btn-inspect" data-cid="${esc(it.clientId)}">👁️ Soi</button>
                                    <button type="button" class="th-btn-sm th-btn-ignore" data-cid="${esc(it.clientId)}" title="Bỏ qua dòng này (máy hư đổi nhóm hoặc HS chọn nhầm tên)">🙈</button>
                                </td>
                            </tr>`;
                        }).join('')}
                    </tbody>
                </table>
            `;
        } else {
            contentEl.innerHTML = standingsHtml + `
                <div class="th-cards-grid">
                    ${filtered.map(it => {
                        const tTeam = extractItemTeamName(it);
                        const metric = extractItemSummaryMetric(it);
                        const realDetails = (it.details || []).filter(d => d && d.id !== 'meta_0');
                        return `
                        <div class="th-live-card ${it.pass ? 'pass' : 'fail'}">
                            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;">
                                <strong style="font-size:1.02rem;color:#14213d;line-height:1.3;">${tTeam ? `<span style="color:#b45309;">🚩 ${esc(tTeam)}</span> · ` : ''}👥 ${esc(it.stationName)}</strong>
                                <span style="font-weight:900;color:#ea580c;font-size:1.08rem;white-space:nowrap;">${it.score} Xu</span>
                            </div>
                            <div style="font-size:0.84rem;font-weight:800;color:#475569;">👤 ${esc(it.members.join(', ') || 'Chưa ghi tên')}</div>
                            <div class="th-live-metric-hero">${esc(metric)}</div>
                            <div class="th-stage-pills">
                                ${realDetails.map((d, i) => `<span class="th-sp ${d.done ? (d.pass ? 'pass' : 'fail') : ''}">Bước ${i + 1} ${d.done ? (d.pass ? '✅' : '❌') : '⏳'}</span>`).join('')}
                            </div>
                            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-top:4px;">
                                <span style="font-size:0.76rem;color:#64748b;font-weight:700;">🕒 ${esc(it.displayTime)}</span>
                                <div style="display:flex;gap:5px;">
                                    <button type="button" class="th-btn-sm th-btn-ignore" data-cid="${esc(it.clientId)}" title="Bỏ qua dòng này khỏi điểm TB của Tổ (dùng khi máy hỏng đổi nhóm hoặc HS chọn nhầm tên)">🙈 Bỏ qua</button>
                                    <button type="button" class="th-btn-sm primary th-btn-inspect" data-cid="${esc(it.clientId)}">👁️ Soi</button>
                                </div>
                            </div>
                        </div>`;
                    }).join('')}
                </div>
            `;
        }

        contentEl.querySelectorAll('.th-btn-inspect').forEach(btn => {
            btn.addEventListener('click', () => {
                hubState.liveInspectClientId = btn.dataset.cid;
                renderTeacherLiveModal();
            });
        });

        contentEl.querySelectorAll('.th-btn-ignore').forEach(btn => {
            btn.addEventListener('click', () => {
                const cid = btn.dataset.cid;
                if (!cid) return;
                hubState.ignoredClientIds.add(cid);
                if (hubState.liveInspectClientId === cid) hubState.liveInspectClientId = null;
                saveIgnoredClientIds();
                renderTeacherLiveModal();
                notify('🙈 Đã bỏ qua dòng này khỏi điểm TB của Tổ! (Có thể bấm "Hiện lại" ở thanh trên)', 'info');
            });
        });
    }

    function applyLiveSubmissionsToLesson() {
        const activeItems = getActiveLiveItems();
        if (!activeItems || activeItems.length === 0) {
            notify('⚠️ Chưa có bài nộp hợp lệ nào để nạp!', 'warn');
            return;
        }
        if (hubState.runtimeCfg && typeof hubState.runtimeCfg.onApplySubmissions === 'function') {
            hubState.runtimeCfg.onApplySubmissions(activeItems, { openLeaderboard: true });
            document.getElementById('th-live-modal')?.classList.remove('open');
        }
    }

    function buildScopedStorageKey(basePrefix, classId) {
        const prefix = String(basePrefix || 'bgtieu_hoc_lesson_').replace(/_+$/, '');
        const safeCls = String(classId || '4_1').replace(/[^a-zA-Z0-9_-]/g, '-');
        if (hubState.role === 'team') {
            const safeGrp = String(hubState.clientId || hubState.stationName || 'group').replace(/[^a-zA-Z0-9_-]/g, '-');
            return `${prefix}_${safeCls}_grp_${safeGrp}_state`;
        }
        if (hubState.role === 'teacher') {
            return `${prefix}_${safeCls}_teacher_state`;
        }
        return `${prefix}_${safeCls}_state`;
    }

    function recordManualOffset(state, teamName, delta) {
        if (!state || !teamName || !delta) return;
        state.manualOffsetByStation = state.manualOffsetByStation || {};
        const key = String(teamName || '').trim().toLowerCase();
        if (!key) return;
        state.manualOffsetByStation[key] = (Number(state.manualOffsetByStation[key]) || 0) + Number(delta);
    }

    function applyLiveSubmissions(state, items, opts = {}) {
        if (!state || !Array.isArray(items) || items.length === 0) return [];
        state.appliedLiveByClient = state.appliedLiveByClient || {};
        state.appliedLiveByTeam = state.appliedLiveByTeam || {};
        state.manualOffsetByStation = state.manualOffsetByStation || {};
        state.studentTeamMap = state.studentTeamMap || {};
        state.students = Array.isArray(state.students) ? state.students : [];
        state.doneStudents = Array.isArray(state.doneStudents) ? state.doneStudents : [];
        state.logs = Array.isArray(state.logs) ? state.logs : [];
        state.teams = Array.isArray(state.teams) ? state.teams : [];

        // 1. Gộp điểm công bằng về các Tổ (Tổ 1..6) theo trung bình cộng điểm các Máy thuộc Tổ đó
        //    (Bảo toàn 100% điểm Khởi động/Củng cố trên TV và điểm phạt ồn manualOffset, KHÔNG xóa danh sách Tổ thành 35 thẻ Máy!)
        const rollups = computeTeamRollups(items);
        if (rollups.length > 0) {
            rollups.forEach(r => {
                const key = r.name.toLowerCase();
                const prevApplied = Number(state.appliedLiveByTeam[key]) || 0;
                let team = state.teams.find(t => String(t.name || '').trim().toLowerCase() === key);
                if (!team) {
                    const nextId = state.teams.reduce((m, t) => Math.max(m, t.id || 0), 0) + 1;
                    team = { id: nextId, name: r.name, score: Number(state.startingScore) || 1000 };
                    state.teams.push(team);
                }
                team.score = Math.max(0, (Number(team.score) || 0) - prevApplied + r.avgScore);
                state.appliedLiveByTeam[key] = r.avgScore;
            });
        } else {
            // Fallback hiếm gặp nếu các máy tự đặt tên nhóm không gắn Tổ 1..6
            const baseScore = Number(state.startingScore) || 1000;
            state.teams = items.map((it, idx) => {
                const key = String(it.stationName || '').trim().toLowerCase();
                const manualOffset = Number(state.manualOffsetByStation[key]) || 0;
                const liveScore = Number(it.score) || 0;
                return {
                    id: idx + 1,
                    name: it.stationName,
                    score: Math.max(0, baseScore + liveScore + manualOffset)
                };
            });
        }

        // 2. Xóa các dòng log Live cũ của các máy này trước khi cập nhật bản mới nhất
        const logTags = new Set(items.map(it => `[Live:${it.clientId}]`));
        state.logs = state.logs.filter(l => !logTags.has(l.liveTag));

        const stageLabel = opts.stageLabel || 'Thu bài Phòng máy (Live)';
        const defaultItemLabel = opts.defaultItemLabel || 'Thực hành trên máy';

        // 3. Ghi nhận đầy đủ TT27 / Nhật ký cho TẤT CẢ các bạn ngồi chung trên từng máy!
        items.forEach(it => {
            const tTeam = extractItemTeamName(it);
            const teamDisplay = tTeam ? `${tTeam} (${it.stationName})` : it.stationName;
            const members = (Array.isArray(it.members) && it.members.length > 0)
                ? it.members.map(m => String(m || '').trim()).filter(Boolean)
                : [`Đại diện ${it.stationName}`];

            const realDetails = Array.isArray(it.details)
                ? it.details.filter(d => d && d.id !== 'meta_0' && d.done)
                : [];
            const metricSummary = extractItemSummaryMetric(it);
            const stationTt27 = it.pass
                ? 'T'
                : ((Number(it.passedCount) || 0) > 0 || (Number(it.score) || 0) > 0 ? 'H' : (realDetails.length > 0 ? 'C' : 'H'));

            const liveTag = `[Live:${it.clientId}]`;
            const activityText = realDetails.length > 0
                ? realDetails.map(d => `${d.pass ? '✓' : '✗'} ${d.label || defaultItemLabel}`).join('; ')
                : `${defaultItemLabel} (${metricSummary})`;

            members.forEach(memberName => {
                if (!memberName.startsWith('Đại diện ')) {
                    const hasAlready = state.students.some(s => (typeof s === 'string' ? s : (s && (s.displayName || s.name))) === memberName);
                    if (!hasAlready) state.students.push(memberName);
                    if (!state.doneStudents.includes(memberName)) state.doneStudents.push(memberName);
                    state.studentTeamMap[memberName] = teamDisplay;
                }
                state.logs.push({
                    time: it.displayTime || new Date().toLocaleTimeString('vi-VN'),
                    stage: stageLabel,
                    teamName: tTeam || it.stationName,
                    studentName: memberName,
                    content: activityText,
                    result: it.pass ? `Đạt (${metricSummary})` : `Đang làm / Cần rèn thêm (${metricSummary})`,
                    deltaScore: Number(it.score) || 0,
                    tt27: stationTt27,
                    liveTag
                });
            });
        });

        if (!opts.silent) {
            notify(`⚡ Đã gộp điểm ${items.length} nhóm vào Bảng Vàng các Tổ & cập nhật TT27 cho học sinh!`, 'ok');
        }
        if (typeof opts.onAfterApply === 'function') {
            opts.onAfterApply(items, opts);
        }
        return items;
    }

    function mountStandaloneStudent(cfg = {}) {
        injectStyles();
        hubState.role = 'team';
        hubState.cameFromStudentPortal = true;
        hubState.runtimeCfg = cfg;
        hubState.lessonKey = cfg.lessonKey || 'LESSON';
        hubState.lessonTitle = cfg.lessonTitle || document.title;
        hubState.classId = cfg.classId || '4_1';
        hubState.teamName = cfg.teamName || 'Tổ 1';
        hubState.members = Array.isArray(cfg.members) ? cfg.members.slice() : [];
        hubState.pcNumber = '';
        hubState.stationName = buildGroupStationName(hubState.teamName, hubState.members);
        hubState.stationType = 'group';
        hubState.clientId = buildDeterministicGroupId(hubState.teamName, hubState.members, hubState.clientId);
        if (cfg.storagePrefix) {
            hubState.storagePrefix = cfg.storagePrefix;
            purgeStaleLessonStorage(cfg.storagePrefix);
        }
        hubState.runtimeInitialized = true;
        bindHiddenEmergencyShortcut();
        return {
            clientId: hubState.clientId,
            stationName: hubState.stationName,
            teamName: hubState.teamName
        };
    }

    /* ================= API PUBLIC ================= */
    window.TeamHub = {
        mountSetup,
        mountStandaloneStudent,
        readSetupProfile,
        getGasUrl,
        isTeacherUnlocked,
        buildGroupStationName,
        buildDeterministicGroupId,
        fetchCloudStationProgress,
        buildStorageKey: buildScopedStorageKey,
        recordManualOffset,
        applyLiveSubmissions,
        getRole: () => hubState.role,
        getTeachingMode: () => (hubState.role === 'teacher' ? 'lab' : 'tv'),
        isLabMode: () => hubState.role === 'teacher',
        isPracticeDemoActive: () => hubState.role === 'teacher' && !!hubState.practiceDemoActive,
        setPracticeDemoActive,
        publishActiveRoom: publishActiveRoomToPortal,
        closePortalRoom,
        getLiveItems: () => [...getActiveLiveItems()],
        getStationProfile: () => ({
            role: hubState.role,
            clientId: hubState.clientId,
            pcNumber: hubState.pcNumber,
            stationName: hubState.stationName,
            stationType: hubState.stationType,
            teamName: hubState.teamName,
            members: [...hubState.members]
        }),
        initRuntime(cfg) {
            hubState.runtimeCfg = cfg || {};
            hubState.lessonKey = cfg.lessonKey || hubState.lessonKey || 'LESSON';
            if (cfg.lessonTitle) hubState.lessonTitle = cfg.lessonTitle;
            if (cfg.hasStudentPage !== undefined) hubState.hasStudentPage = !!cfg.hasStudentPage;
            hubState.classId = cfg.classId || hubState.classId || '4_1';
            if (cfg.storagePrefix) {
                hubState.storagePrefix = cfg.storagePrefix;
                if (hubState.role === 'team') purgeStaleLessonStorage(cfg.storagePrefix);
            }
            hubState.runtimeInitialized = true;

            if (hubState.role === 'legacy') return;
            if (hubState.role === 'team') initTeamRuntimeUI(cfg);
            else if (hubState.role === 'teacher') initTeacherRuntimeUI(cfg);
        },
        refreshProgress: refreshStationProgress,
        scheduleAutoSync,
        applyStudentShell,
        submitWork: submitStationWork,
        openLiveModal: openTeacherLiveModal
    };
})(window, document);
