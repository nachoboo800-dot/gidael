/**
 * @OnlyCurrentDoc
 * 기댈언덕 홈페이지 초기상담 문의 받기 (구글 Apps Script)
 * 쓰는 법: 구글 시트를 하나 만들고 [확장 프로그램 > Apps Script]에 이 파일을 붙여 넣은 뒤
 * [배포 > 새 배포 > 웹 앱] — 실행: 나, 액세스: 모든 사용자. 받은 주소를 script.js의 INQUIRY_ENDPOINT에 넣는다.
 * 시트에는 연락처가 쌓이므로 원장님 계정만 볼 수 있게 두고 공유하지 않는다.
 */
var NOTIFY_EMAIL = 'admin@gidael.co.kr'; // 새 문의가 오면 알림을 받을 메일(비우면 알림 없음). 알림에는 이름·연락처를 넣지 않는다.

function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p.website || !p.name || !p.phone || p.agree !== 'on') return out('ignored');
  var cut = function (v, n) { return String(v || '').slice(0, n).replace(/^[=+\-@]/, "'$&"); }; // 길이 제한 + 시트 수식 주입 막기
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(['받은 때', '이름', '연락처', '문의 종류', '연락 편한 시간', '내용', '첫 연락(영업일 하루 안)']);
  sheet.appendRow([new Date(), cut(p.name, 40), "'" + String(p.phone || '').slice(0, 20), cut(p.kind, 20), cut(p.time, 60), cut(p.message, 500), '']); // 연락처 앞의 ' 는 010의 0이 숫자로 지워지지 않게 하는 표시
  if (NOTIFY_EMAIL) MailApp.sendEmail(NOTIFY_EMAIL, '[기댈언덕] 새 문의 1건', '홈페이지 문의가 1건 들어왔습니다. 문의 시트를 확인해 주세요.');
  return out('ok');
}

function out(t) { return ContentService.createTextOutput(t); }
