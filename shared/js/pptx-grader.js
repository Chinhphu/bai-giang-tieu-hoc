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

    let cachedSchoolBytes = null;
    async function loadSchoolGateBytes() {
        if (cachedSchoolBytes) return cachedSchoolBytes;
        try {
            if (typeof document !== 'undefined') {
                const canvas = document.createElement('canvas');
                canvas.width = 640;
                canvas.height = 420;
                const ctx = canvas.getContext('2d');
                if (ctx) {
                    const sky = ctx.createLinearGradient(0, 0, 0, 290);
                    sky.addColorStop(0, '#60a5fa');
                    sky.addColorStop(1, '#dbeafe');
                    ctx.fillStyle = sky;
                    ctx.fillRect(0, 0, 640, 420);

                    ctx.fillStyle = '#fef08a';
                    ctx.beginPath();
                    ctx.arc(530, 78, 36, 0, Math.PI * 2);
                    ctx.fill();

                    // Yard
                    ctx.fillStyle = '#86efac';
                    ctx.fillRect(0, 290, 640, 130);
                    ctx.fillStyle = '#cbd5e1';
                    ctx.fillRect(215, 290, 210, 130);

                    // School building
                    ctx.fillStyle = '#fef3c7';
                    ctx.fillRect(115, 140, 410, 155);
                    ctx.fillStyle = '#dc2626';
                    ctx.beginPath();
                    ctx.moveTo(95, 145);
                    ctx.lineTo(320, 72);
                    ctx.lineTo(545, 145);
                    ctx.closePath();
                    ctx.fill();

                    // Windows & door
                    ctx.fillStyle = '#38bdf8';
                    for (let c = 0; c < 4; c++) {
                        ctx.fillRect(145 + c * 92, 172, 48, 42);
                    }
                    ctx.fillStyle = '#78350f';
                    ctx.fillRect(285, 225, 70, 70);

                    // Flagpole + flag
                    ctx.fillStyle = '#475569';
                    ctx.fillRect(72, 110, 6, 180);
                    ctx.fillStyle = '#ef4444';
                    ctx.fillRect(78, 114, 52, 34);
                    ctx.fillStyle = '#facc15';
                    ctx.beginPath();
                    ctx.arc(104, 131, 8, 0, Math.PI * 2);
                    ctx.fill();

                    // Trees
                    ctx.fillStyle = '#15803d';
                    ctx.beginPath();
                    ctx.arc(565, 225, 42, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#78350f';
                    ctx.fillRect(558, 255, 14, 42);

                    ctx.fillStyle = 'rgba(20, 33, 61, 0.82)';
                    ctx.fillRect(0, 376, 640, 44);
                    ctx.fillStyle = '#fde047';
                    ctx.font = 'bold 21px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText('TRƯỜNG TIỂU HỌC THÂN YÊU', 320, 405);

                    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
                    if (blob) {
                        const buf = await blob.arrayBuffer();
                        cachedSchoolBytes = new Uint8Array(buf);
                        return cachedSchoolBytes;
                    }
                }
            }
        } catch (e) {}
        return await loadVietnamLandscapeBytes();
    }

    // =========================================================================
    // 1B. OFFLINE PPTX BUILDER (PURE JS VIA SimpleZipBuilder)
    // =========================================================================
    function buildPptxParagraphXml(text, opts = {}) {
        const fontSize = Math.round((opts.fontSizePt || 24) * 100);
        const bold = opts.bold ? ' b="1"' : '';
        const italic = opts.italic ? ' i="1"' : '';
        const underline = opts.underline ? ' u="sng"' : '';
        const color = (opts.color || '1E293B').replace(/^#/, '').toUpperCase();
        const fontName = opts.fontName || 'Arial';
        const align = opts.align || 'l';
        let pPrXml = `<a:pPr algn="${align}"/>`;
        if (opts.bullet === true) {
            pPrXml = `<a:pPr algn="${align}" marL="342900" indent="-228600"><a:buChar char="•"/></a:pPr>`;
        } else if (opts.bullet === false) {
            pPrXml = `<a:pPr algn="${align}"><a:buNone/></a:pPr>`;
        }
        return `<a:p>${pPrXml}<a:r><a:rPr lang="vi-VN" sz="${fontSize}"${bold}${italic}${underline} dirty="0"><a:solidFill><a:srgbClr val="${color}"/></a:solidFill><a:latin typeface="${xmlEsc(fontName)}"/><a:cs typeface="${xmlEsc(fontName)}"/></a:rPr><a:t>${xmlEsc(text)}</a:t></a:r><a:endParaRPr lang="vi-VN" sz="${fontSize}"/></a:p>`;
    }

    function buildPptxTextShapeXml({ id, name, x, y, cx, cy, paragraphsXml }) {
        return `<p:sp><p:nvSpPr><p:cNvPr id="${id}" name="${xmlEsc(name)}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="${x}" y="${y}"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/></p:spPr><p:txBody><a:bodyPr wrap="square" lIns="91440" tIns="45720" rIns="91440" bIns="45720"/><a:lstStyle/>${paragraphsXml}</p:txBody></p:sp>`;
    }

    function buildPptxPicShapeXml({ id, name, rId, x, y, cx, cy }) {
        return `<p:pic><p:nvPicPr><p:cNvPr id="${id}" name="${xmlEsc(name)}"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="${rId}"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr><a:xfrm><a:off x="${x}" y="${y}"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>`;
    }

    async function createPptxBytes(slidesSpec = [], options = {}) {
        const slides = Array.isArray(slidesSpec) && slidesSpec.length > 0
            ? slidesSpec
            : [{ slideTitle: 'Trang 1', lines: ['Nội dung trình chiếu'] }];

        const imageBytes = options.imageBytes
            || (options.imageTheme === 'school' ? await loadSchoolGateBytes() : await loadVietnamLandscapeBytes());

        const zip = new SimpleZipBuilder();

        const slideOverrides = slides.map((_, idx) =>
            `  <Override PartName="/ppt/slides/slide${idx + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`
        ).join('\n');

        zip.addFile('[Content_Types].xml',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  <Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>
  <Override PartName="/ppt/presProps.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presProps+xml"/>
  <Override PartName="/ppt/viewProps.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.viewProps+xml"/>
  <Override PartName="/ppt/tableStyles.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.tableStyles+xml"/>
  <Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>
  <Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>
  <Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>
${slideOverrides}
</Types>`);

        zip.addFile('_rels/.rels',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/>
</Relationships>`);

        const sldIdEntries = slides.map((_, idx) =>
            `    <p:sldId id="${256 + idx}" r:id="rId${idx + 6}"/>`
        ).join('\n');

        zip.addFile('ppt/presentation.xml',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" saveSubsetFonts="1">
  <p:sldMasterIdLst>
    <p:sldMasterId id="2147483648" r:id="rId1"/>
  </p:sldMasterIdLst>
  <p:sldIdLst>
${sldIdEntries}
  </p:sldIdLst>
  <p:sldSz cx="12192000" cy="6858000"/>
  <p:notesSz cx="6858000" cy="9144000"/>
  <p:defaultTextStyle>
    <a:defPPr><a:defRPr lang="vi-VN"/></a:defPPr>
    <a:lvl1pPr marL="0" algn="l" defTabSz="914400" rtl="0" eaLnBrk="1" latinLnBrk="0" hangingPunct="1"><a:defRPr sz="1800" kern="1200"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mn-lt"/><a:ea typeface="+mn-ea"/><a:cs typeface="+mn-cs"/></a:defRPr></a:lvl1pPr>
  </p:defaultTextStyle>
</p:presentation>`);

        const slideRelsEntries = slides.map((_, idx) =>
            `  <Relationship Id="rId${idx + 6}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide${idx + 1}.xml"/>`
        ).join('\n');

        zip.addFile('ppt/_rels/presentation.xml.rels',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/presProps" Target="presProps.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/viewProps" Target="viewProps.xml"/>
  <Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="theme/theme1.xml"/>
  <Relationship Id="rId5" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/tableStyles" Target="tableStyles.xml"/>
${slideRelsEntries}
</Relationships>`);

        zip.addFile('ppt/presProps.xml',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:presentationPr xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"/>`);

        zip.addFile('ppt/viewProps.xml',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:viewPr xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:normalViewPr><p:restoredLeft sz="15620"/><p:restoredTop sz="94660"/></p:normalViewPr>
  <p:slideViewPr><p:cSldViewPr><p:cViewPr varScale="1"><p:scale><a:sx n="100" d="100"/><a:sy n="100" d="100"/></p:scale><p:origin x="0" y="0"/></p:cViewPr></p:cSldViewPr></p:slideViewPr>
  <p:gridSpacing cx="76200" cy="76200"/>
</p:viewPr>`);

        zip.addFile('ppt/tableStyles.xml',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:tblStyleLst xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" def="{5C22544A-7EE6-4342-B048-85BDC9FD1C3A}"/>`);

        zip.addFile('ppt/theme/theme1.xml',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Office Theme">
  <a:themeElements>
    <a:clrScheme name="Office">
      <a:dk1><a:sysClr val="windowText" lastClr="000000"/></a:dk1>
      <a:lt1><a:sysClr val="window" lastClr="FFFFFF"/></a:lt1>
      <a:dk2><a:srgbClr val="1F497D"/></a:dk2>
      <a:lt2><a:srgbClr val="EEECE1"/></a:lt2>
      <a:accent1><a:srgbClr val="2563EB"/></a:accent1>
      <a:accent2><a:srgbClr val="EA580C"/></a:accent2>
      <a:accent3><a:srgbClr val="16A34A"/></a:accent3>
      <a:accent4><a:srgbClr val="7C3AED"/></a:accent4>
      <a:accent5><a:srgbClr val="0891B2"/></a:accent5>
      <a:accent6><a:srgbClr val="D97706"/></a:accent6>
      <a:hlink><a:srgbClr val="0000FF"/></a:hlink>
      <a:folHlink><a:srgbClr val="800080"/></a:folHlink>
    </a:clrScheme>
    <a:fontScheme name="Office">
      <a:majorFont><a:latin typeface="Arial"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont>
      <a:minorFont><a:latin typeface="Arial"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont>
    </a:fontScheme>
    <a:fmtScheme name="Office">
      <a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst>
      <a:lnStyleLst><a:ln w="9525" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln><a:ln w="19050" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln><a:ln w="25400" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln></a:lnStyleLst>
      <a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst>
      <a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst>
    </a:fmtScheme>
  </a:themeElements>
  <a:objectDefaults/>
  <a:extraClrSchemeLst/>
</a:theme>`);

        zip.addFile('ppt/slideMasters/slideMaster1.xml',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:bg><p:bgRef idx="1001"><a:schemeClr val="bg1"/></p:bgRef></p:bg>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
    </p:spTree>
  </p:cSld>
  <p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>
  <p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst>
  <p:txStyles>
    <p:titleStyle><a:lvl1pPr algn="ctr"><a:defRPr sz="4400"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mj-lt"/></a:defRPr></a:lvl1pPr></p:titleStyle>
    <p:bodyStyle><a:lvl1pPr algn="l"><a:defRPr sz="2400"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mn-lt"/></a:defRPr></a:lvl1pPr></p:bodyStyle>
    <p:otherStyle><a:defPPr><a:defRPr lang="vi-VN"/></a:defPPr></p:otherStyle>
  </p:txStyles>
</p:sldMaster>`);

        zip.addFile('ppt/slideMasters/_rels/slideMaster1.xml.rels',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/>
</Relationships>`);

        zip.addFile('ppt/slideLayouts/slideLayout1.xml',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" type="blank" preserve="1">
  <p:cSld name="Blank">
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
    </p:spTree>
  </p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:sldLayout>`);

        zip.addFile('ppt/slideLayouts/_rels/slideLayout1.xml.rels',
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/>
</Relationships>`);

        let addedMedia = false;
        slides.forEach((sl, idx) => {
            const slideNo = idx + 1;
            const isCover = idx === 0;
            const hasImage = !!sl.hasImage;
            const shapesXml = [];
            let shapeId = 2;

            const titleText = sl.slideTitle || sl.title || `Trang ${slideNo}`;
            const titleStyle = Object.assign({
                fontSizePt: isCover ? 38 : 30,
                bold: true,
                italic: false,
                underline: false,
                color: '14213D',
                fontName: 'Arial',
                align: isCover ? 'ctr' : 'l',
                bullet: false
            }, sl.titleStyle || {});
            const titleP = buildPptxParagraphXml(titleText, titleStyle);
            shapesXml.push(buildPptxTextShapeXml({
                id: shapeId++,
                name: 'TitleBox',
                x: 685800,
                y: isCover ? 1600000 : 457200,
                cx: 10820400,
                cy: 1100000,
                paragraphsXml: titleP
            }));

            const bodyLines = Array.isArray(sl.pptxLines)
                ? sl.pptxLines
                : (Array.isArray(sl.lines) ? sl.lines : (sl.body ? [sl.body] : []));
            const cleanLines = bodyLines
                .map(l => (typeof l === 'object' && l !== null)
                    ? Object.assign({}, l, { text: String(l.text || '').trim() })
                    : { text: String(l || '').trim() })
                .filter(l => l.text);

            const defaultBodyStyle = Object.assign({
                fontSizePt: isCover ? 24 : 22,
                bold: false,
                italic: false,
                underline: false,
                color: '334155',
                fontName: 'Arial',
                align: isCover ? 'ctr' : 'l',
                bullet: false
            }, sl.bodyStyle || {});

            if (hasImage) {
                if (!addedMedia) {
                    zip.addFile('ppt/media/image1.png', imageBytes);
                    addedMedia = true;
                }
                shapesXml.push(buildPptxPicShapeXml({
                    id: shapeId++,
                    name: 'Picture1',
                    rId: 'rIdImg1',
                    x: 2950000,
                    y: 1650000,
                    cx: 6292000,
                    cy: 4128000
                }));
                if (cleanLines.length > 0) {
                    const capPs = cleanLines.map(lineObj => buildPptxParagraphXml(lineObj.text, Object.assign({
                        fontSizePt: 20,
                        bold: false,
                        color: '334155',
                        align: 'ctr'
                    }, lineObj))).join('');
                    shapesXml.push(buildPptxTextShapeXml({
                        id: shapeId++,
                        name: 'CaptionBox',
                        x: 914400,
                        y: 5900000,
                        cx: 10363200,
                        cy: 750000,
                        paragraphsXml: capPs
                    }));
                }
            } else if (cleanLines.length > 0) {
                const bodyPs = cleanLines.map(lineObj => buildPptxParagraphXml(
                    lineObj.text,
                    Object.assign({}, defaultBodyStyle, lineObj)
                )).join('');
                shapesXml.push(buildPptxTextShapeXml({
                    id: shapeId++,
                    name: 'BodyBox',
                    x: 685800,
                    y: isCover ? 3100000 : 1800000,
                    cx: 10820400,
                    cy: isCover ? 2600000 : 4200000,
                    paragraphsXml: bodyPs
                }));
            }

            const bgHex = sl.bgHex || 'FFFFFF';
            const slideXml =
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:bg><p:bgPr><a:solidFill><a:srgbClr val="${bgHex}"/></a:solidFill><a:effectLst/></p:bgPr></p:bg>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
      ${shapesXml.join('\n      ')}
    </p:spTree>
  </p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:sld>`;

            zip.addFile(`ppt/slides/slide${slideNo}.xml`, slideXml);

            const imgRel = hasImage
                ? `\n  <Relationship Id="rIdImg1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/image1.png"/>`
                : '';
            zip.addFile(`ppt/slides/_rels/slide${slideNo}.xml.rels`,
`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>${imgRel}
</Relationships>`);
        });

        return zip.buildUint8Array();
    }

    async function createPptxBlob(slidesSpec = [], options = {}) {
        const bytes = await createPptxBytes(slidesSpec, options);
        return new Blob([bytes], {
            type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation'
        });
    }

    async function downloadPptx(filename = 'BaiTrinhChieu.pptx', slidesSpec = [], options = {}) {
        const blob = await createPptxBlob(slidesSpec, options);
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 2500);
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

            // 2. Theme colors & fonts
            const themeColors = {};
            const themeFonts = { major: 'Calibri', minor: 'Calibri' };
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
                    const majFont = getDescendantsByLocalName(themeDoc, 'majorFont')[0];
                    const minFont = getDescendantsByLocalName(themeDoc, 'minorFont')[0];
                    const majLat = majFont && getFirstChildByLocalName(majFont, 'latin');
                    const minLat = minFont && getFirstChildByLocalName(minFont, 'latin');
                    if (majLat && majLat.getAttribute('typeface')) themeFonts.major = majLat.getAttribute('typeface');
                    if (minLat && minLat.getAttribute('typeface')) themeFonts.minor = minLat.getAttribute('typeface');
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
                slides.push(PptxDocument.parseSlide(xmlDoc, rawXml, slideSize, themeColors, i, themeFonts));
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

        static resolveFontTypeface(rawFace, themeFonts) {
            const face = String(rawFace || '').trim();
            if (!face) return '';
            if (face === '+mj-lt' || face === '+mj-cs') return (themeFonts && themeFonts.major) || 'Calibri';
            if (face === '+mn-lt' || face === '+mn-cs') return (themeFonts && themeFonts.minor) || 'Calibri';
            return face;
        }

        static extractRunProps(rPr, themeColors, themeFonts) {
            if (!rPr) return {};
            const out = {};
            const szAttr = rPr.getAttribute('sz');
            if (szAttr !== null && szAttr !== '') {
                const szNum = parseInt(szAttr, 10);
                if (!Number.isNaN(szNum) && szNum > 0) out.fontSizePt = szNum / 100;
            }
            const bAttr = rPr.getAttribute('b');
            if (bAttr !== null) out.bold = (bAttr === '1' || bAttr === 'true');
            const iAttr = rPr.getAttribute('i');
            if (iAttr !== null) out.italic = (iAttr === '1' || iAttr === 'true');
            const uAttr = rPr.getAttribute('u');
            if (uAttr !== null) out.underline = (uAttr !== '' && uAttr !== 'none');

            const fill = PptxDocument.extractFillColor(rPr, themeColors);
            if (fill) out.color = fill;

            const lat = getFirstChildByLocalName(rPr, 'latin') || getFirstChildByLocalName(rPr, 'cs');
            if (lat && lat.getAttribute('typeface')) {
                out.fontName = PptxDocument.resolveFontTypeface(lat.getAttribute('typeface'), themeFonts);
            }
            return out;
        }

        static parseSlide(xmlDoc, rawXml, slideSize, themeColors, slideIndex, themeFonts = {}) {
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
                const nvPr = nvSpPr ? getFirstChildByLocalName(nvSpPr, 'nvPr') : null;
                const phEl = nvPr ? getFirstChildByLocalName(nvPr, 'ph') : null;
                const phType = phEl ? (phEl.getAttribute('type') || 'body') : '';
                const name = cNvPr ? (cNvPr.getAttribute('name') || '') : '';
                const isTitlePlaceholder = /title/i.test(phType) || /^title/i.test(name);
                const isBodyPlaceholder = Boolean(phEl && !isTitlePlaceholder && !/^(sldNum|dt|ftr|hdr)$/i.test(phType));

                const txBody = getFirstChildByLocalName(sp, 'txBody');
                const lstStyle = txBody ? getFirstChildByLocalName(txBody, 'lstStyle') : null;
                const lvl1 = lstStyle ? getFirstChildByLocalName(lstStyle, 'lvl1pPr') : null;
                const lstDefProps = PptxDocument.extractRunProps(lvl1 ? getFirstChildByLocalName(lvl1, 'defRPr') : null, themeColors, themeFonts);
                const pEls = txBody ? getChildrenByLocalName(txBody, 'p') : [];
                const shapeParagraphs = [];

                pEls.forEach((pEl, pIdx) => {
                    const tAll = getDescendantsByLocalName(pEl, 't');
                    const paraText = tAll.map(t => t.textContent || '').join('').trim();
                    if (!paraText) return;

                    const pPr = getFirstChildByLocalName(pEl, 'pPr');
                    const hasBuNone = !!(pPr && getFirstChildByLocalName(pPr, 'buNone'));
                    const hasExplicitBullet = !!(pPr && (
                        getFirstChildByLocalName(pPr, 'buChar') ||
                        getFirstChildByLocalName(pPr, 'buAutoNum') ||
                        getFirstChildByLocalName(pPr, 'buBlip')
                    ));
                    const hasBullet = !hasBuNone && (hasExplicitBullet || isBodyPlaceholder);

                    const pDefProps = PptxDocument.extractRunProps(pPr ? getFirstChildByLocalName(pPr, 'defRPr') : null, themeColors, themeFonts);
                    const endProps = PptxDocument.extractRunProps(getFirstChildByLocalName(pEl, 'endParaRPr'), themeColors, themeFonts);
                    const baseProps = Object.assign({
                        fontSizePt: isTitlePlaceholder ? 44 : 18,
                        bold: false,
                        italic: false,
                        underline: false,
                        color: { hex: null, theme: null, group: 'BLACK' },
                        fontName: (themeFonts && themeFonts.minor) || 'Arial'
                    }, lstDefProps, endProps, pDefProps);

                    const rEls = getChildrenByLocalName(pEl, 'r');
                    const runs = [];
                    let totalWeight = 0;
                    let boldWeight = 0;
                    let italicWeight = 0;
                    let underlineWeight = 0;
                    let maxFontSizePt = 0;
                    let minFontSizePt = Infinity;
                    const sizeWeights = new Map();
                    const colorWeights = new Map();
                    const colorGroupSet = new Set();
                    const fontNameSet = new Set();

                    rEls.forEach(rEl => {
                        const rText = getDescendantsByLocalName(rEl, 't').map(t => t.textContent || '').join('');
                        const trimmed = rText.trim();
                        const rProps = Object.assign({}, baseProps, PptxDocument.extractRunProps(getFirstChildByLocalName(rEl, 'rPr'), themeColors, themeFonts));
                        runs.push({ text: rText, ...rProps });
                        if (!trimmed) return;

                        const w = trimmed.length;
                        totalWeight += w;
                        if (rProps.bold) boldWeight += w;
                        if (rProps.italic) italicWeight += w;
                        if (rProps.underline) underlineWeight += w;

                        const sz = Number(rProps.fontSizePt) || baseProps.fontSizePt;
                        if (sz > maxFontSizePt) maxFontSizePt = sz;
                        if (sz < minFontSizePt) minFontSizePt = sz;
                        sizeWeights.set(sz, (sizeWeights.get(sz) || 0) + w);

                        const cGrp = (rProps.color && rProps.color.group) || 'BLACK';
                        colorGroupSet.add(cGrp);
                        colorWeights.set(cGrp, (colorWeights.get(cGrp) || 0) + w);

                        if (rProps.fontName) fontNameSet.add(rProps.fontName.toLowerCase());
                    });

                    let dominantSize = baseProps.fontSizePt;
                    let bestSzW = -1;
                    sizeWeights.forEach((w, sz) => { if (w > bestSzW) { bestSzW = w; dominantSize = sz; } });

                    let dominantColor = 'BLACK';
                    let bestClrW = -1;
                    colorWeights.forEach((w, grp) => { if (w > bestClrW) { bestClrW = w; dominantColor = grp; } });

                    const safeWeight = totalWeight || 1;
                    const colorGroups = Array.from(colorGroupSet);
                    const pInfo = {
                        shapeIndex: spIdx,
                        shapeName: name,
                        phType,
                        isTitlePlaceholder,
                        isBodyPlaceholder,
                        paraIndex: pIdx,
                        text: paraText,
                        normText: normalizeText(paraText),
                        runs,
                        fontSizePt: dominantSize,
                        maxFontSizePt: maxFontSizePt || dominantSize,
                        minFontSizePt: minFontSizePt === Infinity ? dominantSize : minFontSizePt,
                        bold: (boldWeight / safeWeight) >= 0.6,
                        italic: (italicWeight / safeWeight) >= 0.6,
                        underline: (underlineWeight / safeWeight) >= 0.6,
                        anyBold: boldWeight > 0,
                        anyItalic: italicWeight > 0,
                        anyUnderline: underlineWeight > 0,
                        colorGroup: dominantColor,
                        colorGroups,
                        hasNonBlackColor: colorGroups.some(g => g !== 'BLACK' && g !== 'WHITE'),
                        fontNames: Array.from(fontNameSet),
                        hasBullet
                    };
                    shapeParagraphs.push(pInfo);
                    paragraphs.push(pInfo);
                });

                if (shapeParagraphs.length > 0) {
                    shapes.push({
                        index: spIdx,
                        name,
                        phType,
                        isTitlePlaceholder,
                        isBodyPlaceholder,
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

        static pickTargetParagraphs(slide, rule) {
            if (!slide || !Array.isArray(slide.paragraphs)) return [];
            const target = rule.target || 'all';
            if (target === 'match') {
                const kws = (Array.isArray(rule.matchKeywords) ? rule.matchKeywords : []).map(normalizeText).filter(Boolean);
                if (!kws.length) return slide.paragraphs;
                return slide.paragraphs.filter(p => kws.some(kw => p.normText.includes(kw)));
            }
            if (target === 'title') {
                const titles = slide.paragraphs.filter(p => p.isTitlePlaceholder);
                if (titles.length > 0) return titles;
                return slide.paragraphs.length > 0 ? [slide.paragraphs[0]] : [];
            }
            if (target === 'body') {
                const bodies = slide.paragraphs.filter(p => !p.isTitlePlaceholder);
                if (bodies.length > 0) return bodies;
                return slide.paragraphs.length > 1 ? slide.paragraphs.slice(1) : [];
            }
            return slide.paragraphs;
        }

        static formatColorLabels(groups) {
            const MAP = { RED: 'Đỏ', ORANGE: 'Cam', BLUE: 'Xanh dương', GREEN: 'Xanh lá', PURPLE: 'Tím', BLACK: 'Đen' };
            return (groups || []).map(g => MAP[g] || g).join(' / ');
        }

        static evaluateRule(doc, rule, fileName = '') {
            const base = { id: rule.id || '', name: rule.name || '' };

            if (rule.type === 'slide_count') {
                const minSlides = rule.minSlides || 1;
                const actual = doc.slideCount;
                if (actual >= minSlides) {
                    return {
                        ...base,
                        passed: true,
                        message: `${rule.name}: Đã tạo ${actual} trang chiếu (yêu cầu ≥ ${minSlides} trang).`
                    };
                }
                return {
                    ...base,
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
                        ...base,
                        passed: false,
                        message: `${rule.name}: Chưa thấy Trang ${pageNo} trong tệp PowerPoint!`
                    };
                }
                const targetParas = rule.target ? PptxGraderEngine.pickTargetParagraphs(slide, rule) : slide.paragraphs;
                const cleanText = targetParas.map(p => p.text).join('\n').trim();
                const normAll = normalizeText(cleanText);
                const errs = [];
                const minChars = rule.minChars || 4;
                if (cleanText.length < minChars) {
                    errs.push(`Trang ${pageNo} chưa có đủ nội dung chữ`);
                }
                if (rule.minLines && targetParas.length < rule.minLines) {
                    errs.push(`Trang ${pageNo} mới có ${targetParas.length} dòng (cần ≥ ${rule.minLines} dòng)`);
                }
                if (rule.requireVietnamese && cleanText.length >= minChars && !VIETNAMESE_DIACRITIC_RE.test(cleanText)) {
                    errs.push(`Trang ${pageNo} chưa có dấu tiếng Việt (nhớ bật Unikey chữ V)`);
                }
                if (rule.requireUpperAndLower && cleanText.length >= minChars) {
                    if (!UPPERCASE_RE.test(cleanText)) errs.push(`Trang ${pageNo} chưa có chữ hoa (nhấn giữ Shift)`);
                    if (!LOWERCASE_RE.test(cleanText)) errs.push(`Trang ${pageNo} đang viết toàn chữ hoa, cần có cả chữ thường`);
                }
                if (Array.isArray(rule.disallowSubstrings) && rule.disallowSubstrings.length > 0) {
                    const stillHasTemplate = rule.disallowSubstrings.some(sub => normAll.includes(normalizeText(sub)));
                    if (stillHasTemplate) {
                        errs.push(`Em hãy thay dòng chữ gợi ý mẫu bằng Họ tên và Tên trường thật của em nhé`);
                    }
                }
                if (errs.length === 0) {
                    const preview = cleanText.replace(/\s+/g, ' ').slice(0, 48);
                    return {
                        ...base,
                        passed: true,
                        message: `${rule.name}: Đạt chuẩn! (Trang ${pageNo}: "${preview}${cleanText.length > 48 ? '...' : ''}")`
                    };
                }
                return {
                    ...base,
                    passed: false,
                    message: `${rule.name}: ${errs.join('; ')}.`
                };
            }

            if (rule.type === 'slide_para_format') {
                const idx = Number(rule.slideIndex) || 0;
                const pageNo = idx + 1;
                const slide = doc.slides[idx];
                if (!slide) {
                    return {
                        ...base,
                        passed: false,
                        message: `${rule.name}: Chưa thấy Trang ${pageNo} trong tệp PowerPoint!`
                    };
                }
                const paras = PptxGraderEngine.pickTargetParagraphs(slide, rule);
                if (paras.length === 0) {
                    return {
                        ...base,
                        passed: false,
                        message: `${rule.name}: Không tìm thấy dòng chữ cần định dạng ở Trang ${pageNo}.`
                    };
                }

                const checkOnePara = (p) => {
                    const errs = [];
                    const effSize = Math.max(Number(p.fontSizePt) || 0, Number(p.maxFontSizePt) || 0);
                    if (rule.minSizePt && effSize < rule.minSizePt) {
                        errs.push(`cỡ chữ mới là ${Math.round(effSize)} (cần ≥ ${rule.minSizePt})`);
                    }
                    if (rule.maxSizePt && effSize > rule.maxSizePt) {
                        errs.push(`cỡ chữ đang là ${Math.round(effSize)} (cần ≤ ${rule.maxSizePt})`);
                    }
                    if (rule.requireBold === true && !p.bold) {
                        errs.push('chưa bật In đậm (B)');
                    }
                    if (rule.requireItalic === true && !p.italic) {
                        errs.push('chưa bật In nghiêng (I)');
                    }
                    if (rule.requireUnderline === true && !p.underline) {
                        errs.push('chưa bật Gạch chân (U)');
                    }
                    if (Array.isArray(rule.allowedColorGroups) && rule.allowedColorGroups.length > 0) {
                        const okColor = p.colorGroups.some(g => rule.allowedColorGroups.includes(g));
                        if (!okColor) {
                            errs.push(`chưa đổi sang màu ${PptxGraderEngine.formatColorLabels(rule.allowedColorGroups)}`);
                        }
                    } else if (rule.requireNonBlackColor && !p.hasNonBlackColor) {
                        errs.push('chưa đổi màu chữ nổi bật (đang là màu đen)');
                    }
                    if (rule.requireBullet === true && !p.hasBullet) {
                        errs.push('chưa bật Gạch đầu dòng (Bullets)');
                    }
                    if (Array.isArray(rule.allowedFonts) && rule.allowedFonts.length > 0) {
                        const allowedLow = rule.allowedFonts.map(f => String(f).toLowerCase());
                        const okFont = p.fontNames.some(fn => allowedLow.includes(fn));
                        if (!okFont) errs.push(`chưa đổi phông chữ (${rule.allowedFonts.join(' / ')})`);
                    }
                    if (rule.requireFontChangedFrom) {
                        const origLow = String(rule.requireFontChangedFrom).toLowerCase();
                        if (!p.fontNames.some(fn => fn && fn !== origLow)) {
                            errs.push(`chưa đổi phông chữ khác ${rule.requireFontChangedFrom}`);
                        }
                    }
                    return errs;
                };

                const evaluated = paras.map(p => ({ p, errs: checkOnePara(p) }));
                const passedParas = evaluated.filter(x => x.errs.length === 0);
                const minMatched = Number(rule.minMatchedParas) || 1;
                if (passedParas.length >= minMatched) {
                    return {
                        ...base,
                        passed: true,
                        message: `${rule.name}: Đạt chuẩn (${passedParas.length}/${paras.length} dòng ở Trang ${pageNo})!`
                    };
                }
                const firstFail = evaluated.find(x => x.errs.length > 0);
                const extraNeed = minMatched > 1 ? ` (mới đạt ${passedParas.length}/${minMatched} dòng)` : '';
                return {
                    ...base,
                    passed: false,
                    message: `${rule.name}: Trang ${pageNo} ${firstFail ? firstFail.errs.join(', ') : 'chưa đạt định dạng'}${extraNeed}.`
                };
            }

            if (rule.type === 'slide_style_variety') {
                const idx = Number(rule.slideIndex) || 0;
                const pageNo = idx + 1;
                const slide = doc.slides[idx];
                if (!slide) {
                    return {
                        ...base,
                        passed: false,
                        message: `${rule.name}: Chưa thấy Trang ${pageNo} trong tệp PowerPoint!`
                    };
                }
                const paras = rule.target ? PptxGraderEngine.pickTargetParagraphs(slide, rule) : slide.paragraphs;
                const errs = [];
                if (rule.minLargeSizePt) {
                    const maxSz = paras.reduce((m, p) => Math.max(m, Number(p.maxFontSizePt) || Number(p.fontSizePt) || 0), 0);
                    if (maxSz < rule.minLargeSizePt) {
                        errs.push(`chưa chỉnh cỡ chữ lớn (cao nhất mới là ${Math.round(maxSz)}, cần ≥ ${rule.minLargeSizePt})`);
                    }
                }
                if (rule.requireAnyBoldOrItalic) {
                    const hasBI = paras.some(p => p.anyBold || p.anyItalic);
                    if (!hasBI) errs.push('chưa dùng kiểu chữ In đậm (B) hoặc In nghiêng (I)');
                }
                if (rule.requireColoredText) {
                    const hasClr = paras.some(p => p.hasNonBlackColor);
                    if (!hasClr) errs.push('chưa đổi màu chữ nổi bật (đang là màu đen)');
                }
                if (errs.length === 0) {
                    return {
                        ...base,
                        passed: true,
                        message: `${rule.name}: Định dạng Trang ${pageNo} rất nổi bật và hài hòa!`
                    };
                }
                return {
                    ...base,
                    passed: false,
                    message: `${rule.name}: Trang ${pageNo} ${errs.join('; ')}.`
                };
            }

            if (rule.type === 'slide_image_exists') {
                const idx = Number(rule.slideIndex) || 0;
                const pageNo = idx + 1;
                const slide = doc.slides[idx];
                if (!slide) {
                    return {
                        ...base,
                        passed: false,
                        message: `${rule.name}: Chưa thấy Trang ${pageNo} trong tệp PowerPoint!`
                    };
                }
                const minImages = rule.minImages || 1;
                if (slide.pictures.length >= minImages) {
                    return {
                        ...base,
                        passed: true,
                        message: `${rule.name}: Đã chèn ${slide.pictures.length} hình ảnh minh họa vào Trang ${pageNo}!`
                    };
                }
                return {
                    ...base,
                    passed: false,
                    message: `${rule.name}: Chưa thấy hình ảnh trên Trang ${pageNo} (Vào thẻ Insert → Pictures để chèn ảnh).`
                };
            }

            if (rule.type === 'filename_match') {
                const rawName = String(fileName || '').replace(/\.pptx$/i, '').trim();
                const normName = normalizeText(rawName).replace(/[_-]+/g, ' ');
                if (!rawName) {
                    return { ...base, passed: false, message: `${rule.name}: Không đọc được tên tệp.` };
                }
                if (rule.disallowDefault && /^(presentation\d*|slide\d*|untitled\d*|new microsoft powerpoint.*)$/i.test(rawName)) {
                    return {
                        ...base,
                        passed: false,
                        message: `${rule.name}: Tên tệp đang là mặc định "${fileName}"! Cần đổi tên gợi nhớ (VD: Canh dep que huong.pptx).`
                    };
                }
                const keywords = Array.isArray(rule.acceptedKeywords) ? rule.acceptedKeywords : [];
                if (keywords.length > 0) {
                    const matched = keywords.some(kw => normName.includes(normalizeText(kw)));
                    if (!matched) {
                        return {
                            ...base,
                            passed: false,
                            message: `${rule.name}: Tên tệp "${fileName}" chưa gợi nhớ chủ đề (gợi ý: Canh dep que huong.pptx hoặc Truong em.pptx).`
                        };
                    }
                }
                return {
                    ...base,
                    passed: true,
                    message: `${rule.name}: Đặt tên tệp "${fileName}" rõ ràng, dễ tìm!`
                };
            }

            return { ...base, passed: true, message: `${rule.name}: Hợp lệ.` };
        }

        static async gradeFile(file, rules = []) {
            try {
                const doc = await PptxGraderEngine.loadDocument(file);
                const fileName = (file && file.name) ? file.name : '';
                const details = rules.map(r => PptxGraderEngine.evaluateRule(doc, r, fileName));
                const passedCount = details.filter(d => d.passed).length;
                const totalCount = details.length;
                const pass = totalCount > 0 ? (passedCount === totalCount) : true;
                const slidesPreview = (doc.slides || []).map((sl, idx) => ({
                    page: idx + 1,
                    text: String(sl.allText || '').replace(/\s+/g, ' ').trim().slice(0, 180),
                    lines: sl.nonEmptyLineCount || 0,
                    images: (sl.pictures || []).length
                }));
                return { pass, passedCount, totalCount, slideCount: doc.slideCount, details, slidesPreview };
            } catch (err) {
                return {
                    pass: false,
                    passedCount: 0,
                    totalCount: rules.length,
                    slideCount: 0,
                    details: [{ passed: false, message: `Lỗi đọc tệp .pptx: ${err.message || 'Tệp không hợp lệ'}` }],
                    slidesPreview: []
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
        loadSchoolGateBytes,
        downloadSampleImage,
        createPptxBytes,
        createPptxBlob,
        downloadPptx,
        setupDropzone,
        gradeFile: (file, rules) => PptxGraderEngine.gradeFile(file, rules),
        gradePptxFile: (file, rules) => PptxGraderEngine.gradeFile(file, rules),
        loadDocument: (input) => PptxGraderEngine.loadDocument(input)
    };
})(typeof window !== 'undefined' ? window : globalThis);
