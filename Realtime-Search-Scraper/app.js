(function (globalScope) {
  'use strict';

  /* ============================================================================
     1. KAMUS SINONIM & KONTEKS BILINGUAL (INDONESIA & INGGRIS)
     ============================================================================ */
  const CONTEXT_CLUSTERS = [
    {
      id: 'conflict_war',
      triggers: [
        'conflict', 'konflik', 'perang', 'war', 'armed conflict', 'konflik bersenjata',
        'military conflict', 'konflik militer', 'territorial dispute', 'international conflict',
        'konflik internasional', 'invasi', 'invasion', 'geopolitik', 'geopolitical',
        'geopolitical conflict', 'sengketa', 'dispute', 'ketegangan', 'tension',
        'perselisihan', 'militer', 'pertikaian', 'sengketa wilayah', 'gencatan senjata',
        'ceasefire', 'pertempuran'
      ],
      idTerms: [
        'konflik', 'perang', 'ketegangan', 'sengketa', 'perselisihan',
        'konflik bersenjata', 'konflik militer', 'sengketa wilayah', 'konflik internasional',
        'invasi', 'geopolitik', 'keamanan', 'militer', 'pertikaian'
      ],
      enTerms: [
        'conflict', 'war', 'armed conflict', 'military conflict', 'territorial dispute',
        'geopolitical conflict', 'international conflict', 'dispute', 'tension',
        'invasion', 'security', 'military'
      ]
    },
    {
      id: 'ai_ml',
      triggers: [
        'ai', 'a.i', 'artificial intelligence', 'kecerdasan buatan', 'machine learning',
        'deep learning', 'neural network', 'generative ai', 'genai',
        'large language model', 'llm', 'pembelajaran mesin', 'jaringan saraf tiruan',
        'chatbot', 'nlp', 'computer vision'
      ],
      idTerms: [
        'kecerdasan buatan', 'artificial intelligence', 'pembelajaran mesin',
        'machine learning', 'deep learning', 'generative ai', 'otomasi'
      ],
      enTerms: [
        'artificial intelligence', 'machine learning', 'deep learning',
        'neural network', 'generative ai', 'large language model'
      ]
    },
    {
      id: 'climate_change',
      triggers: [
        'climate change', 'perubahan iklim', 'pemanasan global', 'global warming',
        'emisi karbon', 'carbon emission', 'climate crisis', 'krisis iklim',
        'greenhouse gases', 'gas rumah kaca', 'environmental change', 'dekarbonisasi',
        'net zero', 'efek rumah kaca'
      ],
      idTerms: [
        'perubahan iklim', 'pemanasan global', 'emisi karbon', 'krisis iklim',
        'gas rumah kaca', 'perubahan lingkungan', 'dekarbonisasi'
      ],
      enTerms: [
        'climate change', 'global warming', 'climate crisis',
        'greenhouse gases', 'carbon emission', 'environmental change'
      ]
    },
    {
      id: 'economy_finance',
      triggers: [
        'ekonomi', 'economy', 'keuangan', 'finance', 'inflasi', 'inflation',
        'investasi', 'investment', 'pasar', 'market', 'pertumbuhan ekonomi',
        'economic growth', 'krisis keuangan', 'financial crisis', 'makroekonomi',
        'resesi', 'recession', 'suku bunga', 'pdb', 'gdp'
      ],
      idTerms: [
        'ekonomi', 'keuangan', 'inflasi', 'investasi', 'pasar',
        'pertumbuhan ekonomi', 'krisis keuangan', 'makroekonomi', 'suku bunga'
      ],
      enTerms: [
        'economy', 'economic growth', 'finance', 'inflation',
        'investment', 'financial crisis', 'macroeconomics'
      ]
    },
    {
      id: 'cybersecurity',
      triggers: [
        'cybersecurity', 'keamanan siber', 'siber', 'cyber', 'hacker', 'peretasan',
        'ransomware', 'malware', 'kebocoran data', 'data breach', 'phishing', 'keamanan digital'
      ],
      idTerms: [
        'keamanan siber', 'serangan siber', 'peretasan', 'kebocoran data',
        'ransomware', 'perlindungan data'
      ],
      enTerms: [
        'cybersecurity', 'cyber attack', 'data breach', 'ransomware', 'information security'
      ]
    },
    {
      id: 'health_medicine',
      triggers: [
        'kesehatan', 'health', 'medis', 'medical', 'penyakit', 'disease',
        'rumah sakit', 'hospital', 'kesehatan masyarakat', 'public health',
        'vaksin', 'vaccine', 'imunisasi', 'obat', 'terapi'
      ],
      idTerms: [
        'kesehatan', 'kesehatan masyarakat', 'medis', 'layanan kesehatan',
        'penyakit', 'vaksinasi'
      ],
      enTerms: [
        'public health', 'healthcare', 'medical', 'disease', 'epidemiology'
      ]
    },
    {
      id: 'pandemic_virus',
      triggers: [
        'pandemi', 'pandemic', 'wabah', 'outbreak', 'epidemi', 'epidemic',
        'virus', 'covid', 'infeksi', 'infection', 'penularan'
      ],
      idTerms: ['pandemi', 'wabah', 'epidemi', 'virus', 'penyakit menular'],
      enTerms: ['pandemic', 'outbreak', 'epidemic', 'infectious disease', 'virology']
    },
    {
      id: 'energy_renewable',
      triggers: [
        'energi', 'energy', 'energi terbarukan', 'renewable energy', 'listrik',
        'electricity', 'solar', 'tenaga surya', 'transisi energi', 'energy transition',
        'bbm', 'minyak bumi', 'batu bara', 'geotermal', 'hidrogen'
      ],
      idTerms: [
        'energi', 'energi terbarukan', 'transisi energi', 'listrik',
        'tenaga surya', 'ketahanan energi'
      ],
      enTerms: [
        'energy', 'renewable energy', 'energy transition', 'clean energy', 'solar power'
      ]
    },
    {
      id: 'law_regulation',
      triggers: [
        'hukum', 'law', 'regulasi', 'regulation', 'undang-undang', 'legislation',
        'peraturan', 'pengadilan', 'court', 'pidana', 'perdata', 'konstitusi', 'kebijakan hukum'
      ],
      idTerms: ['hukum', 'regulasi', 'undang-undang', 'peraturan', 'penegakan hukum'],
      enTerms: ['law', 'legislation', 'regulation', 'legal framework', 'jurisprudence']
    },
    {
      id: 'education',
      triggers: [
        'pendidikan', 'education', 'sekolah', 'school', 'universitas', 'university',
        'kurikulum', 'curriculum', 'mahasiswa', 'guru', 'literasi', 'beasiswa', 'edtech'
      ],
      idTerms: ['pendidikan', 'kurikulum', 'pembelajaran', 'literasi', 'perguruan tinggi'],
      enTerms: ['education', 'higher education', 'curriculum', 'learning', 'pedagogy']
    },
    {
      id: 'politics_democracy',
      triggers: [
        'politik', 'politics', 'pemilu', 'election', 'demokrasi', 'democracy',
        'pemerintah', 'government', 'kebijakan publik', 'public policy', 'parlemen', 'koalisi'
      ],
      idTerms: ['politik', 'pemilu', 'demokrasi', 'kebijakan publik', 'pemerintahan'],
      enTerms: ['politics', 'election', 'democracy', 'public policy', 'governance']
    },
    {
      id: 'food_agriculture',
      triggers: [
        'pangan', 'food', 'pertanian', 'agriculture', 'ketahanan pangan', 'food security',
        'beras', 'panen', 'petani', 'irigasi', 'agribisnis', 'pupuk'
      ],
      idTerms: ['ketahanan pangan', 'pangan', 'pertanian', 'agribisnis', 'produksi pangan'],
      enTerms: ['food security', 'agriculture', 'crop production', 'agribusiness']
    },
    {
      id: 'corruption_governance',
      triggers: [
        'korupsi', 'corruption', 'suap', 'bribery', 'kpk', 'anti korupsi',
        'gratifikasi', 'transparansi', 'akuntabilitas', 'pencucian uang'
      ],
      idTerms: ['korupsi', 'pemberantasan korupsi', 'transparansi', 'tata kelola'],
      enTerms: ['corruption', 'anti-corruption', 'governance', 'bribery', 'transparency']
    },
    {
      id: 'disaster',
      triggers: [
        'bencana', 'disaster', 'gempa', 'earthquake', 'banjir', 'flood',
        'tsunami', 'longsor', 'landslide', 'mitigasi bencana', 'gunung berapi', 'kekeringan'
      ],
      idTerms: ['bencana alam', 'mitigasi bencana', 'gempa bumi', 'banjir', 'darurat bencana'],
      enTerms: ['natural disaster', 'disaster mitigation', 'earthquake', 'flood', 'emergency response']
    },
    {
      id: 'environment_ecology',
      triggers: [
        'lingkungan', 'environment', 'ekologi', 'ecology', 'polusi', 'pollution',
        'hutan', 'deforestasi', 'deforestation', 'sampah', 'waste', 'keanekaragaman hayati', 'biodiversity'
      ],
      idTerms: ['lingkungan hidup', 'polusi', 'deforestasi', 'ekologi', 'konservasi'],
      enTerms: ['environment', 'ecology', 'pollution', 'deforestation', 'biodiversity']
    },
    {
      id: 'maritime_ocean',
      triggers: [
        'maritim', 'maritime', 'kelautan', 'laut', 'ocean', 'perikanan', 'fisheries',
        'pelabuhan', 'port', 'kapal', 'ekonomi biru', 'blue economy'
      ],
      idTerms: ['maritim', 'kelautan', 'perikanan', 'ekonomi biru', 'keamanan laut'],
      enTerms: ['maritime', 'ocean', 'marine', 'fisheries', 'blue economy']
    },
    {
      id: 'transportation_infra',
      triggers: [
        'transportasi', 'transportation', 'infrastruktur', 'infrastructure',
        'kereta', 'bandara', 'jalan tol', 'logistik', 'logistics', 'mobilitas', 'kendaraan listrik'
      ],
      idTerms: ['transportasi', 'infrastruktur', 'logistik', 'mobilitas', 'transportasi publik'],
      enTerms: ['transportation', 'infrastructure', 'logistics', 'public transit', 'mobility']
    },
    {
      id: 'poverty_welfare',
      triggers: [
        'kemiskinan', 'poverty', 'kesejahteraan', 'welfare', 'ketimpangan', 'inequality',
        'bantuan sosial', 'subsidi', 'pengangguran', 'unemployment'
      ],
      idTerms: ['kemiskinan', 'ketimpangan sosial', 'kesejahteraan', 'pengangguran'],
      enTerms: ['poverty', 'social welfare', 'income inequality', 'unemployment']
    },
    {
      id: 'labor_employment',
      triggers: [
        'tenaga kerja', 'labor', 'buruh', 'pekerja', 'upah', 'wage', 'phk',
        'ketenagakerjaan', 'employment', 'serikat pekerja'
      ],
      idTerms: ['ketenagakerjaan', 'tenaga kerja', 'upah', 'pasar kerja'],
      enTerms: ['labor market', 'employment', 'workforce', 'wages']
    },
    {
      id: 'trade_export',
      triggers: [
        'perdagangan', 'trade', 'ekspor', 'export', 'impor', 'import', 'tarif',
        'tariff', 'bea cukai', 'rantai pasok', 'supply chain', 'hilirisasi'
      ],
      idTerms: ['perdagangan', 'ekspor impor', 'rantai pasok', 'tarif perdagangan'],
      enTerms: ['international trade', 'export', 'import', 'supply chain', 'tariff']
    },
    {
      id: 'blockchain_crypto',
      triggers: [
        'blockchain', 'kripto', 'crypto', 'cryptocurrency', 'bitcoin', 'web3',
        'aset digital', 'defi', 'tokenisasi'
      ],
      idTerms: ['blockchain', 'aset kripto', 'cryptocurrency', 'aset digital'],
      enTerms: ['blockchain', 'cryptocurrency', 'digital assets', 'distributed ledger']
    },
    {
      id: 'biotech_genetics',
      triggers: [
        'bioteknologi', 'biotechnology', 'genetika', 'genetics', 'crispr', 'dna',
        'genom', 'genome', 'bioinformatika'
      ],
      idTerms: ['bioteknologi', 'genetika', 'rekayasa genetika', 'genomik'],
      enTerms: ['biotechnology', 'genetics', 'genomics', 'crispr', 'molecular biology']
    },
    {
      id: 'space_astronomy',
      triggers: [
        'antariksa', 'space', 'luar angkasa', 'astronomi', 'astronomy', 'satelit',
        'satellite', 'roket', 'nasa', 'orbit'
      ],
      idTerms: ['antariksa', 'luar angkasa', 'satelit', 'astronomi', 'eksplorasi antariksa'],
      enTerms: ['space exploration', 'astronomy', 'satellite', 'aerospace']
    },
    {
      id: 'psychology_mental',
      triggers: [
        'psikologi', 'psychology', 'kesehatan mental', 'mental health', 'stres',
        'stress', 'depresi', 'depression', 'kecemasan', 'anxiety'
      ],
      idTerms: ['psikologi', 'kesehatan mental', 'kesejahteraan psikologis', 'stres'],
      enTerms: ['psychology', 'mental health', 'anxiety', 'depression', 'wellbeing']
    },
    {
      id: 'nutrition_stunting',
      triggers: [
        'stunting', 'gizi', 'nutrition', 'malnutrisi', 'malnutrition', 'gizi buruk',
        'kesehatan anak', 'tumbuh kembang'
      ],
      idTerms: ['stunting', 'gizi', 'malnutrisi', 'kesehatan anak', 'pemenuhan gizi'],
      enTerms: ['stunting', 'child nutrition', 'malnutrition', 'public nutrition']
    },
    {
      id: 'technology_digital',
      triggers: [
        'teknologi', 'technology', 'inovasi teknologi', 'digital', 'perangkat lunak',
        'software', 'hardware', 'iot', 'internet of things', 'cloud computing',
        'komputasi', 'aplikasi', 'startup'
      ],
      idTerms: ['teknologi', 'teknologi digital', 'inovasi teknologi', 'perangkat lunak', 'komputasi'],
      enTerms: ['technology', 'digital technology', 'software', 'computing', 'innovation']
    },
    {
      id: 'semiconductor_tech',
      triggers: [
        'semikonduktor', 'semiconductor', 'chip', 'microchip', 'prosesor',
        'komputasi kuantum', 'quantum computing'
      ],
      idTerms: ['semikonduktor', 'teknologi chip', 'prosesor', 'komputasi kuantum'],
      enTerms: ['semiconductor', 'microelectronics', 'microchip', 'quantum computing']
    },
    {
      id: 'fintech_banking',
      triggers: [
        'fintech', 'perbankan', 'banking', 'bank', 'pembayaran digital', 'qris',
        'pinjaman online', 'inklusi keuangan', 'financial inclusion'
      ],
      idTerms: ['fintech', 'perbankan', 'inklusi keuangan', 'pembayaran digital'],
      enTerms: ['fintech', 'banking', 'financial inclusion', 'digital payments']
    },
    {
      id: 'urban_housing',
      triggers: [
        'urbanisasi', 'urbanization', 'perkotaan', 'urban', 'perumahan', 'housing',
        'tata kota', 'kota cerdas', 'smart city', 'kemacetan'
      ],
      idTerms: ['perkotaan', 'urbanisasi', 'tata kota', 'perumahan', 'kota cerdas'],
      enTerms: ['urbanization', 'urban planning', 'housing', 'smart city']
    },
    {
      id: 'human_rights_migration',
      triggers: [
        'hak asasi', 'ham', 'human rights', 'pengungsi', 'refugee', 'migrasi',
        'migration', 'kemanusiaan', 'humanitarian'
      ],
      idTerms: ['hak asasi manusia', 'kemanusiaan', 'pengungsi', 'migrasi'],
      enTerms: ['human rights', 'humanitarian', 'refugee', 'migration']
    }
  ];

  // Kamus padanan kata dasar Indonesia <-> Inggris untuk kata di luar cluster utama
  const BILINGUAL_ROOTS = {
    air: 'water', water: 'air',
    udara: 'air',
    tanah: 'soil', soil: 'tanah',
    laut: 'ocean', ocean: 'laut',
    hutan: 'forest', forest: 'hutan',
    emas: 'gold', gold: 'emas',
    nikel: 'nickel', nickel: 'nikel',
    tembaga: 'copper', copper: 'tembaga',
    litium: 'lithium', lithium: 'litium',
    baterai: 'battery', battery: 'baterai',
    pajak: 'tax', tax: 'pajak',
    utang: 'debt', debt: 'utang',
    harga: 'price', price: 'harga',
    beras: 'rice', rice: 'beras',
    minyak: 'oil', oil: 'minyak',
    batubara: 'coal', coal: 'batubara',
    surya: 'solar', solar: 'surya',
    angin: 'wind', wind: 'angin',
    nuklir: 'nuclear', nuclear: 'nuklir',
    sampah: 'waste', waste: 'sampah',
    plastik: 'plastic', plastic: 'plastik',
    daur: 'recycle', recycle: 'daur ulang',
    anak: 'child', child: 'anak',
    perempuan: 'women', women: 'perempuan',
    wanita: 'women',
    pemuda: 'youth', youth: 'pemuda',
    desa: 'village', village: 'desa',
    kota: 'city', city: 'kota',
    budaya: 'culture', culture: 'budaya',
    sejarah: 'history', history: 'sejarah',
    bahasa: 'language', language: 'bahasa',
    media: 'media',
    data: 'data',
    privasi: 'privacy', privacy: 'privasi',
    keamanan: 'security', security: 'keamanan',
    pertahanan: 'defense', defense: 'pertahanan',
    kebijakan: 'policy', policy: 'kebijakan',
    riset: 'research', research: 'riset',
    penelitian: 'research',
    inovasi: 'innovation', innovation: 'inovasi',
    industri: 'industry', industry: 'industri',
    pariwisata: 'tourism', tourism: 'pariwisata',
    olahraga: 'sports', sports: 'olahraga',
    kanker: 'cancer', cancer: 'kanker',
    diabetes: 'diabetes',
    jantung: 'cardiovascular',
    iklim: 'climate', climate: 'iklim',
    cuaca: 'weather', weather: 'cuaca',
    banjir: 'flood', flood: 'banjir',
    gempa: 'earthquake', earthquake: 'gempa',
    kereta: 'railway', railway: 'kereta',
    kapal: 'ship', ship: 'kapal',
    pesawat: 'aircraft', aircraft: 'pesawat',
    mobil: 'automotive', automotive: 'otomotif',
    listrik: 'electric', electric: 'listrik',
    kualitas: 'quality', quality: 'kualitas',
    produktivitas: 'productivity', productivity: 'produktivitas',
    ekosistem: 'ecosystem', ecosystem: 'ekosistem',
    populasi: 'population', population: 'populasi',
    kependudukan: 'demographics', demographics: 'demografi',
    ketahanan: 'resilience', resilience: 'ketahanan',
    keberlanjutan: 'sustainability', sustainability: 'keberlanjutan',
    berkelanjutan: 'sustainable', sustainable: 'berkelanjutan',
    digitalisasi: 'digitalization', digitalization: 'digitalisasi',
    transformasi: 'transformation', transformation: 'transformasi'
  };

  const STOPWORDS = new Set([
    'dan', 'atau', 'yang', 'di', 'ke', 'dari', 'untuk', 'pada', 'dengan', 'dalam',
    'adalah', 'oleh', 'sebagai', 'akan', 'ini', 'itu', 'tentang', 'terhadap',
    'the', 'and', 'or', 'of', 'in', 'to', 'for', 'on', 'with', 'by', 'as', 'is', 'at', 'a', 'an'
  ]);

  /* ============================================================================
     2. KONFIGURASI ADAPTER, ANTREAN, CACHE & UTILITAS KEAMANAN
     ============================================================================ */
  const REQUEST_TIMEOUT_MS = 8500;
  const DIRECT_RSS_TIMEOUT_MS = 2200;
  const RSS_ADAPTER_TIMEOUT_MS = 4800;
  const RSS_MAX_RETRIES_ON_503 = 2;
  const RSS_BASE_BACKOFF_MS = 400;
  const RSS_MIN_WAVE_GAP_MS = 180;

  // OpenAlex Rate Limiter & Serialized Queue Config
  const OPENALEX_MAX_ACTIVE = 1;
  const OPENALEX_MIN_INTERVAL_MS = 350;
  const OPENALEX_MAX_RETRIES = 2;
  const OPENALEX_BASE_BACKOFF_MS = 700;
  const OPENALEX_MAX_RETRY_AFTER_WAIT_MS = 5000;
  const OPENALEX_QUERY_CACHE_TTL_MS = 5 * 60 * 1000;

  const CACHE_TTL_MS = 5 * 60 * 1000;
  const MAX_CACHE_ENTRIES = 30;
  const VALID_BATCH_SIZES = [25, 50, 75, 100];
  const LOCAL_STATE_STORAGE_KEY = 'searchnews_local_session_v2';

  const searchCache = new Map();
  const rssUrlCache = new Map();
  const rssAdapterCooldowns = new Map();
  const inFlightRssRequests = new Map();
  const openAlexQueryCache = new Map();
  const inFlightOpenAlexRequests = new Map();
  const inFlightSearches = new Map();
  const batchSessions = new Map();
  let preferredRssAdapter = null;

  function sanitizeText(str) {
    if (typeof str !== 'string') return '';
    return str.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function sanitizeUrl(rawUrl) {
    if (typeof rawUrl !== 'string') return '';
    const trimmed = rawUrl.trim();
    if (!trimmed) return '';
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.href;
      }
      return '';
    } catch (_err) {
      return '';
    }
  }

  function stripHtmlToText(htmlString) {
    if (typeof htmlString !== 'string' || !htmlString.trim()) return '';
    if (typeof DOMParser !== 'undefined') {
      try {
        const doc = new DOMParser().parseFromString(htmlString, 'text/html');
        return sanitizeText(doc.body ? doc.body.textContent || '' : '');
      } catch (_err) {
        // Fallback regex if DOMParser fails
      }
    }
    return sanitizeText(htmlString.replace(/<[^>]*>/g, ' '));
  }

  function normalizeToken(token) {
    let t = token.toLowerCase().replace(/[^a-z0-9-]/g, '');
    if (t.length <= 3) return t;
    // Light Indonesian prefix/suffix normalization
    t = t.replace(/^(mem|men|meng|meny|me|ber|per|pe|ter)/, '');
    if (t.length > 5) {
      t = t.replace(/(kan|nya|isasi)$/, '');
    }
    // Light English suffix normalization
    if (t.length > 5) {
      t = t.replace(/(ing|ied|ies|ment|ness)$/, '');
    } else if (t.length > 4) {
      t = t.replace(/(ed|es|s)$/, '');
    }
    return t;
  }

  function mapCognateVariant(token) {
    const clean = token.toLowerCase();
    const variants = [];
    if (clean.endsWith('asi') && clean.length > 5) {
      variants.push(clean.slice(0, -3) + 'ation');
    } else if (clean.endsWith('ation') && clean.length > 7) {
      variants.push(clean.slice(0, -5) + 'asi');
    }
    if (clean.endsWith('tas') && clean.length > 5) {
      variants.push(clean.slice(0, -3) + 'ty');
    } else if (clean.endsWith('logi') && clean.length > 5) {
      variants.push(clean.slice(0, -1) + 'y');
    } else if (clean.endsWith('logy') && clean.length > 5) {
      variants.push(clean.slice(0, -1) + 'i');
    } else if (clean.endsWith('isme') && clean.length > 5) {
      variants.push(clean.slice(0, -1));
    } else if (clean.endsWith('ism') && clean.length > 5) {
      variants.push(clean + 'e');
    } else if (clean.endsWith('ik') && clean.length > 4) {
      variants.push(clean.slice(0, -1) + 'c');
    }
    return variants;
  }

  function tokenizeQuery(query) {
    return sanitizeText(query)
      .toLowerCase()
      .split(/[\s,;/|]+/)
      .map((t) => t.replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, ''))
      .filter((t) => t.length > 0 && !STOPWORDS.has(t));
  }

  function uniqueCaseInsensitive(list) {
    const seen = new Set();
    const out = [];
    for (const item of list) {
      const cleaned = sanitizeText(item);
      if (!cleaned) continue;
      const key = cleaned.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        out.push(cleaned);
      }
    }
    return out;
  }

  /* ============================================================================
     3. SMART CONTEXT EXPANSION ENGINE (HYBRID LOKAL)
     ============================================================================ */
  function expandQueryContext(rawQuery) {
    const original = sanitizeText(rawQuery);
    const lowerOriginal = original.toLowerCase();
    const tokens = tokenizeQuery(original);
    const normalizedTokens = tokens.map(normalizeToken).filter(Boolean);

    const matchedClusters = [];
    for (const cluster of CONTEXT_CLUSTERS) {
      let score = 0;
      for (const trig of cluster.triggers) {
        const tLower = trig.toLowerCase();
        if (lowerOriginal === tLower) {
          score += 10;
        } else if (
          lowerOriginal.includes(tLower) ||
          (tLower.length >= 3 && tokens.includes(tLower))
        ) {
          score += 5;
        } else {
          const trigNorm = normalizeToken(tLower);
          if (trigNorm.length >= 3 && normalizedTokens.includes(trigNorm)) {
            score += 3;
          }
        }
      }
      if (score > 0) {
        matchedClusters.push({ cluster, score });
      }
    }

    matchedClusters.sort((a, b) => b.score - a.score);
    const topClusters = matchedClusters.slice(0, 2).map((m) => m.cluster);

    let idTerms = [];
    let enTerms = [];

    for (const c of topClusters) {
      idTerms = idTerms.concat(c.idTerms);
      enTerms = enTerms.concat(c.enTerms);
    }

    // Token-level bilingual root & cognate expansion (handles unseen/hybrid topics)
    const tokenTranslations = [];
    for (const tok of tokens) {
      if (BILINGUAL_ROOTS[tok]) {
        tokenTranslations.push(BILINGUAL_ROOTS[tok]);
      } else {
        const stem = normalizeToken(tok);
        if (BILINGUAL_ROOTS[stem]) {
          tokenTranslations.push(BILINGUAL_ROOTS[stem]);
        }
      }
      const cognates = mapCognateVariant(tok);
      for (const cog of cognates) {
        tokenTranslations.push(cog);
      }
    }

    // Combine bilingual translated phrase when multiple tokens translate cleanly
    if (tokens.length > 1) {
      const translatedPhrase = tokens
        .map((tok) => BILINGUAL_ROOTS[tok] || mapCognateVariant(tok)[0] || tok)
        .join(' ');
      if (translatedPhrase.toLowerCase() !== lowerOriginal) {
        tokenTranslations.unshift(translatedPhrase);
      }
    }

    idTerms = uniqueCaseInsensitive(idTerms);
    enTerms = uniqueCaseInsensitive(enTerms);
    const dynamicVariants = uniqueCaseInsensitive(tokenTranslations);

    const allExpandedTerms = uniqueCaseInsensitive([
      original,
      ...idTerms,
      ...enTerms,
      ...dynamicVariants
    ]).filter((term) => term.toLowerCase() !== lowerOriginal);

    // Build multi-wave ordered query variations for genuine Google News RSS batch pagination
    const newsQueries = [];
    const seenNewsQ = new Set();
    function pushNewsQuery(q, edition, label) {
      const cleaned = sanitizeText(q);
      if (!cleaned) return;
      const key = `${edition}::${cleaned.toLowerCase()}`;
      if (!seenNewsQ.has(key)) {
        seenNewsQ.add(key);
        newsQueries.push({ query: cleaned, edition, label });
      }
    }

    const quoteIfPhrase = (t) => (t.includes(' ') ? `"${t}"` : t);
    const idPrimaryGroup = idTerms
      .filter((t) => t.toLowerCase() !== lowerOriginal)
      .slice(0, 4)
      .map(quoteIfPhrase);
    const idSecondaryGroup = idTerms.slice(4, 9).map(quoteIfPhrase);
    const enPrimaryGroup = enTerms.slice(0, 4).map(quoteIfPhrase);
    const enSecondaryGroup = enTerms.slice(4, 9).map(quoteIfPhrase);

    // Wave 1: Primary Indonesian & International feeds
    pushNewsQuery(original, 'id', 'Gelombang 1: Kueri utama (ID)');

    if (idPrimaryGroup.length > 0) {
      pushNewsQuery(idPrimaryGroup.join(' OR '), 'id', 'Gelombang 1: Ekspansi sinonim ID');
    } else if (dynamicVariants.length > 0) {
      const dynOr = dynamicVariants.slice(0, 3).map(quoteIfPhrase).join(' OR ');
      pushNewsQuery(`${original} OR ${dynOr}`, 'id', 'Gelombang 1: Variasi token bilingual');
    } else {
      pushNewsQuery(`${original} Indonesia`, 'id', 'Gelombang 1: Konteks berita Indonesia');
    }

    if (enPrimaryGroup.length > 0) {
      pushNewsQuery(enPrimaryGroup.join(' OR '), 'en', 'Gelombang 1: Konteks internasional (EN-US)');
    } else if (dynamicVariants.length > 0) {
      pushNewsQuery(dynamicVariants[0], 'en', 'Gelombang 1: Padanan internasional (EN-US)');
    } else {
      pushNewsQuery(original, 'en', 'Gelombang 1: Berita internasional relevan (EN-US)');
    }

    // Wave 2: Secondary context terms & 7-day window
    if (idSecondaryGroup.length > 0) {
      pushNewsQuery(idSecondaryGroup.join(' OR '), 'id', 'Gelombang 2: Konteks terkait lanjutan (ID)');
    } else {
      pushNewsQuery(`${original} terkini`, 'id', 'Gelombang 2: Berita terkini (ID)');
    }

    const enPrimaryExpr = enPrimaryGroup.length > 0 ? enPrimaryGroup.slice(0, 3).join(' OR ') : dynamicVariants[0] || original;
    const idPrimaryExpr = idPrimaryGroup.length > 0 ? idPrimaryGroup.slice(0, 3).join(' OR ') : original;

    pushNewsQuery(`(${idPrimaryExpr}) when:7d`, 'id', 'Gelombang 2: Rentang 7 hari (ID)');
    if (enSecondaryGroup.length > 0) {
      pushNewsQuery(enSecondaryGroup.join(' OR '), 'en', 'Gelombang 2: Ekspansi sinonim lanjutan (EN-US)');
    } else {
      pushNewsQuery(`(${enPrimaryExpr}) when:7d`, 'en', 'Gelombang 2: Rentang 7 hari (EN-US)');
    }

    // Wave 3: 30-day archive, regional editions (SG / GB), and 1-year window
    pushNewsQuery(`(${idPrimaryExpr}) when:30d`, 'id', 'Gelombang 3: Arsip 30 hari (ID)');
    pushNewsQuery(`(${enPrimaryExpr}) when:30d`, 'en', 'Gelombang 3: Arsip 30 hari (EN-US)');
    pushNewsQuery(enPrimaryExpr, 'en-SG', 'Gelombang 3: Edisi regional Asia (EN-SG)');
    pushNewsQuery(enPrimaryExpr, 'en-GB', 'Gelombang 3: Edisi internasional Eropa (EN-GB)');
    pushNewsQuery(`${quoteIfPhrase(original)} when:1y`, 'id', 'Gelombang 4: Arsip 1 tahun (ID)');
    pushNewsQuery(`(${enPrimaryExpr}) when:1y`, 'en', 'Gelombang 4: Arsip 1 tahun (EN-US)');

    // Build bounded query variations for OpenAlex (max 3 queries)
    const academicQueries = [];
    const seenAcademicQ = new Set();
    function pushAcademicQuery(q, label) {
      const cleaned = sanitizeText(q);
      if (!cleaned) return;
      const key = cleaned.toLowerCase();
      if (!seenAcademicQ.has(key)) {
        seenAcademicQ.add(key);
        academicQueries.push({ query: cleaned, label });
      }
    }

    const acadTerms = uniqueCaseInsensitive([
      original,
      ...enTerms.slice(0, 4),
      ...idTerms.slice(0, 3),
      ...dynamicVariants.slice(0, 3)
    ]);
    const combinedAcademic = acadTerms
      .slice(0, 8)
      .map((t) => (t.includes(' ') || t.length <= 3 ? `"${t}"` : t))
      .join(' OR ');
    pushAcademicQuery(combinedAcademic || original, 'Kueri akademik gabungan (ID/EN)');

    return {
      original,
      tokens,
      normalizedTokens,
      idTerms,
      enTerms,
      dynamicVariants,
      allExpandedTerms,
      matchedTopicCount: topClusters.length,
      newsQueries: newsQueries.slice(0, 12),
      academicQueries: academicQueries.slice(0, 3)
    };
  }

  /* ============================================================================
     4. FETCH TIMEOUT & RSS ADAPTERS
     ============================================================================ */
  async function fetchWithTimeout(url, options, timeoutMs, parentSignal) {
    const controller = new AbortController();
    const timerId = setTimeout(() => controller.abort(new Error('Request timeout')), timeoutMs);

    function onParentAbort() {
      controller.abort(parentSignal.reason || new Error('Aborted by user'));
    }

    if (parentSignal) {
      if (parentSignal.aborted) {
        clearTimeout(timerId);
        throw new DOMException('Pencarian dibatalkan', 'AbortError');
      }
      parentSignal.addEventListener('abort', onParentAbort, { once: true });
    }

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal
      });
      return response;
    } finally {
      clearTimeout(timerId);
      if (parentSignal) {
        parentSignal.removeEventListener('abort', onParentAbort);
      }
    }
  }

  function buildGoogleNewsRssUrl(query, edition) {
    const encoded = encodeURIComponent(query);
    if (edition === 'en-SG') {
      return `https://news.google.com/rss/search?q=${encoded}&hl=en-SG&gl=SG&ceid=SG:en`;
    }
    if (edition === 'en-GB') {
      return `https://news.google.com/rss/search?q=${encoded}&hl=en-GB&gl=GB&ceid=GB:en`;
    }
    if (edition === 'en') {
      return `https://news.google.com/rss/search?q=${encoded}&hl=en-US&gl=US&ceid=US:en`;
    }
    return `https://news.google.com/rss/search?q=${encoded}&hl=id&gl=ID&ceid=ID:id`;
  }

  function decodeXmlEntities(text) {
    if (typeof text !== 'string') return '';
    return text
      .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&apos;/g, "'");
  }

  function validateRssTextPayload(xmlText) {
    if (typeof xmlText !== 'string') {
      throw new Error('Respons RSS kosong atau bukan teks');
    }
    const trimmed = xmlText.trim();
    if (!trimmed) {
      throw new Error('Respons HTTP 200 berisi konten RSS kosong');
    }

    const head = trimmed.slice(0, 600).toLowerCase();
    // Jangan pernah menganggap HTTP 200 HTML/error/JSON otomatis berarti RSS valid
    if (
      head.startsWith('<!doctype html') ||
      head.startsWith('<html') ||
      head.includes('<html') ||
      head.includes('cloudflare') ||
      head.includes('just a moment') ||
      head.includes('access denied')
    ) {
      throw new Error('Respons HTTP 200 berisi halaman HTML/error, bukan XML RSS');
    }
    if (head.startsWith('{') || head.startsWith('[')) {
      throw new Error('Respons HTTP 200 berisi JSON, bukan XML RSS');
    }
    if (!/<(rss|feed)\b/i.test(trimmed) && !/<item\b/i.test(trimmed)) {
      throw new Error('Respons HTTP 200 tidak memiliki root XML RSS/Atom yang valid');
    }
    if (/<rss\b/i.test(trimmed) && !/<channel\b/i.test(trimmed) && !/<item\b/i.test(trimmed)) {
      throw new Error('Struktur <channel> pada XML RSS tidak lengkap');
    }
  }

  function parseRssXmlFallback(xmlText, edition) {
    const items = [];
    const itemRegex = /<item\b[^>]*>([\s\S]*?)<\/item>/gi;
    let match;
    while ((match = itemRegex.exec(xmlText)) !== null) {
      const block = match[1];
      const extractTag = (tag) => {
        const m = block.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i'));
        return m ? decodeXmlEntities(m[1]) : '';
      };

      const rawTitle = sanitizeText(extractTag('title'));
      const rawLink = sanitizeUrl(extractTag('link'));
      const rawGuid = sanitizeText(extractTag('guid'));
      const pubDateRaw = sanitizeText(extractTag('pubDate'));
      const sourceName = sanitizeText(extractTag('source')) || 'Google News';
      const rawDescHtml = extractTag('description');

      let title = rawTitle;
      if (sourceName && title.endsWith(` - ${sourceName}`)) {
        title = title.slice(0, title.length - (` - ${sourceName}`).length).trim();
      }

      let description = stripHtmlToText(rawDescHtml);
      if (description && title && description.toLowerCase().startsWith(title.toLowerCase())) {
        description = description.slice(title.length).replace(/^[\s\-–—·]+/, '').trim();
      }
      if (description && sourceName && description.toLowerCase() === sourceName.toLowerCase()) {
        description = '';
      }
      if (!description) {
        description = `Berita terkait dari ${sourceName}. Klik BACA SUMBER untuk membaca liputan lengkap di halaman penerbit.`;
      }

      const timestamp = pubDateRaw ? Date.parse(pubDateRaw) : NaN;
      items.push({
        id: rawGuid || rawLink || title,
        guid: rawGuid || '',
        category: 'NEWS',
        categoryLabel: 'Berita',
        title,
        url: rawLink,
        doi: '',
        sourceName,
        journalName: '',
        authors: [],
        publicationYear: Number.isFinite(timestamp) ? new Date(timestamp).getFullYear() : null,
        publicationDate: Number.isFinite(timestamp) ? new Date(timestamp).toISOString() : '',
        timestamp: Number.isFinite(timestamp) ? timestamp : 0,
        description: description.slice(0, 320),
        citedByCount: 0,
        edition: edition === 'id' ? 'id' : 'en'
      });
    }
    return items.filter((item) => item.title && item.url);
  }

  function parseGoogleNewsXml(xmlText, edition) {
    validateRssTextPayload(xmlText);

    if (typeof DOMParser === 'undefined') {
      return parseRssXmlFallback(xmlText, edition);
    }

    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlText, 'text/xml');
    const parserError = doc.querySelector('parsererror');
    if (parserError) {
      throw new Error('Gagal mengurai XML Google News RSS (parsererror)');
    }

    const rootTag = (doc.documentElement?.tagName || '').toLowerCase();
    if (rootTag !== 'rss' && rootTag !== 'feed') {
      throw new Error(`Root XML tidak valid (${rootTag || 'unknown'}), bukan feed RSS`);
    }

    const itemNodes = Array.from(doc.querySelectorAll('item'));
    return itemNodes
      .map((node) => {
        const rawTitle = sanitizeText(node.querySelector('title')?.textContent || '');
        const rawLink = sanitizeUrl(node.querySelector('link')?.textContent || '');
        const rawGuid = sanitizeText(node.querySelector('guid')?.textContent || '');
        const pubDateRaw = sanitizeText(node.querySelector('pubDate')?.textContent || '');
        const sourceNode = node.querySelector('source');
        const sourceName = sanitizeText(sourceNode?.textContent || '') || 'Google News';
        const rawDescHtml = node.querySelector('description')?.textContent || '';

        let title = rawTitle;
        if (sourceName && title.endsWith(` - ${sourceName}`)) {
          title = title.slice(0, title.length - (` - ${sourceName}`).length).trim();
        }

        let description = stripHtmlToText(rawDescHtml);
        if (description && title && description.toLowerCase().startsWith(title.toLowerCase())) {
          description = description.slice(title.length).replace(/^[\s\-–—·]+/, '').trim();
        }
        if (description && sourceName && description.toLowerCase() === sourceName.toLowerCase()) {
          description = '';
        }
        if (!description) {
          description = `Berita terkait dari ${sourceName}. Klik BACA SUMBER untuk membaca liputan lengkap di halaman penerbit.`;
        }

        const timestamp = pubDateRaw ? Date.parse(pubDateRaw) : NaN;

        return {
          id: rawGuid || rawLink || title,
          guid: rawGuid || '',
          category: 'NEWS',
          categoryLabel: 'Berita',
          title,
          url: rawLink,
          doi: '',
          sourceName,
          journalName: '',
          authors: [],
          publicationYear: Number.isFinite(timestamp) ? new Date(timestamp).getFullYear() : null,
          publicationDate: Number.isFinite(timestamp) ? new Date(timestamp).toISOString() : '',
          timestamp: Number.isFinite(timestamp) ? timestamp : 0,
          description: description.slice(0, 320),
          citedByCount: 0,
          edition: edition === 'id' ? 'id' : 'en'
        };
      })
      .filter((item) => item.title && item.url);
  }

  function parseRss2JsonPayload(json, edition) {
    if (!json || json.status !== 'ok' || !Array.isArray(json.items)) {
      throw new Error(json?.message || 'Adapter rss2json mengembalikan error atau bukan RSS valid');
    }
    return json.items
      .map((entry) => {
        const rawTitle = sanitizeText(entry.title || '');
        const url = sanitizeUrl(entry.link || '');
        const guid = sanitizeText(entry.guid || entry.id || '');
        let sourceName = sanitizeText(entry.author || '');
        let title = rawTitle;

        const dashIdx = rawTitle.lastIndexOf(' - ');
        if (dashIdx > 8) {
          if (!sourceName) {
            sourceName = rawTitle.slice(dashIdx + 3).trim();
          }
          title = rawTitle.slice(0, dashIdx).trim();
        }
        if (!sourceName) sourceName = 'Google News';

        let description = stripHtmlToText(entry.description || entry.content || '');
        if (description.toLowerCase().startsWith(title.toLowerCase())) {
          description = description.slice(title.length).replace(/^[\s\-–—·]+/, '').trim();
        }
        if (!description || description.toLowerCase() === sourceName.toLowerCase()) {
          description = `Berita terkait dari ${sourceName}. Klik BACA SUMBER untuk membaca liputan lengkap.`;
        }

        const pubDateRaw = sanitizeText(entry.pubDate || '');
        const timestamp = pubDateRaw ? Date.parse(pubDateRaw.replace(' ', 'T') + 'Z') || Date.parse(pubDateRaw) : NaN;

        return {
          id: guid || url || title,
          guid: guid || '',
          category: 'NEWS',
          categoryLabel: 'Berita',
          title,
          url,
          doi: '',
          sourceName,
          journalName: '',
          authors: [],
          publicationYear: Number.isFinite(timestamp) ? new Date(timestamp).getFullYear() : null,
          publicationDate: Number.isFinite(timestamp) ? new Date(timestamp).toISOString() : '',
          timestamp: Number.isFinite(timestamp) ? timestamp : 0,
          description: description.slice(0, 320),
          citedByCount: 0,
          edition: edition === 'id' ? 'id' : 'en'
        };
      })
      .filter((item) => item.title && item.url);
  }

  function parseFeed2JsonPayload(json, edition) {
    if (!json || typeof json !== 'object' || !Array.isArray(json.items)) {
      throw new Error('Adapter feed2json mengembalikan struktur non-RSS atau tidak valid');
    }
    return json.items
      .map((entry) => {
        const rawTitle = sanitizeText(entry.title || '');
        const url = sanitizeUrl(entry.url || entry.link || '');
        const guid = sanitizeText(entry.id || entry.guid || '');
        let sourceName = sanitizeText(entry.author?.name || entry.authors?.[0]?.name || '');
        let title = rawTitle;

        const dashIdx = rawTitle.lastIndexOf(' - ');
        if (dashIdx > 8) {
          if (!sourceName) sourceName = rawTitle.slice(dashIdx + 3).trim();
          title = rawTitle.slice(0, dashIdx).trim();
        }
        if (!sourceName) sourceName = 'Google News';

        let description = stripHtmlToText(entry.summary || entry.content_html || entry.content_text || '');
        if (description.toLowerCase().startsWith(title.toLowerCase())) {
          description = description.slice(title.length).replace(/^[\s\-–—·]+/, '').trim();
        }
        if (!description || description.toLowerCase() === sourceName.toLowerCase()) {
          description = `Berita terkait dari ${sourceName}. Klik BACA SUMBER untuk membaca liputan lengkap.`;
        }

        const pubDateRaw = sanitizeText(entry.date_published || '');
        const timestamp = pubDateRaw ? Date.parse(pubDateRaw) : NaN;

        return {
          id: guid || url || title,
          guid: guid || '',
          category: 'NEWS',
          categoryLabel: 'Berita',
          title,
          url,
          doi: '',
          sourceName,
          journalName: '',
          authors: [],
          publicationYear: Number.isFinite(timestamp) ? new Date(timestamp).getFullYear() : null,
          publicationDate: Number.isFinite(timestamp) ? new Date(timestamp).toISOString() : '',
          timestamp: Number.isFinite(timestamp) ? timestamp : 0,
          description: description.slice(0, 320),
          citedByCount: 0,
          edition: edition === 'id' ? 'id' : 'en'
        };
      })
      .filter((item) => item.title && item.url);
  }

  async function fetchRssWithBoundedRetry(url, timeoutMs, signal, retryCount) {
    let lastRes = null;
    for (let attempt = 0; attempt <= retryCount; attempt++) {
      const res = await fetchWithTimeout(
        url,
        { method: 'GET', mode: 'cors', credentials: 'omit' },
        timeoutMs,
        signal
      );
      lastRes = res;
      const isRetryableStatus =
        res.status === 429 || res.status === 503 || res.status === 502 || res.status === 504;
      if (isRetryableStatus && attempt < retryCount) {
        const retryAfterMs = parseRetryAfterMs(res.headers?.get?.('Retry-After'));
        if (res.status === 429 && retryAfterMs > 3000) {
          return res;
        }
        const exponentialMs = RSS_BASE_BACKOFF_MS * Math.pow(2, attempt);
        const retryWaitMs = Math.min(2500, Math.max(exponentialMs, retryAfterMs));
        await delayWithAbort(retryWaitMs, signal);
        continue;
      }
      return res;
    }
    return lastRes;
  }

  function buildAdapterError(message, opts) {
    const err = new Error(message);
    if (opts && opts.status) err.status = opts.status;
    if (opts && opts.retryAfterMs) err.retryAfterMs = opts.retryAfterMs;
    if (opts && opts.isDailyLimit) err.isDailyLimit = opts.isDailyLimit;
    return err;
  }

  function buildCustomProxyAdapter() {
    const customBase = typeof globalScope.RSS_CUSTOM_PROXY_URL === 'string'
      ? globalScope.RSS_CUSTOM_PROXY_URL.trim()
      : '';
    if (!customBase) return null;
    return {
      name: 'Custom CORS Proxy',
      async fetch(rssUrl, edition, signal) {
        const target = customBase.includes('{url}')
          ? customBase.replace('{url}', encodeURIComponent(rssUrl))
          : `${customBase}${customBase.includes('?') ? '&' : '?'}url=${encodeURIComponent(rssUrl)}`;
        const res = await fetchRssWithBoundedRetry(target, RSS_ADAPTER_TIMEOUT_MS, signal, RSS_MAX_RETRIES_ON_503);
        if (!res.ok) {
          throw buildAdapterError(`HTTP ${res.status}`, {
            status: res.status,
            retryAfterMs: parseRetryAfterMs(res.headers?.get?.('Retry-After'))
          });
        }
        const text = await res.text();
        return parseGoogleNewsXml(text, edition);
      }
    };
  }

  const RSS_ADAPTERS = [
    {
      name: 'Direct RSS',
      async fetch(rssUrl, edition, signal) {
        const res = await fetchWithTimeout(
          rssUrl,
          { method: 'GET', mode: 'cors', credentials: 'omit' },
          DIRECT_RSS_TIMEOUT_MS,
          signal
        );
        if (!res.ok) {
          throw buildAdapterError(`HTTP ${res.status}`, {
            status: res.status,
            retryAfterMs: parseRetryAfterMs(res.headers?.get?.('Retry-After'))
          });
        }
        const text = await res.text();
        return parseGoogleNewsXml(text, edition);
      }
    },
    {
      name: 'RSS2JSON Adapter',
      async fetch(rssUrl, edition, signal) {
        const proxyUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;
        const res = await fetchRssWithBoundedRetry(proxyUrl, RSS_ADAPTER_TIMEOUT_MS, signal, RSS_MAX_RETRIES_ON_503);
        if (res.status === 429) {
          const retryAfterMs = parseRetryAfterMs(res.headers?.get?.('Retry-After'));
          throw buildAdapterError(
            `HTTP 429 (batas laju rss2json${retryAfterMs ? `, Retry-After ${Math.ceil(retryAfterMs / 1000)}s` : ''})`,
            { status: 429, retryAfterMs: retryAfterMs || 20000, isDailyLimit: true }
          );
        }
        if (!res.ok) {
          throw buildAdapterError(`HTTP ${res.status}`, {
            status: res.status,
            retryAfterMs: parseRetryAfterMs(res.headers?.get?.('Retry-After'))
          });
        }
        const data = await res.json();
        return parseRss2JsonPayload(data, edition);
      }
    },
    {
      name: 'AllOrigins JSON',
      async fetch(rssUrl, edition, signal) {
        const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(rssUrl)}`;
        const res = await fetchRssWithBoundedRetry(proxyUrl, RSS_ADAPTER_TIMEOUT_MS, signal, RSS_MAX_RETRIES_ON_503);
        if (!res.ok) {
          throw buildAdapterError(`HTTP ${res.status}`, {
            status: res.status,
            retryAfterMs: parseRetryAfterMs(res.headers?.get?.('Retry-After'))
          });
        }
        const data = await res.json();
        const upstreamStatus = data?.status?.http_code;
        if (typeof upstreamStatus === 'number' && upstreamStatus >= 400) {
          throw buildAdapterError(`HTTP ${upstreamStatus} (upstream Google News via AllOrigins)`, {
            status: upstreamStatus
          });
        }
        if (!data || typeof data.contents !== 'string' || !data.contents.trim()) {
          throw new Error('Konten XML kosong dari AllOrigins');
        }
        return parseGoogleNewsXml(data.contents, edition);
      }
    },
    {
      name: 'AllOrigins Raw',
      async fetch(rssUrl, edition, signal) {
        const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(rssUrl)}`;
        const res = await fetchRssWithBoundedRetry(proxyUrl, RSS_ADAPTER_TIMEOUT_MS, signal, RSS_MAX_RETRIES_ON_503);
        if (!res.ok) {
          throw buildAdapterError(`HTTP ${res.status}`, {
            status: res.status,
            retryAfterMs: parseRetryAfterMs(res.headers?.get?.('Retry-After'))
          });
        }
        const text = await res.text();
        return parseGoogleNewsXml(text, edition);
      }
    },
    {
      name: 'CodeTabs Proxy',
      async fetch(rssUrl, edition, signal) {
        const proxyUrl = `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(rssUrl)}`;
        const res = await fetchRssWithBoundedRetry(proxyUrl, RSS_ADAPTER_TIMEOUT_MS, signal, RSS_MAX_RETRIES_ON_503);
        if (!res.ok) {
          throw buildAdapterError(`HTTP ${res.status}`, {
            status: res.status,
            retryAfterMs: parseRetryAfterMs(res.headers?.get?.('Retry-After'))
          });
        }
        const text = await res.text();
        return parseGoogleNewsXml(text, edition);
      }
    },
    {
      name: 'Feed2Json Adapter',
      async fetch(rssUrl, edition, signal) {
        const proxyUrl = `https://feed2json.org/convert?url=${encodeURIComponent(rssUrl)}`;
        const res = await fetchRssWithBoundedRetry(proxyUrl, RSS_ADAPTER_TIMEOUT_MS, signal, RSS_MAX_RETRIES_ON_503);
        if (!res.ok) {
          throw buildAdapterError(`HTTP ${res.status}`, {
            status: res.status,
            retryAfterMs: parseRetryAfterMs(res.headers?.get?.('Retry-After'))
          });
        }
        const data = await res.json();
        return parseFeed2JsonPayload(data, edition);
      }
    },
    {
      name: 'CorsProxy Adapter',
      async fetch(rssUrl, edition, signal) {
        const proxyUrl = `https://corsproxy.io/?url=${encodeURIComponent(rssUrl)}`;
        const res = await fetchRssWithBoundedRetry(proxyUrl, RSS_ADAPTER_TIMEOUT_MS, signal, 1);
        if (!res.ok) {
          throw buildAdapterError(`HTTP ${res.status}`, {
            status: res.status,
            retryAfterMs: parseRetryAfterMs(res.headers?.get?.('Retry-After'))
          });
        }
        const text = await res.text();
        return parseGoogleNewsXml(text, edition);
      }
    }
  ];

  async function fetchRssUrlViaAdapters(rssUrl, edition, signal, sessionState) {
    const cached = rssUrlCache.get(rssUrl);
    if (cached && Date.now() - cached.createdAt <= CACHE_TTL_MS) {
      return { items: cached.items, adapterName: cached.adapterName };
    }

    const inFlightKey = `${edition}::${rssUrl}`;
    const existing = inFlightRssRequests.get(inFlightKey);
    if (existing && !(signal && signal.aborted)) {
      return await existing;
    }

    const runFetch = async () => {
      const customAdapter = buildCustomProxyAdapter();
      const baseList = customAdapter
        ? [RSS_ADAPTERS[0], customAdapter, ...RSS_ADAPTERS.slice(1)]
        : RSS_ADAPTERS;
      const now = Date.now();
      const orderedAdapters = preferredRssAdapter && baseList.includes(preferredRssAdapter)
        ? [preferredRssAdapter, ...baseList.filter((a) => a !== preferredRssAdapter)]
        : baseList;

      const failures = [];
      for (const adapter of orderedAdapters) {
        if (signal && signal.aborted) {
          throw new DOMException('Pencarian dibatalkan', 'AbortError');
        }
        if (sessionState && sessionState.deadAdapters.has(adapter.name)) {
          continue;
        }
        const cooldownUntil = rssAdapterCooldowns.get(adapter.name) || 0;
        if (cooldownUntil > now) {
          failures.push(`${adapter.name}: cooldown aktif`);
          continue;
        }

        try {
          const items = await adapter.fetch(rssUrl, edition, signal);
          if (adapter.name !== 'Custom CORS Proxy') {
            preferredRssAdapter = adapter;
          }
          rssAdapterCooldowns.delete(adapter.name);
          if (rssUrlCache.size >= MAX_CACHE_ENTRIES * 6) {
            const oldest = rssUrlCache.keys().next().value;
            if (oldest) rssUrlCache.delete(oldest);
          }
          rssUrlCache.set(rssUrl, { items, adapterName: adapter.name, createdAt: Date.now() });
          return { items, adapterName: adapter.name };
        } catch (err) {
          if (err && err.name === 'AbortError' && signal && signal.aborted) {
            throw err;
          }
          const msg = err?.message || 'gagal';
          if (err && err.status === 429) {
            const cooldownMs = Math.min(60000, Math.max(err.retryAfterMs || 0, 15000));
            rssAdapterCooldowns.set(adapter.name, Date.now() + cooldownMs);
          }
          if (
            sessionState &&
            (err?.isDailyLimit || /timeout/i.test(msg) || /HTTP 52\d/.test(msg))
          ) {
            sessionState.deadAdapters.add(adapter.name);
          }
          failures.push(`${adapter.name}: ${msg}`);
        }
      }

      throw new Error(
        `Google News RSS tidak dapat diakses langsung oleh browser (kebijakan CORS atau proxy publik sedang dibatasi). Detail: ${failures.slice(0, 3).join(' | ')}`
      );
    };

    const p = runFetch();
    inFlightRssRequests.set(inFlightKey, p);
    try {
      return await p;
    } finally {
      inFlightRssRequests.delete(inFlightKey);
    }
  }

  async function fetchGoogleNewsWithAdapters(queryObj, signal, sessionState) {
    const rssUrl = buildGoogleNewsRssUrl(queryObj.query, queryObj.edition);
    const { items } = await fetchRssUrlViaAdapters(rssUrl, queryObj.edition, signal, sessionState);
    return items;
  }

  const GOOGLE_NEWS_TOPIC_FEEDS = [
    { url: 'https://news.google.com/rss?hl=id&gl=ID&ceid=ID:id', edition: 'id', topics: ['all'] },
    { url: 'https://news.google.com/rss/headlines/section/topic/WORLD?hl=id&gl=ID&ceid=ID:id', edition: 'id', topics: ['conflict', 'perang', 'war', 'geopolitik', 'all'] },
    { url: 'https://news.google.com/rss/headlines/section/topic/BUSINESS?hl=id&gl=ID&ceid=ID:id', edition: 'id', topics: ['ekonomi', 'economy', 'keuangan', 'inflasi', 'fintech'] },
    { url: 'https://news.google.com/rss/headlines/section/topic/TECHNOLOGY?hl=id&gl=ID&ceid=ID:id', edition: 'id', topics: ['teknologi', 'technology', 'ai', 'siber', 'cyber'] },
    { url: 'https://news.google.com/rss/headlines/section/topic/HEALTH?hl=id&gl=ID&ceid=ID:id', edition: 'id', topics: ['kesehatan', 'health', 'pandemi', 'stunting', 'psikologi'] },
    { url: 'https://news.google.com/rss/headlines/section/topic/SCIENCE?hl=id&gl=ID&ceid=ID:id', edition: 'id', topics: ['lingkungan', 'climate', 'iklim', 'energi', 'space', 'antariksa'] },
    { url: 'https://news.google.com/rss/headlines/section/topic/NATION?hl=id&gl=ID&ceid=ID:id', edition: 'id', topics: ['politik', 'politics', 'pendidikan', 'education', 'hukum', 'korupsi'] },
    { url: 'https://news.google.com/rss?hl=en-US&gl=US&ceid=US:en', edition: 'en', topics: ['all'] },
    { url: 'https://news.google.com/rss/headlines/section/topic/WORLD?hl=en-US&gl=US&ceid=US:en', edition: 'en', topics: ['conflict', 'perang', 'war', 'geopolitik', 'all'] },
    { url: 'https://news.google.com/rss/headlines/section/topic/BUSINESS?hl=en-US&gl=US&ceid=US:en', edition: 'en', topics: ['ekonomi', 'economy', 'keuangan', 'inflasi'] },
    { url: 'https://news.google.com/rss/headlines/section/topic/TECHNOLOGY?hl=en-US&gl=US&ceid=US:en', edition: 'en', topics: ['teknologi', 'technology', 'ai'] }
  ];

  async function fetchGoogleNewsTopicFallback(context, signal, sessionState) {
    const matchPool = uniqueCaseInsensitive([
      context.original,
      ...context.tokens.filter((t) => t.length >= 3),
      ...context.idTerms,
      ...context.enTerms,
      ...context.dynamicVariants
    ]);

    const lowerAll = [context.original.toLowerCase(), ...context.tokens, ...context.idTerms, ...context.enTerms];
    const prioritized = [...GOOGLE_NEWS_TOPIC_FEEDS].sort((a, b) => {
      const aMatch = a.topics.some((t) => lowerAll.some((q) => q.includes(t))) ? 1 : 0;
      const bMatch = b.topics.some((t) => lowerAll.some((q) => q.includes(t))) ? 1 : 0;
      return bMatch - aMatch;
    });

    const matched = [];
    let idx = 0;
    for (const feed of prioritized.slice(0, 6)) {
      idx++;
      if (signal && signal.aborted) {
        throw new DOMException('Pencarian dibatalkan', 'AbortError');
      }
      try {
        const { items } = await fetchRssUrlViaAdapters(feed.url, feed.edition, signal, sessionState);
        for (const item of items) {
          const text = `${item.title} ${item.description}`.toLowerCase();
          if (matchPool.some((term) => containsTerm(text, term))) {
            matched.push(item);
          }
        }
      } catch (err) {
        if (err && err.name === 'AbortError' && signal && signal.aborted) throw err;
      }
    }
    return { items: matched, nextIndex: idx };
  }

  /* ============================================================================
     5. OPENALEX API CLIENT
     ============================================================================ */
  function reconstructAbstract(invertedIndex) {
    if (!invertedIndex || typeof invertedIndex !== 'object') return '';
    const entries = Object.entries(invertedIndex);
    if (entries.length === 0) return '';

    const words = [];
    for (const [word, positions] of entries) {
      if (!Array.isArray(positions)) continue;
      for (const pos of positions) {
        if (typeof pos === 'number' && pos >= 0 && pos < 600) {
          words[pos] = word;
        }
      }
    }
    return sanitizeText(words.filter(Boolean).join(' '));
  }

  function normalizeDoi(rawDoi) {
    if (typeof rawDoi !== 'string') return '';
    const cleaned = rawDoi
      .trim()
      .replace(/^https?:\/\/(dx\.)?doi\.org\//i, '')
      .toLowerCase();
    return cleaned.startsWith('10.') ? cleaned : '';
  }

  function normalizeOpenAlexWork(work) {
    const title = sanitizeText(work.display_name || work.title || '');
    const doiSlug = normalizeDoi(work.doi || '');
    const doiUrl = doiSlug ? `https://doi.org/${doiSlug}` : '';
    const landingUrl = sanitizeUrl(work.primary_location?.landing_page_url || '');
    const openAlexUrl = sanitizeUrl(work.id || '');
    const bestUrl = landingUrl || doiUrl || openAlexUrl;

    const journalName =
      sanitizeText(work.primary_location?.source?.display_name || '') ||
      'Repositori / Publikasi Akademik';

    const authors = Array.isArray(work.authorships)
      ? work.authorships
          .map((a) => sanitizeText(a?.author?.display_name || ''))
          .filter(Boolean)
      : [];

    const abstractText = reconstructAbstract(work.abstract_inverted_index);
    const publicationYear = typeof work.publication_year === 'number' ? work.publication_year : null;
    const pubDateStr = sanitizeText(work.publication_date || '');
    const parsedTime = pubDateStr
      ? Date.parse(pubDateStr)
      : publicationYear
        ? Date.UTC(publicationYear, 0, 1)
        : 0;

    let description = abstractText;
    if (!description) {
      const authorSummary = authors.length > 0 ? ` oleh ${authors.slice(0, 2).join(', ')}` : '';
      description = `Publikasi ilmiah${authorSummary} yang diterbitkan pada ${journalName}${publicationYear ? ` (${publicationYear})` : ''}.`;
    }

    return {
      id: work.id || doiSlug || title,
      category: 'JOURNAL',
      categoryLabel: 'Jurnal & Artikel Ilmiah',
      title,
      url: bestUrl,
      doi: doiSlug,
      doiUrl,
      sourceName: journalName,
      journalName,
      authors,
      publicationYear,
      publicationDate: pubDateStr || (publicationYear ? String(publicationYear) : ''),
      timestamp: Number.isFinite(parsedTime) ? parsedTime : 0,
      description: description.slice(0, 340),
      citedByCount: typeof work.cited_by_count === 'number' ? work.cited_by_count : 0,
      edition: work.language || 'global'
    };
  }

  async function delayWithAbort(ms, signal) {
    return new Promise((resolve, reject) => {
      if (signal && signal.aborted) {
        reject(new DOMException('Pencarian dibatalkan', 'AbortError'));
        return;
      }
      const timer = setTimeout(() => {
        if (signal) signal.removeEventListener('abort', onAbort);
        resolve();
      }, ms);
      function onAbort() {
        clearTimeout(timer);
        reject(new DOMException('Pencarian dibatalkan', 'AbortError'));
      }
      if (signal) signal.addEventListener('abort', onAbort, { once: true });
    });
  }

  function parseRetryAfterMs(headerVal) {
    if (!headerVal || typeof headerVal !== 'string') return 0;
    const trimmed = headerVal.trim();
    if (!trimmed) return 0;
    if (/^\d+(\.\d+)?$/.test(trimmed)) {
      return Math.max(0, Math.round(parseFloat(trimmed) * 1000));
    }
    const targetMs = Date.parse(trimmed);
    if (!Number.isNaN(targetMs)) {
      return Math.max(0, targetMs - Date.now());
    }
    return 0;
  }

  function createOpenAlexQueue() {
    let tail = Promise.resolve();
    let activeCount = 0;
    let maxObservedActive = 0;
    let lastCompletedAt = 0;
    let totalDispatched = 0;

    function enqueue(taskFn, signal) {
      if (signal && signal.aborted) {
        return Promise.reject(new DOMException('Pencarian dibatalkan', 'AbortError'));
      }

      const run = async () => {
        if (signal && signal.aborted) {
          throw new DOMException('Pencarian dibatalkan', 'AbortError');
        }
        const elapsed = Date.now() - lastCompletedAt;
        if (lastCompletedAt > 0 && elapsed < OPENALEX_MIN_INTERVAL_MS) {
          await delayWithAbort(OPENALEX_MIN_INTERVAL_MS - elapsed, signal);
        }

        activeCount += 1;
        if (activeCount > maxObservedActive) {
          maxObservedActive = activeCount;
        }
        totalDispatched += 1;
        try {
          return await taskFn();
        } finally {
          activeCount -= 1;
          lastCompletedAt = Date.now();
        }
      };

      const next = tail.then(run, run);
      tail = next.catch(() => {});
      return next;
    }

    return {
      enqueue,
      getStats() {
        return {
          activeCount,
          maxObservedActive,
          totalDispatched,
          maxActiveAllowed: OPENALEX_MAX_ACTIVE,
          minIntervalMs: OPENALEX_MIN_INTERVAL_MS
        };
      },
      resetStats() {
        maxObservedActive = 0;
        totalDispatched = 0;
        lastCompletedAt = 0;
      }
    };
  }

  const openAlexQueue = createOpenAlexQueue();

  async function requestOpenAlexJson(url, signal) {
    const cacheKey = url;
    const cached = openAlexQueryCache.get(cacheKey);
    if (cached && Date.now() - cached.createdAt <= OPENALEX_QUERY_CACHE_TTL_MS) {
      return cached.data;
    }

    if (inFlightOpenAlexRequests.has(cacheKey)) {
      return inFlightOpenAlexRequests.get(cacheKey);
    }

    const promise = openAlexQueue.enqueue(async () => {
      const recheck = openAlexQueryCache.get(cacheKey);
      if (recheck && Date.now() - recheck.createdAt <= OPENALEX_QUERY_CACHE_TTL_MS) {
        return recheck.data;
      }

      let lastStatus = 0;
      let lastRetryAfterMs = 0;

      for (let attempt = 0; attempt <= OPENALEX_MAX_RETRIES; attempt++) {
        if (signal && signal.aborted) {
          throw new DOMException('Pencarian dibatalkan', 'AbortError');
        }

        const res = await fetchWithTimeout(
          url,
          {
            method: 'GET',
            headers: { Accept: 'application/json' }
          },
          REQUEST_TIMEOUT_MS,
          signal
        );

        if (res.ok) {
          const data = await res.json();
          if (openAlexQueryCache.size >= MAX_CACHE_ENTRIES) {
            const oldestKey = openAlexQueryCache.keys().next().value;
            openAlexQueryCache.delete(oldestKey);
          }
          openAlexQueryCache.set(cacheKey, { data, createdAt: Date.now() });
          return data;
        }

        lastStatus = res.status;
        if (res.status === 429 || res.status === 503) {
          const retryAfterMs = parseRetryAfterMs(res.headers?.get?.('Retry-After'));
          lastRetryAfterMs = retryAfterMs;

          if (attempt >= OPENALEX_MAX_RETRIES) {
            break;
          }

          if (retryAfterMs > OPENALEX_MAX_RETRY_AFTER_WAIT_MS) {
            const err = new Error(
              `OpenAlex HTTP ${res.status} (Retry-After ${Math.ceil(retryAfterMs / 1000)} detik melebihi batas tunggu interaktif)`
            );
            err.status = res.status;
            err.retryAfterMs = retryAfterMs;
            throw err;
          }

          const exponentialMs = OPENALEX_BASE_BACKOFF_MS * Math.pow(2, attempt);
          const waitMs = Math.max(exponentialMs, retryAfterMs);
          await delayWithAbort(waitMs, signal);
          continue;
        }

        const err = new Error(`OpenAlex API HTTP ${res.status}`);
        err.status = res.status;
        throw err;
      }

      const retryNote = lastRetryAfterMs > 0
        ? ` (Retry-After: ${Math.ceil(lastRetryAfterMs / 1000)}s)`
        : '';
      const limitErr = new Error(
        `OpenAlex API mengembalikan HTTP ${lastStatus}${retryNote} setelah ${OPENALEX_MAX_RETRIES}x percobaan ulang.`
      );
      limitErr.status = lastStatus;
      limitErr.retryAfterMs = lastRetryAfterMs;
      throw limitErr;
    }, signal);

    inFlightOpenAlexRequests.set(cacheKey, promise);
    try {
      return await promise;
    } finally {
      inFlightOpenAlexRequests.delete(cacheKey);
    }
  }

  function normalizeAutocompleteFallbackItem(acItem) {
    const title = sanitizeText(acItem.display_name || '');
    const doiSlug = normalizeDoi(acItem.external_id || '');
    const doiUrl = doiSlug ? `https://doi.org/${doiSlug}` : '';
    const openAlexUrl = sanitizeUrl(acItem.id || '');
    const bestUrl = doiUrl || openAlexUrl;
    const hintAuthors = sanitizeText(acItem.hint || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    return {
      id: acItem.id || doiSlug || title,
      guid: acItem.id || '',
      category: 'JOURNAL',
      categoryLabel: 'Jurnal & Artikel Ilmiah',
      title,
      url: bestUrl,
      doi: doiSlug,
      doiUrl,
      sourceName: 'OpenAlex Academic Archive',
      journalName: 'OpenAlex Academic Archive',
      authors: hintAuthors,
      publicationYear: null,
      publicationDate: '',
      timestamp: 0,
      description: `Publikasi ilmiah terindeks OpenAlex${hintAuthors.length > 0 ? ` oleh ${hintAuthors.slice(0, 2).join(', ')}` : ''}. Klik BACA SUMBER untuk melihat detail penuh.`,
      citedByCount: typeof acItem.cited_by_count === 'number' ? acItem.cited_by_count : 0,
      edition: 'global'
    };
  }

  async function fetchOpenAlexZeroCreditFallback(context, limit, signal) {
    const acTerms = uniqueCaseInsensitive([
      context.original,
      ...context.enTerms.slice(0, 2),
      ...context.idTerms.slice(0, 1),
      ...context.dynamicVariants.slice(0, 1)
    ]).slice(0, 3);

    const acBatches = [];
    for (const term of acTerms) {
      const url = `https://api.openalex.org/autocomplete/works?q=${encodeURIComponent(term)}`;
      try {
        const data = await requestOpenAlexJson(url, signal);
        acBatches.push(Array.isArray(data?.results) ? data.results : []);
      } catch (err) {
        if (err && err.name === 'AbortError') throw err;
      }
    }

    const matchPool = uniqueCaseInsensitive([
      context.original,
      ...context.enTerms,
      ...context.idTerms,
      ...context.dynamicVariants
    ]);

    const uniqueByTitle = new Map();
    for (const batch of acBatches) {
      for (const entry of batch) {
        if (!entry || !entry.id || !entry.display_name) continue;
        const titleLower = entry.display_name.toLowerCase();
        const isRelevantTitle = matchPool.some((term) => containsTerm(titleLower, term));
        if (!isRelevantTitle) continue;
        const normT = normalizeTitleForDedup(entry.display_name);
        if (normT && !uniqueByTitle.has(normT)) {
          uniqueByTitle.set(normT, entry);
        }
      }
    }

    const candidates = Array.from(uniqueByTitle.values()).slice(0, Math.min(15, limit || 25));
    if (candidates.length === 0) return [];

    const fields =
      'id,doi,title,display_name,publication_year,publication_date,primary_location,authorships,abstract_inverted_index,cited_by_count,language';

    const resolved = [];
    for (const cand of candidates) {
      const workSlug = String(cand.id).replace('https://openalex.org/', '');
      const detailUrl = `https://api.openalex.org/works/${encodeURIComponent(workSlug)}?select=${fields}`;
      try {
        const work = await requestOpenAlexJson(detailUrl, signal);
        const normalized = normalizeOpenAlexWork(work);
        if (normalized.title && normalized.url) {
          resolved.push(normalized);
          continue;
        }
      } catch (err) {
        if (err && err.name === 'AbortError') throw err;
      }
      resolved.push(normalizeAutocompleteFallbackItem(cand));
    }

    return resolved.filter((item) => item && item.title && item.url);
  }

  async function fetchOpenAlexForQuery(queryObj, options, context, signal) {
    const fields =
      'id,doi,title,display_name,publication_year,publication_date,primary_location,authorships,abstract_inverted_index,cited_by_count,type,language';
    const safePage = Math.max(1, options?.page || 1);
    const safePerPage = Math.max(1, Math.min(200, options?.perPage || 25));
    const apiUrl = `https://api.openalex.org/works?search=${encodeURIComponent(queryObj.query)}&page=${safePage}&per-page=${safePerPage}&sort=relevance_score:desc&select=${fields}`;

    try {
      const data = await requestOpenAlexJson(apiUrl, signal);
      if (!data || !Array.isArray(data.results)) {
        return { items: [], sourceNote: '', totalCount: 0, hasMorePages: false, usedZeroCreditFallback: false };
      }
      const items = data.results.map(normalizeOpenAlexWork).filter((item) => item.title && item.url);
      const totalCount = typeof data.meta?.count === 'number' ? data.meta.count : null;
      const hasMorePages =
        data.results.length >= safePerPage &&
        (totalCount === null || safePage * safePerPage < totalCount);
      return { items, sourceNote: '', totalCount, hasMorePages, usedZeroCreditFallback: false };
    } catch (err) {
      if (err && err.name === 'AbortError') throw err;
      if (err && err.status === 429 && context && options?.allowZeroCreditFallback) {
        const fallbackItems = await fetchOpenAlexZeroCreditFallback(context, safePerPage, signal);
        if (fallbackItems.length > 0) {
          return {
            items: fallbackItems,
            sourceNote: 'Menggunakan indeks 0-kredit OpenAlex (kuota pencarian harian IP terkena HTTP 429)',
            totalCount: fallbackItems.length,
            hasMorePages: false,
            usedZeroCreditFallback: true
          };
        }
        throw new Error(
          `OpenAlex API terkena batas laju (HTTP 429${err.retryAfterMs ? `, Retry-After ${Math.ceil(err.retryAfterMs / 1000)}s` : ''}) setelah ${OPENALEX_MAX_RETRIES}x percobaan ulang.`
        );
      }
      throw err;
    }
  }

  /* ============================================================================
     6. SISTEM ANTI-DUPLIKAT & RELEVANCE SCORING (0–100)
     ============================================================================ */
  function canonicalizeUrl(rawUrl) {
    if (!rawUrl) return '';
    try {
      const parsed = new URL(rawUrl);
      const trackingParams = [
        'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id',
        'fbclid', 'gclid', 'oc', 'ved', 'usg', 'ref', 'source', 'rss', 'mc_cid', 'mc_eid'
      ];
      for (const param of trackingParams) {
        parsed.searchParams.delete(param);
      }
      parsed.hash = '';
      parsed.searchParams.sort();
      const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
      const pathname = parsed.pathname.replace(/\/+$/, '') || '/';
      const search = parsed.searchParams.toString();
      return `${host}${pathname}${search ? '?' + search : ''}`;
    } catch (_err) {
      return rawUrl.toLowerCase().trim();
    }
  }

  function normalizeRawUrlKey(rawUrl) {
    if (!rawUrl) return '';
    return rawUrl.trim().toLowerCase().replace(/#.*$/, '').replace(/\/+$/, '');
  }

  function extractDateKey(item) {
    if (item.publicationDate && /^\d{4}-\d{2}-\d{2}/.test(item.publicationDate)) {
      return item.publicationDate.slice(0, 10);
    }
    if (item.publicationYear) return String(item.publicationYear);
    return '';
  }

  function normalizeGuidForDedup(rawGuid) {
    if (typeof rawGuid !== 'string') return '';
    const cleaned = sanitizeText(rawGuid).toLowerCase();
    if (!cleaned) return '';
    if (/^https?:\/\//i.test(cleaned)) {
      return canonicalizeUrl(cleaned);
    }
    return cleaned;
  }

  function normalizeTitleForDedup(title) {
    if (!title) return '';
    let t = title
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
    // Strip trailing publication suffix (" - Kompas.com", " | BBC")
    t = t.replace(/\s+[\-|–—]\s+[^\-|–—]{2,40}$/, '');
    t = t.replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
    return t;
  }

  function titleTokenJaccard(a, b) {
    const tokensA = new Set(a.split(' ').filter((w) => w.length > 2));
    const tokensB = new Set(b.split(' ').filter((w) => w.length > 2));
    if (tokensA.size < 4 || tokensB.size < 4) return 0;
    let intersection = 0;
    for (const tok of tokensA) {
      if (tokensB.has(tok)) intersection++;
    }
    const union = tokensA.size + tokensB.size - intersection;
    return union === 0 ? 0 : intersection / union;
  }

  function richnessScore(item) {
    let score = 0;
    if (item.doi) score += 3;
    if (item.authors && item.authors.length > 0) score += 2;
    if (item.description && item.description.length > 80) score += 2;
    if (item.timestamp > 0) score += 1;
    if (item.guid) score += 1;
    return score;
  }

  function deduplicateResults(items) {
    const unique = [];
    const seenUrls = new Map();
    const seenRawUrls = new Map();
    const seenDois = new Map();
    const seenGuids = new Map();
    const seenTitleDates = new Map();
    const seenTitles = new Map();
    let removedCount = 0;

    for (const item of items) {
      const normDoi = normalizeDoi(item.doi);
      const normGuid = normalizeGuidForDedup(item.guid || item.id);
      const canonUrl = canonicalizeUrl(item.url);
      const rawUrlKey = normalizeRawUrlKey(item.url);
      const normTitle = normalizeTitleForDedup(item.title);
      const dateKey = extractDateKey(item);
      const titleDateKey = normTitle && dateKey ? `${item.category || ''}::${normTitle}::${dateKey}` : '';
      const identityKey = normTitle ? `${item.category || ''}::${normTitle}` : '';

      let duplicateIndex = -1;

      if (normDoi && seenDois.has(normDoi)) {
        duplicateIndex = seenDois.get(normDoi);
      } else if (normGuid && seenGuids.has(normGuid)) {
        duplicateIndex = seenGuids.get(normGuid);
      } else if (canonUrl && seenUrls.has(canonUrl)) {
        duplicateIndex = seenUrls.get(canonUrl);
      } else if (rawUrlKey && seenRawUrls.has(rawUrlKey)) {
        duplicateIndex = seenRawUrls.get(rawUrlKey);
      } else if (titleDateKey && seenTitleDates.has(titleDateKey)) {
        duplicateIndex = seenTitleDates.get(titleDateKey);
      } else if (identityKey && seenTitles.has(identityKey)) {
        duplicateIndex = seenTitles.get(identityKey);
      } else if (normTitle) {
        // Check very high title similarity (>= 0.90 Jaccard) within same category
        for (let i = 0; i < unique.length; i++) {
          if (unique[i].category !== item.category) continue;
          const existingTitle = unique[i]._normTitle;
          if (existingTitle && titleTokenJaccard(normTitle, existingTitle) >= 0.9) {
            duplicateIndex = i;
            break;
          }
        }
      }

      if (duplicateIndex !== -1) {
        removedCount++;
        if (richnessScore(item) > richnessScore(unique[duplicateIndex])) {
          unique[duplicateIndex] = { ...item, _normTitle: normTitle };
        }
        continue;
      }

      const idx = unique.length;
      unique.push({ ...item, _normTitle: normTitle });
      if (normDoi) seenDois.set(normDoi, idx);
      if (normGuid) seenGuids.set(normGuid, idx);
      if (canonUrl) seenUrls.set(canonUrl, idx);
      if (rawUrlKey) seenRawUrls.set(rawUrlKey, idx);
      if (titleDateKey) seenTitleDates.set(titleDateKey, idx);
      if (identityKey) seenTitles.set(identityKey, idx);
    }

    return {
      items: unique.map(({ _normTitle, ...rest }) => rest),
      removedCount
    };
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function containsTerm(haystack, term) {
    if (!haystack || !term) return false;
    const cleanTerm = term.toLowerCase().trim();
    if (!cleanTerm) return false;
    if (!cleanTerm.includes(' ')) {
      const regex = new RegExp(`\\b${escapeRegExp(cleanTerm)}\\b`, 'i');
      return regex.test(haystack);
    }
    return haystack.includes(cleanTerm);
  }

  function computeRelevanceScore(item, context) {
    const titleLower = (item.title || '').toLowerCase();
    const descLower = (item.description || '').toLowerCase();
    const sourceLower = (item.sourceName || '').toLowerCase();
    const combinedText = `${titleLower} ${descLower}`;

    let score = 15; // Base score for returned match from authoritative endpoint

    // 1. Exact primary query match in title & description
    const origLower = context.original.toLowerCase();
    const exactInTitle = containsTerm(titleLower, origLower);
    const exactInDesc = containsTerm(descLower, origLower);

    if (exactInTitle) {
      score += 36;
    } else if (context.tokens.length > 0) {
      let tokenHitsTitle = 0;
      for (const tok of context.tokens) {
        if (containsTerm(titleLower, tok)) tokenHitsTitle++;
      }
      score += Math.round((tokenHitsTitle / context.tokens.length) * 26);
    }

    if (exactInDesc) {
      score += 14;
    } else if (context.tokens.length > 0) {
      let tokenHitsDesc = 0;
      for (const tok of context.tokens) {
        if (containsTerm(descLower, tok)) tokenHitsDesc++;
      }
      score += Math.round((tokenHitsDesc / context.tokens.length) * 10);
    }

    // 2. Synonym & bilingual match in title and description
    const synonymPool = [...context.idTerms, ...context.enTerms, ...context.dynamicVariants]
      .filter((t) => t.toLowerCase() !== origLower);

    let titleSynonymHits = 0;
    let descSynonymHits = 0;
    for (const syn of synonymPool) {
      if (containsTerm(titleLower, syn)) titleSynonymHits++;
      if (containsTerm(descLower, syn)) descSynonymHits++;
    }

    if (!exactInTitle && titleSynonymHits > 0) {
      score += Math.min(24, titleSynonymHits * 11);
    } else if (titleSynonymHits > 0) {
      score += Math.min(10, titleSynonymHits * 5);
    }

    if (descSynonymHits > 0) {
      score += Math.min(12, descSynonymHits * 4);
    }

    // 3. Topic / source / freshness / Indonesian priority alignment
    if (item.category === 'NEWS') {
      if (item.edition === 'id') {
        score += 5;
      }
      if (item.timestamp > 0) {
        const ageDays = (Date.now() - item.timestamp) / (1000 * 60 * 60 * 24);
        if (ageDays <= 3) score += 7;
        else if (ageDays <= 14) score += 4;
        else if (ageDays <= 45) score += 2;
      }
      if (/\.(id|co\.id|or\.id)$|kompas|tempo|detik|cnn indonesia|antara|republika|bisnis|katadata|tirto|cnbc indonesia/i.test(sourceLower + ' ' + item.url)) {
        score += 3;
      }
    } else {
      // Journal / Academic work bonus for recent research & citations
      if (item.publicationYear && item.publicationYear >= new Date().getFullYear() - 3) {
        score += 5;
      } else if (item.publicationYear && item.publicationYear >= new Date().getFullYear() - 8) {
        score += 2;
      }
      if (item.citedByCount > 0) {
        score += Math.min(6, Math.round(Math.log10(item.citedByCount + 1) * 2.5));
      }
      if (containsTerm(combinedText, 'indonesia') && context.tokens.includes('indonesia')) {
        score += 4;
      }
    }

    return Math.max(0, Math.min(100, Math.round(score)));
  }

  /* ============================================================================
     7. ORCHESTRATOR PENCARIAN & CACHING
     ============================================================================ */
  function getCacheEntry(key) {
    const entry = searchCache.get(key);
    if (!entry) return null;
    if (Date.now() - entry.createdAt > CACHE_TTL_MS) {
      searchCache.delete(key);
      return null;
    }
    return entry;
  }

  function setCacheEntry(key, value) {
    if (searchCache.size >= MAX_CACHE_ENTRIES) {
      const oldestKey = searchCache.keys().next().value;
      searchCache.delete(oldestKey);
    }
    searchCache.set(key, {
      ...value,
      createdAt: Date.now()
    });
  }

  function clearAllCaches() {
    searchCache.clear();
    rssUrlCache.clear();
    rssAdapterCooldowns.clear();
    inFlightRssRequests.clear();
    openAlexQueryCache.clear();
    inFlightOpenAlexRequests.clear();
    inFlightSearches.clear();
    batchSessions.clear();
    preferredRssAdapter = null;
    openAlexQueue.resetStats();
  }

  function normalizeBatchSize(size) {
    const num = Number(size);
    if (num === 50 || num === 75 || num === 100) return num;
    return 25;
  }

  function createEmptyBatchSession(rawQuery, filterMode) {
    const context = expandQueryContext(rawQuery);
    const queryKey = context.original.toLowerCase();
    return {
      key: `${filterMode}::${queryKey}`,
      queryKey,
      filterMode,
      context,
      batchNumber: 0,
      items: [],
      pendingNewsBuffer: [],
      pendingJournalBuffer: [],
      seenDois: new Set(),
      seenGuids: new Set(),
      seenUrls: new Set(),
      seenRawUrls: new Set(),
      seenTitleDateKeys: new Set(),
      seenIdentityKeys: new Set(),
      seenNormTitlesByCategory: { NEWS: [], JOURNAL: [] },
      removedDuplicates: 0,
      newsFeedCursor: 0,
      newsTopicFallbackUsed: false,
      newsExhausted: filterMode === 'JOURNAL',
      openAlexNextPage: 1,
      journalExhausted: filterMode === 'NEWS',
      newsError: null,
      journalError: null,
      newsSourceNote: '',
      journalSourceNote: '',
      lastOutcome: null
    };
  }

  function isAlreadySeenInSession(session, item) {
    const normDoi = normalizeDoi(item.doi);
    if (normDoi && session.seenDois.has(normDoi)) return true;

    const normGuid = normalizeGuidForDedup(item.guid || item.id);
    if (normGuid && session.seenGuids.has(normGuid)) return true;

    const canonUrl = canonicalizeUrl(item.url);
    if (canonUrl && session.seenUrls.has(canonUrl)) return true;

    const rawUrlKey = normalizeRawUrlKey(item.url);
    if (rawUrlKey && session.seenRawUrls.has(rawUrlKey)) return true;

    const normTitle = normalizeTitleForDedup(item.title);
    if (normTitle) {
      const dateKey = extractDateKey(item);
      if (dateKey && session.seenTitleDateKeys.has(`${item.category}::${normTitle}::${dateKey}`)) {
        return true;
      }
      const identityKey = `${item.category}::${normTitle}`;
      if (session.seenIdentityKeys.has(identityKey)) return true;
      const catTitles = session.seenNormTitlesByCategory[item.category] || [];
      for (let i = 0; i < catTitles.length; i++) {
        if (titleTokenJaccard(normTitle, catTitles[i]) >= 0.9) return true;
      }
    }
    return false;
  }

  function markSeenInSession(session, item) {
    const normDoi = normalizeDoi(item.doi);
    if (normDoi) session.seenDois.add(normDoi);

    const normGuid = normalizeGuidForDedup(item.guid || item.id);
    if (normGuid) session.seenGuids.add(normGuid);

    const canonUrl = canonicalizeUrl(item.url);
    if (canonUrl) session.seenUrls.add(canonUrl);

    const rawUrlKey = normalizeRawUrlKey(item.url);
    if (rawUrlKey) session.seenRawUrls.add(rawUrlKey);

    const normTitle = normalizeTitleForDedup(item.title);
    if (normTitle) {
      const dateKey = extractDateKey(item);
      if (dateKey) session.seenTitleDateKeys.add(`${item.category}::${normTitle}::${dateKey}`);
      session.seenIdentityKeys.add(`${item.category}::${normTitle}`);
      if (!session.seenNormTitlesByCategory[item.category]) {
        session.seenNormTitlesByCategory[item.category] = [];
      }
      session.seenNormTitlesByCategory[item.category].push(normTitle);
    }
  }

  function filterAndDedupeAgainstSession(session, candidates, expectedCategory) {
    const categoryPure = candidates.filter((c) => c && c.category === expectedCategory && c.title && c.url);
    const { items: intraDeduped, removedCount: intraRemoved } = deduplicateResults(categoryPure);

    const fresh = [];
    let crossRemoved = 0;

    for (const item of intraDeduped) {
      if (isAlreadySeenInSession(session, item)) {
        crossRemoved++;
      } else {
        markSeenInSession(session, item);
        fresh.push(item);
      }
    }

    return { fresh, duplicateCount: intraRemoved + crossRemoved };
  }

  function getBatchSessionOutcome(rawQuery, filterMode) {
    const context = expandQueryContext(rawQuery);
    const key = `${filterMode}::${context.original.toLowerCase()}`;
    return batchSessions.get(key)?.lastOutcome || null;
  }

  function saveLocalSearchState(params) {
    const storage = globalScope.localStorage;
    if (!storage) return;
    try {
      const serializedSessions = [];
      for (const s of batchSessions.values()) {
        if (s.items.length === 0 && !s.lastOutcome) continue;
        serializedSessions.push({
          key: s.key,
          queryKey: s.queryKey,
          filterMode: s.filterMode,
          batchNumber: s.batchNumber,
          items: s.items.slice(0, 600),
          pendingNewsBuffer: s.pendingNewsBuffer.slice(0, 100),
          pendingJournalBuffer: s.pendingJournalBuffer.slice(0, 100),
          removedDuplicates: s.removedDuplicates,
          newsFeedCursor: s.newsFeedCursor,
          newsTopicFallbackUsed: s.newsTopicFallbackUsed,
          newsExhausted: s.newsExhausted,
          openAlexNextPage: s.openAlexNextPage,
          journalExhausted: s.journalExhausted,
          newsError: s.newsError,
          journalError: s.journalError,
          newsSourceNote: s.newsSourceNote,
          journalSourceNote: s.journalSourceNote,
          lastOutcome: s.lastOutcome
        });
      }
      storage.setItem(LOCAL_STATE_STORAGE_KEY, JSON.stringify({
        query: params.query,
        filter: params.filter,
        batchSize: params.batchSize,
        currentPage: params.currentPage,
        sessions: serializedSessions
      }));
    } catch (_err) {
      // Abaikan QuotaExceededError
    }
  }

  function loadLocalSearchState() {
    const storage = globalScope.localStorage;
    if (!storage) return null;
    try {
      const raw = storage.getItem(LOCAL_STATE_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.sessions)) return null;

      for (const entry of parsed.sessions) {
        if (!entry || !entry.queryKey || !entry.filterMode) continue;
        const session = createEmptyBatchSession(entry.queryKey, entry.filterMode);
        session.batchNumber = entry.batchNumber || 0;
        session.items = Array.isArray(entry.items) ? entry.items : [];
        session.pendingNewsBuffer = Array.isArray(entry.pendingNewsBuffer) ? entry.pendingNewsBuffer : [];
        session.pendingJournalBuffer = Array.isArray(entry.pendingJournalBuffer) ? entry.pendingJournalBuffer : [];
        session.removedDuplicates = entry.removedDuplicates || 0;
        session.newsFeedCursor = entry.newsFeedCursor || 0;
        session.newsTopicFallbackUsed = Boolean(entry.newsTopicFallbackUsed);
        session.newsExhausted = Boolean(entry.newsExhausted);
        session.openAlexNextPage = Math.max(1, entry.openAlexNextPage || 1);
        session.journalExhausted = Boolean(entry.journalExhausted);
        session.newsError = entry.newsError || null;
        session.journalError = entry.journalError || null;
        session.newsSourceNote = entry.newsSourceNote || '';
        session.journalSourceNote = entry.journalSourceNote || '';
        session.lastOutcome = entry.lastOutcome || null;

        for (const item of session.items) markSeenInSession(session, item);
        for (const item of session.pendingNewsBuffer) markSeenInSession(session, item);
        for (const item of session.pendingJournalBuffer) markSeenInSession(session, item);
        batchSessions.set(session.key, session);
      }

      return parsed;
    } catch (_err) {
      return null;
    }
  }

  function clearLocalSearchState() {
    const storage = globalScope.localStorage;
    if (!storage) return;
    try {
      storage.removeItem(LOCAL_STATE_STORAGE_KEY);
    } catch (_err) {
      // Abaikan error storage
    }
  }

  async function runBatchFetch(session, batchSize, signal) {
    const startTime = Date.now();
    const nextBatchNum = session.batchNumber + 1;
    const needNews = session.filterMode === 'ALL' || session.filterMode === 'NEWS';
    const needJournals = session.filterMode === 'ALL' || session.filterMode === 'JOURNAL';

    const newsTargetForBatch =
      session.filterMode === 'NEWS' ? batchSize : session.filterMode === 'ALL' ? Math.ceil(batchSize * 0.45) : 0;
    const journalTargetForBatch =
      session.filterMode === 'JOURNAL' ? batchSize : session.filterMode === 'ALL' ? batchSize - newsTargetForBatch : 0;

    let batchDuplicatesSkipped = 0;
    let roundNewsError = null;
    let roundJournalError = null;
    let newsAttemptedThisRound = false;

    const newsTask = needNews
      ? (async () => {
          if (session.newsExhausted && session.pendingNewsBuffer.length === 0) return;

          const rssSessionState = { deadAdapters: new Set() };
          const errors = [];
          const maxFeedsThisBatch = session.filterMode === 'NEWS' ? 4 : 3;
          let feedsTriedThisBatch = 0;

          while (
            session.pendingNewsBuffer.length < newsTargetForBatch &&
            session.newsFeedCursor < session.context.newsQueries.length &&
            feedsTriedThisBatch < maxFeedsThisBatch
          ) {
            if (signal && signal.aborted) throw new DOMException('Pencarian dibatalkan', 'AbortError');
            const nq = session.context.newsQueries[session.newsFeedCursor];
            if (!nq) break;

            if (feedsTriedThisBatch > 0) {
              await delayWithAbort(RSS_MIN_WAVE_GAP_MS, signal);
            }

            newsAttemptedThisRound = true;
            session.newsFeedCursor += 1;
            feedsTriedThisBatch += 1;

            try {
              const fetchedItems = await fetchGoogleNewsWithAdapters(nq, signal, rssSessionState);
              const { fresh, duplicateCount } = filterAndDedupeAgainstSession(session, fetchedItems, 'NEWS');
              batchDuplicatesSkipped += duplicateCount;
              session.pendingNewsBuffer.push(...fresh);
            } catch (err) {
              if (err && err.name === 'AbortError' && signal && signal.aborted) throw err;
              errors.push(err?.message || 'Gagal mengakses Google News RSS');
            }

            const hasLiveAdapter = rssSessionState.deadAdapters.size < RSS_ADAPTERS.length - 1;
            if (session.pendingNewsBuffer.length === 0 && errors.length > 0 && !hasLiveAdapter) {
              break;
            }
          }

          if (
            session.pendingNewsBuffer.length === 0 &&
            !session.newsTopicFallbackUsed &&
            (errors.length > 0 || session.newsFeedCursor >= session.context.newsQueries.length)
          ) {
            session.newsTopicFallbackUsed = true;
            newsAttemptedThisRound = true;
            const topicRes = await fetchGoogleNewsTopicFallback(session.context, signal, rssSessionState);
            if (topicRes.items.length > 0) {
              const { fresh, duplicateCount } = filterAndDedupeAgainstSession(session, topicRes.items, 'NEWS');
              batchDuplicatesSkipped += duplicateCount;
              session.pendingNewsBuffer.push(...fresh);
              if (fresh.length > 0 && !session.newsSourceNote) {
                session.newsSourceNote = 'Feed topik resmi Google News (terfilter kata kunci)';
              }
            }
          }

          if (
            session.newsFeedCursor >= session.context.newsQueries.length &&
            session.newsTopicFallbackUsed
          ) {
            session.newsExhausted = true;
          }

          if (session.pendingNewsBuffer.length === 0 && errors.length > 0 && newsAttemptedThisRound) {
            roundNewsError = errors[0];
          } else if (session.pendingNewsBuffer.length > 0) {
            roundNewsError = null;
          }
          session.newsError = roundNewsError;
        })()
      : Promise.resolve();

    const journalTask = needJournals
      ? (async () => {
          if (session.journalExhausted && session.pendingJournalBuffer.length === 0) return;

          const acadQuery = session.context.academicQueries[0];
          if (!acadQuery) {
            session.journalExhausted = true;
            return;
          }

          const maxPagesThisBatch = 2;
          let pagesTried = 0;

          while (
            session.pendingJournalBuffer.length < journalTargetForBatch &&
            !session.journalExhausted &&
            pagesTried < maxPagesThisBatch
          ) {
            if (signal && signal.aborted) throw new DOMException('Pencarian dibatalkan', 'AbortError');
            pagesTried++;
            const currentPage = session.openAlexNextPage;

            try {
              const res = await fetchOpenAlexForQuery(
                acadQuery,
                {
                  page: currentPage,
                  perPage: batchSize,
                  allowZeroCreditFallback: currentPage === 1 && session.items.filter((i) => i.category === 'JOURNAL').length === 0
                },
                session.context,
                signal
              );
              session.openAlexNextPage = currentPage + 1;
              if (res.sourceNote) session.journalSourceNote = res.sourceNote;

              const { fresh, duplicateCount } = filterAndDedupeAgainstSession(session, res.items, 'JOURNAL');
              batchDuplicatesSkipped += duplicateCount;
              session.pendingJournalBuffer.push(...fresh);

              if (!res.hasMorePages || res.usedZeroCreditFallback || res.items.length === 0) {
                session.journalExhausted = true;
              }
              roundJournalError = null;
            } catch (err) {
              if (err && err.name === 'AbortError') throw err;
              roundJournalError = err?.message || 'Gagal mengakses OpenAlex API';
              break;
            }
          }

          session.journalError = roundJournalError;
        })()
      : Promise.resolve();

    const settled = await Promise.allSettled([newsTask, journalTask]);
    for (const s of settled) {
      if (s.status === 'rejected' && s.reason && s.reason.name === 'AbortError') {
        throw s.reason;
      }
    }
    if (settled[0].status === 'rejected' && needNews) {
      roundNewsError = settled[0].reason?.message || 'Gagal mengakses Google News RSS';
      session.newsError = roundNewsError;
    }
    if (settled[1].status === 'rejected' && needJournals) {
      roundJournalError = settled[1].reason?.message || 'Gagal mengakses OpenAlex API';
      session.journalError = roundJournalError;
    }

    for (const item of session.pendingNewsBuffer) {
      item.relevanceScore = computeRelevanceScore(item, session.context);
    }
    for (const item of session.pendingJournalBuffer) {
      item.relevanceScore = computeRelevanceScore(item, session.context);
    }
    session.pendingNewsBuffer.sort((a, b) => b.relevanceScore - a.relevanceScore || (b.timestamp || 0) - (a.timestamp || 0));
    session.pendingJournalBuffer.sort((a, b) => b.relevanceScore - a.relevanceScore || (b.timestamp || 0) - (a.timestamp || 0));

    const addedThisBatch = [];
    if (session.filterMode === 'NEWS') {
      addedThisBatch.push(...session.pendingNewsBuffer.splice(0, batchSize));
    } else if (session.filterMode === 'JOURNAL') {
      addedThisBatch.push(...session.pendingJournalBuffer.splice(0, batchSize));
    } else {
      const takeNewsCount = Math.min(newsTargetForBatch, session.pendingNewsBuffer.length);
      addedThisBatch.push(...session.pendingNewsBuffer.splice(0, takeNewsCount));

      const remainingNeeded = batchSize - addedThisBatch.length;
      const takeJournalCount = Math.min(remainingNeeded, session.pendingJournalBuffer.length);
      addedThisBatch.push(...session.pendingJournalBuffer.splice(0, takeJournalCount));

      const stillNeeded = batchSize - addedThisBatch.length;
      if (stillNeeded > 0 && session.pendingNewsBuffer.length > 0) {
        addedThisBatch.push(...session.pendingNewsBuffer.splice(0, stillNeeded));
      }
    }

    // Urutkan HANYA batch baru agar item halaman sebelumnya tetap stabil dan tidak berpindah halaman
    const scoredBatch = addedThisBatch
      .map((item) => ({
        ...item,
        batchAdded: nextBatchNum,
        relevanceScore: computeRelevanceScore(item, session.context)
      }))
      .sort((a, b) => {
        if (b.relevanceScore !== a.relevanceScore) return b.relevanceScore - a.relevanceScore;
        return (b.timestamp || 0) - (a.timestamp || 0);
      });

    session.items = [...session.items, ...scoredBatch];
    session.removedDuplicates += batchDuplicatesSkipped;

    if (scoredBatch.length > 0 || (!roundNewsError && !roundJournalError)) {
      session.batchNumber = nextBatchNum;
    } else if (session.batchNumber === 0) {
      session.batchNumber = 1;
    }

    const allItems = session.items;
    const newsCount = allItems.filter((i) => i.category === 'NEWS').length;
    const journalCount = allItems.filter((i) => i.category === 'JOURNAL').length;

    const sourcesSucceeded = [];
    const sourcesFailed = [];
    if (needNews) {
      if (roundNewsError && newsCount === 0) sourcesFailed.push('Google News RSS');
      else if (roundNewsError && scoredBatch.filter((i) => i.category === 'NEWS').length === 0) {
        sourcesFailed.push('Google News RSS');
      } else if (newsCount > 0) {
        sourcesSucceeded.push('Google News RSS');
      }
    }
    if (needJournals) {
      if (roundJournalError && journalCount === 0) sourcesFailed.push('OpenAlex API');
      else if (roundJournalError && scoredBatch.filter((i) => i.category === 'JOURNAL').length === 0) {
        sourcesFailed.push('OpenAlex API');
      } else if (journalCount > 0) {
        sourcesSucceeded.push('OpenAlex API');
      }
    }

    const newsRemainingAvailable = needNews && (!session.newsExhausted || session.pendingNewsBuffer.length > 0);
    const journalRemainingAvailable = needJournals && (!session.journalExhausted || session.pendingJournalBuffer.length > 0);
    const exhaustedSources = [];
    if (needNews && !newsRemainingAvailable) exhaustedSources.push('Google News RSS');
    if (needJournals && !journalRemainingAvailable) exhaustedSources.push('OpenAlex API');

    const hasMore = newsRemainingAvailable || journalRemainingAvailable;

    let shortfallNote = '';
    if (scoredBatch.length > 0 && scoredBatch.length < batchSize) {
      const reasonParts = [];
      if (sourcesFailed.length > 0) reasonParts.push(`kendala pada ${sourcesFailed.join(' & ')}`);
      if (!hasMore) reasonParts.push('seluruh halaman/gelombang sumber yang tersedia sudah diambil');
      const reasonText = reasonParts.length > 0 ? ` (${reasonParts.join('; ')})` : '';
      shortfallNote = `Target batch ${batchSize} data, tersedia ${scoredBatch.length} item unik baru pada batch ini${reasonText}.`;
    }

    const outcome = {
      context: session.context,
      items: allItems,
      removedDuplicates: session.removedDuplicates,
      durationMs: Date.now() - startTime,
      newsCount,
      journalCount,
      newsStatus: !needNews ? 'skipped' : roundNewsError ? 'error' : newsCount > 0 ? 'ok' : 'empty',
      journalStatus: !needJournals ? 'skipped' : roundJournalError ? 'error' : journalCount > 0 ? 'ok' : 'empty',
      newsSourceNote: session.newsSourceNote,
      journalSourceNote: session.journalSourceNote,
      newsError: needNews ? roundNewsError : null,
      journalError: needJournals ? roundJournalError : null,
      batchNumber: session.batchNumber,
      targetBatchSize: batchSize,
      totalFound: allItems.length,
      newItemsCount: scoredBatch.length,
      batchDuplicatesSkipped,
      hasMore,
      exhaustedSources,
      sourcesSucceeded,
      sourcesFailed,
      shortfallNote
    };

    session.lastOutcome = outcome;
    return outcome;
  }

  async function startBatchSearch(rawQuery, filterMode, batchSizeInput = 25, signal) {
    const batchSize = normalizeBatchSize(batchSizeInput);
    const session = createEmptyBatchSession(rawQuery, filterMode);
    batchSessions.set(session.key, session);

    const requestDedupKey = `start::${session.key}::${batchSize}`;
    if (!signal && inFlightSearches.has(requestDedupKey)) {
      return inFlightSearches.get(requestDedupKey);
    }

    const runPromise = runBatchFetch(session, batchSize, signal);
    if (!signal) {
      inFlightSearches.set(requestDedupKey, runPromise);
      try {
        return await runPromise;
      } finally {
        inFlightSearches.delete(requestDedupKey);
      }
    }
    return runPromise;
  }

  async function fetchNextBatch(rawQuery, filterMode, batchSizeInput = 25, signal) {
    const batchSize = normalizeBatchSize(batchSizeInput);
    const context = expandQueryContext(rawQuery);
    const key = `${filterMode}::${context.original.toLowerCase()}`;
    let session = batchSessions.get(key);
    if (!session) {
      session = createEmptyBatchSession(rawQuery, filterMode);
      batchSessions.set(key, session);
    }

    if (
      (filterMode === 'NEWS' && session.newsExhausted && session.pendingNewsBuffer.length === 0) ||
      (filterMode === 'JOURNAL' && session.journalExhausted && session.pendingJournalBuffer.length === 0) ||
      (filterMode === 'ALL' &&
        session.newsExhausted &&
        session.journalExhausted &&
        session.pendingNewsBuffer.length === 0 &&
        session.pendingJournalBuffer.length === 0)
    ) {
      const prev = session.lastOutcome;
      const exhaustedList = [];
      if (filterMode === 'ALL' || filterMode === 'NEWS') exhaustedList.push('Google News RSS');
      if (filterMode === 'ALL' || filterMode === 'JOURNAL') exhaustedList.push('OpenAlex API');

      const exhaustedOutcome = {
        ...(prev || {
          context: session.context,
          items: session.items,
          removedDuplicates: session.removedDuplicates,
          durationMs: 0,
          newsCount: session.items.filter((i) => i.category === 'NEWS').length,
          journalCount: session.items.filter((i) => i.category === 'JOURNAL').length,
          newsStatus: filterMode === 'JOURNAL' ? 'skipped' : 'empty',
          journalStatus: filterMode === 'NEWS' ? 'skipped' : 'empty',
          newsSourceNote: session.newsSourceNote,
          journalSourceNote: session.journalSourceNote,
          newsError: null,
          journalError: null,
          sourcesSucceeded: [],
          sourcesFailed: []
        }),
        targetBatchSize: batchSize,
        batchNumber: session.batchNumber,
        totalFound: session.items.length,
        newItemsCount: 0,
        batchDuplicatesSkipped: 0,
        hasMore: false,
        exhaustedSources: exhaustedList,
        shortfallNote: 'Data berikutnya tidak tersedia — semua sumber yang tersedia telah habis.'
      };
      session.lastOutcome = exhaustedOutcome;
      return exhaustedOutcome;
    }

    const requestDedupKey = `next::${key}::${session.batchNumber + 1}::${batchSize}`;
    if (!signal && inFlightSearches.has(requestDedupKey)) {
      return inFlightSearches.get(requestDedupKey);
    }

    const runPromise = runBatchFetch(session, batchSize, signal);
    if (!signal) {
      inFlightSearches.set(requestDedupKey, runPromise);
      try {
        return await runPromise;
      } finally {
        inFlightSearches.delete(requestDedupKey);
      }
    }
    return runPromise;
  }

  async function executeSearch(rawQuery, filterMode, signal) {
    return startBatchSearch(rawQuery, filterMode, 25, signal);
  }

  /* ============================================================================
     7B. EXPORT CSV (UTF-8 BOM) & EXCEL (.XLSX + BUILT-IN OOXML FALLBACK)
     ============================================================================ */
  const EXPORT_HEADERS = [
    'No',
    'Judul',
    'Kategori',
    'Sumber',
    'Penulis',
    'Tanggal Publikasi',
    'Tahun',
    'DOI',
    'URL',
    'Deskripsi',
    'Skor Relevansi'
  ];

  function formatExportDateCell(item) {
    if (item.publicationDate && /^\d{4}-\d{2}-\d{2}/.test(item.publicationDate)) {
      return item.publicationDate.slice(0, 10);
    }
    if (item.publicationYear) return String(item.publicationYear);
    return 'Tanggal tidak tersedia';
  }

  function sanitizeCsvTextCell(value) {
    const str = String(value ?? '');
    if (/^[=+\t\r]/.test(str) || (/^-/.test(str) && !/^-\d/.test(str))) {
      return `'${str}`;
    }
    return str;
  }

  function escapeCsvField(value) {
    const str = value === null || value === undefined ? '' : String(value);
    if (/[",\r\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  }

  function buildExportRows(items, startNumber = 1) {
    return items.map((item, idx) => {
      const authors = Array.isArray(item.authors) && item.authors.length > 0 ? item.authors.join('; ') : '-';
      const source = item.sourceName || item.journalName || '-';
      const doi = item.doi || '-';
      const year = item.publicationYear ?? '';
      const pubDate = formatExportDateCell(item);

      return [
        startNumber + idx,
        item.title || '',
        item.categoryLabel || (item.category === 'JOURNAL' ? 'Jurnal & Artikel Ilmiah' : 'Berita'),
        source,
        authors,
        pubDate,
        year,
        doi,
        item.url || '',
        item.description || '',
        typeof item.relevanceScore === 'number' ? item.relevanceScore : 0
      ];
    });
  }

  function generateCsvContent(items, startNumber = 1) {
    const headerLine = EXPORT_HEADERS.map((h) => escapeCsvField(h)).join(',');
    const dataRows = buildExportRows(items, startNumber).map((row) =>
      row
        .map((cell, colIdx) => {
          if (typeof cell === 'number') return String(cell);
          const safeText = colIdx === 8 ? String(cell) : sanitizeCsvTextCell(String(cell));
          return escapeCsvField(safeText);
        })
        .join(',')
    );
    return '\uFEFF' + [headerLine, ...dataRows].join('\r\n');
  }

  function xmlEscape(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function colIndexToLetter(idx) {
    let n = idx;
    let out = '';
    while (n >= 0) {
      out = String.fromCharCode((n % 26) + 65) + out;
      n = Math.floor(n / 26) - 1;
    }
    return out;
  }

  function encodeUtf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') {
      return new TextEncoder().encode(str);
    }
    const utf8 = unescape(encodeURIComponent(str));
    const arr = new Uint8Array(utf8.length);
    for (let i = 0; i < utf8.length; i++) arr[i] = utf8.charCodeAt(i);
    return arr;
  }

  const CRC32_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) {
        c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      }
      table[n] = c >>> 0;
    }
    return table;
  })();

  function computeCrc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function buildStoredZip(entries) {
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const entry of entries) {
      const nameBytes = encodeUtf8Bytes(entry.name);
      const dataBytes = entry.data;
      const crc = computeCrc32(dataBytes);
      const size = dataBytes.length;

      const localHeader = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(localHeader.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, size, true);
      lv.setUint32(22, size, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      localHeader.set(nameBytes, 30);

      localParts.push(localHeader, dataBytes);

      const centralHeader = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(centralHeader.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, size, true);
      cv.setUint32(24, size, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      centralHeader.set(nameBytes, 46);

      centralParts.push(centralHeader);
      offset += localHeader.length + size;
    }

    let centralSize = 0;
    for (const c of centralParts) centralSize += c.length;

    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    const totalLen = offset + centralSize + eocd.length;
    const out = new Uint8Array(totalLen);
    let pos = 0;
    for (const part of localParts) {
      out.set(part, pos);
      pos += part.length;
    }
    for (const part of centralParts) {
      out.set(part, pos);
      pos += part.length;
    }
    out.set(eocd, pos);
    return out;
  }

  function buildFallbackXlsxBytes(items, options) {
    const startNumber = (options && options.startNumber) || 1;
    const rawSheetName = String((options && options.sheetName) || 'SearchNews')
      .replace(/[\\/?*[\]:]/g, ' ')
      .trim();
    const safeSheetName = (rawSheetName || 'SearchNews').slice(0, 31);
    const rows = [EXPORT_HEADERS, ...buildExportRows(items, startNumber)];
    const colWidths = [6, 52, 24, 28, 32, 18, 8, 28, 54, 64, 15];

    const colsXml = `<cols>${colWidths
      .map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`)
      .join('')}</cols>`;

    const linkRels = [];
    const hyperlinkXml = [];
    let nextRelId = 1;

    const rowsXml = rows
      .map((row, rIdx) => {
        const excelRow = rIdx + 1;
        const cells = row
          .map((cell, cIdx) => {
            const ref = `${colIndexToLetter(cIdx)}${excelRow}`;
            const styleAttr = rIdx === 0 ? ' s="1"' : '';
            if (typeof cell === 'number' && Number.isFinite(cell)) {
              return `<c r="${ref}"${styleAttr}><v>${cell}</v></c>`;
            }
            const str = String(cell ?? '');
            return `<c r="${ref}" t="inlineStr"${styleAttr}><is><t xml:space="preserve">${xmlEscape(str)}</t></is></c>`;
          })
          .join('');
        return `<row r="${excelRow}">${cells}</row>`;
      })
      .join('');

    for (let i = 0; i < items.length; i++) {
      const excelRow = i + 2;
      const item = items[i];
      if (item.url) {
        const rId = `rId${nextRelId++}`;
        linkRels.push(
          `<Relationship Id="${rId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="${xmlEscape(item.url)}" TargetMode="External"/>`
        );
        hyperlinkXml.push(`<hyperlink ref="I${excelRow}" r:id="${rId}"/>`);
      }
      const doiHref = item.doiUrl || (item.doi ? `https://doi.org/${item.doi}` : '');
      if (doiHref && item.doi) {
        const rId = `rId${nextRelId++}`;
        linkRels.push(
          `<Relationship Id="${rId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="${xmlEscape(doiHref)}" TargetMode="External"/>`
        );
        hyperlinkXml.push(`<hyperlink ref="H${excelRow}" r:id="${rId}"/>`);
      }
    }

    const sheetXml =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ' +
      'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
      `<dimension ref="A1:K${rows.length}"/>` +
      '<sheetViews><sheetView workbookViewId="0"/></sheetViews>' +
      '<sheetFormatPr defaultRowHeight="18"/>' +
      colsXml +
      `<sheetData>${rowsXml}</sheetData>` +
      (hyperlinkXml.length > 0 ? `<hyperlinks>${hyperlinkXml.join('')}</hyperlinks>` : '') +
      '</worksheet>';

    const sheetRelsXml =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      linkRels.join('') +
      '</Relationships>';

    const stylesXml =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<fonts count="2">' +
      '<font><sz val="11"/><name val="Calibri"/></font>' +
      '<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>' +
      '</fonts>' +
      '<fills count="3">' +
      '<fill><patternFill patternType="none"/></fill>' +
      '<fill><patternFill patternType="gray125"/></fill>' +
      '<fill><patternFill patternType="solid"><fgColor rgb="FF1E3A8A"/></patternFill></fill>' +
      '</fills>' +
      '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>' +
      '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
      '<cellXfs count="2">' +
      '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
      '<xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/>' +
      '</cellXfs>' +
      '</styleSheet>';

    const workbookXml =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ' +
      'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
      `<sheets><sheet name="${xmlEscape(safeSheetName)}" sheetId="1" r:id="rId1"/></sheets>` +
      '</workbook>';

    const workbookRelsXml =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>' +
      '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
      '</Relationships>';

    const rootRelsXml =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
      '</Relationships>';

    const contentTypesXml =
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
      '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' +
      '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
      '</Types>';

    const zipEntries = [
      { name: '[Content_Types].xml', data: encodeUtf8Bytes(contentTypesXml) },
      { name: '_rels/.rels', data: encodeUtf8Bytes(rootRelsXml) },
      { name: 'xl/workbook.xml', data: encodeUtf8Bytes(workbookXml) },
      { name: 'xl/_rels/workbook.xml.rels', data: encodeUtf8Bytes(workbookRelsXml) },
      { name: 'xl/styles.xml', data: encodeUtf8Bytes(stylesXml) },
      { name: 'xl/worksheets/sheet1.xml', data: encodeUtf8Bytes(sheetXml) }
    ];
    if (linkRels.length > 0) {
      zipEntries.push({
        name: 'xl/worksheets/_rels/sheet1.xml.rels',
        data: encodeUtf8Bytes(sheetRelsXml)
      });
    }

    return buildStoredZip(zipEntries);
  }

  function generateXlsxBytes(items, options) {
    const startNumber = (options && options.startNumber) || 1;
    const SheetJS = globalScope.XLSX;
    if (SheetJS && SheetJS.utils && typeof SheetJS.write === 'function') {
      const rows = buildExportRows(items, startNumber);
      const aoa = [EXPORT_HEADERS, ...rows];
      const ws = SheetJS.utils.aoa_to_sheet(aoa);
      ws['!cols'] = [
        { wch: 6 },
        { wch: 52 },
        { wch: 24 },
        { wch: 28 },
        { wch: 32 },
        { wch: 18 },
        { wch: 8 },
        { wch: 28 },
        { wch: 54 },
        { wch: 64 },
        { wch: 15 }
      ];
      for (let i = 0; i < items.length; i++) {
        const excelRow = i + 2;
        const item = items[i];
        if (item.url) {
          const urlRef = `I${excelRow}`;
          if (ws[urlRef]) ws[urlRef].l = { Target: item.url, Tooltip: item.url };
        }
        const doiHref = item.doiUrl || (item.doi ? `https://doi.org/${item.doi}` : '');
        if (doiHref && item.doi) {
          const doiRef = `H${excelRow}`;
          if (ws[doiRef]) ws[doiRef].l = { Target: doiHref, Tooltip: doiHref };
        }
      }
      const rawSheetName = String((options && options.sheetName) || 'SearchNews')
        .replace(/[\\/?*[\]:]/g, ' ')
        .trim();
      const safeSheetName = (rawSheetName || 'SearchNews').slice(0, 31);
      const wb = SheetJS.utils.book_new();
      SheetJS.utils.book_append_sheet(wb, ws, safeSheetName);
      const out = SheetJS.write(wb, { bookType: 'xlsx', type: 'array' });
      return out instanceof Uint8Array ? out : new Uint8Array(out);
    }
    return buildFallbackXlsxBytes(items, options);
  }

  function formatKeywordForFilename(rawQuery) {
    const cleaned = String(rawQuery || '')
      .trim()
      .replace(/[^a-zA-Z0-9\s_-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleaned) return 'Pencarian';
    return cleaned
      .split(' ')
      .filter(Boolean)
      .slice(0, 5)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join('_');
  }

  function buildExportFilename(params) {
    const kw = formatKeywordForFilename(params.query);
    const d = params.date || new Date();
    const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const scopePart = params.scope === 'CURRENT_PAGE' ? `_Hal${params.pageNumber}` : '_Semua';
    return `SearchNews_${kw}${scopePart}_${dateStr}.${params.format}`;
  }

  function triggerFileDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 1500);
  }

  function downloadSearchExport(params) {
    const filename = buildExportFilename({
      query: params.query,
      scope: params.scope,
      pageNumber: params.pageNumber,
      format: params.format
    });

    if (params.format === 'csv') {
      const csv = generateCsvContent(params.items, params.startNumber ?? 1);
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      triggerFileDownload(blob, filename);
      return filename;
    }

    const xlsxBytes = generateXlsxBytes(params.items, {
      sheetName: params.scope === 'CURRENT_PAGE' ? `Halaman ${params.pageNumber}` : 'Semua Hasil',
      startNumber: params.startNumber ?? 1
    });
    const arrayBuffer = xlsxBytes.buffer.slice(
      xlsxBytes.byteOffset,
      xlsxBytes.byteOffset + xlsxBytes.byteLength
    );
    const blob = new Blob([arrayBuffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });
    triggerFileDownload(blob, filename);
    return filename;
  }

  /* ============================================================================
     8. RENDERING UI (XSS-SAFE DOM API)
     ============================================================================ */
  function formatDisplayDate(item) {
    if (item.publicationDate && /^\d{4}-\d{2}-\d{2}/.test(item.publicationDate)) {
      const parsed = new Date(item.publicationDate);
      if (!Number.isNaN(parsed.getTime())) {
        return new Intl.DateTimeFormat('id-ID', {
          day: 'numeric',
          month: 'short',
          year: 'numeric'
        }).format(parsed);
      }
    }
    if (item.publicationYear) {
      return String(item.publicationYear);
    }
    return 'Tanggal tidak tersedia';
  }

  function createResultCard(item, displayIndex) {
    const article = document.createElement('article');
    article.className = 'result-card';

    const cardHeader = document.createElement('div');
    cardHeader.className = 'card-header';

    const metaLine = document.createElement('div');
    metaLine.className = 'card-meta-line';

    if (typeof displayIndex === 'number') {
      const idxSpan = document.createElement('span');
      idxSpan.className = 'card-index';
      idxSpan.textContent = `#${displayIndex}`;
      metaLine.appendChild(idxSpan);

      const sep0 = document.createElement('span');
      sep0.setAttribute('aria-hidden', 'true');
      sep0.textContent = '·';
      metaLine.appendChild(sep0);
    }

    const catSpan = document.createElement('span');
    catSpan.className = `card-category ${item.category === 'JOURNAL' ? 'is-journal' : 'is-news'}`;
    catSpan.textContent = item.categoryLabel;
    metaLine.appendChild(catSpan);

    const sep1 = document.createElement('span');
    sep1.setAttribute('aria-hidden', 'true');
    sep1.textContent = '·';
    metaLine.appendChild(sep1);

    const srcSpan = document.createElement('span');
    srcSpan.className = 'card-source';
    srcSpan.textContent = item.sourceName;
    metaLine.appendChild(srcSpan);

    const sep2 = document.createElement('span');
    sep2.setAttribute('aria-hidden', 'true');
    sep2.textContent = '·';
    metaLine.appendChild(sep2);

    const dateSpan = document.createElement('span');
    dateSpan.textContent = formatDisplayDate(item);
    metaLine.appendChild(dateSpan);

    const scoreSpan = document.createElement('span');
    scoreSpan.className = 'card-score';
    scoreSpan.textContent = `Relevansi ${item.relevanceScore}/100`;

    cardHeader.appendChild(metaLine);
    cardHeader.appendChild(scoreSpan);
    article.appendChild(cardHeader);

    const titleEl = document.createElement('h2');
    titleEl.className = 'card-title';
    const titleLink = document.createElement('a');
    titleLink.href = item.url;
    titleLink.target = '_blank';
    titleLink.rel = 'noopener noreferrer';
    titleLink.textContent = item.title;
    titleEl.appendChild(titleLink);
    article.appendChild(titleEl);

    const descEl = document.createElement('p');
    descEl.className = 'card-desc';
    descEl.textContent = item.description;
    article.appendChild(descEl);

    if (item.category === 'JOURNAL') {
      const acadGrid = document.createElement('dl');
      acadGrid.className = 'academic-meta';

      if (item.authors && item.authors.length > 0) {
        const p = document.createElement('div');
        p.className = 'academic-item';
        const label = document.createElement('span');
        label.className = 'academic-label';
        label.textContent = 'Penulis: ';
        const val = document.createElement('span');
        val.textContent =
          item.authors.length > 3
            ? `${item.authors.slice(0, 3).join(', ')}, dkk.`
            : item.authors.join(', ');
        p.appendChild(label);
        p.appendChild(val);
        acadGrid.appendChild(p);
      }

      if (item.journalName) {
        const p = document.createElement('div');
        p.className = 'academic-item';
        const label = document.createElement('span');
        label.className = 'academic-label';
        label.textContent = 'Jurnal: ';
        const val = document.createElement('span');
        val.textContent = item.journalName;
        p.appendChild(label);
        p.appendChild(val);
        acadGrid.appendChild(p);
      }

      if (item.publicationYear) {
        const p = document.createElement('div');
        p.className = 'academic-item';
        const label = document.createElement('span');
        label.className = 'academic-label';
        label.textContent = 'Tahun: ';
        const val = document.createElement('span');
        val.textContent = String(item.publicationYear);
        p.appendChild(label);
        p.appendChild(val);
        acadGrid.appendChild(p);
      }

      if (item.doi) {
        const p = document.createElement('div');
        p.className = 'academic-item';
        const label = document.createElement('span');
        label.className = 'academic-label';
        label.textContent = 'DOI: ';
        const val = document.createElement('span');
        val.className = 'doi-mono';
        val.textContent = item.doi;
        p.appendChild(label);
        p.appendChild(val);
        acadGrid.appendChild(p);
      }

      article.appendChild(acadGrid);
    }

    const actions = document.createElement('div');
    actions.className = 'card-actions';

    const readBtn = document.createElement('a');
    readBtn.className = 'read-source-btn';
    readBtn.href = item.url;
    readBtn.target = '_blank';
    readBtn.rel = 'noopener noreferrer';
    readBtn.textContent = 'BACA SUMBER';
    actions.appendChild(readBtn);

    if (item.category === 'JOURNAL' && item.doiUrl && item.doiUrl !== item.url) {
      const doiLink = document.createElement('a');
      doiLink.className = 'secondary-link';
      doiLink.href = item.doiUrl;
      doiLink.target = '_blank';
      doiLink.rel = 'noopener noreferrer';
      doiLink.textContent = 'Tautan DOI';
      actions.appendChild(doiLink);
    }

    article.appendChild(actions);
    return article;
  }

  /* ============================================================================
     9. INISIALISASI DOM & EVENT HANDLERS
     ============================================================================ */
  function initApp() {
    if (typeof document === 'undefined') return;

    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('search-input');
    const clearBtn = document.getElementById('clear-btn');
    const batchSelect = document.getElementById('batch-size-select');
    const searchBtn = document.getElementById('search-btn');
    const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
    const exampleButtons = Array.from(document.querySelectorAll('.example-link'));
    const brandReset = document.getElementById('brand-reset');

    const validationError = document.getElementById('validation-error');
    const contextPanel = document.getElementById('context-panel');
    const contextTerms = document.getElementById('context-terms');
    const sourceAlert = document.getElementById('source-alert');
    const resultsSection = document.getElementById('results-section');
    const resultsMeta = document.getElementById('results-meta');
    const resultsCount = document.getElementById('results-count');
    const resultsDetail = document.getElementById('results-detail');
    const resultsShortfall = document.getElementById('results-shortfall');
    const exportScopeSelect = document.getElementById('export-scope-select');
    const exportCsvBtn = document.getElementById('export-csv-btn');
    const exportXlsxBtn = document.getElementById('export-xlsx-btn');
    const exportNotice = document.getElementById('export-notice');

    const loadingState = document.getElementById('loading-state');
    const loadingTitle = document.getElementById('loading-title');
    const cancelBtn = document.getElementById('cancel-btn');
    const idleState = document.getElementById('idle-state');
    const emptyState = document.getElementById('empty-state');
    const emptyDesc = document.getElementById('empty-desc');
    const errorState = document.getElementById('error-state');
    const errorDesc = document.getElementById('error-desc');
    const retryBtn = document.getElementById('retry-btn');
    const resultsList = document.getElementById('results-list');

    const batchPagination = document.getElementById('batch-pagination');
    const batchPaginationStatus = document.getElementById('batch-pagination-status');
    const paginationNav = document.getElementById('pagination-nav');
    const prevPageBtn = document.getElementById('prev-page-btn');
    const pageIndicator = document.getElementById('page-indicator');
    const nextPageBtn = document.getElementById('next-page-btn');
    const loadMoreCancelBtn = document.getElementById('load-more-cancel-btn');

    if (!searchForm || !searchInput) return;

    let currentFilter = 'ALL';
    let currentBatchSize = normalizeBatchSize(batchSelect ? batchSelect.value : 25);
    let currentPage = 1;
    let exportScope = 'CURRENT_PAGE';
    let lastSubmittedQuery = '';
    let activeController = null;
    let isBusyMore = false;

    function toggleClearBtn() {
      if (searchInput.value.trim().length > 0) {
        clearBtn.classList.remove('hidden');
      } else {
        clearBtn.classList.add('hidden');
      }
    }

    function setControlsDisabled(disabled) {
      searchBtn.disabled = disabled;
      if (batchSelect) batchSelect.disabled = disabled;
    }

    function hideAllStates() {
      loadingState.classList.add('hidden');
      idleState.classList.add('hidden');
      emptyState.classList.add('hidden');
      errorState.classList.add('hidden');
      sourceAlert.classList.add('hidden');
      resultsMeta.classList.add('hidden');
      if (exportNotice) exportNotice.classList.add('hidden');
      if (batchPagination) batchPagination.classList.add('hidden');
    }

    function syncSessionToStorage(outcome) {
      if (!lastSubmittedQuery || !outcome) return;
      saveLocalSearchState({
        query: lastSubmittedQuery,
        filter: currentFilter,
        batchSize: currentBatchSize,
        currentPage
      });
    }

    function renderOutcomeToDom(outcome, filterForView) {
      hideAllStates();

      const allFailed =
        (filterForView === 'ALL' && outcome.newsError && outcome.journalError) ||
        (filterForView === 'NEWS' && outcome.newsError) ||
        (filterForView === 'JOURNAL' && outcome.journalError);

      if (allFailed && outcome.items.length === 0) {
        resultsList.replaceChildren();
        errorDesc.textContent =
          outcome.newsError && outcome.journalError
            ? `${outcome.newsError}. ${outcome.journalError}`
            : outcome.newsError || outcome.journalError;
        errorState.classList.remove('hidden');
        return;
      }

      if ((outcome.newsError || outcome.journalError) && outcome.items.length > 0) {
        const partialMsg =
          outcome.newsError && outcome.journalError
            ? `Status Sumber — Berita (Google News RSS): Gagal (${outcome.newsError}) · Jurnal (OpenAlex API): Gagal (${outcome.journalError}). Menampilkan hasil tersimpan dari pengambilan sebelumnya.`
            : outcome.newsError
              ? `Status Sumber — Berita (Google News RSS): Gagal (${outcome.newsError}) · Jurnal (OpenAlex): Berhasil (${outcome.journalCount} hasil).`
              : `Status Sumber — Jurnal (OpenAlex API): Gagal (${outcome.journalError}) · Berita (Google News RSS): Berhasil (${outcome.newsCount} hasil).`;
        sourceAlert.textContent = partialMsg;
        sourceAlert.classList.remove('hidden');
      }

      if (outcome.items.length === 0) {
        resultsList.replaceChildren();
        if (emptyDesc) {
          emptyDesc.textContent =
            outcome.shortfallNote ||
            'Coba gunakan kata kunci yang lebih umum, ubah filter ke SEMUA, atau periksa ejaan kata kunci Anda.';
        }
        emptyState.classList.remove('hidden');
        return;
      }

      const totalItems = outcome.items.length;
      const totalLoadedPages = Math.max(1, Math.ceil(totalItems / currentBatchSize));
      const safePage = Math.min(Math.max(1, currentPage), totalLoadedPages);
      currentPage = safePage;
      const pageStartIdx = (safePage - 1) * currentBatchSize;
      const pageEndIdx = Math.min(totalItems, pageStartIdx + currentBatchSize);
      const visibleItems = outcome.items.slice(pageStartIdx, pageEndIdx);

      const seconds = (outcome.durationMs / 1000).toFixed(2).replace('.', ',');
      resultsCount.textContent =
        `Halaman ${safePage} / ${totalLoadedPages}${outcome.hasMore ? '+' : ''} ` +
        `(Data ${pageStartIdx + 1}\u2013${pageEndIdx}) \u00B7 Total ${outcome.totalFound} hasil terkumpul (Batch #${outcome.batchNumber}) dalam ${seconds} detik`;

      const statusSummary = [];
      if (outcome.newsStatus !== 'skipped') {
        statusSummary.push(outcome.newsError && outcome.newsCount === 0 ? 'Berita: Gagal' : `Berita: ${outcome.newsCount} hasil`);
      }
      if (outcome.journalStatus !== 'skipped') {
        statusSummary.push(outcome.journalError && outcome.journalCount === 0 ? 'Jurnal OpenAlex: Gagal' : `Jurnal OpenAlex: ${outcome.journalCount} hasil`);
      }

      const detailParts = [
        statusSummary.length > 0 ? `Rincian: ${statusSummary.join(' · ')}` : '',
        `Duplikat dilewati: ${outcome.batchDuplicatesSkipped} batch ini (${outcome.removedDuplicates} total)`,
        outcome.sourcesSucceeded.length > 0 ? `Sumber berhasil: ${outcome.sourcesSucceeded.join(', ')}` : '',
        outcome.sourcesFailed.length > 0 ? `Sumber gagal: ${outcome.sourcesFailed.join(', ')}` : '',
        outcome.hasMore
          ? 'Data berikutnya tersedia (klik NEXT)'
          : `Data berikutnya tidak tersedia (${outcome.exhaustedSources.join(', ') || 'semua sumber habis'})`
      ].filter(Boolean);

      if (resultsDetail) {
        resultsDetail.textContent = detailParts.join(' · ');
        resultsDetail.classList.remove('hidden');
      }
      if (resultsShortfall) {
        if (outcome.shortfallNote) {
          resultsShortfall.textContent = outcome.shortfallNote;
          resultsShortfall.classList.remove('hidden');
        } else {
          resultsShortfall.classList.add('hidden');
        }
      }

      if (exportScopeSelect) {
        const optPage = exportScopeSelect.querySelector('option[value="CURRENT_PAGE"]');
        const optAll = exportScopeSelect.querySelector('option[value="ALL_COLLECTED"]');
        if (optPage) {
          optPage.textContent = `EXPORT HALAMAN INI (Hal ${safePage}: Data ${pageStartIdx + 1}\u2013${pageEndIdx})`;
        }
        if (optAll) {
          optAll.textContent = `EXPORT SELURUH HASIL TERKUMPUL (${outcome.totalFound} data)`;
        }
      }

      resultsMeta.classList.remove('hidden');

      const fragment = document.createDocumentFragment();
      visibleItems.forEach((item, idx) => {
        fragment.appendChild(createResultCard(item, pageStartIdx + idx + 1));
      });
      resultsList.replaceChildren(fragment);

      if (batchPagination && batchPaginationStatus) {
        batchPagination.classList.remove('hidden');
        if (paginationNav) paginationNav.classList.remove('hidden');
        if (loadMoreCancelBtn) loadMoreCancelBtn.classList.add('hidden');

        const canPrev = safePage > 1;
        const canNext = safePage < totalLoadedPages || outcome.hasMore;

        if (prevPageBtn) prevPageBtn.disabled = !canPrev;
        if (nextPageBtn) nextPageBtn.disabled = !canNext;
        if (pageIndicator) {
          pageIndicator.textContent = `HALAMAN ${safePage} / ${totalLoadedPages}${outcome.hasMore ? '+' : ''}`;
        }

        batchPaginationStatus.textContent =
          !outcome.hasMore && safePage >= totalLoadedPages
            ? `Data ${pageStartIdx + 1}\u2013${pageEndIdx} dari ${outcome.totalFound} terkumpul. Data berikutnya tidak tersedia.`
            : `Data ${pageStartIdx + 1}\u2013${pageEndIdx} dari ${outcome.totalFound} terkumpul. Hasil halaman sebelumnya tetap tersimpan.`;
      }

      syncSessionToStorage(outcome);
    }

    function scrollToResultsTop() {
      if (resultsSection && typeof resultsSection.scrollIntoView === 'function') {
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    function resetToIdle() {
      if (activeController) {
        activeController.abort();
        activeController = null;
      }
      clearLocalSearchState();
      isBusyMore = false;
      currentPage = 1;
      lastSubmittedQuery = '';
      searchInput.value = '';
      toggleClearBtn();
      validationError.classList.add('hidden');
      contextPanel.classList.add('hidden');
      resultsList.replaceChildren();
      hideAllStates();
      idleState.classList.remove('hidden');
      setControlsDisabled(false);
    }

    async function performInitialBatch(queryText) {
      const cleaned = sanitizeText(queryText);
      if (!cleaned) {
        validationError.textContent = 'Masukkan kata kunci terlebih dahulu sebelum menekan SEARCH.';
        validationError.classList.remove('hidden');
        searchInput.focus();
        return;
      }
      if (cleaned.length < 2) {
        validationError.textContent = 'Kata kunci minimal 2 karakter.';
        validationError.classList.remove('hidden');
        searchInput.focus();
        return;
      }

      validationError.classList.add('hidden');
      lastSubmittedQuery = cleaned;
      currentPage = 1;

      if (activeController) {
        activeController.abort();
      }
      activeController = new AbortController();
      const currentSignal = activeController.signal;

      hideAllStates();
      resultsList.replaceChildren();
      if (loadingTitle) {
        loadingTitle.textContent = `Menjalankan pencarian real-time (Halaman 1 \u00B7 Target ${currentBatchSize} DATA)...`;
      }
      loadingState.classList.remove('hidden');
      setControlsDisabled(true);
      isBusyMore = false;

      const previewCtx = expandQueryContext(cleaned);
      if (previewCtx.allExpandedTerms.length > 0) {
        contextTerms.textContent = previewCtx.allExpandedTerms.slice(0, 14).join(', ');
      } else {
        contextTerms.textContent = `${cleaned} (menggunakan kueri asli & variasi kontekstual)`;
      }
      contextPanel.classList.remove('hidden');

      try {
        const outcome = await startBatchSearch(cleaned, currentFilter, currentBatchSize, currentSignal);
        if (currentSignal.aborted) return;

        setControlsDisabled(false);
        activeController = null;
        currentPage = 1;
        renderOutcomeToDom(outcome, currentFilter);
      } catch (err) {
        if (err && err.name === 'AbortError') {
          loadingState.classList.add('hidden');
          setControlsDisabled(false);
          if (!resultsList.hasChildNodes()) {
            idleState.classList.remove('hidden');
          }
          return;
        }
        loadingState.classList.add('hidden');
        setControlsDisabled(false);
        errorDesc.textContent = err?.message || 'Terjadi kesalahan jaringan saat mengambil data.';
        errorState.classList.remove('hidden');
      }
    }

    function handlePreviousPage() {
      if (!lastSubmittedQuery || isBusyMore || currentPage <= 1) return;
      const existing = getBatchSessionOutcome(lastSubmittedQuery, currentFilter);
      if (!existing) return;
      currentPage = Math.max(1, currentPage - 1);
      renderOutcomeToDom(existing, currentFilter);
      scrollToResultsTop();
    }

    async function handleNextPage() {
      if (!lastSubmittedQuery || isBusyMore) return;
      const currentOutcome = getBatchSessionOutcome(lastSubmittedQuery, currentFilter);
      if (!currentOutcome) return;

      const totalLoadedPages = Math.max(1, Math.ceil(currentOutcome.items.length / currentBatchSize));
      if (currentPage < totalLoadedPages) {
        currentPage += 1;
        renderOutcomeToDom(currentOutcome, currentFilter);
        scrollToResultsTop();
        return;
      }

      if (!currentOutcome.hasMore) return;

      if (activeController) {
        activeController.abort();
      }
      activeController = new AbortController();
      const currentSignal = activeController.signal;

      isBusyMore = true;
      setControlsDisabled(true);

      if (batchPaginationStatus && paginationNav && loadMoreCancelBtn) {
        const spinner = document.createElement('span');
        spinner.className = 'spinner spinner-inline';
        spinner.setAttribute('aria-hidden', 'true');
        const msg = document.createElement('span');
        msg.textContent = `Mengambil data berikutnya (Target ${currentBatchSize} DATA)...`;
        batchPaginationStatus.replaceChildren(spinner, msg);
        paginationNav.classList.add('hidden');
        loadMoreCancelBtn.classList.remove('hidden');
      }

      try {
        const outcome = await fetchNextBatch(lastSubmittedQuery, currentFilter, currentBatchSize, currentSignal);
        if (currentSignal.aborted) return;

        isBusyMore = false;
        setControlsDisabled(false);
        activeController = null;

        const nextLoadedPages = Math.max(1, Math.ceil(outcome.items.length / currentBatchSize));
        if (nextLoadedPages > currentPage) {
          currentPage += 1;
        }
        renderOutcomeToDom(outcome, currentFilter);
        scrollToResultsTop();
      } catch (err) {
        isBusyMore = false;
        setControlsDisabled(false);
        if (err && err.name === 'AbortError') {
          const prev = getBatchSessionOutcome(lastSubmittedQuery, currentFilter);
          if (prev) renderOutcomeToDom(prev, currentFilter);
          return;
        }
        sourceAlert.textContent = err?.message || 'Gagal mengambil data berikutnya.';
        sourceAlert.classList.remove('hidden');
        const prev = getBatchSessionOutcome(lastSubmittedQuery, currentFilter);
        if (prev) renderOutcomeToDom(prev, currentFilter);
      }
    }

    function handleExport(format) {
      if (!lastSubmittedQuery) return;
      const outcome = getBatchSessionOutcome(lastSubmittedQuery, currentFilter);
      if (!outcome || outcome.items.length === 0) return;

      const totalLoadedPages = Math.max(1, Math.ceil(outcome.items.length / currentBatchSize));
      const safePg = Math.min(Math.max(1, currentPage), totalLoadedPages);
      const startIdx = (safePg - 1) * currentBatchSize;
      const pageSlice = outcome.items.slice(startIdx, startIdx + currentBatchSize);

      const itemsToExport = exportScope === 'CURRENT_PAGE' ? pageSlice : outcome.items;
      const startNum = exportScope === 'CURRENT_PAGE' ? startIdx + 1 : 1;

      const filename = downloadSearchExport({
        items: itemsToExport,
        query: lastSubmittedQuery || searchInput.value || 'pencarian',
        scope: exportScope,
        pageNumber: safePg,
        format,
        startNumber: startNum
      });
      if (exportNotice) {
        exportNotice.textContent = `Berhasil mengekspor ${itemsToExport.length} baris ke ${filename} (${
          exportScope === 'CURRENT_PAGE' ? `Halaman ${safePg}` : 'Seluruh hasil terkumpul'
        }).`;
        exportNotice.classList.remove('hidden');
      }
    }

    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      performInitialBatch(searchInput.value);
    });

    if (batchSelect) {
      batchSelect.addEventListener('change', () => {
        currentBatchSize = normalizeBatchSize(batchSelect.value);
        currentPage = 1;
        if (lastSubmittedQuery) {
          const existing = getBatchSessionOutcome(lastSubmittedQuery, currentFilter);
          if (existing) renderOutcomeToDom(existing, currentFilter);
        }
      });
    }

    if (prevPageBtn) {
      prevPageBtn.addEventListener('click', handlePreviousPage);
    }

    if (nextPageBtn) {
      nextPageBtn.addEventListener('click', handleNextPage);
    }

    if (exportScopeSelect) {
      exportScopeSelect.addEventListener('change', () => {
        exportScope = exportScopeSelect.value === 'ALL_COLLECTED' ? 'ALL_COLLECTED' : 'CURRENT_PAGE';
        if (exportNotice) exportNotice.classList.add('hidden');
      });
    }

    if (exportCsvBtn) {
      exportCsvBtn.addEventListener('click', () => handleExport('csv'));
    }

    if (exportXlsxBtn) {
      exportXlsxBtn.addEventListener('click', () => handleExport('xlsx'));
    }

    if (loadMoreCancelBtn) {
      loadMoreCancelBtn.addEventListener('click', () => {
        if (activeController) {
          activeController.abort();
          activeController = null;
        }
      });
    }

    searchInput.addEventListener('input', () => {
      toggleClearBtn();
      if (!validationError.classList.contains('hidden')) {
        validationError.classList.add('hidden');
      }
    });

    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      toggleClearBtn();
      searchInput.focus();
    });

    cancelBtn.addEventListener('click', () => {
      if (activeController) {
        activeController.abort();
        activeController = null;
      }
    });

    retryBtn.addEventListener('click', () => {
      if (lastSubmittedQuery) {
        performInitialBatch(lastSubmittedQuery);
      }
    });

    brandReset.addEventListener('click', (e) => {
      e.preventDefault();
      resetToIdle();
    });

    for (const btn of filterButtons) {
      btn.addEventListener('click', () => {
        const nextFilter = btn.dataset.filter;
        if (!nextFilter || nextFilter === currentFilter) return;

        if (activeController) {
          activeController.abort();
          activeController = null;
        }
        isBusyMore = false;
        setControlsDisabled(false);

        currentFilter = nextFilter;
        currentPage = 1;
        for (const b of filterButtons) {
          const isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        }

        if (lastSubmittedQuery) {
          const existingOutcome = getBatchSessionOutcome(lastSubmittedQuery, currentFilter);
          if (existingOutcome) {
            renderOutcomeToDom(existingOutcome, currentFilter);
          } else {
            performInitialBatch(lastSubmittedQuery);
          }
        }
      });
    }

    for (const exBtn of exampleButtons) {
      exBtn.addEventListener('click', () => {
        const q = exBtn.dataset.query || '';
        if (!q) return;
        searchInput.value = q;
        toggleClearBtn();
        performInitialBatch(q);
      });
    }

    // Pulihkan state lokal sementara jika sebelumnya sudah mencari
    const restored = loadLocalSearchState();
    if (restored && restored.query) {
      const rFilter = restored.filter === 'NEWS' || restored.filter === 'JOURNAL' ? restored.filter : 'ALL';
      const rSize = normalizeBatchSize(restored.batchSize);
      lastSubmittedQuery = restored.query;
      currentFilter = rFilter;
      currentBatchSize = rSize;
      searchInput.value = restored.query;
      if (batchSelect) batchSelect.value = String(rSize);

      for (const b of filterButtons) {
        const isActive = b.dataset.filter === rFilter;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      }

      const previewCtx = expandQueryContext(restored.query);
      if (previewCtx.allExpandedTerms.length > 0) {
        contextTerms.textContent = previewCtx.allExpandedTerms.slice(0, 14).join(', ');
      } else {
        contextTerms.textContent = `${restored.query} (menggunakan kueri asli & variasi kontekstual)`;
      }
      contextPanel.classList.remove('hidden');

      const existingOutcome = getBatchSessionOutcome(restored.query, rFilter);
      if (existingOutcome) {
        const maxPg = Math.max(1, Math.ceil(existingOutcome.items.length / rSize));
        currentPage = Math.min(Math.max(1, restored.currentPage || 1), maxPg);
        renderOutcomeToDom(existingOutcome, rFilter);
      }
    }

    toggleClearBtn();
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initApp);
    } else {
      initApp();
    }
  }

  // Export murni untuk pengujian otomatis (diabaikan di browser)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      CONTEXT_CLUSTERS,
      VALID_BATCH_SIZES,
      EXPORT_HEADERS,
      normalizeBatchSize,
      expandQueryContext,
      deduplicateResults,
      computeRelevanceScore,
      canonicalizeUrl,
      normalizeRawUrlKey,
      extractDateKey,
      normalizeGuidForDedup,
      normalizeTitleForDedup,
      normalizeDoi,
      reconstructAbstract,
      validateRssTextPayload,
      parseGoogleNewsXml,
      parseRss2JsonPayload,
      parseFeed2JsonPayload,
      parseRetryAfterMs,
      normalizeOpenAlexWork,
      openAlexQueue,
      clearAllCaches,
      getBatchSessionOutcome,
      saveLocalSearchState,
      loadLocalSearchState,
      clearLocalSearchState,
      startBatchSearch,
      fetchNextBatch,
      executeSearch,
      buildExportRows,
      generateCsvContent,
      buildFallbackXlsxBytes,
      generateXlsxBytes,
      buildExportFilename,
      sanitizeUrl,
      stripHtmlToText
    };
  }
})(typeof window !== 'undefined' ? window : globalThis);
