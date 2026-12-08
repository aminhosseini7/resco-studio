# راهنمای شروع — مخزن مستقل RESCO

این بسته برای بازبینی خصوصی نسخه ۱٫۵٫۳ است. آن را در مخزن سایت فعلی قرار ندهید. هیچ تغییر اجرایی در RESCO یا انتشار عمومی انجام نشده است.

۱. ZIP را استخراج کنید. در https://github.com/new مخزن تازه‌ای با نام `resco-studio`، توضیح `Browser-based optimization of renewable supply chains and energy networks` و وضعیت **Private** ایجاد کنید. گزینه‌های افزودن README، License و gitignore را در فرم غیرفعال بگذارید، زیرا فایل‌های محلی آماده‌اند و مجوز هنوز تصویب نشده است.
۲. در GitHub Desktop مخزن خالی را Clone کنید. همه محتویات استخراج‌شده (نه خود ZIP و نه پوشه مادر) را به پوشه Clone منتقل کنید؛ پوشه `.git` مخزن را دست نزنید. Commit to main با پیام `Prepare RESCO Studio 1.5.3 for private research review` و سپس Push origin را انجام دهید. اگر از Git استفاده می‌کنید، به جای Desktop پس از clone و انتقال فایل‌ها: `git add .`، `git commit -m "Prepare RESCO Studio 1.5.3 for private research review"` و `git push origin main` (اگر نام شاخه پیش‌فرض متفاوت بود همان شاخه را انتخاب کنید). از force push استفاده نکنید.
۳. اجرا روی ویندوز: در پوشه مخزن `py serve.py`، سپس http://127.0.0.1:8765/tools/resco/ . آزمون خودکار: `py verify.py` با Node.js 22 نصب‌شده.
۴. پیشنهاد مجوز MIT فقط برای کد اختصاصی است. قبل از انتشار عمومی، متن `publication/OWNER-REVIEW.md` را بررسی و حقوق مالکیت و مجوزهای شخص ثالث را تأیید کنید. پیش‌نویس مجوز در `publication/LICENSE-MIT-DRAFT.txt` است و مجوز فعال نیست. اطلاعات نویسنده و مقاله هم نیازمند تأیید هستند.
۵. تنها بعد از تأیید موارد بالا مخزن را Public کنید و در Zenodo (https://zenodo.org/) مخزن را متصل کنید، نسخه v1.5.3 را منتشر کنید و DOI واقعی را وارد مستندات کنید. راهنما: https://help.zenodo.org/docs/vcs/archive-software/vcs-upload/ . JOSS نیازمند مخزن باز و مجوز معتبر و افشای AI است. هیچ DOI یا پذیرش مقاله‌ای در این بسته ادعا نشده است.

در این مرحله GitHub Pages یا DNS سایت شخصی را تغییر ندهید. مخزن پژوهشی برای سورس و مستندات است؛ دمو فعلی همچنان روی سایت شخصی خواهد بود.
