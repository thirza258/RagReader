import type { Locale } from "../i18n";

interface DocStepTranslation {
  title: string;
  description: string;
  imageAlt: string;
  imagePlaceholderText: string;
}

interface DocsCopy {
  intro: string;
  courseLead: string;
  courseLink: string;
  courseTail: string;
  workspaceLead: string;
  workspaceLink: string;
  workspaceTail: string;
  steps: Record<number, DocStepTranslation>;
}

const translations: Record<Exclude<Locale, "en">, DocsCopy> = {
  id: {
    intro:
      "Ikuti setiap layar yang akan Anda temui, mulai dari menjelajahi benchmark hingga membaca metrik evaluasi untuk setiap metode retrieval dan model.",
    courseLead: "Pelajari konsep di balik setiap langkah melalui",
    courseLink: "kursus RAG lengkap",
    courseTail: ", dari dasar hingga 13 modul opsional.",
    workspaceLead: "Dokumen, pembaca, dan chat kini berada dalam satu layar:",
    workspaceLink: "workspace",
    workspaceTail: ". Beberapa tangkapan layar di bawah masih menampilkan chat satu dokumen versi lama.",
    steps: {
      1: { title: "Jelajahi Benchmark & Halaman Utama", description: "Mulai dari beranda untuk menjelajahi perbandingan retrieval Dense, Sparse, dan Hybrid dalam beberapa pipeline, atau langsung analisis dokumen.", imageAlt: "Halaman utama RAGReader dan ringkasan benchmark", imagePlaceholderText: "Ringkasan halaman utama" },
      2: { title: "Pembuatan Akun & Masuk", description: "Buat nama pengguna dan email. Dengan satu login ini, Anda dapat melanjutkan sesi dan melihat riwayat dengan mudah di berbagai perangkat.", imageAlt: "Antarmuka layar masuk", imagePlaceholderText: "Gambar layar masuk" },
      3: { title: "Memasukkan Dokumen", description: "Unggah PDF, Word, teks, atau Markdown; tambahkan URL halaman web; atau tempelkan teks. Setiap sumber menjadi dokumen di pustaka workspace Anda.", imageAlt: "Antarmuka unggah dokumen", imagePlaceholderText: "Gambar unggah dokumen" },
      4: { title: "Pemrosesan Latar Belakang & Pengindeksan Vektor", description: "Dokumen diproses di latar belakang. Pustaka workspace menampilkan setiap tahap—ekstraksi teks, pembersihan konten, pembuatan chunk, embedding, dan indeks—serta memungkinkan tahap yang gagal dicoba kembali.", imageAlt: "Status vektorisasi dan inisialisasi dokumen", imagePlaceholderText: "Status pemuatan" },
      5: { title: "Chat Workspace dengan Kutipan", description: "Ajukan pertanyaan dalam percakapan workspace. Jawaban muncul bertahap dengan dense retrieval sebagai landasan, dan setiap klaim memiliki kutipan bernomor. Klik kutipan untuk membuka bagian yang disorot di pembaca. Percakapan disimpan agar dapat dibuka kembali.", imageAlt: "Chat workspace dengan jawaban berkutip", imagePlaceholderText: "Chat workspace" },
      6: { title: "Mulai Analisis Mendalam", description: "Klik tombol 'Deep analysis' di bawah jawaban tentang satu dokumen untuk membandingkan beberapa pipeline pada dokumen tersebut.", imageAlt: "Tombol analisis mendalam di bawah respons chat", imagePlaceholderText: "Tombol analisis mendalam" },
      7: { title: "Memilih Ground Truth & Jawaban Acuan", description: "Di tampilan Ground Truth, pilih pemilihan chunk manual atau candidate pooling (RRF), lalu berikan jawaban acuan untuk mengukur presisi retrieval.", imageAlt: "Antarmuka pemilihan Ground Truth dan candidate pooling", imagePlaceholderText: "Antarmuka Ground Truth" },
      8: { title: "Konfigurasi Sidebar", description: "Gunakan sidebar untuk mengatur opsi lanjutan: pilih pipeline Dense, Sparse BM25, atau Hybrid; pilih model bahasa; dan atur batas chunk Top-K.", imageAlt: "Sidebar konfigurasi analisis mendalam", imagePlaceholderText: "Konfigurasi sidebar" },
      9: { title: "Evaluasi & Penilaian Multi-Pipeline", description: "Terima skor relevansi, presisi, faithfulness, dan relevansi jawaban secara bersamaan untuk semua metode retrieval dan LLM yang diuji.", imageAlt: "Hasil evaluasi benchmark multi-pipeline", imagePlaceholderText: "Hasil evaluasi" },
      10: { title: "Kursus RAG Interaktif", description: "Perdalam pemahaman dengan kursus RAG terstruktur, dari dasar vektor hingga reranking, query routing, dan metrik evaluasi otomatis.", imageAlt: "Katalog kursus interaktif RAGReader", imagePlaceholderText: "Katalog kursus" },
    },
  },
  "zh-CN": {
    intro: "从浏览基准测试到查看各检索方法和模型的评估指标，逐步了解您将使用的每个页面。",
    courseLead: "通过",
    courseLink: "完整的 RAG 课程",
    courseTail: "了解每个步骤背后的概念，涵盖基础知识和全部 13 个可选模块。",
    workspaceLead: "文档、阅读器和聊天现在共用一个页面：",
    workspaceLink: "工作区",
    workspaceTail: "。下方部分截图仍显示旧版单文档聊天界面。",
    steps: {
      1: { title: "浏览基准测试与首页", description: "从首页开始，了解 Dense、Sparse 和 Hybrid 检索流程的比较，也可以直接开始文档分析。", imageAlt: "RAGReader 首页和基准测试概览", imagePlaceholderText: "首页概览" },
      2: { title: "创建账户并登录", description: "创建用户名和电子邮件。使用统一登录即可在不同设备上顺畅恢复会话和历史记录。", imageAlt: "登录界面", imagePlaceholderText: "登录图片" },
      3: { title: "导入文档", description: "上传 PDF、Word、文本或 Markdown 文件，添加网页 URL，或粘贴原始文本。每个来源都会成为工作区文档库中的一份文档。", imageAlt: "文档上传界面", imagePlaceholderText: "文档上传图片" },
      4: { title: "后台处理与向量索引", description: "文档在后台处理。工作区文档库会显示每个步骤：提取文本、清理内容、创建文本块、生成嵌入并构建索引；失败的步骤可以重试。", imageAlt: "文档向量化和初始化状态", imagePlaceholderText: "加载状态" },
      5: { title: "带引用的工作区聊天", description: "在工作区对话中提问。回答会以流式方式返回，并由密集检索提供依据；每项主张都有编号引用。点击引用即可在阅读器中打开并高亮对应段落。对话会保存，方便之后继续查看。", imageAlt: "包含引用回答的工作区聊天", imagePlaceholderText: "工作区聊天" },
      6: { title: "启动深度分析", description: "对于单个文档的回答，点击下方的“Deep analysis”按钮，即可针对该文档比较多个流程。", imageAlt: "聊天回答下方的深度分析按钮", imagePlaceholderText: "深度分析按钮" },
      7: { title: "选择真实依据与预期回答", description: "在 Ground Truth 页面中，选择手动挑选文本块或候选池（RRF），并提供预期答案来衡量检索精度。", imageAlt: "真实依据选择与候选池界面", imagePlaceholderText: "Ground Truth 界面" },
      8: { title: "配置侧边栏", description: "使用侧边栏配置高级选项：选择 Dense、Sparse BM25 或 Hybrid 检索流程，选择语言模型，并调整 Top-K 文本块限制。", imageAlt: "深度分析配置侧边栏", imagePlaceholderText: "侧边栏配置" },
      9: { title: "多流程评估与评分", description: "同时查看所有测试检索方法和 LLM 的详细相关性、精度、忠实度和回答相关性评分。", imageAlt: "多流程基准测试评估结果", imagePlaceholderText: "评估结果" },
      10: { title: "交互式 RAG 课程", description: "通过结构化 RAG 课程加深理解，内容涵盖向量基础、重排序、查询路由和自动评估指标。", imageAlt: "RAGReader 交互式课程目录", imagePlaceholderText: "课程目录" },
    },
  },
  es: {
    intro: "Recorre cada pantalla, desde la exploración del benchmark hasta la lectura de las métricas de evaluación de cada método de recuperación y modelo.",
    courseLead: "Aprende los conceptos de cada paso en los",
    courseLink: "cursos completos de RAG",
    courseTail: ", desde los fundamentos hasta los 13 módulos opcionales.",
    workspaceLead: "Los documentos, el lector y el chat ahora comparten una pantalla:",
    workspaceLink: "el espacio de trabajo",
    workspaceTail: ". Algunas capturas aún muestran el antiguo chat de un solo documento.",
    steps: {
      1: { title: "Explora el benchmark y la página de inicio", description: "Empieza en la página de inicio para explorar comparaciones de recuperación Dense, Sparse e Hybrid en varios pipelines, o pasa directamente al análisis de documentos.", imageAlt: "Página de inicio de RAGReader y resumen del benchmark", imagePlaceholderText: "Resumen de la página de inicio" },
      2: { title: "Crear una cuenta e iniciar sesión", description: "Crea un nombre de usuario y un correo electrónico. Este inicio de sesión unificado permite reanudar sesiones y consultar el historial en distintos dispositivos.", imageAlt: "Interfaz de inicio de sesión", imagePlaceholderText: "Imagen de inicio de sesión" },
      3: { title: "Incorporar documentos", description: "Sube archivos PDF, Word, texto o Markdown; añade la URL de una página web; o pega texto. Cada fuente se convierte en un documento de tu espacio de trabajo.", imageAlt: "Interfaz para subir documentos", imagePlaceholderText: "Imagen de carga de documentos" },
      4: { title: "Procesamiento en segundo plano e indexación vectorial", description: "Los documentos se procesan en segundo plano. La biblioteca muestra cada paso —extracción y limpieza de texto, creación de fragmentos, generación de embeddings y creación del índice— y permite reintentar los pasos fallidos.", imageAlt: "Estado de vectorización e inicialización del documento", imagePlaceholderText: "Estado de carga" },
      5: { title: "Chat del espacio de trabajo con citas", description: "Haz preguntas en una conversación del espacio de trabajo. Las respuestas llegan en streaming, fundamentadas en recuperación densa, y cada afirmación incluye una cita numerada. Haz clic para abrir el pasaje resaltado en el lector. Las conversaciones se guardan para volver a consultarlas.", imageAlt: "Chat del espacio de trabajo con respuestas citadas", imagePlaceholderText: "Chat del espacio de trabajo" },
      6: { title: "Iniciar un análisis profundo", description: "Haz clic en el botón «Deep analysis» bajo una respuesta sobre un único documento para comparar varios pipelines con ese documento.", imageAlt: "Botón de análisis profundo bajo la respuesta del chat", imagePlaceholderText: "Botón de análisis profundo" },
      7: { title: "Elegir la verdad de referencia y la respuesta esperada", description: "En la vista Ground Truth, elige entre seleccionar fragmentos manualmente o crear un grupo de candidatos (RRF), y proporciona una respuesta esperada para medir la precisión de recuperación.", imageAlt: "Interfaz de selección de Ground Truth y agrupación de candidatos", imagePlaceholderText: "Interfaz de Ground Truth" },
      8: { title: "Configurar la barra lateral", description: "Usa la barra lateral para configurar opciones avanzadas: selecciona pipelines Dense, Sparse BM25 o Hybrid, elige modelos de lenguaje y ajusta el límite Top-K de fragmentos.", imageAlt: "Barra lateral de configuración del análisis profundo", imagePlaceholderText: "Configuración de la barra lateral" },
      9: { title: "Evaluación y puntuación de varios pipelines", description: "Recibe simultáneamente puntuaciones detalladas de relevancia, precisión, fidelidad y relevancia de respuesta para todos los métodos de recuperación y LLM probados.", imageAlt: "Resultados de evaluación comparativa de varios pipelines", imagePlaceholderText: "Resultados de evaluación" },
      10: { title: "Cursos interactivos de RAG", description: "Profundiza con cursos estructurados de RAG que abarcan desde los vectores básicos hasta el reranking, el enrutamiento de consultas y las métricas de evaluación automática.", imageAlt: "Catálogo de cursos interactivos de RAGReader", imagePlaceholderText: "Catálogo de cursos" },
    },
  },
  ja: {
    intro: "ベンチマークの確認から各検索方式とモデルの評価指標の閲覧まで、操作する画面を順番に説明します。",
    courseLead: "各ステップの考え方は、基礎から 13 のオプションモジュールまで学べる",
    courseLink: "RAG 総合コース",
    courseTail: "で確認できます。",
    workspaceLead: "文書、リーダー、チャットは現在 1 つの画面にまとまっています：",
    workspaceLink: "ワークスペース",
    workspaceTail: "。一部のスクリーンショットには旧シングル文書チャットが表示されています。",
    steps: {
      1: { title: "ベンチマークとホーム画面を確認する", description: "ホーム画面で Dense、Sparse、Hybrid の各検索パイプラインを比較するか、文書分析をすぐに開始します。", imageAlt: "RAGReader のホーム画面とベンチマーク概要", imagePlaceholderText: "ホーム画面の概要" },
      2: { title: "アカウント作成とサインイン", description: "ユーザー名とメールアドレスを登録します。共通のログインを使うと、複数の端末でセッションや履歴を簡単に再開できます。", imageAlt: "サインイン画面", imagePlaceholderText: "サインイン画像" },
      3: { title: "文書の取り込み", description: "PDF、Word、テキスト、Markdown ファイルをアップロードするか、Web ページの URL を追加するか、テキストを貼り付けます。各ソースはワークスペースの文書になります。", imageAlt: "文書アップロード画面", imagePlaceholderText: "文書アップロード画像" },
      4: { title: "バックグラウンド処理とベクトルインデックス", description: "文書はバックグラウンドで処理されます。ワークスペースのライブラリでは、テキスト抽出、クリーニング、チャンク作成、埋め込み生成、インデックス構築の進行状況を確認でき、失敗した処理は再試行できます。", imageAlt: "文書のベクトル化と初期化の状態", imagePlaceholderText: "読み込み状態" },
      5: { title: "引用付きワークスペースチャット", description: "ワークスペースの会話で質問します。Dense 検索に基づく回答がストリーミング表示され、各主張には番号付き引用が付きます。引用をクリックすると、該当箇所がハイライトされた状態でリーダーに表示されます。会話は保存され、後から再開できます。", imageAlt: "引用付き回答を表示するワークスペースチャット", imagePlaceholderText: "ワークスペースチャット" },
      6: { title: "詳細分析を開始する", description: "単一文書への回答の下にある「Deep analysis」ボタンをクリックすると、その文書に対して複数のパイプラインを比較できます。", imageAlt: "チャット回答の下にある詳細分析ボタン", imagePlaceholderText: "詳細分析ボタン" },
      7: { title: "正解データと期待する回答を選ぶ", description: "Ground Truth 画面で、チャンクの手動選択または候補プーリング（RRF）を選び、検索精度を測るための期待する回答を入力します。", imageAlt: "Ground Truth 選択と候補プーリングの画面", imagePlaceholderText: "Ground Truth 画面" },
      8: { title: "サイドバーを設定する", description: "サイドバーで Dense、Sparse BM25、Hybrid の検索パイプラインや言語モデルを選び、チャンクの Top-K 上限などの詳細設定を行います。", imageAlt: "詳細分析の設定サイドバー", imagePlaceholderText: "サイドバー設定" },
      9: { title: "複数パイプラインの評価と採点", description: "テストしたすべての検索方式と LLM について、関連性、適合率、忠実性、回答関連性の詳細なスコアを同時に確認できます。", imageAlt: "複数パイプラインのベンチマーク評価結果", imagePlaceholderText: "評価結果" },
      10: { title: "インタラクティブな RAG コース", description: "ベクトルの基礎から再ランキング、クエリルーティング、自動評価指標まで、体系的な RAG コースで理解を深めます。", imageAlt: "RAGReader インタラクティブコースの一覧", imagePlaceholderText: "コース一覧" },
    },
  },
  hi: {
    intro: "बेंचमार्क देखने से लेकर हर retrieval विधि और model के मूल्यांकन मेट्रिक्स पढ़ने तक, हर स्क्रीन को क्रम से जानें।",
    courseLead: "हर चरण के पीछे के विचारों को बुनियादी बातों से लेकर सभी 13 वैकल्पिक मॉड्यूल तक",
    courseLink: "पूरे RAG कोर्स",
    courseTail: "में सीखें।",
    workspaceLead: "दस्तावेज़, reader और chat अब एक ही स्क्रीन साझा करते हैं:",
    workspaceLink: "workspace",
    workspaceTail: "। नीचे कुछ screenshots में पुराना single-document chat दिखता है।",
    steps: {
      1: { title: "बेंचमार्क और होम पेज देखें", description: "होम पेज से Dense, Sparse और Hybrid retrieval pipelines की तुलना देखें, या सीधे document analysis शुरू करें।", imageAlt: "RAGReader होम पेज और benchmark overview", imagePlaceholderText: "होम पेज का अवलोकन" },
      2: { title: "खाता बनाएँ और साइन इन करें", description: "एक username और email बनाएँ। एक ही login से अलग-अलग devices पर sessions और इतिहास आसानी से फिर से खोलें।", imageAlt: "साइन-इन स्क्रीन इंटरफ़ेस", imagePlaceholderText: "साइन-इन चित्र" },
      3: { title: "दस्तावेज़ जोड़ें", description: "PDF, Word, text या Markdown फ़ाइल अपलोड करें, वेब पेज का URL जोड़ें, या text paste करें। हर source आपके workspace में एक document बनता है।", imageAlt: "दस्तावेज़ अपलोड इंटरफ़ेस", imagePlaceholderText: "दस्तावेज़ अपलोड चित्र" },
      4: { title: "पृष्ठभूमि में प्रोसेसिंग और vector indexing", description: "दस्तावेज़ background में संसाधित होते हैं। Workspace library text extraction, सफ़ाई, chunks बनाना, embeddings तैयार करना और index बनाना दिखाती है; असफल चरण फिर से चलाए जा सकते हैं।", imageAlt: "दस्तावेज़ vectorization और initialization स्थिति", imagePlaceholderText: "लोडिंग स्थिति" },
      5: { title: "Citations के साथ workspace chat", description: "Workspace बातचीत में प्रश्न पूछें। Dense retrieval पर आधारित उत्तर stream होते हैं और हर दावे के साथ numbered citation होता है। किसी citation पर क्लिक करके reader में संबंधित highlighted अंश खोलें। बातचीत सहेजी जाती है ताकि बाद में फिर देख सकें।", imageAlt: "उद्धृत उत्तरों वाला workspace chat", imagePlaceholderText: "Workspace chat" },
      6: { title: "Deep analysis शुरू करें", description: "किसी एक document के उत्तर के नीचे 'Deep analysis' बटन दबाकर उसी document पर कई pipelines का benchmark चलाएँ।", imageAlt: "Chat response के नीचे deep analysis बटन", imagePlaceholderText: "Deep analysis बटन" },
      7: { title: "Ground truth और अपेक्षित उत्तर चुनें", description: "Ground Truth दृश्य में manual chunk selection या candidate pooling (RRF) चुनें और retrieval precision मापने के लिए अपेक्षित उत्तर दें।", imageAlt: "Ground Truth चयन और candidate pooling UI", imagePlaceholderText: "Ground Truth UI" },
      8: { title: "Sidebar कॉन्फ़िगर करें", description: "Advanced settings के लिए sidebar उपयोग करें: Dense, Sparse BM25 या Hybrid pipelines चुनें, language models चुनें और Top-K chunk limits तय करें।", imageAlt: "Deep analysis configuration sidebar", imagePlaceholderText: "Sidebar configuration" },
      9: { title: "Multi-pipeline मूल्यांकन और scoring", description: "जाँची गई सभी retrieval विधियों और LLMs के relevance, precision, faithfulness और answer relevance scores एक साथ देखें।", imageAlt: "Multi-pipeline benchmark evaluation परिणाम", imagePlaceholderText: "मूल्यांकन परिणाम" },
      10: { title: "इंटरैक्टिव RAG कोर्स", description: "Vector basics से reranking, query routing और automated evaluation metrics तक के structured RAG courses से अपनी समझ बढ़ाएँ।", imageAlt: "RAGReader interactive courses catalog", imagePlaceholderText: "Courses catalog" },
    },
  },
};

export function getDocsCopy(locale: Locale): DocsCopy | null {
  return locale === "en" ? null : translations[locale];
}
