// Pure ledger logic. Amounts are integers in hundredths to avoid float drift.
(function (root) {
  const CATS = ['food','home','transport','health','fun','shopping','salary','other'];
  function toMinor(v) {
    const s = String(v).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[,٬\s]/g, '').replace('٫', '.');
    const n = /^\d+(\.\d{1,2})?$/.test(s) ? Math.round(Number(s) * 100) : 0;
    return n > 0 && Number.isSafeInteger(n) ? n : null;
  }
  const valid = t => t && typeof t.id === 'string' && (t.type === 'in' || t.type === 'out') &&
    Number.isSafeInteger(t.amount) && t.amount > 0 && CATS.includes(t.cat) &&
    /^\d{4}-\d{2}-\d{2}$/.test(t.date) && typeof t.note === 'string';
  function summary(list, month) {
    const r = { income: 0, expense: 0, byCat: {} };
    for (const t of list) {
      if (!t.date.startsWith(month)) continue;
      if (t.type === 'in') r.income += t.amount;
      else { r.expense += t.amount; r.byCat[t.cat] = (r.byCat[t.cat] || 0) + t.amount; }
    }
    r.balance = r.income - r.expense;
    return r;
  }
  function lastMonths(month, n) {
    const [y, m] = month.split('-').map(Number);
    return Array.from({ length: n }, (_, i) => new Date(Date.UTC(y, m - n + i, 1)).toISOString().slice(0, 7));
  }
  // Quote every cell and neutralise spreadsheet formulas.
  const cell = v => { v = String(v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
  const toCSV = list => [['date','type','category','amount','note'], ...list.map(t => [t.date, t.type === 'in' ? 'income' : 'expense', t.cat, (t.amount / 100).toFixed(2), t.note])].map(r => r.map(cell).join(',')).join('\r\n');
  const api = { CATS, toMinor, valid, summary, lastMonths, toCSV };
  if (typeof module !== 'undefined') module.exports = api; else root.Core = api;
})(this);
