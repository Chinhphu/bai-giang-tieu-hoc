/**
 * OOXML-CORE.JS - Shared Pure-JS ZIP, Color, XML, and Dropzone Utilities
 * Used by both docx-grader.js (.docx) and pptx-grader.js (.pptx).
 * 100% Offline-First | Zero External Dependencies | Compatible with file:///
 */

(function (window) {
    'use strict';

    // =========================================================================
    // 1. CRC-32 & UTF-8 HELPERS
    // =========================================================================
    const CRC_TABLE = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
        let c = i;
        for (let j = 0; j < 8; j++) {
            c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
        }
        CRC_TABLE[i] = c;
    }

    function calculateCrc32(bytes) {
        let crc = 0xFFFFFFFF;
        for (let i = 0; i < bytes.length; i++) {
            crc = CRC_TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
        }
        return (crc ^ 0xFFFFFFFF) >>> 0;
    }

    function stringToUtf8Bytes(str) {
        return new TextEncoder().encode(str);
    }

    // =========================================================================
    // 2. ZIP METHOD 0 BUILDER (Uncompressed OOXML Archive Generator)
    // =========================================================================
    class SimpleZipBuilder {
        constructor() {
            this.files = [];
        }

        addFile(path, content) {
            const bytes = (typeof content === 'string')
                ? stringToUtf8Bytes(content)
                : (content instanceof Uint8Array ? content : new Uint8Array(content));
            this.files.push({
                path: path.replace(/\\/g, '/'),
                bytes,
                crc: calculateCrc32(bytes),
                size: bytes.length
            });
        }

        buildUint8Array() {
            let totalLocalHeadersSize = 0;
            let totalCentralDirSize = 0;

            this.files.forEach(file => {
                const nameBytes = stringToUtf8Bytes(file.path);
                file.nameBytes = nameBytes;
                file.localHeaderOffset = totalLocalHeadersSize;
                totalLocalHeadersSize += 30 + nameBytes.length + file.size;
                totalCentralDirSize += 46 + nameBytes.length;
            });

            const totalSize = totalLocalHeadersSize + totalCentralDirSize + 22;
            const buffer = new Uint8Array(totalSize);
            const view = new DataView(buffer.buffer);
            let offset = 0;

            this.files.forEach(file => {
                view.setUint32(offset, 0x04034b50, true);
                view.setUint16(offset + 4, 20, true);
                view.setUint16(offset + 6, 0, true);
                view.setUint16(offset + 8, 0, true);
                view.setUint16(offset + 10, 0, true);
                view.setUint16(offset + 12, 0x546b, true);
                view.setUint32(offset + 14, file.crc, true);
                view.setUint32(offset + 18, file.size, true);
                view.setUint32(offset + 22, file.size, true);
                view.setUint16(offset + 26, file.nameBytes.length, true);
                view.setUint16(offset + 28, 0, true);

                offset += 30;
                buffer.set(file.nameBytes, offset);
                offset += file.nameBytes.length;
                buffer.set(file.bytes, offset);
                offset += file.size;
            });

            const cdOffset = offset;
            this.files.forEach(file => {
                view.setUint32(offset, 0x02014b50, true);
                view.setUint16(offset + 4, 20, true);
                view.setUint16(offset + 6, 20, true);
                view.setUint16(offset + 8, 0, true);
                view.setUint16(offset + 10, 0, true);
                view.setUint16(offset + 12, 0, true);
                view.setUint16(offset + 14, 0x546b, true);
                view.setUint32(offset + 16, file.crc, true);
                view.setUint32(offset + 20, file.size, true);
                view.setUint32(offset + 24, file.size, true);
                view.setUint16(offset + 28, file.nameBytes.length, true);
                view.setUint16(offset + 30, 0, true);
                view.setUint16(offset + 32, 0, true);
                view.setUint16(offset + 34, 0, true);
                view.setUint16(offset + 36, 0, true);
                view.setUint32(offset + 38, 0, true);
                view.setUint32(offset + 42, file.localHeaderOffset, true);

                offset += 46;
                buffer.set(file.nameBytes, offset);
                offset += file.nameBytes.length;
            });

            view.setUint32(offset, 0x06054b50, true);
            view.setUint16(offset + 4, 0, true);
            view.setUint16(offset + 6, 0, true);
            view.setUint16(offset + 8, this.files.length, true);
            view.setUint16(offset + 10, this.files.length, true);
            view.setUint32(offset + 12, totalCentralDirSize, true);
            view.setUint32(offset + 16, cdOffset, true);
            view.setUint16(offset + 20, 0, true);

            return buffer;
        }
    }

    // =========================================================================
    // 3. ZIP DECOMPRESSION & READER (Pure JS + DecompressionStream)
    // =========================================================================
    async function decompressDeflateRaw(bytes) {
        if (typeof DecompressionStream === 'function') {
            const ds = new DecompressionStream('deflate-raw');
            const writer = ds.writable.getWriter();
            writer.write(bytes);
            writer.close();
            const response = new Response(ds.readable);
            const arrayBuffer = await response.arrayBuffer();
            return new Uint8Array(arrayBuffer);
        }
        if (typeof require === 'function') {
            const zlib = require('zlib');
            return new Promise((resolve, reject) => {
                zlib.inflateRaw(bytes, (err, res) => {
                    if (err) reject(err);
                    else resolve(new Uint8Array(res));
                });
            });
        }
        throw new Error("Môi trường không hỗ trợ DecompressionStream('deflate-raw')");
    }

    class SimpleZipReader {
        constructor(uint8Array) {
            this.bytes = uint8Array;
            this.view = new DataView(uint8Array.buffer, uint8Array.byteOffset, uint8Array.byteLength);
            this.entries = new Map();
        }

        async parse() {
            let eocdOffset = -1;
            const maxScan = Math.min(this.bytes.length, 65557);
            for (let i = this.bytes.length - 22; i >= this.bytes.length - maxScan; i--) {
                if (this.view.getUint32(i, true) === 0x06054b50) {
                    eocdOffset = i;
                    break;
                }
            }

            if (eocdOffset === -1) {
                throw new Error('Tệp không đúng định dạng nén ZIP hoặc tệp Office bị hỏng!');
            }

            const totalEntries = this.view.getUint16(eocdOffset + 10, true);
            const cdOffset = this.view.getUint32(eocdOffset + 16, true);

            let offset = cdOffset;
            for (let i = 0; i < totalEntries; i++) {
                if (offset + 46 > this.bytes.length) break;
                if (this.view.getUint32(offset, true) !== 0x02014b50) break;

                const method = this.view.getUint16(offset + 10, true);
                const compressedSize = this.view.getUint32(offset + 20, true);
                const uncompressedSize = this.view.getUint32(offset + 24, true);
                const nameLen = this.view.getUint16(offset + 28, true);
                const extraLen = this.view.getUint16(offset + 30, true);
                const commentLen = this.view.getUint16(offset + 32, true);
                const localHeaderOffset = this.view.getUint32(offset + 42, true);

                const nameBytes = this.bytes.subarray(offset + 46, offset + 46 + nameLen);
                const fileName = new TextDecoder('utf-8').decode(nameBytes);

                this.entries.set(fileName.replace(/\\/g, '/'), {
                    fileName,
                    method,
                    compressedSize,
                    uncompressedSize,
                    localHeaderOffset
                });

                offset += 46 + nameLen + extraLen + commentLen;
            }
        }

        hasFile(path) {
            return this.entries.has(path.replace(/\\/g, '/'));
        }

        getFileNames() {
            return Array.from(this.entries.keys());
        }

        async extractFileBytes(path) {
            const normalized = path.replace(/\\/g, '/');
            const entry = this.entries.get(normalized);
            if (!entry) return null;

            const lhOffset = entry.localHeaderOffset;
            if (this.view.getUint32(lhOffset, true) !== 0x04034b50) {
                throw new Error(`Local header hỏng tại ${normalized}`);
            }

            const nameLen = this.view.getUint16(lhOffset + 26, true);
            const extraLen = this.view.getUint16(lhOffset + 28, true);
            const dataOffset = lhOffset + 30 + nameLen + extraLen;
            const compressedSlice = this.bytes.subarray(dataOffset, dataOffset + entry.compressedSize);

            if (entry.method === 0) return compressedSlice;
            if (entry.method === 8) return await decompressDeflateRaw(compressedSlice);
            throw new Error(`Phương thức nén không hỗ trợ: ${entry.method}`);
        }

        async extractFileText(path) {
            const bytes = await this.extractFileBytes(path);
            if (!bytes) return null;
            return new TextDecoder('utf-8').decode(bytes);
        }
    }

    // =========================================================================
    // 4. COLOR CLASSIFIER, TEXT & XML HELPERS
    // =========================================================================
    function isWhiteHex(hexVal) {
        const raw = (hexVal || '').trim().replace(/^#/, '').toUpperCase();
        if (!raw) return false;
        if (raw === 'FFFFFF' || raw === 'FFF') return true;
        if (raw.length === 6) {
            const r = parseInt(raw.slice(0, 2), 16) || 0;
            const g = parseInt(raw.slice(2, 4), 16) || 0;
            const b = parseInt(raw.slice(4, 6), 16) || 0;
            return r > 245 && g > 245 && b > 245;
        }
        return false;
    }

    function classifyColorGroup(hexVal, themeColor) {
        const raw = (hexVal || '').trim().replace(/^#/, '').toUpperCase();

        if (raw && raw !== 'AUTO') {
            if (isWhiteHex(raw)) return 'WHITE';

            const REDS = ['FF0000', 'C00000', 'E00000', 'CC0000', 'E74C3C', 'D32F2F', 'EF4444', 'DC2626', '800000', '9B0000', 'A50021', 'B91C1C', '991B1B'];
            const BLUES = ['0070C0', '002060', '418AB3', '2E75B6', '1F4E79', '4472C4', '0000FF', '1A73E8', '0284C7', '0369A1', '2563EB', '3B82F6', '0EA5E9', '2F5597', '5B9BD5', '00B0F0', '1D4ED8'];
            const PURPLES = ['7030A0', '800080', '660066', '8E44AD', '9B59B6', 'A855F7', '7C3AED', '9333EA', '6B21A8', '5F497A', '403152'];
            const GREENS = ['00B050', '70AD47', '385723', '375623', '548235', '10B981', '059669', '15803D', '16A34A', '22C55E', '008000', '92D050', '76923C', '4F6228'];
            const ORANGES = ['ED7D31', 'F59E0B', 'F97316', 'FFC000', 'C65911', 'C55A11', '833C0C', 'FF7F00', 'FFA500', 'FB923C', 'E36C09', '974806', 'F4B183', 'EA580C', 'D97706'];
            const BLACKS = ['000000', '262626', '595959', '1F2937', '111827', '333333', '0F172A', '000'];

            if (REDS.includes(raw)) return 'RED';
            if (BLUES.includes(raw)) return 'BLUE';
            if (PURPLES.includes(raw)) return 'PURPLE';
            if (GREENS.includes(raw)) return 'GREEN';
            if (ORANGES.includes(raw)) return 'ORANGE';
            if (BLACKS.includes(raw)) return 'BLACK';

            if (raw.length === 6) {
                const r = parseInt(raw.slice(0, 2), 16) || 0;
                const g = parseInt(raw.slice(2, 4), 16) || 0;
                const b = parseInt(raw.slice(4, 6), 16) || 0;

                if (r < 70 && g < 70 && b < 70) return 'BLACK';
                if (r >= 130 && g >= 55 && g <= 195 && b <= 95 && (g - b) >= 35 && r > g * 1.15) return 'ORANGE';
                if (r >= 110 && r > g * 1.8 && r > b * 1.8) return 'RED';
                if (r >= 70 && b >= 90 && g < Math.min(r, b) * 0.85) return 'PURPLE';
                if (b >= 90 && b > r * 1.2 && b >= g) return 'BLUE';
                if (g >= 75 && g > r * 1.15 && g > b * 1.15) return 'GREEN';
            }

            return 'CUSTOM';
        }

        const theme = (themeColor || '').toLowerCase();
        if (theme === 'text1' || theme === 'text2' || theme === 'tx1' || theme === 'tx2' || theme === 'dark1' || theme === 'dark2' || theme === 'dk1' || theme === 'dk2') {
            return 'BLACK';
        }
        if (theme === 'bg1' || theme === 'bg2' || theme === 'lt1' || theme === 'lt2') {
            return 'WHITE';
        }
        if (theme === 'hyperlink' || theme === 'hlink' || theme === 'accent1' || theme === 'accent5') {
            return 'BLUE';
        }
        if (theme === 'accent2') return 'ORANGE';
        if (theme === 'accent3') return 'RED';
        if (theme === 'accent4') return 'PURPLE';
        if (theme === 'accent6') return 'GREEN';

        return 'BLACK';
    }

    function normalizeText(str) {
        return String(str || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/đ/g, 'd').replace(/Đ/g, 'D')
            .toLowerCase()
            .replace(/\s+/g, ' ')
            .trim();
    }

    function xmlEsc(s) {
        return String(s || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function getChildrenByLocalName(parent, localName) {
        if (!parent || !parent.children) return [];
        const res = [];
        for (let i = 0; i < parent.children.length; i++) {
            if (parent.children[i].localName === localName) res.push(parent.children[i]);
        }
        return res;
    }

    function getFirstChildByLocalName(parent, localName) {
        if (!parent || !parent.children) return null;
        for (let i = 0; i < parent.children.length; i++) {
            if (parent.children[i].localName === localName) return parent.children[i];
        }
        return null;
    }

    function getDescendantsByLocalName(root, localName) {
        if (!root) return [];
        const all = root.getElementsByTagName('*');
        const res = [];
        for (let i = 0; i < all.length; i++) {
            if (all[i].localName === localName) res.push(all[i]);
        }
        return res;
    }

    // =========================================================================
    // 5. SHARED OFFICE FILE DROPZONE HELPER (.docx / .pptx)
    // =========================================================================
    function setupOfficeDropzone(dropzoneEl, config = {}) {
        if (!dropzoneEl) return;
        const ext = (config.extension || '.docx').toLowerCase();
        const invalidMsg = config.invalidMsg || `⚠️ Vui lòng chỉ nộp tệp ${ext}!`;
        const gradeFileFn = config.gradeFile;
        const options = config.options || {};

        dropzoneEl._officeDropzoneOptions = options;
        if (dropzoneEl.dataset.officeDropzoneBound === '1') {
            return;
        }
        dropzoneEl.dataset.officeDropzoneBound = '1';

        const fileInput = dropzoneEl.querySelector('input[type="file"]') || document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = ext;
        fileInput.style.display = 'none';
        if (!dropzoneEl.contains(fileInput)) {
            dropzoneEl.appendChild(fileInput);
        }

        dropzoneEl.addEventListener('click', (e) => {
            if (e.target !== fileInput) fileInput.click();
        });
        dropzoneEl.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropzoneEl.classList.add('dragover');
        });
        dropzoneEl.addEventListener('dragleave', () => {
            dropzoneEl.classList.remove('dragover');
        });
        dropzoneEl.addEventListener('drop', async (e) => {
            e.preventDefault();
            dropzoneEl.classList.remove('dragover');
            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                await processFile(e.dataTransfer.files[0]);
            }
        });
        fileInput.addEventListener('change', async (e) => {
            if (e.target.files && e.target.files[0]) {
                await processFile(e.target.files[0]);
                fileInput.value = '';
            }
        });

        async function processFile(file) {
            const currentOpts = dropzoneEl._officeDropzoneOptions || {};
            if (!file.name.toLowerCase().endsWith(ext)) {
                if (window.showToast) window.showToast(invalidMsg, 'bad');
                else if (window.toast) window.toast(invalidMsg, 3000, '#dc2626');
                else alert(invalidMsg);
                return;
            }
            if (currentOpts.onStart) currentOpts.onStart(file);
            const rules = typeof currentOpts.getRules === 'function' ? currentOpts.getRules() : (currentOpts.rules || []);
            const result = await gradeFileFn(file, rules);
            result.fileName = file.name;
            if (currentOpts.onResult) {
                currentOpts.onResult(result, file);
            }
        }
    }

    window.OoxmlCore = {
        calculateCrc32,
        stringToUtf8Bytes,
        SimpleZipBuilder,
        SimpleZipReader,
        decompressDeflateRaw,
        isWhiteHex,
        classifyColorGroup,
        normalizeText,
        xmlEsc,
        getChildrenByLocalName,
        getFirstChildByLocalName,
        getDescendantsByLocalName,
        setupOfficeDropzone
    };
})(typeof window !== 'undefined' ? window : globalThis);
