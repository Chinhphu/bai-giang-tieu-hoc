/**
 * PPTX-GRADER.JS - Auto-Grading & Starter Generator for Microsoft PowerPoint (.pptx) Files
 * 100% Offline-First | Zero External Dependencies | Pure JavaScript & Web Standards
 * Compatible with file:/// and modern browsers (DecompressionStream 'deflate-raw')
 *
 * Capabilities:
 * - Reuse SimpleZipBuilder / SimpleZipReader / classifyColorGroup from DocxGrader when loaded,
 *   or provide standalone fallback implementations.
 * - Generate valid 16:9 single-slide .pptx starter files (slideMaster, slideLayout, theme, presProps, viewProps, tableStyles, slide1, media)
 *   that open cleanly in PowerPoint 2010-365, LibreOffice Impress, and WPS Presentation.
 * - Parse ppt/slides/slide1.xml & ppt/theme/theme1.xml & ppt/presentation.xml.
 * - Evaluate PowerPoint rules for 4 stages:
 *   1) title_format   (fontFamily, fontSize pt, bold, italic, underline, color, align)
 *   2) body_format    (fontFamily, fontSize pt, bullets, lastLine/targets bold/italic/underline/color/align)
 *   3) image_arrange  (image_exists, position: left/right/center, minWidthEmu, picture_border, picture_style)
 *   4) slide_style    (slide_bg_color, slide_bg_gradient, slide_transition, shape_fill, shape_outline, combos)
 */

(function (window) {
    'use strict';

    // =========================================================================
    // 1. SHARED OOXML CORE UTILITIES (ZIP, Color, XML, Dropzone)
    // =========================================================================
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

    // =========================================================================
    // 2. OFFLINE VIETNAM LANDSCAPE PNG ILLUSTRATION (CANVAS + FALLBACK)
    // =========================================================================
    let cachedLandscapeBytes = null;
    // Tiny valid 1x1 PNG fallback in case canvas is unavailable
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
                canvas.width = 600;
                canvas.height = 400;
                const ctx = canvas.getContext('2d');
                if (ctx) {
                    // Sky gradient
                    const sky = ctx.createLinearGradient(0, 0, 0, 260);
                    sky.addColorStop(0, '#38bdf8');
                    sky.addColorStop(0.65, '#bae6fd');
                    sky.addColorStop(1, '#fef3c7');
                    ctx.fillStyle = sky;
                    ctx.fillRect(0, 0, 600, 400);

                    // Golden sun
                    ctx.beginPath();
                    ctx.arc(485, 88, 44, 0, Math.PI * 2);
                    ctx.fillStyle = '#facc15';
                    ctx.fill();
                    ctx.beginPath();
                    ctx.arc(485, 88, 58, 0, Math.PI * 2);
                    ctx.fillStyle = 'rgba(250, 204, 21, 0.25)';
                    ctx.fill();

                    // Distant limestone islets (Ha Long Bay style)
                    ctx.fillStyle = '#0f766e';
                    const islands = [
                        [60, 250, 120, 95],
                        [150, 250, 145, 130],
                        [275, 250, 110, 82],
                        [390, 250, 150, 115]
                    ];
                    islands.forEach(([x, baseY, w, h]) => {
                        ctx.beginPath();
                        ctx.moveTo(x, baseY);
                        ctx.quadraticCurveTo(x + w * 0.25, baseY - h, x + w * 0.5, baseY - h * 0.92);
                        ctx.quadraticCurveTo(x + w * 0.8, baseY - h * 0.85, x + w, baseY);
                        ctx.closePath();
                        ctx.fill();
                    });

                    // Emerald sea
                    const sea = ctx.createLinearGradient(0, 245, 0, 400);
                    sea.addColorStop(0, '#0284c7');
                    sea.addColorStop(1, '#0369a1');
                    ctx.fillStyle = sea;
                    ctx.fillRect(0, 248, 600, 152);

                    // Sun shimmer on water
                    ctx.fillStyle = 'rgba(254, 240, 138, 0.55)';
                    for (let i = 0; i < 6; i++) {
                        ctx.fillRect(450 + i * 4, 265 + i * 18, 70 - i * 8, 5);
                    }

                    // Traditional sailboat
                    ctx.fillStyle = '#78350f';
                    ctx.beginPath();
                    ctx.moveTo(190, 315);
                    ctx.lineTo(310, 315);
                    ctx.lineTo(290, 338);
                    ctx.lineTo(210, 338);
                    ctx.closePath();
                    ctx.fill();

                    // Sails (Vietnamese red/orange sail)
                    ctx.fillStyle = '#ea580c';
                    ctx.beginPath();
                    ctx.moveTo(248, 310);
                    ctx.lineTo(248, 212);
                    ctx.lineTo(306, 298);
                    ctx.closePath();
                    ctx.fill();

                    ctx.fillStyle = '#f97316';
                    ctx.beginPath();
                    ctx.moveTo(242, 310);
                    ctx.lineTo(242, 232);
                    ctx.lineTo(198, 298);
                    ctx.closePath();
                    ctx.fill();

                    // Caption ribbon
                    ctx.fillStyle = 'rgba(20, 33, 61, 0.78)';
                    ctx.fillRect(0, 360, 600, 40);
                    ctx.fillStyle = '#fde047';
                    ctx.font = 'bold 20px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText('VỊNH HẠ LONG • CẢNH ĐẸP VIỆT NAM', 300, 387);

                    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
                    if (blob) {
                        const buf = await blob.arrayBuffer();
                        cachedLandscapeBytes = new Uint8Array(buf);
                        return cachedLandscapeBytes;
                    }
                }
            }
        } catch (e) { }
        cachedLandscapeBytes = base64ToUint8(TINY_FALLBACK_PNG_BASE64);
        return cachedLandscapeBytes;
    }

    // =========================================================================
    // 3. VALID MINIMAL 1-SLIDE .PPTX STARTER GENERATOR (16:9 WIDESCREEN)
    // =========================================================================

    async function createStarterPptxBlob(options = {}) {
        const zip = new SimpleZipBuilder();
        const imgBytes = options.imageBytes || await loadVietnamLandscapeBytes();

        const titleText = options.titleText || 'cảnh đẹp quê hương việt nam';
        const bodyLines = Array.isArray(options.bodyLines) && options.bodyLines.length > 0
            ? options.bodyLines
            : [
                'Vịnh Hạ Long: Di sản thiên nhiên kỳ vĩ với hàng nghìn đảo đá.',
                'Phố cổ Hội An: Đèn lồng rực rỡ bên dòng sông Hoài thơ mộng.',
                'Chợ nổi Cái Răng: Nét đẹp văn hóa miền Tây sông nước.',
                'Em yêu quê hương Việt Nam xanh – sạch – đẹp!'
            ];

        zip.addFile('[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  <Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>
  <Override PartName="/ppt/slides/slide1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>
  <Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>
  <Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>
  <Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>
  <Override PartName="/ppt/presProps.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationProps+xml"/>
  <Override PartName="/ppt/viewProps.xml" ContentType="application/vnd.openxmlformats-officedocument.viewProps+xml"/>
  <Override PartName="/ppt/tableStyles.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.tableStyles+xml"/>
</Types>`);

        zip.addFile('_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/>
</Relationships>`);

        zip.addFile('ppt/_rels/presentation.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide1.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/presProps" Target="presProps.xml"/>
  <Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/viewProps" Target="viewProps.xml"/>
  <Relationship Id="rId5" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="theme/theme1.xml"/>
  <Relationship Id="rId6" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/tableStyles" Target="tableStyles.xml"/>
</Relationships>`);

        zip.addFile('ppt/presentation.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
                xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
                xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"
                saveSubsetFonts="1">
  <p:sldMasterIdLst>
    <p:sldMasterId id="2147483648" r:id="rId1"/>
  </p:sldMasterIdLst>
  <p:sldIdLst>
    <p:sldId id="256" r:id="rId2"/>
  </p:sldIdLst>
  <p:sldSz cx="12192000" cy="6858000"/>
  <p:notesSz cx="6858000" cy="9144000"/>
</p:presentation>`);

        zip.addFile('ppt/presProps.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:presentationPr xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
                  xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
                  xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"/>`);

        zip.addFile('ppt/viewProps.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:viewPr xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
          xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
          xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:normalViewPr><p:restoredLeft sz="15620"/><p:restoredTop sz="94660"/></p:normalViewPr>
  <p:slideViewPr><p:cSldViewPr><p:cViewPr><p:scale><a:sx n="100" d="100"/><a:sy n="100" d="100"/></p:scale><p:origin x="0" y="0"/></p:cViewPr></p:cSldViewPr></p:slideViewPr>
</p:viewPr>`);

        zip.addFile('ppt/tableStyles.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:tblStyleLst xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" def="{5C22544A-7EE6-4342-B048-85BDC9FD1C3A}"/>`);

        zip.addFile('ppt/theme/theme1.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Lop4Theme">
  <a:themeElements>
    <a:clrScheme name="Lop4Colors">
      <a:dk1><a:srgbClr val="000000"/></a:dk1>
      <a:lt1><a:srgbClr val="FFFFFF"/></a:lt1>
      <a:dk2><a:srgbClr val="14213D"/></a:dk2>
      <a:lt2><a:srgbClr val="F4EFE6"/></a:lt2>
      <a:accent1><a:srgbClr val="2563EB"/></a:accent1>
      <a:accent2><a:srgbClr val="EA580C"/></a:accent2>
      <a:accent3><a:srgbClr val="DC2626"/></a:accent3>
      <a:accent4><a:srgbClr val="7C3AED"/></a:accent4>
      <a:accent5><a:srgbClr val="0EA5E9"/></a:accent5>
      <a:accent6><a:srgbClr val="16A34A"/></a:accent6>
      <a:hlink><a:srgbClr val="2563EB"/></a:hlink>
      <a:folHlink><a:srgbClr val="7C3AED"/></a:folHlink>
    </a:clrScheme>
    <a:fontScheme name="Office">
      <a:majorFont>
        <a:latin typeface="Calibri"/>
        <a:ea typeface=""/>
        <a:cs typeface=""/>
      </a:majorFont>
      <a:minorFont>
        <a:latin typeface="Calibri"/>
        <a:ea typeface=""/>
        <a:cs typeface=""/>
      </a:minorFont>
    </a:fontScheme>
    <a:fmtScheme name="Office">
      <a:fillStyleLst>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
      </a:fillStyleLst>
      <a:lnStyleLst>
        <a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln>
        <a:ln w="19050"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln>
        <a:ln w="25400"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln>
      </a:lnStyleLst>
      <a:effectStyleLst>
        <a:effectStyle><a:effectLst/></a:effectStyle>
        <a:effectStyle><a:effectLst/></a:effectStyle>
        <a:effectStyle><a:effectLst/></a:effectStyle>
      </a:effectStyleLst>
      <a:bgFillStyleLst>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
      </a:bgFillStyleLst>
    </a:fmtScheme>
  </a:themeElements>
</a:theme>`);

        zip.addFile('ppt/slideMasters/_rels/slideMaster1.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/>
</Relationships>`);

        zip.addFile('ppt/slideMasters/slideMaster1.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
             xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
             xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:bg>
      <p:bgRef idx="1001"><a:schemeClr val="bg1"/></p:bgRef>
    </p:bg>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
    </p:spTree>
  </p:cSld>
  <p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>
  <p:sldLayoutIdLst>
    <p:sldLayoutId id="2147483649" r:id="rId1"/>
  </p:sldLayoutIdLst>
</p:sldMaster>`);

        zip.addFile('ppt/slideLayouts/_rels/slideLayout1.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/>
</Relationships>`);

        zip.addFile('ppt/slideLayouts/slideLayout1.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
             xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
             xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"
             type="blank" preserve="1">
  <p:cSld name="Blank">
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
    </p:spTree>
  </p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:sldLayout>`);

        zip.addFile('ppt/slides/_rels/slide1.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/image1.png"/>
</Relationships>`);

        zip.addFile('ppt/media/image1.png', imgBytes);

        const bodyParasXml = bodyLines.map(line => `
        <a:p>
          <a:pPr algn="l"><a:buNone/></a:pPr>
          <a:r>
            <a:rPr lang="vi-VN" sz="1400" b="0" i="0" u="none" dirty="0">
              <a:solidFill><a:srgbClr val="1E293B"/></a:solidFill>
              <a:latin typeface="Calibri"/>
              <a:ea typeface="Calibri"/>
              <a:cs typeface="Calibri"/>
            </a:rPr>
            <a:t>${xmlEsc(line)}</a:t>
          </a:r>
        </a:p>`).join('');

        zip.addFile('ppt/slides/slide1.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
       xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
       xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:spTree>
      <p:nvGrpSpPr>
        <p:cNvPr id="1" name=""/>
        <p:cNvGrpSpPr/>
        <p:nvPr/>
      </p:nvGrpSpPr>
      <p:grpSpPr>
        <a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm>
      </p:grpSpPr>
      <p:sp>
        <p:nvSpPr>
          <p:cNvPr id="2" name="TitleBox"/>
          <p:cNvSpPr txBox="1"/>
          <p:nvPr/>
        </p:nvSpPr>
        <p:spPr>
          <a:xfrm><a:off x="685800" y="457200"/><a:ext cx="10820400" cy="1143000"/></a:xfrm>
          <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
          <a:noFill/>
        </p:spPr>
        <p:txBody>
          <a:bodyPr wrap="square" rtlCol="0"/>
          <a:lstStyle/>
          <a:p>
            <a:pPr algn="l"><a:buNone/></a:pPr>
            <a:r>
              <a:rPr lang="vi-VN" sz="2000" b="0" i="0" u="none" dirty="0">
                <a:solidFill><a:srgbClr val="000000"/></a:solidFill>
                <a:latin typeface="Calibri"/>
                <a:ea typeface="Calibri"/>
                <a:cs typeface="Calibri"/>
              </a:rPr>
              <a:t>${xmlEsc(titleText)}</a:t>
            </a:r>
          </a:p>
        </p:txBody>
      </p:sp>
      <p:sp>
        <p:nvSpPr>
          <p:cNvPr id="3" name="ContentBox"/>
          <p:cNvSpPr txBox="1"/>
          <p:nvPr/>
        </p:nvSpPr>
        <p:spPr>
          <a:xfrm><a:off x="685800" y="1828800"/><a:ext cx="6400800" cy="3048000"/></a:xfrm>
          <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
          <a:noFill/>
        </p:spPr>
        <p:txBody>
          <a:bodyPr wrap="square" rtlCol="0"/>
          <a:lstStyle/>
          ${bodyParasXml}
        </p:txBody>
      </p:sp>
      <p:pic>
        <p:nvPicPr>
          <p:cNvPr id="4" name="MinhHoa_QueHuong"/>
          <p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr>
          <p:nvPr/>
        </p:nvPicPr>
        <p:blipFill>
          <a:blip r:embed="rId2"/>
          <a:stretch><a:fillRect/></a:stretch>
        </p:blipFill>
        <p:spPr>
          <a:xfrm><a:off x="5250000" y="5100000"/><a:ext cx="1650000" cy="1100000"/></a:xfrm>
          <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
        </p:spPr>
      </p:pic>
    </p:spTree>
  </p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:sld>`);

        const bytes = zip.buildUint8Array();
        return new Blob([bytes], {
            type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation'
        });
    }

    async function downloadStarterPptx(filename = 'SlideChung_Lop4.pptx', options = {}) {
        const blob = await createStarterPptxBlob(options);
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
    // 4. PPTX XML PARSER (PptxDocument)
    // =========================================================================

    class PptxDocument {
        constructor({ slides = [], slideSize = { cx: 12192000, cy: 6858000 }, themeColors = {}, mediaFiles = [] }) {
            this.slides = slides;
            this.slideSize = slideSize;
            this.themeColors = themeColors;
            this.mediaFiles = mediaFiles;
            this.primarySlide = slides[0] || {
                shapes: [],
                pictures: [],
                hasBackgroundColor: false,
                hasBackgroundGradient: false,
                hasBackgroundImage: false,
                hasTransition: false,
                paragraphs: []
            };
        }

        static async fromZipReader(zipReader) {
            const parser = new DOMParser();

            // 1. Slide Size
            let slideSize = { cx: 12192000, cy: 6858000 };
            const presText = await zipReader.extractFileText('ppt/presentation.xml');
            if (presText) {
                const presDoc = parser.parseFromString(presText, 'application/xml');
                const sldSz = getDescendantsByLocalName(presDoc, 'sldSz')[0];
                if (sldSz) {
                    const cx = parseInt(sldSz.getAttribute('cx'), 10);
                    const cy = parseInt(sldSz.getAttribute('cy'), 10);
                    if (cx > 0 && cy > 0) slideSize = { cx, cy };
                }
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

            // 4. Slides (sorted slide1, slide2...)
            const slidePaths = zipReader.getFileNames()
                .filter(f => /^ppt\/slides\/slide\d+\.xml$/i.test(f))
                .sort((a, b) => {
                    const na = parseInt(a.match(/slide(\d+)/i)[1], 10);
                    const nb = parseInt(b.match(/slide(\d+)/i)[1], 10);
                    return na - nb;
                });

            const slides = [];
            for (const sp of slidePaths) {
                const rawXml = await zipReader.extractFileText(sp);
                if (!rawXml) continue;
                const xmlDoc = parser.parseFromString(rawXml, 'application/xml');
                slides.push(PptxDocument.parseSlide(xmlDoc, rawXml, slideSize, themeColors, mediaFiles));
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

        static parseSlide(xmlDoc, rawXml, slideSize, themeColors, mediaFiles) {
            const cSld = getDescendantsByLocalName(xmlDoc, 'cSld')[0];
            const spTree = cSld ? getFirstChildByLocalName(cSld, 'spTree') : null;

            // 1. Background inspection
            let hasBackgroundColor = false;
            let hasBackgroundGradient = false;
            let hasBackgroundImage = false;
            const bgEl = cSld ? getFirstChildByLocalName(cSld, 'bg') : null;
            if (bgEl) {
                const bgPr = getFirstChildByLocalName(bgEl, 'bgPr');
                if (bgPr) {
                    if (getFirstChildByLocalName(bgPr, 'gradFill')) {
                        hasBackgroundGradient = true;
                        hasBackgroundColor = true;
                    }
                    if (getFirstChildByLocalName(bgPr, 'blipFill') || getFirstChildByLocalName(bgPr, 'pattFill')) {
                        hasBackgroundImage = true;
                        hasBackgroundColor = true;
                    }
                    const solid = PptxDocument.extractFillColor(bgPr, themeColors);
                    if (solid && solid.group !== 'WHITE') {
                        hasBackgroundColor = true;
                    }
                }
                const bgRef = getFirstChildByLocalName(bgEl, 'bgRef');
                if (bgRef) {
                    const idx = parseInt(bgRef.getAttribute('idx') || '0', 10);
                    const srgb = getFirstChildByLocalName(bgRef, 'srgbClr');
                    const scheme = getFirstChildByLocalName(bgRef, 'schemeClr');
                    const themeName = scheme ? scheme.getAttribute('val') : '';
                    const hex = srgb ? srgb.getAttribute('val') : (themeColors[themeName] || '');
                    const grp = classifyColorGroup(hex, themeName);
                    if (idx > 0 && grp !== 'WHITE') {
                        hasBackgroundColor = true;
                    }
                }
            }

            // 2. Transition inspection (handles p:transition and mc:AlternateContent)
            const hasTransition = getDescendantsByLocalName(xmlDoc, 'transition').length > 0
                || /<\s*(?:[a-z0-9]+:)?transition\b/i.test(rawXml);

            // 3. Shapes (<p:sp>)
            const spList = spTree ? getChildrenByLocalName(spTree, 'sp') : getDescendantsByLocalName(xmlDoc, 'sp');
            const shapes = [];
            const paragraphs = [];

            spList.forEach((sp, spIdx) => {
                const nvSpPr = getFirstChildByLocalName(sp, 'nvSpPr');
                const cNvPr = nvSpPr ? getFirstChildByLocalName(nvSpPr, 'cNvPr') : null;
                const name = cNvPr ? (cNvPr.getAttribute('name') || '') : '';
                const spPr = getFirstChildByLocalName(sp, 'spPr');
                const xfrm = spPr ? getFirstChildByLocalName(spPr, 'xfrm') : null;
                const off = xfrm ? getFirstChildByLocalName(xfrm, 'off') : null;
                const ext = xfrm ? getFirstChildByLocalName(xfrm, 'ext') : null;

                const box = {
                    x: off ? (parseInt(off.getAttribute('x'), 10) || 0) : 0,
                    y: off ? (parseInt(off.getAttribute('y'), 10) || 0) : 0,
                    cx: ext ? (parseInt(ext.getAttribute('cx'), 10) || 0) : 0,
                    cy: ext ? (parseInt(ext.getAttribute('cy'), 10) || 0) : 0
                };

                // Shape fill & outline
                let hasShapeFill = false;
                let hasShapeOutline = false;
                if (spPr) {
                    const noFill = getFirstChildByLocalName(spPr, 'noFill');
                    const hasGrad = !!getFirstChildByLocalName(spPr, 'gradFill');
                    const hasPatt = !!getFirstChildByLocalName(spPr, 'pattFill');
                    const solid = PptxDocument.extractFillColor(spPr, themeColors);
                    if (!noFill && (hasGrad || hasPatt || (solid && solid.group !== 'WHITE'))) {
                        hasShapeFill = true;
                    }
                    const ln = getFirstChildByLocalName(spPr, 'ln');
                    if (ln) {
                        const lnNoFill = getFirstChildByLocalName(ln, 'noFill');
                        const lnSolid = getFirstChildByLocalName(ln, 'solidFill');
                        const lnGrad = getFirstChildByLocalName(ln, 'gradFill');
                        if (!lnNoFill && (lnSolid || lnGrad)) {
                            hasShapeOutline = true;
                        }
                    }
                }
                const styleEl = getFirstChildByLocalName(sp, 'style');
                if (styleEl) {
                    const fillRef = getFirstChildByLocalName(styleEl, 'fillRef');
                    if (fillRef && parseInt(fillRef.getAttribute('idx') || '0', 10) > 0) hasShapeFill = true;
                    const lnRef = getFirstChildByLocalName(styleEl, 'lnRef');
                    if (lnRef && parseInt(lnRef.getAttribute('idx') || '0', 10) > 0) hasShapeOutline = true;
                }

                // Default style in lstStyle
                const txBody = getFirstChildByLocalName(sp, 'txBody');
                const lstStyle = txBody ? getFirstChildByLocalName(txBody, 'lstStyle') : null;
                const lvl1 = lstStyle ? getFirstChildByLocalName(lstStyle, 'lvl1pPr') : null;
                const lstDefRPr = lvl1 ? getFirstChildByLocalName(lvl1, 'defRPr') : null;

                const pEls = txBody ? getChildrenByLocalName(txBody, 'p') : [];
                const shapeParagraphs = [];

                pEls.forEach((pEl, pIdx) => {
                    const pPr = getFirstChildByLocalName(pEl, 'pPr');
                    const alignRaw = pPr ? (pPr.getAttribute('algn') || 'l') : 'l';
                    const alignMap = { ctr: 'center', l: 'left', r: 'right', just: 'justify' };
                    const align = alignMap[alignRaw] || alignRaw;

                    let hasBullets = false;
                    if (pPr) {
                        const buNone = getFirstChildByLocalName(pPr, 'buNone');
                        const buChar = getFirstChildByLocalName(pPr, 'buChar');
                        const buAutoNum = getFirstChildByLocalName(pPr, 'buAutoNum');
                        const buBlip = getFirstChildByLocalName(pPr, 'buBlip');
                        if (!buNone && (buChar || buAutoNum || buBlip)) {
                            hasBullets = true;
                        }
                    }

                    const defRPr = (pPr ? getFirstChildByLocalName(pPr, 'defRPr') : null) || lstDefRPr;

                    const rEls = getChildrenByLocalName(pEl, 'r');
                    const runs = [];
                    let paraText = '';

                    rEls.forEach(rEl => {
                        const tEl = getFirstChildByLocalName(rEl, 't');
                        const tText = tEl ? (tEl.textContent || '') : '';
                        if (!tText) return;
                        paraText += tText;

                        const rPr = getFirstChildByLocalName(rEl, 'rPr') || defRPr;
                        const szAttr = (rPr && rPr.getAttribute('sz')) || (defRPr && defRPr.getAttribute('sz'));
                        const fontSize = szAttr ? Math.round(parseInt(szAttr, 10) / 100) : null;

                        const bAttr = rPr ? rPr.getAttribute('b') : null;
                        const bold = bAttr === '1' || bAttr === 'true';

                        const iAttr = rPr ? rPr.getAttribute('i') : null;
                        const italic = iAttr === '1' || iAttr === 'true';

                        const uAttr = rPr ? rPr.getAttribute('u') : null;
                        const underline = !!uAttr && uAttr !== 'none';

                        let fontFamily = null;
                        if (rPr) {
                            const latin = getFirstChildByLocalName(rPr, 'latin') || getFirstChildByLocalName(rPr, 'cs') || getFirstChildByLocalName(rPr, 'ea');
                            const tf = latin ? latin.getAttribute('typeface') : null;
                            if (tf) {
                                fontFamily = (tf === '+mn-lt' || tf === '+mj-lt') ? 'Calibri' : tf;
                            }
                        }

                        const colorInfo = PptxDocument.extractFillColor(rPr, themeColors) || { group: 'BLACK', hex: '000000' };

                        runs.push({
                            text: tText,
                            fontSize,
                            bold,
                            italic,
                            underline,
                            fontFamily,
                            colorGroup: colorInfo.group,
                            colorHex: colorInfo.hex
                        });
                    });

                    // Also include <a:fld> or bare <a:t> if any
                    if (!paraText) {
                        const tAll = getDescendantsByLocalName(pEl, 't');
                        paraText = tAll.map(t => t.textContent || '').join('');
                    }

                    const pInfo = {
                        shapeIndex: spIdx,
                        shapeName: name,
                        paraIndex: pIdx,
                        text: paraText,
                        normText: normalizeText(paraText),
                        align,
                        hasBullets,
                        runs
                    };
                    if (paraText.trim().length > 0) {
                        shapeParagraphs.push(pInfo);
                        paragraphs.push(pInfo);
                    }
                });

                const fullText = shapeParagraphs.map(p => p.text).join('\n');
                shapes.push({
                    index: spIdx,
                    name,
                    box,
                    fullText,
                    normText: normalizeText(fullText),
                    hasShapeFill,
                    hasShapeOutline,
                    paragraphs: shapeParagraphs
                });
            });

            // 4. Pictures (<p:pic>)
            const picEls = spTree ? getChildrenByLocalName(spTree, 'pic') : getDescendantsByLocalName(xmlDoc, 'pic');
            const pictures = picEls.map((pic, idx) => {
                const spPr = getFirstChildByLocalName(pic, 'spPr');
                const xfrm = spPr ? getFirstChildByLocalName(spPr, 'xfrm') : null;
                const off = xfrm ? getFirstChildByLocalName(xfrm, 'off') : null;
                const ext = xfrm ? getFirstChildByLocalName(xfrm, 'ext') : null;

                const x = off ? (parseInt(off.getAttribute('x'), 10) || 0) : 0;
                const y = off ? (parseInt(off.getAttribute('y'), 10) || 0) : 0;
                const cx = ext ? (parseInt(ext.getAttribute('cx'), 10) || 0) : 0;
                const cy = ext ? (parseInt(ext.getAttribute('cy'), 10) || 0) : 0;
                const centerX = x + cx / 2;
                const centerY = y + cy / 2;
                const relX = slideSize.cx > 0 ? centerX / slideSize.cx : 0.5;
                const relY = slideSize.cy > 0 ? centerY / slideSize.cy : 0.5;

                // Picture Border (<a:ln>)
                let hasBorder = false;
                const ln = spPr ? getFirstChildByLocalName(spPr, 'ln') : null;
                if (ln) {
                    const noFill = getFirstChildByLocalName(ln, 'noFill');
                    const hasSolid = !!getFirstChildByLocalName(ln, 'solidFill');
                    const hasGrad = !!getFirstChildByLocalName(ln, 'gradFill');
                    if (!noFill && (hasSolid || hasGrad)) {
                        hasBorder = true;
                    }
                }
                const styleEl = getFirstChildByLocalName(pic, 'style');
                if (styleEl) {
                    const lnRef = getFirstChildByLocalName(styleEl, 'lnRef');
                    if (lnRef && parseInt(lnRef.getAttribute('idx') || '0', 10) > 0) hasBorder = true;
                }

                // Picture Style / Effects / Non-rect geometry
                let hasStyle = false;
                const prstGeom = spPr ? getFirstChildByLocalName(spPr, 'prstGeom') : null;
                const prst = prstGeom ? (prstGeom.getAttribute('prst') || 'rect') : 'rect';
                if (prst !== 'rect') hasStyle = true;

                const effectLst = spPr ? getFirstChildByLocalName(spPr, 'effectLst') : null;
                if (effectLst && effectLst.children && effectLst.children.length > 0) hasStyle = true;

                const scene3d = spPr ? getFirstChildByLocalName(spPr, 'scene3d') : null;
                const sp3d = spPr ? getFirstChildByLocalName(spPr, 'sp3d') : null;
                if (scene3d || sp3d) hasStyle = true;

                if (styleEl) {
                    const effectRef = getFirstChildByLocalName(styleEl, 'effectRef');
                    if (effectRef && parseInt(effectRef.getAttribute('idx') || '0', 10) > 0) hasStyle = true;
                }

                return {
                    index: idx,
                    x, y, cx, cy,
                    centerX, centerY,
                    relX, relY,
                    prst,
                    hasBorder,
                    hasStyle
                };
            });

            return {
                shapes,
                pictures,
                hasImages: pictures.length > 0 || mediaFiles.length > 0,
                hasBackgroundColor,
                hasBackgroundGradient,
                hasBackgroundImage,
                hasTransition,
                paragraphs
            };
        }

        findTargetShape(target) {
            const shapes = this.primarySlide.shapes || [];
            if (shapes.length === 0) return null;

            if (target === 'title') {
                return shapes.find(s => /title/i.test(s.name))
                    || shapes.find(s => s.normText.includes('canh dep que huong') || s.normText.includes('que huong'))
                    || [...shapes].sort((a, b) => a.box.y - b.box.y)[0];
            }
            if (target === 'body') {
                return shapes.find(s => /content|body/i.test(s.name))
                    || shapes.find(s => s.normText.includes('vinh ha long') || s.normText.includes('hoi an') || s.paragraphs.length >= 2)
                    || [...shapes].sort((a, b) => b.paragraphs.length - a.paragraphs.length)[0];
            }
            return shapes[0];
        }
    }

    // =========================================================================
    // 5. RULE EVALUATION ENGINE (PptxGraderEngine)
    // =========================================================================
    function checkFontMatch(actual, expected) {
        if (!expected) return true;
        if (!actual) return false;
        const a = actual.toLowerCase().trim();
        const e = expected.toLowerCase().trim();
        return a === e || a.includes(e) || e.includes(a);
    }

    function paragraphMatchesSpec(p, spec) {
        const runs = p.runs || [];
        if (runs.length === 0) return false;

        if (spec.align && p.align !== spec.align) return false;
        if (spec.bullets && !p.hasBullets) return false;

        // Check majority/primary formatting across non-whitespace runs
        const meaningful = runs.filter(r => r.text && r.text.trim().length > 0);
        if (meaningful.length === 0) return false;

        if (spec.fontFamily) {
            const ok = meaningful.some(r => checkFontMatch(r.fontFamily, spec.fontFamily));
            if (!ok) return false;
        }
        if (spec.fontSize) {
            const ok = meaningful.some(r => r.fontSize !== null && Math.abs(r.fontSize - spec.fontSize) <= 2);
            if (!ok) return false;
        }
        if (spec.bold) {
            const ok = meaningful.some(r => r.bold);
            if (!ok) return false;
        }
        if (spec.italic) {
            const ok = meaningful.some(r => r.italic);
            if (!ok) return false;
        }
        if (spec.underline) {
            const ok = meaningful.some(r => r.underline);
            if (!ok) return false;
        }
        if (spec.color) {
            const ok = meaningful.some(r => r.colorGroup === spec.color);
            if (!ok) return false;
        }
        return true;
    }

    function describeParagraphMismatch(p, spec) {
        const runs = (p && p.runs ? p.runs : []).filter(r => r.text && r.text.trim().length > 0);
        const first = runs[0] || {};
        const issues = [];
        if (spec.fontFamily && !runs.some(r => checkFontMatch(r.fontFamily, spec.fontFamily))) {
            issues.push(`Phông chữ hiện tại "${first.fontFamily || '?'}" (cần ${spec.fontFamily})`);
        }
        if (spec.fontSize && !runs.some(r => r.fontSize !== null && Math.abs(r.fontSize - spec.fontSize) <= 2)) {
            issues.push(`Cỡ chữ hiện tại ${first.fontSize || '?'}pt (cần ${spec.fontSize}pt)`);
        }
        if (spec.bold && !runs.some(r => r.bold)) issues.push('Chưa In đậm (B)');
        if (spec.italic && !runs.some(r => r.italic)) issues.push('Chưa In nghiêng (I)');
        if (spec.underline && !runs.some(r => r.underline)) issues.push('Chưa Gạch chân (U)');
        if (spec.color && !runs.some(r => r.colorGroup === spec.color)) issues.push(`Chưa đúng màu ${spec.color}`);
        if (spec.align && p.align !== spec.align) issues.push(`Căn lề hiện tại "${p.align}" (cần "${spec.align}")`);
        if (spec.bullets && !p.hasBullets) issues.push('Chưa bật Gạch đầu dòng (Bullets)');
        return issues.join(', ');
    }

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

        static evaluateRule(doc, rule) {
            const slide = doc.primarySlide;

            if (rule.type === 'title_format') {
                const shape = doc.findTargetShape('title');
                const p = shape && shape.paragraphs && shape.paragraphs[0];
                if (!p) {
                    return { passed: false, message: `${rule.name}: Không tìm thấy khung Tiêu đề trên slide!` };
                }
                const ok = paragraphMatchesSpec(p, rule);
                if (ok) {
                    return { passed: true, message: `${rule.name}: Đạt chuẩn!` };
                }
                return { passed: false, message: `${rule.name}: ${describeParagraphMismatch(p, rule) || 'Chưa khớp định dạng'}` };
            }

            if (rule.type === 'body_format') {
                const shape = doc.findTargetShape('body');
                const paras = shape ? shape.paragraphs : [];
                if (paras.length === 0) {
                    return { passed: false, message: `${rule.name}: Không tìm thấy khung Nội dung trên slide!` };
                }

                // Target specific lines if match/matches provided
                let targets = paras;
                if (rule.matches && Array.isArray(rule.matches)) {
                    targets = paras.filter(p => rule.matches.some(m => p.normText.includes(normalizeText(m))));
                    if (targets.length === 0) targets = paras.slice(0, Math.min(3, paras.length));
                } else if (rule.match) {
                    const normM = normalizeText(rule.match);
                    const found = paras.filter(p => p.normText.includes(normM));
                    targets = found.length > 0 ? found : [paras[paras.length - 1]];
                }

                const passedAll = targets.every(p => paragraphMatchesSpec(p, rule));
                if (passedAll) {
                    return { passed: true, message: `${rule.name}: Đạt chuẩn!` };
                }
                const firstFail = targets.find(p => !paragraphMatchesSpec(p, rule)) || targets[0];
                return { passed: false, message: `${rule.name}: ${describeParagraphMismatch(firstFail, rule) || 'Chưa khớp định dạng'}` };
            }

            if (rule.type === 'image_arrange') {
                const pics = slide.pictures || [];
                if (pics.length === 0) {
                    return { passed: false, message: `${rule.name}: Chưa thấy hình ảnh trên trang chiếu!` };
                }
                const pic = pics[0];
                const errs = [];
                if (rule.position === 'right' && pic.relX < 0.54) {
                    errs.push('Ảnh chưa đặt sang BÊN PHẢI trang chiếu');
                }
                if (rule.position === 'left' && pic.relX > 0.46) {
                    errs.push('Ảnh chưa đặt sang BÊN TRÁI trang chiếu');
                }
                if (rule.minWidthEmu && pic.cx < rule.minWidthEmu) {
                    errs.push('Ảnh còn hơi nhỏ, hãy kéo 4 góc phóng to thêm chút nữa');
                }
                if (rule.hasBorder && !pic.hasBorder) {
                    errs.push('Chưa tạo viền ảnh (Picture Border)');
                }
                if (rule.hasStyle && !pic.hasStyle) {
                    errs.push('Chưa chọn khung/hiệu ứng ảnh (Picture Styles / Effects)');
                }
                if (errs.length === 0) {
                    return { passed: true, message: `${rule.name}: Bố trí hình ảnh rất đẹp và chuẩn!` };
                }
                return { passed: false, message: `${rule.name}: ${errs.join('; ')}` };
            }

            if (rule.type === 'slide_style') {
                const errs = [];
                if (rule.requireBgColor && !slide.hasBackgroundColor) {
                    errs.push('Chưa tô màu nền trang chiếu (Format Background)');
                }
                if (rule.requireBgGradient && !slide.hasBackgroundGradient) {
                    errs.push('Chưa chọn nền chuyển sắc (Gradient fill)');
                }
                if (rule.requireTransition && !slide.hasTransition) {
                    errs.push('Chưa chọn hiệu ứng chuyển trang (Transitions)');
                }
                if (rule.requireShapeFill) {
                    const shape = doc.findTargetShape(rule.target || 'title');
                    if (!shape || !shape.hasShapeFill) {
                        errs.push(`Chưa tô màu nền (Shape Fill) cho khung ${rule.target === 'body' ? 'Nội dung' : 'Tiêu đề'}`);
                    }
                }
                if (rule.requireShapeOutline) {
                    const shape = doc.findTargetShape(rule.target || 'body');
                    if (!shape || !shape.hasShapeOutline) {
                        errs.push(`Chưa kẻ viền (Shape Outline) cho khung ${rule.target === 'body' ? 'Nội dung' : 'Tiêu đề'}`);
                    }
                }
                if (errs.length === 0) {
                    return { passed: true, message: `${rule.name}: Trang trí & hiệu ứng chuẩn xác!` };
                }
                return { passed: false, message: `${rule.name}: ${errs.join('; ')}` };
            }

            return { passed: true, message: `${rule.name}: Hợp lệ` };
        }

        static async gradeFile(file, rules = []) {
            try {
                const doc = await PptxGraderEngine.loadDocument(file);
                const details = rules.map(r => PptxGraderEngine.evaluateRule(doc, r));
                const passedCount = details.filter(d => d.passed).length;
                const totalCount = details.length;
                const pass = totalCount > 0 ? (passedCount === totalCount) : true;
                return { pass, passedCount, totalCount, details };
            } catch (err) {
                return {
                    pass: false,
                    passedCount: 0,
                    totalCount: rules.length,
                    details: [{ passed: false, message: `Lỗi đọc tệp .pptx: ${err.message || 'Tệp không hợp lệ'}` }]
                };
            }
        }
    }

    // =========================================================================
    // 6. DROPZONE UI HELPER
    // =========================================================================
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
        createStarterPptxBlob,
        downloadStarterPptx,
        setupDropzone,
        gradeFile: (file, rules) => PptxGraderEngine.gradeFile(file, rules),
        loadDocument: (input) => PptxGraderEngine.loadDocument(input)
    };
})(typeof window !== 'undefined' ? window : globalThis);
