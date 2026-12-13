/* eslint-disable react-refresh/only-export-components -- Keep locale data and routing helpers beside their shared UI. */
import { createContext, useContext, type ComponentProps } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export const LOCALES = ["en", "id", "zh-CN", "es", "ja", "hi"] as const;
export type Locale = (typeof LOCALES)[number];

export const LANGUAGE_NAMES: Record<Locale, string> = {
  en: "English",
  id: "Bahasa Indonesia",
  "zh-CN": "简体中文",
  es: "Español",
  ja: "日本語",
  hi: "हिन्दी",
};

const messages = {
  en: {
    home: "Home",
    courses: "Courses",
    howItWorks: "How it works",
    metrics: "Metrics",
    example: "Example",
    walkthrough: "Walkthrough",
    github: "GitHub",
    signIn: "Sign in",
    getStarted: "Get started",
    language: "Language",
    homeTitle: "RAGReader — Compare Dense, Sparse & Hybrid RAG Pipelines",
    homeDescription:
      "Ask questions about your own PDF, URL, or pasted text, then score the answer across 9 RAG pipelines — Dense, Sparse and Hybrid retrieval x three LLMs.",
    homeHeading: "Which RAG pipeline answers your document best?",
    homeSubtitle:
      "A document QA tool that reports its own retrieval and answer quality, pipeline by pipeline.",
    homeIntro:
      "RAGReader answers your question right away with dense retrieval. Then, with one click, it runs the same question through every retrieval method and model you selected—nine pipelines by default, three retrieval methods across three LLMs—and reports six scores for each, so you can compare measured results instead of relying on intuition.",
    docsTitle: "Walkthrough Guide — RAGReader Step-by-Step",
    docsDescription:
      "Learn how to upload documents, ask questions, select ground truth, and run 9-pipeline RAG benchmarks step-by-step with screenshots.",
    docsHeading: "RAGReader, step by step",
    coursesTitle: "RAG Courses — Fundamentals to Advanced Modules | RAGReader",
    coursesDescription:
      "Learn RAG in six complete courses: 28 lessons, all 13 modules, worked examples, quizzes, hands-on exercises, and a final capstone.",
    coursesHeading: "A complete course in RAG.",
    legalTitle: "Legal & Privacy Policies — RAGReader",
    legalDescription:
      "Transparency regarding RAGReader's self-hosted architecture, local document storage, and OpenRouter AI integrations.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    homeLink: "Home",
    courseCatalogLabel: "The RAGReader classroom",
    courseDescription:
      "Understand the fundamentals, explore every module, and learn to explain why an answer works. Follow the full learning path or open the topic you need.",
    allCourses: "All courses",
    searchCourses: "Search courses and lessons",
    courseSearchLabel: "Search courses and lessons",
    noMatches: "No matching lessons",
    lessonNotFound: "This lesson could not be found.",
    browseCourses: "Browse all courses",
    lessonEnglishNotice: "Detailed lesson content is currently available in English.",
    contentEnglishNotice: "Some detailed page content is still available in English.",
    translationNotice:
      "This machine-translated policy is provided for convenience. The English version controls if there is a discrepancy.",
  },
  id: {
    home: "Beranda",
    courses: "Kursus",
    howItWorks: "Cara kerja",
    metrics: "Metrik",
    example: "Contoh",
    walkthrough: "Panduan",
    github: "GitHub",
    signIn: "Masuk",
    getStarted: "Mulai",
    language: "Bahasa",
    homeTitle: "RAGReader — Bandingkan Pipeline RAG Dense, Sparse & Hybrid",
    homeDescription:
      "Ajukan pertanyaan tentang PDF, URL, atau teks Anda, lalu nilai jawabannya di 9 pipeline RAG—retrieval Dense, Sparse, dan Hybrid dengan tiga LLM.",
    homeHeading: "Pipeline RAG mana yang paling baik menjawab dokumen Anda?",
    homeSubtitle:
      "Alat tanya jawab dokumen yang melaporkan kualitas retrieval dan jawabannya untuk setiap pipeline.",
    homeIntro:
      "RAGReader langsung menjawab pertanyaan Anda dengan dense retrieval. Lalu, dengan satu klik, pertanyaan yang sama dijalankan melalui setiap metode retrieval dan model yang Anda pilih—secara default ada sembilan pipeline, tiga metode retrieval dengan tiga LLM—dan enam skor dilaporkan untuk setiap pipeline agar Anda dapat membandingkan hasil pengukuran, bukan mengandalkan intuisi.",
    docsTitle: "Panduan RAGReader — Langkah demi Langkah",
    docsDescription:
      "Pelajari cara mengunggah dokumen, mengajukan pertanyaan, memilih ground truth, dan menjalankan benchmark RAG 9 pipeline dengan panduan bergambar.",
    docsHeading: "RAGReader, langkah demi langkah",
    coursesTitle: "Kursus RAG — Dasar hingga Modul Lanjutan | RAGReader",
    coursesDescription:
      "Pelajari RAG melalui enam kursus lengkap: 28 pelajaran, 13 modul, contoh, kuis, latihan, dan proyek akhir.",
    coursesHeading: "Kursus lengkap tentang RAG.",
    legalTitle: "Kebijakan Hukum & Privasi — RAGReader",
    legalDescription:
      "Transparansi tentang arsitektur self-hosted RAGReader, penyimpanan dokumen lokal, dan integrasi AI OpenRouter.",
    privacy: "Kebijakan Privasi",
    terms: "Ketentuan Layanan",
    homeLink: "Beranda",
    courseCatalogLabel: "Kelas RAGReader",
    courseDescription:
      "Pahami dasar-dasarnya, jelajahi setiap modul, dan pelajari alasan sebuah jawaban berhasil. Ikuti jalur belajar lengkap atau buka topik yang Anda perlukan.",
    allCourses: "Semua kursus",
    searchCourses: "Cari kursus dan pelajaran",
    courseSearchLabel: "Cari kursus dan pelajaran",
    noMatches: "Pelajaran tidak ditemukan",
    lessonNotFound: "Pelajaran ini tidak dapat ditemukan.",
    browseCourses: "Jelajahi semua kursus",
    lessonEnglishNotice: "Konten pelajaran terperinci saat ini tersedia dalam bahasa Inggris.",
    contentEnglishNotice: "Sebagian konten halaman yang terperinci masih tersedia dalam bahasa Inggris.",
    translationNotice:
      "Terjemahan mesin kebijakan ini disediakan untuk kemudahan. Jika ada perbedaan, versi bahasa Inggris yang berlaku.",
  },
  "zh-CN": {
    home: "首页",
    courses: "课程",
    howItWorks: "工作原理",
    metrics: "指标",
    example: "示例",
    walkthrough: "使用指南",
    github: "GitHub",
    signIn: "登录",
    getStarted: "开始使用",
    language: "语言",
    homeTitle: "RAGReader — 比较密集、稀疏与混合 RAG 流程",
    homeDescription:
      "针对自己的 PDF、网址或粘贴文本提问，并使用三种 LLM 对 9 种 RAG 流程进行评分，涵盖密集、稀疏和混合检索。",
    homeHeading: "哪种 RAG 流程最能回答有关您文档的问题？",
    homeSubtitle: "逐一报告检索质量和回答质量的文档问答工具。",
    homeIntro:
      "RAGReader 会立即通过密集检索回答您的问题。只需单击一次，它就会使用您选择的每种检索方法和模型重新处理同一个问题——默认共九种流程，即三种检索方法搭配三种 LLM——并为每种流程报告六项指标，让您依据测量结果而非直觉进行比较。",
    docsTitle: "RAGReader 使用指南 — 分步教程",
    docsDescription:
      "通过截图逐步了解如何上传文档、提问、选择真实依据，并运行包含 9 种流程的 RAG 基准测试。",
    docsHeading: "RAGReader 分步指南",
    coursesTitle: "RAG 课程 — 从基础到高级模块 | RAGReader",
    coursesDescription:
      "通过六门完整课程学习 RAG：28 节课、全部 13 个模块、示例、测验、实践练习和结课项目。",
    coursesHeading: "完整的 RAG 课程。",
    legalTitle: "法律与隐私政策 — RAGReader",
    legalDescription: "了解 RAGReader 的自托管架构、本地文档存储和 OpenRouter AI 集成。",
    privacy: "隐私政策",
    terms: "服务条款",
    homeLink: "首页",
    courseCatalogLabel: "RAGReader 课堂",
    courseDescription:
      "掌握基础知识，探索所有模块，并了解答案为何有效。您可以按照完整学习路径学习，也可以直接打开所需主题。",
    allCourses: "全部课程",
    searchCourses: "搜索课程和课时",
    courseSearchLabel: "搜索课程和课时",
    noMatches: "没有匹配的课时",
    lessonNotFound: "找不到此课时。",
    browseCourses: "浏览全部课程",
    lessonEnglishNotice: "详细课程内容目前提供英文版本。",
    contentEnglishNotice: "部分详细页面内容目前仍为英文。",
    translationNotice: "此政策的机器翻译仅供参考。如有差异，以英文版本为准。",
  },
  es: {
    home: "Inicio",
    courses: "Cursos",
    howItWorks: "Cómo funciona",
    metrics: "Métricas",
    example: "Ejemplo",
    walkthrough: "Guía",
    github: "GitHub",
    signIn: "Iniciar sesión",
    getStarted: "Comenzar",
    language: "Idioma",
    homeTitle: "RAGReader — Compara pipelines RAG densos, dispersos e híbridos",
    homeDescription:
      "Haz preguntas sobre tus PDF, URL o texto y evalúa las respuestas en 9 pipelines RAG, con recuperación densa, dispersa e híbrida y tres LLM.",
    homeHeading: "¿Qué pipeline RAG responde mejor sobre tus documentos?",
    homeSubtitle:
      "Una herramienta de preguntas y respuestas sobre documentos que informa de la calidad de recuperación y de respuesta de cada pipeline.",
    homeIntro:
      "RAGReader responde enseguida a tu pregunta mediante recuperación densa. Después, con un solo clic, ejecuta la misma pregunta con cada método de recuperación y modelo que hayas elegido —nueve pipelines de forma predeterminada, tres métodos de recuperación y tres LLM— e informa de seis puntuaciones por pipeline para que compares mediciones en lugar de depender de la intuición.",
    docsTitle: "Guía paso a paso de RAGReader",
    docsDescription:
      "Aprende con capturas a subir documentos, hacer preguntas, elegir la verdad de referencia y ejecutar benchmarks RAG con 9 pipelines.",
    docsHeading: "RAGReader, paso a paso",
    coursesTitle: "Cursos de RAG — De los fundamentos a los módulos avanzados | RAGReader",
    coursesDescription:
      "Aprende RAG con seis cursos completos: 28 lecciones, 13 módulos, ejemplos, cuestionarios, ejercicios prácticos y un proyecto final.",
    coursesHeading: "Un curso completo de RAG.",
    legalTitle: "Políticas legales y de privacidad — RAGReader",
    legalDescription:
      "Transparencia sobre la arquitectura autoalojada de RAGReader, el almacenamiento local de documentos y las integraciones de IA de OpenRouter.",
    privacy: "Política de privacidad",
    terms: "Términos del servicio",
    homeLink: "Inicio",
    courseCatalogLabel: "El aula de RAGReader",
    courseDescription:
      "Comprende los fundamentos, explora todos los módulos y aprende por qué funciona una respuesta. Sigue toda la ruta de aprendizaje o abre el tema que necesitas.",
    allCourses: "Todos los cursos",
    searchCourses: "Buscar cursos y lecciones",
    courseSearchLabel: "Buscar cursos y lecciones",
    noMatches: "No hay lecciones coincidentes",
    lessonNotFound: "No se encontró esta lección.",
    browseCourses: "Ver todos los cursos",
    lessonEnglishNotice: "El contenido detallado de las lecciones está disponible actualmente en inglés.",
    contentEnglishNotice: "Parte del contenido detallado de la página aún está en inglés.",
    translationNotice:
      "Esta traducción automática de la política se ofrece como referencia. Si hay discrepancias, prevalece la versión en inglés.",
  },
  ja: {
    home: "ホーム",
    courses: "コース",
    howItWorks: "仕組み",
    metrics: "評価指標",
    example: "例",
    walkthrough: "ガイド",
    github: "GitHub",
    signIn: "サインイン",
    getStarted: "始める",
    language: "言語",
    homeTitle: "RAGReader — Dense・Sparse・Hybrid RAG パイプラインを比較",
    homeDescription:
      "PDF、URL、貼り付けたテキストについて質問し、3 つの LLM と Dense・Sparse・Hybrid 検索を組み合わせた 9 種類の RAG パイプラインを評価できます。",
    homeHeading: "どの RAG パイプラインが文書に最適な回答を返すでしょうか？",
    homeSubtitle: "検索品質と回答品質をパイプラインごとに報告する文書 QA ツールです。",
    homeIntro:
      "RAGReader は Dense 検索ですぐに質問へ回答します。さらにワンクリックで、選択したすべての検索方式とモデルを使って同じ質問を再実行します。既定では検索方式 3 種類と LLM 3 種類を組み合わせた 9 パイプラインを実行し、それぞれ 6 つのスコアを報告するため、直感ではなく測定結果で比較できます。",
    docsTitle: "RAGReader ステップガイド",
    docsDescription:
      "スクリーンショットを見ながら、文書のアップロード、質問、正解データの選択、9 パイプラインの RAG ベンチマーク実行方法を学べます。",
    docsHeading: "RAGReader の使い方",
    coursesTitle: "RAG コース — 基礎から高度なモジュールまで | RAGReader",
    coursesDescription:
      "6 つのコースで RAG を学びましょう。28 レッスン、13 モジュール、例題、クイズ、演習、最終課題を用意しています。",
    coursesHeading: "RAG を網羅するコース。",
    legalTitle: "法的情報とプライバシーポリシー — RAGReader",
    legalDescription:
      "RAGReader のセルフホスト構成、ローカル文書保存、OpenRouter AI 連携について説明します。",
    privacy: "プライバシーポリシー",
    terms: "利用規約",
    homeLink: "ホーム",
    courseCatalogLabel: "RAGReader 学習コース",
    courseDescription:
      "基礎を理解し、各モジュールを確認して、回答が機能する理由を学びましょう。学習パス全体を進めることも、必要なトピックを開くこともできます。",
    allCourses: "すべてのコース",
    searchCourses: "コースとレッスンを検索",
    courseSearchLabel: "コースとレッスンを検索",
    noMatches: "一致するレッスンはありません",
    lessonNotFound: "このレッスンは見つかりませんでした。",
    browseCourses: "すべてのコースを見る",
    lessonEnglishNotice: "詳細なレッスン本文は現在英語で提供されています。",
    contentEnglishNotice: "ページの詳細な内容の一部は現在英語で提供されています。",
    translationNotice:
      "このポリシーの機械翻訳は参考情報です。内容に相違がある場合は英語版が優先されます。",
  },
  hi: {
    home: "होम",
    courses: "कोर्स",
    howItWorks: "यह कैसे काम करता है",
    metrics: "मेट्रिक्स",
    example: "उदाहरण",
    walkthrough: "मार्गदर्शिका",
    github: "GitHub",
    signIn: "साइन इन",
    getStarted: "शुरू करें",
    language: "भाषा",
    homeTitle: "RAGReader — Dense, Sparse और Hybrid RAG पाइपलाइन की तुलना",
    homeDescription:
      "अपने PDF, URL या चिपकाए गए पाठ पर प्रश्न पूछें और तीन LLM के साथ Dense, Sparse तथा Hybrid retrieval वाली 9 RAG पाइपलाइन के उत्तरों का मूल्यांकन करें।",
    homeHeading: "आपके दस्तावेज़ का सबसे अच्छा उत्तर कौन-सी RAG पाइपलाइन देती है?",
    homeSubtitle:
      "दस्तावेज़ प्रश्नोत्तर टूल जो हर पाइपलाइन की retrieval और उत्तर गुणवत्ता की रिपोर्ट देता है।",
    homeIntro:
      "RAGReader dense retrieval से आपके प्रश्न का तुरंत उत्तर देता है। फिर एक क्लिक में वही प्रश्न आपके चुने हुए हर retrieval तरीके और model के साथ चलाता है—डिफ़ॉल्ट रूप से तीन retrieval तरीकों और तीन LLM के कुल नौ pipelines—और हर pipeline के छह scores दिखाता है, ताकि आप अनुमान के बजाय मापे गए नतीजों की तुलना कर सकें।",
    docsTitle: "RAGReader चरण-दर-चरण मार्गदर्शिका",
    docsDescription:
      "स्क्रीनशॉट के साथ दस्तावेज़ अपलोड करना, प्रश्न पूछना, ground truth चुनना और 9-पाइपलाइन RAG बेंचमार्क चलाना सीखें।",
    docsHeading: "RAGReader, चरण-दर-चरण",
    coursesTitle: "RAG कोर्स — बुनियादी से उन्नत मॉड्यूल तक | RAGReader",
    coursesDescription:
      "छह पूरे कोर्स में RAG सीखें: 28 पाठ, सभी 13 मॉड्यूल, उदाहरण, क्विज़, अभ्यास और अंतिम परियोजना।",
    coursesHeading: "RAG का संपूर्ण कोर्स।",
    legalTitle: "कानूनी और गोपनीयता नीतियाँ — RAGReader",
    legalDescription:
      "RAGReader की self-hosted संरचना, स्थानीय दस्तावेज़ संग्रहण और OpenRouter AI एकीकरण की जानकारी।",
    privacy: "गोपनीयता नीति",
    terms: "सेवा की शर्तें",
    homeLink: "होम",
    courseCatalogLabel: "RAGReader कक्षा",
    courseDescription:
      "बुनियादी बातें समझें, हर मॉड्यूल देखें और जानें कि उत्तर क्यों काम करता है। पूरी सीखने की राह अपनाएँ या अपनी ज़रूरत का विषय खोलें।",
    allCourses: "सभी कोर्स",
    searchCourses: "कोर्स और पाठ खोजें",
    courseSearchLabel: "कोर्स और पाठ खोजें",
    noMatches: "कोई मिलता-जुलता पाठ नहीं मिला",
    lessonNotFound: "यह पाठ नहीं मिला।",
    browseCourses: "सभी कोर्स देखें",
    lessonEnglishNotice: "पाठ की विस्तृत सामग्री अभी अंग्रेज़ी में उपलब्ध है।",
    contentEnglishNotice: "पृष्ठ की कुछ विस्तृत सामग्री अभी अंग्रेज़ी में उपलब्ध है।",
    translationNotice:
      "यह नीति का मशीन-अनुवाद केवल सुविधा के लिए है। किसी अंतर की स्थिति में अंग्रेज़ी संस्करण मान्य होगा।",
  },
} as const;

export type MessageKey = keyof typeof messages.en;

const LocaleContext = createContext<Locale>("en");

export function isLocale(value: string | undefined): value is Locale {
  return LOCALES.some((locale) => locale === value);
}

export function localeFromPath(pathname: string): Locale {
  const firstSegment = pathname.split("/").filter(Boolean)[0];
  return isLocale(firstSegment) ? firstSegment : "en";
}

export function localizedPath(path: string, locale: Locale): string {
  const [pathname, suffix = ""] = path.split(/(?=[?#])/u, 2);
  const segments = pathname.split("/").filter(Boolean);
  if (isLocale(segments[0])) segments.shift();
  const unlocalized = `/${segments.join("/")}`;
  const prefix = locale === "en" ? "" : `/${locale}`;
  const localized = `${prefix}${unlocalized === "/" ? "" : unlocalized}` || "/";
  const route = locale === "en" || localized.endsWith("/")
    ? localized
    : `${localized}/`;
  return `${route}${suffix}`;
}

export function I18nProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useI18n() {
  const locale = useContext(LocaleContext);
  return { locale, t: (key: MessageKey) => messages[locale][key] };
}

type LocalizedLinkProps = Omit<ComponentProps<typeof Link>, "to"> & {
  to: string;
};

export function LocalizedLink({ to, ...props }: LocalizedLinkProps) {
  const { locale } = useI18n();
  return <Link to={localizedPath(to, locale)} {...props} />;
}

export function LanguageSelector() {
  const { locale, t } = useI18n();
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <label className="inline-flex items-center gap-2 text-sm text-muted-foreground">
      <span className="sr-only">{t("language")}</span>
      <select
        aria-label={t("language")}
        value={locale}
        onChange={(event) => {
          const nextLocale = event.target.value;
          if (isLocale(nextLocale)) {
            navigate(localizedPath(
              `${location.pathname}${location.search}${location.hash}`,
              nextLocale,
            ));
          }
        }}
        className="h-9 max-w-36 border border-input bg-background px-2 text-foreground"
      >
        {LOCALES.map((code) => (
          <option key={code} value={code}>
            {LANGUAGE_NAMES[code]}
          </option>
        ))}
      </select>
    </label>
  );
}
