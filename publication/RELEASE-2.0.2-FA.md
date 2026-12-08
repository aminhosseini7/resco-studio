# راهنمای انتشار علمی نسخه ۲٫۰٫۲
نسخه اجرایی موفق تغییر نکرده است. این بسته برای مخزن مستقل `resco-studio` است، نه جایگزینی کل وب‌سایت.

## ۱. انتقال نسخه به مخزن خصوصی
پشتیبان بگیر، محتوای ZIP را در پوشه clone مخزن `resco-studio` ادغام کن (پوشه .git را حفظ کن). در GitHub Desktop همه تغییرات را بررسی و با پیام `Prepare RESCO Studio v2.0.2 scientific release` ثبت و Push کن. در Actions موفقیت آزمون‌ها را بررسی کن. در صورت وجود فایل قدیمیِ خارج از بسته، به‌ویژه فایل حساس، قبل از عمومی کردن تاریخچه و محتوا را بررسی کن. Manifest صرفاً فایل‌های فهرست‌شده را کنترل می‌کند، نه فایل‌های اضافی روی مخزن.

## ۲. تأیید مالک و فعال‌سازی MIT
چک‌لیست OWNER-REVIEW.md و RIGHTS-INVENTORY.md را بررسی کن. اگر حقوق انتشار کد و نمونه‌ها و نام و سال صاحب حقوق را تأیید کردی، متن MIT-TEXT-FOR-OWNER-APPROVAL.txt را با نام LICENSE (بدون پسوند) به ریشه مخزن کپی کن؛ فایل LICENSE-SCOPE-DRAFT.md را پس از تأیید به توضیح مجوز فعال تبدیل کن و سایر اطلاعیه‌های ثالث را حفظ کن. README و فراداده را مطابق وضعیت واقعی مجوز به‌روز کن. دستور `py publication/update_manifest.py` و `py verify.py` را اجرا کن و تغییرات را Commit/Push کن. تا قبل از این تصمیم، مجوز صرفاً پیشنهادی است. از انتخاب خودکار مجوز برای داده و مقاله خودداری کن.

## ۳. عمومی‌کردن و Zenodo
فقط پس از تأیید حقوق و بررسی فایل‌ها و تاریخچه مخزن، در https://github.com/aminhosseini7/resco-studio/settings از General > Danger Zone > Change repository visibility، مخزن را Public کن. توجه: عمومی‌کردن کل تاریخچه را قابل مشاهده می‌کند.
در https://zenodo.org/ با GitHub وارد شو. از https://zenodo.org/account/settings/github/ (یا بخش GitHub در تنظیمات حساب) مخزن را Sync/Enable کن. اتصال باید پیش از انتشار Release فعال باشد. سپس در https://github.com/aminhosseini7/resco-studio/releases/new تگ `v2.0.2` را روی commit بازبینی‌شده بساز، عنوان `RESCO Studio 2.0.2` و متن RELEASE-NOTES-2.0.2.md را استفاده کن. بعد از تکمیل شروط، نسخه را Publish کن، نه پیش‌نویس. فراداده Zenodo را با zenodo-metadata-draft.json تطبیق بده و مجوز واقعی را انتخاب کن. اگر یکپارچه‌سازی انجام نشد، در Zenodo یک رکورد Software بساز و آرشیو دقیق بازبینی‌شده را دستی بارگذاری کن؛ از ساخت دو رکورد موازی برای همان نسخه پرهیز کن.

## ۴. دریافت و درج DOI واقعی
پس از انتشار رکورد، DOI نسخه دقیق را از Zenodo بردار. DOI رزروشده یا DOI مقاله قبلی، DOI منتشرشده نرم‌افزار نیست. DOI را در CITATION.cff، BibTeX/RIS و صفحه استناد وب‌سایت درج کن؛ تاریخ انتشار واقعی را اضافه کن. Tag منتشرشده را تغییر نده. تغییرات استنادی بعدی را روی main ثبت کن و با DOI همان نسخه به آن ارجاع بده. `publication/SITE-CITATION-FA.md` متن آماده را دارد. در این بسته DOI ساختگی یا تاریخ انتشار رسمی وجود ندارد.

## ۵. انتشار مقاله و مطالعه صنعتی
مقاله paper/paper.md و پیش‌نمایش HTML پیش‌نویس هستند. JOSS طبق راهنمای فعلی به بیش از شش ماه تاریخچه توسعه عمومی فعال، استفاده پژوهشی مستند، مجوز OSI و افشای AI نیاز دارد. شرایط را هنگام ارسال دوباره بررسی کن. پروتکل صنعتی و فهرست داده‌های موردنیاز در industrial-validation است. داده‌های واقعی کارخانه در اختیار نیستند و نتایج فعلی اعتبارسنجی صنعتی محسوب نمی‌شوند.

منابع رسمی: https://help.zenodo.org/docs/github/enable-repository/ ؛ https://help.zenodo.org/docs/github/ ؛ https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility ؛ https://joss.readthedocs.io/en/latest/submitting.html .
