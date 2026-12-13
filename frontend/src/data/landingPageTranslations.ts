import type { Locale } from "../i18n";

type TextRow = { title: string; body: string };

export interface LandingPageCopy {
  summary: TextRow[];
  contents: string[];
  upload: {
    title: string;
    intro: string;
    docsLink: string;
    introEnd: string;
    illustrative: string;
    query: string;
    exampleQuestion: string;
    generatedAnswer: string;
    exampleAnswer: string;
    contextChunks: string[];
    retrievedContext: string;
    metricsCaption: string;
    retrieval: string;
    answer: string;
    faithfulness: string;
    responseRelevance: string;
    factualCorrectness: string;
    unavailable: string;
    figureCaption: string;
    form: {
      fileLabel: string;
      fileTypes: string;
      remove: string;
      selected: string;
      urlLabel: string;
      textLabel: string;
      textPlaceholder: string;
      submit: string;
      submitting: string;
      emptyError: string;
      failure: string;
      errorCode: string;
    };
  };
  howItWorks: { lede: string; steps: TextRow[] };
  evaluation: {
    title: string;
    lede: string;
    datasetsTitle: string;
    datasetsBody: string;
    bootstrapTitle: string;
    bootstrapBody: string;
    badge: string;
    promoTitle: string;
    promoBody: string;
    link: string;
  };
  research: {
    title: string;
    lede: string;
    verificationTitle: string;
    verificationBody: string;
    synthesisTitle: string;
    synthesisBody: string;
  };
  models: {
    title: string;
    lede: string;
    sectionTitle: string;
    body: string;
    tableCaption: string;
    tableHeaders: string[];
    supportingTitle: string;
    supporting: TextRow[];
  };
  metrics: {
    title: string;
    lede: string;
    retrievalTitle: string;
    retrievalBodies: string[];
    answerTitle: string;
    answerMetricNames: string[];
    answerBodies: string[];
    retrievalNote: string;
    answerNote: string;
    noteLabel: string;
    finalNote: string;
  };
  groundTruth: {
    title: string;
    lede: string;
    poolTab: string;
    manualTab: string;
    poolDescription: string;
    poolDepth: string;
    manualDescription: string;
    manualBullets: string[];
    tableCaption: string;
    tableHeaders: string[];
    chunkStatuses: string[];
    chunkTexts: Record<string, string>;
    note: string;
  };
  configure: {
    title: string;
    lede: string;
    rows: TextRow[];
    fixedTitle: string;
    chunkingTitle: string;
    chunkingBody: string;
    rerankerTitle: string;
    rerankerBody: string;
  };
  benchmark: {
    title: string;
    lede: string;
    methodLabel: string;
    modelLabel: string;
    documentLabel: string;
    documentTitle: string;
    documentCategory: string;
    queryLabel: string;
    query: string;
    answerLabel: string;
    chunksLabel: string;
    scoresLabel: string;
    retrievalLabel: string;
    answerRagasLabel: string;
    answerNote: string;
    methodNotes: string[];
    sampleAnswers: string[];
    chunkTexts: Record<string, string>;
  };
  comparison: {
    title: string;
    lede: string;
    caption: string;
    headers: string[];
    markLabels: string[];
    features: TextRow[];
  };
  stack: { title: string; lede: string; rows: TextRow[] };
  quickstart: {
    title: string;
    lede: string;
    shell: string;
    copy: string;
    copied: string;
    commandComment: string;
    summary: string;
    readme: string;
  };
  faq: { title: string; items: TextRow[] };
  closing: {
    title: string;
    body: string;
    addDocument: string;
    walkthrough: string;
    courses: string;
  };
  footer: {
    tagline: string;
    onPage: string;
    resources: string;
    project: string;
    walkthrough: string;
    courses: string;
    readme: string;
    license: string;
    source: string;
    issues: string;
    chattyDesk: string;
    openRouter: string;
    projectPurpose: string;
    legalLine: string;
    privacy: string;
    terms: string;
    backToTop: string;
  };
}

const translations: Partial<Record<Locale, LandingPageCopy>> = {
  id: {
    summary: [
      { title: "Metode retrieval", body: "Dense, sparse (BM25), hybrid berbobot dan RRF dengan reranking cross-encoder / LLM." },
      { title: "Paket gratis tanpa biaya", body: "Embedding dan generasi gratis OpenRouter dengan failover acak otomatis antar-model." },
      { title: "Observabilitas RAG", body: "Waterfall latensi lengkap, asal kandidat, dan inspector “Mengapa jawaban ini?”." },
      { title: "Evaluation Lab", body: "Dataset uji acuan, eksperimen batch otomatis, dan interval kepercayaan bootstrap." },
      { title: "Platform riset", body: "Verifikasi klaim lintas dokumen, matriks perbandingan, dan sintesis laporan terstruktur." },
      { title: "Versi pipeline", body: "Versi konfigurasi immutable untuk benchmark yang dapat direproduksi pada berbagai dokumen." },
      { title: "Lisensi", body: "MIT; dapat di-host sendiri dengan Docker Compose." },
    ],
    contents: [
      "Cara kerja", "Metode retrieval", "Observabilitas dan trace RAG", "Evaluation Lab dan dataset",
      "Platform riset mendalam", "Model dan failover paket gratis", "Metrik evaluasi", "Ground truth",
      "Pengaturan tiap proses", "Contoh langsung", "Perbandingan dengan alat serupa", "Implementasi",
      "Jalankan sendiri", "Pertanyaan",
    ],
    upload: {
      title: "Tambahkan dokumen",
      intro: "PDF, Word atau file teks, URL halaman web, atau teks yang ditempel. Dokumen akan dibuka di workspace saat diproses, lalu siap dibaca dan ditanyai. Baru pertama kali?",
      docsLink: "Ikuti alur lengkap melalui tangkapan layar",
      introEnd: "terlebih dahulu.",
      illustrative: "Ilustrasi",
      query: "Pertanyaan",
      exampleQuestion: "Apa yang terjadi dalam Pertempuran Surabaya?",
      generatedAnswer: "Jawaban yang dihasilkan",
      exampleAnswer: "Pada November 1945, milisi Indonesia di Surabaya melawan pasukan Sekutu pimpinan Inggris. Pertempuran ini menimbulkan banyak korban dan diperingati setiap tahun sebagai Hari Pahlawan.",
      contextChunks: [
        "Pertempuran Surabaya terjadi pada November 1945 dan melibatkan milisi Indonesia yang melawan pasukan Sekutu pimpinan Inggris.",
        "Konflik ini menimbulkan banyak korban dan diperingati setiap tahun sebagai Hari Pahlawan di Indonesia.",
      ],
      retrievedContext: "Konteks yang ditemukan",
      metricsCaption: "Metrik yang dilaporkan untuk pipeline ini",
      retrieval: "Retrieval",
      answer: "Jawaban",
      faithfulness: "Kesetiaan pada sumber",
      responseRelevance: "Relevansi jawaban",
      factualCorrectness: "Ketepatan fakta (F1)",
      unavailable: "Belum tersedia",
      figureCaption: "Gambar 1. Contoh hasil retrieval. Skor jawaban Ragas belum dicatat untuk contoh ini; jalankan Deep Analysis untuk menghitungnya.",
      form: {
        fileLabel: "Unggah file",
        fileTypes: "(PDF, DOCX, TXT, MD · hingga 25 MB)",
        remove: "Hapus",
        selected: "Dipilih:",
        urlLabel: "Atau URL halaman web",
        textLabel: "Atau tempel teks",
        textPlaceholder: "Tempel konten Anda di sini…",
        submit: "Kirim",
        submitting: "Mengirim…",
        emptyError: "Unggah file, masukkan URL, atau tempel teks.",
        failure: "Gagal mengirim.",
        errorCode: "Kode error:",
      },
    },
    howItWorks: {
      lede: "Enam tahap dari dokumen mentah hingga sembilan pipeline yang dinilai. Semua proses dapat diperiksa.",
      steps: [
        { title: "Ingest dokumen", body: "Unggah PDF, masukkan URL halaman web, atau tempel teks." },
        { title: "Chunk berukuran tetap", body: "Chunk 512 karakter dengan overlap 50 karakter, diterapkan sekali saat ingest." },
        { title: "Indeks ganda", body: "Vektor nvidia/nemotron-3.5-embed-1b:free berdampingan dengan indeks sparse BM25." },
        { title: "Retrieval dan fusion", body: "Hybrid memakai reranking Ollama jarak jauh; pool kandidat atau modul RRF Hybrid opsional memakai Reciprocal Rank Fusion." },
        { title: "Eksekusi multi-model", body: "Setiap model terpilih menulis ulang kueri, melakukan retrieval, lalu menghasilkan jawaban melalui OpenRouter pada temperature 0." },
        { title: "Penilaian", body: "Precision@K, Recall@K, F1@K, serta faithfulness, relevansi jawaban, dan ketepatan fakta Ragas melalui OpenRouter." },
      ],
    },
    evaluation: {
      title: "Evaluation Lab dan dataset",
      lede: "Jangan berhenti pada satu kueri: kelola dataset uji berversi, jalankan eksperimen matriks batch di Celery, lalu bandingkan pipeline dengan ketelitian statistik.",
      datasetsTitle: "Dataset referensi acuan",
      datasetsBody: "Unggah set uji CSV atau JSON, atau pilih pertanyaan nyata dari percakapan workspace. Hash konten dan versi setiap dataset menjaga evaluasi tetap dapat direproduksi saat dokumen berubah.",
      bootstrapTitle: "Perbandingan bootstrap berpasangan",
      bootstrapBody: "Bandingkan 2–6 eksperimen sekaligus. Lihat margin menang/kalah, selisih terhadap baseline, interval kepercayaan bootstrap berpasangan 95%, latensi, dan biaya token.",
      badge: "Suite evaluasi AI",
      promoTitle: "Mencari benchmark model fondasi?",
      promoBody: "RagReader mengevaluasi retrieval dan kesetiaan dokumen. Untuk benchmark penalaran LLM (MMLU-Pro, GSM8K, HumanEval), distribusi latensi (P50/P95), dan harga token pada lebih dari 400 model, kunjungi lab pendamping kami,",
      link: "Lab Model ChattyDesk",
    },
    research: {
      title: "Platform riset mendalam",
      lede: "Agen latar belakang otonom menyelidiki, memeriksa silang, dan menyintesis informasi dari beberapa dokumen dalam workspace.",
      verificationTitle: "Verifikasi klaim",
      verificationBody: "Ajukan hipotesis atau pernyataan. Mesin mencari di semua dokumen, menemukan kutipan yang mendukung maupun menyangkal, lalu menghitung putusan objektif dan skor keyakinan berdasarkan sikap tiap kutipan.",
      synthesisTitle: "Sintesis lintas dokumen",
      synthesisBody: "Ajukan pertanyaan di pustaka multi-dokumen: buat matriks perbandingan berdasarkan dimensi pilihan, ekstrak data terstruktur bertipe, temukan pernyataan yang bertentangan, dan ekspor laporan Markdown.",
    },
    models: {
      title: "Model dan failover paket gratis",
      lede: "Tanpa biaya operasional di awal: gunakan model embedding dan generasi gratis OpenRouter dengan pengacakan lintas-model untuk menghadapi batas laju dan kuota.",
      sectionTitle: "Model generasi paket gratis",
      body: "Konfigurasi bawaan langsung menggunakan paket gratis OpenRouter. Jika model terkena batas laju (429) atau kehabisan kredit (402), klien mengacak 14 model cadangan gratis sebelum token pertama dikirim.",
      tableCaption: "Model generasi bawaan",
      tableHeaders: ["Model", "Penyedia", "Identifier"],
      supportingTitle: "Model pendukung dan embedding",
      supporting: [
        { title: "Embedding gratis", body: "Embedding vektor berkapasitas tinggi tanpa biaya, dengan failover otomatis antar-model embedding gratis kompatibel berdimensi 2048 (misalnya nvidia/nemotron-3-embed-1b:free)." },
        { title: "Pool cadangan gratis dinamis", body: "Failover acak otomatis ke 14 model gratis OpenRouter—Gemma 4, Nemotron 3.5/Nano/Ultra, Cohere North, Flint, Ling, Ernie, dan Particle—saat batas laju (429) atau kredit habis (402)." },
        { title: "Reranker lokal", body: "Cross-encoder yang membedakan Hybrid dari Dense + Sparse; berjalan lokal melalui Ollama." },
        { title: "Juri evaluasi", body: "Ragas menilai faithfulness, relevansi jawaban, dan ketepatan fakta." },
      ],
    },
    metrics: {
      title: "Metrik evaluasi",
      lede: "Kegagalan retrieval dan generasi berbeda, jadi keduanya dinilai terpisah. Pipeline dapat mengambil bukti dengan sempurna tetapi tetap menjawab buruk—dan metrik akan menunjukkannya.",
      retrievalTitle: "Kualitas retrieval",
      retrievalBodies: [
        "Proporsi chunk yang ditemukan pipeline dan termasuk dalam set ground truth.",
        "Proporsi chunk ground truth yang berhasil ditemukan pipeline.",
        "Rata-rata harmonik keduanya—satu angka untuk kualitas retrieval.",
      ],
      answerTitle: "Kualitas jawaban",
      answerMetricNames: ["Kesetiaan pada sumber", "Relevansi jawaban", "Ketepatan fakta (F1)"],
      answerBodies: [
        "Apakah setiap klaim jawaban didukung chunk yang ditemukan, atau ada yang dibuat-buat model?",
        "Ragas membuat pertanyaan dari jawaban, lalu membandingkan maknanya dengan pertanyaan asli menggunakan embedding jarak jauh.",
        "Ragas memeriksa klaim jawaban terhadap jawaban acuan dan menyeimbangkan presisi fakta dengan kelengkapan.",
      ],
      retrievalNote: "Dihitung dari irisan set ID chunk hasil retrieval dan ID chunk ground truth. Posisi dalam daftar tidak diberi nilai—tidak ada MRR atau nDCG di sini.",
      answerNote: "Ragas memakai juri OpenRouter dan embedding jarak jauh yang dipilih. Skor ditampilkan sebagai persentase. Input yang hilang atau evaluasi gagal ditandai tidak tersedia beserta alasannya.",
      noteLabel: "Catatan.",
      finalNote: "Metrik retrieval dibandingkan dengan chunk referensi. Ketepatan fakta memerlukan jawaban acuan. Faithfulness dan relevansi jawaban dapat dihitung tanpa acuan itu; faithfulness tetap membutuhkan bukti sumber.",
    },
    groundTruth: {
      title: "Ground truth dan konsensus",
      lede: "Metrik retrieval hanya sebaik set pembandingnya. RAGReader memperjelas pilihan tersebut dan menyimpannya bersama hasil—ditentukan manual atau lewat konsensus.",
      poolTab: "Pool kandidat (RRF)",
      manualTab: "Pilih manual",
      poolDescription: "Pool kandidat menjalankan retrieval Dense, Sparse, dan Hybrid secara paralel, lalu menggabungkan ketiga ranking agar chunk yang disepakati beberapa mesin naik ke posisi teratas.",
      poolDepth: "Kedalaman pool (bawaan 10)",
      manualDescription: "Periksa chunk dokumen satu per satu dan tandai yang memuat jawaban. Lebih lambat dan mengukur penilaian Anda, tetapi retriever tidak ikut menentukan targetnya sendiri.",
      manualBullets: ["Menghilangkan bias algoritmik dari set referensi.", "Memungkinkan pakar menetapkan standar relevansi yang lebih ketat."],
      tableCaption: "Tabel 2. Ranking kandidat gabungan untuk contoh kueri. Baris di bawah batas pool tidak disertakan dalam ground truth.",
      tableHeaders: ["Chunk", "Ditemukan oleh", "RRF"],
      chunkStatuses: ["Ground truth #1", "Ground truth #2", "Ground truth #3", "Dikecualikan (peringkat > K)"],
      chunkTexts: {
        chunk_102: "Pertempuran Surabaya terjadi pada November 1945 setelah Brigadir A. W. S. Mallaby tewas.",
        chunk_105: "Milisi pro-kemerdekaan Indonesia dengan gigih melawan pasukan militer Sekutu Inggris dan India.",
        chunk_109: "Banyaknya korban menjadikan Surabaya simbol nasional yang diperingati sebagai Hari Pahlawan setiap 10 November.",
        chunk_118: "Surabaya merupakan pusat industri utama di Jawa Timur dengan pelabuhan strategis selama Perang Dunia II.",
      },
      note: "Pooling menilai retriever berdasarkan konsensus yang turut mereka bentuk; secara struktur, Hybrid lebih dekat dengan konsensus daripada Dense atau Sparse. Anggap Precision@K dan Recall@K hasil pooling sebagai kesepakatan dengan konsensus, bukan ground truth berlabel manual.",
    },
    configure: {
      title: "Pengaturan yang dapat diubah tiap proses",
      lede: "Sidebar Deep Analysis mempersempit matriks sebelum dijalankan. Pilihan disimpan pada batch agar setiap hasil mencatat konfigurasi pembuatnya.",
      rows: [
        { title: "Metode retrieval", body: "Subset apa pun dari Dense, Sparse, Hybrid." },
        { title: "Model", body: "Model apa pun yang tersedia di OpenRouter; tiga model bawaan telah dipilih." },
        { title: "Kedalaman retrieval (Top-K)", body: "1–20, bawaan 5—nilai K yang sama dengan Precision@K." },
        { title: "Ground truth", body: "Pemilihan manual atau pool kandidat." },
        { title: "Kedalaman pool", body: "1–50, bawaan 10—sengaja lebih besar daripada Top-K." },
      ],
      fixedTitle: "Sengaja tidak dapat diubah per proses",
      chunkingTitle: "Chunking",
      chunkingBody: "Diterapkan sekali saat ingest (chunk tetap 512 karakter, overlap 50 karakter). Mengubahnya akan memecah ulang dokumen dan mengganti semua chunk tersimpan beserta ground truth yang melekat. Unggah ulang untuk memakai chunking berbeda.",
      rerankerTitle: "Reranker Hybrid",
      rerankerBody: "Cross-encoder adalah satu-satunya pembeda Hybrid dari Dense + Sparse. Jika dimatikan, Hybrid menjadi fusion RRF yang sama dengan pool kandidat, sehingga proses akan dinilai terhadap algoritmanya sendiri.",
    },
    benchmark: {
      title: "Contoh langsung",
      lede: "Periksa contoh hasil retrieval dan jawaban untuk tiap metode dan model. Jalankan analisis pada dokumen Anda untuk menghitung tiga metrik jawaban Ragas.",
      methodLabel: "Metode retrieval",
      modelLabel: "Model generasi",
      documentLabel: "Dokumen",
      documentTitle: "Pertempuran Surabaya (1945)",
      documentCategory: "Dokumen sejarah",
      queryLabel: "Pertanyaan",
      query: "Apa penyebab Pertempuran Surabaya dan bagaimana peringatannya?",
      answerLabel: "Jawaban yang dihasilkan",
      chunksLabel: "Chunk yang ditemukan",
      scoresLabel: "Skor",
      retrievalLabel: "Retrieval",
      answerRagasLabel: "Jawaban · Ragas",
      answerNote: "Skor jawaban Ragas tidak dicatat untuk contoh ini. Jalankan Deep Analysis pada dokumen Anda untuk menghitungnya.",
      methodNotes: ["Kemiripan kosinus antar-embedding", "Skor kata kunci BM25", "Keduanya, diurutkan ulang oleh cross-encoder"],
      sampleAnswers: [
        "Pertempuran Surabaya pada November 1945 dimulai setelah ketegangan meningkat menyusul tewasnya Brigadir A. W. S. Mallaby. Milisi Indonesia melawan pasukan pimpinan Inggris, menimbulkan banyak korban. Peristiwa ini diperingati setiap tahun sebagai Hari Pahlawan.",
        "Pasukan kemerdekaan Indonesia menghadapi Sekutu di Surabaya setelah Brigadir Mallaby tewas pada akhir 1945. Perlawanan sengit menjadi titik penting kedaulatan nasional dan diperingati setiap 10 November sebagai Hari Pahlawan.",
        "Pertempuran meletus pada November 1945 setelah Brigadir Mallaby tewas. Milisi Indonesia melawan Sekutu dengan gigih; Surabaya menjadi peristiwa penting yang kini diperingati sebagai Hari Pahlawan.",
        "Pencocokan kata kunci BM25 menemukan chunk yang menyebut Surabaya, Brigadir Mallaby, dan 10 November. Bentrokan itu menimbulkan banyak korban dan kemudian diperingati sebagai Hari Pahlawan.",
        "Pencarian kata kunci mencocokkan istilah Mallaby dan Surabaya. Pertempuran pada November 1945 itu diperingati di seluruh Indonesia sebagai Hari Pahlawan.",
        "Sparse BM25 menemukan catatan sejarah dengan nama yang sama persis. Kematian Brigadir Mallaby memicu konflik yang kini dikenang sebagai Hari Pahlawan setiap 10 November.",
        "Retrieval Hybrid menggabungkan kemiripan semantik vektor dengan pencocokan BM25, lalu memakai cross-encoder untuk reranking. Kematian Brigadir A. W. S. Mallaby memicu pertempuran November 1945 dan peringatan Hari Pahlawan pada 10 November.",
        "Cross-encoder menggabungkan vektor Dense dan kata kunci BM25 sehingga Gemini mendapat konteks lengkap. Kematian Brigadir Mallaby memicu perlawanan sengit di Surabaya yang diperingati setiap 10 November sebagai Hari Pahlawan.",
        "Dengan reranking cross-encoder MS-MARCO, Claude Haiku 4.5 menerima semua chunk ground truth utama. Kematian Brigadir Mallaby memicu pertempuran yang menjadi momen penting kemerdekaan nasional dan diperingati sebagai Hari Pahlawan.",
      ],
      chunkTexts: {
        "1": "Pertempuran Surabaya terjadi pada November 1945 setelah ketegangan dan tewasnya Brigadir Inggris A. W. S. Mallaby.",
        "2": "Pejuang dan milisi pro-kemerdekaan Indonesia melawan pasukan Sekutu Inggris dan India dalam pertempuran kota yang sengit.",
        "3": "Pertempuran menimbulkan banyak korban dan menjadi simbol perlawanan nasional, diperingati setiap 10 November sebagai Hari Pahlawan.",
        "5": "Surabaya adalah pusat industri utama di Jawa Timur dengan fasilitas pelabuhan strategis selama Perang Dunia II.",
      },
    },
    comparison: {
      title: "Perbandingan dengan alat serupa",
      lede: "Perbedaan RAGReader dari vector store biasa dan alat chat dokumen umum.",
      caption: "Tabel 1. ✓ didukung · ○ sebagian · — tidak didukung.",
      headers: ["Kemampuan", "RAGReader", "Vector RAG", "Chat dokumen"],
      markLabels: ["Ya", "Sebagian", "Tidak"],
      features: [
        { title: "Matriks evaluasi sembilan pipeline", body: "Tiga metode retrieval × tiga model dalam satu proses." },
        { title: "Pencarian kata kunci BM25 sparse", body: "Istilah, nama, dan identifier persis tetap dapat ditemukan." },
        { title: "Observabilitas dan trace RAG lengkap", body: "Waterfall latensi per span dan inspector kandidat “Mengapa jawaban ini?”." },
        { title: "Evaluation Lab dan dataset acuan", body: "Dataset khusus, eksperimen batch otomatis, dan CI bootstrap." },
        { title: "Platform riset mendalam", body: "Verifikasi klaim lintas dokumen, matriks perbandingan, dan sintesis otomatis." },
        { title: "Paket gratis OpenRouter dan failover acak", body: "Operasi tanpa biaya dengan failover otomatis antar-model embedding dan AI gratis." },
        { title: "Reranking cross-encoder", body: "ms-marco-MiniLM menilai setiap kandidat terhadap kueri." },
        { title: "Ground truth gabungan (RRF)", body: "Set referensi konsensus dibentuk dari semua retriever." },
        { title: "Metrik retrieval dan jawaban", body: "Precision@K, Recall@K, F1@K, dan evaluasi jawaban Ragas." },
        { title: "Hasil streaming", body: "Setiap pipeline dilaporkan saat selesai melalui WebSocket." },
        { title: "Satu kunci API", body: "OpenRouter melayani semua LLM dan embedding." },
        { title: "Dapat di-host sendiri", body: "Lisensi MIT, satu file Docker Compose." },
      ],
    },
    stack: {
      title: "Implementasi",
      lede: "Tanpa layanan tersembunyi: seluruh sistem berjalan dengan satu file Docker Compose dan satu kunci OpenRouter.",
      rows: [
        { title: "OpenRouter Free Tier", body: "Embedding dan generasi tanpa biaya dengan failover acak 14 model." },
        { title: "Django + DRF", body: "REST API, penyimpanan workspace, dan autentikasi." },
        { title: "Channels + Daphne", body: "Streaming WebSocket untuk hasil analisis dan pembaruan langsung." },
        { title: "Celery + Redis", body: "Indeks dokumen, eksperimen evaluasi, dan riset berjalan di latar belakang." },
        { title: "PostgreSQL", body: "Workspace, dokumen, chunk, versi pipeline, proses, dan dataset." },
        { title: "rank-bm25 + NLTK", body: "Retrieval kata kunci sparse dan tokenisasi." },
        { title: "Ollama", body: "Reranking cross-encoder dan embedding lokal." },
        { title: "Evaluation Lab", body: "Dataset acuan, eksperimen matriks batch, dan CI bootstrap berpasangan." },
        { title: "Mesin riset", body: "Verifikasi klaim multi-dokumen, sintesis, dan audit sitasi." },
        { title: "Tracer observabilitas", body: "Waterfall latensi per span, pelacakan asal, dan Why-This-Answer." },
        { title: "React + Vite + Tailwind", body: "Antarmuka responsif bergaya akademis." },
      ],
    },
    quickstart: {
      title: "Jalankan sendiri",
      lede: "Klon repositori, tambahkan kunci OpenRouter, lalu jalankan Docker Compose.",
      shell: "Shell",
      copy: "Salin",
      copied: "Tersalin",
      commandComment: "# tambahkan OPENROUTER_API_KEY Anda",
      summary: "Seluruh stack berjalan di Docker. Berlisensi MIT.",
      readme: "README",
    },
    faq: {
      title: "Pertanyaan",
      items: [
        { title: "Apa sebenarnya yang dilakukan RAGReader?", body: "Tambahkan dokumen ke workspace, ajukan pertanyaan, lalu dapatkan jawaban streaming dengan sitasi ke teks sumber yang tepat. Anda dapat melacak latensi dan asal retrieval (“Mengapa jawaban ini?”), membandingkan sembilan pipeline di Deep Analysis, menjalankan benchmark batch di Evaluation Lab, atau memulai tugas Deep Research lintas dokumen." },
        { title: "Bagaimana paket model gratis dan pengacakannya bekerja?", body: "Secara bawaan, RAGReader memakai model gratis OpenRouter untuk embedding dan generasi jawaban. Jika model terkena batas laju (429) atau lonjakan beban, mesin mengacak dan beralih di antara 14 model gratis sebelum streaming dimulai agar layanan tetap tersedia tanpa biaya." },
        { title: "Apa itu Evaluation Lab?", body: "Unggah dataset acuan CSV/JSON, susun kueri uji dari percakapan, lalu jalankan eksperimen batch otomatis. Lab menilai retrieval dan generasi, serta membandingkan proses berdampingan dengan interval kepercayaan bootstrap berpasangan." },
        { title: "Apa fungsi platform Deep Research?", body: "Tab Research menjalankan investigasi multi-dokumen di latar belakang: memeriksa klaim terhadap bukti, menghitung keyakinan dan sikap tiap kutipan, menyintesis banyak makalah, membuat matriks perbandingan, mengekstrak data terstruktur, dan menyusun laporan Markdown dengan sitasi yang dapat diverifikasi." },
        { title: "Bagaimana observabilitas RAG dan “Mengapa jawaban ini?” bekerja?", body: "Setiap giliran chat mencatat trace dengan batas yang jelas: penulisan ulang kueri, embedding, cache indeks, kandidat pencarian, dan latensi generasi. Inspector menampilkan waterfall lengkap, distribusi skor kandidat Dense/BM25, serta alasan passage dipilih atau dibuang." },
        { title: "Apa yang dapat saya unggah?", body: "PDF, Word (DOCX), teks biasa atau Markdown hingga 25 MB, URL halaman web yang diambil dan dibersihkan di server, atau teks yang ditempel. Setiap sumber menjadi dokumen workspace dan diindeks di latar belakang." },
        { title: "Apakah saya memerlukan kunci API sendiri?", body: "Tidak untuk aplikasi yang di-host—aplikasi memakai paket gratis OpenRouter dengan pengacakan multi-model otomatis. Jika di-host sendiri, satu OPENROUTER_API_KEY mencakup generasi, embedding gratis, dan juri evaluasi." },
        { title: "Apakah ini open source?", body: "Ya. Berlisensi MIT, tersedia di GitHub, dan dapat di-host sendiri dengan Docker Compose." },
      ],
    },
    closing: {
      title: "Coba pada dokumen yang penting bagi Anda",
      body: "Perbandingan hanya berguna pada konten Anda sendiri—itulah tujuannya. Tambahkan sumber dan jawaban pertama akan tersedia dalam beberapa detik.",
      addDocument: "Tambahkan dokumen",
      walkthrough: "Baca panduan",
      courses: "Ikuti kursus RAG",
    },
    footer: {
      tagline: "Tanya jawab dokumen yang menunjukkan prosesnya: setiap metode retrieval, model, dan skor berdampingan.",
      onPage: "Di halaman ini",
      resources: "Sumber",
      project: "Proyek",
      walkthrough: "Panduan penggunaan",
      courses: "Kursus RAG",
      readme: "README",
      license: "Lisensi MIT",
      source: "Kode di GitHub",
      issues: "Pelacak masalah",
      chattyDesk: "ChattyDesk (Lab Model)",
      openRouter: "OpenRouter",
      projectPurpose: "Proyek ini berada di nevatal.id untuk tujuan pendidikan.",
      legalLine: "© {year} RAGReader · Open source berlisensi MIT · Workspace RAG yang dapat di-host sendiri",
      privacy: "Kebijakan Privasi",
      terms: "Ketentuan Layanan",
      backToTop: "↑ Kembali ke atas",
    },
  },
  "zh-CN": {
    summary: [
      { title: "检索方法", body: "密集、稀疏（BM25）、加权混合，以及带 cross-encoder / LLM 重排序的 RRF。" },
      { title: "免费使用", body: "OpenRouter 免费嵌入与生成，并自动随机切换多个模型。" },
      { title: "RAG 可观测性", body: "完整延迟瀑布图、候选来源，以及“为什么是这个回答？”检查器。" },
      { title: "Evaluation Lab", body: "黄金测试集、自动批量实验和 bootstrap 置信区间。" },
      { title: "研究平台", body: "跨文档核验主张、比较矩阵和结构化报告综合。" },
      { title: "流程版本管理", body: "不可变配置版本，让跨文档基准测试可复现。" },
      { title: "许可", body: "MIT 许可，可用 Docker Compose 自托管。" },
    ],
    contents: [
      "工作原理", "检索方法", "RAG 可观测性与执行轨迹", "评估实验室与数据集",
      "深度研究平台", "模型与免费额度切换", "评估指标", "真实依据",
      "每次运行可调整的设置", "实际示例", "与相关工具的比较", "实现方式",
      "自行运行", "常见问题",
    ],
    upload: {
      title: "添加文档",
      intro: "PDF、Word 或文本文件、网页 URL，也可以粘贴文本。处理期间文档会在工作区打开，完成后即可阅读和提问。第一次使用？",
      docsLink: "先通过截图了解完整流程",
      introEnd: "。",
      illustrative: "示意",
      query: "问题",
      exampleQuestion: "泗水战役发生了什么？",
      generatedAnswer: "生成的回答",
      exampleAnswer: "1945 年 11 月，泗水的印度尼西亚民兵与英国领导的盟军交战。战斗造成重大伤亡，如今每年都会纪念为英雄日。",
      contextChunks: [
        "泗水战役发生于 1945 年 11 月，印度尼西亚民兵抵抗英国领导的盟军。",
        "冲突造成重大伤亡，如今每年在印度尼西亚纪念为英雄日。",
      ],
      retrievedContext: "检索到的上下文",
      metricsCaption: "此流程报告的指标",
      retrieval: "检索",
      answer: "回答",
      faithfulness: "忠实度",
      responseRelevance: "回答相关性",
      factualCorrectness: "事实正确性（F1）",
      unavailable: "暂无数据",
      figureCaption: "图 1. 检索结果示例。此示例尚未记录 Ragas 回答评分；运行深度分析即可计算。",
      form: {
        fileLabel: "上传文件",
        fileTypes: "（PDF、DOCX、TXT、MD · 最大 25 MB）",
        remove: "移除",
        selected: "已选择：",
        urlLabel: "或输入网页 URL",
        textLabel: "或粘贴文本",
        textPlaceholder: "在此粘贴内容…",
        submit: "提交",
        submitting: "正在提交…",
        emptyError: "请上传文件、输入 URL 或粘贴文本。",
        failure: "提交失败。",
        errorCode: "错误代码：",
      },
    },
    howItWorks: {
      lede: "从原始文档到九种评分流程，共六个阶段。每一步都可以检查。",
      steps: [
        { title: "文档导入", body: "上传 PDF、输入网页 URL，或直接粘贴文本。" },
        { title: "固定大小分块", body: "导入时一次性切分为 512 字符的块，重叠 50 字符。" },
        { title: "双重索引", body: "nvidia/nemotron-3.5-embed-1b:free 向量与 BM25 稀疏索引并行。" },
        { title: "检索与融合", body: "混合检索使用远程 Ollama 重排序；候选池或可选的 RRF Hybrid 模块使用 reciprocal rank fusion。" },
        { title: "多模型执行", body: "每个所选模型都会改写问题、检索并通过 OpenRouter 以 temperature 0 生成回答。" },
        { title: "评分", body: "通过 OpenRouter 计算 Precision@K、Recall@K、F1@K，以及 Ragas 忠实度、回答相关性和事实正确性。" },
      ],
    },
    evaluation: {
      title: "评估实验室与数据集",
      lede: "不只测试单个问题：维护带版本的数据集，在 Celery 中运行批量矩阵实验，并以统计方法严谨地比较流程。",
      datasetsTitle: "黄金参考数据集",
      datasetsBody: "上传 CSV 或 JSON 测试集，也可以从工作区对话中整理真实问题。每个数据集都经过内容哈希并带有版本，确保文档更新后评估仍可复现。",
      bootstrapTitle: "配对 Bootstrap 比较",
      bootstrapBody: "同时比较 2–6 个实验，查看胜负差距、相对基线指标变化、95% 配对 bootstrap 置信区间，以及延迟和 token 成本权衡。",
      badge: "AI 评估套件",
      promoTitle: "需要基础模型基准测试？",
      promoBody: "RagReader 评估检索和文档忠实度。若要比较 400 多个模型的 LLM 推理（MMLU-Pro、GSM8K、HumanEval）、延迟分布（P50/P95）和 token 定价，请访问我们的配套实验室",
      link: "ChattyDesk 模型实验室",
    },
    research: {
      title: "深度研究平台",
      lede: "后台自主代理会调查、交叉核验并综合工作区多个文档中的信息。",
      verificationTitle: "主张核验",
      verificationBody: "提交假设或陈述。引擎会搜索所有文档，找出支持和反驳的段落，并依据引用立场计算客观结论和置信度。",
      synthesisTitle: "跨文档综合",
      synthesisBody: "跨多个文档提问：按自定义维度生成比较矩阵、提取带类型的结构化字段、发现相互矛盾的陈述，并导出完整 Markdown 报告。",
    },
    models: {
      title: "模型与免费额度切换",
      lede: "开箱即可零运营成本：使用 OpenRouter 免费嵌入和生成模型，并在模型间动态切换以应对限流和额度问题。",
      sectionTitle: "免费额度与生成模型",
      body: "默认配置直接连接 OpenRouter 免费额度。模型遇到限流（429）或额度耗尽（402）时，客户端会在首个 token 输出前，从 14 个免费备用模型中动态随机切换。",
      tableCaption: "默认生成模型",
      tableHeaders: ["模型", "提供方", "标识符"],
      supportingTitle: "辅助模型与嵌入模型",
      supporting: [
        { title: "免费嵌入", body: "免费提供高容量向量嵌入，并在兼容的 2048 维免费嵌入模型间自动切换（例如 nvidia/nemotron-3-embed-1b:free）。" },
        { title: "动态免费备用池", body: "遇到限流（429）或额度耗尽（402）时，自动随机切换至 14 个 OpenRouter 免费模型，包括 Gemma 4、Nemotron 3.5/Nano/Ultra、Cohere North、Flint、Ling、Ernie 和 Particle。" },
        { title: "本地重排序器", body: "这是区分 Hybrid 与 Dense + Sparse 的 cross-encoder，通过 Ollama 在本地运行。" },
        { title: "评估裁判模型", body: "Ragas 评估忠实度、回答相关性和事实正确性。" },
      ],
    },
    metrics: {
      title: "评估指标",
      lede: "检索和生成会以不同方式失败，因此分别评分。流程可能检索完美却回答糟糕，指标会揭示这一点。",
      retrievalTitle: "检索质量",
      retrievalBodies: [
        "该流程检索到的文本块中，属于真实依据集合的比例。",
        "真实依据集合中的文本块，有多少被该流程检索到。",
        "两者的调和平均值——用一个数字概括检索质量。",
      ],
      answerTitle: "回答质量",
      answerMetricNames: ["忠实度", "回答相关性", "事实正确性（F1）"],
      answerBodies: [
        "回答中的每项主张是否得到检索文本块支持，还是有内容由模型编造？",
        "Ragas 根据回答生成问题，再用远程嵌入比较这些问题与原始问题的含义。",
        "Ragas 将回答主张与预期答案核对，兼顾事实精确度和完整性。",
      ],
      retrievalNote: "通过检索到的文本块 ID 与真实依据文本块 ID 的集合重叠计算。不奖励结果列表中的位置，因此这里没有 MRR 或 nDCG。",
      answerNote: "Ragas 使用所选 OpenRouter 裁判模型和远程嵌入。分数以百分比显示；缺少输入或评估失败时会显示不可用及原因。",
      noteLabel: "说明。",
      finalNote: "检索指标与参考文本块比较。事实正确性需要预期答案；忠实度和回答相关性可不依赖该答案，但忠实度仍需要来源证据。",
    },
    groundTruth: {
      title: "真实依据与共识",
      lede: "检索指标取决于评分集合的质量，因此 RAGReader 会明确记录每次运行使用的依据：人工选择或候选共识。",
      poolTab: "候选池（RRF）",
      manualTab: "手动选择",
      poolDescription: "候选池并行查询 Dense、Sparse 和 Hybrid 检索，再合并三个排名，让多个独立引擎共同找到的文本块排在前面。",
      poolDepth: "候选池深度（默认 10）",
      manualDescription: "逐块检查文档并勾选包含答案的部分。速度较慢，衡量的是您的判断，但不会让检索器参与定义自己的目标。",
      manualBullets: ["消除参考集合中的算法偏差。", "让领域专家设定更严格的相关性标准。"],
      tableCaption: "表 2. 示例问题的融合候选排名。低于候选池截断位置的行不纳入真实依据集合。",
      tableHeaders: ["文本块", "检索来源", "RRF"],
      chunkStatuses: ["真实依据 #1", "真实依据 #2", "真实依据 #3", "已排除（排名 > K）"],
      chunkTexts: {
        chunk_102: "泗水战役发生于 1945 年 11 月，起因之一是 A. W. S. Mallaby 准将身亡。",
        chunk_105: "印度尼西亚独立派民兵激烈抵抗英国和印度盟军部队。",
        chunk_109: "战役造成重大伤亡，使泗水成为民族象征；每年 11 月 10 日纪念英雄日。",
        chunk_118: "第二次世界大战期间，泗水是东爪哇的重要工业中心，拥有战略港口设施。",
      },
      note: "候选池用检索器共同形成的共识来评估它们；Hybrid 在结构上比 Dense 或 Sparse 更接近该共识。池化 Precision@K 和 Recall@K 表示与共识一致，不等同于人工标注的真实依据。",
    },
    configure: {
      title: "每次运行可调整的设置",
      lede: "Deep Analysis 侧栏会在运行前缩小矩阵范围，并将选择保存到批次中，让每项结果都记录其配置。",
      rows: [
        { title: "检索方法", body: "可选择 Dense、Sparse、Hybrid 的任意子集。" },
        { title: "模型", body: "可使用 OpenRouter 提供的任意模型；默认已选中三个。" },
        { title: "检索深度（Top-K）", body: "1–20，默认 5，与 Precision@K 中的 K 相同。" },
        { title: "真实依据", body: "手动选择或候选池。" },
        { title: "候选池深度", body: "1–50，默认 10，特意设置得高于 Top-K。" },
      ],
      fixedTitle: "每次运行中刻意保持固定",
      chunkingTitle: "分块",
      chunkingBody: "导入时只执行一次（固定 512 字符，重叠 50 字符）。更改会重新分块并替换所有已存储文本块及其真实依据。要使用不同分块方式，请重新上传。",
      rerankerTitle: "Hybrid 重排序器",
      rerankerBody: "Cross-encoder 是 Hybrid 与 Dense + Sparse 之间唯一的区别。关闭它后，Hybrid 就会变成候选池使用的同一种 RRF 融合，导致流程用自己的算法作为评分目标。",
    },
    benchmark: {
      title: "实际示例",
      lede: "查看不同方法和模型的示例检索结果与回答。运行自己的分析即可计算三项 Ragas 回答指标。",
      methodLabel: "检索方法",
      modelLabel: "生成模型",
      documentLabel: "文档",
      documentTitle: "泗水战役（1945）",
      documentCategory: "历史文档",
      queryLabel: "问题",
      query: "泗水战役因何爆发，又如何纪念？",
      answerLabel: "生成的回答",
      chunksLabel: "检索到的文本块",
      scoresLabel: "评分",
      retrievalLabel: "检索",
      answerRagasLabel: "回答 · Ragas",
      answerNote: "此示例未记录 Ragas 回答分数。请对自己的文档运行深度分析以计算。",
      methodNotes: ["嵌入向量的余弦相似度", "BM25 关键词评分", "Dense 与 Sparse 结果经 cross-encoder 重排序"],
      sampleAnswers: [
        "1945 年 11 月，在 A. W. S. Mallaby 准将遇害、紧张局势升级后，泗水战役爆发。印度尼西亚民兵与英国领导的部队交战，造成重大伤亡。如今每年都会纪念英雄日。",
        "1945 年末 Mallaby 准将身亡后，印度尼西亚独立力量在泗水与盟军交战。这场激烈抵抗成为国家主权的重要转折，并于每年 11 月 10 日作为英雄日纪念。",
        "1945 年 11 月，Mallaby 准将身亡后战斗爆发。印度尼西亚民兵顽强抵抗盟军，泗水因此成为重要历史事件，并被纪念为国家英雄日。",
        "BM25 关键词匹配找到了提及 Surabaya、Mallaby 准将和 11 月 10 日的文本块。这场冲突造成大量伤亡，后来成为英雄日纪念活动。",
        "关键词搜索匹配到 Mallaby 和 Surabaya 等精确词语。1945 年 11 月的战斗如今在印度尼西亚各地作为英雄日纪念。",
        "Sparse BM25 找到含有确切人名的历史记录。Mallaby 准将身亡引发冲突，如今每年 11 月 10 日以英雄日纪念。",
        "Hybrid 检索将向量语义相似度与 BM25 关键词匹配结合，再由 cross-encoder 重排序。Mallaby 准将身亡引发 1945 年 11 月的战斗，相关纪念日为 11 月 10 日的英雄日。",
        "Cross-encoder 融合 Dense 向量和 BM25 关键词，为 Gemini 提供完整上下文。Mallaby 准将遇害引发泗水激烈抵抗，每年 11 月 10 日作为英雄日纪念。",
        "MS-MARCO cross-encoder 重排序让 Claude Haiku 4.5 获得了所有关键真实依据文本块。Mallaby 准将身亡引发这场战斗，成为民族独立的重要时刻，并以英雄日纪念。",
      ],
      chunkTexts: {
        "1": "泗水战役发生于 1945 年 11 月，事前局势紧张，英国准将 A. W. S. Mallaby 身亡。",
        "2": "印度尼西亚独立派战士和民兵在激烈的城市战斗中抵抗英国和印度盟军。",
        "3": "冲突造成重大伤亡，成为民族抵抗象征，每年 11 月 10 日作为英雄日纪念。",
        "5": "第二次世界大战期间，泗水是东爪哇的重要工业中心，拥有战略港口设施。",
      },
    },
    comparison: {
      title: "与相关工具的比较",
      lede: "了解 RAGReader 与普通向量存储和通用文档聊天工具的区别。",
      caption: "表 1. ✓ 支持 · ○ 部分支持 · — 不支持。",
      headers: ["功能", "RAGReader", "向量 RAG", "文档聊天"],
      markLabels: ["支持", "部分支持", "不支持"],
      features: [
        { title: "九流程评估矩阵", body: "一次运行组合三种检索方法与三种模型。" },
        { title: "Sparse BM25 关键词搜索", body: "精确术语、名称和标识符仍可检索到。" },
        { title: "完整 RAG 可观测性与追踪", body: "逐跨度延迟瀑布图和“为什么是这个回答？”候选检查器。" },
        { title: "评估实验室与黄金数据集", body: "自定义测试集、自动批量实验和 bootstrap 置信区间。" },
        { title: "深度研究平台", body: "跨文档核验主张、生成比较矩阵并自动综合。" },
        { title: "OpenRouter 免费额度与随机切换", body: "自动在免费嵌入和 AI 模型间切换，实现零成本运行。" },
        { title: "Cross-encoder 重排序", body: "ms-marco-MiniLM 会根据问题为每个候选评分。" },
        { title: "池化真实依据（RRF）", body: "由所有检索器共同形成的共识参考集合。" },
        { title: "检索和回答指标", body: "Precision@K、Recall@K、F1@K 和 Ragas 回答评估。" },
        { title: "流式结果", body: "每个流程完成后通过 WebSocket 实时报告。" },
        { title: "单一 API 密钥", body: "OpenRouter 提供所有 LLM 和嵌入服务。" },
        { title: "支持自托管", body: "MIT 许可，只需一个 Docker Compose 文件。" },
      ],
    },
    stack: {
      title: "实现方式",
      lede: "没有隐藏服务：整个系统只需一个 Docker Compose 文件和一个 OpenRouter 密钥。",
      rows: [
        { title: "OpenRouter 免费额度", body: "免费嵌入和生成，支持 14 个模型随机切换。" },
        { title: "Django + DRF", body: "REST API、工作区持久化和身份验证。" },
        { title: "Channels + Daphne", body: "通过 WebSocket 流式传输分析结果和实时更新。" },
        { title: "Celery + Redis", body: "在后台建立文档索引、运行评估实验和研究任务。" },
        { title: "PostgreSQL", body: "存储工作区、文档、文本块、流程版本、运行记录和数据集。" },
        { title: "rank-bm25 + NLTK", body: "稀疏关键词检索和分词。" },
        { title: "Ollama", body: "本地 cross-encoder 和嵌入重排序。" },
        { title: "Evaluation Lab", body: "黄金数据集、批量矩阵实验和配对 bootstrap 置信区间。" },
        { title: "研究引擎", body: "多文档主张核验、综合分析和引用审计。" },
        { title: "可观测性追踪器", body: "逐跨度延迟瀑布图、来源追踪和 Why-This-Answer。" },
        { title: "React + Vite + Tailwind", body: "快速、学术风格的响应式界面。" },
      ],
    },
    quickstart: {
      title: "自行运行",
      lede: "克隆仓库，添加 OpenRouter 密钥，然后启动 Docker Compose。",
      shell: "Shell",
      copy: "复制",
      copied: "已复制",
      commandComment: "# 添加您的 OPENROUTER_API_KEY",
      summary: "完整服务栈在 Docker 中运行，采用 MIT 许可。",
      readme: "README",
    },
    faq: {
      title: "常见问题",
      items: [
        { title: "RAGReader 实际上能做什么？", body: "将文档添加到工作区并提问，即可获得带引用的流式回答，引用会链接到精确的来源文本。您还可以追踪检索延迟和来源（“为什么是这个回答？”）、在 Deep Analysis 中比较九种流程、在 Evaluation Lab 运行批量基准测试，或启动跨文档 Deep Research 任务。" },
        { title: "免费模型额度和随机切换如何运作？", body: "RAGReader 默认使用 OpenRouter 免费模型进行嵌入和回答生成。若遇到限流（429）或临时负载高峰，动态引擎会在开始流式输出前从 14 个免费模型中随机切换，保持服务可靠且无需付费。" },
        { title: "什么是 Evaluation Lab？", body: "上传 CSV/JSON 黄金参考数据集，从实时聊天整理测试问题，并运行自动批量实验。它评估检索与生成指标，并用配对 bootstrap 置信区间并排比较各次运行。" },
        { title: "深度研究平台有什么作用？", body: "Research 页面会在后台开展多文档调查：依据证据核验事实主张、计算引用的立场和置信度、综合多篇论文、生成多维比较矩阵、提取结构化数据，并撰写带可验证引用的 Markdown 报告。" },
        { title: "RAG 可观测性和“为什么是这个回答？”如何工作？", body: "每轮聊天都会记录有限范围的追踪，包括查询改写、向量嵌入、索引缓存、搜索候选项和生成延迟。检查器展示完整瀑布图、Dense/BM25 候选评分分布，以及段落被选中或移除的原因。" },
        { title: "可以上传什么？", body: "最大 25 MB 的 PDF、Word（DOCX）、纯文本或 Markdown 文件；网页 URL（服务器会抓取并清理文本）；也可以直接粘贴文本。每个来源都会成为工作区文档并在后台建立索引。" },
        { title: "我需要自己的 API 密钥吗？", body: "托管应用不需要——它使用 OpenRouter 免费额度并自动切换模型。自托管时，一个 OPENROUTER_API_KEY 即可用于生成、免费嵌入和评估裁判模型。" },
        { title: "这是开源软件吗？", body: "是的。采用 MIT 许可，代码托管在 GitHub，也可用 Docker Compose 自托管。" },
      ],
    },
    closing: {
      title: "用您关心的文档试一试",
      body: "比较只有在自己的内容上才有意义——这正是重点。添加来源，几秒钟后就能得到第一个回答。",
      addDocument: "添加文档",
      walkthrough: "阅读使用指南",
      courses: "学习 RAG 课程",
    },
    footer: {
      tagline: "展示推理过程的文档问答：并排比较每种检索方法、模型和评分。",
      onPage: "本页内容",
      resources: "资源",
      project: "项目",
      walkthrough: "使用指南",
      courses: "RAG 课程",
      readme: "README",
      license: "MIT 许可",
      source: "GitHub 源码",
      issues: "问题跟踪",
      chattyDesk: "ChattyDesk（模型实验室）",
      openRouter: "OpenRouter",
      projectPurpose: "本项目由 nevatal.id 提供，用于教育目的。",
      legalLine: "© {year} RAGReader · MIT 开源许可 · 可自托管的 RAG 工作台",
      privacy: "隐私政策",
      terms: "服务条款",
      backToTop: "↑ 返回顶部",
    },
  },
  es: {
    summary: [
      { title: "Métodos de recuperación", body: "Recuperación densa, dispersa (BM25), híbrida ponderada y RRF con reranking de cross-encoder / LLM." },
      { title: "Plan gratuito", body: "Embeddings y generación gratuitos de OpenRouter con conmutación aleatoria automática entre modelos." },
      { title: "Observabilidad de RAG", body: "Trazas completas de latencia, procedencia de candidatos e inspector «¿Por qué esta respuesta?»." },
      { title: "Evaluation Lab", body: "Conjuntos de prueba de referencia, experimentos por lotes e intervalos de confianza bootstrap." },
      { title: "Plataforma de investigación", body: "Verificación de afirmaciones entre documentos, matrices comparativas y síntesis estructurada." },
      { title: "Versionado de pipelines", body: "Versiones de configuración inmutables para benchmarks reproducibles entre documentos." },
      { title: "Licencia", body: "MIT; autoalojable con Docker Compose." },
    ],
    contents: [
      "Cómo funciona", "Métodos de recuperación", "Observabilidad y trazas de RAG", "Evaluation Lab y conjuntos de datos",
      "Plataforma de investigación profunda", "Modelos y conmutación gratuita", "Métricas de evaluación", "Verdad de referencia",
      "Qué puedes cambiar en cada ejecución", "Ejemplo práctico", "Comparación con herramientas similares", "Implementación",
      "Ejecútalo tú mismo", "Preguntas",
    ],
    upload: {
      title: "Añadir un documento",
      intro: "Un PDF, un archivo Word o de texto, la URL de una página web o texto pegado. El documento se abre en tu espacio de trabajo mientras se procesa, listo para leerlo y hacer preguntas. ¿Primera vez?",
      docsLink: "Recorre todo el proceso con capturas",
      introEnd: "antes de empezar.",
      illustrative: "Ilustrativo",
      query: "Pregunta",
      exampleQuestion: "¿Qué ocurrió en la batalla de Surabaya?",
      generatedAnswer: "Respuesta generada",
      exampleAnswer: "En noviembre de 1945, milicias indonesias de Surabaya combatieron contra tropas aliadas dirigidas por los británicos. La batalla causó muchas bajas y se conmemora cada año como el Día de los Héroes.",
      contextChunks: [
        "La batalla de Surabaya ocurrió en noviembre de 1945 y enfrentó a milicias indonesias con tropas aliadas dirigidas por los británicos.",
        "El conflicto causó muchas bajas y se conmemora cada año en Indonesia como el Día de los Héroes.",
      ],
      retrievedContext: "Contexto recuperado",
      metricsCaption: "Métricas de este pipeline",
      retrieval: "Recuperación",
      answer: "Respuesta",
      faithfulness: "Fidelidad",
      responseRelevance: "Relevancia de la respuesta",
      factualCorrectness: "Corrección factual (F1)",
      unavailable: "No disponible",
      figureCaption: "Figura 1. Ejemplo de resultado de recuperación. Este ejemplo no registra puntuaciones Ragas de respuesta; ejecuta Deep Analysis para calcularlas.",
      form: {
        fileLabel: "Subir un archivo",
        fileTypes: "(PDF, DOCX, TXT, MD · hasta 25 MB)",
        remove: "Quitar",
        selected: "Seleccionado:",
        urlLabel: "O la URL de una página web",
        textLabel: "O pega el texto",
        textPlaceholder: "Pega aquí tu contenido…",
        submit: "Enviar",
        submitting: "Enviando…",
        emptyError: "Sube un archivo, introduce una URL o pega texto.",
        failure: "No se pudo enviar.",
        errorCode: "Código de error:",
      },
    },
    howItWorks: {
      lede: "Seis fases desde el documento original hasta nueve pipelines puntuados. Todo se puede inspeccionar.",
      steps: [
        { title: "Ingesta del documento", body: "Sube un PDF, introduce una URL o pega texto sin formato." },
        { title: "Fragmentación fija", body: "Fragmentos de 512 caracteres con 50 de solapamiento, aplicados una sola vez al ingerir." },
        { title: "Doble indexación", body: "Vectores nvidia/nemotron-3.5-embed-1b:free junto a un índice disperso BM25." },
        { title: "Recuperación y fusión", body: "Hybrid usa reranking remoto de Ollama; el conjunto candidato o el módulo RRF Hybrid opcional usa Reciprocal Rank Fusion." },
        { title: "Ejecución multimodelo", body: "Cada modelo seleccionado reescribe la consulta, recupera y genera con temperature 0 mediante OpenRouter." },
        { title: "Puntuación", body: "Precision@K, Recall@K, F1@K y las métricas Ragas de fidelidad, relevancia y corrección factual mediante OpenRouter." },
      ],
    },
    evaluation: {
      title: "Evaluation Lab y conjuntos de datos",
      lede: "Ve más allá de las pruebas de una sola consulta: conserva datasets versionados, ejecuta experimentos matriciales por lotes con Celery y compara pipelines con rigor estadístico.",
      datasetsTitle: "Conjuntos de referencia de oro",
      datasetsBody: "Sube pruebas CSV o JSON, o selecciona preguntas reales de las conversaciones del espacio de trabajo. Cada dataset se identifica por hash y versión para reproducir evaluaciones aunque cambien los documentos.",
      bootstrapTitle: "Comparaciones bootstrap pareadas",
      bootstrapBody: "Compara de 2 a 6 experimentos a la vez. Calcula márgenes de victoria/derrota, diferencias frente a la línea base e intervalos de confianza bootstrap pareados del 95%, junto con latencia y coste de tokens.",
      badge: "Suite de evaluación de IA",
      promoTitle: "¿Buscas benchmarks de modelos fundacionales?",
      promoBody: "RagReader evalúa la recuperación y la fidelidad documental. Para comparar razonamiento LLM (MMLU-Pro, GSM8K, HumanEval), distribuciones de latencia (P50/P95) y precios de tokens en más de 400 modelos, visita nuestro laboratorio asociado",
      link: "Laboratorio de modelos ChattyDesk",
    },
    research: {
      title: "Plataforma de investigación profunda",
      lede: "Agentes autónomos en segundo plano investigan, verifican y sintetizan información de varios documentos del espacio de trabajo.",
      verificationTitle: "Verificación de afirmaciones",
      verificationBody: "Envía una hipótesis o afirmación. El motor busca en todos los documentos, localiza pasajes a favor y en contra y calcula un veredicto objetivo y un nivel de confianza según la postura de las citas.",
      synthesisTitle: "Síntesis entre documentos",
      synthesisBody: "Consulta bibliotecas de varios documentos: crea matrices comparativas con dimensiones definidas por ti, extrae campos estructurados tipados, detecta contradicciones y exporta informes Markdown completos.",
    },
    models: {
      title: "Modelos y conmutación del plan gratuito",
      lede: "Sin costes operativos iniciales: embeddings y generación gratuitos de OpenRouter con selección dinámica de modelos para resistir límites de uso y cuota.",
      sectionTitle: "Modelos de generación gratuitos",
      body: "La configuración predeterminada se conecta al plan gratuito de OpenRouter. Si un modelo alcanza un límite (429) o agota el crédito (402), el cliente alterna entre 14 modelos de respaldo gratuitos antes de emitir el primer token.",
      tableCaption: "Modelos de generación predeterminados",
      tableHeaders: ["Modelo", "Proveedor", "Identificador"],
      supportingTitle: "Modelos auxiliares y de embeddings",
      supporting: [
        { title: "Embeddings gratuitos", body: "Embeddings vectoriales de gran capacidad sin coste, con conmutación automática entre modelos gratuitos compatibles de 2048 dimensiones (por ejemplo, nvidia/nemotron-3-embed-1b:free)." },
        { title: "Grupo dinámico de respaldo gratuito", body: "Alternancia aleatoria automática entre 14 modelos gratuitos de OpenRouter —Gemma 4, Nemotron 3.5/Nano/Ultra, Cohere North, Flint, Ling, Ernie y Particle— ante límites (429) o agotamiento de crédito (402)." },
        { title: "Reranker local", body: "El cross-encoder que distingue Hybrid de Dense + Sparse; se ejecuta localmente mediante Ollama." },
        { title: "Juez de evaluación", body: "Ragas puntúa fidelidad, relevancia de la respuesta y corrección factual." },
      ],
    },
    metrics: {
      title: "Métricas de evaluación",
      lede: "La recuperación y la generación fallan de forma distinta, por eso se puntúan por separado. Un pipeline puede recuperar perfectamente y responder mal; las métricas lo reflejan.",
      retrievalTitle: "Calidad de recuperación",
      retrievalBodies: [
        "Proporción de fragmentos recuperados que pertenecen al conjunto de referencia.",
        "Proporción de fragmentos de referencia que el pipeline consiguió recuperar.",
        "Media armónica de ambas: una cifra para la calidad de recuperación.",
      ],
      answerTitle: "Calidad de respuesta",
      answerMetricNames: ["Fidelidad", "Relevancia de la respuesta", "Corrección factual (F1)"],
      answerBodies: [
        "¿Cada afirmación de la respuesta está respaldada por los fragmentos o el modelo inventó parte?",
        "Ragas genera preguntas a partir de la respuesta y compara su significado con la pregunta original mediante embeddings remotos.",
        "Ragas contrasta las afirmaciones con la respuesta esperada y equilibra precisión factual y exhaustividad.",
      ],
      retrievalNote: "Se calcula como la intersección entre los ID de fragmentos recuperados y los de referencia. La posición en la lista no cuenta: aquí no hay MRR ni nDCG.",
      answerNote: "Ragas usa el juez de OpenRouter y los embeddings remotos seleccionados. Las puntuaciones se muestran en porcentaje; si faltan datos o falla la evaluación, se indica el motivo.",
      noteLabel: "Nota.",
      finalNote: "Las métricas de recuperación se comparan con los fragmentos de referencia. La corrección factual requiere una respuesta esperada. Fidelidad y relevancia pueden calcularse sin ella, aunque la fidelidad sigue necesitando evidencia fuente.",
    },
    groundTruth: {
      title: "Verdad de referencia y consenso",
      lede: "Las métricas de recuperación dependen del conjunto de evaluación. RAGReader explicita esa elección y la guarda en cada ejecución: selección manual o consenso.",
      poolTab: "Agrupación de candidatos (RRF)",
      manualTab: "Selección manual",
      poolDescription: "La agrupación consulta en paralelo la recuperación Dense, Sparse e Hybrid y combina sus rankings para que suban los fragmentos coincidentes entre varios motores independientes.",
      poolDepth: "Profundidad del conjunto (predeterminada: 10)",
      manualDescription: "Revisa los fragmentos del documento y marca los que contienen la respuesta. Es más lento y mide tu criterio, pero ningún recuperador define su propio objetivo.",
      manualBullets: ["Elimina el sesgo algorítmico del conjunto de referencia.", "Permite que un experto aplique un criterio de relevancia más estricto."],
      tableCaption: "Tabla 2. Ranking fusionado de candidatos para una consulta de ejemplo. Las filas fuera del límite del conjunto quedan fuera de la referencia.",
      tableHeaders: ["Fragmento", "Recuperado por", "RRF"],
      chunkStatuses: ["Referencia #1", "Referencia #2", "Referencia #3", "Excluido (rango > K)"],
      chunkTexts: {
        chunk_102: "La batalla de Surabaya ocurrió en noviembre de 1945 tras la muerte del brigadier A. W. S. Mallaby.",
        chunk_105: "Milicias independentistas indonesias resistieron con firmeza a las fuerzas aliadas británicas e indias.",
        chunk_109: "Las numerosas bajas convirtieron Surabaya en un símbolo nacional, conmemorado cada 10 de noviembre como el Día de los Héroes.",
        chunk_118: "Durante la Segunda Guerra Mundial, Surabaya era un importante centro industrial de Java Oriental con un puerto estratégico.",
      },
      note: "La agrupación evalúa a los recuperadores con un consenso que ellos mismos ayudaron a crear; Hybrid se aproxima estructuralmente más a él que Dense o Sparse. Interpreta Precision@K y Recall@K agrupados como acuerdo con el consenso, no como referencia etiquetada manualmente.",
    },
    configure: {
      title: "Qué puedes cambiar en cada ejecución",
      lede: "La barra de Deep Analysis reduce la matriz antes de ejecutarla y guarda tus elecciones en el lote para registrar la configuración de cada resultado.",
      rows: [
        { title: "Métodos de recuperación", body: "Cualquier combinación de Dense, Sparse e Hybrid." },
        { title: "Modelos", body: "Cualquier modelo disponible en OpenRouter; los tres predeterminados ya están seleccionados." },
        { title: "Profundidad (Top-K)", body: "1–20, predeterminado 5; el mismo K que en Precision@K." },
        { title: "Referencia", body: "Selección manual o agrupación de candidatos." },
        { title: "Profundidad del conjunto", body: "1–50, predeterminada 10, intencionadamente superior a Top-K." },
      ],
      fixedTitle: "No se puede cambiar en cada ejecución",
      chunkingTitle: "Fragmentación",
      chunkingBody: "Se aplica una vez al ingerir (512 caracteres fijos y 50 de solapamiento). Cambiarla vuelve a fragmentar el documento y sustituye los fragmentos guardados junto con sus referencias. Para usar otra fragmentación, vuelve a subirlo.",
      rerankerTitle: "Reranker híbrido",
      rerankerBody: "El cross-encoder es lo único que diferencia Hybrid de Dense + Sparse. Si lo desactivas, Hybrid se convierte en la misma fusión RRF del conjunto candidato y la ejecución se evaluaría contra su propio algoritmo.",
    },
    benchmark: {
      title: "Ejemplo práctico",
      lede: "Inspecciona resultados de recuperación y respuestas de ejemplo para cada método y modelo. Ejecuta tu propio análisis para calcular las tres métricas Ragas de respuesta.",
      methodLabel: "Método de recuperación",
      modelLabel: "Modelo de generación",
      documentLabel: "Documento",
      documentTitle: "Batalla de Surabaya (1945)",
      documentCategory: "Documento histórico",
      queryLabel: "Consulta",
      query: "¿Qué causó la batalla de Surabaya y cómo se conmemora?",
      answerLabel: "Respuesta generada",
      chunksLabel: "Fragmentos recuperados",
      scoresLabel: "Puntuaciones",
      retrievalLabel: "Recuperación",
      answerRagasLabel: "Respuesta · Ragas",
      answerNote: "Este ejemplo no registra puntuaciones Ragas de respuesta. Ejecuta Deep Analysis en tu documento para calcularlas.",
      methodNotes: ["Similitud coseno entre embeddings", "Puntuación de palabras clave BM25", "Ambos, reordenados por un cross-encoder"],
      sampleAnswers: [
        "La batalla de Surabaya comenzó en noviembre de 1945, tras aumentar la tensión por la muerte del brigadier A. W. S. Mallaby. Las milicias indonesias combatieron contra tropas dirigidas por los británicos y hubo muchas bajas. Se conmemora cada año como el Día de los Héroes.",
        "Tras la muerte del brigadier Mallaby a finales de 1945, las fuerzas independentistas indonesias se enfrentaron a los aliados en Surabaya. La resistencia fue decisiva para la soberanía nacional y se honra cada 10 de noviembre como el Día de los Héroes.",
        "El combate estalló en noviembre de 1945 tras la muerte del brigadier Mallaby. Las milicias indonesias resistieron con firmeza a los aliados; hoy se recuerda como el Día Nacional de los Héroes.",
        "La búsqueda BM25 encontró fragmentos con «Surabaya», «brigadier Mallaby» y «10 de noviembre». El enfrentamiento causó muchas bajas y se conmemora como el Día de los Héroes.",
        "La búsqueda por palabras clave coincidió con Mallaby y Surabaya. Los combates de noviembre de 1945 se conmemoran en Indonesia como el Día de los Héroes.",
        "Sparse BM25 encontró registros históricos con nombres exactos. La muerte del brigadier Mallaby desencadenó el conflicto, recordado cada 10 de noviembre como el Día de los Héroes.",
        "La recuperación híbrida combinó similitud semántica vectorial y coincidencia BM25, y después aplicó reranking con el cross-encoder. La muerte del brigadier A. W. S. Mallaby desencadenó la batalla de noviembre de 1945 y la conmemoración del 10 de noviembre.",
        "El reranking del cross-encoder fusionó vectores Dense y palabras clave BM25 para dar a Gemini todo el contexto. La muerte del brigadier Mallaby provocó una intensa resistencia urbana, conmemorada cada 10 de noviembre como el Día de los Héroes.",
        "Con el reranking del cross-encoder MS-MARCO, Claude Haiku 4.5 recibió todos los fragmentos de referencia clave. La muerte del brigadier Mallaby desencadenó la batalla, un hito de la independencia nacional que se conmemora como el Día de los Héroes.",
      ],
      chunkTexts: {
        "1": "La batalla de Surabaya ocurrió en noviembre de 1945 tras las tensiones y la muerte del brigadier británico A. W. S. Mallaby.",
        "2": "Combatientes y milicias independentistas indonesias resistieron a las tropas aliadas británicas e indias en duros combates urbanos.",
        "3": "El conflicto causó muchas bajas y se convirtió en símbolo nacional de resistencia, conmemorado cada 10 de noviembre como el Día de los Héroes.",
        "5": "Surabaya era un importante centro industrial de Java Oriental con instalaciones portuarias estratégicas durante la Segunda Guerra Mundial.",
      },
    },
    comparison: {
      title: "Comparación con herramientas similares",
      lede: "En qué se diferencia RAGReader de un almacén vectorial básico y de una herramienta general de chat documental.",
      caption: "Tabla 1. ✓ compatible · ○ parcial · — no compatible.",
      headers: ["Capacidad", "RAGReader", "RAG vectorial", "Chat documental"],
      markLabels: ["Sí", "Parcial", "No"],
      features: [
        { title: "Matriz de evaluación de nueve pipelines", body: "Tres métodos de recuperación × tres modelos en una ejecución." },
        { title: "Búsqueda de palabras clave BM25 dispersa", body: "Se recuperan términos, nombres e identificadores exactos." },
        { title: "Observabilidad y trazas RAG completas", body: "Waterfall de latencia por tramo e inspector de candidatos «¿Por qué esta respuesta?»." },
        { title: "Evaluation Lab y datasets de oro", body: "Conjuntos de prueba personalizados, experimentos por lotes e intervalos bootstrap." },
        { title: "Plataforma de investigación profunda", body: "Verificación de afirmaciones entre documentos, matrices comparativas y síntesis automática." },
        { title: "Plan gratuito OpenRouter y failover aleatorio", body: "Operación sin coste con alternancia automática entre modelos gratuitos de IA y embeddings." },
        { title: "Reranking cross-encoder", body: "ms-marco-MiniLM puntúa cada candidato frente a la consulta." },
        { title: "Verdad de referencia agrupada (RRF)", body: "Conjunto de consenso formado por todos los recuperadores." },
        { title: "Métricas de recuperación y respuesta", body: "Precision@K, Recall@K, F1@K y evaluación de respuestas Ragas." },
        { title: "Resultados en streaming", body: "Cada pipeline se informa al terminar mediante WebSocket." },
        { title: "Una sola clave API", body: "OpenRouter cubre todos los LLM y embeddings." },
        { title: "Autoalojable", body: "Licencia MIT y un archivo Docker Compose." },
      ],
    },
    stack: {
      title: "Implementación",
      lede: "Sin servicios ocultos: todo funciona con un archivo Docker Compose y una clave de OpenRouter.",
      rows: [
        { title: "OpenRouter Free Tier", body: "Embeddings y generación sin coste con alternancia entre 14 modelos." },
        { title: "Django + DRF", body: "API REST, persistencia del espacio de trabajo y autenticación." },
        { title: "Channels + Daphne", body: "Streaming WebSocket de resultados y actualizaciones en directo." },
        { title: "Celery + Redis", body: "Indexación documental, experimentos y tareas de investigación en segundo plano." },
        { title: "PostgreSQL", body: "Espacios, documentos, fragmentos, versiones de pipeline, ejecuciones y datasets." },
        { title: "rank-bm25 + NLTK", body: "Recuperación dispersa por palabras clave y tokenización." },
        { title: "Ollama", body: "Reranking local con cross-encoder y embeddings." },
        { title: "Evaluation Lab", body: "Datasets de referencia, experimentos matriciales por lotes e intervalos bootstrap pareados." },
        { title: "Motor de investigación", body: "Verificación de afirmaciones, síntesis y auditoría de citas entre documentos." },
        { title: "Trazador de observabilidad", body: "Waterfalls de latencia, seguimiento de procedencia y Why-This-Answer." },
        { title: "React + Vite + Tailwind", body: "Interfaz adaptable, rápida y de estilo académico." },
      ],
    },
    quickstart: {
      title: "Ejecútalo tú mismo",
      lede: "Clona el repositorio, añade una clave de OpenRouter e inicia Docker Compose.",
      shell: "Terminal",
      copy: "Copiar",
      copied: "Copiado",
      commandComment: "# añade tu OPENROUTER_API_KEY",
      summary: "Todo el stack funciona en Docker. Licencia MIT.",
      readme: "README",
    },
    faq: {
      title: "Preguntas",
      items: [
        { title: "¿Qué hace RAGReader exactamente?", body: "Añade documentos a un espacio de trabajo, haz preguntas y recibe respuestas en streaming con citas al texto fuente exacto. Después puedes rastrear latencia y procedencia («¿Por qué esta respuesta?»), comparar nueve pipelines en Deep Analysis, ejecutar benchmarks por lotes en Evaluation Lab o iniciar tareas autónomas de Deep Research entre documentos." },
        { title: "¿Cómo funcionan el plan gratuito y la alternancia de modelos?", body: "RAGReader usa por defecto modelos gratuitos de OpenRouter para embeddings y generación de respuestas. Si hay un límite (429) o un pico de carga, el motor alterna entre 14 modelos gratuitos antes de iniciar el streaming, para mantener el servicio fiable y sin coste." },
        { title: "¿Qué es Evaluation Lab?", body: "Permite subir datasets de referencia CSV/JSON, seleccionar consultas de chats y ejecutar experimentos por lotes. Puntúa recuperación y generación, y compara ejecuciones con intervalos de confianza bootstrap pareados." },
        { title: "¿Qué hace la plataforma Deep Research?", body: "La pestaña Research investiga varios documentos en segundo plano: verifica afirmaciones con evidencia, calcula confianza y postura por cita, sintetiza artículos, crea matrices comparativas, extrae datos estructurados y redacta informes Markdown con citas verificables." },
        { title: "¿Cómo funcionan la observabilidad RAG y «¿Por qué esta respuesta?»?", body: "Cada turno registra una traza acotada: reescritura, embeddings, caché del índice, candidatos y latencia de generación. El inspector muestra el waterfall, las distribuciones de puntuación Dense/BM25 y por qué se eligieron o descartaron pasajes." },
        { title: "¿Qué puedo subir?", body: "PDF, Word (DOCX), texto plano o Markdown de hasta 25 MB; una URL que el servidor obtiene y limpia; o texto pegado. Cada elemento se convierte en documento del espacio de trabajo y se indexa en segundo plano." },
        { title: "¿Necesito mis propias claves API?", body: "En la aplicación alojada, no: funciona con el plan gratuito de OpenRouter y alternancia automática. Si la autoalojas, una OPENROUTER_API_KEY cubre generación, embeddings gratuitos y jueces de evaluación." },
        { title: "¿Es de código abierto?", body: "Sí. Tiene licencia MIT, está en GitHub y puedes autoalojarlo con Docker Compose." },
      ],
    },
    closing: {
      title: "Pruébalo con un documento que te importe",
      body: "La comparación solo sirve con tu propio contenido: ese es el objetivo. Añade una fuente y tendrás la primera respuesta en unos segundos.",
      addDocument: "Añadir documento",
      walkthrough: "Leer la guía",
      courses: "Hacer los cursos de RAG",
    },
    footer: {
      tagline: "Preguntas y respuestas documentales que muestran su trabajo: métodos, modelos y puntuaciones, lado a lado.",
      onPage: "En esta página",
      resources: "Recursos",
      project: "Proyecto",
      walkthrough: "Guía paso a paso",
      courses: "Cursos de RAG",
      readme: "README",
      license: "Licencia MIT",
      source: "Código en GitHub",
      issues: "Seguimiento de incidencias",
      chattyDesk: "ChattyDesk (laboratorio de modelos)",
      openRouter: "OpenRouter",
      projectPurpose: "Este proyecto está en nevatal.id con fines educativos.",
      legalLine: "© {year} RAGReader · Código abierto con licencia MIT · Banco de trabajo RAG autoalojable",
      privacy: "Política de privacidad",
      terms: "Términos del servicio",
      backToTop: "↑ Volver arriba",
    },
  },
  ja: {
    summary: [
      { title: "検索方式", body: "Dense、Sparse（BM25）、重み付き Hybrid、cross-encoder / LLM 再ランキング付き RRF。" },
      { title: "無料プラン", body: "OpenRouter の無料 embedding と生成を利用し、複数モデル間で自動的にランダム切り替え。" },
      { title: "RAG の可観測性", body: "完全なレイテンシのウォーターフォール、候補の出所、「この回答の理由」インスペクター。" },
      { title: "Evaluation Lab", body: "ゴールデンテストデータ、バッチ実験、bootstrap 信頼区間。" },
      { title: "研究プラットフォーム", body: "文書横断の主張検証、比較マトリックス、構造化レポートの統合。" },
      { title: "パイプラインのバージョン管理", body: "文書をまたいだ再現可能なベンチマークのための不変な設定バージョン。" },
      { title: "ライセンス", body: "MIT ライセンス。Docker Compose でセルフホスト可能。" },
    ],
    contents: [
      "仕組み", "検索方式", "RAG の可観測性とトレース", "Evaluation Lab とデータセット",
      "Deep Research プラットフォーム", "モデルと無料枠の切り替え", "評価指標", "正解データ",
      "実行ごとに変更できる項目", "実例", "類似ツールとの比較", "実装",
      "自分で実行する", "よくある質問",
    ],
    upload: {
      title: "文書を追加",
      intro: "PDF、Word またはテキストファイル、ウェブページ URL、貼り付けたテキストを追加できます。処理中はワークスペースで文書を開き、完了後すぐに読んで質問できます。初めてですか？",
      docsLink: "スクリーンショットで一連の流れを見る",
      introEnd: "。",
      illustrative: "サンプル",
      query: "質問",
      exampleQuestion: "スラバヤの戦いで何が起きましたか？",
      generatedAnswer: "生成された回答",
      exampleAnswer: "1945 年 11 月、スラバヤのインドネシア民兵は英国主導の連合軍と戦いました。多くの犠牲者を出したこの戦いは、現在「英雄の日」として毎年記念されています。",
      contextChunks: [
        "スラバヤの戦いは 1945 年 11 月に起き、インドネシア民兵が英国主導の連合軍に抵抗しました。",
        "この戦闘では多くの犠牲者が出て、毎年インドネシアの英雄の日に記念されています。",
      ],
      retrievedContext: "検索されたコンテキスト",
      metricsCaption: "このパイプラインの指標",
      retrieval: "検索",
      answer: "回答",
      faithfulness: "忠実性",
      responseRelevance: "回答の関連性",
      factualCorrectness: "事実の正確性（F1）",
      unavailable: "未取得",
      figureCaption: "図 1. 検索結果の例。この例では Ragas の回答スコアは記録されていません。Deep Analysis を実行すると計算されます。",
      form: {
        fileLabel: "ファイルをアップロード",
        fileTypes: "（PDF、DOCX、TXT、MD · 最大 25 MB）",
        remove: "削除",
        selected: "選択済み：",
        urlLabel: "またはウェブページの URL",
        textLabel: "またはテキストを貼り付け",
        textPlaceholder: "ここに内容を貼り付け…",
        submit: "送信",
        submitting: "送信中…",
        emptyError: "ファイルをアップロードするか、URL またはテキストを入力してください。",
        failure: "送信に失敗しました。",
        errorCode: "エラーコード：",
      },
    },
    howItWorks: {
      lede: "元の文書からスコア付きの 9 パイプラインまで、6 段階で処理します。すべて確認できます。",
      steps: [
        { title: "文書の取り込み", body: "PDF をアップロードし、ウェブ URL を入力するか、テキストを貼り付けます。" },
        { title: "固定サイズの分割", body: "取り込み時に一度だけ、512 文字のチャンクを 50 文字重ねて作成します。" },
        { title: "二重インデックス", body: "nvidia/nemotron-3.5-embed-1b:free のベクトルと BM25 Sparse インデックスを併用します。" },
        { title: "検索と融合", body: "Hybrid はリモート Ollama reranking を使用し、候補プールまたは任意の RRF Hybrid モジュールは Reciprocal Rank Fusion を使用します。" },
        { title: "マルチモデル実行", body: "選択した各モデルがクエリを書き換えて検索し、OpenRouter 経由で temperature 0 の回答を生成します。" },
        { title: "スコアリング", body: "OpenRouter 経由で Precision@K、Recall@K、F1@K と、Ragas の忠実性・関連性・事実の正確性を評価します。" },
      ],
    },
    evaluation: {
      title: "Evaluation Lab とデータセット",
      lede: "単一クエリのテストにとどまらず、バージョン管理されたテストデータを維持し、Celery でバッチ実験を実行し、統計的に厳密な比較を行えます。",
      datasetsTitle: "ゴールデン参照データセット",
      datasetsBody: "CSV / JSON のテストセットをアップロードするか、ワークスペースの会話から実際の質問を選びます。各データセットは内容のハッシュとバージョンを持ち、文書が更新されても評価を再現できます。",
      bootstrapTitle: "ペア bootstrap 比較",
      bootstrapBody: "2～6 件の実験を同時に比較します。勝敗差、ベースラインとの差、95% ペア bootstrap 信頼区間を、レイテンシや token コストと併せて表示します。",
      badge: "AI 評価スイート",
      promoTitle: "基盤モデルのベンチマークをお探しですか？",
      promoBody: "RAGReader は検索と文書への忠実性を評価します。400 以上のモデルについて、LLM 推論（MMLU-Pro、GSM8K、HumanEval）、レイテンシ分布（P50/P95）、token 価格を比較するには、姉妹ラボをご覧ください。",
      link: "ChattyDesk モデルラボ",
    },
    research: {
      title: "Deep Research プラットフォーム",
      lede: "バックグラウンドの自律エージェントが、ワークスペース内の複数文書を調査、相互検証、統合します。",
      verificationTitle: "主張の検証",
      verificationBody: "仮説や主張を送信すると、全書類を検索して賛成・反対の文章を特定し、引用の立場に基づく客観的な判定と信頼度を計算します。",
      synthesisTitle: "文書横断の統合",
      synthesisBody: "複数文書を横断して質問し、指定した観点の比較表、型付き構造化フィールド、矛盾の検出、詳細な Markdown レポートの出力ができます。",
    },
    models: {
      title: "モデルと無料枠の切り替え",
      lede: "初期費用ゼロで利用できます。OpenRouter の無料 embedding / 生成モデルを使い、レート制限や quota に備えて動的にモデルを切り替えます。",
      sectionTitle: "無料枠と生成モデル",
      body: "既定設定は OpenRouter の無料枠に接続します。レート制限（429）やクレジット不足（402）が発生すると、最初の token が配信される前に 14 種類の無料モデルから動的に切り替えます。",
      tableCaption: "既定の生成モデル",
      tableHeaders: ["モデル", "プロバイダー", "識別子"],
      supportingTitle: "補助モデルと embedding モデル",
      supporting: [
        { title: "無料 embedding", body: "高容量のベクトル embedding を無料で利用でき、互換性のある 2048 次元の無料モデル間で自動切り替えします（例：nvidia/nemotron-3-embed-1b:free）。" },
        { title: "動的な無料フォールバックプール", body: "制限（429）やクレジット不足（402）の際、Gemma 4、Nemotron 3.5/Nano/Ultra、Cohere North、Flint、Ling、Ernie、Particle など 14 種類の無料モデルへ自動で切り替えます。" },
        { title: "ローカル reranker", body: "Hybrid と Dense + Sparse の違いを生む cross-encoder。Ollama 経由でローカル実行します。" },
        { title: "評価 judge", body: "Ragas が忠実性、回答の関連性、事実の正確性を採点します。" },
      ],
    },
    metrics: {
      title: "評価指標",
      lede: "検索と生成では失敗の仕方が異なるため、別々に採点します。検索が完璧でも回答が悪いことがあり、指標で確認できます。",
      retrievalTitle: "検索品質",
      retrievalBodies: [
        "検索されたチャンクのうち、正解データに含まれる割合。",
        "正解データのチャンクのうち、検索できた割合。",
        "両者の調和平均。検索品質を一つの値で表します。",
      ],
      answerTitle: "回答品質",
      answerMetricNames: ["忠実性", "回答の関連性", "事実の正確性（F1）"],
      answerBodies: [
        "回答の各主張は検索されたチャンクに裏付けられているか、モデルが作り出したものかを評価します。",
        "Ragas は回答から質問を生成し、リモート embedding を使って元の質問との意味の近さを比較します。",
        "Ragas が回答の主張を期待される回答と照合し、事実の正確さと網羅性を評価します。",
      ],
      retrievalNote: "検索されたチャンク ID と正解チャンク ID の集合の重なりで算出します。順位は評価しないため、ここでは MRR や nDCG は使いません。",
      answerNote: "選択した OpenRouter judge とリモート embedding で Ragas を実行します。スコアはパーセント表示です。入力不足や評価失敗は理由とともに未取得と表示します。",
      noteLabel: "注記。",
      finalNote: "検索指標は参照チャンクと比較します。事実の正確性には期待する回答が必要です。忠実性と回答の関連性は参照回答なしでも評価できますが、忠実性にはソースの根拠が必要です。",
    },
    groundTruth: {
      title: "正解データとコンセンサス",
      lede: "検索指標の信頼性は評価対象に左右されます。RAGReader は手動選択かコンセンサスかを明示し、実行結果と一緒に保存します。",
      poolTab: "候補プール（RRF）",
      manualTab: "手動選択",
      poolDescription: "Dense、Sparse、Hybrid を並行して検索し、三つの順位を統合します。複数の独立エンジンが一致したチャンクほど上位になります。",
      poolDepth: "プールの深さ（既定 10）",
      manualDescription: "文書のチャンクを一つずつ確認し、回答を含むものを選択します。時間はかかり判断も評価対象になりますが、検索器が自ら評価対象を定めることはありません。",
      manualBullets: ["参照データからアルゴリズムの偏りを取り除きます。", "分野の専門家が関連性の基準を厳しく設定できます。"],
      tableCaption: "表 2. サンプルクエリの統合候補順位。プールの上限より下の行は正解データから除外されます。",
      tableHeaders: ["チャンク", "検索元", "RRF"],
      chunkStatuses: ["正解データ #1", "正解データ #2", "正解データ #3", "除外（順位 > K）"],
      chunkTexts: {
        chunk_102: "スラバヤの戦いは、A. W. S. マラビー准将の死後、1945 年 11 月に起きました。",
        chunk_105: "インドネシアの独立派民兵は、英国およびインドの連合軍に激しく抵抗しました。",
        chunk_109: "多くの犠牲者を出した戦いはスラバヤを国家の象徴とし、毎年 11 月 10 日の英雄の日に記念されています。",
        chunk_118: "第二次世界大戦中、スラバヤは東ジャワの主要な工業都市であり、戦略的な港湾施設を備えていました。",
      },
      note: "候補プールは検索器自身が参加したコンセンサスで検索器を評価します。構造上、Hybrid は Dense や Sparse よりコンセンサスに近くなります。プール方式の Precision@K と Recall@K は手動の正解データではなく、コンセンサスとの一致として解釈してください。",
    },
    configure: {
      title: "実行ごとに変更できる項目",
      lede: "Deep Analysis のサイドバーで実行前にマトリックスを絞り込み、選択をバッチに保存します。各結果に使用した設定が記録されます。",
      rows: [
        { title: "検索方式", body: "Dense、Sparse、Hybrid の任意の組み合わせ。" },
        { title: "モデル", body: "OpenRouter が提供する任意のモデル。既定の 3 つは選択済みです。" },
        { title: "検索深度（Top-K）", body: "1～20、既定は 5。Precision@K の K と同じです。" },
        { title: "正解データ", body: "手動選択または候補プール。" },
        { title: "プール深度", body: "1～50、既定は 10。Top-K より深く設定します。" },
      ],
      fixedTitle: "実行ごとには変更できない設定",
      chunkingTitle: "チャンク分割",
      chunkingBody: "取り込み時に一度だけ適用します（512 文字、重なり 50 文字）。変更すると文書を再分割し、保存済みチャンクと付随する正解データも置き換わります。別の設定を使うには再アップロードしてください。",
      rerankerTitle: "Hybrid reranker",
      rerankerBody: "cross-encoder だけが Hybrid と Dense + Sparse を区別します。無効にすると Hybrid は候補プールと同じ RRF 融合になり、自分自身のアルゴリズムを基準に評価することになります。",
    },
    benchmark: {
      title: "実例",
      lede: "各方式とモデルの検索結果、回答例を確認できます。自分の文書を分析すると、三つの Ragas 回答指標を計算できます。",
      methodLabel: "検索方式",
      modelLabel: "生成モデル",
      documentLabel: "文書",
      documentTitle: "スラバヤの戦い（1945 年）",
      documentCategory: "歴史資料",
      queryLabel: "質問",
      query: "スラバヤの戦いの原因と記念方法は何ですか？",
      answerLabel: "生成された回答",
      chunksLabel: "検索されたチャンク",
      scoresLabel: "スコア",
      retrievalLabel: "検索",
      answerRagasLabel: "回答 · Ragas",
      answerNote: "このサンプルでは Ragas の回答スコアを記録していません。自分の文書で Deep Analysis を実行してください。",
      methodNotes: ["embedding のコサイン類似度", "BM25 キーワードスコア", "両方を cross-encoder で再ランキング"],
      sampleAnswers: [
        "スラバヤの戦いは、A. W. S. マラビー准将の死を受けて緊張が高まった後、1945 年 11 月に始まりました。インドネシア民兵は英国主導の部隊と戦い、多くの犠牲者が出ました。毎年「英雄の日」として記念されています。",
        "1945 年末にマラビー准将が死亡した後、スラバヤでインドネシア独立軍と連合軍が衝突しました。この激しい抵抗は国家主権の転換点となり、毎年 11 月 10 日の英雄の日に記念されています。",
        "マラビー准将の死後、1945 年 11 月に戦闘が始まりました。インドネシア民兵は連合軍に激しく抵抗し、スラバヤは英雄の日に記念される歴史的事件となりました。",
        "BM25 キーワード検索は「スラバヤ」「マラビー准将」「11 月 10 日」を含むチャンクを見つけました。衝突では多数の犠牲者が出て、英雄の日として記念されています。",
        "キーワード検索はマラビーとスラバヤの正確な語句に一致しました。1945 年 11 月の戦闘はインドネシア全土で英雄の日として記念されています。",
        "Sparse BM25 は人名が完全一致する歴史記録を取得しました。マラビー准将の死が紛争の引き金となり、毎年 11 月 10 日に英雄の日として記念されています。",
        "Hybrid 検索はベクトルの意味類似性と BM25 のキーワード一致を組み合わせ、cross-encoder で再ランキングしました。マラビー准将の死が 1945 年 11 月の戦いを引き起こし、11 月 10 日の英雄の日に記念されています。",
        "cross-encoder が Dense ベクトルと BM25 キーワードを融合し、Gemini に十分な文脈を渡しました。マラビー准将の死がスラバヤの激しい抵抗を招き、毎年 11 月 10 日に英雄の日として記念されています。",
        "MS-MARCO cross-encoder の再ランキングにより、Claude Haiku 4.5 は主要な正解チャンクをすべて取得しました。マラビー准将の死が戦いの引き金となり、国家独立の節目として英雄の日に記念されています。",
      ],
      chunkTexts: {
        "1": "スラバヤの戦いは緊張が高まり、英国の A. W. S. マラビー准将が死亡した後、1945 年 11 月に起きました。",
        "2": "インドネシア独立派の戦士と民兵は、英国およびインドの連合軍に激しい市街戦で抵抗しました。",
        "3": "多くの犠牲者を出した戦いは国家的な抵抗の象徴となり、毎年 11 月 10 日の英雄の日に記念されています。",
        "5": "第二次世界大戦中、スラバヤは東ジャワの主要な工業都市で、戦略的な港湾施設を備えていました。",
      },
    },
    comparison: {
      title: "類似ツールとの比較",
      lede: "一般的なベクトルストアや文書チャットツールとの違いを紹介します。",
      caption: "表 1. ✓ 対応 · ○ 一部対応 · — 非対応。",
      headers: ["機能", "RAGReader", "Vector RAG", "文書チャット"],
      markLabels: ["対応", "一部対応", "非対応"],
      features: [
        { title: "9 パイプラインの評価マトリックス", body: "1 回の実行で 3 検索方式 × 3 モデルを評価。" },
        { title: "Sparse BM25 キーワード検索", body: "正確な用語、名前、識別子を検索できます。" },
        { title: "完全な RAG 可観測性とトレース", body: "区間ごとのレイテンシと「この回答の理由」候補インスペクター。" },
        { title: "Evaluation Lab とゴールデンデータ", body: "独自テストデータ、バッチ実験、bootstrap 信頼区間。" },
        { title: "Deep Research プラットフォーム", body: "文書横断の主張検証、比較表、自動統合。" },
        { title: "OpenRouter 無料枠とランダム切り替え", body: "無料の embedding / AI モデル間で自動切り替えし、費用ゼロで運用。" },
        { title: "cross-encoder 再ランキング", body: "ms-marco-MiniLM が各候補を質問に照らして採点。" },
        { title: "プール方式の正解データ（RRF）", body: "すべての検索器から作るコンセンサス参照セット。" },
        { title: "検索・回答指標", body: "Precision@K、Recall@K、F1@K、Ragas 回答評価。" },
        { title: "ストリーミング結果", body: "各パイプラインの完了時に WebSocket で結果を報告。" },
        { title: "単一 API キー", body: "OpenRouter がすべての LLM と embedding を提供。" },
        { title: "セルフホスト可能", body: "MIT ライセンス、Docker Compose ファイル一つ。" },
      ],
    },
    stack: {
      title: "実装",
      lede: "隠れたサービスはありません。Docker Compose ファイル一つと OpenRouter キー一つで全体が動きます。",
      rows: [
        { title: "OpenRouter Free Tier", body: "無料 embedding / 生成と 14 モデルのランダム切り替え。" },
        { title: "Django + DRF", body: "REST API、ワークスペースの永続化、認証。" },
        { title: "Channels + Daphne", body: "分析結果とライブ更新を WebSocket で配信。" },
        { title: "Celery + Redis", body: "文書のインデックス作成、評価実験、研究タスクをバックグラウンド実行。" },
        { title: "PostgreSQL", body: "ワークスペース、文書、チャンク、版、実行結果、データセットを保存。" },
        { title: "rank-bm25 + NLTK", body: "Sparse キーワード検索とトークン化。" },
        { title: "Ollama", body: "cross-encoder と embedding によるローカル再ランキング。" },
        { title: "Evaluation Lab", body: "ゴールデンデータ、バッチ比較、ペア bootstrap 信頼区間。" },
        { title: "研究エンジン", body: "複数文書の主張検証、統合、引用監査。" },
        { title: "可観測性トレーサー", body: "区間ごとのウォーターフォール、出所追跡、Why-This-Answer。" },
        { title: "React + Vite + Tailwind", body: "高速で学術的なレスポンシブ UI。" },
      ],
    },
    quickstart: {
      title: "自分で実行する",
      lede: "リポジトリを clone し、OpenRouter キーを追加して Docker Compose を起動します。",
      shell: "シェル",
      copy: "コピー",
      copied: "コピーしました",
      commandComment: "# OPENROUTER_API_KEY を追加",
      summary: "スタック全体が Docker で動作します。MIT ライセンス。",
      readme: "README",
    },
    faq: {
      title: "よくある質問",
      items: [
        { title: "RAGReader は何をするツールですか？", body: "文書をワークスペースに追加して質問すると、元の文章に結び付いた引用付き回答がストリーミングされます。検索のレイテンシと出所を追跡し、Deep Analysis で 9 パイプラインを比較し、Evaluation Lab でバッチ評価を実行し、Deep Research で複数文書を調査できます。" },
        { title: "無料モデルと切り替え機能はどう動きますか？", body: "RAGReader は embedding と回答生成に OpenRouter の無料モデルを既定で使います。レート制限（429）や一時的な負荷が発生すると、ストリーミング開始前に 14 種類の無料モデル間で自動切り替えします。" },
        { title: "Evaluation Lab とは何ですか？", body: "CSV / JSON の正解データをアップロードし、チャットからテスト質問を選び、自動バッチ実験を実行できます。検索・生成指標を採点し、ペア bootstrap 信頼区間を使って実行結果を比較します。" },
        { title: "Deep Research プラットフォームは何をしますか？", body: "Research タブが複数文書をバックグラウンドで調査し、証拠に基づいて主張を検証し、引用ごとの確信度と立場を計算します。複数論文の統合、比較マトリックス、構造化データ抽出、検証可能な引用付き Markdown レポートにも対応します。" },
        { title: "RAG の可観測性と「この回答の理由」はどう動きますか？", body: "各チャットターンでクエリ書き換え、embedding、インデックスキャッシュ、検索候補、生成レイテンシを記録します。インスペクターでウォーターフォール、Dense / BM25 の候補スコア、文章が選択・除外された理由を確認できます。" },
        { title: "何をアップロードできますか？", body: "最大 25 MB の PDF、Word（DOCX）、テキスト、Markdown、サーバーが取得して本文を抽出するウェブ URL、または貼り付けたテキストを利用できます。資料はワークスペースに保存され、バックグラウンドでインデックス化されます。" },
        { title: "自分の API キーは必要ですか？", body: "ホスト版では不要です。OpenRouter の無料枠と自動切り替えを利用します。セルフホストでは OPENROUTER_API_KEY 一つで生成、無料 embedding、評価 judge を利用できます。" },
        { title: "オープンソースですか？", body: "はい。GitHub で公開され、MIT ライセンスで Docker Compose によるセルフホストが可能です。" },
      ],
    },
    closing: {
      title: "大切な文書で試してみましょう",
      body: "比較は自分のコンテンツでこそ役に立ちます。文書を追加すれば、数秒で最初の回答が得られます。",
      addDocument: "文書を追加",
      walkthrough: "ガイドを読む",
      courses: "RAG コースを学ぶ",
    },
    footer: {
      tagline: "処理の根拠を示す文書 QA。検索方式、モデル、スコアをすべて並べて比較できます。",
      onPage: "このページ",
      resources: "リソース",
      project: "プロジェクト",
      walkthrough: "操作ガイド",
      courses: "RAG コース",
      readme: "README",
      license: "MIT ライセンス",
      source: "GitHub のソース",
      issues: "Issue トラッカー",
      chattyDesk: "ChattyDesk（モデルラボ）",
      openRouter: "OpenRouter",
      projectPurpose: "このプロジェクトは教育目的で nevatal.id 上に公開されています。",
      legalLine: "© {year} RAGReader · MIT オープンソース · セルフホスト可能な RAG ワークベンチ",
      privacy: "プライバシーポリシー",
      terms: "利用規約",
      backToTop: "↑ トップへ",
    },
  },
  hi: {
    summary: [
      { title: "Retrieval के तरीके", body: "Dense, sparse (BM25), weighted hybrid और cross-encoder / LLM reranking वाला RRF।" },
      { title: "मुफ़्त tier", body: "OpenRouter के मुफ़्त embeddings और generation, कई models के बीच automatic shuffled failover के साथ।" },
      { title: "RAG observability", body: "पूरे latency waterfalls, candidate provenance और “यह उत्तर क्यों?” inspector।" },
      { title: "Evaluation Lab", body: "Golden test datasets, automated batch experiments और bootstrap confidence intervals।" },
      { title: "Research platform", body: "कई documents में claims verify करना, comparison matrices और structured report synthesis।" },
      { title: "Pipeline versioning", body: "Documents के बीच reproducible benchmarks के लिए immutable configuration versions।" },
      { title: "लाइसेंस", body: "MIT; Docker Compose से self-host किया जा सकता है।" },
    ],
    contents: [
      "यह कैसे काम करता है", "दस्तावेज़ खोज के तरीके", "RAG की निगरानी और traces", "मूल्यांकन प्रयोगशाला और datasets",
      "गहन शोध मंच", "मॉडल और मुफ़्त सेवा का failover", "मूल्यांकन मापदंड", "संदर्भ सत्य",
      "हर run में क्या बदल सकते हैं", "उदाहरण सहित प्रक्रिया", "मिलते-जुलते tools से तुलना", "कार्यान्वयन",
      "खुद चलाएँ", "सवाल",
    ],
    upload: {
      title: "Document जोड़ें",
      intro: "PDF, Word या text file, web page URL, या paste किया गया text जोड़ें। Processing के दौरान document आपके workspace में खुलेगा; फिर आप उसे पढ़ और उस पर सवाल पूछ सकेंगे। पहली बार आए हैं?",
      docsLink: "Screenshots में पूरी प्रक्रिया देखें",
      introEnd: "।",
      illustrative: "उदाहरण",
      query: "प्रश्न",
      exampleQuestion: "सुराबाया की लड़ाई में क्या हुआ था?",
      generatedAnswer: "बनाया गया उत्तर",
      exampleAnswer: "नवंबर 1945 में सुराबाया की इंडोनेशियाई मिलिशिया ने ब्रिटिश नेतृत्व वाली Allied सेनाओं से लड़ाई की। इस युद्ध में भारी जनहानि हुई और इसे हर साल Heroes' Day के रूप में याद किया जाता है।",
      contextChunks: [
        "सुराबाया की लड़ाई नवंबर 1945 में हुई, जब इंडोनेशियाई मिलिशिया ने ब्रिटिश नेतृत्व वाली Allied सेनाओं का प्रतिरोध किया।",
        "इस संघर्ष में भारी जनहानि हुई और इंडोनेशिया में हर साल Heroes' Day मनाकर इसे याद किया जाता है।",
      ],
      retrievedContext: "मिला हुआ context",
      metricsCaption: "इस pipeline के लिए रिपोर्ट किए गए metrics",
      retrieval: "Retrieval",
      answer: "उत्तर",
      faithfulness: "स्रोत के प्रति निष्ठा",
      responseRelevance: "उत्तर की प्रासंगिकता",
      factualCorrectness: "तथ्यात्मक शुद्धता (F1)",
      unavailable: "उपलब्ध नहीं",
      figureCaption: "चित्र 1. Retrieval output का उदाहरण। इस sample के Ragas answer scores रिकॉर्ड नहीं किए गए; उन्हें निकालने के लिए Deep Analysis चलाएँ।",
      form: {
        fileLabel: "File upload करें",
        fileTypes: "(PDF, DOCX, TXT, MD · अधिकतम 25 MB)",
        remove: "हटाएँ",
        selected: "चुना गया:",
        urlLabel: "या web page URL",
        textLabel: "या text paste करें",
        textPlaceholder: "अपना content यहाँ paste करें…",
        submit: "जमा करें",
        submitting: "जमा हो रहा है…",
        emptyError: "File upload करें, URL डालें या text paste करें।",
        failure: "जमा नहीं हो सका।",
        errorCode: "Error code:",
      },
    },
    howItWorks: {
      lede: "कच्चे document से नौ scored pipelines तक छह चरण। हर चरण की जाँच की जा सकती है।",
      steps: [
        { title: "Document ingestion", body: "PDF upload करें, web page URL दें या raw text paste करें।" },
        { title: "निश्चित आकार के chunks", body: "Ingest के समय एक बार 512-character chunks बनाए जाते हैं, जिनमें 50 characters overlap होते हैं।" },
        { title: "दोहरी indexing", body: "nvidia/nemotron-3.5-embed-1b:free vectors के साथ BM25 sparse index।" },
        { title: "Retrieval और fusion", body: "Hybrid के लिए remote Ollama reranking; candidate pool या optional RRF Hybrid module के लिए Reciprocal Rank Fusion।" },
        { title: "Multi-model execution", body: "हर चुना model query rewrite करता है, retrieval करता है और OpenRouter से temperature 0 पर answer बनाता है।" },
        { title: "Scoring", body: "OpenRouter से Precision@K, Recall@K, F1@K और Ragas faithfulness, response relevance तथा factual correctness।" },
      ],
    },
    evaluation: {
      title: "Evaluation Lab और datasets",
      lede: "एक query के test से आगे बढ़ें: versioned test datasets रखें, Celery में batch matrix experiments चलाएँ और pipelines की सांख्यिकीय रूप से सख्त तुलना करें।",
      datasetsTitle: "Golden reference datasets",
      datasetsBody: "CSV या JSON test sets upload करें, या workspace conversations से असली प्रश्न चुनें। हर dataset का content hash और version रखा जाता है, ताकि documents बदलने पर भी evaluation दोहराया जा सके।",
      bootstrapTitle: "Paired bootstrap comparisons",
      bootstrapBody: "एक साथ 2–6 experiments की तुलना करें। जीत/हार का अंतर, baseline metric deltas, 95% paired bootstrap confidence intervals, latency और token cost देखें।",
      badge: "AI Evaluation Suite",
      promoTitle: "Foundation model benchmarks चाहिए?",
      promoBody: "RagReader retrieval और document faithfulness का मूल्यांकन करता है। 400+ models में LLM reasoning (MMLU-Pro, GSM8K, HumanEval), latency distributions (P50/P95) और token pricing जाँचने के लिए हमारी companion lab देखें।",
      link: "ChattyDesk Model Lab",
    },
    research: {
      title: "Deep Research platform",
      lede: "Autonomous background agents आपके workspace के कई documents में जाँच, cross-verification और knowledge synthesis करते हैं।",
      verificationTitle: "Claim verification",
      verificationBody: "कोई hypothesis या statement दें। Engine सभी documents खोजकर समर्थन और विरोध वाले passages पहचानता है और citation stances के आधार पर निष्पक्ष verdict तथा confidence score निकालता है।",
      synthesisTitle: "Cross-document synthesis",
      synthesisBody: "कई documents पर सवाल पूछें: चुने हुए dimensions की comparison matrices बनाएँ, typed structured fields निकालें, विरोधाभास ढूँढें और विस्तृत Markdown reports export करें।",
    },
    models: {
      title: "Models और free-tier failover",
      lede: "शुरू से शून्य operational cost: OpenRouter के मुफ़्त embedding और generation models, rate limits और quota से निपटने के लिए dynamic model shuffling के साथ।",
      sectionTitle: "मुफ़्त सेवा और उत्तर-निर्माण मॉडल",
      body: "Default configuration सीधे OpenRouter free tier से जुड़ती है। Rate limit (429) या credits खत्म (402) होने पर client पहला token भेजने से पहले 14 मुफ़्त fallback models के बीच shuffle करता है।",
      tableCaption: "डिफ़ॉल्ट उत्तर-निर्माण मॉडल",
      tableHeaders: ["मॉडल", "प्रदाता", "पहचानकर्ता"],
      supportingTitle: "सहायक और embedding मॉडल",
      supporting: [
        { title: "मुफ़्त embeddings", body: "बिना लागत high-capacity vector embeddings; संगत 2048-dimensional मुफ़्त embedding models के बीच automatic failover (जैसे nvidia/nemotron-3-embed-1b:free)।" },
        { title: "Dynamic मुफ़्त fallback pool", body: "Rate limit (429) या credit exhaustion (402) पर Gemma 4, Nemotron 3.5/Nano/Ultra, Cohere North, Flint, Ling, Ernie और Particle सहित 14 मुफ़्त OpenRouter models में automatic shuffled fallback।" },
        { title: "Local reranker", body: "Cross-encoder ही Hybrid को Dense + Sparse से अलग करता है; Ollama के जरिए local चलता है।" },
        { title: "Evaluation judge", body: "Ragas faithfulness, response relevance और factual correctness score करता है।" },
      ],
    },
    metrics: {
      title: "मूल्यांकन मापदंड",
      lede: "Retrieval और generation अलग-अलग तरह से विफल होते हैं, इसलिए उनके scores अलग हैं। Pipeline सही सामग्री खोजकर भी खराब उत्तर दे सकता है—metrics यह दिखाएँगे।",
      retrievalTitle: "दस्तावेज़ खोज की गुणवत्ता",
      retrievalBodies: [
        "मिले chunks में से कितने ground-truth set में हैं।",
        "Ground-truth chunks में से कितने pipeline ने खोजे।",
        "दोनों का harmonic mean—retrieval quality के लिए एक score।",
      ],
      answerTitle: "उत्तर की गुणवत्ता",
      answerMetricNames: ["Faithfulness", "Response relevance", "Factual correctness (F1)"],
      answerBodies: [
        "क्या उत्तर का हर दावा retrieved chunks से समर्थित है, या model ने कुछ गढ़ा?",
        "Ragas उत्तर से प्रश्न बनाता है और remote embeddings द्वारा उनका अर्थ आपके मूल प्रश्न से तुलना करता है।",
        "Ragas उत्तर के दावों को expected answer से जाँचकर factual precision और completeness का संतुलन करता है।",
      ],
      retrievalNote: "Retrieved chunk IDs और ground-truth chunk IDs के set overlap से गणना होती है। सूची में स्थान का reward नहीं मिलता—यहाँ MRR या nDCG नहीं है।",
      answerNote: "Ragas आपके चुने OpenRouter judge और remote embeddings इस्तेमाल करता है। अंक प्रतिशत में हैं। Input गायब हो या evaluation विफल हो तो कारण सहित उपलब्ध नहीं दिखता है।",
      noteLabel: "ध्यान दें।",
      finalNote: "Retrieval metrics reference chunks से तुलना करते हैं। Factual correctness के लिए expected answer चाहिए। Faithfulness और response relevance उसके बिना चल सकते हैं; faithfulness को फिर भी source evidence चाहिए।",
    },
    groundTruth: {
      title: "Ground truth और consensus",
      lede: "Retrieval metrics उतने ही अच्छे हैं जितना उनका evaluation set। RAGReader इसे स्पष्ट करता है और हर run के साथ सहेजता है—manual चयन या consensus।",
      poolTab: "उम्मीदवारों का संयोजन (RRF)",
      manualTab: "हाथ से चयन",
      poolDescription: "Candidate pooling Dense, Sparse और Hybrid retrieval को parallel चलाता है और rankings जोड़ता है, ताकि कई स्वतंत्र engines से मिले chunks ऊपर आएँ।",
      poolDepth: "समूह की गहराई (डिफ़ॉल्ट 10)",
      manualDescription: "Document को chunk-दर-chunk देखें और उत्तर वाले chunks चुनें। यह धीमा है और आपके निर्णय को मापता है, पर कोई retriever अपना लक्ष्य खुद तय नहीं करता।",
      manualBullets: ["Reference set से algorithmic bias हटाता है।", "Domain expert को relevance का सख्त मानदंड तय करने देता है।"],
      tableCaption: "तालिका 2. Sample query के लिए fused candidate ranking। Pool सीमा से नीचे की rows ground-truth set से बाहर हैं।",
      tableHeaders: ["Chunk", "किसने खोजा", "RRF"],
      chunkStatuses: ["Ground truth #1", "Ground truth #2", "Ground truth #3", "हटाया गया (rank > K)"],
      chunkTexts: {
        chunk_102: "सुराबाया की लड़ाई नवंबर 1945 में Brigadier A. W. S. Mallaby की मृत्यु के बाद हुई।",
        chunk_105: "इंडोनेशियाई स्वतंत्रता समर्थक मिलिशिया ने ब्रिटिश और भारतीय Allied सैन्य बलों का कड़ा प्रतिरोध किया।",
        chunk_109: "भारी जनहानि ने सुराबाया को राष्ट्रीय प्रतीक बना दिया; 10 नवंबर को Heroes' Day के रूप में मनाया जाता है।",
        chunk_118: "द्वितीय विश्व युद्ध के दौरान सुराबाया पूर्वी जावा का बड़ा औद्योगिक केंद्र था, जहाँ रणनीतिक बंदरगाह सुविधाएँ थीं।",
      },
      note: "Pooling retrievers को उसी consensus के विरुद्ध score करता है जिसे बनाने में उन्होंने मदद की। संरचनात्मक रूप से Hybrid, Dense या Sparse से उस consensus के अधिक निकट है। Pooled Precision@K और Recall@K को consensus से सहमति समझें, manually labeled ground truth नहीं।",
    },
    configure: {
      title: "हर run में क्या बदल सकते हैं",
      lede: "Deep Analysis sidebar चलाने से पहले matrix सीमित करती है और चुनाव batch में सहेजती है, ताकि हर result अपनी configuration दर्ज करे।",
      rows: [
        { title: "दस्तावेज़ खोज के तरीके", body: "Dense, sparse और hybrid का कोई भी subset।" },
        { title: "Models", body: "OpenRouter के किसी भी model का उपयोग; तीन defaults पहले से चुने हैं।" },
        { title: "Retrieval depth (Top-K)", body: "1–20, default 5—Precision@K वाला वही K।" },
        { title: "संदर्भ सत्य", body: "हाथ से चयन या उम्मीदवारों का संयोजन।" },
        { title: "Pool depth", body: "1–50, default 10—जानबूझकर Top-K से अधिक।" },
      ],
      fixedTitle: "हर run में जानबूझकर स्थिर",
      chunkingTitle: "Chunking",
      chunkingBody: "Ingest के समय एक बार लागू (512-character chunks, 50-character overlap)। बदलने पर document फिर से chunk होता है और stored chunks तथा उनसे जुड़ा ground truth बदल जाता है। अलग chunking के लिए दोबारा upload करें।",
      rerankerTitle: "Hybrid reranker",
      rerankerBody: "Cross-encoder ही Hybrid और Dense + Sparse के बीच एकमात्र अंतर है। इसे बंद करने पर Hybrid candidate pool वाला RRF fusion बन जाता है, इसलिए run को उसी algorithm के विरुद्ध score किया जाएगा।",
    },
    benchmark: {
      title: "उदाहरण सहित प्रक्रिया",
      lede: "हर method और model के sample retrieval results और answer देखें। तीन Ragas answer metrics निकालने के लिए अपना analysis चलाएँ।",
      methodLabel: "खोज की विधि",
      modelLabel: "उत्तर बनाने वाला मॉडल",
      documentLabel: "दस्तावेज़",
      documentTitle: "सुराबाया की लड़ाई (1945)",
      documentCategory: "ऐतिहासिक दस्तावेज़",
      queryLabel: "प्रश्न",
      query: "सुराबाया की लड़ाई किस वजह से हुई और इसे कैसे याद किया जाता है?",
      answerLabel: "बनाया गया उत्तर",
      chunksLabel: "मिले हुए अंश",
      scoresLabel: "अंक",
      retrievalLabel: "खोज",
      answerRagasLabel: "उत्तर · Ragas",
      answerNote: "इस sample के Ragas answer scores दर्ज नहीं हैं। उन्हें निकालने के लिए अपने document पर Deep Analysis चलाएँ।",
      methodNotes: ["Embeddings पर cosine similarity", "BM25 keyword scoring", "दोनों, cross-encoder द्वारा reranked"],
      sampleAnswers: [
        "सुराबाया की लड़ाई नवंबर 1945 में Brigadier A. W. S. Mallaby की हत्या के बाद तनाव बढ़ने पर शुरू हुई। इंडोनेशियाई मिलिशिया ने ब्रिटिश नेतृत्व वाली सेनाओं से लड़ाई की और भारी जनहानि हुई। इसे हर साल Heroes' Day के रूप में याद किया जाता है।",
        "1945 के अंत में Brigadier Mallaby की मृत्यु के बाद इंडोनेशियाई स्वतंत्रता सेनाएँ सुराबाया में Allied forces से भिड़ीं। यह प्रतिरोध राष्ट्रीय संप्रभुता का निर्णायक मोड़ बना और हर 10 नवंबर को Heroes' Day मनाया जाता है।",
        "Brigadier Mallaby की मृत्यु के बाद नवंबर 1945 में लड़ाई शुरू हुई। इंडोनेशियाई मिलिशिया ने Allied forces का कड़ा प्रतिरोध किया; आज इसे National Heroes' Day के रूप में याद किया जाता है।",
        "BM25 keyword matching को ‘Surabaya’, ‘Brigadier Mallaby’ और ‘November 10’ वाले chunks मिले। संघर्ष में भारी जनहानि हुई और इसे Heroes' Day के रूप में याद किया जाता है।",
        "Keyword search में Mallaby और Surabaya के सटीक शब्द मिले। नवंबर 1945 की लड़ाई को पूरे इंडोनेशिया में Heroes' Day के रूप में याद किया जाता है।",
        "Sparse BM25 को सटीक नामों वाले ऐतिहासिक record मिले। Brigadier Mallaby की मृत्यु से संघर्ष शुरू हुआ, जिसे हर 10 नवंबर को Heroes' Day के रूप में याद करते हैं।",
        "Hybrid retrieval ने vector semantic similarity और BM25 keyword matching जोड़ा, फिर cross-encoder से rerank किया। Brigadier A. W. S. Mallaby की मृत्यु ने नवंबर 1945 की लड़ाई शुरू की; 10 नवंबर को Heroes' Day मनाया जाता है।",
        "Cross-encoder reranking ने Dense vectors और BM25 keywords मिलाकर Gemini को पूरा context दिया। Brigadier Mallaby की मृत्यु से सुराबाया में तीखा शहरी प्रतिरोध हुआ, जिसे हर 10 नवंबर को Heroes' Day के रूप में याद करते हैं।",
        "MS-MARCO cross-encoder reranking से Claude Haiku 4.5 को सभी अहम ground-truth chunks मिले। Brigadier Mallaby की मृत्यु ने लड़ाई शुरू की, जो राष्ट्रीय स्वतंत्रता का निर्णायक क्षण बनी और Heroes' Day के रूप में मनाई जाती है।",
      ],
      chunkTexts: {
        "1": "सुराबाया की लड़ाई नवंबर 1945 में तनाव और ब्रिटिश Brigadier A. W. S. Mallaby की मृत्यु के बाद हुई।",
        "2": "इंडोनेशियाई स्वतंत्रता सेनानियों और मिलिशिया ने ब्रिटिश और भारतीय Allied troops का भीषण शहरी लड़ाई में प्रतिरोध किया।",
        "3": "संघर्ष में भारी जनहानि हुई और यह राष्ट्रीय प्रतिरोध का प्रतीक बना; हर 10 नवंबर को Heroes' Day मनाया जाता है।",
        "5": "द्वितीय विश्व युद्ध के दौरान सुराबाया पूर्वी जावा का प्रमुख औद्योगिक केंद्र और रणनीतिक बंदरगाह था।",
      },
    },
    comparison: {
      title: "मिलते-जुलते tools से तुलना",
      lede: "RAGReader एक साधारण vector store और सामान्य document-chat tool से कैसे अलग है।",
      caption: "तालिका 1. ✓ समर्थित · ○ आंशिक · — समर्थित नहीं।",
      headers: ["क्षमता", "RAGReader", "Vector RAG", "दस्तावेज़ चैट"],
      markLabels: ["हाँ", "आंशिक", "नहीं"],
      features: [
        { title: "नौ-pipeline evaluation matrix", body: "एक run में तीन retrieval methods × तीन models।" },
        { title: "Sparse BM25 keyword search", body: "सटीक terms, नाम और identifiers retrieval में बने रहते हैं।" },
        { title: "पूर्ण RAG observability और tracing", body: "Per-span latency waterfall और “यह उत्तर क्यों?” candidate inspector।" },
        { title: "Evaluation Lab और golden datasets", body: "Custom test sets, automated batch experiments और bootstrap CIs।" },
        { title: "Deep Research platform", body: "कई documents में claim verification, comparison matrices और automated synthesis।" },
        { title: "OpenRouter free tier और shuffled failover", body: "मुफ़्त embedding और AI models के बीच automatic switching से zero-cost संचालन।" },
        { title: "Cross-encoder reranking", body: "ms-marco-MiniLM हर candidate को query के सामने score करता है।" },
        { title: "Pooled ground truth (RRF)", body: "हर retriever से बना consensus reference set।" },
        { title: "Retrieval और answer metrics", body: "Precision@K, Recall@K, F1@K और Ragas answer evaluation।" },
        { title: "Streaming results", body: "हर pipeline पूरा होते ही WebSocket पर report होता है।" },
        { title: "एक API key", body: "OpenRouter सभी LLM और embeddings देता है।" },
        { title: "Self-hostable", body: "MIT लाइसेंस, एक Docker Compose file।" },
      ],
    },
    stack: {
      title: "कार्यान्वयन",
      lede: "कोई hidden service नहीं: पूरा system एक Docker Compose file और एक OpenRouter key से चलता है।",
      rows: [
        { title: "OpenRouter Free Tier", body: "बिना लागत embeddings और generation, 14-model shuffled failover के साथ।" },
        { title: "Django + DRF", body: "REST API, workspace persistence और auth।" },
        { title: "Channels + Daphne", body: "Analysis results और live updates की WebSocket streaming।" },
        { title: "Celery + Redis", body: "Background document indexing, evaluation experiments और research tasks।" },
        { title: "PostgreSQL", body: "Workspaces, documents, chunks, pipeline versions, runs और datasets।" },
        { title: "rank-bm25 + NLTK", body: "Sparse keyword retrieval और tokenization।" },
        { title: "Ollama", body: "Local cross-encoder और embedding reranking।" },
        { title: "Evaluation Lab", body: "Golden datasets, batch matrix experiments और paired bootstrap CIs।" },
        { title: "Research Engine", body: "Multi-document claim verification, synthesis और citation auditing।" },
        { title: "Observability Tracer", body: "Per-span latency waterfalls, provenance tracking और Why-This-Answer।" },
        { title: "React + Vite + Tailwind", body: "तेज़, academic-style responsive interface।" },
      ],
    },
    quickstart: {
      title: "खुद चलाएँ",
      lede: "Repository clone करें, OpenRouter key जोड़ें और Docker Compose शुरू करें।",
      shell: "Shell",
      copy: "कॉपी करें",
      copied: "कॉपी हो गया",
      commandComment: "# अपनी OPENROUTER_API_KEY जोड़ें",
      summary: "पूरा stack Docker में चलता है। MIT लाइसेंस।",
      readme: "README",
    },
    faq: {
      title: "सवाल",
      items: [
        { title: "RAGReader असल में क्या करता है?", body: "Workspace में documents जोड़ें, सवाल पूछें और सटीक source text से जुड़े citations वाले streamed answers पाएँ। Retrieval latency और provenance trace करें, Deep Analysis में नौ pipelines compare करें, Evaluation Lab में batch benchmarks चलाएँ या Deep Research से कई documents जाँचें।" },
        { title: "Free model tier और shuffling कैसे काम करते हैं?", body: "RAGReader embeddings और answer generation के लिए OpenRouter के मुफ़्त models default रूप में इस्तेमाल करता है। Rate limit (429) या अस्थायी load spike पर stream शुरू होने से पहले engine 14 मुफ़्त models के बीच automatic shuffle/failover करता है।" },
        { title: "Evaluation Lab क्या है?", body: "CSV/JSON golden datasets upload करें, live chat से test queries चुनें और automated batch experiments चलाएँ। Retrieval और generation metrics score करें और paired bootstrap confidence intervals के साथ runs compare करें।" },
        { title: "Deep Research platform क्या करता है?", body: "Research tab कई documents की background जाँच करता है: evidence से claims verify करना, हर citation का confidence और stance निकालना, papers की synthesis, comparison matrices, structured data extraction और verifiable citations वाली Markdown reports।" },
        { title: "RAG observability और “यह उत्तर क्यों?” कैसे काम करते हैं?", body: "हर chat turn query rewrite, embeddings, index cache, search candidates और generation latency की bounded trace रखता है। Inspector waterfall, Dense/BM25 candidate scores और चुने या हटाए गए passages के कारण दिखाता है।" },
        { title: "मैं क्या upload कर सकता हूँ?", body: "25 MB तक PDF, Word (DOCX), plain text या Markdown; server द्वारा साफ़ किया गया web URL; या सीधे paste किया गया text। हर item workspace document बनता है और background में index होता है।" },
        { title: "क्या अपनी API keys चाहिए?", body: "Hosted app में नहीं—यह automatic model shuffling के साथ OpenRouter free tier चलाता है। Self-host करने पर एक OPENROUTER_API_KEY generation, मुफ़्त embeddings और evaluation judges के लिए पर्याप्त है।" },
        { title: "क्या यह open source है?", body: "हाँ—GitHub पर MIT लाइसेंस के साथ उपलब्ध है और Docker Compose से self-host किया जा सकता है।" },
      ],
    },
    closing: {
      title: "अपने लिए महत्वपूर्ण document पर आज़माएँ",
      body: "तुलना तभी उपयोगी है जब वह आपके अपने content पर हो—यही इसका उद्देश्य है। Source जोड़ें और कुछ सेकंड में पहला उत्तर पाएँ।",
      addDocument: "Document जोड़ें",
      walkthrough: "Walkthrough पढ़ें",
      courses: "RAG courses लें",
    },
    footer: {
      tagline: "ऐसा document QA जो अपना काम दिखाता है: हर retrieval method, model और score साथ-साथ।",
      onPage: "इस पेज पर",
      resources: "संसाधन",
      project: "Project",
      walkthrough: "Walkthrough guide",
      courses: "RAG courses",
      readme: "README",
      license: "MIT लाइसेंस",
      source: "GitHub पर source",
      issues: "समस्या ट्रैकर",
      chattyDesk: "ChattyDesk (Model Lab)",
      openRouter: "OpenRouter",
      projectPurpose: "यह project शैक्षिक उद्देश्यों के लिए nevatal.id पर है।",
      legalLine: "© {year} RAGReader · MIT open source · Self-hostable RAG workbench",
      privacy: "गोपनीयता नीति",
      terms: "सेवा की शर्तें",
      backToTop: "↑ ऊपर जाएँ",
    },
  },
};

export function getLandingPageCopy(locale: Locale) {
  return translations[locale];
}
