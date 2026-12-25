![PennyKernel by Trueaminm](docs/images/banner.png)

# PennyKernel

[توضیحات فارسی](#persian)

An offline, bilingual income, expense and budget tracker with a terminal look. It shows where your money went this month and how much of your budget remains.

## Screenshots

| Dashboard | Persian interface |
| --- | --- |
| [![Dashboard](docs/images/matrix.png)](docs/images/matrix.png) | [![Persian](docs/images/persian.png)](docs/images/persian.png) |
| **Transactions** | **Budget and charts** |
| [![Transactions](docs/images/amber.png)](docs/images/amber.png) | [![Budget](docs/images/cyan.png)](docs/images/cyan.png) |

## Features

- Add, edit, search and delete transactions
- Monthly budgets with an over-budget warning
- Category breakdown and six-month trend
- CSV export, JSON backup and restore
- English and Persian (RTL), four themes, local Vazir font

## Run

Built with HTML, CSS and JavaScript. No installation: open `index.html` in a modern browser.

Set a month and a spending limit, then add entries. **Load sample data** replaces your data after confirmation.

| Key | Action |
| --- | --- |
| `N` | New entry |
| `/` | Search |
| `T` | Next theme |
| `L` | Switch language |

## Tests

With Node.js 18 or later: `node --test tests/core.test.cjs`

## Data

Data is stored unencrypted in this browser’s local storage. Clearing site data removes it, so keep backups. The currency label does not convert amounts.

Vazir font license: [fonts/LICENSE.txt](fonts/LICENSE.txt)

<a name="persian"></a>
<div dir="rtl" lang="fa">

## PennyKernel

مدیریت درآمد، هزینه و بودجه با ظاهر ترمینالی که آفلاین کار می‌کند و نشان می‌دهد پول این ماه کجا خرج شده و چقدر از بودجه مانده است.

### امکانات

- ثبت، ویرایش، جست‌وجو و حذف تراکنش
- بودجه‌ی ماهانه با هشدار عبور از سقف
- نمودار دسته‌ها و روند شش‌ماهه
- خروجی CSV، پشتیبان‌گیری و بازیابی JSON
- فارسی و انگلیسی، چهار تم و فونت محلی وزیر

### اجرا و استفاده

با HTML، CSS و JavaScript ساخته شده و نصب لازم ندارد. فایل <code>index.html</code> را باز کنید، ماه و سقف هزینه را تعیین کنید و تراکنش‌ها را ثبت کنید.

میانبرها: <code>N</code> ثبت، <code>/</code> جست‌وجو، <code>T</code> تم، <code>L</code> زبان.

### تست

<pre dir="ltr">node --test tests/core.test.cjs</pre>

### داده‌ها

داده‌ها بدون رمزنگاری در همین مرورگر ذخیره می‌شوند؛ از آن‌ها پشتیبان بگیرید. تغییر واحد پول مبلغ‌ها را تبدیل نمی‌کند.

</div>
