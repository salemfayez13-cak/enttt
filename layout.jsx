import "./globals.css";

// ⚠️ غيّر هذا الرابط إلى دومين موقعك الفعلي بعد الرفع
const SITE_URL = "https://your-domain.com";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "د. أحمد مصطفى حجازي | أنف وأذن وحنجرة وتجميل الأنف – مصر الجديدة ومدينتي",
  description:
    "احجز مع د. أحمد مصطفى حجازي، أخصائي جراحة ومناظير الأنف والأذن والحنجرة وتجميل الأنف والأذن. تشخيص وعلاج دقيق للكبار والأطفال بأحدث الأجهزة في مصر الجديدة ومدينتي.",
  keywords: [
    "دكتور أنف وأذن وحنجرة مصر الجديدة",
    "دكتور أنف وأذن وحنجرة مدينتي",
    "تجميل الأنف",
    "تجميل الأذن الخفاشية",
    "مناظير الجيوب الأنفية",
    "جهاز الكوبليشن",
    "استئصال اللوز واللحمية",
    "علاج الشخير",
    "د. أحمد مصطفى حجازي",
  ],
  authors: [{ name: "د. أحمد مصطفى حجازي" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "د. أحمد مصطفى حجازي | أنف وأذن وحنجرة وتجميل الأنف",
    description:
      "تشخيص وعلاج دقيق لأمراض الأنف والأذن والحنجرة للكبار والأطفال بأحدث الأجهزة في مصر الجديدة ومدينتي.",
    type: "website",
    locale: "ar_EG",
    siteName: "عيادة د. أحمد مصطفى حجازي",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// بيانات الطبيب المنظمة (Structured Data) لتحسين الظهور في نتائج البحث
const physicianLd = {
  "@context": "https://schema.org",
  "@type": "Physician",
  name: "د. أحمد مصطفى حجازي",
  medicalSpecialty: "Otolaryngologic",
  description:
    "أخصائي جراحة ومناظير الأنف والأذن والحنجرة وتجميل الأنف والأذن",
  url: SITE_URL,
  telephone: ["+201149243824", "+201558885158"],
  address: [
    {
      "@type": "PostalAddress",
      streetAddress:
        "70 ش عبد العزيز فهمي، الدور الثاني، ميدان سانت فاتيما",
      addressLocality: "مصر الجديدة",
      addressRegion: "القاهرة",
      addressCountry: "EG",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "إيست هب، الدور الثاني",
      addressLocality: "مدينتي",
      addressRegion: "القاهرة",
      addressCountry: "EG",
    },
  ],
  hasMap: "https://maps.app.goo.gl/ntFb489ZEAPErAP88?g_st=iwb",
};

// الأسئلة الشائعة المنظمة (FAQ Schema) لتظهر مباشرة في جوجل
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "ما هي تخصصات د. أحمد مصطفى حجازي؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "د. أحمد أخصائي جراحة ومناظير الأنف والأذن والحنجرة، وتجميل الأنف والأذن، ويتعامل مع الكبار والأطفال في التشخيص والعلاج والجراحة.",
      },
    },
    {
      "@type": "Question",
      name: "أين توجد عيادات د. أحمد حجازي؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "فرعان: مصر الجديدة (عيادات Tri Care – ميدان سانت فاتيما، ٧٠ ش عبد العزيز فهمي)، ومدينتي (عيادات Sira Clinics – إيست هب).",
      },
    },
    {
      "@type": "Question",
      name: "كيف يمكنني حجز موعد؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "بالاتصال أو عبر واتساب على رقم الفرع الأقرب إليك: مصر الجديدة (0114 9243824) أو مدينتي (155 8885158 20+).",
      },
    },
    {
      "@type": "Question",
      name: "ما هو جهاز الكوبليشن ولماذا يُستخدم؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "تقنية حديثة (الكي بالتبريد) تستخدم الترددات الراديوية عند حرارة منخفضة لإزالة الأنسجة بدقة، خاصةً في استئصال اللوز واللحمية. مميزاتها: نزيف وألم أقل وتعافٍ أسرع، ومناسبة جدًا للأطفال.",
      },
    },
    {
      "@type": "Question",
      name: "هل تناسب عملية اللوز بالكوبليشن الأطفال؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "نعم، من أنسب الخيارات للأطفال لأنها أقل ألمًا وأسرع تعافيًا، بعد تقييم حالة الطفل من قبل الدكتور.",
      },
    },
    {
      "@type": "Question",
      name: "هل تقدّمون عمليات تجميل الأنف والأذن؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "نعم، تشمل خدماتنا تجميل الأنف (مع الحفاظ على وظيفة التنفس) وتجميل الأذن الخفاشية للحصول على مظهر طبيعي ومتناسق.",
      },
    },
    {
      "@type": "Question",
      name: "متى يجب أن أزور طبيب الأنف والأذن والحنجرة؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "عند استمرار أعراض مثل: انسداد الأنف، حساسية متكررة، التهابات أذن متكررة، ضعف سمع أو طنين، بحة صوت مستمرة، دوخة، أو شخير وانقطاع نفس أثناء النوم.",
      },
    },
    {
      "@type": "Question",
      name: "هل تعالجون الشخير وانقطاع النفس أثناء النوم؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "نعم، نقوم بتشخيص ومتابعة وعلاج حالات الشخير وانقطاع التنفس أثناء النوم لتحسين جودة نومك وصحتك العامة.",
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(physicianLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
