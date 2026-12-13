import type { Locale } from "../i18n";

interface LessonMetadata {
  title: string;
  summary: string;
}

interface CourseMetadata {
  title: string;
  description: string;
  lessons: Record<string, LessonMetadata>;
}

const translations: Partial<Record<Locale, Record<string, CourseMetadata>>> = {
  id: {
    "rag-fundamentals": {
      title: "Dasar-dasar RAG",
      description: "Dari dokumen pertama hingga jawaban yang berlandaskan sumber. Pelajari chunk, embedding, pencarian dense dan sparse, retrieval hybrid, dan reader.",
      lessons: {
        "what-is-rag": { title: "Apa itu RAG dan kapan menggunakannya", summary: "Hubungkan model bahasa dengan bukti, lalu bedakan kegagalan retrieval dari kegagalan generasi." },
        "ingestion-and-chunking": { title: "Dokumen, chunk, dan identitas sumber", summary: "Siapkan bukti yang dapat dicari tanpa kehilangan makna, pengecualian, atau asal sumber." },
        "embeddings-and-dense-search": { title: "Embedding dan dense retrieval", summary: "Pahami kemiripan vektor, kecocokan semantik, dan batas Top-K." },
        "sparse-search-bm25": { title: "Sparse retrieval dan BM25", summary: "Gunakan pencocokan leksikal untuk nama dan istilah, serta pahami pentingnya prapemrosesan." },
        "hybrid-search-and-reranking": { title: "Pencarian hybrid dan reranking", summary: "Gabungkan kandidat yang saling melengkapi, lalu lakukan pemrosesan lebih lanjut pada daftar pendek." },
        "grounded-generation": { title: "Prompt, konteks, dan jawaban berlandaskan sumber", summary: "Bangun reader yang memperhatikan bukti dan kenali jawaban yang tidak didukung, tidak lengkap, atau bertentangan." },
        "first-rag-experiment": { title: "Eksperimen RAGReader pertama Anda", summary: "Bawa dokumen contoh dari unggahan hingga perbandingan baseline dan periksa setiap tahap." },
      },
    },
    "query-methods": {
      title: "Ajukan pertanyaan pencarian yang lebih baik",
      description: "Jelajahi lima cara untuk menjembatani pertanyaan pengguna dengan bahasa dalam dokumen sumber.",
      lessons: {
        "rewrite-retrieve-read": { title: "Tulis Ulang, Ambil, Baca", summary: "Ubah ungkapan percakapan atau ambigu menjadi pertanyaan pencarian tanpa mengubah maksudnya." },
        "step-back-prompting": { title: "Step Back Prompting", summary: "Ambil prinsip yang lebih umum di balik pertanyaan khusus, lalu hubungkan kembali ke bukti." },
        hyde: { title: "HyDE: embedding dokumen hipotetis", summary: "Gunakan teks hasil generasi sebagai petunjuk pencarian, tetapi jangan jadikan bukti jawaban." },
        "rag-fusion": { title: "RAG Fusion: beberapa sudut pandang untuk satu pertanyaan", summary: "Cari dengan beberapa pertanyaan alternatif dan gabungkan peringkat tanpa menghitung sumber duplikat berulang kali." },
        memorag: { title: "MemoRAG: memori dokumen dan petunjuk retrieval", summary: "Gunakan ringkasan tingkat dokumen untuk mengarahkan pencarian tanpa memperlakukannya sebagai sumber." },
      },
    },
    "retrieval-methods": {
      title: "Temukan bukti yang lebih baik",
      description: "Gabungkan peringkat yang saling melengkapi, cari pada pohon ringkasan, dan perluas ke bagian yang lebih panjang tanpa kehilangan identitas sumber.",
      lessons: {
        "rrf-hybrid": { title: "Hybrid RRF: gabungkan peringkat, bukan skor mentah", summary: "Hitung reciprocal rank fusion dan pahami dampak modul ini pada setiap metode dasar." },
        raptor: { title: "RAPTOR: retrieval melalui pohon ringkasan", summary: "Bangun beberapa tingkat abstraksi, lalu petakan ringkasan yang ditemukan kembali ke bukti sumber." },
        longrag: { title: "LongRAG: ambil unit bukti yang lebih besar", summary: "Pertahankan fakta yang berdekatan dan pahami dampak konteks reader yang lebih panjang." },
      },
    },
    "adaptive-pipelines": {
      title: "Rutekan, koreksi, dan sempurnakan",
      description: "Tentukan kapan harus melakukan retrieval, periksa mutu bukti, perluas konteks, dan cari kembali saat jawaban berkembang.",
      lessons: {
        "adaptive-rag": { title: "Adaptive RAG: pilih jumlah retrieval", summary: "Rutekan pertanyaan sederhana dan kompleks secara berbeda, sambil memeriksa pekerjaan yang dilewati." },
        crag: { title: "CRAG: retrieval korektif", summary: "Nilai relevansi sumber, tolak bukti yang lemah, lalu cari kembali di dalam dokumen." },
        "self-route": { title: "Self Route: retrieval atau konteks lebih panjang", summary: "Periksa kecukupan bukti yang ada sebelum memperluas konteks reader." },
        flare: { title: "FLARE: lakukan retrieval saat jawaban disusun", summary: "Gunakan klaim yang akan datang untuk menemukan celah bukti sebelum reader menjawab." },
      },
    },
    evaluation: {
      title: "Landaskan jawaban dan ukur kualitas",
      description: "Tambahkan contoh yang berguna, tulis referensi independen, dan tafsirkan metrik retrieval serta jawaban Ragas.",
      lessons: {
        "contextual-learning": { title: "Contextual Learning: contoh tanpa membocorkan jawaban", summary: "Ajarkan pola jawaban kepada reader sambil menjaga bukti dan evaluasi tetap independen." },
        "ground-truth": { title: "Ground truth, pengumpulan kandidat, dan label", summary: "Buat referensi independen dan pahami hal yang sebenarnya diukur oleh kesepakatan kandidat." },
        "retrieval-metrics": { title: "Precision, recall, dan F1 untuk retrieval", summary: "Hitung tumpang tindih himpunan sumber dan tafsirkan pertukaran antara cakupan dan noise." },
        "answer-evaluation": { title: "Faithfulness, relevansi, dan kebenaran faktual", summary: "Baca metrik jawaban Ragas secara terpisah, termasuk masukan yang hilang dan kegagalan evaluator." },
      },
    },
    "rag-in-practice": {
      title: "RAG dalam praktik",
      description: "Gabungkan semua kelompok modul, jalankan eksperimen yang adil, pertimbangkan batasan produksi, dan pertahankan konfigurasi dalam proyek akhir.",
      lessons: {
        "module-composition": { title: "Gabungkan modul dan baca trace eksekusi", summary: "Pahami urutan eksekusi, anggaran bersama, routing, dan fallback sebelum menumpuk modul." },
        "experiment-design": { title: "Jalankan eksperimen RAG yang adil", summary: "Susun kumpulan pertanyaan, isolasi perubahan, dan laporkan hasil tanpa menyembunyikan kegagalan." },
        "latency-cost-and-reliability": { title: "Latensi, biaya, dan eksekusi andal", summary: "Perhitungkan setiap pemanggilan model dan bedakan progres langsung dari hasil tersimpan." },
        "responsible-rag": { title: "Kepercayaan sumber, akses, dan kegagalan aman", summary: "Perlakukan teks hasil retrieval sebagai data tidak tepercaya dan rencanakan sumber usang, jawaban yang hilang, serta batas akses." },
        capstone: { title: "Proyek akhir: pertahankan konfigurasi RAG", summary: "Buat perbandingan berbasis bukti menggunakan handbook, semua kelompok modul, dan evaluasi data tertahan." },
      },
    },
  },
  "zh-CN": {
    "rag-fundamentals": {
      title: "RAG 基础",
      description: "从第一份文档到有依据的回答。学习文本块、嵌入、密集与稀疏搜索、混合检索和阅读器。",
      lessons: {
        "what-is-rag": { title: "什么是 RAG，何时使用", summary: "将语言模型连接到证据，并区分检索失败与生成失败。" },
        "ingestion-and-chunking": { title: "文档、文本块与来源标识", summary: "准备可搜索的证据，同时保留含义、例外情况和来源信息。" },
        "embeddings-and-dense-search": { title: "嵌入与密集检索", summary: "了解向量相似度、语义匹配和 Top-K 的局限。" },
        "sparse-search-bm25": { title: "稀疏检索与 BM25", summary: "通过词汇匹配查找名称和术语，并了解预处理的重要性。" },
        "hybrid-search-and-reranking": { title: "混合搜索与重排序", summary: "合并互补的候选结果，再对较短的候选列表进行更深入处理。" },
        "grounded-generation": { title: "提示词、上下文与有依据的回答", summary: "构建能够依据证据作答的阅读器，并识别缺乏依据、不完整或矛盾的回答。" },
        "first-rag-experiment": { title: "首次 RAGReader 实验", summary: "将示例文档从上传带到基线比较，并检查每个步骤。" },
      },
    },
    "query-methods": {
      title: "提出更好的搜索问题",
      description: "探索五种方法，弥合用户问题与来源文档语言之间的差距。",
      lessons: {
        "rewrite-retrieve-read": { title: "改写、检索、阅读", summary: "将口语或含糊的表达改写成可搜索的问题，同时保留原意。" },
        "step-back-prompting": { title: "Step Back 提示", summary: "检索具体问题背后的更广泛原则，再将其与证据联系起来。" },
        hyde: { title: "HyDE：假设文档嵌入", summary: "将生成的段落用作搜索线索，但不把它当作回答证据。" },
        "rag-fusion": { title: "RAG Fusion：从多个角度理解同一问题", summary: "搜索多个替代问题并合并排名，避免重复计算相同来源。" },
        memorag: { title: "MemoRAG：文档记忆与检索线索", summary: "用文档级摘要引导搜索，但不把摘要当作来源。" },
      },
    },
    "retrieval-methods": {
      title: "检索更好的证据",
      description: "融合互补排名、搜索摘要树，并扩展到更长的段落，同时保留来源标识。",
      lessons: {
        "rrf-hybrid": { title: "RRF 混合检索：融合排名，而非原始分数", summary: "计算 reciprocal rank fusion，并了解该模块如何改变各基础方法。" },
        raptor: { title: "RAPTOR：通过摘要树进行检索", summary: "构建多个抽象层级，再将检索到的摘要映射回来源证据。" },
        longrag: { title: "LongRAG：检索更大的证据单元", summary: "将相邻事实放在一起，并了解更长阅读器上下文的代价。" },
      },
    },
    "adaptive-pipelines": {
      title: "路由、纠正与优化",
      description: "决定何时检索、检查证据质量、扩展上下文，并在答案形成过程中再次搜索。",
      lessons: {
        "adaptive-rag": { title: "Adaptive RAG：选择检索量", summary: "以不同方式路由简单和复杂问题，同时检查被跳过的步骤。" },
        crag: { title: "CRAG：纠正性检索", summary: "评估来源相关性、拒绝薄弱证据，并在文档中重新搜索。" },
        "self-route": { title: "Self Route：检索或扩展上下文", summary: "在扩大阅读器视野之前，先检查现有证据是否充足。" },
        flare: { title: "FLARE：在撰写回答时检索", summary: "利用即将生成的主张发现证据缺口，再由阅读器给出最终回答。" },
      },
    },
    evaluation: {
      title: "为回答提供依据并衡量质量",
      description: "添加有用示例、编写独立参考，并解读检索指标和 Ragas 回答指标。",
      lessons: {
        "contextual-learning": { title: "Contextual Learning：示例与答案隔离", summary: "通过示例教会阅读器回答模式，同时让证据和评估保持独立。" },
        "ground-truth": { title: "真实依据、候选池与标签", summary: "创建独立参考，并了解候选共识实际衡量的内容。" },
        "retrieval-metrics": { title: "检索的精度、召回率与 F1", summary: "计算来源集合的重叠，并理解覆盖率与噪声之间的取舍。" },
        "answer-evaluation": { title: "忠实度、相关性与事实正确性", summary: "分别阅读 Ragas 回答指标，并了解输入缺失和评估器失败的情况。" },
      },
    },
    "rag-in-practice": {
      title: "RAG 实践",
      description: "组合所有模块系列，运行公平实验，考虑生产环境限制，并在结课项目中论证配置。",
      lessons: {
        "module-composition": { title: "组合模块并阅读执行轨迹", summary: "叠加模块前，先了解执行顺序、共享预算、路由和回退机制。" },
        "experiment-design": { title: "开展公平的 RAG 实验", summary: "构建问题集、隔离变量，并如实报告结果和失败情况。" },
        "latency-cost-and-reliability": { title: "延迟、成本与可靠执行", summary: "统计每次模型调用，并区分实时进度与已保存结果。" },
        "responsible-rag": { title: "来源可信度、访问控制与安全失败", summary: "将检索文本视为不可信数据，并为过时来源、无答案和访问边界做好准备。" },
        capstone: { title: "结课项目：论证 RAG 配置", summary: "使用手册、所有模块系列和留出的评估集，完成基于证据的比较。" },
      },
    },
  },
  es: {
    "rag-fundamentals": {
      title: "Fundamentos de RAG",
      description: "Del primer documento a una respuesta fundamentada. Aprende fragmentos, embeddings, búsqueda densa y dispersa, recuperación híbrida y lectura.",
      lessons: {
        "what-is-rag": { title: "Qué es RAG y cuándo usarlo", summary: "Conecta un modelo de lenguaje con evidencia y distingue los fallos de recuperación de los de generación." },
        "ingestion-and-chunking": { title: "Documentos, fragmentos e identidad de la fuente", summary: "Prepara evidencia que se pueda buscar sin perder significado, excepciones ni procedencia." },
        "embeddings-and-dense-search": { title: "Embeddings y recuperación densa", summary: "Comprende la similitud vectorial, las coincidencias semánticas y los límites de Top-K." },
        "sparse-search-bm25": { title: "Recuperación dispersa y BM25", summary: "Usa coincidencias léxicas para nombres y términos, y comprende la importancia del preprocesamiento." },
        "hybrid-search-and-reranking": { title: "Búsqueda híbrida y reranking", summary: "Combina candidatos complementarios y dedica más trabajo a una lista reducida." },
        "grounded-generation": { title: "Prompts, contexto y respuestas fundamentadas", summary: "Crea un lector atento a la evidencia y detecta respuestas sin respaldo, incompletas o contradictorias." },
        "first-rag-experiment": { title: "Tu primer experimento con RAGReader", summary: "Lleva un documento de ejemplo desde la carga hasta una comparación de referencia e inspecciona cada etapa." },
      },
    },
    "query-methods": {
      title: "Haz mejores preguntas de búsqueda",
      description: "Explora cinco formas de conectar la pregunta del usuario con el lenguaje del documento fuente.",
      lessons: {
        "rewrite-retrieve-read": { title: "Reescribir, recuperar y leer", summary: "Convierte expresiones conversacionales o ambiguas en preguntas buscables sin perder la intención." },
        "step-back-prompting": { title: "Prompting Step Back", summary: "Recupera el principio general detrás de una pregunta concreta y vuelve a conectarlo con la evidencia." },
        hyde: { title: "HyDE: embeddings de documentos hipotéticos", summary: "Usa un pasaje generado como pista de búsqueda, pero no como evidencia para la respuesta." },
        "rag-fusion": { title: "RAG Fusion: varias perspectivas de una pregunta", summary: "Busca preguntas alternativas y combina sus rankings sin contar dos veces las mismas fuentes." },
        memorag: { title: "MemoRAG: memoria documental y pistas de recuperación", summary: "Usa un resumen del documento para orientar la búsqueda sin tratarlo como una fuente." },
      },
    },
    "retrieval-methods": {
      title: "Recupera mejor evidencia",
      description: "Fusiona rankings complementarios, busca en un árbol de resúmenes y amplía los pasajes sin perder la identidad de la fuente.",
      lessons: {
        "rrf-hybrid": { title: "RRF híbrido: fusionar rankings, no puntuaciones", summary: "Calcula reciprocal rank fusion y comprende cómo este módulo modifica cada método base." },
        raptor: { title: "RAPTOR: recuperar mediante un árbol de resúmenes", summary: "Crea varios niveles de abstracción y vuelve a relacionar los resúmenes recuperados con la evidencia fuente." },
        longrag: { title: "LongRAG: recuperar unidades de evidencia mayores", summary: "Mantén juntos los hechos cercanos y comprende el coste de un contexto de lectura más largo." },
      },
    },
    "adaptive-pipelines": {
      title: "Enruta, corrige y mejora",
      description: "Decide cuándo recuperar, comprueba la calidad de la evidencia, amplía el contexto y vuelve a buscar mientras se desarrolla la respuesta.",
      lessons: {
        "adaptive-rag": { title: "Adaptive RAG: elegir cuánto recuperar", summary: "Enruta de forma distinta las preguntas simples y complejas, e inspecciona el trabajo omitido." },
        crag: { title: "CRAG: recuperación correctiva", summary: "Evalúa la relevancia de las fuentes, descarta evidencia débil y vuelve a buscar en el documento." },
        "self-route": { title: "Self Route: recuperación o contexto más amplio", summary: "Comprueba si la evidencia actual basta antes de ampliar la perspectiva del lector." },
        flare: { title: "FLARE: recuperar mientras se desarrolla la respuesta", summary: "Usa las afirmaciones previstas para detectar lagunas de evidencia antes de que responda el lector." },
      },
    },
    evaluation: {
      title: "Fundamenta las respuestas y mide su calidad",
      description: "Añade ejemplos útiles, redacta referencias independientes e interpreta las métricas de recuperación y de respuesta de Ragas.",
      lessons: {
        "contextual-learning": { title: "Contextual Learning: ejemplos sin filtrar respuestas", summary: "Enseña al lector un patrón de respuesta con ejemplos y mantén independientes la evidencia y la evaluación." },
        "ground-truth": { title: "Verdad de referencia, agrupación de candidatos y etiquetas", summary: "Crea referencias independientes y entiende qué mide realmente el acuerdo entre candidatos." },
        "retrieval-metrics": { title: "Precisión, recall y F1 de recuperación", summary: "Calcula la coincidencia entre conjuntos de fuentes e interpreta el equilibrio entre cobertura y ruido." },
        "answer-evaluation": { title: "Fidelidad, relevancia y corrección factual", summary: "Interpreta por separado las métricas de respuesta de Ragas, incluidas las entradas ausentes y los fallos del evaluador." },
      },
    },
    "rag-in-practice": {
      title: "RAG en la práctica",
      description: "Combina todas las familias de módulos, realiza experimentos justos, considera las restricciones de producción y defiende una configuración final.",
      lessons: {
        "module-composition": { title: "Combinar módulos e interpretar trazas de ejecución", summary: "Comprende el orden de ejecución, los presupuestos compartidos, el enrutamiento y las alternativas antes de apilar módulos." },
        "experiment-design": { title: "Realizar un experimento RAG justo", summary: "Crea un conjunto de preguntas, aísla los cambios e informa de los resultados sin ocultar fallos." },
        "latency-cost-and-reliability": { title: "Latencia, coste y ejecución fiable", summary: "Ten en cuenta cada llamada al modelo y distingue el progreso en directo de los resultados guardados." },
        "responsible-rag": { title: "Confianza en las fuentes, acceso y fallos seguros", summary: "Trata el texto recuperado como datos no confiables y prevé fuentes obsoletas, respuestas ausentes y límites de acceso." },
        capstone: { title: "Proyecto final: defender una configuración RAG", summary: "Elabora una comparación basada en evidencia con el manual, todas las familias de módulos y una evaluación reservada." },
      },
    },
  },
  ja: {
    "rag-fundamentals": {
      title: "RAG の基礎",
      description: "最初の文書から根拠のある回答まで。チャンク、埋め込み、Dense・Sparse 検索、ハイブリッド検索、リーダーを学びます。",
      lessons: {
        "what-is-rag": { title: "RAG とは何か、いつ使うか", summary: "言語モデルに根拠を与え、検索の失敗と生成の失敗を区別します。" },
        "ingestion-and-chunking": { title: "文書、チャンク、ソースの識別", summary: "意味、例外、出典を保ちながら検索可能な根拠を準備します。" },
        "embeddings-and-dense-search": { title: "埋め込みと Dense 検索", summary: "ベクトル類似度、意味的な一致、Top-K の限界を理解します。" },
        "sparse-search-bm25": { title: "Sparse 検索と BM25", summary: "名前や用語を語彙一致で検索し、前処理が重要な理由を学びます。" },
        "hybrid-search-and-reranking": { title: "ハイブリッド検索と再ランキング", summary: "相補的な候補を統合し、絞り込んだ候補に追加処理を行います。" },
        "grounded-generation": { title: "プロンプト、コンテキスト、根拠のある回答", summary: "根拠を重視するリーダーを作り、裏付けのない回答、不完全な回答、矛盾を見分けます。" },
        "first-rag-experiment": { title: "初めての RAGReader 実験", summary: "サンプル文書をアップロードして基準比較を行い、各段階を確認します。" },
      },
    },
    "query-methods": {
      title: "検索質問を改善する",
      description: "ユーザーの質問とソース文書の表現の違いを埋める 5 つの方法を学びます。",
      lessons: {
        "rewrite-retrieve-read": { title: "書き換え、検索、読解", summary: "会話的または曖昧な表現を、意図を保った検索可能な質問に変換します。" },
        "step-back-prompting": { title: "Step Back プロンプト", summary: "具体的な質問の背後にある一般原則を検索し、根拠と結び付けます。" },
        hyde: { title: "HyDE：仮想文書の埋め込み", summary: "生成した文章を検索の手掛かりとして使い、回答の根拠には含めません。" },
        "rag-fusion": { title: "RAG Fusion：1 つの質問を複数の視点で検索", summary: "代替質問を検索して順位を統合し、同じソースを重複して数えないようにします。" },
        memorag: { title: "MemoRAG：文書メモリと検索の手掛かり", summary: "文書全体の要約を検索の案内に使い、ソースそのものとは区別します。" },
      },
    },
    "retrieval-methods": {
      title: "より良い根拠を検索する",
      description: "相補的な順位を統合し、要約ツリーを検索して、ソースの識別情報を保ったまま長い文章へ拡張します。",
      lessons: {
        "rrf-hybrid": { title: "RRF ハイブリッド：生スコアではなく順位を統合", summary: "reciprocal rank fusion を計算し、このモジュールが各基本方式に与える影響を理解します。" },
        raptor: { title: "RAPTOR：要約ツリーをたどる検索", summary: "複数の抽象度を作り、見つかった要約を元の根拠に対応付けます。" },
        longrag: { title: "LongRAG：より大きな根拠単位を検索", summary: "近接した事実をまとめ、読解コンテキストを長くする際の負荷を理解します。" },
      },
    },
    "adaptive-pipelines": {
      title: "ルーティング、修正、改善",
      description: "検索の要否を判断し、根拠の品質を確認し、回答の進行に合わせてコンテキストを拡張して再検索します。",
      lessons: {
        "adaptive-rag": { title: "Adaptive RAG：検索量を選択する", summary: "簡単な質問と複雑な質問を異なる方法でルーティングし、省略された処理を確認します。" },
        crag: { title: "CRAG：検索結果の修正", summary: "ソースの関連性を評価し、弱い根拠を除外して文書を再検索します。" },
        "self-route": { title: "Self Route：検索するかコンテキストを広げるか", summary: "リーダーの範囲を広げる前に、現在の根拠で十分か確認します。" },
        flare: { title: "FLARE：回答の作成中に検索する", summary: "これから生成する主張を使って根拠の不足を見つけ、最終回答の前に検索します。" },
      },
    },
    evaluation: {
      title: "回答の根拠を確認し、品質を測る",
      description: "有用な例を加え、独立した参照回答を作成し、検索指標と Ragas の回答指標を解釈します。",
      lessons: {
        "contextual-learning": { title: "Contextual Learning：回答漏えいのない例示", summary: "例で回答形式を教えながら、根拠と評価を独立させます。" },
        "ground-truth": { title: "正解データ、候補プーリング、ラベル", summary: "独立した参照を作成し、候補間の合意が実際に測るものを理解します。" },
        "retrieval-metrics": { title: "検索の適合率、再現率、F1", summary: "ソース集合の重なりを計算し、網羅性とノイズのトレードオフを解釈します。" },
        "answer-evaluation": { title: "忠実性、関連性、事実の正確性", summary: "入力不足や評価器の失敗も含め、Ragas の回答指標を個別に読み解きます。" },
      },
    },
    "rag-in-practice": {
      title: "実践的な RAG",
      description: "すべてのモジュール群を組み合わせ、公平な実験を行い、本番環境の制約を考慮して最終課題で構成を説明します。",
      lessons: {
        "module-composition": { title: "モジュールを組み合わせ、実行トレースを読む", summary: "モジュールを重ねる前に、実行順序、共有予算、ルーティング、フォールバックを理解します。" },
        "experiment-design": { title: "公平な RAG 実験を行う", summary: "質問セットを作り、変更を分離して、失敗を隠さず結果を報告します。" },
        "latency-cost-and-reliability": { title: "レイテンシ、コスト、信頼性の高い実行", summary: "各モデル呼び出しを考慮し、進行中の状態と保存済み結果を区別します。" },
        "responsible-rag": { title: "ソースの信頼性、アクセス、安全な失敗", summary: "検索テキストを信頼できないデータとして扱い、古いソース、回答不足、アクセス境界に備えます。" },
        capstone: { title: "最終課題：RAG 構成を説明する", summary: "ハンドブック、すべてのモジュール群、保留した評価データを使い、根拠に基づく比較を作成します。" },
      },
    },
  },
  hi: {
    "rag-fundamentals": {
      title: "RAG की बुनियादी बातें",
      description: "पहले दस्तावेज़ से प्रमाण-आधारित उत्तर तक। Chunks, embeddings, dense और sparse search, hybrid retrieval और reader सीखें।",
      lessons: {
        "what-is-rag": { title: "RAG क्या है और इसका उपयोग कब करें", summary: "भाषा मॉडल को प्रमाण से जोड़ें और retrieval की विफलता को generation की विफलता से अलग पहचानें।" },
        "ingestion-and-chunking": { title: "दस्तावेज़, chunks और source की पहचान", summary: "अर्थ, अपवाद या स्रोत की जानकारी खोए बिना खोजने योग्य प्रमाण तैयार करें।" },
        "embeddings-and-dense-search": { title: "Embeddings और dense retrieval", summary: "Vector similarity, semantic matches और Top-K की सीमाएँ समझें।" },
        "sparse-search-bm25": { title: "Sparse retrieval और BM25", summary: "नाम और शब्दावली खोजने के लिए lexical matching का उपयोग करें और preprocessing का महत्व समझें।" },
        "hybrid-search-and-reranking": { title: "Hybrid search और reranking", summary: "पूरक candidates को मिलाएँ और फिर छोटी shortlist पर अधिक काम करें।" },
        "grounded-generation": { title: "Prompts, context और प्रमाण-आधारित उत्तर", summary: "प्रमाण-सचेत reader बनाएँ और बिना समर्थन, अधूरे या विरोधाभासी उत्तर पहचानें।" },
        "first-rag-experiment": { title: "आपका पहला RAGReader प्रयोग", summary: "उदाहरण दस्तावेज़ को upload से baseline तुलना तक ले जाएँ और हर चरण देखें।" },
      },
    },
    "query-methods": {
      title: "बेहतर search प्रश्न पूछें",
      description: "उपयोगकर्ता के प्रश्न और source document की भाषा के बीच अंतर पाटने के पाँच तरीके जानें।",
      lessons: {
        "rewrite-retrieve-read": { title: "Rewrite, Retrieve, Read", summary: "बातचीत वाली या अस्पष्ट भाषा को आशय बनाए रखते हुए खोजने योग्य प्रश्न में बदलें।" },
        "step-back-prompting": { title: "Step Back prompting", summary: "विशिष्ट प्रश्न के पीछे का व्यापक सिद्धांत खोजें और फिर उसे प्रमाण से जोड़ें।" },
        hyde: { title: "HyDE: काल्पनिक दस्तावेज़ embeddings", summary: "बनाए गए अनुच्छेद को search probe की तरह उपयोग करें, लेकिन उसे उत्तर का प्रमाण न मानें।" },
        "rag-fusion": { title: "RAG Fusion: एक प्रश्न के कई दृष्टिकोण", summary: "वैकल्पिक प्रश्न खोजें और एक ही source को दोबारा गिने बिना उनकी rankings मिलाएँ।" },
        memorag: { title: "MemoRAG: दस्तावेज़ memory और retrieval संकेत", summary: "दस्तावेज़-स्तरीय summary से search को दिशा दें, लेकिन उसे source न मानें।" },
      },
    },
    "retrieval-methods": {
      title: "बेहतर प्रमाण retrieve करें",
      description: "पूरक rankings मिलाएँ, summary tree खोजें और source identity बनाए रखते हुए लंबे अंशों तक जाएँ।",
      lessons: {
        "rrf-hybrid": { title: "RRF Hybrid: raw scores नहीं, ranks मिलाएँ", summary: "Reciprocal rank fusion की गणना करें और समझें कि यह module हर base method को कैसे बदलता है।" },
        raptor: { title: "RAPTOR: summary tree से retrieval", summary: "अमूर्तता के कई स्तर बनाएँ और मिले हुए summaries को source evidence से जोड़ें।" },
        longrag: { title: "LongRAG: बड़े evidence units retrieve करें", summary: "पास-पास के तथ्यों को साथ रखें और लंबे reader context की लागत समझें।" },
      },
    },
    "adaptive-pipelines": {
      title: "Route करें, सुधारें और बेहतर बनाएँ",
      description: "तय करें कि retrieval कब करना है, प्रमाण की गुणवत्ता जाँचें, context बढ़ाएँ और उत्तर बनते समय फिर खोजें।",
      lessons: {
        "adaptive-rag": { title: "Adaptive RAG: retrieval की मात्रा चुनें", summary: "सरल और जटिल प्रश्नों को अलग तरह route करें और छोड़े गए चरणों की जाँच करें।" },
        crag: { title: "CRAG: corrective retrieval", summary: "Source relevance जाँचें, कमजोर प्रमाण हटाएँ और दस्तावेज़ में दोबारा खोजें।" },
        "self-route": { title: "Self Route: retrieval या विस्तृत context", summary: "Reader का दायरा बढ़ाने से पहले जाँचें कि मौजूदा प्रमाण पर्याप्त है या नहीं।" },
        flare: { title: "FLARE: उत्तर बनाते समय retrieval", summary: "Reader के अंतिम उत्तर से पहले आने वाले दावों से प्रमाण की कमी पहचानें।" },
      },
    },
    evaluation: {
      title: "उत्तर को प्रमाण से जोड़ें और गुणवत्ता मापें",
      description: "उपयोगी उदाहरण जोड़ें, स्वतंत्र references लिखें और retrieval तथा Ragas answer metrics समझें।",
      lessons: {
        "contextual-learning": { title: "Contextual Learning: उत्तर बताए बिना उदाहरण", summary: "प्रमाण और मूल्यांकन को स्वतंत्र रखते हुए reader को उदाहरणों से उत्तर का ढाँचा सिखाएँ।" },
        "ground-truth": { title: "Ground truth, candidate pooling और labels", summary: "स्वतंत्र references बनाएँ और समझें कि candidate agreement वास्तव में क्या मापता है।" },
        "retrieval-metrics": { title: "Retrieval के precision, recall और F1", summary: "Source sets का overlap निकालें और coverage तथा noise के बीच संतुलन समझें।" },
        "answer-evaluation": { title: "Faithfulness, relevance और factual correctness", summary: "Missing inputs और evaluator failures सहित Ragas answer metrics को अलग-अलग समझें।" },
      },
    },
    "rag-in-practice": {
      title: "व्यवहार में RAG",
      description: "सभी module families जोड़ें, निष्पक्ष प्रयोग चलाएँ, production सीमाएँ समझें और capstone में configuration का बचाव करें।",
      lessons: {
        "module-composition": { title: "Modules जोड़ें और execution traces पढ़ें", summary: "Modules जोड़ने से पहले execution order, shared budgets, routing और fallbacks समझें।" },
        "experiment-design": { title: "निष्पक्ष RAG प्रयोग चलाएँ", summary: "प्रश्नों का set बनाएँ, बदलाव अलग रखें और विफलताओं को छिपाए बिना परिणाम बताएँ।" },
        "latency-cost-and-reliability": { title: "Latency, लागत और विश्वसनीय execution", summary: "हर model call को ध्यान में रखें और live progress को सहेजे गए परिणामों से अलग समझें।" },
        "responsible-rag": { title: "Source पर भरोसा, पहुँच और सुरक्षित विफलता", summary: "Retrieved text को अविश्वसनीय data मानें और पुराने sources, गायब उत्तर तथा access सीमाओं के लिए तैयारी करें।" },
        capstone: { title: "Capstone: RAG configuration का बचाव करें", summary: "Handbook, सभी module families और held-out evaluation के आधार पर प्रमाण-आधारित तुलना तैयार करें।" },
      },
    },
  },
};

export function getCourseMetadata(locale: Locale, courseId: string) {
  return translations[locale]?.[courseId];
}
