const test = require('node:test'), assert = require('node:assert'), C = require('../core.js');
const t = (type, amount, date, note = '') => ({ id: date + amount, type, amount, cat: 'food', date, note });
test('amount parsing', () => { assert.equal(C.toMinor('1,250.5'), 125050); assert.equal(C.toMinor('۱۲'), 1200); for (const v of ['', '-1', '0', 'x', '1.234']) assert.equal(C.toMinor(v), null); });
test('monthly summary', () => { const s = C.summary([t('in', 500, '2026-03-01'), t('out', 200, '2026-03-02'), t('out', 9, '2026-02-02')], '2026-03'); assert.deepEqual([s.income, s.expense, s.balance, s.byCat.food], [500, 200, 300, 200]); });
test('months cross a year', () => assert.deepEqual(C.lastMonths('2026-02', 3), ['2025-12', '2026-01', '2026-02']));
test('CSV blocks formulas', () => assert.match(C.toCSV([t('out', 100, '2026-01-01', '=1+1')]), /"'=1\+1"/));
test('rejects bad records', () => assert.ok(!C.valid({ id: 'a', type: 'out', amount: -1 })));
