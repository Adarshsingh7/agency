// Paste into the Google Sheet: Extensions > Apps Script. Change SECRET, then
// Deploy > New deployment > Web app > Execute as: Me, Access: Anyone. Copy the URL.
const SECRET = 'CHANGE-ME-to-a-long-random-string';
const TAB = 'Blog Log';

function doPost(e) {
  const body = JSON.parse(e.postData.contents);
  if (body.secret !== SECRET) return ContentService.createTextOutput('forbidden');
  const sh = SpreadsheetApp.getActive().getSheetByName(TAB) || SpreadsheetApp.getActive().insertSheet(TAB);
  if (sh.getLastRow() === 0) {
    sh.appendRow(body.columns);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, body.columns.length).setFontWeight('bold');
  }
  if (body.rows.length) sh.getRange(sh.getLastRow() + 1, 1, body.rows.length, body.columns.length).setValues(body.rows);
  return ContentService.createTextOutput('ok ' + body.rows.length);
}
