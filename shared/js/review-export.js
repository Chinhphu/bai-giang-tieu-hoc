/**
 * =========================================================================
 * REVIEW-EXPORT.JS - BẢNG VÀNG (SLIDE 6), RÀ SOÁT TT27/SMAS (SLIDE 7) & CSV
 * =========================================================================
 * Dùng chung cho 100% tiết học toàn repo (Khối 1 - Khối 5).
 * Hỗ trợ:
 *  - Slide 6: Bảng vàng xếp hạng dọc chuẩn đồng hạng (window.calculateRankings).
 *  - Slide 7: Chỉnh điểm Tổ/Máy (tự ghi nhận manualOffset vào TeamHub), lọc/tìm HS,
 *    chỉnh mức TT27 (T/H/C/Chưa), sửa nhận xét SMAS, tính lại theo Nhật ký.
 *  - Xuất CSV Multi-Section UTF-8 BOM & đồng bộ Drive qua shared/js/core.js.
 *  - Hỗ trợ demonConfig độc quyền Khối 5 (lọc Phe Quỷ khỏi bảng Loài Người & xuất bảng riêng).
 * =========================================================================
 */
(function (window, document) {
    'use strict';

    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    function escHtml(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    function playClick() {
        if (window.SFX && typeof window.SFX.click === 'function') {
            window.SFX.click();
        }
    }

    function defaultNotify(msg, type = 'info') {
        if (typeof window.showToast === 'function') window.showToast(msg, type);
        else if (typeof window.toast === 'function') window.toast(msg);
        else console.log(`[ReviewExport:${type}]`, msg);
    }

    function computeRankingsSafe(teams) {
        if (typeof window.calculateRankings === 'function') {
            return window.calculateRankings(teams || []);
        }
        const sorted = (teams || []).slice().sort((a, b) => (Number(b.score) || 0) - (Number(a.score) || 0));
        return sorted.map((t, i) => ({
            rank: i + 1,
            isShared: false,
            name: t.name,
            score: Number(t.score) || 0,
            medal: i === 0 ? '🥇' : (i === 1 ? '🥈' : (i === 2 ? '🥉' : '⭐')),
            csvMedal: `Hạng ${i + 1}`,
            badgeText: `Hạng ${i + 1}`,
            title: i === 0 ? 'QUÁN QUÂN' : 'HOÀN THÀNH',
            themeClass: `rank-${Math.min(6, i + 1)}`
        }));
    }

    function defaultSmasForTt27(tt27) {
        if (tt27 === 'T') {
            return 'Hoàn thành tốt các nhiệm vụ thực hành và tương tác tích cực tại lớp.';
        }
        if (tt27 === 'C') {
            return 'Cần rèn thêm thao tác thực hành trên máy tính và chú ý hướng dẫn của giáo viên.';
        }
        if (tt27 === 'H') {
            return 'Hoàn thành nhiệm vụ học tập tại lớp theo hướng dẫn.';
        }
        return 'Có tham gia hoạt động học tập tại lớp (chưa trực tiếp thao tác trên máy).';
    }

    function defaultDemonRows(state) {
        const demons = Array.isArray(state.demons) ? state.demons : [];
        if (demons.length === 0) {
            return [{ 'Ghi chú': 'Không có học sinh nào trong Phe Quỷ ở tiết học này' }];
        }
        return demons.map((d, idx) => {
            const isSlime = d.status === 'slime';
            const tt27 = (isSlime || (Number(d.score) || 0) < 800) ? 'C' : 'H';
            const smas = isSlime
                ? `Vi phạm kỷ luật giờ học (${d.violations || 0} lỗi), điểm rớt sàn và hóa Slime Câm Lặng. Cần phối hợp GVCN và phụ huynh rèn ý thức nghiêm túc.`
                : `Thuộc nhóm theo dõi kỷ luật Phe Quỷ (Còn ${d.score} Xu, ${d.violations || 0} lỗi). Cần tập trung thực hành, hạn chế nói chuyện riêng.`;
            return {
                'STT': idx + 1,
                'Họ và Tên': d.name,
                'Điểm Cá Nhân Còn Lại': d.score,
                'Số Lỗi Vi Phạm': d.violations || 0,
                'Trạng Thái': isSlime ? 'Slime Câm Lặng (Nổ tung)' : 'Đang theo dõi',
                'Xếp Loại TT27': tt27,
                'Nhận Xét Nghiêm Khắc (Gửi GVCN/PH)': smas
            };
        });
    }

    function injectReviewStyles() {
        if (document.getElementById('re-shared-styles')) return;
        const st = document.createElement('style');
        st.id = 're-shared-styles';
        st.textContent = `
            .review-section-card, .review-panel { background:#fff; border:2.5px solid #cbd5e1; border-radius:18px; padding:18px 20px; margin-bottom:16px; box-shadow:0 4px 14px rgba(15,23,42,.06); text-align:left; }
            .review-panel-head { display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:10px; }
            .review-panel-head h3 { margin:0; font-size:1.08rem; font-weight:900; color:#0f172a; }
            .review-stats-pill { display:inline-flex; align-items:center; padding:4px 12px; border-radius:999px; background:#dbeafe; color:#1e40af; font-weight:900; font-size:.86rem; }
            .review-toolbar { display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:12px; }
            .review-search { flex:1; min-width:210px; padding:8px 12px; border:2px solid #cbd5e1; border-radius:10px; font-size:.94rem; font-weight:700; color:#0f172a; }
            .review-table-wrap { width:100%; overflow-x:auto; max-height:52vh; overflow-y:auto; border:1.5px solid #e2e8f0; border-radius:12px; }
            #reviewTeamsGrid { display:grid; grid-template-columns:repeat(auto-fill, minmax(175px, 1fr)); gap:10px; margin-top:10px; }
            .review-team-box { display:flex; align-items:center; justify-content:space-between; gap:8px; background:#f8fafc; border:2px solid #cbd5e1; border-radius:12px; padding:8px 10px; font-weight:800; }
            .review-team-box label { font-size:.9rem; color:#1e293b; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
            .review-team-box input { width:78px; padding:4px 8px; border:2px solid #0284c7; border-radius:8px; font-weight:900; font-size:1rem; text-align:center; color:#0f172a; }
            .review-filter-btn { padding:7px 14px; border-radius:999px; border:2px solid #cbd5e1; background:#fff; color:#334155; font-weight:800; cursor:pointer; }
            .review-filter-btn.active { background:#14213d; color:#ffd84d; border-color:#14213d; }
            .review-table { width:100%; border-collapse:collapse; font-size:.92rem; }
            .review-table th { position:sticky; top:0; background:#f1f5f9; color:#334155; font-weight:900; padding:10px 8px; border-bottom:2px solid #cbd5e1; text-align:left; z-index:2; }
            .review-table td { padding:8px; border-bottom:1px solid #e2e8f0; vertical-align:middle; }
            .tt27-pills { display:flex; gap:4px; flex-wrap:nowrap; }
            .tt27-pill { padding:4px 9px; border-radius:8px; border:1.5px solid #cbd5e1; background:#fff; color:#475569; font-weight:900; font-size:.82rem; cursor:pointer; }
            .tt27-pill.active-T { background:#16a34a; color:#fff; border-color:#15803d; }
            .tt27-pill.active-H { background:#0284c7; color:#fff; border-color:#0369a1; }
            .tt27-pill.active-C { background:#dc2626; color:#fff; border-color:#b91c1c; }
            .tt27-pill.active-N { background:#64748b; color:#fff; border-color:#475569; }
            .smas-edit-input { width:100%; min-width:220px; padding:6px 10px; border:1.5px solid #cbd5e1; border-radius:8px; font-family:inherit; font-size:.86rem; font-weight:600; color:#0f172a; box-sizing:border-box; }
            #re-review-overlay { position:fixed; inset:0; background:rgba(15,23,42,.72); z-index:99998; display:none; align-items:flex-start; justify-content:center; padding:20px; overflow-y:auto; }
            #re-review-overlay.open { display:flex; }
            .re-overlay-card { width:100%; max-width:1120px; background:#f8fafc; border-radius:22px; padding:22px 24px; box-shadow:0 24px 60px rgba(0,0,0,.45); border:3px solid #14213d; margin:auto; }
            .re-overlay-head { display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; margin-bottom:14px; }
            .re-overlay-head h2 { margin:0; font-size:1.35rem; font-weight:900; color:#14213d; }
            .re-overlay-btn { padding:10px 16px; border-radius:12px; border:0; font-weight:900; font-size:.95rem; cursor:pointer; }
            .re-overlay-btn.close { background:#e2e8f0; color:#0f172a; }
            .re-overlay-btn.export { background:#16a34a; color:#fff; }
        `;
        document.head.appendChild(st);
    }

    function createController(cfg = {}) {
        injectReviewStyles();
        const getState = typeof cfg.getState === 'function' ? cfg.getState : () => ({});
        const saveState = typeof cfg.saveState === 'function' ? cfg.saveState : () => {};
        const renderTeamsSidebar = typeof cfg.renderTeamsSidebar === 'function' ? cfg.renderTeamsSidebar : () => {};
        const notify = typeof cfg.onNotify === 'function' ? cfg.onNotify : defaultNotify;
        const getSmas = typeof cfg.getDefaultSmasForTt27 === 'function' ? cfg.getDefaultSmasForTt27 : defaultSmasForTt27;
        const isTeamMode = typeof cfg.isTeamStationMode === 'function'
            ? cfg.isTeamStationMode
            : () => !!(window.TeamHub && typeof window.TeamHub.getRole === 'function' && window.TeamHub.getRole() === 'team');

        let reviewFilterMode = 'all';

        function normalizeStudentName(item) {
            if (typeof item === 'string') return item;
            if (item && typeof item === 'object') return item.displayName || item.name || item.hoTen || '';
            return '';
        }

        function normalizeLogEntry(l) {
            if (!l || typeof l !== 'object') return null;
            return {
                time: l.time || '',
                stage: l.stage || l.activity || l.action || '',
                teamName: l.teamName || l.team || '',
                studentName: l.studentName || l.student || '',
                content: l.content || l.action || '',
                result: l.result || '',
                deltaScore: l.deltaScore !== undefined ? l.deltaScore : (l.delta !== undefined ? l.delta : 0),
                tt27: l.tt27 || (String(l.result || '').match(/đúng|đạt|tốt|hoàn thành|xuất sắc/i) ? 'T' : '')
            };
        }

        function computeStudentEvaluations() {
            const state = getState() || {};
            const doneSet = new Set(state.doneStudents || []);
            const overrides = state.studentOverrides || {};
            const teamMap = state.studentTeamMap || {};
            const teamsList = Array.isArray(state.teams) ? state.teams : [];
            const excludeDemons = !!(cfg.demonConfig && cfg.demonConfig.excludeDemons);
            const demonSet = excludeDemons
                ? new Set((state.demons || []).map(d => (typeof d === 'string' ? d : d.name)))
                : new Set();
            const normLogs = (state.logs || []).map(normalizeLogEntry).filter(Boolean);

            return (state.students || [])
                .map(raw => {
                    const name = normalizeStudentName(raw);
                    const objActions = (raw && typeof raw === 'object' && Array.isArray(raw.actions)) ? raw.actions : [];
                    let objTeam = '';
                    if (raw && typeof raw === 'object' && raw.team !== undefined && raw.team !== null) {
                        const foundTeam = teamsList.find(t => t.id === raw.team) || teamsList[raw.team];
                        if (foundTeam && foundTeam.name) objTeam = foundTeam.name;
                    }
                    return { name, objActions, objTeam };
                })
                .filter(entry => entry.name && !demonSet.has(entry.name))
                .map((entry, idx) => {
                    const name = entry.name;
                    const sLogs = normLogs.filter(l => l.studentName === name);
                    const totalTurns = Math.max(sLogs.length, entry.objActions.length);
                    const autoTt27 = sLogs.some(l => l.tt27 === 'T') ? 'T'
                        : (sLogs.some(l => l.tt27 === 'C') ? 'C'
                            : (doneSet.has(name) || totalTurns > 0 ? 'H' : 'Chưa phát biểu'));
                    const ov = overrides[name] || {};
                    const tt27 = ov.tt27 || autoTt27;
                    const smas = (ov.smas !== undefined && ov.smas !== '') ? ov.smas : getSmas(tt27);
                    const activities = Array.from(new Set([
                        ...sLogs.map(l => l.content || l.stage),
                        ...entry.objActions
                    ].filter(Boolean)));
                    return {
                        idx: idx + 1,
                        name,
                        teamName: teamMap[name] || entry.objTeam || (sLogs[0] && sLogs[0].teamName) || '',
                        turns: totalTurns,
                        activities,
                        tt27,
                        smas,
                        isOverridden: !!(ov.tt27 || (ov.smas !== undefined && ov.smas !== ''))
                    };
                });
        }

        function renderLeaderboard() {
            const state = getState() || {};
            const ranked = computeRankingsSafe(state.teams || []);
            const topOnes = ranked.filter(r => r.rank === 1);
            const bannerEl = document.getElementById('winnerBanner');
            if (bannerEl) {
                if (topOnes.length > 1) {
                    bannerEl.textContent = `🏆 ĐỒNG QUÁN QUÂN: ${topOnes.map(t => t.name).join(' & ')} (CÙNG ĐẠT ${topOnes[0].score} XU)! 🏆`;
                } else if (topOnes.length === 1) {
                    bannerEl.textContent = `🏆 QUÁN QUÂN TIẾT HỌC: ${topOnes[0].name} (${topOnes[0].score} XU)! 🏆`;
                } else {
                    bannerEl.textContent = '🏆 BẢNG VÀNG VINH DANH CÁC TỔ 🏆';
                }
            }

            const listEl = document.getElementById('leaderboardList');
            if (listEl) {
                listEl.innerHTML = ranked.map(r => `
                    <div class="rank-card ${r.themeClass}">
                        <div class="rank-left">
                            <span class="rank-medal">${r.medal}</span>
                            <span class="rank-badge">${r.badgeText}</span>
                        </div>
                        <div class="rank-mid">
                            <div class="rank-team-name">${escHtml(r.name)}</div>
                            <div class="rank-title">${escHtml(r.title)}</div>
                        </div>
                        <div class="rank-right">${r.score}<span class="rank-unit">XU</span></div>
                    </div>`).join('');
            }

            const btnExport = document.getElementById('btn-slide6-export');
            if (btnExport) {
                btnExport.textContent = isTeamMode()
                    ? '🚀 Nộp Kết Quả Về Giáo Viên'
                    : '📥 Xuất CSV Báo Cáo & Lưu Drive';
            }

            if (window.SFX && typeof window.SFX.win === 'function') window.SFX.win();
            if (window.confetti) window.confetti({ particleCount: 90, spread: 100 });
        }

        function renderReviewSlide() {
            const state = getState() || {};
            const teamsGrid = document.getElementById('reviewTeamsGrid');
            if (teamsGrid) {
                teamsGrid.innerHTML = (state.teams || []).map((t, idx) => `
                    <div class="review-team-box">
                        <label for="rev-team-${idx}">🛡️ ${escHtml(t.name)}</label>
                        <input id="rev-team-${idx}" type="number" min="0" value="${t.score}" onchange="updateReviewTeamScore(${idx}, this.value)">
                    </div>`).join('');
            }

            const evals = computeStudentEvaluations();
            const activeCount = evals.filter(e => e.turns > 0 || e.tt27 !== 'Chưa phát biểu').length;
            const statsEl = document.getElementById('reviewStudentStats');
            if (statsEl) statsEl.textContent = `${activeCount}/${evals.length} em có thực hành/đánh giá`;

            document.querySelectorAll('.review-filter-btn[data-rfilter]').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.rfilter === reviewFilterMode);
            });

            const q = (document.getElementById('reviewSearchInput')?.value || '').trim().toLowerCase();
            const filtered = evals.filter(ev => {
                if (q && !ev.name.toLowerCase().includes(q) && !ev.teamName.toLowerCase().includes(q)) return false;
                if (reviewFilterMode === 'active') return ev.turns > 0 || ev.tt27 !== 'Chưa phát biểu';
                if (reviewFilterMode === 'idle') return ev.turns === 0 && ev.tt27 === 'Chưa phát biểu';
                return true;
            });

            const tbody = document.getElementById('reviewStudentsTbody');
            if (!tbody) return;
            if (filtered.length === 0) {
                tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:24px;color:#64748b;font-weight:800;">Không có học sinh nào khớp bộ lọc.</td></tr>';
                return;
            }

            tbody.innerHTML = filtered.map(ev => {
                const subInfo = [
                    ev.teamName ? `🛡️ ${escHtml(ev.teamName)}` : '',
                    ev.activities.length > 0 ? escHtml(ev.activities.join(', ')) : ''
                ].filter(Boolean).join(' · ');
                const encName = encodeURIComponent(ev.name);
                return `
                    <tr>
                        <td style="font-weight:800;color:#64748b;">${ev.idx}</td>
                        <td>
                            <div style="font-weight:900;color:#0f172a;">${escHtml(ev.name)} ${ev.isOverridden ? '<span style="font-size:0.72rem;background:#fef3c7;color:#92400e;padding:1px 6px;border-radius:6px;">Đã sửa</span>' : ''}</div>
                            ${subInfo ? `<div style="font-size:0.78rem;color:#475569;font-weight:700;margin-top:2px;">${subInfo}</div>` : ''}
                        </td>
                        <td style="text-align:center;font-weight:900;">${ev.turns}</td>
                        <td>
                            <div class="tt27-pills">
                                <button type="button" class="tt27-pill ${ev.tt27 === 'T' ? 'active-T' : ''}" onclick="setStudentTt27Override(decodeURIComponent('${encName}'), 'T')">T</button>
                                <button type="button" class="tt27-pill ${ev.tt27 === 'H' ? 'active-H' : ''}" onclick="setStudentTt27Override(decodeURIComponent('${encName}'), 'H')">H</button>
                                <button type="button" class="tt27-pill ${ev.tt27 === 'C' ? 'active-C' : ''}" onclick="setStudentTt27Override(decodeURIComponent('${encName}'), 'C')">C</button>
                                <button type="button" class="tt27-pill ${ev.tt27 === 'Chưa phát biểu' ? 'active-N' : ''}" onclick="setStudentTt27Override(decodeURIComponent('${encName}'), 'Chưa phát biểu')">Chưa</button>
                            </div>
                        </td>
                        <td>
                            <input class="smas-edit-input" type="text" value="${escHtml(ev.smas).replace(/"/g, '&quot;')}" onchange="setStudentSmasOverride(decodeURIComponent('${encName}'), this.value)">
                        </td>
                    </tr>`;
            }).join('');
        }

        function setReviewFilter(mode) {
            reviewFilterMode = mode || 'all';
            renderReviewSlide();
        }

        function updateReviewTeamScore(idx, rawVal) {
            const state = getState() || {};
            const parsed = Number(rawVal);
            if (!Number.isNaN(parsed) && parsed >= 0 && state.teams && state.teams[idx]) {
                const prevScore = Number(state.teams[idx].score) || 0;
                const nextScore = Math.round(parsed);
                state.teams[idx].score = nextScore;
                if (window.TeamHub && typeof window.TeamHub.recordManualOffset === 'function') {
                    window.TeamHub.recordManualOffset(state, state.teams[idx].name, nextScore - prevScore);
                }
                renderTeamsSidebar();
                saveState();
                notify(`✅ Đã cập nhật điểm ${state.teams[idx].name}: ${nextScore} Xu`, 'ok');
            }
        }

        function setStudentTt27Override(name, tt27) {
            const state = getState() || {};
            state.studentOverrides = state.studentOverrides || {};
            const prev = state.studentOverrides[name] || {};
            const prevAutoSmas = prev.tt27 ? getSmas(prev.tt27) : null;
            const keepCustomSmas = prev.smas && prev.smas !== prevAutoSmas;
            state.studentOverrides[name] = {
                tt27,
                smas: keepCustomSmas ? prev.smas : getSmas(tt27)
            };
            playClick();
            renderReviewSlide();
            saveState();
        }

        function setStudentSmasOverride(name, smasText) {
            const state = getState() || {};
            state.studentOverrides = state.studentOverrides || {};
            const cur = state.studentOverrides[name] || {};
            const evalRow = computeStudentEvaluations().find(e => e.name === name);
            state.studentOverrides[name] = {
                tt27: cur.tt27 || (evalRow ? evalRow.tt27 : 'Chưa phát biểu'),
                smas: String(smasText || '').trim()
            };
            saveState();
            notify(`💾 Đã lưu nhận xét cho ${name}`, 'ok');
        }

        function resetAllStudentOverrides() {
            if (!window.confirm('Khôi phục toàn bộ xếp loại TT27 và nhận xét SMAS theo Nhật ký tự động?')) return;
            const state = getState() || {};
            state.studentOverrides = {};
            renderReviewSlide();
            saveState();
            notify('🔄 Đã tính lại toàn bộ theo Nhật ký!', 'ok');
        }

        function exportLessonCsv() {
            const state = getState() || {};
            const ranked = computeRankingsSafe(state.teams || []);
            const rankRows = ranked.map(r => ({
                'Thứ Hạng': `Hạng ${r.rank}`,
                'Đồng Hạng': r.isShared ? 'Có (Đồng điểm)' : 'Không',
                'Tổ Thi Đua': r.name,
                'Điểm Tổng Kết': r.score,
                'Danh Hiệu': r.title,
                'Huy Chương': r.csvMedal
            }));

            const logs = (Array.isArray(state.logs) ? state.logs : []).map(normalizeLogEntry).filter(Boolean);
            const logRows = logs.length > 0 ? logs.map((l, i) => ({
                'STT': i + 1,
                'Thời Gian': l.time,
                'Hoạt Động': l.stage,
                'Tổ / Nhóm': l.teamName,
                'Học Sinh': l.studentName,
                'Nội Dung': l.content,
                'Kết Quả': l.result,
                'Biến Động Điểm': l.deltaScore
            })) : [{ 'Ghi chú': 'Chưa phát sinh lượt thi đấu nào' }];

            const studentRows = computeStudentEvaluations().map(ev => ({
                'STT': ev.idx,
                'Họ và Tên': ev.name,
                'Tổ': ev.teamName || '',
                'Số Lượt Tham Gia': ev.turns,
                'Hoạt Động Đã Tham Gia': ev.activities.length > 0 ? ev.activities.join(' | ') : 'Chưa phát sinh lượt',
                'Xếp Loại TT27': ev.tt27,
                'Nhận Xét SMAS': ev.smas
            }));

            const secCfg = cfg.csvSections || {};
            const sections = [
                {
                    title: secCfg.rankTitle || (state.isDemonMode ? 'PHẦN 1: BẢNG XẾP HẠNG CÁC TỔ LOÀI NGƯỜI' : 'PHẦN 1: BẢNG XẾP HẠNG TỔ'),
                    data: rankRows
                },
                {
                    title: secCfg.logTitle || 'PHẦN 2: NHẬT KÝ HOẠT ĐỘNG TIẾT HỌC',
                    data: logRows
                },
                {
                    title: secCfg.studentTitle || 'PHẦN 3: ĐÁNH GIÁ HỌC SINH (TT27 / SMAS)',
                    data: studentRows
                }
            ];

            if (cfg.demonConfig) {
                const demons = Array.isArray(state.demons) ? state.demons : [];
                if (state.isDemonMode || demons.length > 0) {
                    const demonRows = typeof cfg.demonConfig.buildRows === 'function'
                        ? cfg.demonConfig.buildRows(state)
                        : defaultDemonRows(state);
                    sections.push({
                        title: cfg.demonConfig.sectionTitle || 'PHẦN 4: THEO DÕI HÀNH VI & KỶ LUẬT (PHE QUỶ)',
                        data: demonRows
                    });
                }
            }

            const fileName = (window.LessonExport && typeof window.LessonExport.buildFileName === 'function')
                ? window.LessonExport.buildFileName({
                    grade: cfg.grade || '4',
                    classId: state.classId || '4_1',
                    lesson: cfg.lessonNo || '14'
                })
                : `KetQua_TinHoc_${cfg.grade || '4'}_Tiet_${cfg.lessonNo || '14'}.csv`;

            if (typeof window.uploadCsvToDrive === 'function') {
                window.uploadCsvToDrive(sections, fileName);
            } else {
                notify('⚠️ Không tìm thấy hàm uploadCsvToDrive từ core.js!', 'warn');
            }
        }

        const controller = {
            computeStudentEvaluations,
            renderLeaderboard,
            renderReviewSlide,
            setReviewFilter,
            updateReviewTeamScore,
            setStudentTt27Override,
            setStudentSmasOverride,
            resetAllStudentOverrides,
            exportLessonCsv
        };

        if (cfg.bindGlobals !== false) {
            window.renderLeaderboard = renderLeaderboard;
            window.renderReviewSlide = renderReviewSlide;
            window.setReviewFilter = setReviewFilter;
            window.updateReviewTeamScore = updateReviewTeamScore;
            window.setStudentTt27Override = setStudentTt27Override;
            window.setStudentSmasOverride = setStudentSmasOverride;
            window.resetAllStudentOverrides = resetAllStudentOverrides;
            window.exportLessonCsv = exportLessonCsv;
        }

        return controller;
    }

    function mountReviewOverlay(cfg = {}) {
        const controller = createController(cfg);

        function ensureOverlayDom() {
            let ov = document.getElementById('re-review-overlay');
            if (ov) return ov;
            ov = document.createElement('div');
            ov.id = 're-review-overlay';
            ov.innerHTML = `
                <div class="re-overlay-card">
                    <div class="re-overlay-head">
                        <h2>📋 Rà Soát Điểm Các Tổ &amp; Đánh Giá TT27 / SMAS</h2>
                        <div style="display:flex;gap:8px;flex-wrap:wrap;">
                            <button type="button" class="re-overlay-btn export" onclick="exportLessonCsv()">📥 Xuất CSV Chuẩn SMAS &amp; Lưu Drive</button>
                            <button type="button" class="re-overlay-btn close" onclick="closeReviewOverlay()">✖ Quay lại</button>
                        </div>
                    </div>
                    <div class="review-panel">
                        <div class="review-panel-head">
                            <h3>🛡️ 1. Rà soát điểm các tổ (Sửa trực tiếp trước khi xuất CSV)</h3>
                        </div>
                        <div id="reviewTeamsGrid"></div>
                    </div>
                    <div class="review-panel">
                        <div class="review-panel-head">
                            <h3>👩‍🎓 2. Bảng đánh giá Thông tư 27 &amp; Nhận xét SMAS</h3>
                            <span class="review-stats-pill" id="reviewStudentStats">0/0 em</span>
                        </div>
                        <div class="review-toolbar">
                            <input type="text" id="reviewSearchInput" class="review-search" placeholder="🔍 Tìm tên học sinh hoặc tên tổ..." oninput="renderReviewSlide()">
                            <button type="button" class="review-filter-btn active" data-rfilter="all" onclick="setReviewFilter('all')">Tất cả</button>
                            <button type="button" class="review-filter-btn" data-rfilter="active" onclick="setReviewFilter('active')">Đã tham gia</button>
                            <button type="button" class="review-filter-btn" data-rfilter="idle" onclick="setReviewFilter('idle')">Chưa phát biểu</button>
                            <button type="button" class="review-filter-btn" onclick="resetAllStudentOverrides()">↺ Đặt lại đánh giá</button>
                        </div>
                        <div class="review-table-wrap">
                            <table class="review-table">
                                <thead>
                                    <tr>
                                        <th style="width:46px;">STT</th>
                                        <th>Họ và Tên · Tổ / Nhiệm vụ</th>
                                        <th style="width:74px;text-align:center;">Lượt</th>
                                        <th style="width:170px;">Xếp loại TT27</th>
                                        <th>Nhận xét SMAS</th>
                                    </tr>
                                </thead>
                                <tbody id="reviewStudentsTbody"></tbody>
                            </table>
                        </div>
                    </div>
                </div>`;
            ov.addEventListener('click', (e) => { if (e.target === ov) closeReviewOverlay(); });
            document.body.appendChild(ov);
            return ov;
        }

        function openReviewOverlay() {
            const ov = ensureOverlayDom();
            controller.renderReviewSlide();
            ov.classList.add('open');
        }

        function closeReviewOverlay() {
            const ov = document.getElementById('re-review-overlay');
            if (ov) ov.classList.remove('open');
        }

        function injectSummaryTrigger() {
            const actions = document.querySelector('#end-screen .summary-actions');
            if (actions && !document.getElementById('re-btn-open-review')) {
                const btn = document.createElement('button');
                btn.id = 're-btn-open-review';
                btn.type = 'button';
                btn.textContent = '📋 Rà soát TT27 & SMAS';
                btn.style.cssText = 'background:#2563eb;color:#fff;border:0;border-radius:10px;padding:8px 14px;font-weight:800;cursor:pointer;';
                btn.onclick = openReviewOverlay;
                actions.insertBefore(btn, actions.firstChild);
            }
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', injectSummaryTrigger);
        } else {
            injectSummaryTrigger();
        }
        setTimeout(injectSummaryTrigger, 200);

        controller.openReviewOverlay = openReviewOverlay;
        controller.closeReviewOverlay = closeReviewOverlay;
        if (cfg.bindGlobals !== false) {
            window.openReviewOverlay = openReviewOverlay;
            window.closeReviewOverlay = closeReviewOverlay;
        }
        return controller;
    }

    window.ReviewExport = {
        createController,
        mountReviewOverlay,
        computeRankingsSafe,
        defaultSmasForTt27
    };
})(window, document);
