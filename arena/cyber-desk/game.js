/**
 * =========================================================================
 * BĂNG CHUYỀN ĐÓNG GÓI · MINI FACTORY
 * =========================================================================
 * - 1 màn hình băng chuyền, mỗi lúc chỉ xử lý đúng 1 hộp ở giữa màn hình.
 * - 4 thao tác Tin học Tiểu học: Nháy chuột, Gõ từ ngắn, Nháy đúp, Kéo thả.
 * - 100% Offline-first, mặc định im lặng, báo cáo giáo viên Ctrl + Shift + G & CSV BOM.
 * =========================================================================
 */

(function () {
    'use strict';

    const STORAGE_KEY = 'mini_factory_v1_state';
    const BOXES_PER_SHIFT = 16;

    const TYPING_WORDS = [
        'Home', 'Font', 'Bold', 'Save',
        'Copy', 'Paste', 'Slide', 'Mouse',
        'Enter', 'Shift', 'Click', 'Paint'
    ];

    // ==================== 1. TRẠNG THÁI & LƯU LOCAL ====================
    function createDefaultState() {
        return {
            studentName: 'Giang',
            studentClass: '4',
            soundEnabled: false,
            shiftNumber: 1,
            stars: 0,
            combo: 0,
            maxCombo: 0,
            boxLogs: [] // [{ shift, idx, type, label, durationMs, errors, errorDetail, wpm, accuracy, timestamp }]
        };
    }

    function loadState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return createDefaultState();
            return Object.assign(createDefaultState(), JSON.parse(raw));
        } catch (e) {
            return createDefaultState();
        }
    }

    let state = loadState();
    function saveState() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) { }
    }

    // ==================== 2. ÂM THANH WEB AUDIO (MẶC ĐỊNH TẮT) ====================
    let audioCtx = null;
    function playTone(kind) {
        if (!state.soundEnabled) return;
        try {
            if (!audioCtx) {
                const AC = window.AudioContext || window.webkitAudioContext;
                if (AC) audioCtx = new AC();
            }
            if (!audioCtx) return;
            if (audioCtx.state === 'suspended') audioCtx.resume();
            const now = audioCtx.currentTime;
            if (kind === 'ok') {
                const o = audioCtx.createOscillator();
                const g = audioCtx.createGain();
                o.connect(g);
                g.connect(audioCtx.destination);
                o.type = 'sine';
                o.frequency.setValueAtTime(523.25, now);
                o.frequency.exponentialRampToValueAtTime(880, now + 0.1);
                g.gain.setValueAtTime(0.14, now);
                g.gain.exponentialRampToValueAtTime(0.005, now + 0.14);
                o.start(now);
                o.stop(now + 0.14);
            } else if (kind === 'win') {
                [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
                    const o = audioCtx.createOscillator();
                    const g = audioCtx.createGain();
                    o.connect(g);
                    g.connect(audioCtx.destination);
                    o.type = 'triangle';
                    o.frequency.value = freq;
                    g.gain.setValueAtTime(0.12, now + i * 0.07);
                    g.gain.exponentialRampToValueAtTime(0.005, now + i * 0.07 + 0.35);
                    o.start(now + i * 0.07);
                    o.stop(now + i * 0.07 + 0.35);
                });
            }
        } catch (e) { }
    }

    // ==================== 3. HIỆU ỨNG CONFETTI, TOAST & FLOAT ====================
    let toastTimer = null;
    function showToast(msg) {
        const el = document.getElementById('toast-banner');
        if (!el) return;
        el.textContent = msg;
        el.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
    }

    function spawnFloat(text, x, y) {
        const span = document.createElement('span');
        span.className = 'float-pop';
        span.textContent = text;
        span.style.left = `${x}px`;
        span.style.top = `${y}px`;
        document.body.appendChild(span);
        setTimeout(() => span.remove(), 820);
    }

    function launchConfetti() {
        const canvas = document.getElementById('confetti-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const colors = ['#facc15', '#38bdf8', '#34d399', '#f472b6', '#fb923c'];
        const pieces = Array.from({ length: 65 }, () => ({
            x: Math.random() * canvas.width,
            y: -20 - Math.random() * 120,
            w: 7 + Math.random() * 6,
            h: 5 + Math.random() * 5,
            vx: -2 + Math.random() * 4,
            vy: 3 + Math.random() * 4,
            rot: Math.random() * Math.PI * 2,
            vr: -0.1 + Math.random() * 0.2,
            color: colors[Math.floor(Math.random() * colors.length)]
        }));

        let frames = 0;
        function tick() {
            frames++;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            pieces.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                p.rot += p.vr;
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rot);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                ctx.restore();
            });
            if (frames < 90) requestAnimationFrame(tick);
            else ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
        requestAnimationFrame(tick);
    }

    // ==================== 4. SINH HÀNG ĐỢI HỘP CHO MỖI CA ====================
    function shuffle(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    function generateShiftQueue() {
        const words = shuffle(TYPING_WORDS);
        const list = [];
        for (let i = 0; i < 4; i++) {
            list.push({ type: 'click', label: 'Nút Đỏ' });
            list.push({ type: 'type', word: words[i % words.length], label: words[i % words.length] });
            list.push({ type: 'dblclick', label: 'Sạc Pin Tia Sét' });
            list.push({
                type: 'drag',
                color: i % 2 === 0 ? 'green' : 'yellow',
                label: i % 2 === 0 ? 'Nhãn Xanh' : 'Nhãn Vàng'
            });
        }
        return shuffle(list);
    }

    // ==================== 5. TRẠNG THÁI BĂNG CHUYỀN HIỆN TẠI ====================
    const pkgSlot = document.getElementById('package-slot');
    const beltStripes = document.getElementById('belt-stripes');
    const beltEl = document.getElementById('conveyor-belt');
    const binGreen = document.getElementById('bin-green');
    const binYellow = document.getElementById('bin-yellow');
    const stageOverlay = document.getElementById('stage-overlay');

    let shiftQueue = [];
    let shiftIdx = 0;
    let isShiftActive = false;
    let isTransitioning = false;
    let currentBox = null;
    let currentBoxEl = null;
    let boxArrivedAt = 0;
    let boxErrors = 0;
    let boxErrorNotes = [];

    // Trạng thái riêng cho từng loại hộp
    let typedProgress = '';
    let typeTotalKeys = 0;
    let typeTypos = 0;
    let lastSingleClickTs = 0;
    let singleClickTipTimer = null;

    // Kéo thả Pointer Events
    let dragState = null;

    function setRobotTip(msg, isWarn = false) {
        const bubble = document.getElementById('robot-tip-bubble');
        const txt = document.getElementById('robot-tip-text');
        if (bubble && txt) {
            bubble.classList.toggle('gentle-warn', isWarn);
            txt.textContent = msg;
        }
    }

    function setPromptBanner(icon, text) {
        const el = document.getElementById('action-prompt-pill');
        if (el) {
            el.innerHTML = `<span>${icon}</span><span>${text}</span>`;
        }
    }

    function updateHud() {
        document.getElementById('hud-student-label').textContent =
            `${state.studentName} · Lớp ${state.studentClass} · Ca #${state.shiftNumber}`;
        document.getElementById('hud-progress').textContent = `${shiftIdx} / ${BOXES_PER_SHIFT}`;
        document.getElementById('hud-combo').textContent = `x${state.combo}`;
        document.getElementById('hud-stars').textContent = state.stars;
        document.getElementById('progress-fill').style.width = `${Math.round((shiftIdx / BOXES_PER_SHIFT) * 100)}%`;

        const soundBtn = document.getElementById('btn-sound-toggle');
        soundBtn.textContent = state.soundEnabled ? '🔊 Âm thanh' : '🔇 Im lặng';

        // Đèn dây chuyền theo combo
        beltEl.classList.remove('combo-lv1', 'combo-lv2', 'combo-lv3');
        if (state.combo >= 10) beltEl.classList.add('combo-lv3');
        else if (state.combo >= 6) beltEl.classList.add('combo-lv2');
        else if (state.combo >= 3) beltEl.classList.add('combo-lv1');
    }

    function setBeltMoving(moving) {
        beltStripes.classList.remove('moving', 'moving-fast');
        if (moving) {
            beltStripes.classList.add(state.combo >= 6 ? 'moving-fast' : 'moving');
        }
    }

    function clearHints() {
        document.querySelectorAll('.hint-ring').forEach(el => el.classList.remove('hint-ring'));
    }

    function renderNextBox() {
        clearHints();
        clearTimeout(singleClickTipTimer);

        if (shiftIdx >= shiftQueue.length) {
            finishShift();
            return;
        }

        isTransitioning = false;
        currentBox = shiftQueue[shiftIdx];
        boxErrors = 0;
        boxErrorNotes = [];
        typedProgress = '';
        typeTotalKeys = 0;
        typeTypos = 0;
        lastSingleClickTs = 0;

        const box = document.createElement('div');
        box.className = 'package-box entering';

        if (currentBox.type === 'click') {
            box.classList.add('type-click');
            box.innerHTML = `
                <span class="pkg-badge">HỘP #${shiftIdx + 1} · NHÁY CHUỘT</span>
                <button class="red-seal-btn" id="box-red-btn" type="button">ĐÓNG</button>
                <div class="pkg-sub-hint">Nháy chuột 1 lần vào nút đỏ</div>
            `;
            setPromptBanner('🔴', 'Nháy chuột 1 lần vào nút ĐỎ để đóng nắp hộp!');
            setRobotTip('Di chuột vào đúng nút tròn màu đỏ rồi bấm 1 cái nhé!');
        } else if (currentBox.type === 'type') {
            box.classList.add('type-type');
            box.innerHTML = `
                <span class="pkg-badge">HỘP #${shiftIdx + 1} · GÕ PHÍM</span>
                <div style="font-size:2rem;line-height:1;">🔒</div>
                <div class="lock-word-display" id="lock-word-display">${currentBox.word}</div>
                <div class="pkg-sub-hint">Gõ thẳng từ trên ổ khóa (không cần bấm chuột)</div>
            `;
            setPromptBanner('🔒', `Gõ nhanh từ "${currentBox.word}" trên bàn phím!`);
            setRobotTip('Gõ trực tiếp các chữ cái trên bàn phím để mở khóa hộp nhé!');
        } else if (currentBox.type === 'dblclick') {
            box.classList.add('type-dblclick');
            box.innerHTML = `
                <span class="pkg-badge">HỘP #${shiftIdx + 1} · NHÁY ĐÚP</span>
                <div class="battery-zone" id="box-battery-zone">
                    <div class="battery-icon" id="battery-icon">⚡</div>
                    <div style="font-weight:800;font-size:0.86rem;" id="battery-pct">Pin: 0%</div>
                </div>
                <div class="pkg-sub-hint">Nháy ĐÚP chuột (2 lần nhanh) vào tia sét</div>
            `;
            setPromptBanner('⚡', 'Nháy ĐÚP chuột (2 lần nhanh) để sạc đầy pin!');
            setRobotTip('Bấm chuột trái 2 lần thật nhanh liên tiếp vào ô tia sét ⚡ nhé!');
        } else if (currentBox.type === 'drag') {
            const isGreen = currentBox.color === 'green';
            box.classList.add(isGreen ? 'type-drag-green' : 'type-drag-yellow');
            box.innerHTML = `
                <span class="pkg-badge">HỘP #${shiftIdx + 1} · KÉO THẢ</span>
                <div class="drag-tag-icon">${isGreen ? '🟢📦' : '🟡📦'}</div>
                <div style="font-family:var(--font-head);font-size:1.15rem;font-weight:900;">
                    ${isGreen ? 'NHÃN MÀU XANH' : 'NHÃN MÀU VÀNG'}
                </div>
                <div class="pkg-sub-hint">Kéo thả vào ${isGreen ? 'GIỎ XANH' : 'GIỎ VÀNG'}</div>
            `;
            setPromptBanner(isGreen ? '🟢' : '🟡', `Kéo hộp thả vào đúng ${isGreen ? 'GIỎ XANH' : 'GIỎ VÀNG'}!`);
            setRobotTip(`Giữ chuột trái vào hộp và kéo thả vào ${isGreen ? 'Giỏ Xanh bên trái' : 'Giỏ Vàng bên phải'} nhé!`);
        }

        pkgSlot.innerHTML = '';
        pkgSlot.appendChild(box);
        currentBoxEl = box;
        attachBoxHandlers(box, currentBox);

        setBeltMoving(true);
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                box.classList.remove('entering');
            });
        });

        setTimeout(() => {
            if (!isTransitioning) setBeltMoving(false);
            boxArrivedAt = Date.now();
        }, 380);
    }

    function attachBoxHandlers(box, item) {
        if (item.type === 'click') {
            const redBtn = box.querySelector('#box-red-btn');
            redBtn.addEventListener('click', e => {
                e.stopPropagation();
                if (isTransitioning) return;
                redBtn.textContent = '✅';
                redBtn.style.background = 'linear-gradient(135deg, #16a34a, #15803d)';
                completeCurrentBox();
            });
            box.addEventListener('click', () => {
                if (isTransitioning) return;
                boxErrors += 1;
                boxErrorNotes.push('Bấm trượt nút đỏ');
                box.classList.remove('shake');
                void box.offsetWidth;
                box.classList.add('shake');
                setRobotTip('Bấm vào đúng nút tròn ĐỎ ở giữa hộp nhé! 🔴', true);
            });
        } else if (item.type === 'dblclick') {
            const triggerCharge = () => {
                if (isTransitioning) return;
                clearTimeout(singleClickTipTimer);
                box.querySelector('#battery-icon').textContent = '🔋';
                box.querySelector('#battery-pct').textContent = 'Pin: 100% ✅';
                completeCurrentBox();
            };

            box.addEventListener('dblclick', e => {
                e.stopPropagation();
                triggerCharge();
            });

            // Hỗ trợ nháy đúp thân thiện (nếu bấm 2 lần trong 550ms) & phát hiện bấm 1 lần
            box.addEventListener('click', e => {
                e.stopPropagation();
                if (isTransitioning) return;
                const now = Date.now();
                if (lastSingleClickTs && (now - lastSingleClickTs <= 550)) {
                    lastSingleClickTs = 0;
                    triggerCharge();
                } else {
                    lastSingleClickTs = now;
                    clearTimeout(singleClickTipTimer);
                    singleClickTipTimer = setTimeout(() => {
                        if (!isTransitioning && currentBox && currentBox.type === 'dblclick') {
                            boxErrors += 1;
                            boxErrorNotes.push('Bấm đơn thay vì nháy đúp');
                            setRobotTip('Nháy ĐÚP là bấm 2 lần liên tiếp thật nhanh vào hộp tia sét ⚡ nhé!', true);
                        }
                    }, 580);
                }
            });
        } else if (item.type === 'drag') {
            box.addEventListener('pointerdown', e => {
                if (isTransitioning) return;
                e.preventDefault();
                box.setPointerCapture(e.pointerId);
                const rect = box.getBoundingClientRect();
                dragState = {
                    pointerId: e.pointerId,
                    startX: e.clientX,
                    startY: e.clientY,
                    originLeft: rect.left,
                    originTop: rect.top
                };
                box.classList.add('dragging');
            });

            box.addEventListener('pointermove', e => {
                if (!dragState || e.pointerId !== dragState.pointerId) return;
                const dx = e.clientX - dragState.startX;
                const dy = e.clientY - dragState.startY;
                box.style.transform = `translate(${dx}px, ${dy}px) scale(1.06)`;

                const overGreen = isPointInEl(e.clientX, e.clientY, binGreen);
                const overYellow = isPointInEl(e.clientX, e.clientY, binYellow);
                binGreen.classList.toggle('hover-target', overGreen);
                binYellow.classList.toggle('hover-target', overYellow);
            });

            const endDrag = e => {
                if (!dragState || e.pointerId !== dragState.pointerId) return;
                try { box.releasePointerCapture(e.pointerId); } catch (err) { }
                box.classList.remove('dragging');
                binGreen.classList.remove('hover-target');
                binYellow.classList.remove('hover-target');

                const overGreen = isPointInEl(e.clientX, e.clientY, binGreen);
                const overYellow = isPointInEl(e.clientX, e.clientY, binYellow);
                dragState = null;

                const expectedGreen = item.color === 'green';
                if ((expectedGreen && overGreen) || (!expectedGreen && overYellow)) {
                    box.style.transform = '';
                    completeCurrentBox();
                    return;
                }

                // Trả hộp về bàn làm việc
                box.style.transform = '';
                box.classList.remove('shake');
                void box.offsetWidth;
                box.classList.add('shake');
                boxErrors += 1;

                if (overGreen || overYellow) {
                    boxErrorNotes.push('Thả nhầm màu giỏ');
                    setRobotTip(`Nhầm giỏ rồi! Hộp nhãn ${expectedGreen ? 'XANH 🟢' : 'VÀNG 🟡'} kéo vào ${expectedGreen ? 'Giỏ Xanh' : 'Giỏ Vàng'} nhé!`, true);
                } else {
                    boxErrorNotes.push('Thả trượt ngoài giỏ');
                    setRobotTip('Giữ chuột kéo hộp vào hẳn bên trong Giỏ màu rồi mới thả tay nhé!', true);
                }
            };

            box.addEventListener('pointerup', endDrag);
            box.addEventListener('pointercancel', endDrag);
        }
    }

    function isPointInEl(x, y, el) {
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return x >= r.left - 12 && x <= r.right + 12 && y >= r.top - 12 && y <= r.bottom + 12;
    }

    // Xử lý gõ phím cho Hộp ổ khóa
    window.addEventListener('keydown', e => {
        // Phím tắt mở báo cáo giáo viên: Ctrl + Shift + G
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'G' || e.key === 'g')) {
            e.preventDefault();
            const modal = document.getElementById('teacher-modal');
            if (modal.classList.contains('show')) modal.classList.remove('show');
            else openTeacherModal();
            return;
        }

        if (e.key === 'Escape') {
            document.getElementById('teacher-modal').classList.remove('show');
            return;
        }

        if (!isShiftActive || isTransitioning || !currentBox || currentBox.type !== 'type') return;
        if (document.getElementById('teacher-modal').classList.contains('show')) return;
        if (e.ctrlKey || e.altKey || e.metaKey) return;

        if (e.key.length === 1 && /^[a-zA-Z]$/.test(e.key)) {
            e.preventDefault();
            typeTotalKeys += 1;
            const targetWord = currentBox.word;
            const expectedChar = targetWord[typedProgress.length];
            if (expectedChar && e.key.toLowerCase() === expectedChar.toLowerCase()) {
                typedProgress += targetWord[typedProgress.length];
                const disp = document.getElementById('lock-word-display');
                if (disp) {
                    const rest = targetWord.slice(typedProgress.length);
                    disp.innerHTML = `<span class="typed-ok">${typedProgress}</span>${rest}`;
                }
                if (typedProgress.length === targetWord.length) {
                    completeCurrentBox();
                }
            } else {
                typeTypos += 1;
                boxErrors += 1;
                boxErrorNotes.push(`Gõ nhầm '${e.key}'`);
                if (currentBoxEl) {
                    currentBoxEl.classList.remove('shake');
                    void currentBoxEl.offsetWidth;
                    currentBoxEl.classList.add('shake');
                }
                setRobotTip(`Chú ý gõ chữ "${expectedChar}" tiếp theo nhé! ⌨️`, true);
            }
        }
    });

    function completeCurrentBox() {
        if (isTransitioning || !currentBox) return;
        isTransitioning = true;
        clearHints();
        clearTimeout(singleClickTipTimer);

        const durationMs = Math.max(150, Date.now() - (boxArrivedAt || Date.now()));
        let wpm = null;
        let accuracy = null;

        if (currentBox.type === 'type') {
            const mins = Math.max(0.01, durationMs / 60000);
            wpm = Math.min(180, Math.round((currentBox.word.length / 5) / mins));
            accuracy = typeTotalKeys > 0
                ? Math.max(0, Math.round(((typeTotalKeys - typeTypos) / typeTotalKeys) * 100))
                : 100;
        }

        if (boxErrors === 0) {
            state.combo += 1;
            if (state.combo > state.maxCombo) state.maxCombo = state.combo;
        } else {
            state.combo = 0;
        }

        const earned = 10 + (state.combo >= 3 ? Math.min(10, state.combo) : 0);
        state.stars += earned;

        state.boxLogs.push({
            shift: state.shiftNumber,
            idx: shiftIdx + 1,
            type: currentBox.type,
            label: currentBox.label,
            durationMs,
            errors: boxErrors,
            errorDetail: boxErrorNotes.join('; '),
            wpm,
            accuracy,
            timestamp: new Date().toISOString()
        });
        saveState();

        playTone('ok');
        const rect = currentBoxEl ? currentBoxEl.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0 };
        spawnFloat(state.combo >= 2 ? `+${earned} ⭐ Combo x${state.combo}` : `+${earned} ⭐`, rect.left + rect.width / 2, rect.top);

        if (state.combo > 0 && state.combo % 5 === 0) {
            launchConfetti();
            showToast(`🔥 Tuyệt vời! Combo x${state.combo} · Dây chuyền tăng tốc!`);
        }

        const comboPill = document.getElementById('hud-combo-pill');
        comboPill.classList.add('bump');
        setTimeout(() => comboPill.classList.remove('bump'), 220);

        shiftIdx += 1;
        updateHud();

        setBeltMoving(true);
        if (currentBoxEl) currentBoxEl.classList.add('exiting');

        setTimeout(() => {
            renderNextBox();
        }, 420);
    }

    // Gợi ý nhẹ sau 15 giây nếu học sinh dừng lâu ở 1 hộp
    setInterval(() => {
        if (!isShiftActive || isTransitioning || !currentBox || !boxArrivedAt) return;
        if (Date.now() - boxArrivedAt < 15000) return;

        if (currentBox.type === 'click') {
            const btn = document.getElementById('box-red-btn');
            if (btn) btn.classList.add('hint-ring');
            setRobotTip('Gợi ý: Bấm chuột 1 cái vào nút tròn màu ĐỎ đang phát sáng nhé!', true);
        } else if (currentBox.type === 'type') {
            const d = document.getElementById('lock-word-display');
            if (d) d.classList.add('hint-ring');
            setRobotTip(`Gợi ý: Gõ chữ "${currentBox.word}" trên bàn phím nhé!`, true);
        } else if (currentBox.type === 'dblclick') {
            const z = document.getElementById('box-battery-zone');
            if (z) z.classList.add('hint-ring');
            setRobotTip('Gợi ý: Nháy ĐÚP (bấm 2 lần thật nhanh) vào ô tia sét đang phát sáng!', true);
        } else if (currentBox.type === 'drag') {
            const bin = currentBox.color === 'green' ? binGreen : binYellow;
            if (bin) bin.classList.add('hint-ring');
            setRobotTip(`Gợi ý: Kéo hộp thả vào giỏ đang phát sáng viền vàng nhé!`, true);
        }
    }, 1000);

    function startShift() {
        shiftQueue = generateShiftQueue();
        shiftIdx = 0;
        isShiftActive = true;
        stageOverlay.classList.add('hidden');
        updateHud();
        renderNextBox();
    }

    function finishShift() {
        isShiftActive = false;
        setBeltMoving(false);
        pkgSlot.innerHTML = '';
        playTone('win');
        launchConfetti();

        const shiftLogs = state.boxLogs.filter(b => b.shift === state.shiftNumber);
        const errs = shiftLogs.reduce((s, b) => s + b.errors, 0);
        const card = document.getElementById('overlay-card');
        card.innerHTML = `
            <div style="font-size:3.2rem;">🏆📦</div>
            <h1 class="overlay-title">Hoàn Thành Ca #${state.shiftNumber}!</h1>
            <p style="color:#475569;margin:0 0 18px;line-height:1.6;">
                Giang đã đóng gói xong <strong>${BOXES_PER_SHIFT} hộp hàng</strong>!<br>
                Combo dài nhất: <strong>x${state.maxCombo}</strong> · Tổng Xu Sao: <strong style="color:#d97706;">${state.stars} ⭐</strong> · Nhầm nhẹ: <strong>${errs} lần</strong>
            </p>
            <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
                <button id="btn-next-shift" class="btn-primary-big">🔄 Chơi Tiếp Ca Mới</button>
            </div>
        `;
        stageOverlay.classList.remove('hidden');
        state.shiftNumber += 1;
        saveState();

        document.getElementById('btn-next-shift').addEventListener('click', startShift);
    }

    // ==================== 6. BÁO CÁO GIÁO VIÊN & XUẤT CSV BOM ====================
    const TYPE_LABELS = {
        click: '🔴 Nháy chuột (Đóng nắp)',
        dblclick: '⚡ Nháy đúp chuột (Sạc pin)',
        type: '🔒 Gõ phím từ ngắn',
        drag: '🟢🟡 Kéo thả vào giỏ màu'
    };

    function computeSkillStats() {
        const groups = {
            click: { count: 0, totalMs: 0, errors: 0, notes: [] },
            dblclick: { count: 0, totalMs: 0, errors: 0, notes: [] },
            type: { count: 0, totalMs: 0, errors: 0, wpms: [], accs: [], notes: [] },
            drag: { count: 0, totalMs: 0, errors: 0, notes: [] }
        };
        state.boxLogs.forEach(b => {
            const g = groups[b.type];
            if (!g) return;
            g.count += 1;
            g.totalMs += b.durationMs || 0;
            g.errors += b.errors || 0;
            if (b.errorDetail) g.notes.push(b.errorDetail);
            if (b.type === 'type' && typeof b.wpm === 'number') {
                g.wpms.push(b.wpm);
                if (typeof b.accuracy === 'number') g.accs.push(b.accuracy);
            }
        });
        return groups;
    }

    function openTeacherModal() {
        document.getElementById('inp-student-name').value = state.studentName;
        document.getElementById('inp-student-class').value = state.studentClass;

        const stats = computeSkillStats();
        const totalBoxes = state.boxLogs.length;
        const totalErrors = state.boxLogs.reduce((s, b) => s + (b.errors || 0), 0);
        const avgWpm = stats.type.wpms.length
            ? Math.round(stats.type.wpms.reduce((a, b) => a + b, 0) / stats.type.wpms.length)
            : 0;

        document.getElementById('teacher-summary-line').textContent =
            `Xu Sao: ${state.stars} ⭐ · Đã lưu cục bộ`;
        document.getElementById('rep-total-boxes').textContent = totalBoxes;
        document.getElementById('rep-max-combo').textContent = `x${state.maxCombo}`;
        document.getElementById('rep-avg-wpm').textContent = `${avgWpm} WPM`;
        document.getElementById('rep-total-errors').textContent = `${totalErrors} lần`;

        const tbody = document.getElementById('rep-skills-tbody');
        tbody.innerHTML = ['click', 'dblclick', 'type', 'drag'].map(k => {
            const g = stats[k];
            const avgSec = g.count ? (g.totalMs / g.count / 1000).toFixed(1) + 's' : '—';
            let extra = g.errors ? `${g.errors} lỗi` : 'Không có lỗi';
            if (k === 'type' && g.wpms.length) {
                const avgAcc = Math.round(g.accs.reduce((a, b) => a + b, 0) / g.accs.length);
                extra = `${g.errors} phím nhầm · Chính xác ${avgAcc}%`;
            }
            return `<tr>
                <td><strong>${TYPE_LABELS[k]}</strong></td>
                <td>${g.count} hộp</td>
                <td>${avgSec}</td>
                <td>${extra}</td>
            </tr>`;
        }).join('');

        const logBox = document.getElementById('rep-log-box');
        const recent = state.boxLogs.slice(-16).reverse();
        logBox.innerHTML = recent.length
            ? recent.map(b => {
                const sec = (b.durationMs / 1000).toFixed(1);
                const wpmTxt = b.wpm !== null ? ` · ${b.wpm} WPM (${b.accuracy}%)` : '';
                const errTxt = b.errors > 0 ? ` · <span style="color:#dc2626;">${b.errors} lỗi (${b.errorDetail})</span>` : ' · ✅ Chuẩn';
                return `<div>Ca #${b.shift} - Hộp ${b.idx}: <strong>${TYPE_LABELS[b.type]}</strong> [${b.label}] — ${sec}s${wpmTxt}${errTxt}</div>`;
            }).join('')
            : '<div>Chưa có dữ liệu hộp nào.</div>';

        document.getElementById('teacher-modal').classList.add('show');
    }

    function escapeCsv(val) {
        const s = val === null || val === undefined ? '' : String(val);
        if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
        return s;
    }

    function exportCsvLocal() {
        state.studentName = (document.getElementById('inp-student-name').value || 'Giang').trim();
        state.studentClass = (document.getElementById('inp-student-class').value || '4').trim();
        saveState();
        updateHud();

        const stats = computeSkillStats();
        const totalErrors = state.boxLogs.reduce((s, b) => s + (b.errors || 0), 0);
        const avgWpm = stats.type.wpms.length
            ? Math.round(stats.type.wpms.reduce((a, b) => a + b, 0) / stats.type.wpms.length)
            : 0;
        const avgAcc = stats.type.accs.length
            ? Math.round(stats.type.accs.reduce((a, b) => a + b, 0) / stats.type.accs.length)
            : 100;

        const rows = [
            ['BÁO CÁO KẾT QUẢ BĂNG CHUYỀN ĐÓNG GÓI (MINI FACTORY)'],
            ['Học sinh', state.studentName, 'Lớp', state.studentClass, 'Thời điểm xuất', new Date().toLocaleString('vi-VN')],
            [],
            ['=== 1. TỔNG HỢP 4 KỸ NĂNG TIN HỌC ==='],
            ['Nhóm thao tác', 'Số hộp xong', 'Thời gian TB (giây)', 'Tổng lỗi', 'Ghi chú'],
            ['Nháy chuột (Click nút đỏ)', stats.click.count, stats.click.count ? (stats.click.totalMs / stats.click.count / 1000).toFixed(2) : 0, stats.click.errors, 'Bấm trượt nút đỏ'],
            ['Nháy đúp chuột (Sạc pin)', stats.dblclick.count, stats.dblclick.count ? (stats.dblclick.totalMs / stats.dblclick.count / 1000).toFixed(2) : 0, stats.dblclick.errors, 'Bấm đơn thay vì nháy đúp'],
            ['Gõ phím từ ngắn', stats.type.count, stats.type.count ? (stats.type.totalMs / stats.type.count / 1000).toFixed(2) : 0, stats.type.errors, `TB: ${avgWpm} WPM | Chính xác: ${avgAcc}%`],
            ['Kéo thả vào giỏ màu', stats.drag.count, stats.drag.count ? (stats.drag.totalMs / stats.drag.count / 1000).toFixed(2) : 0, stats.drag.errors, 'Thả nhầm giỏ hoặc trượt ngoài giỏ'],
            [],
            ['Tổng hộp hoàn thành', state.boxLogs.length, 'Combo dài nhất', state.maxCombo, 'Tổng Xu Sao', state.stars, 'Tổng lỗi', totalErrors],
            [],
            ['=== 2. CHI TIẾT TỪNG HỘP HÀNG ==='],
            ['Ca', 'Hộp số', 'Thao tác', 'Nhãn / Từ khóa', 'Thời gian (ms)', 'Số lỗi', 'Chi tiết lỗi', 'WPM', 'Chính xác (%)', 'Thời điểm']
        ];

        state.boxLogs.forEach(b => {
            rows.push([
                b.shift,
                b.idx,
                TYPE_LABELS[b.type] || b.type,
                b.label,
                b.durationMs,
                b.errors,
                b.errorDetail || '',
                b.wpm !== null ? b.wpm : '',
                b.accuracy !== null ? b.accuracy : '',
                new Date(b.timestamp).toLocaleTimeString('vi-VN')
            ]);
        });

        const csvContent = '\uFEFF' + rows.map(r => r.map(escapeCsv).join(',')).join('\r\n');
        const now = new Date();
        const pad = n => String(n).padStart(2, '0');
        const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}_${pad(now.getHours())}h${pad(now.getMinutes())}p${pad(now.getSeconds())}s`;
        const safeName = state.studentName.replace(/[^a-zA-Z0-9_-]/g, '') || 'HocSinh';
        const fileName = `KetQua_BangChuyenDongGoi_${safeName}_Ngay_${stamp}.csv`;

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        showToast(`📥 Đã tải báo cáo CSV: ${fileName}`);
    }

    // ==================== 7. GẮN SỰ KIỆN NÚT BẤM ====================
    document.getElementById('btn-start-shift').addEventListener('click', startShift);

    document.getElementById('btn-sound-toggle').addEventListener('click', () => {
        state.soundEnabled = !state.soundEnabled;
        saveState();
        updateHud();
        if (state.soundEnabled) playTone('ok');
    });

    document.getElementById('btn-teacher-open').addEventListener('click', openTeacherModal);
    document.getElementById('btn-close-teacher').addEventListener('click', () => {
        document.getElementById('teacher-modal').classList.remove('show');
    });
    document.getElementById('btn-export-csv').addEventListener('click', exportCsvLocal);

    document.getElementById('btn-reset-data').addEventListener('click', () => {
        if (!confirm('Xóa toàn bộ dữ liệu test để bắt đầu phiên mới?')) return;
        localStorage.removeItem(STORAGE_KEY);
        state = createDefaultState();
        document.getElementById('teacher-modal').classList.remove('show');
        startShift();
        showToast('🔄 Đã làm mới dữ liệu & bắt đầu Ca #1!');
    });

    document.getElementById('inp-student-name').addEventListener('change', e => {
        state.studentName = e.target.value.trim() || 'Giang';
        saveState();
        updateHud();
    });
    document.getElementById('inp-student-class').addEventListener('change', e => {
        state.studentClass = e.target.value.trim() || '4';
        saveState();
        updateHud();
    });

    updateHud();
})();
