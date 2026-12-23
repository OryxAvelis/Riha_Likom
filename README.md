# رِيحة لِكُم - Riha Likom

متجر عطور مغربي مبني بـ PHP صافٍ + MySQL، بدون Node.js ولا Composer،
جاهز للنشر على InfinityFree بمجرد نسخ الملفات واستيراد قاعدة البيانات.

## التشغيل محلياً (XAMPP)

1. شغّل MySQL (مثلاً `C:\xampp\mysql\bin\mysqld.exe --defaults-file=C:\xampp\mysql\bin\my.ini --console`).
2. أنشئ قاعدة البيانات والحساب (مرة واحدة):
   ```powershell
   & C:\xampp\mysql\bin\mysql.exe -u root < database\install_local.sql
   ```
3. استورد المخطط والبيانات:
   ```powershell
   & C:\xampp\mysql\bin\mysql.exe -u riha_user -priha_pass_2025 riha_likom < database\install.sql
   & C:\xampp\mysql\bin\mysql.exe -u riha_user -priha_pass_2025 riha_likom < database\seed.sql
   ```
4. شغّل الخادم المدمج:
   ```powershell
   & C:\xampp\php\php.exe -S localhost:8000 -t .
   ```
   ثم افتح `http://localhost:8000` واللوحة: `http://localhost:8000/admin/`.

## حساب الإدارة

حساب `admin` الموجود في `database/seed.sql` مخصص للتطوير المحلي فقط.
غيّر الاسم وكلمة المرور فوراً من لوحة الإدارة قبل أي نشر، ولا تترك بيانات الدخول الافتراضية على الإنترنت.

## النشر على InfinityFree

1. أنشئ حساباً وثبّت قاعدة بيانات MySQL من لوحة التحكم، واحتفظ بالـ host/db/user/password.
2. افتح phpMyAdmin الخاص بحسابك واستورد `database/install.sql` ثم `database/seed.sql`.
3. ارفع كل محتويات المشروع (عدا مجلد `database/` وملفات التطوير) إلى `htdocs` عبر FTP أو مدير الملفات.
4. عدّل `config.php`: املأ ثوابت `DB_HOST/DB_NAME/DB_USER/DB_PASS` الخاصة بـ InfinityFree،
   ورقّم الواتساب والهاتف والبريد وأجرة التوصيل.
5. تأكد من أن مجلد `uploads/products` موجود وقابل للكتابة (أنشئه من مدير الملفات إذا حُذف).
6. غيّر كلمة مرور `admin` فوراً.

## البنية

- `index.php` نقطة الدخول الوحيدة للموقع، والصفحات قوالب في `pages/`.
- `admin/` لوحة تحكم مستقلة (دخول، منتجات مع رفع صور، طلبات وحالاتها).
- `includes/` الاتصال بقاعدة البيانات والدوال المشتركة والقالب العام.
- `uploads/products/` صور المنتجات المرفوعة (أسماء عشوائية، امتدادات مسموحة فقط).
- `database/` المخطط والبيانات الأولية.

## ملاحظات أمنية مطبّقة

- كل استعلامات PDO عبر prepared statements، والأسعار تُقرأ من قاعدة البيانات عند الطلب.
- حماية CSRF على كل نموذج POST، والجلسات httponly/SameSite=Lax.
- رفع الصور يفحص النوع الحقيقي عبر finfo وحدّ الحجم 3MB ويمنع تنفيذ السكربتات من uploads.
- كلمة مرور الإدارة مخزنة bcrypt عبر `password_hash`.
