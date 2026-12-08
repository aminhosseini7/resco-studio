# گزارش نسخه ۱٫۵٫۳ RESCO Studio

مبنا: RESCO_1.5.2_Full_Website.zip. نسخه فعال سایت تغییر داده نشده است. این نسخه بهبود تجربه کاربری است؛ Schema 2، مدل‌های علمی و موتور HiGHS 1.16.0 حفظ شده‌اند.

## نتایج قابل بازتولید
- ۲۳ اجرای علمی مرجع دقیقاً با لاگ نسخه ۱٫۵٫۲ مطابق است (regression.txt).
- ۲٬۰۰۰ آزمون مکان‌یابی تصادفی: ۱٬۱۴۰ بهینه، ۸۶۰ ناممکن، صفر اختلاف با شمارش تحلیلی مستقل (random.json).
- ۵۸ از ۵۸ مقایسه SciPy 1.17.0 با مدل‌های خروجی؛ هر دو از خانواده HiGHS استفاده می‌کنند (scipy.json).
- ۱۷ آزمون مرزی، ۳ آزمون تحلیلی، ۲۱ آزمون موتور/دانلود، ۴ آزمون Service Worker شبیه‌سازی‌شده و ۸ گروه بررسی UI با DOM و Worker آزمایشی.
- سه اجرای مطالعه کانبرا با Gap صفر و primal audit معتبر (canberra.json).
- فایل‌های اصلی موتور و ۴۲ قطعه آن یکسان هستند. مدل‌های محاسباتی تغییر نکردند.

## محدودیت‌ها
Chromium هنگام بارگذاری مسیر localhost خطای ERR_BLOCKED_BY_ADMINISTRATOR داد (browser.txt). DOM double آزمون بصری واقعی نیست، و چیدمان موبایل، خوانایی، دسترس‌پذیری کامل، ذخیره مرورگر، ارتقای زنده و آفلاین واقعی تأیید نشده‌اند. هیچ تغییری در دامنه یا GitHub اعمال نشده است. داده هواشناسی موجود دوباره از NASA دانلود نشد؛ مطالعه صنعتی نیست. ترجمه تمام نرم‌افزار کامل نشده است.

## انتشار
۱. ابتدا پروژه‌های RESCO را JSON پشتیبان بگیرید و از مخزن فعلی GitHub پشتیبان تهیه کنید.
۲. اگر مخزن از نسخه ارسالی تغییر نکرده، Full_Website.zip را استخراج کرده و محتویات ریشه را در مخزن ادغام کنید، نه خود ZIP را. Patch فقط برای مخزنی است که دقیقاً نسخه ۱٫۵٫۲ را دارد. اگر هنوز ۱٫۵٫۱ فعال است، از نسخه کامل استفاده کنید یا تغییرات را با احتیاط ادغام کنید.
۳. هیچ فایل قدیمی را حذف نکنید. فایل‌های جدید در tools/resco/src-1.5.3 و CSS جدید هستند. index.html و sw.js همراه با کل پوشه نسخه جدید در یک Commit منتشر شوند.
۴. پس از موفقیت GitHub Pages، تمام تب‌های RESCO را پس از ذخیره ببندید و دوباره باز کنید. یک پنجره InPrivate برای آزمون نخست باز کنید. در نوار بالا باید v1.5.3 دیده شود. URL query به‌تنهایی تضمین حذف کنترل Service Worker قدیمی نیست.
۵. Load benchmark → Validate inputs → Open optimizer → Run optimization. Expected: Optimal, 260 CU, 0% gap. سپس ذخیره و بازگشایی پروژه، تغییر زبان، منوی موبایل، Refresh و اجرای آفلاین پس از آماده‌سازی موتور را بررسی کنید.
۶. در صورت خطا، Diagnostics JSON را از Import, storage & diagnostics ارسال کنید. برای بازگشت، Commit انتشار را برگردانید؛ حذف دستی پایگاه داده مرورگر لازم نیست. نسخه قدیمی را نیز جداگانه نگه دارید.

## بازاجرا
Node.js 22 و Python/SciPy برای مقایسه. از دایرکتوری گزارش‌ها:
```
node scientific-regression.mjs /path/to/tools/resco/src-1.5.3
node random.mjs /path/to/tools/resco/src-1.5.3
node edge.mjs /path/to/tools/resco/src-1.5.3
node analytical.mjs /path/to/tools/resco/src-1.5.3
node engine-test.mjs /path/to/tools/resco/src-1.5.3
node sw-test.mjs /path/to/tools/resco
node ui-smoke.mjs /path/to/tools/resco/src-1.5.3
node canberra.mjs /path/to/tools/resco/src-1.5.3
node independent.mjs /path/to/tools/resco/src-1.5.3 models.jsonl
python compare.py models.jsonl
```
