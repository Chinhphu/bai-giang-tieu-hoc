/**
 * PPTX-GRADER.JS - Auto-Grading & Helper Module for Microsoft PowerPoint (.pptx) Files
 * 100% Offline-First | Zero External Dependencies | Pure JavaScript & Web Standards
 * Compatible with file:/// and modern browsers (DecompressionStream 'deflate-raw')
 *
 * Upgraded for Tin học 4 - Bài 7 (Tiết 2): Tạo bài trình chiếu 4 trang
 * Capabilities:
 * - Parse ALL slides in exact presentation order (via ppt/presentation.xml & rels).
 * - Evaluate Bài 7 rules across 4 stages:
 *   1) slide_count        (minSlides: 1..4)
 *   2) slide_text_check   (slideIndex, minChars, minLines, requireVietnamese, requireUpperAndLower)
 *   3) slide_image_exists (slideIndex, minImages)
 *   4) filename_match     (disallowDefault, acceptedKeywords)
 * - Keep Bài 8/9 rules (title_format, body_format, image_arrange, slide_style) for future lessons.
 * - Built-in offline sample landscape PNG downloader for Insert -> Pictures practice.
 */

(function (window) {
    'use strict';

    const Core = window.OoxmlCore;
    if (!Core) {
        throw new Error('PptxGrader requires shared/js/ooxml-core.js to be loaded first.');
    }
    const {
        SimpleZipBuilder,
        SimpleZipReader,
        classifyColorGroup,
        normalizeText,
        xmlEsc,
        getChildrenByLocalName,
        getFirstChildByLocalName,
        getDescendantsByLocalName
    } = Core;

    const VIETNAMESE_DIACRITIC_RE = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
    const UPPERCASE_RE = /[A-ZÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/;
    const LOWERCASE_RE = /[a-zàáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/;

    // =========================================================================
    // 1. OFFLINE SAMPLE LANDSCAPE PNG GENERATOR (For Insert -> Pictures)
    // =========================================================================
    let cachedLandscapeBytes = null;
    const TINY_FALLBACK_PNG_BASE64 = 'iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFUlEQVR42mNk+M9Qz0AEYBxVSF+FAP5FDvcfRYWgAAAAAElFTkSuQmCC';

    function base64ToUint8(b64) {
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return bytes;
    }

    async function loadVietnamLandscapeBytes() {
        if (cachedLandscapeBytes) return cachedLandscapeBytes;
        try {
            if (typeof document !== 'undefined') {
                const canvas = document.createElement('canvas');
                canvas.width = 640;
                canvas.height = 420;
                const ctx = canvas.getContext('2d');
                if (ctx) {
                    const sky = ctx.createLinearGradient(0, 0, 0, 260);
                    sky.addColorStop(0, '#38bdf8');
                    sky.addColorStop(0.65, '#bae6fd');
                    sky.addColorStop(1, '#fef3c7');
                    ctx.fillStyle = sky;
                    ctx.fillRect(0, 0, 640, 420);

                    ctx.beginPath();
                    ctx.arc(510, 88, 44, 0, Math.PI * 2);
                    ctx.fillStyle = '#facc15';
                    ctx.fill();
                    ctx.beginPath();
                    ctx.arc(510, 88, 60, 0, Math.PI * 2);
                    ctx.fillStyle = 'rgba(250, 204, 21, 0.28)';
                    ctx.fill();

                    ctx.fillStyle = '#0f766e';
                    const islands = [
                        [50, 255, 130, 95],
                        [150, 255, 155, 135],
                        [285, 255, 120, 85],
                        [410, 255, 165, 118]
                    ];
                    islands.forEach(([x, baseY, w, h]) => {
                        ctx.beginPath();
                        ctx.moveTo(x, baseY);
                        ctx.quadraticCurveTo(x + w * 0.25, baseY - h, x + w * 0.5, baseY - h * 0.92);
                        ctx.quadraticCurveTo(x + w * 0.8, baseY - h * 0.85, x + w, baseY);
                        ctx.closePath();
                        ctx.fill();
                    });

                    const sea = ctx.createLinearGradient(0, 250, 0, 420);
                    sea.addColorStop(0, '#0284c7');
                    sea.addColorStop(1, '#0369a1');
                    ctx.fillStyle = sea;
                    ctx.fillRect(0, 252, 640, 168);

                    ctx.fillStyle = 'rgba(254, 240, 138, 0.55)';
                    for (let i = 0; i < 6; i++) {
                        ctx.fillRect(470 + i * 4, 270 + i * 18, 72 - i * 8, 5);
                    }

                    ctx.fillStyle = '#78350f';
                    ctx.beginPath();
                    ctx.moveTo(200, 325);
                    ctx.lineTo(325, 325);
                    ctx.lineTo(304, 348);
                    ctx.lineTo(220, 348);
                    ctx.closePath();
                    ctx.fill();

                    ctx.fillStyle = '#ea580c';
                    ctx.beginPath();
                    ctx.moveTo(260, 320);
                    ctx.lineTo(260, 218);
                    ctx.lineTo(322, 308);
                    ctx.closePath();
                    ctx.fill();

                    ctx.fillStyle = '#f97316';
                    ctx.beginPath();
                    ctx.moveTo(254, 320);
                    ctx.lineTo(254, 240);
                    ctx.lineTo(208, 308);
                    ctx.closePath();
                    ctx.fill();

                    ctx.fillStyle = 'rgba(20, 33, 61, 0.8)';
                    ctx.fillRect(0, 376, 640, 44);
                    ctx.fillStyle = '#fde047';
                    ctx.font = 'bold 21px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText('CẢNH ĐẸP QUÊ HƯƠNG VIỆT NAM', 320, 405);

                    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
                    if (blob) {
                        const buf = await blob.arrayBuffer();
                        cachedLandscapeBytes = new Uint8Array(buf);
                        return cachedLandscapeBytes;
                    }
                }
            }
        } catch (e) {}
        cachedLandscapeBytes = base64ToUint8(TINY_FALLBACK_PNG_BASE64);
        return cachedLandscapeBytes;
    }

    async function downloadSampleImage(filename = 'CanhDepQueHuong.png') {
        const bytes = await loadVietnamLandscapeBytes();
        const blob = new Blob([bytes], { type: 'image/png' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        return blob;
    }

    // =========================================================================
    // 2. PPTX XML PARSER (MULTI-SLIDE IN EXACT PRESENTATION ORDER)
    // =========================================================================
    class PptxDocument {
        constructor({ slides = [], slideSize = { cx: 12192000, cy: 6858000 }, themeColors = {}, mediaFiles = [] }) {
            this.slides = slides;
            this.slideCount = slides.length;
            this.slideSize = slideSize;
            this.themeColors = themeColors;
            this.mediaFiles = mediaFiles;
            this.primarySlide = slides[0] || {
                shapes: [],
                pictures: [],
                hasImages: false,
                hasBackgroundColor: false,
                hasBackgroundGradient: false,
                hasTransition: false,
                paragraphs: [],
                allText: '',
                nonEmptyLineCount: 0
            };
        }

        static async fromZipReader(zipReader) {
            const parser = new DOMParser();

            // 1. Presentation size & ordered slide rIds
            let slideSize = { cx: 12192000, cy: 6858000 };
            const orderedRIds = [];
            const presText = await zipReader.extractFileText('ppt/presentation.xml');
            if (presText) {
                const presDoc = parser.parseFromString(presText, 'application/xml');
                const sldSz = getDescendantsByLocalName(presDoc, 'sldSz')[0];
                if (sldSz) {
                    const cx = parseInt(sldSz.getAttribute('cx'), 10);
                    const cy = parseInt(sldSz.getAttribute('cy'), 10);
                    if (cx > 0 && cy > 0) slideSize = { cx, cy };
                }
                const sldIdLst = getDescendantsByLocalName(presDoc, 'sldIdLst')[0];
                if (sldIdLst) {
                    const sldIds = getChildrenByLocalName(sldIdLst, 'sldId');
                    sldIds.forEach(el => {
                        const rId = el.getAttribute('r:id') || el.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id');
                        if (rId) orderedRIds.push(rId);
                    });
                }
            }

            // Map rId -> slide path via ppt/_rels/presentation.xml.rels
            let slidePaths = [];
            const relsText = await zipReader.extractFileText('ppt/_rels/presentation.xml.rels');
            if (relsText && orderedRIds.length > 0) {
                const relsDoc = parser.parseFromString(relsText, 'application/xml');
                const relMap = {};
                getDescendantsByLocalName(relsDoc, 'Relationship').forEach(rel => {
                    const id = rel.getAttribute('Id');
                    const target = rel.getAttribute('Target') || '';
                    if (id && target) {
                        const normalized = target.startsWith('/') ? target.slice(1) : `ppt/${target.replace(/^\.\//, '')}`;
                        relMap[id] = normalized;
                    }
                });
                slidePaths = orderedRIds.map(id => relMap[id]).filter(p => p && zipReader.hasFile(p));
            }

            // Fallback: sort slide1.xml, slide2.xml... numerically
            if (slidePaths.length === 0) {
                slidePaths = zipReader.getFileNames()
                    .filter(f => /^ppt\/slides\/slide\d+\.xml$/i.test(f))
                    .sort((a, b) => {
                        const na = parseInt(a.match(/slide(\d+)/i)[1], 10);
                        const nb = parseInt(b.match(/slide(\d+)/i)[1], 10);
                        return na - nb;
                    });
            }

            // 2. Theme colors
            const themeColors = {};
            const themeFile = zipReader.getFileNames().find(f => /^ppt\/theme\/theme\d+\.xml$/i.test(f));
            if (themeFile) {
                const themeText = await zipReader.extractFileText(themeFile);
                if (themeText) {
                    const themeDoc = parser.parseFromString(themeText, 'application/xml');
                    const clrScheme = getDescendantsByLocalName(themeDoc, 'clrScheme')[0];
                    if (clrScheme && clrScheme.children) {
                        for (let i = 0; i < clrScheme.children.length; i++) {
                            const slot = clrScheme.children[i];
                            const srgb = getDescendantsByLocalName(slot, 'srgbClr')[0];
                            const sysClr = getDescendantsByLocalName(slot, 'sysClr')[0];
                            const val = srgb ? srgb.getAttribute('val') : (sysClr ? sysClr.getAttribute('lastClr') : null);
                            if (val) themeColors[slot.localName] = val;
                        }
                    }
                }
            }

            // 3. Media files
            const mediaFiles = zipReader.getFileNames().filter(f => f.startsWith('ppt/media/'));

            // 4. Parse each slide
            const slides = [];
            for (let i = 0; i < slidePaths.length; i++) {
                const rawXml = await zipReader.extractFileText(slidePaths[i]);
                if (!rawXml) continue;
                const xmlDoc = parser.parseFromString(rawXml, 'application/xml');
                slides.push(PptxDocument.parseSlide(xmlDoc, rawXml, slideSize, themeColors, i));
            }

            return new PptxDocument({ slides, slideSize, themeColors, mediaFiles });
        }

        static extractFillColor(el, themeColors) {
            if (!el) return null;
            const solidFill = getFirstChildByLocalName(el, 'solidFill');
            if (!solidFill) return null;
            const srgb = getFirstChildByLocalName(solidFill, 'srgbClr');
            if (srgb) {
                const hex = srgb.getAttribute('val');
                return { hex, theme: null, group: classifyColorGroup(hex, null) };
            }
            const scheme = getFirstChildByLocalName(solidFill, 'schemeClr');
            if (scheme) {
                const val = scheme.getAttribute('val');
                const resolvedHex = themeColors[val] || null;
                return { hex: resolvedHex, theme: val, group: classifyColorGroup(resolvedHex, val) };
            }
            return { hex: null, theme: null, group: 'CUSTOM' };
        }

        static parseSlide(xmlDoc, rawXml, slideSize, themeColors, slideIndex) {
            const cSld = getDescendantsByLocalName(xmlDoc, 'cSld')[0];
            const spTree = cSld ? getFirstChildByLocalName(cSld, 'spTree') : null;

            // Background
            let hasBackgroundColor = false;
            let hasBackgroundGradient = false;
            const bgEl = cSld ? getFirstChildByLocalName(cSld, 'bg') : null;
            if (bgEl) {
                const bgPr = getFirstChildByLocalName(bgEl, 'bgPr');
                if (bgPr) {
                    if (getFirstChildByLocalName(bgPr, 'gradFill')) {
                        hasBackgroundGradient = true;
                        hasBackgroundColor = true;
                    }
                    if (getFirstChildByLocalName(bgPr, 'blipFill') || getFirstChildByLocalName(bgPr, 'pattFill')) {
                        hasBackgroundColor = true;
                    }
                    const solid = PptxDocument.extractFillColor(bgPr, themeColors);
                    if (solid && solid.group !== 'WHITE') hasBackgroundColor = true;
                }
            }

            // Transition
            const hasTransition = getDescendantsByLocalName(xmlDoc, 'transition').length > 0
                || /<\s*(?:[a-z0-9]+:)?transition\b/i.test(rawXml);

            // Shapes & Paragraphs (supports both top-level and grouped shapes)
            const spList = getDescendantsByLocalName(xmlDoc, 'sp');
            const shapes = [];
            const paragraphs = [];

            spList.forEach((sp, spIdx) => {
                const nvSpPr = getFirstChildByLocalName(sp, 'nvSpPr');
                const cNvPr = nvSpPr ? getFirstChildByLocalName(nvSpPr, 'cNvPr') : null;
                const name = cNvPr ? (cNvPr.getAttribute('name') || '') : '';
                const txBody = getFirstChildByLocalName(sp, 'txBody');
                const pEls = txBody ? getChildrenByLocalName(txBody, 'p') : [];
                const shapeParagraphs = [];

                pEls.forEach((pEl, pIdx) => {
                    const tAll = getDescendantsByLocalName(pEl, 't');
                    const paraText = tAll.map(t => t.textContent || '').join('').trim();
                    if (!paraText) return;

                    const pInfo = {
                        shapeIndex: spIdx,
                        shapeName: name,
                        paraIndex: pIdx,
                        text: paraText,
                        normText: normalizeText(paraText)
                    };
                    shapeParagraphs.push(pInfo);
                    paragraphs.push(pInfo);
                });

                if (shapeParagraphs.length > 0) {
                    shapes.push({
                        index: spIdx,
                        name,
                        fullText: shapeParagraphs.map(p => p.text).join('\n'),
                        paragraphs: shapeParagraphs
                    });
                }
            });

            // Pictures (<p:pic> anywhere on this slide, including inside groups)
            const picEls = getDescendantsByLocalName(xmlDoc, 'pic');
            const pictures = picEls.map((pic, idx) => {
                const spPr = getFirstChildByLocalName(pic, 'spPr');
                const xfrm = spPr ? getFirstChildByLocalName(spPr, 'xfrm') : null;
                const off = xfrm ? getFirstChildByLocalName(xfrm, 'off') : null;
                const ext = xfrm ? getFirstChildByLocalName(xfrm, 'ext') : null;
                const x = off ? (parseInt(off.getAttribute('x'), 10) || 0) : 0;
                const y = off ? (parseInt(off.getAttribute('y'), 10) || 0) : 0;
                const cx = ext ? (parseInt(ext.getAttribute('cx'), 10) || 0) : 0;
                const cy = ext ? (parseInt(ext.getAttribute('cy'), 10) || 0) : 0;
                return { index: idx, x, y, cx, cy };
            });

            const allText = paragraphs.map(p => p.text).join('\n');
            return {
                slideIndex,
                shapes,
                pictures,
                hasImages: pictures.length > 0,
                hasBackgroundColor,
                hasBackgroundGradient,
                hasTransition,
                paragraphs,
                allText,
                nonEmptyLineCount: paragraphs.length,
                hasVietnamese: VIETNAMESE_DIACRITIC_RE.test(allText),
                hasUppercase: UPPERCASE_RE.test(allText),
                hasLowercase: LOWERCASE_RE.test(allText)
            };
        }
    }

    // =========================================================================
    // 3. RULE EVALUATION ENGINE (PptxGraderEngine)
    // =========================================================================
    class PptxGraderEngine {
        static async loadDocument(fileOrBytes) {
            let bytes;
            if (fileOrBytes instanceof Uint8Array) {
                bytes = fileOrBytes;
            } else if (fileOrBytes instanceof ArrayBuffer) {
                bytes = new Uint8Array(fileOrBytes);
            } else if (fileOrBytes && typeof fileOrBytes.arrayBuffer === 'function') {
                bytes = new Uint8Array(await fileOrBytes.arrayBuffer());
            } else {
                throw new Error('Đầu vào tệp .pptx không hợp lệ.');
            }
            const reader = new SimpleZipReader(bytes);
            await reader.parse();
            return await PptxDocument.fromZipReader(reader);
        }

        static evaluateRule(doc, rule, fileName = '') {
            if (rule.type === 'slide_count') {
                const minSlides = rule.minSlides || 1;
                const actual = doc.slideCount;
                if (actual >= minSlides) {
                    return {
                        passed: true,
                        message: `${rule.name}: Đã tạo ${actual} trang chiếu (yêu cầu ≥ ${minSlides} trang).`
                    };
                }
                return {
                    passed: false,
                    message: `${rule.name}: Hiện mới có ${actual} trang chiếu, cần tạo thêm bằng nút New Slide (yêu cầu ≥ ${minSlides} trang).`
                };
            }

            if (rule.type === 'slide_text_check') {
                const idx = Number(rule.slideIndex) || 0;
                const pageNo = idx + 1;
                const slide = doc.slides[idx];
                if (!slide) {
                    return {
                        passed: false,
                        message: `${rule.name}: Chưa thấy Trang ${pageNo} trong tệp PowerPoint!`
                    };
                }
                const errs = [];
                const cleanText = (slide.allText || '').trim();
                const minChars = rule.minChars || 4;
                if (cleanText.length < minChars) {
                    errs.push(`Trang ${pageNo} chưa có đủ nội dung chữ`);
                }
                if (rule.minLines && slide.nonEmptyLineCount < rule.minLines) {
                    errs.push(`Trang ${pageNo} mới có ${slide.nonEmptyLineCount} dòng (cần ≥ ${rule.minLines} dòng)`);
                }
                if (rule.requireVietnamese && cleanText.length >= minChars && !slide.hasVietnamese) {
                    errs.push(`Trang ${pageNo} chưa có dấu tiếng Việt (nhớ bật Unikey chữ V)`);
                }
                if (rule.requireUpperAndLower && cleanText.length >= minChars) {
                    if (!slide.hasUppercase) errs.push(`Trang ${pageNo} chưa có chữ hoa (nhấn giữ Shift)`);
                    if (!slide.hasLowercase) errs.push(`Trang ${pageNo} đang viết toàn chữ hoa, cần có cả chữ thường`);
                }
                if (errs.length === 0) {
                    const preview = cleanText.replace(/\s+/g, ' ').slice(0, 48);
                    return {
                        passed: true,
                        message: `${rule.name}: Đạt chuẩn! (Trang ${pageNo}: "${preview}${cleanText.length > 48 ? '...' : ''}")`
                    };
                }
                return {
                    passed: false,
                    message: `${rule.name}: ${errs.join('; ')}.`
                };
            }

            if (rule.type === 'slide_image_exists') {
                const idx = Number(rule.slideIndex) || 0;
                const pageNo = idx + 1;
                const slide = doc.slides[idx];
                if (!slide) {
                    return {
                        passed: false,
                        message: `${rule.name}: Chưa thấy Trang ${pageNo} trong tệp PowerPoint!`
                    };
                }
                const minImages = rule.minImages || 1;
                if (slide.pictures.length >= minImages) {
                    return {
                        passed: true,
                        message: `${rule.name}: Đã chèn ${slide.pictures.length} hình ảnh minh họa vào Trang ${pageNo}!`
                    };
                }
                return {
                    passed: false,
                    message: `${rule.name}: Chưa thấy hình ảnh trên Trang ${pageNo} (Vào thẻ Insert → Pictures để chèn ảnh).`
                };
            }

            if (rule.type === 'filename_match') {
                const rawName = String(fileName || '').replace(/\.pptx$/i, '').trim();
                const normName = normalizeText(rawName).replace(/[_-]+/g, ' ');
                if (!rawName) {
                    return { passed: false, message: `${rule.name}: Không đọc được tên tệp.` };
                }
                if (rule.disallowDefault && /^(presentation\d*|slide\d*|untitled\d*|new microsoft powerpoint.*)$/i.test(rawName)) {
                    return {
                        passed: false,
                        message: `${rule.name}: Tên tệp đang là mặc định "${fileName}"! Cần đổi tên gợi nhớ (VD: Canh dep que huong.pptx).`
                    };
                }
                const keywords = Array.isArray(rule.acceptedKeywords) ? rule.acceptedKeywords : [];
                if (keywords.length > 0) {
                    const matched = keywords.some(kw => normName.includes(normalizeText(kw)));
                    if (!matched) {
                        return {
                            passed: false,
                            message: `${rule.name}: Tên tệp "${fileName}" chưa gợi nhớ chủ đề (gợi ý: Canh dep que huong.pptx hoặc Truong em.pptx).`
                        };
                    }
                }
                return {
                    passed: true,
                    message: `${rule.name}: Đặt tên tệp "${fileName}" rõ ràng, dễ tìm!`
                };
            }

            return { passed: true, message: `${rule.name}: Hợp lệ.` };
        }

        static async gradeFile(file, rules = []) {
            try {
                const doc = await PptxGraderEngine.loadDocument(file);
                const fileName = (file && file.name) ? file.name : '';
                const details = rules.map(r => PptxGraderEngine.evaluateRule(doc, r, fileName));
                const passedCount = details.filter(d => d.passed).length;
                const totalCount = details.length;
                const pass = totalCount > 0 ? (passedCount === totalCount) : true;
                return { pass, passedCount, totalCount, slideCount: doc.slideCount, details };
            } catch (err) {
                return {
                    pass: false,
                    passedCount: 0,
                    totalCount: rules.length,
                    slideCount: 0,
                    details: [{ passed: false, message: `Lỗi đọc tệp .pptx: ${err.message || 'Tệp không hợp lệ'}` }]
                };
            }
        }
    }

    function setupDropzone(dropzoneEl, options = {}) {
        return Core.setupOfficeDropzone(dropzoneEl, {
            extension: '.pptx',
            invalidMsg: '⚠️ Vui lòng chỉ nộp tệp PowerPoint (.pptx)!',
            gradeFile: (file, rules) => PptxGraderEngine.gradeFile(file, rules),
            options
        });
    }

    window.PptxGrader = {
        SimpleZipBuilder,
        SimpleZipReader,
        PptxDocument,
        PptxGraderEngine,
        classifyColorGroup,
        loadVietnamLandscapeBytes,
        downloadSampleImage,
        setupDropzone,
        gradeFile: (file, rules) => PptxGraderEngine.gradeFile(file, rules),
        loadDocument: (input) => PptxGraderEngine.loadDocument(input)
    };
})(typeof window !== 'undefined' ? window : globalThis);
