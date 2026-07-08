# صفحة هبوط — د. أحمد مصطفى حجازي (أنف وأذن وحنجرة)

موقع صفحة هبوط مبني بـ **Next.js 14 (App Router) + Tailwind CSS + lucide-react**، عربي بالكامل (RTL)، ومهيّأ للسيو (Meta Tags + بيانات منظمة Schema للطبيب والأسئلة الشائعة).

---

## 🚀 التشغيل محليًا (Local)

```bash
npm install
npm run dev
```

ثم افتح المتصفح على: `http://localhost:3000`

---

## ☁️ الرفع على Vercel (بأسهل طريقة)

### الطريقة الأولى: عبر GitHub (موصى بها)
1. ارفع المشروع على مستودع GitHub جديد:
   ```bash
   git init
   git add .
   git commit -m "أول نسخة"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPO.git
   git push -u origin main
   ```
2. ادخل على [vercel.com](https://vercel.com) وسجّل دخول بحساب GitHub.
3. اضغط **Add New → Project** واختر المستودع.
4. Vercel هيكتشف Next.js تلقائيًا — اضغط **Deploy**. خلاص، الموقع اشتغل.

### الطريقة الثانية: عبر Vercel CLI
```bash
npm i -g vercel
vercel
```
واتبع الخطوات.

---

## ⚙️ خطوات مهمة بعد الرفع

1. **الدومين:** في ملف `app/layout.jsx` غيّر قيمة `SITE_URL` من `https://your-domain.com` إلى دومين موقعك الفعلي (مهم جدًا للسيو والبيانات المنظمة).
2. **ربط دومين مخصص:** من لوحة Vercel → **Settings → Domains**.
3. **Google Search Console:** أضف الموقع وارفع خريطة الموقع (Sitemap) لتسريع الفهرسة.
4. **Google Business Profile:** فعّل ملفًا لكل فرع (مصر الجديدة / مدينتي) واربط المراجعات.

---

## 📁 هيكل المشروع

```
.
├── app/
│   ├── layout.jsx      ← الميتا داتا + بيانات Schema المنظمة + اتجاه RTL
│   ├── page.jsx        ← الصفحة الرئيسية
│   └── globals.css     ← خطوط Tajawal/Cairo + Tailwind
├── components/
│   └── DrAhmedHegazyLanding.jsx   ← مكوّن صفحة الهبوط الكامل
├── package.json
├── next.config.mjs
├── tailwind.config.js
├── postcss.config.js
└── .gitignore
```

---

## ✏️ تعديل المحتوى

- **الأرقام والفروع والروابط:** في أعلى ملف `components/DrAhmedHegazyLanding.jsx` (المتغيرات `WA_HELIO` و`WA_MADINATY` وكروت الفروع).
- **الألوان:** كائن `C` في نفس الملف (بترولي/تركوازي/سماوي/ذهبي).
- **الأسئلة الشائعة (لنتائج جوجل):** موجودة مرتين — في المكوّن للعرض، وفي `app/layout.jsx` ضمن `faqLd` — حدّثهما معًا عند التعديل.

---

## 🔧 المتطلبات
- Node.js 18.17 أو أحدث.
