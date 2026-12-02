/**
 * =========================================================================
 * WIDGET TRỰC QUAN SEASON 2 — TIẾT 14 KHỐI 3 (100% OFFLINE)
 * File: season2-widgets.js
 * =========================================================================
 * Render các khung trực quan trong sân khấu Visual Novel:
 * - weather_table: Bảng Dự báo thời tiết Hình 39 SGK tr.32
 * - source_inspector: Thẻ kết quả tìm kiếm Video + Kính Lúp Soi Nguồn (NLS 1.2.CB1a)
 * - ai_chat_bubble: Bot AI "Biết Tuốt" SVG + Khung chat AI (3.A3.1.a)
 * - safe_desktop: Màn hình Desktop giả lập chọn Trình duyệt an toàn (Vận dụng + HSKT)
 * - video_hint: Thẻ gợi ý tài liệu/video Đội cho Giáo viên
 */
(function initSeason2Widgets(window) {
    'use strict';

    function esc(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function getBotAiSvg(mood) {
        const isSmug = mood !== 'busted';
        const eyeColor = isSmug ? '#38bdf8' : '#f87171';
        const mouthPath = isSmug
            ? 'M82 114 Q100 126 118 114'
            : 'M84 122 Q100 110 116 122';
        return `
        <svg viewBox="0 0 200 200" style="width:130px;height:130px;filter:drop-shadow(0 8px 16px rgba(15,23,42,0.45));" aria-hidden="true">
            <defs>
                <linearGradient id="botBodyGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#3b82f6"/>
                    <stop offset="100%" stop-color="#1e1b4b"/>
                </linearGradient>
                <linearGradient id="botVisorGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#0f172a"/>
                    <stop offset="100%" stop-color="#1e293b"/>
                </linearGradient>
            </defs>
            <!-- Ăng-ten tia sét -->
            <line x1="100" y1="36" x2="100" y2="16" stroke="#facc15" stroke-width="5" stroke-linecap="round"/>
            <polygon points="102,6 92,20 100,20 96,32 110,16 101,16" fill="#fde047"/>
            <!-- Tai nghe 2 bên -->
            <rect x="28" y="76" width="16" height="48" rx="8" fill="#6366f1" stroke="#c7d2fe" stroke-width="2.5"/>
            <rect x="156" y="76" width="16" height="48" rx="8" fill="#6366f1" stroke="#c7d2fe" stroke-width="2.5"/>
            <!-- Đầu Robot -->
            <rect x="42" y="38" width="116" height="108" rx="28" fill="url(#botBodyGrad)" stroke="#93c5fd" stroke-width="3.5"/>
            <!-- Màn hình mặt -->
            <rect x="56" y="56" width="88" height="74" rx="18" fill="url(#botVisorGrad)" stroke="#38bdf8" stroke-width="2"/>
            <!-- Mắt LED -->
            <circle cx="80" cy="86" r="10" fill="${eyeColor}"/>
            <circle cx="120" cy="86" r="10" fill="${eyeColor}"/>
            <circle cx="77" cy="83" r="3.5" fill="#ffffff"/>
            <circle cx="117" cy="83" r="3.5" fill="#ffffff"/>
            <!-- Miệng LED -->
            <path d="${mouthPath}" stroke="${eyeColor}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
            <!-- Thân dưới -->
            <rect x="66" y="148" width="68" height="36" rx="14" fill="#1e293b" stroke="#60a5fa" stroke-width="2.5"/>
            <text x="100" y="171" text-anchor="middle" fill="#fde047" font-size="14" font-weight="900" font-family="Quicksand, sans-serif">AI BOT</text>
        </svg>`;
    }

    function renderWidget(widget, stateContext) {
        if (!widget || !widget.type) return '';

        if (widget.type === 'weather_table') {
            const rows = (widget.data || []).map(item => {
                const isHl = item.day === widget.highlightDay;
                return `
                <div class="s2-weather-row ${isHl ? 'highlight' : ''}">
                    <div class="s2-w-day">${esc(item.day)}</div>
                    <div class="s2-w-icon">${esc(item.icon)}</div>
                    <div class="s2-w-temp">${esc(item.temp)}</div>
                    <div class="s2-w-desc">${esc(item.desc)}</div>
                </div>`;
            }).join('');
            return `
            <div class="s2-widget-card s2-weather-card">
                <div class="s2-widget-hdr">🌦️ BẢNG DỰ BÁO THỜI TIẾT TUẦN TỚI (HÌNH 39 — SGK TR.32)</div>
                <div class="s2-weather-list">${rows}</div>
            </div>`;
        }

        if (widget.type === 'source_inspector') {
            const cards = (widget.videos || []).map((v, idx) => `
                <div class="s2-video-card">
                    <div class="s2-video-thumb">${esc(v.thumb || '🎬')}</div>
                    <div class="s2-video-meta">
                        <div class="s2-video-title">${idx + 1}. ${esc(v.title)}</div>
                        <div class="s2-video-channel">🔍 Nguồn: <strong>${esc(v.channel)}</strong></div>
                        <div class="s2-video-desc">${esc(v.desc)}</div>
                    </div>
                </div>
            `).join('');
            return `
            <div class="s2-widget-card s2-source-card">
                <div class="s2-widget-hdr">🔍 KÍNH LÚP SOI NGUỒN — KẾT QUẢ TÌM KIẾM</div>
                <div class="s2-video-list">${cards}</div>
            </div>`;
        }

        if (widget.type === 'ai_chat_bubble') {
            const mood = stateContext && stateContext.stagePhase === 'feedback' && stateContext.lastCorrect ? 'busted' : 'smug';
            return `
            <div class="s2-widget-card s2-ai-card">
                <div class="s2-ai-bot-wrap">
                    ${getBotAiSvg(mood)}
                </div>
                <div class="s2-ai-chat-box">
                    <div class="s2-ai-badge">⚡ TRẢ LỜI TRONG 0.5 GIÂY • BOT AI "BIẾT TUỐT"</div>
                    <div class="s2-ai-msg">"${esc(widget.botQuote || 'Tớ dịch xong rồi! Tin tớ đi, tớ không bao giờ sai đâu!')}"</div>
                    ${widget.warningNote ? `<div class="s2-ai-note">💡 ${esc(widget.warningNote)}</div>` : ''}
                </div>
            </div>`;
        }

        if (widget.type === 'safe_desktop') {
            const icons = (widget.icons || []).map(ic => `
                <div class="s2-desk-icon ${ic.danger ? 'danger' : ''}">
                    <div class="s2-desk-emoji">${esc(ic.emoji)}</div>
                    <div class="s2-desk-label">${esc(ic.label)}</div>
                </div>
            `).join('');
            return `
            <div class="s2-widget-card s2-desktop-card">
                <div class="s2-widget-hdr">🖥️ MÀN HÌNH MÁY TÍNH — CHỌN BIỂU TƯỢNG AN TOÀN</div>
                <div class="s2-desktop-grid">${icons}</div>
            </div>`;
        }

        if (widget.type === 'video_hint') {
            return `
            <div class="s2-widget-card s2-hint-card">
                <div class="s2-widget-hdr">📁 THƯ MỤC MÁY TÍNH VS 🌐 INTERNET</div>
                <div class="s2-compare-grid">
                    <div class="s2-cmp-box local">
                        <div style="font-size:2.2rem;">💻</div>
                        <div style="font-weight:900;">Trong máy tính</div>
                        <div style="font-size:0.88rem;opacity:0.9;">Không có video thắt khăn quàng đỏ</div>
                    </div>
                    <div class="s2-cmp-box net">
                        <div style="font-size:2.2rem;">🌐</div>
                        <div style="font-weight:900;">Trên Internet</div>
                        <div style="font-size:0.88rem;opacity:0.9;">Có video & bài hát Đội (xin phép người lớn)</div>
                    </div>
                </div>
            </div>`;
        }

        return '';
    }

    window.S2_WIDGETS = {
        renderWidget: renderWidget,
        getBotAiSvg: getBotAiSvg
    };
})(window);
