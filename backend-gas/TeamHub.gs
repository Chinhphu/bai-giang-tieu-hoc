/**
 * ==========================================================================================
 * TRẠM THU BÀI LIVE THEO TỔ / MÁY TRÊN LỚP - BACKEND GOOGLE APPS SCRIPT (TeamHub.gs)
 * ==========================================================================================
 * Mô hình:
 *   - 4-5 máy Tổ (hoặc 20-30 máy theo nhóm 2-3 HS) chấm bài local trên trình duyệt
 *   - Gửi kết quả chi tiết JSON (~3 KB) về Google Sheets làm bảng Live trên TV Giáo viên
 *   - Cuối tiết, Giáo viên bấm Xuất 1 file CSV tổng hợp lưu vào Google Drive như thường lệ
 * ==========================================================================================
 *
 * 📖 HƯỚNG DẪN THIẾT LẬP 3 BƯỚC (LÀM 1 LẦN, DÙNG CHO MỌI TIẾT & MỌI KHỐI):
 *
 * BƯỚC 1: TẠO GOOGLE SPREADSHEET
 *   1. Truy cập https://sheets.new và đặt tên: "ThuBai_To_TrenLop_2026_2027".
 *   2. (Không bắt buộc tạo cột trước — hệ thống tự tạo tab "Submissions" & tiêu đề khi nhận bài đầu tiên).
 *
 * BƯỚC 2: DÁN MÃ APPS SCRIPT & TRIỂN KHAI WEB APP
 *   1. Trên Google Sheets vừa tạo, chọn: Tiện ích mở rộng (Extensions) -> Apps Script.
 *   2. Xóa toàn bộ mã mặc định và dán toàn bộ nội dung file `TeamHub.gs` này vào -> Nhấn Lưu (Ctrl + S).
 *   3. Nhấn "Triển khai" (Deploy) -> "Triển khai mới" (New deployment).
 *   4. Chọn loại: "Ứng dụng web" (Web app):
 *      - Mô tả: "TeamHub Live Receiver v1"
 *      - Thực thi dưới tên (Execute as): "Tôi (email_cua_ban@gmail.com)" (BẮT BUỘC)
 *      - Ai có quyền truy cập (Who has access): "Bất kỳ ai" (Anyone) (BẮT BUỘC để máy HS không cần đăng nhập)
 *   5. Nhấn "Triển khai" -> Cấp quyền truy cập -> Sao chép URL Web App (đuôi `/exec`).
 *
 * BƯỚC 3: GẮN URL VÀO HỆ THỐNG SLIDE
 *   - Dán URL `/exec` vào biến `GAS_URL` trong file `shared/js/team-hub.js` (làm 1 lần dùng cho toàn repo)
 *   - Hoặc dán trực tiếp tại mục "⚙️ Cài đặt link thu bài" ở màn hình Setup trên máy GV/HS.
 * ==========================================================================================
 */

var TEAM_HUB_SECRET_SALT = 'TieuHoc_TeamHub_Secret_2026_2027!@#';
var SUBMISSIONS_SHEET_NAME = 'Submissions';

var HEADER_COLUMNS = [
  'Thời Gian',
  'Ngày',
  'Mã Tiết',
  'Lớp',
  'Mã Máy (ClientId)',
  'Tổ / Máy',
  'Loại',
  'Thành Viên',
  'Tổng Điểm',
  'Số Chặng Đạt',
  'Đạt Chung',
  'Lần Nộp',
  'Chi Tiết JSON',
  'Xem Trước Slide JSON',
  'Chữ Ký'
];

/**
 * Nhận bài nộp chi tiết từ máy Tổ / Máy HS (hỗ trợ đồng thời 20-30 máy nhờ ScriptLock)
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  var hasLock = lock.tryLock(30000);

  if (!hasLock) {
    return createJsonResponse({
      status: 'busy',
      message: 'Hệ thống đang bận ghi nhận máy khác, sẽ tự thử lại sau giây lát!'
    });
  }

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return createJsonResponse({
        status: 'error',
        message: 'Dữ liệu gửi lên trống (No payload).'
      });
    }

    var data;
    try {
      data = JSON.parse(e.postData.contents);
    } catch (parseErr) {
      return createJsonResponse({
        status: 'error',
        message: 'JSON không hợp lệ: ' + parseErr.toString()
      });
    }

    if (String(data.action || '').trim() === 'set_room') {
      return handleSetActiveRoom(data);
    }
    if (String(data.action || '').trim() === 'close_room') {
      return handleCloseActiveRoom(data);
    }

    var lessonKey = String(data.lessonKey || '').trim();
    var sessionDate = String(data.sessionDate || '').trim();
    var classId = String(data.classId || '').trim();
    var clientId = String(data.clientId || '').trim();
    var stationName = String(data.stationName || '').trim();
    var stationType = String(data.stationType || 'machine').trim();
    var teamName = String(data.teamName || '').trim();
    var members = Array.isArray(data.members) ? data.members : [];
    var score = Number(data.score) || 0;
    var passedCount = Number(data.passedCount) || 0;
    var totalCount = Number(data.totalCount) || 0;
    var overallPass = !!data.pass;
    var attempts = Number(data.attempts) || 1;
    var details = Array.isArray(data.details) ? data.details : [];
    if (teamName && details.length > 0 && !details[0].teamName) {
      details[0].teamName = teamName;
    }
    var slidesPreview = data.slidesPreview || [];
    var signature = String(data.signature || '').trim().toLowerCase();

    if (!lessonKey || !classId || !clientId || !stationName) {
      return createJsonResponse({
        status: 'error',
        message: 'Thiếu thông tin bắt buộc (lessonKey, classId, clientId hoặc stationName).'
      });
    }

    // Kiểm tra chữ ký SHA-256: lessonKey|classId|clientId|stationName|score|SALT
    var signString = lessonKey + '|' + classId + '|' + clientId + '|' + stationName + '|' + score + '|' + TEAM_HUB_SECRET_SALT;
    var expectedSig = computeSha256(signString).toLowerCase();
    if (signature !== expectedSig) {
      return createJsonResponse({
        status: 'error',
        message: 'Chữ ký bảo mật không khớp! Vui lòng kiểm tra TEAM_HUB_SECRET_SALT.'
      });
    }

    var sheet = getOrCreateSubmissionsSheet();
    var now = new Date();
    var dateStr = sessionDate || Utilities.formatDate(now, Session.getScriptTimeZone() || 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd');
    var membersText = members.join(', ');
    var stageRatio = "'" + passedCount + '/' + totalCount;
    var groupKey = buildGroupKey(stationType, stationName, clientId);

    var rowData = [
      now,
      "'" + dateStr,
      lessonKey,
      "'" + classId,
      clientId,
      stationName,
      stationType,
      membersText,
      score,
      stageRatio,
      overallPass ? 'Đạt' : 'Chưa đạt',
      attempts,
      JSON.stringify(details),
      JSON.stringify(slidesPreview),
      signature
    ];

    // Nếu Tổ/Máy này đã nộp trước đó trong cùng tiết + ngày + lớp -> cập nhật đè ngay trên dòng đó (tránh rối bảng Sheet)
    var existingRowIndex = findExistingRowIndex(sheet, dateStr, lessonKey, classId, groupKey);
    if (existingRowIndex > 1) {
      sheet.getRange(existingRowIndex, 1, 1, HEADER_COLUMNS.length).setValues([rowData]);
    } else {
      sheet.appendRow(rowData);
    }

    return createJsonResponse({
      status: 'success',
      message: 'Đã ghi nhận kết quả thành công!',
      stationName: stationName,
      clientId: clientId,
      submittedAt: now.toISOString(),
      score: score
    });
  } catch (err) {
    return createJsonResponse({
      status: 'error',
      message: 'Lỗi máy chủ Apps Script: ' + err.toString()
    });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Máy Giáo viên lấy danh sách bài nộp Live (gộp theo clientId, ưu tiên bản nộp mới nhất)
 * Tham số query:
 *   ?action=list&lessonKey=K4_T13&classId=4_1&date=2026-12-02
 */
function doGet(e) {
  var params = (e && e.parameter) ? e.parameter : {};
  var action = String(params.action || '').trim();

  if (action === 'get_room') {
    return handleGetActiveRoom();
  }
  if (action === 'get_station') {
    return handleGetStationProgress(params);
  }

  if (action !== 'list') {
    return createJsonResponse({
      status: 'ok',
      service: 'TeamHub Live Receiver',
      message: 'API Thu Bài Theo Tổ/Máy đang hoạt động bình thường!',
      time: new Date().toISOString()
    });
  }

  try {
    var lessonKey = String(params.lessonKey || '').trim();
    var classId = String(params.classId || '').trim();
    var filterDate = String(params.date || '').trim();

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SUBMISSIONS_SHEET_NAME);
    if (!sheet) {
      return createJsonResponse({ status: 'success', items: [], totalRows: 0 });
    }

    var values = sheet.getDataRange().getValues();
    if (!values || values.length <= 1) {
      return createJsonResponse({ status: 'success', items: [], totalRows: 0 });
    }

    var byClientMap = {};
    var matchedRows = 0;

    for (var i = 1; i < values.length; i++) {
      var row = values[i];
      var rowTime = row[0];
      var rowDate = stripQuote(row[1]);
      var rowLesson = String(row[2] || '').trim();
      var rowClass = stripQuote(row[3]);
      var rowClientId = String(row[4] || '').trim();
      var rowStation = String(row[5] || '').trim();

      if (lessonKey && rowLesson !== lessonKey) continue;
      if (classId && rowClass !== classId) continue;
      if (filterDate && rowDate !== filterDate) continue;
      if (!rowClientId) continue;

      matchedRows++;
      var membersRaw = String(row[7] || '').trim();
      var membersList = membersRaw ? membersRaw.split(/\s*,\s*/).filter(Boolean) : [];
      var ratioRaw = stripQuote(row[9]);
      var ratioParts = ratioRaw.split('/');

      var parsedDetails = safeJsonParse(row[12], []);
      var parsedPreview = safeJsonParse(row[13], []);
      var rowStationType = String(row[6] || 'machine').trim();
      var detectedTeamName = (parsedDetails.length > 0 && parsedDetails[0] && parsedDetails[0].teamName)
        ? String(parsedDetails[0].teamName).trim()
        : (/^Tổ\s*\d+/i.test(rowStation) ? rowStation : '');
      var groupKey = buildGroupKey(rowStationType, rowStation, rowClientId);
      var prevCount = byClientMap[groupKey] ? byClientMap[groupKey].submitCount : 0;

      // Duyệt từ trên xuống dưới -> bản ghi sau luôn là bản nộp mới nhất của Tổ/Máy đó
      byClientMap[groupKey] = {
        submittedAt: (rowTime instanceof Date) ? rowTime.toISOString() : String(rowTime || ''),
        displayTime: (rowTime instanceof Date)
          ? Utilities.formatDate(rowTime, Session.getScriptTimeZone() || 'Asia/Ho_Chi_Minh', 'HH:mm:ss')
          : String(rowTime || ''),
        date: rowDate,
        lessonKey: rowLesson,
        classId: rowClass,
        clientId: rowClientId,
        stationName: rowStation,
        stationType: rowStationType,
        teamName: detectedTeamName,
        summaryMetric: (parsedDetails.length > 0 && parsedDetails[0] && parsedDetails[0].summaryMetric) || '',
        members: membersList,
        score: Number(row[8]) || 0,
        passedCount: Number(ratioParts[0]) || 0,
        totalCount: Number(ratioParts[1]) || 0,
        pass: String(row[10] || '').trim() === 'Đạt',
        attempts: Number(row[11]) || 1,
        submitCount: prevCount + 1,
        details: parsedDetails,
        slidesPreview: parsedPreview
      };
    }

    var items = [];
    for (var key in byClientMap) {
      if (Object.prototype.hasOwnProperty.call(byClientMap, key)) {
        items.push(byClientMap[key]);
      }
    }

    // Sắp xếp tự nhiên theo Tổ trước, rồi theo Tên nhóm / Máy (Tổ 1 -> Tổ 2 -> ...)
    items.sort(function (a, b) {
      var ta = String(a.teamName || '');
      var tb = String(b.teamName || '');
      if (ta !== tb) {
        if (!ta) return 1;
        if (!tb) return -1;
        return ta.localeCompare(tb, 'vi', { numeric: true });
      }
      return String(a.stationName || '').localeCompare(String(b.stationName || ''), 'vi', { numeric: true });
    });

    return createJsonResponse({
      status: 'success',
      items: items,
      totalRows: matchedRows,
      serverTime: new Date().toISOString()
    });
  } catch (err) {
    return createJsonResponse({
      status: 'error',
      message: 'Lỗi đọc danh sách bài nộp: ' + err.toString()
    });
  }
}

function getOrCreateSubmissionsSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SUBMISSIONS_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SUBMISSIONS_SHEET_NAME);
    sheet.appendRow(HEADER_COLUMNS);
    var headerRange = sheet.getRange(1, 1, 1, HEADER_COLUMNS.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#14213d');
    headerRange.setFontColor('#ffd84d');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function handleSetActiveRoom(data) {
  var lessonPath = String(data.lessonPath || '').trim();
  var lessonKey = String(data.lessonKey || '').trim();
  var lessonTitle = String(data.lessonTitle || '').trim();
  var classId = String(data.classId || '').trim();
  var signature = String(data.signature || '').trim().toLowerCase();

  if (!lessonPath || !classId) {
    return createJsonResponse({ status: 'error', message: 'Thiếu thông tin bài học hoặc lớp!' });
  }

  var signString = 'ROOM|' + lessonPath + '|' + classId + '|' + TEAM_HUB_SECRET_SALT;
  var expectedSig = computeSha256(signString).toLowerCase();
  if (signature !== expectedSig) {
    return createJsonResponse({ status: 'error', message: 'Chữ ký phòng học không hợp lệ!' });
  }

  var now = new Date();
  var tz = Session.getScriptTimeZone() || 'Asia/Ho_Chi_Minh';
  var room = {
    lessonPath: lessonPath,
    lessonKey: lessonKey,
    lessonTitle: lessonTitle,
    classId: classId,
    hasStudentPage: !!data.hasStudentPage,
    date: Utilities.formatDate(now, tz, 'yyyy-MM-dd'),
    displayTime: Utilities.formatDate(now, tz, 'HH:mm:ss'),
    updatedAt: now.toISOString()
  };

  var roomJson = JSON.stringify(room);
  PropertiesService.getScriptProperties().setProperty('TEAM_HUB_ACTIVE_ROOM', roomJson);
  try { CacheService.getScriptCache().put('TEAM_HUB_ACTIVE_ROOM', roomJson, 21600); } catch (_) {}
  return createJsonResponse({
    status: 'success',
    message: 'Đã mở cổng vào tiết học cho học sinh!',
    room: room
  });
}

function handleCloseActiveRoom(data) {
  var signature = String(data.signature || '').trim().toLowerCase();
  var expectedSig = computeSha256('CLOSE_ROOM|' + TEAM_HUB_SECRET_SALT).toLowerCase();
  if (signature !== expectedSig) {
    return createJsonResponse({ status: 'error', message: 'Chữ ký đóng cổng không hợp lệ!' });
  }
  PropertiesService.getScriptProperties().deleteProperty('TEAM_HUB_ACTIVE_ROOM');
  try { CacheService.getScriptCache().remove('TEAM_HUB_ACTIVE_ROOM'); } catch (_) {}
  return createJsonResponse({ status: 'success', message: 'Đã đóng cổng học sinh!' });
}

function handleGetActiveRoom() {
  var raw = null;
  try { raw = CacheService.getScriptCache().get('TEAM_HUB_ACTIVE_ROOM'); } catch (_) {}
  if (!raw) {
    raw = PropertiesService.getScriptProperties().getProperty('TEAM_HUB_ACTIVE_ROOM');
    if (raw) {
      try { CacheService.getScriptCache().put('TEAM_HUB_ACTIVE_ROOM', raw, 21600); } catch (_) {}
    }
  }
  var room = safeJsonParse(raw, null);
  return createJsonResponse({
    status: 'success',
    room: room
  });
}

function handleGetStationProgress(params) {
  try {
    var lessonKey = String(params.lessonKey || '').trim();
    var classId = String(params.classId || '').trim();
    var filterDate = String(params.date || '').trim();
    var targetClientId = String(params.clientId || '').trim();

    if (!lessonKey || !classId || !targetClientId) {
      return createJsonResponse({ status: 'success', item: null });
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SUBMISSIONS_SHEET_NAME);
    if (!sheet) {
      return createJsonResponse({ status: 'success', item: null });
    }

    var values = sheet.getDataRange().getValues();
    if (!values || values.length <= 1) {
      return createJsonResponse({ status: 'success', item: null });
    }

    var matched = null;
    for (var i = 1; i < values.length; i++) {
      var row = values[i];
      var rowDate = stripQuote(row[1]);
      var rowLesson = String(row[2] || '').trim();
      var rowClass = stripQuote(row[3]);
      var rowClientId = String(row[4] || '').trim();

      if (rowLesson !== lessonKey || rowClass !== classId || rowClientId !== targetClientId) continue;
      if (filterDate && rowDate !== filterDate) continue;

      var rowTime = row[0];
      var rowStation = String(row[5] || '').trim();
      var rowStationType = String(row[6] || 'group').trim();
      var membersRaw = String(row[7] || '').trim();
      var membersList = membersRaw ? membersRaw.split(/\s*,\s*/).filter(Boolean) : [];
      var ratioRaw = stripQuote(row[9]);
      var ratioParts = ratioRaw.split('/');
      var parsedDetails = safeJsonParse(row[12], []);
      var parsedPreview = safeJsonParse(row[13], []);
      var detectedTeamName = (parsedDetails.length > 0 && parsedDetails[0] && parsedDetails[0].teamName)
        ? String(parsedDetails[0].teamName).trim()
        : (/^Tổ\s*\d+/i.test(rowStation) ? rowStation : '');

      matched = {
        submittedAt: (rowTime instanceof Date) ? rowTime.toISOString() : String(rowTime || ''),
        displayTime: (rowTime instanceof Date)
          ? Utilities.formatDate(rowTime, Session.getScriptTimeZone() || 'Asia/Ho_Chi_Minh', 'HH:mm:ss')
          : String(rowTime || ''),
        date: rowDate,
        lessonKey: rowLesson,
        classId: rowClass,
        clientId: rowClientId,
        stationName: rowStation,
        stationType: rowStationType,
        teamName: detectedTeamName,
        summaryMetric: (parsedDetails.length > 0 && parsedDetails[0] && parsedDetails[0].summaryMetric) || '',
        members: membersList,
        score: Number(row[8]) || 0,
        passedCount: Number(ratioParts[0]) || 0,
        totalCount: Number(ratioParts[1]) || 0,
        pass: String(row[10] || '').trim() === 'Đạt',
        attempts: Number(row[11]) || 1,
        details: parsedDetails,
        slidesPreview: parsedPreview
      };
    }

    return createJsonResponse({
      status: 'success',
      item: matched,
      serverTime: new Date().toISOString()
    });
  } catch (err) {
    return createJsonResponse({
      status: 'error',
      message: 'Lỗi đọc tiến độ nhóm: ' + err.toString()
    });
  }
}

function buildGroupKey(stationType, stationName, clientId) {
  var cid = String(clientId || '').trim();
  var sType = String(stationType || '').trim();
  if (sType === 'group' || cid.indexOf('GRP-') === 0) {
    return 'GRP|' + cid;
  }
  if (sType === 'team') {
    return 'TEAM|' + String(stationName || '').trim().toLowerCase();
  }
  return 'PC|' + String(stationName || '').trim().toLowerCase() + '|' + cid;
}

function findExistingRowIndex(sheet, dateStr, lessonKey, classId, groupKey) {
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return -1;
  var metaValues = sheet.getRange(2, 2, lastRow - 1, 6).getValues();
  for (var i = 0; i < metaValues.length; i++) {
    var r = metaValues[i];
    var rDate = stripQuote(r[0]);
    var rLesson = String(r[1] || '').trim();
    var rClass = stripQuote(r[2]);
    var rClient = String(r[3] || '').trim();
    var rStation = String(r[4] || '').trim();
    var rType = String(r[5] || 'team').trim();
    if (rDate === dateStr && rLesson === lessonKey && rClass === classId) {
      if (buildGroupKey(rType, rStation, rClient) === groupKey) {
        return i + 2;
      }
    }
  }
  return -1;
}

function stripQuote(val) {
  return String(val || '').replace(/^'+/, '').trim();
}

function safeJsonParse(raw, fallback) {
  try {
    return raw ? JSON.parse(String(raw)) : fallback;
  } catch (_) {
    return fallback;
  }
}

function computeSha256(message) {
  var bytes = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    message,
    Utilities.Charset.UTF_8
  );
  var hexString = '';
  for (var i = 0; i < bytes.length; i++) {
    var b = bytes[i];
    if (b < 0) b += 256;
    var byteHex = b.toString(16);
    if (byteHex.length === 1) byteHex = '0' + byteHex;
    hexString += byteHex;
  }
  return hexString;
}

function createJsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
