> Historical pre-publication checklist/instructions retained below. Publication and DOI confirmed on 9 December 2026; see [current published status](PUBLISHED-STATUS-2.0.4.md). Do not recreate or move the published tag.

# انتشار نسخه ۲٫۰٫۴ — دستورالعمل مالک

۱. ابتدا بسته پژوهشی را در ریشه مخزن resco-studio ادغام کنید؛ نسخه‌ها و فایل‌های قبلی را حذف نکنید. اگر تغییرات خارج از بسته داشتید، قبل از جایگزینی بررسی کنید. بسته بر اساس آخرین نسخه‌های محلی و اصلاحیه‌های قبلی ساخته شده است، نه HEAD آنلاین.
۲. در GitHub Desktop، Commit to main و Push origin. در https://github.com/aminhosseini7/resco-studio/actions نتیجه آخرین commit را بررسی کنید.
۳. مالک مجوز MIT کد اختصاصی را تأیید کرده است؛ LICENSE و LICENSE-SCOPE.md محدوده را مشخص می‌کنند. حقوق داده‌ها و اجزای ثالث و بررسی محرمانگی هنوز باید تکمیل شوند. برای هر تغییر عمدی بعدی در مخزن، python publication/update_manifest.py و python verify.py را اجرا کنید. DOI جدید و تاریخ انتشار قطعی هنوز ثبت نشده‌اند.
۴. پس از تأیید مجوز و Actions، در https://github.com/aminhosseini7/resco-studio/releases/new تگ جدید v2.0.4 روی commit تأییدشده ایجاد کنید. عنوان و متن از RELEASE-NOTES-2.0.4.md. ابتدا Save draft. Zenodo اتصال مخزن را بررسی کنید؛ سپس Publish release. تگ v2.0.2 را تغییر ندهید.
۵. DOI نسخه جدید را از رکورد واقعی دریافت کنید. Concept DOI قبلی را با رکورد جدید مقایسه کنید. سپس در main و سایت، CFF/BibTeX/RIS و README را تکمیل کنید؛ تگ منتشرشده را جابه‌جا نکنید.
۶. بسته کوچک سایت فقط صفحات معرفی و راهنمای استناد را اصلاح می‌کند. مسیر اجرای ۲٫۰٫۴ را تغییر نمی‌دهد. پس از بررسی diff آن را در مخزن amin-hosseini.ir ادغام کنید.

نتایج آزمون واقعی Edge از گزارش مالک ثبت شده‌اند، نه از مرورگر مستقل. مجوز کد اختصاصی تأیید شده است؛ حقوق اجزای خارجی، نتیجه Actions برای commit جدید، DOI و انتشار همچنان نیازمند بررسی هستند.
