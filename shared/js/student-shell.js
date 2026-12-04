/**
 * =========================================================================
 * STUDENT-SHELL.JS - BỘ KHUNG ĐỘC LẬP CHO TRANG HỌC SINH (hoc-sinh.html)
 * =========================================================================
 * Kiến trúc V3 (Tách biệt 100% Role Học sinh khỏi Giáo viên):
 *  - Chỉ nạp trên hoc-sinh.html: KHÔNG chứa bất kỳ giao diện/đáp án/công cụ GV nào.
 *  - Định danh 2 tầng chuẩn Phòng máy:
 *      + Tầng 1 (Cố định theo PC vật lý): Máy 01 .. Máy 35 (chống ghi đè dòng Sheet)
 *      + Tầng 2 (Theo ca học & lớp): Tổ 1..6 + Thẻ tên 1 chạm của các bạn ngồi máy
 *  - Hỗ trợ 2 kiểu sân khấu chuẩn:
 *      + 'full-focus'   : Sân chơi rộng cho Game Chuột / Bàn phím / Trắc nghiệm / Truyện
 *      + 'split-screen' : Cột đơn gọn (~580px) để chia đôi màn hình (Win + Mũi tên trái)
 *                         cạnh Microsoft Word / PowerPoint / Paint.
 *  - Tích hợp sẵn tiện ích: Khóa chống bấm đúp tải tệp (4s), Dải hướng dẫn Downloads,
 *    Checklist có ô tick tự lưu LocalStorage, và Auto-Sync qua TeamHub.
 * =========================================================================
 */
(function (window, document) {
    'use strict';

    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    const LS_PC_STATION_KEY = 'bgtieu_hoc_teamhub_pc_station_v1';
    const LS_STUDENT_PROGRESS_PREFIX = 'bgtieu_hoc_st_v3_';

    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function getTodayIso() {
        const d = new Date();
        const pad = n => String(n).padStart(2, '0');
        return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    }

    function injectStudentShellStyles() {
        if (document.getElementById('ss-v3-styles')) return;
        const st = document.createElement('style');
        st.id = 'ss-v3-styles';
        st.textContent = `
            *, *::before, *::after { box-sizing: border-box; }
            html, body {
                margin: 0;
                padding: 0;
                min-height: 100vh;
                height: auto !important;
                overflow-y: auto !important;
                font-family: 'Be Vietnam Pro', 'Quicksand', 'Nunito', system-ui, sans-serif;
                background: #f1f5f9;
                color: #0f172a;
            }
            button, input, select { font-family: inherit; }
            button { cursor: pointer; border: 0; }
            button:disabled { opacity: 0.5; cursor: not-allowed; }

            /* Topbar 48px */
            #ss-topbar {
                position: sticky;
                top: 0;
                left: 0;
                right: 0;
                min-height: 48px;
                background: #14213d;
                color: #ffffff;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                padding: 6px 12px;
                z-index: 9000;
                box-shadow: 0 3px 10px rgba(15, 23, 42, 0.22);
                flex-wrap: wrap;
            }
            .ss-tb-left, .ss-tb-right {
                display: flex;
                align-items: center;
                gap: 6px;
                min-width: 0;
                flex-wrap: wrap;
            }
            .ss-badge-pc {
                background: rgba(255, 216, 77, 0.16);
                color: #ffd84d;
                border: 1.5px solid rgba(255, 216, 77, 0.45);
                padding: 3px 9px;
                border-radius: 999px;
                font-size: 0.8rem;
                font-weight: 900;
                white-space: nowrap;
            }
            .ss-badge-members {
                font-size: 0.8rem;
                font-weight: 800;
                color: #cbd5e1;
                max-width: 240px;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .ss-btn-edit-who {
                background: rgba(255, 255, 255, 0.14);
                color: #f8fafc;
                border-radius: 8px;
                padding: 3px 8px;
                font-size: 0.74rem;
                font-weight: 800;
            }
            .ss-btn-edit-who:hover { background: rgba(255, 255, 255, 0.24); }
            .ss-prog-pill {
                background: rgba(56, 189, 248, 0.18);
                color: #bae6fd;
                border: 1px solid rgba(56, 189, 248, 0.35);
                padding: 3px 10px;
                border-radius: 999px;
                font-size: 0.8rem;
                font-weight: 900;
                white-space: nowrap;
            }
            .ss-sync-pill {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                font-size: 0.78rem;
                font-weight: 800;
                padding: 4px 10px;
                border-radius: 999px;
                background: rgba(255, 255, 255, 0.12);
                color: #f8fafc;
                white-space: nowrap;
            }
            .ss-sync-pill.ok { background: rgba(22, 163, 74, 0.28); color: #bbf7d0; }
            .ss-sync-pill.pending { background: rgba(245, 158, 11, 0.28); color: #fde68a; }
            .ss-sync-dot {
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background: #22c55e;
                display: inline-block;
            }
            .ss-sync-pill.pending .ss-sync-dot { background: #f97316; }

            /* Stage Container */
            #ss-stage-wrap {
                width: 100%;
                margin: 0 auto;
                padding: 14px 12px 44px;
            }
            #ss-stage-wrap.layout-split { max-width: 590px; }
            #ss-stage-wrap.layout-full { max-width: 1020px; }

            /* Entry Gate Overlay (2-touch student entry) */
            #ss-entry-gate {
                position: fixed;
                inset: 0;
                background: radial-gradient(circle at 20% 15%, #e0f2fe 0%, #f1f5f9 60%, #fef3c7 100%);
                z-index: 9500;
                display: flex;
                align-items: flex-start;
                justify-content: center;
                padding: 18px 14px 40px;
                overflow-y: auto;
            }
            .ss-gate-card {
                width: 100%;
                max-width: 720px;
                background: #ffffff;
                border: 3.5px solid #14213d;
                border-radius: 26px;
                padding: 22px 22px 24px;
                box-shadow: 0 20px 50px rgba(20, 33, 61, 0.16);
                margin: auto;
            }
            .ss-gate-head {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                flex-wrap: wrap;
                padding-bottom: 12px;
                border-bottom: 2px dashed #cbd5e1;
                margin-bottom: 14px;
            }
            .ss-pc-box {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                background: #eff6ff;
                border: 2px solid #60a5fa;
                border-radius: 12px;
                padding: 6px 10px;
                font-weight: 900;
                font-size: 0.9rem;
                color: #1e3a8a;
            }
            .ss-step-label {
                font-size: 0.96rem;
                font-weight: 900;
                color: #0f172a;
                margin: 12px 0 8px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                flex-wrap: wrap;
            }
            .ss-team-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
                gap: 8px;
            }
            .ss-team-pill {
                padding: 11px 8px;
                border-radius: 14px;
                border: 2.5px solid #cbd5e1;
                background: #f8fafc;
                font-weight: 900;
                font-size: 0.98rem;
                color: #1e293b;
                text-align: center;
                transition: all 0.12s ease;
            }
            .ss-team-pill:hover { border-color: #3b82f6; background: #eff6ff; }
            .ss-team-pill.active {
                background: #14213d;
                border-color: #14213d;
                color: #ffd84d;
                box-shadow: 0 4px 10px rgba(20, 33, 61, 0.22);
            }
            .ss-names-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
                gap: 7px;
                max-height: 250px;
                overflow-y: auto;
                padding: 8px;
                background: #f8fafc;
                border: 2px solid #cbd5e1;
                border-radius: 14px;
            }
            .ss-name-btn {
                display: flex;
                align-items: center;
                gap: 7px;
                padding: 9px 11px;
                border-radius: 11px;
                border: 2px solid #cbd5e1;
                background: #ffffff;
                font-size: 0.9rem;
                font-weight: 800;
                color: #0f172a;
                text-align: left;
            }
            .ss-name-btn:hover { border-color: #60a5fa; }
            .ss-name-btn.picked {
                background: #dcfce7;
                border-color: #16a34a;
                color: #14532d;
            }
            .ss-btn-start {
                margin-top: 16px;
                width: 100%;
                padding: 15px 22px;
                border-radius: 16px;
                background: linear-gradient(135deg, #16a34a, #15803d);
                color: #ffffff;
                font-size: 1.22rem;
                font-weight: 900;
                box-shadow: 0 5px 0 #14532d;
            }

            /* Reusable Student Cards, Checklist & Download Helpers */
            .ss-card {
                background: #ffffff;
                border: 2.5px solid #14213d;
                border-radius: 20px;
                padding: 16px 16px 18px;
                margin-bottom: 14px;
                box-shadow: 0 6px 18px rgba(15, 23, 61, 0.06);
            }
            .ss-split-tip {
                background: #eff6ff;
                border: 1.5px solid #93c5fd;
                color: #1e3a8a;
                border-radius: 12px;
                padding: 8px 12px;
                font-size: 0.84rem;
                font-weight: 800;
                margin-bottom: 12px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
            }
            .ss-dl-guide {
                background: #fffbeb;
                border: 2px solid #fcd34d;
                color: #92400e;
                border-radius: 13px;
                padding: 9px 12px;
                font-size: 0.83rem;
                font-weight: 800;
                line-height: 1.45;
                margin: 10px 0;
            }
            .ss-checklist {
                display: flex;
                flex-direction: column;
                gap: 8px;
                margin: 10px 0 12px;
            }
            .ss-check-item {
                display: flex;
                align-items: flex-start;
                gap: 10px;
                padding: 10px 12px;
                border-radius: 13px;
                border: 2px solid #cbd5e1;
                background: #f8fafc;
                cursor: pointer;
                font-size: 0.96rem;
                font-weight: 800;
                line-height: 1.45;
                color: #1e293b;
                user-select: none;
            }
            .ss-check-item.checked {
                background: #f0fdf4;
                border-color: #22c55e;
                color: #14532d;
            }
            .ss-check-box {
                width: 22px;
                height: 22px;
                border-radius: 6px;
                border: 2.5px solid #64748b;
                background: #ffffff;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                font-size: 0.85rem;
                flex-shrink: 0;
                margin-top: 1px;
            }
            .ss-check-item.checked .ss-check-box {
                background: #16a34a;
                border-color: #16a34a;
                color: #ffffff;
            }
            .ss-dl-btn {
                width: 100%;
                padding: 12px 16px;
                border-radius: 14px;
                background: linear-gradient(135deg, #2563eb, #1d4ed8);
                color: #ffffff;
                font-size: 1rem;
                font-weight: 900;
                box-shadow: 0 4px 0 #1e3a8a;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
            }
            .ss-dl-btn.downloaded {
                background: #dcfce7;
                color: #166534;
                border: 2px solid #86efac;
                box-shadow: none;
            }
            .ss-redownload-link {
                display: inline-block;
                margin-top: 6px;
                font-size: 0.8rem;
                font-weight: 800;
                color: #2563eb;
                background: transparent;
                text-decoration: underline;
                padding: 2px 4px;
            }
        `;
        document.head.appendChild(st);
    }

    const shellState = {
        cfg: null,
        lessonKey: 'LESSON',
        lessonTitle: '',
        classId: '4_1',
        pcNumber: 'Máy 01',
        teamName: 'Tổ 1',
        members: [],
        allClassStudents: [],
        started: false
    };

    function readSavedPcMeta() {
        try {
            const raw = JSON.parse(localStorage.getItem(LS_PC_STATION_KEY) || 'null');
            if (raw) {
                return {
                    pcNumber: raw.pcNumber || (/^Máy\s+\d+/i.test(raw.stationName || '') ? raw.stationName : 'Máy 01'),
                    teamName: raw.teamName || 'Tổ 1'
                };
            }
        } catch (_) {}
        return { pcNumber: 'Máy 01', teamName: 'Tổ 1' };
    }

    function loadSavedSessionProfile(lessonKey, classId) {
        try {
            const raw = JSON.parse(localStorage.getItem('bgtieu_hoc_teamhub_profile_' + lessonKey) || 'null');
            if (raw && raw.date === getTodayIso() && raw.classId === classId && Array.isArray(raw.members) && raw.members.length > 0) {
                return raw;
            }
        } catch (_) {}
        return null;
    }

    function saveSessionProfile() {
        try {
            localStorage.setItem(LS_PC_STATION_KEY, JSON.stringify({
                pcNumber: shellState.pcNumber,
                stationName: shellState.pcNumber,
                stationType: 'machine',
                teamName: shellState.teamName,
                updatedAt: new Date().toISOString()
            }));
            localStorage.setItem('bgtieu_hoc_teamhub_profile_' + shellState.lessonKey, JSON.stringify({
                date: getTodayIso(),
                classId: shellState.classId,
                pcNumber: shellState.pcNumber,
                stationName: shellState.pcNumber,
                teamName: shellState.teamName,
                members: shellState.members
            }));
        } catch (_) {}
    }

    function loadStudentsForClass(classId) {
        if (typeof window.getClassStudents === 'function') {
            return window.getClassStudents(classId, classId) || [];
        }
        return [];
    }

    function renderEntryGate(forceOpen) {
        let gate = document.getElementById('ss-entry-gate');
        if (!gate) {
            gate = document.createElement('div');
            gate.id = 'ss-entry-gate';
            document.body.appendChild(gate);
        }
        gate.style.display = 'flex';

        const pcs = Array.from({ length: 35 }, (_, i) => `Máy ${String(i + 1).padStart(2, '0')}`);
        const teams = Array.from({ length: 6 }, (_, i) => `Tổ ${i + 1}`);
        shellState.allClassStudents = loadStudentsForClass(shellState.classId);

        gate.innerHTML = `
            <div class="ss-gate-card">
                <div class="ss-gate-head">
                    <div class="ss-pc-box">
                        <span>🖥️ Số máy:</span>
                        <select id="ssGatePcSel" style="border:0;background:transparent;font-weight:900;font-size:0.94rem;color:#1d4ed8;outline:none;">
                            ${pcs.map(p => `<option value="${p}" ${shellState.pcNumber === p ? 'selected' : ''}>${p}</option>`).join('')}
                        </select>
                    </div>
                    <div class="ss-pc-box" style="background:#f0fdf4;border-color:#86efac;color:#166534;">
                        <span>🏫 Lớp:</span>
                        <select id="ssGateClassSel" style="border:0;background:transparent;font-weight:900;font-size:0.94rem;color:#15803d;outline:none;">
                            ${typeof window.renderAllClassOptions === 'function' ? window.renderAllClassOptions(shellState.classId) : `<option value="${esc(shellState.classId)}">${esc(shellState.classId.replace('_', '/'))}</option>`}
                        </select>
                    </div>
                </div>

                <h1 style="margin:0 0 4px;font-size:1.35rem;font-weight:900;color:#14213d;">${esc(shellState.lessonTitle)}</h1>

                <div class="ss-step-label">
                    <span>1️⃣ Chạm chọn Tổ của con hôm nay:</span>
                </div>
                <div class="ss-team-grid" id="ssGateTeamGrid">
                    ${teams.map(t => `<button type="button" class="ss-team-pill ${shellState.teamName === t ? 'active' : ''}" data-team="${t}">🚩 ${t}</button>`).join('')}
                </div>

                <div class="ss-step-label" style="margin-top:14px;">
                    <span>2️⃣ Chạm chọn tên các bạn ngồi máy này (<span id="ssPickedCount">${shellState.members.length}</span> bạn):</span>
                    <input id="ssGateNameSearch" type="text" placeholder="🔍 Gõ tên tìm nhanh..." style="padding:6px 10px;border-radius:10px;border:2px solid #cbd5e1;font-size:0.86rem;font-weight:700;width:190px;">
                </div>
                <div class="ss-names-grid" id="ssGateNamesGrid"></div>

                <div style="margin-top:8px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                    <input id="ssGuestInput" type="text" placeholder="Chưa có tên? Gõ họ tên rồi bấm + Thêm..." style="flex:1;min-width:190px;padding:7px 11px;border-radius:10px;border:1.5px solid #cbd5e1;font-size:0.84rem;font-weight:700;">
                    <button type="button" id="ssBtnAddGuest" style="padding:7px 12px;border-radius:10px;background:#e2e8f0;color:#0f172a;font-size:0.82rem;font-weight:900;">+ Thêm tên</button>
                </div>

                <button type="button" class="ss-btn-start" id="ssBtnStartNow">
                    🚀 ${forceOpen && shellState.started ? 'CẬP NHẬT & QUAY LẠI BÀI' : 'VÀO LÀM BÀI NGAY'}
                </button>
            </div>
        `;

        const renderNames = () => {
            const q = String(document.getElementById('ssGateNameSearch')?.value || '').trim().toLowerCase();
            const pickedSet = new Set(shellState.members);
            const countEl = document.getElementById('ssPickedCount');
            if (countEl) countEl.textContent = String(shellState.members.length);

            const mergedNames = Array.from(new Set([...shellState.allClassStudents, ...shellState.members]));
            const filtered = q ? mergedNames.filter(n => n.toLowerCase().includes(q)) : mergedNames;
            const grid = document.getElementById('ssGateNamesGrid');
            if (!grid) return;

            if (!filtered.length) {
                grid.innerHTML = `<div style="grid-column:1/-1;padding:18px;text-align:center;color:#64748b;font-weight:800;">Không tìm thấy tên. Con có thể gõ vào ô bên dưới rồi bấm + Thêm tên nhé!</div>`;
                return;
            }
            grid.innerHTML = filtered.map(name => {
                const picked = pickedSet.has(name);
                return `
                    <button type="button" class="ss-name-btn ${picked ? 'picked' : ''}" data-name="${esc(name)}">
                        <span>${picked ? '✅' : '⬜'}</span>
                        <span style="overflow:hidden;text-overflow:ellipsis;">${esc(name)}</span>
                    </button>
                `;
            }).join('');

            grid.querySelectorAll('.ss-name-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const n = btn.dataset.name;
                    const idx = shellState.members.indexOf(n);
                    if (idx >= 0) shellState.members.splice(idx, 1);
                    else shellState.members.push(n);
                    renderNames();
                });
            });
        };

        document.getElementById('ssGatePcSel').addEventListener('change', e => {
            shellState.pcNumber = e.target.value;
        });

        document.getElementById('ssGateClassSel').addEventListener('change', e => {
            shellState.classId = e.target.value;
            const saved = loadSavedSessionProfile(shellState.lessonKey, shellState.classId);
            shellState.members = saved ? saved.members.slice() : [];
            shellState.allClassStudents = loadStudentsForClass(shellState.classId);
            renderNames();
        });

        document.querySelectorAll('#ssGateTeamGrid .ss-team-pill').forEach(btn => {
            btn.addEventListener('click', () => {
                shellState.teamName = btn.dataset.team;
                document.querySelectorAll('#ssGateTeamGrid .ss-team-pill').forEach(b => {
                    b.classList.toggle('active', b.dataset.team === shellState.teamName);
                });
            });
        });

        document.getElementById('ssGateNameSearch').addEventListener('input', renderNames);
        document.getElementById('ssBtnAddGuest').addEventListener('click', () => {
            const inp = document.getElementById('ssGuestInput');
            const val = String(inp.value || '').trim();
            if (!val) return;
            if (!shellState.members.includes(val)) shellState.members.push(val);
            inp.value = '';
            renderNames();
        });

        document.getElementById('ssBtnStartNow').addEventListener('click', () => {
            if (shellState.members.length === 0) {
                if (typeof window.showToast === 'function') {
                    window.showToast('⚠️ Con chạm chọn tên của mình trước khi vào làm bài nhé!', 'warn');
                }
                return;
            }
            saveSessionProfile();
            gate.style.display = 'none';
            launchStudentWorkspace();
        });

        renderNames();
    }

    function ensureTopbarAndStage() {
        let bar = document.getElementById('ss-topbar');
        if (!bar) {
            bar = document.createElement('div');
            bar.id = 'ss-topbar';
            bar.innerHTML = `
                <div class="ss-tb-left">
                    <span class="ss-badge-pc" id="ssTbStation"></span>
                    <span class="ss-badge-members" id="ssTbMembers"></span>
                    <button type="button" class="ss-btn-edit-who" id="ssBtnEditWho">Đổi tên</button>
                </div>
                <div class="ss-tb-right">
                    <span class="ss-prog-pill" id="ssTbProgress">Đang làm bài</span>
                    <span class="ss-sync-pill" id="ssTbSync">
                        <span class="ss-sync-dot"></span>
                        <span id="ssTbSyncText">☁️ Tự động lưu</span>
                    </span>
                </div>
            `;
            document.body.prepend(bar);
            document.getElementById('ssBtnEditWho').addEventListener('click', () => renderEntryGate(true));
        }

        document.getElementById('ssTbStation').textContent = `🖥️ ${shellState.pcNumber} · 🚩 ${shellState.teamName}`;
        document.getElementById('ssTbMembers').textContent = `👤 ${shellState.members.join(', ')}`;

        let stage = document.getElementById('ss-stage-wrap');
        if (!stage) {
            stage = document.getElementById('studentAppRoot');
            if (!stage) {
                stage = document.createElement('main');
                document.body.appendChild(stage);
            }
            stage.id = 'ss-stage-wrap';
        }
        const isSplit = shellState.cfg && shellState.cfg.layout === 'split-screen';
        stage.className = isSplit ? 'layout-split' : 'layout-full';
        return stage;
    }

    function updateTopbarStatus(syncState, syncText) {
        const progEl = document.getElementById('ssTbProgress');
        if (progEl && shellState.cfg && typeof shellState.cfg.getSummaryMetric === 'function') {
            progEl.textContent = shellState.cfg.getSummaryMetric();
        }
        if (syncState) {
            const pill = document.getElementById('ssTbSync');
            const txt = document.getElementById('ssTbSyncText');
            if (pill && txt) {
                pill.classList.remove('ok', 'pending');
                pill.classList.add(syncState === 'ok' ? 'ok' : 'pending');
                txt.textContent = syncText || (syncState === 'ok' ? '☁️ Đã gửi thầy' : '🟠 Đã lưu máy');
            }
        }
    }

    function launchStudentWorkspace() {
        const stage = ensureTopbarAndStage();
        const cfg = shellState.cfg || {};

        if (window.TeamHub && typeof window.TeamHub.mountStandaloneStudent === 'function') {
            window.TeamHub.mountStandaloneStudent({
                lessonKey: shellState.lessonKey,
                lessonTitle: shellState.lessonTitle,
                lessonPath: cfg.lessonPath || '',
                storagePrefix: cfg.storagePrefix || `${LS_STUDENT_PROGRESS_PREFIX}${shellState.lessonKey}_`,
                classId: shellState.classId,
                pcNumber: shellState.pcNumber,
                teamName: shellState.teamName,
                members: shellState.members,
                activityType: cfg.activityType || 'quiz',
                getStageItems: cfg.getStageItems,
                getTotalScore: cfg.getTotalScore,
                getSummaryMetric: cfg.getSummaryMetric,
                onSyncStatusChange: (st, msg) => updateTopbarStatus(st, msg)
            });
        }

        if (!shellState.started) {
            shellState.started = true;
            if (typeof cfg.onStart === 'function') {
                cfg.onStart({
                    stageEl: stage,
                    classId: shellState.classId,
                    pcNumber: shellState.pcNumber,
                    teamName: shellState.teamName,
                    members: shellState.members.slice(),
                    storageKey: buildProgressStorageKey()
                });
            }
        } else if (typeof cfg.onProfileUpdated === 'function') {
            cfg.onProfileUpdated(getProfile());
        }

        updateTopbarStatus();
    }

    function buildProgressStorageKey() {
        const safeCls = String(shellState.classId || '4_1').replace(/[^a-zA-Z0-9_-]/g, '-');
        const safePc = String(shellState.pcNumber || 'PC').replace(/\s+/g, '');
        return `${LS_STUDENT_PROGRESS_PREFIX}${shellState.lessonKey}_${safeCls}_${safePc}_${getTodayIso()}`;
    }

    function saveProgressData(data) {
        try {
            localStorage.setItem(buildProgressStorageKey(), JSON.stringify({
                ...data,
                __savedAt: new Date().toISOString()
            }));
        } catch (_) {}
    }

    function loadProgressData() {
        try {
            const raw = localStorage.getItem(buildProgressStorageKey());
            return raw ? JSON.parse(raw) : null;
        } catch (_) {
            return null;
        }
    }

    function notifySync(debounceMs = 500) {
        updateTopbarStatus();
        if (window.TeamHub && typeof window.TeamHub.scheduleAutoSync === 'function') {
            window.TeamHub.scheduleAutoSync(debounceMs);
        }
    }

    function bindSafeDownloadButton(btnEl, downloadFn, opts = {}) {
        if (!btnEl || typeof downloadFn !== 'function') return;
        const lockMs = Number(opts.lockMs) || 4000;
        const doneLabel = opts.doneLabel || '✅ Đã tải vào thư mục Downloads';
        const redownloadText = opts.redownloadText || '📥 Tải lại tệp nếu lỡ xóa';

        const trigger = async () => {
            if (btnEl.disabled) return;
            btnEl.disabled = true;
            const prevText = btnEl.innerHTML;
            btnEl.textContent = '⏳ Đang tải về máy...';
            try {
                await downloadFn();
                if (window.SFX && window.SFX.click) window.SFX.click();
                setTimeout(() => {
                    btnEl.disabled = false;
                    btnEl.classList.add('downloaded');
                    btnEl.innerHTML = doneLabel;
                    if (!btnEl.nextElementSibling || !btnEl.nextElementSibling.classList.contains('ss-redownload-link')) {
                        const sub = document.createElement('button');
                        sub.type = 'button';
                        sub.className = 'ss-redownload-link';
                        sub.textContent = redownloadText;
                        sub.addEventListener('click', trigger);
                        btnEl.insertAdjacentElement('afterend', sub);
                    }
                }, lockMs);
            } catch (err) {
                btnEl.disabled = false;
                btnEl.innerHTML = prevText;
                if (typeof window.showToast === 'function') {
                    window.showToast(`❌ Không tải được tệp: ${err.message || err}`, 'bad');
                }
            }
        };

        btnEl.onclick = trigger;
    }

    function renderDownloadGuideHtml(appName = 'Word') {
        return `
            <div class="ss-dl-guide">
                ① Mở tệp góc trên Chrome → bấm nút vàng <b>[Enable Editing]</b> (nếu có)<br>
                ② Làm trong ${esc(appName)} xong bấm <b>[Ctrl + S]</b> để lưu<br>
                ③ Kéo hoặc chọn tệp trong mục <b>[Downloads]</b> vào khung kiểm tra bên dưới
            </div>
        `;
    }

    function getProfile() {
        return {
            classId: shellState.classId,
            pcNumber: shellState.pcNumber,
            teamName: shellState.teamName,
            members: shellState.members.slice(),
            primaryStudent: shellState.members[0] || shellState.pcNumber
        };
    }

    function mount(cfg = {}) {
        injectStudentShellStyles();
        shellState.cfg = cfg;
        shellState.lessonKey = cfg.lessonKey || 'LESSON';
        shellState.lessonTitle = cfg.lessonTitle || document.title;

        const params = new URLSearchParams(window.location.search || '');
        const urlClass = params.get('class');
        shellState.classId = (urlClass && /^[1-5]_\d+$/.test(urlClass.trim()))
            ? urlClass.trim()
            : (cfg.defaultClass || '4_1');

        const pcMeta = readSavedPcMeta();
        shellState.pcNumber = pcMeta.pcNumber;
        shellState.teamName = pcMeta.teamName;

        // Tự động phục hồi phiên đang làm dở trong cùng ca học hôm nay (Silent Crash Recovery)
        const savedProf = loadSavedSessionProfile(shellState.lessonKey, shellState.classId);
        if (savedProf && Array.isArray(savedProf.members) && savedProf.members.length > 0) {
            shellState.pcNumber = savedProf.pcNumber || shellState.pcNumber;
            shellState.teamName = savedProf.teamName || shellState.teamName;
            shellState.members = savedProf.members.slice();
            launchStudentWorkspace();
            if (typeof window.showToast === 'function') {
                window.showToast(`⚡ Đã khôi phục phiên làm bài của ${shellState.pcNumber} (${shellState.teamName})!`, 'ok');
            }
            return;
        }

        renderEntryGate(false);
    }

    window.StudentShell = {
        mount,
        getProfile,
        saveProgress: saveProgressData,
        loadProgress: loadProgressData,
        notifySync,
        updateStatus: updateTopbarStatus,
        bindSafeDownloadButton,
        renderDownloadGuideHtml
    };
})(window, document);
