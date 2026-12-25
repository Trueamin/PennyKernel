(() => {
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s), { CATS } = Core;
const T = {
en: { month:'Month', entry:'Entry', type:'Type', out:'Expense', in:'Income', amount:'Amount', cat:'Category', date:'Date', note:'Note', save:'Save entry', cancel:'Cancel', budget:'Monthly budget', limit:'Spending limit', currency:'Currency', bycat:'Spending by category', trend:'Income and expenses, 6 months', list:'Transactions', search:'Search', csv:'Export CSV', backup:'Back up', restore:'Restore', demo:'Load sample data', keys:'N new · / search · T theme · L language.', local:'Data stays in this browser.', balance:'Balance', left:'remaining', over:'over budget', nobudget:'Set a limit to track this month.', empty:'No transactions to show. Press N to add one.', edit:'Edit', del:'Delete', yes:'Confirm', askdel:'Delete this transaction?', askrep:'Replace all current data?', saved:'Saved', bad:'Enter a positive amount and a date.', badfile:'This is not a valid backup file.', nostore:'This browser could not save your data.', food:'Food', home:'Home', transport:'Transport', health:'Health', fun:'Leisure', shopping:'Shopping', salary:'Salary', other:'Other' },
fa: { month:'ماه', entry:'ثبت تراکنش', type:'نوع', out:'هزینه', in:'درآمد', amount:'مبلغ', cat:'دسته', date:'تاریخ', note:'توضیح', save:'ذخیره', cancel:'انصراف', budget:'بودجه‌ی ماهانه', limit:'سقف هزینه', currency:'واحد پول', bycat:'هزینه به تفکیک دسته', trend:'درآمد و هزینه در ۶ ماه', list:'تراکنش‌ها', search:'جست‌وجو', csv:'خروجی CSV', backup:'پشتیبان‌گیری', restore:'بازیابی', demo:'داده‌ی نمونه', keys:'N ثبت · / جست‌وجو · T تم · L زبان.', local:'داده‌ها در همین مرورگر می‌مانند.', balance:'مانده', left:'باقی مانده', over:'بیشتر از بودجه', nobudget:'برای پیگیری این ماه، سقف هزینه تعیین کنید.', empty:'تراکنشی نیست. برای ثبت، کلید N را بزنید.', edit:'ویرایش', del:'حذف', yes:'تأیید', askdel:'این تراکنش حذف شود؟', askrep:'همه‌ی داده‌های فعلی جایگزین شوند؟', saved:'ذخیره شد', bad:'مبلغ مثبت و تاریخ را وارد کنید.', badfile:'فایل پشتیبان معتبر نیست.', nostore:'مرورگر نتوانست داده را ذخیره کند.', food:'خوراک', home:'خانه', transport:'رفت‌وآمد', health:'سلامت', fun:'تفریح', shopping:'خرید', salary:'حقوق', other:'سایر' } };
const KEY = 'pennykernel', today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
let S = { items: [], budgets: {}, cur: '$', lang: 'en', theme: 'matrix' }, editing = null;
function clean(d) {
  if (!d || !Array.isArray(d.items) || !d.items.every(Core.valid)) throw Error('invalid');
  return { items: d.items, budgets: Object.fromEntries(Object.entries(d.budgets || {}).filter(([, v]) => Number.isSafeInteger(v) && v > 0)), cur: String(d.cur ?? '$').slice(0, 6), lang: d.lang === 'fa' ? 'fa' : 'en', theme: ['matrix','amber','cyan','dracula'].includes(d.theme) ? d.theme : 'matrix' };
}
try { const d = localStorage.getItem(KEY); if (d) S = clean(JSON.parse(d)); } catch {}
const t = k => T[S.lang][k], loc = () => S.lang === 'fa' ? 'fa-IR-u-ca-gregory' : 'en-US';
const money = n => (n / 100).toLocaleString(loc()) + ' ' + S.cur;
const el = (tag, text, cls) => Object.assign(document.createElement(tag), { textContent: text ?? '', className: cls || '' });
function toast(k) { $('#toast').textContent = t(k); clearTimeout(toast.h); toast.h = setTimeout(() => $('#toast').textContent = '', 2500); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast('nostore'); } render(); }
function ask(k, fn) { const d = $('#ask'); d.querySelector('p').textContent = t(k); d.returnValue = ''; d.onclose = () => d.returnValue === 'yes' && fn(); d.showModal(); }
function render() {
  const root = document.documentElement; root.lang = S.lang; root.dir = S.lang === 'fa' ? 'rtl' : 'ltr'; root.dataset.theme = $('#theme').value = S.theme;
  $('#lang').textContent = S.lang === 'en' ? 'فارسی' : 'English';
  $$('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  $$('[data-ph]').forEach(e => { e.placeholder = t(e.dataset.ph); e.ariaLabel = e.placeholder; });
  $$('[data-al]').forEach(e => e.ariaLabel = t(e.dataset.al));
  const chosen = $('#cat').value; $('#cat').replaceChildren(...CATS.map(c => new Option(t(c), c))); $('#cat').value = chosen || 'food';
  const month = $('#month').value, s = Core.summary(S.items, month), b = S.budgets[month];
  $('#stats').replaceChildren(...[['balance', s.balance], ['in', s.income], ['out', s.expense]].map(([k, v]) => { const d = el('div', t(k)); d.append(el('strong', money(v))); return d; }));
  $('#budget').value = b ? b / 100 : ''; $('#cur').value = S.cur;
  $('#meter').value = b ? Math.min(100, s.expense / b * 100) : 0;
  $('#left').textContent = b ? money(Math.abs(b - s.expense)) + ' ' + t(s.expense > b ? 'over' : 'left') : t('nobudget');
  $('#left').className = b && s.expense > b ? 'over' : '';
  $('#cats').replaceChildren(...Object.entries(s.byCat).sort((a, b) => b[1] - a[1]).map(([c, v]) => { const r = el('div', '', 'cat'), bar = el('i'); bar.style.width = v / s.expense * 100 + '%'; const w = el('div'); w.append(bar); r.append(el('span', t(c)), w, el('span', money(v))); return r; }));
  const months = Core.lastMonths(month, 6), data = months.map(m => Core.summary(S.items, m)), max = Math.max(1, ...data.flatMap(d => [d.income, d.expense]));
  $('#trend').replaceChildren(...data.map((d, i) => { const c = el('div'), p = el('p'); for (const [k, v] of [['in', d.income], ['out', d.expense]]) { const bar = el('i'); bar.style.height = v / max * 100 + '%'; bar.title = t(k) + ': ' + money(v); p.append(bar); } c.append(p, el('span', new Date(months[i] + '-15').toLocaleDateString(loc(), { month: 'short' }))); return c; }));
  const q = $('#search').value.trim().toLowerCase();
  const rows = S.items.filter(x => x.date.startsWith(month) && (x.note + ' ' + t(x.cat)).toLowerCase().includes(q)).sort((a, b) => b.date.localeCompare(a.date));
  $('#list').replaceChildren(...rows.map(x => {
    const li = el('li'), ed = el('button', t('edit')), rm = el('button', t('del'));
    ed.onclick = () => { editing = x.id; for (const k of ['type','cat','date','note']) $('#' + k).value = x[k]; $('#amount').value = x.amount / 100; $('#cancel').hidden = false; $('#amount').focus(); };
    rm.onclick = () => ask('askdel', () => { S.items = S.items.filter(i => i.id !== x.id); if (editing === x.id) reset(); save(); });
    const note = el('span', x.note); note.dir = 'auto';
    li.append(el('span', new Date(x.date + 'T12:00').toLocaleDateString(loc())), el('span', t(x.cat)), note, el(x.type === 'in' ? 'b' : 'span', (x.type === 'in' ? '+ ' : '− ') + money(x.amount)), ed, rm); return li;
  }));
  if (!rows.length) $('#list').append(el('p', t('empty')));
}
function reset() { editing = null; $('#amount').value = $('#note').value = ''; $('#cancel').hidden = true; }
$('#form').onsubmit = e => {
  e.preventDefault();
  const amount = Core.toMinor($('#amount').value), item = { id: editing || Date.now().toString(36) + Math.random().toString(36).slice(2), type: $('#type').value, amount, cat: $('#cat').value, date: $('#date').value, note: $('#note').value.trim() };
  if (!Core.valid(item)) return toast('bad');
  S.items = [...S.items.filter(i => i.id !== item.id), item]; $('#month').value = item.date.slice(0, 7); reset(); save(); toast('saved');
};
$('#cancel').onclick = reset;
$('#month').onchange = e => { e.target.value ||= today().slice(0, 7); render(); };
$('#search').oninput = render;
$('#budget').onchange = e => { const v = Core.toMinor(e.target.value), m = $('#month').value; if (v) S.budgets[m] = v; else delete S.budgets[m]; save(); };
$('#cur').onchange = e => { S.cur = e.target.value.trim(); save(); };
$('#theme').onchange = e => { S.theme = e.target.value; save(); };
$('#lang').onclick = () => { S.lang = S.lang === 'en' ? 'fa' : 'en'; save(); };
function download(name, text, type) { const a = el('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }
$('#csv').onclick = () => download('pennykernel.csv', '\ufeff' + Core.toCSV(S.items), 'text/csv');
$('#backup').onclick = () => download('pennykernel-backup.json', JSON.stringify(S), 'application/json');
$('#restore').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { const d = clean(JSON.parse(await f.text())); ask('askrep', () => { S = d; reset(); save(); }); } catch { toast('badfile'); } };
$('#demo').onclick = () => { const load = () => {
  const m = $('#month').value, fa = S.lang === 'fa';
  S.items = Core.lastMonths(m, 6).flatMap((mm, i) => [['in','salary',3200,1,'Salary','حقوق'],['out','home',950,3,'Rent','اجاره'],['out','food',310 + i * 22,8,'Groceries','خرید خوراک'],['out','transport',90 + i * 7,12,'Metro pass','کارت مترو'],['out','fun',140 - i * 9,18,'Cinema','سینما'],['out','health',60,21,'Pharmacy','داروخانه']].map(([type, cat, a, day, en, f], j) => ({ id: 'd' + i + j, type, cat, amount: a * 100, date: mm + '-' + String(day).padStart(2, '0'), note: fa ? f : en })));
  S.budgets[m] = 200000; reset(); save(); };
  S.items.length ? ask('askrep', load) : load(); };
document.onkeydown = e => {
  if (e.ctrlKey || e.metaKey || e.altKey || $('#ask').open || /INPUT|SELECT/.test(e.target.tagName)) return;
  const act = { KeyN: () => $('#amount').focus(), Slash: () => $('#search').focus(), KeyL: () => $('#lang').click(), KeyT: () => { const s = $('#theme'); s.selectedIndex = (s.selectedIndex + 1) % 4; s.onchange({ target: s }); } }[e.code];
  if (act) { e.preventDefault(); act(); }
};
$('#month').value = today().slice(0, 7); $('#date').value = today(); render();
})();
