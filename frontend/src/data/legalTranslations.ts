import type { Locale } from "../i18n";

interface LegalSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
  links?: { href: string; label: string }[];
  contact?: boolean;
}

interface LegalContent {
  breadcrumb: string;
  heading: string;
  description: string;
  privacyTab: string;
  termsTab: string;
  privacy: LegalSection[];
  terms: LegalSection[];
  footer: string;
  educationalNote: string;
  contactLabel: string;
}

const translations: Record<Exclude<Locale, "en">, LegalContent> = {
  id: {
    breadcrumb: "Kebijakan Hukum",
    heading: "Kebijakan Privasi & Ketentuan Layanan",
    description:
      "Pelajari cara data diproses dalam arsitektur RAG yang Anda kelola sendiri dan bagaimana inferensi dilakukan melalui OpenRouter.",
    privacyTab: "Kebijakan Privasi",
    termsTab: "Ketentuan Layanan",
    privacy: [
      {
        title: "1. Dikelola Sendiri & Penyimpanan Privat",
        paragraphs: [
          "RAGReader adalah perangkat kerja benchmark Retrieval-Augmented Generation sumber terbuka yang sepenuhnya dikelola sendiri. Semua dokumen yang diunggah, potongan teks, embedding penyimpanan vektor, pilihan ground truth, hasil evaluasi, dan akun pengguna hanya berada di volume Docker dan basis data PostgreSQL milik instalasi Anda.",
          "Tidak ada skrip telemetri pihak ketiga, pelacak analitik, atau broker data komersial. Dokumen dan benchmark evaluasi Anda tidak dimonetisasi, disewakan, atau dikirim ke pihak luar.",
        ],
      },
      {
        title: "2. Inferensi AI melalui OpenRouter",
        paragraphs: [
          "RAGReader mengirim permintaan generasi LLM melalui OpenRouter agar Anda dapat membandingkan beberapa model dasar menggunakan satu antarmuka API.",
          "Saat Anda menjalankan kueri benchmark atau meminta analisis mendalam:",
        ],
        bullets: [
          "Hanya teks kueri, prompt yang telah ditulis ulang, dan potongan konteks hasil retrieval yang diperlukan untuk membuat jawaban yang dikirim ke OpenRouter.",
          "Pustaka dokumen Anda secara keseluruhan, konfigurasi host, dan parameter jaringan internal tetap terisolasi.",
        ],
        links: [
          { href: "https://openrouter.ai/privacy", label: "Kebijakan Privasi OpenRouter →" },
          { href: "https://openrouter.ai/terms", label: "Ketentuan Layanan OpenRouter →" },
        ],
      },
      {
        title: "3. Retensi & Pengelolaan Data",
        paragraphs: [
          "Karena instalasi ini sepenuhnya dikelola sendiri, Anda memiliki kendali penuh atas dokumen dan indeks yang tersimpan. Menghapus dokumen atau menghapus catatan evaluasi akan segera menghapus data tersebut dari disk lokal dan indeks vektor.",
        ],
      },
      {
        title: "4. Kontak Privasi",
        paragraphs: ["Untuk pertanyaan tentang penanganan data atau praktik privasi, hubungi:"],
        contact: true,
      },
    ],
    terms: [
      {
        title: "1. Persetujuan atas Ketentuan",
        paragraphs: [
          "Dengan meng-host, mengakses, atau mengevaluasi model menggunakan RAGReader, Anda menyetujui Ketentuan Layanan ini. RAGReader dirancang untuk penelitian, benchmarking, dan evaluasi sistem retrieval dokumen.",
        ],
      },
      {
        title: "2. Metrik Evaluasi & Pemberitahuan Keluaran AI",
        paragraphs: [
          "Semua skor benchmark, penilaian faithfulness, metrik relevansi jawaban, dan respons yang dihasilkan merupakan evaluasi eksperimental dari pipeline RAG otomatis.",
          "Pengelola tidak menjamin keluaran yang sepenuhnya akurat atau bebas halusinasi. Tinjau kutipan potongan sumber sebelum mengandalkan keluaran untuk aplikasi yang sangat penting.",
        ],
      },
      {
        title: "3. Kepatuhan Penggunaan OpenRouter",
        paragraphs: [
          "Saat menggunakan model AI generatif melalui OpenRouter, pengguna harus mematuhi pedoman penggunaan yang dapat diterima dari OpenRouter:",
        ],
        links: [
          { href: "https://openrouter.ai/terms", label: "Ketentuan Layanan OpenRouter →" },
          { href: "https://openrouter.ai/privacy", label: "Kebijakan Privasi OpenRouter →" },
        ],
      },
      {
        title: "4. Penafian Jaminan",
        paragraphs: [
          "RAGReader disediakan berdasarkan lisensi MIT dalam kondisi “APA ADANYA”, tanpa jaminan apa pun. Penulis atau kontributor tidak bertanggung jawab atas klaim, kerugian, atau kewajiban lainnya.",
        ],
      },
      {
        title: "5. Kontak Ketentuan",
        paragraphs: ["Untuk pertanyaan tentang ketentuan dan lisensi, hubungi:"],
        contact: true,
      },
    ],
    footer: "RAGReader · Benchmark RAG Multi-Pipeline yang Dikelola Sendiri",
    educationalNote: "Proyek ini berada di nevatal.id untuk tujuan pendidikan.",
    contactLabel: "Kontak",
  },
  "zh-CN": {
    breadcrumb: "法律政策",
    heading: "隐私政策与服务条款",
    description: "了解自托管 RAG 架构中的数据处理方式，以及通过 OpenRouter 执行推理的方式。",
    privacyTab: "隐私政策",
    termsTab: "服务条款",
    privacy: [
      {
        title: "1. 完全自托管与隐私存储",
        paragraphs: [
          "RAGReader 是一款开源、完全自托管的检索增强生成（RAG）基准测试工作台。所有上传的文档、文本片段、向量存储嵌入、真实依据选择、评估结果和用户账户都严格保存在您自托管的 Docker 卷和 PostgreSQL 数据库中。",
          "我们不使用第三方遥测脚本、分析跟踪器或商业数据经纪商。您的上传文档和评估基准不会被变现、出租或传输给外部第三方。",
        ],
      },
      {
        title: "2. 通过 OpenRouter 进行 AI 推理",
        paragraphs: [
          "RAGReader 通过 OpenRouter 发送 LLM 生成请求，让您能够通过统一的 API 界面对多个基础模型进行基准测试。",
          "运行基准查询或请求深度分析时：",
        ],
        bullets: [
          "仅会将生成答案所需的查询文本、改写后的提示词和检索到的特定上下文片段发送至 OpenRouter。",
          "您的完整文档库、主机系统配置和内部网络参数仍保持隔离。",
        ],
        links: [
          { href: "https://openrouter.ai/privacy", label: "OpenRouter 隐私政策 →" },
          { href: "https://openrouter.ai/terms", label: "OpenRouter 服务条款 →" },
        ],
      },
      {
        title: "3. 数据保留与管理",
        paragraphs: [
          "由于此安装完全由您自行托管，您可以全面控制所有已存储的文档和索引。删除文档或清除评估记录后，这些数据会立即从本地磁盘和向量索引中移除。",
        ],
      },
      {
        title: "4. 隐私联系信息",
        paragraphs: ["如对数据处理或隐私实践有疑问，请联系："],
        contact: true,
      },
    ],
    terms: [
      {
        title: "1. 同意条款",
        paragraphs: [
          "托管、访问或使用 RAGReader 评估模型即表示您同意本服务条款。RAGReader 用于研究、基准测试和评估文档检索系统。",
        ],
      },
      {
        title: "2. 评估指标与 AI 输出声明",
        paragraphs: [
          "所有基准分数、忠实度评级、回答相关性指标和生成的响应，都是自动化 RAG 流程产生的实验性评估结果。",
          "维护者不保证输出完全准确或绝无幻觉。在将输出用于关键任务应用之前，建议用户检查来源片段引用。",
        ],
      },
      {
        title: "3. 遵守 OpenRouter 使用规则",
        paragraphs: [
          "使用 OpenRouter 提供的生成式 AI 模型时，用户必须遵守 OpenRouter 的可接受使用准则：",
        ],
        links: [
          { href: "https://openrouter.ai/terms", label: "OpenRouter 服务条款 →" },
          { href: "https://openrouter.ai/privacy", label: "OpenRouter 隐私政策 →" },
        ],
      },
      {
        title: "4. 免责声明",
        paragraphs: [
          "RAGReader 根据 MIT 许可证按“现状”提供，不附带任何形式的保证。作者或贡献者不对任何索赔、损害或其他责任负责。",
        ],
      },
      {
        title: "5. 条款联系信息",
        paragraphs: ["如对条款或许可有疑问，请联系："],
        contact: true,
      },
    ],
    footer: "RAGReader · 自托管多流程 RAG 基准测试",
    educationalNote: "本项目托管于 nevatal.id，仅供教育用途。",
    contactLabel: "联系",
  },
  es: {
    breadcrumb: "Políticas legales",
    heading: "Política de privacidad y términos del servicio",
    description:
      "Consulta cómo se procesan los datos en la arquitectura RAG autoalojada y cómo se ejecuta la inferencia mediante OpenRouter.",
    privacyTab: "Política de privacidad",
    termsTab: "Términos del servicio",
    privacy: [
      {
        title: "1. Autoalojamiento y almacenamiento privado",
        paragraphs: [
          "RAGReader es una herramienta de evaluación comparativa de generación aumentada por recuperación (RAG), de código abierto y totalmente autoalojada. Todos los documentos subidos, fragmentos de texto, embeddings del almacén vectorial, selecciones de verdad de referencia, resultados de evaluación y cuentas de usuario permanecen en los volúmenes Docker y la base de datos PostgreSQL de tu instalación.",
          "No hay scripts de telemetría de terceros, rastreadores de análisis ni intermediarios comerciales de datos. Tus documentos y evaluaciones no se monetizan, alquilan ni transmiten a terceros externos.",
        ],
      },
      {
        title: "2. Inferencia de IA mediante OpenRouter",
        paragraphs: [
          "RAGReader envía las solicitudes de generación de LLM a través de OpenRouter para que puedas comparar varios modelos fundacionales con una interfaz API unificada.",
          "Al ejecutar una consulta de evaluación o solicitar un análisis profundo:",
        ],
        bullets: [
          "Solo se envían a OpenRouter el texto de la consulta, el prompt reescrito y los fragmentos de contexto recuperados necesarios para generar la respuesta.",
          "Tu biblioteca completa de documentos, la configuración del host y los parámetros de red internos permanecen aislados.",
        ],
        links: [
          { href: "https://openrouter.ai/privacy", label: "Política de privacidad de OpenRouter →" },
          { href: "https://openrouter.ai/terms", label: "Términos del servicio de OpenRouter →" },
        ],
      },
      {
        title: "3. Conservación y gestión de datos",
        paragraphs: [
          "Como esta instalación está completamente autoalojada, tienes el control total de los documentos y los índices almacenados. Al eliminar un documento o borrar registros de evaluación, estos se quitan de inmediato del disco local y de los índices vectoriales.",
        ],
      },
      {
        title: "4. Contacto de privacidad",
        paragraphs: ["Si tienes preguntas sobre el tratamiento de datos o las prácticas de privacidad, escribe a:"],
        contact: true,
      },
    ],
    terms: [
      {
        title: "1. Aceptación de los términos",
        paragraphs: [
          "Al alojar, acceder o evaluar modelos con RAGReader, aceptas estos Términos del servicio. RAGReader está diseñado para investigar, comparar y evaluar sistemas de recuperación de documentos.",
        ],
      },
      {
        title: "2. Métricas de evaluación y aviso sobre resultados de IA",
        paragraphs: [
          "Todas las puntuaciones de referencia, calificaciones de fidelidad, métricas de relevancia y respuestas generadas son evaluaciones experimentales producidas por pipelines RAG automatizados.",
          "Los responsables no garantizan exactitud factual ni resultados sin alucinaciones. Revisa las citas de los fragmentos fuente antes de utilizar los resultados en aplicaciones críticas.",
        ],
      },
      {
        title: "3. Cumplimiento de las normas de OpenRouter",
        paragraphs: [
          "Al usar modelos de IA generativa mediante OpenRouter, debes cumplir sus directrices de uso aceptable:",
        ],
        links: [
          { href: "https://openrouter.ai/terms", label: "Términos del servicio de OpenRouter →" },
          { href: "https://openrouter.ai/privacy", label: "Política de privacidad de OpenRouter →" },
        ],
      },
      {
        title: "4. Exclusión de garantías",
        paragraphs: [
          "RAGReader se ofrece bajo la licencia MIT «TAL CUAL», sin garantías de ningún tipo. Los autores y colaboradores no serán responsables de reclamaciones, daños u otras responsabilidades.",
        ],
      },
      {
        title: "5. Contacto sobre los términos",
        paragraphs: ["Para consultas sobre términos y licencias, escribe a:"],
        contact: true,
      },
    ],
    footer: "RAGReader · Benchmark RAG multipipeline autoalojado",
    educationalNote: "Este proyecto está alojado en nevatal.id con fines educativos.",
    contactLabel: "Contacto",
  },
  ja: {
    breadcrumb: "法的ポリシー",
    heading: "プライバシーポリシーと利用規約",
    description:
      "セルフホスト型 RAG アーキテクチャでのデータ処理方法と、OpenRouter を介した推論の仕組みを説明します。",
    privacyTab: "プライバシーポリシー",
    termsTab: "利用規約",
    privacy: [
      {
        title: "1. 完全なセルフホストとプライベートな保存",
        paragraphs: [
          "RAGReader は、オープンソースで完全にセルフホストできる検索拡張生成（RAG）のベンチマーク作業環境です。アップロードした文書、テキストチャンク、ベクトルストアの埋め込み、正解データの選択、評価結果、ユーザーアカウントは、すべてお客様が管理する Docker ボリュームと PostgreSQL データベース内に保存されます。",
          "第三者のテレメトリスクリプト、分析トラッカー、商用データブローカーは使用していません。アップロードされた文書や評価データを収益化、貸与したり、外部の第三者へ送信したりすることはありません。",
        ],
      },
      {
        title: "2. OpenRouter を介した AI 推論",
        paragraphs: [
          "複数の基盤モデルを共通の API インターフェースで比較できるよう、RAGReader は LLM の生成リクエストを OpenRouter 経由で送信します。",
          "ベンチマーククエリを実行する場合、または詳細分析をリクエストする場合：",
        ],
        bullets: [
          "回答の生成に必要なクエリ文字列、書き換えられたプロンプト、検索された特定のコンテキストチャンクのみが OpenRouter に送信されます。",
          "文書ライブラリ全体、ホストシステムの設定、内部ネットワークのパラメーターは分離されたままです。",
        ],
        links: [
          { href: "https://openrouter.ai/privacy", label: "OpenRouter プライバシーポリシー →" },
          { href: "https://openrouter.ai/terms", label: "OpenRouter 利用規約 →" },
        ],
      },
      {
        title: "3. データの保持と管理",
        paragraphs: [
          "このインストールは完全にセルフホストされるため、保存された文書とインデックスはお客様が全面的に管理できます。文書や評価記録を削除すると、ローカルディスクとベクトルインデックスから直ちに削除されます。",
        ],
      },
      {
        title: "4. プライバシーに関するお問い合わせ",
        paragraphs: ["データの取り扱いやプライバシーに関するご質問は、こちらまでご連絡ください："],
        contact: true,
      },
    ],
    terms: [
      {
        title: "1. 規約への同意",
        paragraphs: [
          "RAGReader をホスト、利用、またはモデル評価に使用することで、本利用規約に同意したものとみなされます。RAGReader は、文書検索システムの研究、ベンチマーク、評価を目的として設計されています。",
        ],
      },
      {
        title: "2. 評価指標と AI 出力に関する注意",
        paragraphs: [
          "ベンチマークスコア、忠実性の評価、回答関連性の指標、生成された応答は、すべて自動 RAG パイプラインによる実験的な評価です。",
          "運営者は事実の完全性やハルシネーションがないことを保証しません。重要な用途で出力を利用する前に、ソースチャンクの引用を確認してください。",
        ],
      },
      {
        title: "3. OpenRouter の利用規則の遵守",
        paragraphs: [
          "OpenRouter 経由で生成 AI モデルを使用する場合、OpenRouter の利用規定を遵守する必要があります：",
        ],
        links: [
          { href: "https://openrouter.ai/terms", label: "OpenRouter 利用規約 →" },
          { href: "https://openrouter.ai/privacy", label: "OpenRouter プライバシーポリシー →" },
        ],
      },
      {
        title: "4. 保証の否認",
        paragraphs: [
          "RAGReader は MIT ライセンスのもと、いかなる保証もなく「現状有姿」で提供されます。作者および貢献者は、請求、損害、その他の責任を負いません。",
        ],
      },
      {
        title: "5. 規約に関するお問い合わせ",
        paragraphs: ["利用規約やライセンスに関するお問い合わせはこちら："],
        contact: true,
      },
    ],
    footer: "RAGReader · セルフホスト型マルチパイプライン RAG ベンチマーク",
    educationalNote: "このプロジェクトは教育目的で nevatal.id にて運営されています。",
    contactLabel: "連絡先",
  },
  hi: {
    breadcrumb: "कानूनी नीतियाँ",
    heading: "गोपनीयता नीति और सेवा की शर्तें",
    description:
      "जानें कि self-hosted RAG संरचना में डेटा कैसे संसाधित होता है और OpenRouter के माध्यम से inference कैसे किया जाता है।",
    privacyTab: "गोपनीयता नीति",
    termsTab: "सेवा की शर्तें",
    privacy: [
      {
        title: "1. पूरी तरह self-hosted और निजी संग्रहण",
        paragraphs: [
          "RAGReader एक open-source, पूरी तरह self-hosted Retrieval-Augmented Generation benchmark कार्यक्षेत्र है। अपलोड किए गए सभी दस्तावेज़, text chunks, vector-store embeddings, ground-truth चयन, मूल्यांकन परिणाम और उपयोगकर्ता खाते केवल आपके self-hosted Docker volumes और PostgreSQL database में रहते हैं।",
          "कोई third-party telemetry script, analytics tracker या व्यावसायिक data broker नहीं है। आपके अपलोड किए गए दस्तावेज़ और मूल्यांकन benchmarks का मुद्रीकरण, किराया या बाहरी third parties को प्रसारण नहीं किया जाता।",
        ],
      },
      {
        title: "2. OpenRouter के माध्यम से AI inference",
        paragraphs: [
          "कई foundation models का एक समान API interface से benchmark करने के लिए RAGReader अपने LLM generation अनुरोध OpenRouter के माध्यम से भेजता है।",
          "Benchmark query चलाने या deep analysis का अनुरोध करने पर:",
        ],
        bullets: [
          "उत्तर बनाने के लिए आवश्यक query text, rewritten prompt और retrieval से मिले खास context chunks ही OpenRouter को भेजे जाते हैं।",
          "आपकी पूरी document library, host system configuration और internal network parameters अलग रहते हैं।",
        ],
        links: [
          { href: "https://openrouter.ai/privacy", label: "OpenRouter गोपनीयता नीति →" },
          { href: "https://openrouter.ai/terms", label: "OpenRouter सेवा की शर्तें →" },
        ],
      },
      {
        title: "3. डेटा का रखरखाव और प्रबंधन",
        paragraphs: [
          "यह installation पूरी तरह self-hosted है, इसलिए संग्रहित दस्तावेज़ों और indexes पर आपका पूरा नियंत्रण है। दस्तावेज़ या मूल्यांकन रिकॉर्ड हटाने पर वे स्थानीय disk और vector indexes से तुरंत मिट जाते हैं।",
        ],
      },
      {
        title: "4. गोपनीयता संपर्क",
        paragraphs: ["डेटा प्रबंधन या गोपनीयता से जुड़े प्रश्नों के लिए संपर्क करें:"],
        contact: true,
      },
    ],
    terms: [
      {
        title: "1. शर्तों की स्वीकृति",
        paragraphs: [
          "RAGReader को host, access या model evaluation के लिए उपयोग करके आप इन सेवा शर्तों से सहमत होते हैं। RAGReader को document retrieval systems के शोध, benchmarking और मूल्यांकन के लिए बनाया गया है।",
        ],
      },
      {
        title: "2. मूल्यांकन मेट्रिक्स और AI आउटपुट सूचना",
        paragraphs: [
          "सभी benchmark scores, faithfulness ratings, answer relevance metrics और generated responses स्वचालित RAG pipelines द्वारा किए गए प्रयोगात्मक मूल्यांकन हैं।",
          "रखरखावकर्ता तथ्यात्मक पूर्णता या hallucination-मुक्त आउटपुट की गारंटी नहीं देते। महत्वपूर्ण अनुप्रयोगों में आउटपुट पर निर्भर होने से पहले source chunk citations की समीक्षा करें।",
        ],
      },
      {
        title: "3. OpenRouter के उपयोग नियमों का पालन",
        paragraphs: [
          "OpenRouter के माध्यम से generative AI models का उपयोग करते समय, उपयोगकर्ताओं को OpenRouter के स्वीकार्य उपयोग दिशानिर्देशों का पालन करना होगा:",
        ],
        links: [
          { href: "https://openrouter.ai/terms", label: "OpenRouter सेवा की शर्तें →" },
          { href: "https://openrouter.ai/privacy", label: "OpenRouter गोपनीयता नीति →" },
        ],
      },
      {
        title: "4. वारंटी अस्वीकरण",
        paragraphs: [
          "RAGReader MIT license के अंतर्गत बिना किसी वारंटी के “जैसा है” आधार पर दिया जाता है। किसी भी दावे, क्षति या अन्य दायित्व के लिए लेखक या योगदानकर्ता जिम्मेदार नहीं होंगे।",
        ],
      },
      {
        title: "5. शर्तों के लिए संपर्क",
        paragraphs: ["शर्तों और लाइसेंस से जुड़े प्रश्नों के लिए संपर्क करें:"],
        contact: true,
      },
    ],
    footer: "RAGReader · Self-hosted multi-pipeline RAG benchmark",
    educationalNote: "यह परियोजना शैक्षिक उद्देश्यों के लिए nevatal.id पर उपलब्ध है।",
    contactLabel: "संपर्क",
  },
};

const english: LegalContent = {
  breadcrumb: "Legal & Policies",
  heading: "Privacy Policy & Terms of Service",
  description:
    "Understand how data is processed in our self-hosted RAG architecture and how inference is executed via OpenRouter.",
  privacyTab: "Privacy Policy",
  termsTab: "Terms of Service",
  privacy: [
    {
      title: "1. 100% Self-Hosted & Private Storage",
      paragraphs: [
        "RAGReader is an open-source, fully self-hosted Retrieval-Augmented Generation benchmarking workbench. All uploaded documents, chunked text passages, vector store embeddings, ground truth selections, evaluation run results, and user accounts reside strictly within your self-hosted Docker volumes and PostgreSQL database.",
        "There are zero third-party telemetry scripts, analytics trackers, or commercial data brokers. Your uploaded documents and evaluation benchmarks are never monetized, rented, or transmitted to outside third parties.",
      ],
    },
    {
      title: "2. AI Inference via OpenRouter",
      paragraphs: [
        "RAGReader routes its LLM generation traffic through OpenRouter to allow benchmarking against multiple foundation models with a unified API interface.",
        "When you run a benchmark query or request deep analysis:",
      ],
      bullets: [
        "Only the query string, rewritten prompt, and specific retrieved context chunks needed to generate the answer are transmitted to OpenRouter.",
        "Your broader document library, host system configuration, and internal network parameters remain isolated.",
      ],
      links: [
        { href: "https://openrouter.ai/privacy", label: "OpenRouter Privacy Policy →" },
        { href: "https://openrouter.ai/terms", label: "OpenRouter Terms of Service →" },
      ],
    },
    {
      title: "3. Data Retention & Management",
      paragraphs: [
        "Because this installation is completely self-hosted, you maintain absolute control over all stored documents and indices. Deleting a document or purging evaluation records removes those records from the local disk and vector indices immediately.",
      ],
    },
    {
      title: "4. Privacy Contact",
      paragraphs: ["For questions regarding data handling or privacy practices, contact us at:"],
      contact: true,
    },
  ],
  terms: [
    {
      title: "1. Agreement to Terms",
      paragraphs: [
        "By hosting, accessing, or evaluating models with RAGReader, you agree to these Terms of Service. RAGReader is designed for research, benchmarking, and evaluating document retrieval systems.",
      ],
    },
    {
      title: "2. Evaluation Metrics & AI Output Notice",
      paragraphs: [
        "All benchmark scores, faithfulness ratings, answer relevancy metrics, and generated responses are experimental evaluations produced by automated RAG pipelines.",
        "Maintainers make no guarantee of factual perfection or zero-hallucination outputs. Users are advised to review source chunk citations before relying on outputs in mission-critical applications.",
      ],
    },
    {
      title: "3. OpenRouter Usage Compliance",
      paragraphs: [
        "When using generative AI models via OpenRouter, users must adhere to OpenRouter's acceptable use guidelines:",
      ],
      links: [
        { href: "https://openrouter.ai/terms", label: "OpenRouter Terms of Service →" },
        { href: "https://openrouter.ai/privacy", label: "OpenRouter Privacy Policy →" },
      ],
    },
    {
      title: "4. Disclaimer of Warranty",
      paragraphs: [
        "RAGReader is provided under the MIT license on an “AS IS” basis without warranties of any kind. In no event shall the authors or contributors be liable for any claim, damages, or other liability.",
      ],
    },
    {
      title: "5. Terms Contact",
      paragraphs: ["For questions regarding terms and licensing, reach out to:"],
      contact: true,
    },
  ],
  footer: "RAGReader · Self-Hosted Multi-Pipeline RAG Benchmark",
  educationalNote: "This project is under nevatal.id for educational purposes.",
  contactLabel: "Contact",
};

export function getLegalContent(locale: Locale): LegalContent {
  return locale === "en" ? english : translations[locale];
}
