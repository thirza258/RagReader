import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const locales = ["id", "zh-CN", "es", "ja", "hi"];
const pages = [
  "index.html",
  "docs/index.html",
  "courses/index.html",
  "privacy/index.html",
  "terms/index.html",
  "courses/rag-fundamentals/what-is-rag/index.html",
  "courses/rag-fundamentals/ingestion-and-chunking/index.html",
  "courses/rag-fundamentals/embeddings-and-dense-search/index.html",
  "courses/rag-fundamentals/sparse-search-bm25/index.html",
  "courses/rag-fundamentals/hybrid-search-and-reranking/index.html",
  "courses/rag-fundamentals/grounded-generation/index.html",
  "courses/rag-fundamentals/first-rag-experiment/index.html",
  "courses/query-methods/rewrite-retrieve-read/index.html",
  "courses/query-methods/step-back-prompting/index.html",
  "courses/query-methods/hyde/index.html",
  "courses/query-methods/rag-fusion/index.html",
  "courses/query-methods/memorag/index.html",
];

test("localized public pages are prerendered with crawlable metadata and content", () => {
  for (const locale of locales) {
    for (const page of pages) {
      const html = readFileSync(new URL(`../dist/${locale}/${page}`, import.meta.url), "utf8");
      const head = html.split("</head>")[0];
      assert.match(html, new RegExp(`<html lang="${locale}"`), `${locale}/${page} has its language`);
      assert.match(head, /<title>[^<]+<\/title>/, `${locale}/${page} has a title`);
      assert.match(head, /name="description" content="[^"]+"/, `${locale}/${page} has a description`);
      assert.match(head, /rel="canonical" href="https:\/\/rag\.nevatal\.id\//, `${locale}/${page} has a canonical`);
      assert.match(head, /hreflang="x-default"/, `${locale}/${page} has hreflang alternates`);
      assert.match(html, /<div id="root">[\s\S]+<\/div>/, `${locale}/${page} has rendered body content`);
    }
  }
});

test("localized docs use built assets and localized course URLs are in the sitemap", () => {
  const englishIndex = readFileSync(new URL("../dist/index.html", import.meta.url), "utf8");
  assert.match(englishIndex, /hreflang="x-default"/);

  const docs = readFileSync(new URL("../dist/id/docs/index.html", import.meta.url), "utf8");
  assert.doesNotMatch(docs, /\/src\/assets\//);
  assert.match(docs, /src="\/assets\/docs_landingpage-[^"]+\.png"/);

  const sitemap = readFileSync(new URL("../dist/sitemap.xml", import.meta.url), "utf8");
  assert.match(sitemap, /xmlns:xhtml="http:\/\/www\.w3\.org\/1999\/xhtml"/);
  assert.match(sitemap, /https:\/\/rag\.nevatal\.id\/hi\/courses\/rag-fundamentals\/what-is-rag\//);
  assert.match(sitemap, /https:\/\/rag\.nevatal\.id\/hi\/courses\/query-methods\/rag-fusion\//);
  assert.match(sitemap, /hreflang="zh-CN"/);

  const localizedLessonTitles = {
    id: "Apa itu RAG dan kapan menggunakannya",
    "zh-CN": "什么是 RAG，何时使用",
    es: "Qué es RAG y cuándo usarlo",
    ja: "RAG とは何か、いつ使うか",
    hi: "RAG क्या है और इसका उपयोग कब करें",
  };
  const localizedLessonOpenings = {
    id: "Model bahasa memprediksi teks",
    "zh-CN": "语言模型根据训练内容",
    es: "Un modelo de lenguaje predice texto",
    ja: "言語モデルは、学習内容",
    hi: "भाषा मॉडल अपने प्रशिक्षण",
  };
  for (const [locale, title] of Object.entries(localizedLessonTitles)) {
    const lesson = readFileSync(
      new URL(`../dist/${locale}/courses/rag-fundamentals/what-is-rag/index.html`, import.meta.url),
      "utf8",
    );
    assert.ok(lesson.includes(`<title>${title} — RAGReader Courses</title>`));
    assert.ok(lesson.includes(localizedLessonOpenings[locale]));
  }

  const localizedChunkingOpenings = {
    id: "PDF, halaman web, dan teks yang ditempel",
    "zh-CN": "PDF、网页和粘贴的文本有不同",
    es: "Un PDF, una página web y un texto pegado",
    ja: "PDF、ウェブページ、貼り付けたテキストでは",
    hi: "PDF, वेब पेज और चिपकाए गए पाठ",
  };
  for (const [locale, opening] of Object.entries(localizedChunkingOpenings)) {
    const lesson = readFileSync(
      new URL(`../dist/${locale}/courses/rag-fundamentals/ingestion-and-chunking/index.html`, import.meta.url),
      "utf8",
    );
    assert.ok(lesson.includes(opening));
  }

  const localizedEmbeddingOpenings = {
    id: "Embedding adalah daftar angka",
    "zh-CN": "嵌入是编码器生成的一组数字",
    es: "Un embedding es una lista de números",
    ja: "埋め込みとは、エンコーダーが生成する数値のリスト",
    hi: "Embedding, encoder द्वारा बनाए गए अंकों की सूची",
  };
  for (const [locale, opening] of Object.entries(localizedEmbeddingOpenings)) {
    const lesson = readFileSync(
      new URL(`../dist/${locale}/courses/rag-fundamentals/embeddings-and-dense-search/index.html`, import.meta.url),
      "utf8",
    );
    assert.ok(lesson.includes(opening));
  }

  const localizedSparseOpenings = {
    id: "Sparse retrieval menggunakan sinyal leksikal",
    "zh-CN": "稀疏检索使用词汇信号",
    es: "La recuperación dispersa usa señales léxicas",
    ja: "Sparse 検索では、Dense な意味ベクトルではなく語彙的な手掛かり",
    hi: "Sparse retrieval, dense semantic vectors के बजाय lexical संकेतों",
  };
  for (const [locale, opening] of Object.entries(localizedSparseOpenings)) {
    const lesson = readFileSync(
      new URL(`../dist/${locale}/courses/rag-fundamentals/sparse-search-bm25/index.html`, import.meta.url),
      "utf8",
    );
    assert.ok(lesson.includes(opening));
  }

  const localizedHybridOpenings = {
    id: "Hybrid retrieval dimulai dengan kumpulan kandidat",
    "zh-CN": "混合检索从互补的候选集合开始",
    es: "La recuperación híbrida comienza con conjuntos complementarios",
    ja: "Hybrid 検索では、通常 Dense と語彙検索",
    hi: "Hybrid retrieval आम तौर पर dense और lexical जैसे",
  };
  for (const [locale, opening] of Object.entries(localizedHybridOpenings)) {
    const lesson = readFileSync(
      new URL(`../dist/${locale}/courses/rag-fundamentals/hybrid-search-and-reranking/index.html`, import.meta.url),
      "utf8",
    );
    assert.ok(lesson.includes(opening));
  }

  const localizedGroundedOpenings = {
    id: "Reader menerima instruksi, pertanyaan",
    "zh-CN": "阅读器会收到指令、问题",
    es: "El lector recibe instrucciones, una pregunta",
    ja: "読者には指示、質問",
    hi: "Reader को instructions, एक प्रश्न",
  };
  const localizedExperimentOpenings = {
    id: "Gunakan handbook Northstar",
    "zh-CN": "使用课程概览页可下载的 Northstar 手册",
    es: "Usa el manual Northstar descargable",
    ja: "コース概要からダウンロードできる Northstar ハンドブック",
    hi: "Course overview से डाउनलोड किया जा सकने वाला Northstar handbook",
  };
  for (const [locale, opening] of Object.entries(localizedGroundedOpenings)) {
    const lesson = readFileSync(
      new URL(`../dist/${locale}/courses/rag-fundamentals/grounded-generation/index.html`, import.meta.url),
      "utf8",
    );
    assert.ok(lesson.includes(opening));
  }
  for (const [locale, opening] of Object.entries(localizedExperimentOpenings)) {
    const lesson = readFileSync(
      new URL(`../dist/${locale}/courses/rag-fundamentals/first-rag-experiment/index.html`, import.meta.url),
      "utf8",
    );
    assert.ok(lesson.includes(opening));
  }

  const localizedRewriteOpenings = {
    id: "Pengguna bertanya dengan bahasa percakapan",
    "zh-CN": "用户使用对话语言提问",
    es: "Los usuarios preguntan con lenguaje conversacional",
    ja: "ユーザーは会話の言葉で質問します",
    hi: "Users बातचीत की भाषा में प्रश्न पूछते हैं",
  };
  for (const [locale, opening] of Object.entries(localizedRewriteOpenings)) {
    const lesson = readFileSync(
      new URL(`../dist/${locale}/courses/query-methods/rewrite-retrieve-read/index.html`, import.meta.url),
      "utf8",
    );
    assert.ok(lesson.includes(opening));
  }

  const localizedStepBackOpenings = {
    id: "Sebagian pertanyaan membutuhkan fakta spesifik",
    "zh-CN": "有些问题既需要具体事实",
    es: "Algunas preguntas necesitan tanto un dato concreto",
    ja: "具体的な事実と、それを説明する原則",
    hi: "कुछ प्रश्नों को स्थानीय तथ्य",
  };
  const localizedHydeOpenings = {
    id: "Model bahasa menghasilkan bagian yang tampak masuk akal",
    "zh-CN": "语言模型会生成一段看似合理",
    es: "Un modelo de lenguaje genera un pasaje plausible",
    ja: "言語モデルが質問への回答らしい文章",
    hi: "Language model प्रश्न का संभावित उत्तर देने वाला passage",
  };
  for (const [locale, opening] of Object.entries(localizedStepBackOpenings)) {
    const lesson = readFileSync(
      new URL(`../dist/${locale}/courses/query-methods/step-back-prompting/index.html`, import.meta.url),
      "utf8",
    );
    assert.ok(lesson.includes(opening));
  }
  for (const [locale, opening] of Object.entries(localizedHydeOpenings)) {
    const lesson = readFileSync(
      new URL(`../dist/${locale}/courses/query-methods/hyde/index.html`, import.meta.url),
      "utf8",
    );
    assert.ok(lesson.includes(opening));
  }

  const localizedFusionOpenings = {
    id: "Pertanyaan kompleks dapat memuat beberapa kebutuhan informasi",
    "zh-CN": "复杂问题可能包含多种信息需求",
    es: "Una pregunta compleja puede expresar varias necesidades de información",
    ja: "複雑な質問には、複数の情報ニーズが含まれることがあります",
    hi: "जटिल प्रश्न में कई information needs हो सकती हैं",
  };
  const localizedMemoOpenings = {
    id: "Kueri lokal mungkin melewatkan istilah",
    "zh-CN": "局部查询可能错过文档其他位置引入的术语",
    es: "Una consulta local puede pasar por alto términos",
    ja: "局所的なクエリでは、文書の別の箇所で紹介された用語",
    hi: "Local query दस्तावेज़ के दूसरे हिस्से में आए terminology को छोड़ सकती है",
  };
  for (const [locale, opening] of Object.entries(localizedFusionOpenings)) {
    const lesson = readFileSync(
      new URL(`../dist/${locale}/courses/query-methods/rag-fusion/index.html`, import.meta.url),
      "utf8",
    );
    assert.ok(lesson.includes(opening));
  }
  for (const [locale, opening] of Object.entries(localizedMemoOpenings)) {
    const lesson = readFileSync(
      new URL(`../dist/${locale}/courses/query-methods/memorag/index.html`, import.meta.url),
      "utf8",
    );
    assert.ok(lesson.includes(opening));
  }

  const localizedHomeOpenings = {
    id: "RAGReader langsung menjawab pertanyaan Anda",
    "zh-CN": "RAGReader 会立即通过密集检索回答您的问题",
    es: "RAGReader responde enseguida a tu pregunta",
    ja: "RAGReader は Dense 検索ですぐに質問へ回答します",
    hi: "RAGReader dense retrieval से आपके प्रश्न का तुरंत उत्तर देता है",
  };
  for (const [locale, opening] of Object.entries(localizedHomeOpenings)) {
    const home = readFileSync(new URL(`../dist/${locale}/index.html`, import.meta.url), "utf8");
    assert.ok(home.includes(opening));
  }

  const localizedLandingSections = {
    id: ["Tambahkan dokumen", "Dataset referensi acuan", "Verifikasi klaim", "Kualitas retrieval"],
    "zh-CN": ["添加文档", "黄金参考数据集", "主张核验", "检索质量"],
    es: ["Añadir un documento", "Conjuntos de referencia de oro", "Verificación de afirmaciones", "Calidad de recuperación"],
    ja: ["文書を追加", "ゴールデン参照データセット", "主張の検証", "検索品質"],
    hi: ["Document जोड़ें", "Golden reference datasets", "Claim verification", "दस्तावेज़ खोज की गुणवत्ता"],
  };
  for (const [locale, phrases] of Object.entries(localizedLandingSections)) {
    const home = readFileSync(new URL(`../dist/${locale}/index.html`, import.meta.url), "utf8");
    for (const phrase of phrases) assert.ok(home.includes(phrase), `${locale} landing page is missing "${phrase}"`);
    assert.doesNotMatch(home, />Golden Reference Datasets</);
    assert.doesNotMatch(home, />Claim Verification</);
  }

  const localizedRetrievalTitles = {
    id: "Metode dan pipeline retrieval",
    "zh-CN": "检索方法与流程",
    es: "Métodos y pipelines de recuperación",
    ja: "検索方式とパイプライン",
    hi: "Retrieval के तरीके और pipelines",
  };
  for (const [locale, title] of Object.entries(localizedRetrievalTitles)) {
    const home = readFileSync(new URL(`../dist/${locale}/index.html`, import.meta.url), "utf8");
    assert.ok(home.includes(title));
  }

  const localizedObservabilityTitles = {
    id: "Observabilitas dan trace RAG",
    "zh-CN": "RAG 可观测性与执行轨迹",
    es: "Observabilidad y trazas de RAG",
    ja: "RAG の可観測性と実行トレース",
    hi: "RAG observability और traces",
  };
  for (const [locale, title] of Object.entries(localizedObservabilityTitles)) {
    const home = readFileSync(new URL(`../dist/${locale}/index.html`, import.meta.url), "utf8");
    assert.ok(home.includes(title));
  }

  const spanishTerms = readFileSync(new URL("../dist/es/terms/index.html", import.meta.url), "utf8");
  assert.ok(spanishTerms.includes("Aceptación de los términos"));
  const hindiDocs = readFileSync(new URL("../dist/hi/docs/index.html", import.meta.url), "utf8");
  assert.ok(hindiDocs.includes("बेंचमार्क और होम पेज देखें"));
  const localizedDocs = readFileSync(new URL("../dist/id/docs/index.html", import.meta.url), "utf8");
  assert.match(localizedDocs, /rel="canonical" href="https:\/\/rag\.nevatal\.id\/id\/docs\/"/);
});
