# Offline quick start / راهنمای آفلاین

1. Open https://amin-hosseini.ir/tools/resco/v2.0.4/ in a normal browser window, online.
2. Documentation → Prepare / resume engine; Import, storage & diagnostics → Save app for offline use. Keep the tab open. If a file fails, retry; verified cache entries are reused.
3. Require the exact message `Offline ready: all required files and engine chunks verified. (139/139)`. Request persistent storage (permission depends on browser). Save and export important projects as backups.
4. Disconnect the network and use ordinary F5, not a hard refresh. Select Facility Location; Run optimization should return 260 CU, relative gap 0, Optimal. Save, close and reopen the same versioned URL; recover your project.

با اینترنت متصل وارد لینک بالا شوید. در Documentation موتور را آماده کنید و Save app for offline use را بزنید. تا رسیدن به ۱۳۹/۱۳۹ صفحه را باز نگه دارید. اگر فایلی ناموفق بود، دوباره تلاش کنید. از پروژه‌های مهم خروجی پشتیبان بگیرید. پس از قطع اینترنت F5 معمولی بزنید و نمونه مکان‌یابی را با جواب ۲۶۰ حل کنید. برای بازیابی، مرورگر را بسته و همان نشانی را باز کنید.

Live API calls require internet; local calculations do not after successful preparation. Cache and IndexedDB are browser-profile specific and may be evicted. Do not clear storage or unregister workers without backing up projects. Browser acceptance is owner-reported on Edge only.
