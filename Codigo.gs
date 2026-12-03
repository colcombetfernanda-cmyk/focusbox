/**
 * B Focus X · Base de datos en Google Sheets (Google Apps Script)
 * Pegá TODO este archivo en Extensiones → Apps Script de tu planilla.
 *
 * OPCIONAL: poné una clave y copiala igual en config.js (campo token).
 * Si la dejás vacía, cualquiera con el link podría usar la base.
 */
const TOKEN = '';          // ej: 'bfx-2026-clave-larga'
const HOJA  = 'kv';
const TROZO = 40000;       // una celda de Google admite hasta 50.000 caracteres

function hoja_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(HOJA);
  if (!sh) {
    sh = ss.insertSheet(HOJA);
    sh.appendRow(['key', 'rev', 'parte', 'datos']);
    sh.setFrozenRows(1);
  }
  return sh;
}

// Devuelve {value, rev} para una clave, o null si no existe
function leer_(rows, key) {
  const mias = rows.filter(r => String(r[0]) === key).sort((a, b) => a[2] - b[2]);
  if (!mias.length) return null;
  return { value: JSON.parse(mias.map(r => r[3]).join('')), rev: Number(mias[0][1]) };
}

function todas_(sh) {
  const n = sh.getLastRow();
  return n > 1 ? sh.getRange(2, 1, n - 1, 4).getValues() : [];
}

function salida_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    const p = e.parameter || {};
    if (TOKEN && p.token !== TOKEN) return salida_({ error: 'token' });
    if (p.action === 'get') return salida_(leer_(todas_(hoja_()), p.key));
    return salida_({ ok: true, app: 'B Focus X' });
  } catch (err) { return salida_({ error: String(err) }); }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const b = JSON.parse(e.postData.contents);
    if (TOKEN && b.token !== TOKEN) return salida_({ error: 'token' });
    if (b.action !== 'push') return salida_({ error: 'accion' });
    const sh = hoja_(), rows = todas_(sh), actual = leer_(rows, b.key);
    // control de versión: si otro cambió antes, avisamos (la app vuelve a combinar)
    if (actual ? b.rev !== actual.rev : b.rev != null) return salida_({ ok: false });
    const rev = actual ? actual.rev + 1 : 1;
    const texto = JSON.stringify(b.value);
    const nuevas = [];
    for (let i = 0, parte = 0; i < Math.max(texto.length, 1); i += TROZO, parte++)
      nuevas.push([b.key, rev, parte, texto.substr(i, TROZO)]);
    const resto = rows.filter(r => String(r[0]) !== b.key).concat(nuevas);
    sh.getRange(2, 1, Math.max(sh.getMaxRows() - 1, 1), 4).clearContent();
    sh.getRange(2, 1, resto.length, 4).setNumberFormat('@').setValues(resto);
    return salida_({ ok: true, rev: rev });
  } catch (err) {
    return salida_({ error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}
