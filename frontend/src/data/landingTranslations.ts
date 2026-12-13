import type { Locale } from "../i18n";
import { getLandingPageCopy, type LandingPageCopy } from "./landingPageTranslations.ts";

interface RetrievalMethodCopy {
  name: string;
  summary: string;
  detail: string;
}

interface LandingCopy {
  retrievalTitle: string;
  retrievalLead: string;
  retrievalMethods: RetrievalMethodCopy[];
  observabilityTitle: string;
  observabilityLead: string;
  observabilityCards: { title: string; body: string }[];
  page?: LandingPageCopy;
}

const translations: Partial<Record<Locale, LandingCopy>> = {
  id: {
    retrievalTitle: "Metode dan pipeline retrieval",
    retrievalLead:
      "Metode retrieval dapat memberikan hasil berbeda: pencarian semantik menemukan parafrasa, pencarian kata kunci menemukan nama yang persis, lalu reranker menentukan urutannya. Jalankan ketiganya pada dokumen Anda untuk mengetahui metode yang paling sesuai dengan kontennya.",
    retrievalMethods: [
      {
        name: "Dense retrieval",
        summary: "Pencarian vektor semantik pada embedding.",
        detail:
          "Setiap chunk diubah menjadi embedding menggunakan nvidia/nemotron-3.5-embed-1b:free, dengan failover otomatis ke embedding gratis kompatibel berdimensi 2048, lalu diurutkan berdasarkan cosine similarity terhadap embedding kueri. Ini juga merupakan metode bawaan yang menjawab pertanyaan dalam chat workspace biasa.",
      },
      {
        name: "Sparse retrieval",
        summary: "Pencarian kata kunci BM25.",
        detail:
          "BM25Okapi bekerja pada korpus yang diubah menjadi huruf kecil, dibersihkan dari tanda baca, dan difilter menggunakan daftar stopword bahasa Inggris dari NLTK. Istilah persis, nama, identifier kode, dan angka tetap dapat ditemukan meskipun embedding mengaburkannya.",
      },
      {
        name: "Hybrid retrieval",
        summary: "Kandidat dense dan sparse digabungkan lalu diurutkan ulang.",
        detail:
          "Kedua mesin menyumbang kandidat, masing-masing sedikitnya 10. Kandidat digabungkan dengan weighted fusion min-max yang dapat disesuaikan atau Reciprocal Rank Fusion (RRF), lalu opsional diurutkan ulang oleh cross-encoder Ollama atau reranker LLM OpenRouter sebelum pemilihan Top-K.",
      },
    ],
    observabilityTitle: "Observabilitas dan trace RAG",
    observabilityLead:
      "Setiap pertanyaan menghasilkan trace eksekusi lengkap dengan latensi per langkah dan asal kandidat. Lihat bagaimana jawaban dibuat alih-alih mempercayai pipeline yang tidak transparan.",
    observabilityCards: [
      {
        title: "Waterfall latensi",
        body:
          "Rincian waktu per rentang dalam milidetik: penulisan ulang kueri, embedding vektor, pencarian cache indeks, pencarian kandidat, reranking, dan Time-To-First-Token (TTFT).",
      },
      {
        title: "Funnel kandidat",
        body:
          "Periksa setiap bagian kandidat yang dipertimbangkan pada tahap Dense, BM25, dan fusion. Cari tahu mengapa chunk tertentu mendapat skor tinggi atau disaring.",
      },
      {
        title: "“Mengapa jawaban ini?”",
        body:
          "Inspector sekali klik di dalam giliran chat yang menampilkan model penjawab, versi pipeline aktif, hash indeks, penggunaan token, dan pemetaan sitasi.",
      },
    ],
  },
  "zh-CN": {
    retrievalTitle: "检索方法与流程",
    retrievalLead:
      "不同检索方法会有不同表现：语义搜索擅长发现改述，关键词搜索能匹配确切名称，重排序器则负责综合判断。将三种方法都用于您的文档，才能知道哪种最适合其中的内容。",
    retrievalMethods: [
      {
        name: "密集检索",
        summary: "基于嵌入的语义向量搜索。",
        detail:
          "每个文本块都使用 nvidia/nemotron-3.5-embed-1b:free 生成嵌入；如有需要，会自动切换到兼容的免费 2048 维嵌入模型。随后根据查询嵌入的余弦相似度对文本块排序。这也是普通工作区聊天默认使用的检索方式。",
      },
      {
        name: "稀疏检索",
        summary: "BM25 关键词搜索。",
        detail:
          "BM25Okapi 在经过小写转换、标点清理并使用 NLTK 英文停用词表过滤的语料上运行。即使嵌入模型模糊了词义，精确术语、名称、代码标识符和数字仍能通过词汇匹配找到。",
      },
      {
        name: "混合检索",
        summary: "融合密集与稀疏候选结果，再进行重排序。",
        detail:
          "两种引擎都会提供候选项，每种至少 10 个。候选项通过可自定义密集/稀疏权重的 min-max 融合或倒数排名融合（RRF）合并，然后可选用 Ollama cross-encoder 或 OpenRouter LLM 重排序器重新评分，再选出 Top-K。",
      },
    ],
    observabilityTitle: "RAG 可观测性与执行轨迹",
    observabilityLead:
      "每个问题都会生成完整的执行轨迹，记录各步骤的延迟和候选来源。您可以查看回答的推导过程，而不是盲目信任不透明的流程。",
    observabilityCards: [
      {
        title: "延迟瀑布图",
        body:
          "按跨度显示毫秒级耗时：查询改写、向量嵌入、索引缓存查询、候选搜索、重排序以及首个 token 延迟（TTFT）。",
      },
      {
        title: "候选漏斗",
        body:
          "检查 Dense、BM25 和融合阶段考虑过的所有候选段落，了解特定文本块为何得分较高或被过滤。",
      },
      {
        title: "“为什么是这个回答？”",
        body:
          "聊天消息中提供一键检查器，可查看回答模型、当前流程版本、索引哈希、token 用量和引用映射。",
      },
    ],
  },
  es: {
    retrievalTitle: "Métodos y pipelines de recuperación",
    retrievalLead:
      "Los métodos de recuperación discrepan de formas útiles: la búsqueda semántica encuentra paráfrasis, las palabras clave detectan nombres exactos y el reranker decide entre los candidatos. Ejecuta los tres sobre tus documentos para descubrir cuál se adapta mejor a su contenido.",
    retrievalMethods: [
      {
        name: "Recuperación densa",
        summary: "Búsqueda semántica de vectores sobre embeddings.",
        detail:
          "Cada fragmento se convierte en un embedding con nvidia/nemotron-3.5-embed-1b:free, con cambio automático a embeddings gratuitos compatibles de 2048 dimensiones si hace falta. Después se ordenan por similitud coseno con el embedding de la consulta. También es el método predeterminado del chat normal del espacio de trabajo.",
      },
      {
        name: "Recuperación dispersa",
        summary: "Búsqueda de palabras clave con BM25.",
        detail:
          "BM25Okapi trabaja sobre un corpus en minúsculas, sin signos de puntuación y filtrado con la lista de palabras vacías en inglés de NLTK. Así se conservan términos exactos, nombres, identificadores de código y números aunque los embeddings difuminen sus diferencias.",
      },
      {
        name: "Recuperación híbrida",
        summary: "Fusiona candidatos densos y dispersos y después los reordena.",
        detail:
          "Ambos motores aportan candidatos, al menos 10 cada uno. Se combinan mediante una fusión min-max ponderada y configurable o Reciprocal Rank Fusion (RRF), y luego se pueden reordenar con un cross-encoder de Ollama o un reranker LLM de OpenRouter antes de seleccionar el Top-K.",
      },
    ],
    observabilityTitle: "Observabilidad y trazas de RAG",
    observabilityLead:
      "Cada pregunta genera una traza completa de ejecución con latencia por etapa y procedencia de los candidatos. Consulta cómo se obtuvo la respuesta en vez de confiar en un pipeline opaco.",
    observabilityCards: [
      {
        title: "Desglose de latencia",
        body:
          "Desglose en milisegundos por tramo: reescritura de consulta, embeddings vectoriales, consulta a la caché del índice, búsqueda de candidatos, reranking y tiempo hasta el primer token (TTFT).",
      },
      {
        title: "Embudo de candidatos",
        body:
          "Inspecciona todos los pasajes candidatos considerados en las etapas Dense, BM25 y de fusión. Descubre por qué ciertos fragmentos obtuvieron una puntuación alta o se filtraron.",
      },
      {
        title: "«¿Por qué esta respuesta?»",
        body:
          "Inspector de un clic en cada turno de chat que muestra el modelo de respuesta, la versión activa del pipeline, el hash del índice, el uso de tokens y el mapeo de citas.",
      },
    ],
  },
  ja: {
    retrievalTitle: "検索方式とパイプライン",
    retrievalLead:
      "検索方式によって得意分野が異なります。意味検索は言い換えを見つけ、キーワード検索は正確な名前を捉え、再ランキングが候補を比較します。文書で三つすべてを実行し、内容に合う方式を確かめましょう。",
    retrievalMethods: [
      {
        name: "Dense 検索",
        summary: "埋め込みを使った意味ベクトル検索。",
        detail:
          "各チャンクを nvidia/nemotron-3.5-embed-1b:free で埋め込みに変換し、必要に応じて互換性のある無料の 2048 次元埋め込みモデルへ自動で切り替えます。その後、クエリの埋め込みとのコサイン類似度で順位付けします。通常のワークスペースチャットで使われる既定の方式でもあります。",
      },
      {
        name: "Sparse 検索",
        summary: "BM25 によるキーワード検索。",
        detail:
          "BM25Okapi は、小文字化と句読点の除去を行い、NLTK の英語ストップワードリストでフィルタリングしたコーパスを検索します。埋め込みでは曖昧になりやすい正確な用語、名前、コード識別子、数値も見つけられます。",
      },
      {
        name: "Hybrid 検索",
        summary: "Dense と Sparse の候補を統合して再ランキング。",
        detail:
          "両方のエンジンが候補を返し、それぞれ最低 10 件を含みます。候補は、Dense と Sparse の重みを調整できる min-max 融合、または Reciprocal Rank Fusion（RRF）で統合します。その後、Top-K の選択前に Ollama cross-encoder や OpenRouter LLM reranker で再評価することもできます。",
      },
    ],
    observabilityTitle: "RAG の可観測性と実行トレース",
    observabilityLead:
      "質問ごとに、各ステップのレイテンシと候補の出所を含む完全な実行トレースを記録します。不透明なパイプラインを信頼するのではなく、回答がどのように導かれたかを確認できます。",
    observabilityCards: [
      {
        title: "レイテンシのウォーターフォール",
        body:
          "クエリの書き換え、ベクトル埋め込み、インデックスキャッシュの検索、候補検索、再ランキング、最初のトークンまでの時間（TTFT）を区間ごとにミリ秒で表示します。",
      },
      {
        title: "候補ファネル",
        body:
          "Dense、BM25、融合の各段階で検討された候補文章を確認できます。特定のチャンクが高得点になった理由や除外された理由を調べられます。",
      },
      {
        title: "「この回答の理由」",
        body:
          "チャットの各ターンにあるワンクリックのインスペクターで、回答モデル、使用中のパイプライン版、インデックスハッシュ、トークン使用量、引用の対応関係を確認できます。",
      },
    ],
  },
  hi: {
    retrievalTitle: "Retrieval के तरीके और pipelines",
    retrievalLead:
      "Retrieval के अलग-अलग तरीके अलग तरह से काम करते हैं: semantic search paraphrase ढूँढता है, keyword search सटीक नाम पकड़ता है और reranker उम्मीदवारों में फैसला करता है। अपने दस्तावेज़ पर तीनों चलाकर देखें कि उनकी सामग्री के लिए कौन-सा बेहतर है।",
    retrievalMethods: [
      {
        name: "Dense retrieval",
        summary: "Embeddings पर semantic vector search।",
        detail:
          "हर chunk को nvidia/nemotron-3.5-embed-1b:free से embed किया जाता है; ज़रूरत पड़ने पर संगत मुफ़्त 2048-dimensional embedding model पर अपने-आप failover होता है। फिर query embedding के साथ cosine similarity के आधार पर क्रम तय होता है। सामान्य workspace chat में यही default तरीका है।",
      },
      {
        name: "Sparse retrieval",
        summary: "BM25 keyword search।",
        detail:
          "BM25Okapi ऐसे corpus पर चलता है जिसे lowercase किया गया है, punctuation हटाई गई है और NLTK की English stopword सूची से filter किया गया है। सटीक terms, नाम, code identifiers और संख्याएँ तब भी मिल सकती हैं जब embeddings उनके अंतर को धुँधला कर दें।",
      },
      {
        name: "Hybrid retrieval",
        summary: "Dense और sparse candidates को जोड़कर फिर re-rank करता है।",
        detail:
          "दोनों engines candidates देते हैं—हर एक से कम-से-कम 10। इन्हें adjustable dense-versus-sparse weights वाले min-max fusion या Reciprocal Rank Fusion (RRF) से जोड़ा जाता है। Top-K चुनने से पहले Ollama cross-encoder या OpenRouter LLM reranker से दोबारा ranking करना वैकल्पिक है।",
      },
    ],
    observabilityTitle: "RAG observability और traces",
    observabilityLead:
      "हर प्रश्न के लिए पूरा execution trace मिलता है, जिसमें हर चरण की latency और candidates का स्रोत दिखता है। अपारदर्शी pipeline पर भरोसा करने के बजाय देखें कि उत्तर कैसे बना।",
    observabilityCards: [
      {
        title: "Latency waterfall",
        body:
          "हर span का millisecond विवरण: query rewrite, vector embedding, index cache lookup, candidate search, reranking और Time-To-First-Token (TTFT)।",
      },
      {
        title: "Candidate funnel",
        body:
          "Dense, BM25 और fused चरणों में विचार किए गए हर candidate passage को देखें। पता करें कि किसी chunk का score ऊँचा क्यों था या उसे filter क्यों किया गया।",
      },
      {
        title: "“यह उत्तर क्यों?”",
        body:
          "Chat turn में एक-क्लिक inspector से answering model, सक्रिय pipeline version, index hash, token usage और citation mapping देखें।",
      },
    ],
  },
};

export function getLandingCopy(locale: Locale) {
  const copy = translations[locale];
  const page = getLandingPageCopy(locale);
  return copy && page ? { ...copy, page } : undefined;
}
