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
        'invasi', 'invasion', 'geopolitik', 'geopolitical', 'geopolitical conflict',
        'sengketa', 'dispute', 'ketegangan', 'tension', 'perselisihan', 'militer',
        'pertikaian', 'sengketa wilayah', 'gencatan senjata', 'ceasefire', 'pertempuran'
      ],
      idTerms: [
        'konflik', 'perang', 'ketegangan', 'sengketa', 'perselisihan',
        'konflik bersenjata', 'invasi', 'geopolitik', 'keamanan',
        'sengketa wilayah', 'militer', 'pertikaian'
      ],
      enTerms: [
        'conflict', 'war', 'armed conflict', 'dispute', 'tension',
        'invasion', 'geopolitical conflict', 'security', 'military'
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
      id: 'semiconductor_tech',
      triggers: [
        'semikonduktor', 'semiconductor', 'chip', 'microchip', 'prosesor',
        'komputasi kuantum', 'quantum computing', 'teknologi', 'technology'
      ],
      idTerms: ['semikonduktor', 'teknologi chip', 'teknologi digital', 'inovasi teknologi'],
      enTerms: ['semiconductor', 'microelectronics', 'technology innovation', 'computing']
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
  const MAX_CONCURRENT_REQUESTS = 3;
  const REQUEST_TIMEOUT_MS = 8500;
  const DIRECT_RSS_TIMEOUT_MS = 2200;
  const RSS_ADAPTER_TIMEOUT_MS = 4500;
  const RSS_MAX_RETRIES_ON_503 = 1;

  // OpenAlex Rate Limiter & Serialized Queue Config
  const OPENALEX_MAX_ACTIVE = 1;
  const OPENALEX_MIN_INTERVAL_MS = 350;
  const OPENALEX_MAX_RETRIES = 2;
  const OPENALEX_BASE_BACKOFF_MS = 700;
  const OPENALEX_MAX_RETRY_AFTER_WAIT_MS = 5000;
  const OPENALEX_QUERY_CACHE_TTL_MS = 5 * 60 * 1000;

  const CACHE_TTL_MS = 5 * 60 * 1000;
  const MAX_CACHE_ENTRIES = 30;

  const searchCache = new Map();
  const openAlexQueryCache = new Map();
  const inFlightOpenAlexRequests = new Map();
  const inFlightSearches = new Map();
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

    // Build bounded query variations for Google News RSS (max 4 queries)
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

    // 1. Original query prioritized in Indonesian edition
    pushNewsQuery(original, 'id', 'Kueri utama (ID)');

    // 2. Indonesian context expansion
    if (idTerms.length > 0) {
      const idGroup1 = idTerms
        .filter((t) => t.toLowerCase() !== lowerOriginal)
        .slice(0, 4)
        .map((t) => (t.includes(' ') ? `"${t}"` : t));
      if (idGroup1.length > 0) {
        pushNewsQuery(idGroup1.join(' OR '), 'id', 'Ekspansi sinonim ID');
      }
      if (idTerms.length > 4) {
        const idGroup2 = idTerms
          .slice(4, 8)
          .map((t) => (t.includes(' ') ? `"${t}"` : t));
        if (idGroup2.length > 0) {
          pushNewsQuery(idGroup2.join(' OR '), 'id', 'Konteks terkait ID');
        }
      }
    } else if (dynamicVariants.length > 0) {
      const dynOr = dynamicVariants
        .slice(0, 3)
        .map((t) => (t.includes(' ') ? `"${t}"` : t))
        .join(' OR ');
      pushNewsQuery(`${original} OR ${dynOr}`, 'id', 'Variasi token bilingual');
    } else {
      // Fallback contextual variation for completely unseen topics
      pushNewsQuery(`${original} Indonesia`, 'id', 'Konteks berita Indonesia');
    }

    // 3. International relevant news (English edition)
    if (enTerms.length > 0) {
      const enGroup = enTerms
        .slice(0, 4)
        .map((t) => (t.includes(' ') ? `"${t}"` : t))
        .join(' OR ');
      pushNewsQuery(enGroup, 'en', 'Konteks internasional (EN)');
    } else if (dynamicVariants.length > 0) {
      pushNewsQuery(dynamicVariants[0], 'en', 'Padanan internasional (EN)');
    } else {
      pushNewsQuery(original, 'en', 'Berita internasional relevan');
    }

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

    // Bangun kueri gabungan bilingual (OR) untuk OpenAlex agar hemat kuota IP & bebas burst 429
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
      newsQueries: newsQueries.slice(0, 4),
      academicQueries: academicQueries.slice(0, 3)
    };
  }

  /* ============================================================================
     4. CONCURRENCY, FETCH TIMEOUT & RSS ADAPTERS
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

  async function runWithConcurrency(tasks, limit) {
    const results = new Array(tasks.length);
    let nextIndex = 0;

    async function worker() {
      while (nextIndex < tasks.length) {
        const currentIndex = nextIndex++;
        results[currentIndex] = await tasks[currentIndex]();
      }
    }

    const workers = [];
    const count = Math.min(limit, tasks.length);
    for (let i = 0; i < count; i++) {
      workers.push(worker());
    }
    await Promise.all(workers);
    return results;
  }

  function buildGoogleNewsRssUrl(query, edition) {
    const encoded = encodeURIComponent(query);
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
        edition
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
          edition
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
          edition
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
      if ((res.status === 503 || res.status === 502 || res.status === 504) && attempt < retryCount) {
        const retryWaitMs = Math.min(1500, parseRetryAfterMs(res.headers?.get?.('Retry-After')) || 450 * (attempt + 1));
        await delayWithAbort(retryWaitMs, signal);
        continue;
      }
      return res;
    }
    return lastRes;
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
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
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
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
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
          const err = new Error('HTTP 429 (kuota harian rss2json tercapai)');
          err.isDailyLimit = true;
          throw err;
        }
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        return parseRss2JsonPayload(data, edition);
      }
    },
    {
      name: 'AllOrigins Raw',
      async fetch(rssUrl, edition, signal) {
        const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(rssUrl)}`;
        const res = await fetchRssWithBoundedRetry(proxyUrl, RSS_ADAPTER_TIMEOUT_MS, signal, 0);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const text = await res.text();
        return parseGoogleNewsXml(text, edition);
      }
    },
    {
      name: 'AllOrigins JSON',
      async fetch(rssUrl, edition, signal) {
        const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(rssUrl)}`;
        const res = await fetchRssWithBoundedRetry(proxyUrl, RSS_ADAPTER_TIMEOUT_MS, signal, 0);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const upstreamStatus = data?.status?.http_code;
        if (typeof upstreamStatus === 'number' && upstreamStatus >= 400) {
          throw new Error(`HTTP ${upstreamStatus} (upstream Google News via AllOrigins)`);
        }
        if (!data || typeof data.contents !== 'string' || !data.contents.trim()) {
          throw new Error('Konten XML kosong dari AllOrigins');
        }
        return parseGoogleNewsXml(data.contents, edition);
      }
    },
    {
      name: 'CodeTabs Proxy',
      async fetch(rssUrl, edition, signal) {
        const proxyUrl = `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(rssUrl)}`;
        const res = await fetchRssWithBoundedRetry(proxyUrl, RSS_ADAPTER_TIMEOUT_MS, signal, 0);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const text = await res.text();
        return parseGoogleNewsXml(text, edition);
      }
    }
  ];

  async function fetchRssUrlViaAdapters(rssUrl, edition, signal, sessionState) {
    const customAdapter = buildCustomProxyAdapter();
    const baseList = customAdapter
      ? [RSS_ADAPTERS[0], customAdapter, ...RSS_ADAPTERS.slice(1)]
      : RSS_ADAPTERS;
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
      try {
        const items = await adapter.fetch(rssUrl, edition, signal);
        if (adapter.name !== 'Custom CORS Proxy') {
          preferredRssAdapter = adapter;
        }
        return { items, adapterName: adapter.name };
      } catch (err) {
        if (err && err.name === 'AbortError' && signal && signal.aborted) {
          throw err;
        }
        const msg = err?.message || 'gagal';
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
  }

  async function fetchGoogleNewsWithAdapters(queryObj, signal, sessionState) {
    const rssUrl = buildGoogleNewsRssUrl(queryObj.query, queryObj.edition);
    const { items } = await fetchRssUrlViaAdapters(rssUrl, queryObj.edition, signal, sessionState);
    return items;
  }

  // Alternatif endpoint resmi Google News (Top Headlines & Topic RSS) yang lebih jarang terkena 503 search-limit
  // HANYA mengembalikan artikel yang benar-benar cocok dengan kata kunci pencarian (never returns random news).
  async function fetchGoogleNewsTopicFallback(context, signal, sessionState) {
    const topicUrls = [
      { url: 'https://news.google.com/rss?hl=id&gl=ID&ceid=ID:id', edition: 'id' },
      { url: 'https://news.google.com/rss/headlines/section/topic/WORLD?hl=id&gl=ID&ceid=ID:id', edition: 'id' },
      { url: 'https://news.google.com/rss?hl=en-US&gl=US&ceid=US:en', edition: 'en' }
    ];

    const matchPool = uniqueCaseInsensitive([
      context.original,
      ...context.tokens.filter((t) => t.length >= 3),
      ...context.idTerms,
      ...context.enTerms,
      ...context.dynamicVariants
    ]);

    const matched = [];
    for (const feed of topicUrls) {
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
    return matched;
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

  async function fetchOpenAlexZeroCreditFallback(context, signal) {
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

    const candidates = Array.from(uniqueByTitle.values()).slice(0, 8);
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

  async function fetchOpenAlexForQuery(queryObj, context, signal) {
    const fields =
      'id,doi,title,display_name,publication_year,publication_date,primary_location,authorships,abstract_inverted_index,cited_by_count,type,language';
    const apiUrl = `https://api.openalex.org/works?search=${encodeURIComponent(queryObj.query)}&per-page=25&sort=relevance_score:desc&select=${fields}`;

    try {
      const data = await requestOpenAlexJson(apiUrl, signal);
      if (!data || !Array.isArray(data.results)) {
        return { items: [], sourceNote: '' };
      }
      const items = data.results.map(normalizeOpenAlexWork).filter((item) => item.title && item.url);
      return { items, sourceNote: '' };
    } catch (err) {
      if (err && err.name === 'AbortError') throw err;
      if (err && err.status === 429 && context) {
        const fallbackItems = await fetchOpenAlexZeroCreditFallback(context, signal);
        if (fallbackItems.length > 0) {
          return {
            items: fallbackItems,
            sourceNote: 'Menggunakan indeks 0-kredit OpenAlex (kuota pencarian harian IP terkena HTTP 429)'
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
    const seenDois = new Map();
    const seenGuids = new Map();
    const seenTitles = new Map();
    let removedCount = 0;

    for (const item of items) {
      const canonUrl = canonicalizeUrl(item.url);
      const normDoi = normalizeDoi(item.doi);
      const normGuid = normalizeGuidForDedup(item.guid || item.id);
      const normTitle = normalizeTitleForDedup(item.title);
      const identityKey = normTitle ? `${item.category || ''}::${normTitle}` : '';

      let duplicateIndex = -1;

      if (normDoi && seenDois.has(normDoi)) {
        duplicateIndex = seenDois.get(normDoi);
      } else if (normGuid && seenGuids.has(normGuid)) {
        duplicateIndex = seenGuids.get(normGuid);
      } else if (canonUrl && seenUrls.has(canonUrl)) {
        duplicateIndex = seenUrls.get(canonUrl);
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
        // Replace with richer metadata if incoming item is more complete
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
    openAlexQueryCache.clear();
    inFlightOpenAlexRequests.clear();
    inFlightSearches.clear();
    preferredRssAdapter = null;
    openAlexQueue.resetStats();
  }

  async function executeSearch(rawQuery, filterMode, signal) {
    const context = expandQueryContext(rawQuery);
    const cacheKey = context.original.toLowerCase();
    const requestDedupKey = `${filterMode}::${cacheKey}`;

    if (!signal && inFlightSearches.has(requestDedupKey)) {
      return inFlightSearches.get(requestDedupKey);
    }

    const runPromise = (async () => {
      const startTime = Date.now();
      const cached = getCacheEntry(cacheKey) || {};

      const needNews = filterMode === 'ALL' || filterMode === 'NEWS';
      const needJournals = filterMode === 'ALL' || filterMode === 'JOURNAL';

      let newsItems = cached.newsItems || null;
      let newsError = null;
      let newsSourceNote = cached.newsSourceNote || '';
      let journalItems = cached.journalItems || null;
      let journalError = null;
      let journalSourceNote = cached.journalSourceNote || '';

      const newsTask = needNews && newsItems === null
        ? (async () => {
            const collected = [];
            const errors = [];
            const sessionState = { deadAdapters: new Set() };
            const [firstQuery, ...restQueries] = context.newsQueries;
            if (firstQuery) {
              try {
                const firstItems = await fetchGoogleNewsWithAdapters(firstQuery, signal, sessionState);
                collected.push(...firstItems);
              } catch (err) {
                if (err && err.name === 'AbortError') throw err;
                errors.push(err?.message || 'Gagal mengakses Google News RSS');
              }
            }

            const hasLiveAdapterCandidate = sessionState.deadAdapters.size < RSS_ADAPTERS.length - 1;
            if (restQueries.length > 0 && (errors.length === 0 || hasLiveAdapterCandidate)) {
              const restTasks = restQueries.map((nq) => async () => {
                try {
                  const items = await fetchGoogleNewsWithAdapters(nq, signal, sessionState);
                  return { ok: true, items };
                } catch (err) {
                  if (err && err.name === 'AbortError') throw err;
                  return { ok: false, error: err?.message || 'Gagal mengakses Google News RSS' };
                }
              });
              const outcomes = await runWithConcurrency(restTasks, 2);
              for (const o of outcomes) {
                if (o.ok) collected.push(...o.items);
                else errors.push(o.error);
              }
            }

            if (collected.length === 0 && errors.length > 0) {
              // Fallback ke endpoint resmi Google News Top/Topic RSS dengan filter ketat kata kunci
              const topicMatched = await fetchGoogleNewsTopicFallback(context, signal, sessionState);
              if (topicMatched.length > 0) {
                newsItems = topicMatched;
                newsError = null;
                newsSourceNote = 'Feed topik resmi Google News (terfilter kata kunci)';
                return;
              }
              newsItems = [];
              newsError = errors[0];
            } else {
              newsItems = collected;
              newsError = null;
            }
          })()
        : Promise.resolve();

      const journalTask = needJournals && journalItems === null
        ? (async () => {
            const collected = [];
            const errors = [];
            const notes = [];
            for (const aq of context.academicQueries) {
              try {
                const res = await fetchOpenAlexForQuery(aq, context, signal);
                collected.push(...res.items);
                if (res.sourceNote) notes.push(res.sourceNote);
              } catch (err) {
                if (err && err.name === 'AbortError') throw err;
                errors.push(err?.message || 'Gagal mengakses OpenAlex API');
              }
            }
            if (collected.length === 0 && errors.length > 0) {
              journalItems = [];
              journalError = errors[0];
            } else {
              journalItems = collected;
              journalError = null;
              journalSourceNote = notes[0] || '';
            }
          })()
        : Promise.resolve();

      const settled = await Promise.allSettled([newsTask, journalTask]);
      for (const s of settled) {
        if (s.status === 'rejected' && s.reason && s.reason.name === 'AbortError') {
          throw s.reason;
        }
      }
      if (settled[0].status === 'rejected' && needNews) {
        newsItems = [];
        newsError = settled[0].reason?.message || 'Gagal mengakses Google News RSS';
      }
      if (settled[1].status === 'rejected' && needJournals) {
        journalItems = [];
        journalError = settled[1].reason?.message || 'Gagal mengakses OpenAlex API';
      }

      // Jangan pernah menyimpan status error ke cache agar Coba Lagi / ganti filter selalu bisa mengulang permintaan
      setCacheEntry(cacheKey, {
        newsItems: newsError ? null : (needNews ? newsItems : (cached.newsItems || null)),
        newsError: null,
        newsSourceNote: newsError ? '' : newsSourceNote,
        journalItems: journalError ? null : (needJournals ? journalItems : (cached.journalItems || null)),
        journalError: null,
        journalSourceNote: journalError ? '' : journalSourceNote
      });

      let combinedRaw = [];
      if (needNews && Array.isArray(newsItems)) {
        combinedRaw = combinedRaw.concat(newsItems);
      }
      if (needJournals && Array.isArray(journalItems)) {
        combinedRaw = combinedRaw.concat(journalItems);
      }

      const { items: deduped, removedCount } = deduplicateResults(combinedRaw);
      const scored = deduped
        .map((item) => ({
          ...item,
          relevanceScore: computeRelevanceScore(item, context)
        }))
        .sort((a, b) => {
          if (b.relevanceScore !== a.relevanceScore) {
            return b.relevanceScore - a.relevanceScore;
          }
          return (b.timestamp || 0) - (a.timestamp || 0);
        });

      const newsCount = scored.filter((i) => i.category === 'NEWS').length;
      const journalCount = scored.filter((i) => i.category === 'JOURNAL').length;

      return {
        context,
        items: scored,
        removedDuplicates: removedCount,
        durationMs: Date.now() - startTime,
        newsCount,
        journalCount,
        newsStatus: !needNews ? 'skipped' : newsError ? 'error' : newsCount > 0 ? 'ok' : 'empty',
        journalStatus: !needJournals ? 'skipped' : journalError ? 'error' : journalCount > 0 ? 'ok' : 'empty',
        newsSourceNote,
        journalSourceNote,
        newsError: needNews ? newsError : null,
        journalError: needJournals ? journalError : null
      };
    })();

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

  function createResultCard(item) {
    const article = document.createElement('article');
    article.className = 'result-card';

    // Header metadata line
    const cardHeader = document.createElement('div');
    cardHeader.className = 'card-header';

    const metaLine = document.createElement('div');
    metaLine.className = 'card-meta-line';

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

    // Title
    const titleEl = document.createElement('h2');
    titleEl.className = 'card-title';
    const titleLink = document.createElement('a');
    titleLink.href = item.url;
    titleLink.target = '_blank';
    titleLink.rel = 'noopener noreferrer';
    titleLink.textContent = item.title;
    titleEl.appendChild(titleLink);
    article.appendChild(titleEl);

    // Description
    const descEl = document.createElement('p');
    descEl.className = 'card-desc';
    descEl.textContent = item.description;
    article.appendChild(descEl);

    // Journal academic metadata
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
        const authorDisplay =
          item.authors.length > 3
            ? `${item.authors.slice(0, 3).join(', ')}, dkk.`
            : item.authors.join(', ');
        val.textContent = authorDisplay;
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

    // Actions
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
    const searchBtn = document.getElementById('search-btn');
    const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
    const exampleButtons = Array.from(document.querySelectorAll('.example-link'));
    const brandReset = document.getElementById('brand-reset');

    const validationError = document.getElementById('validation-error');
    const contextPanel = document.getElementById('context-panel');
    const contextTerms = document.getElementById('context-terms');
    const sourceAlert = document.getElementById('source-alert');
    const resultsMeta = document.getElementById('results-meta');
    const resultsCount = document.getElementById('results-count');

    const loadingState = document.getElementById('loading-state');
    const cancelBtn = document.getElementById('cancel-btn');
    const idleState = document.getElementById('idle-state');
    const emptyState = document.getElementById('empty-state');
    const errorState = document.getElementById('error-state');
    const errorDesc = document.getElementById('error-desc');
    const retryBtn = document.getElementById('retry-btn');
    const resultsList = document.getElementById('results-list');

    if (!searchForm || !searchInput) return;

    let currentFilter = 'ALL';
    let lastSubmittedQuery = '';
    let activeController = null;

    function toggleClearBtn() {
      if (searchInput.value.trim().length > 0) {
        clearBtn.classList.remove('hidden');
      } else {
        clearBtn.classList.add('hidden');
      }
    }

    function hideAllStates() {
      loadingState.classList.add('hidden');
      idleState.classList.add('hidden');
      emptyState.classList.add('hidden');
      errorState.classList.add('hidden');
      sourceAlert.classList.add('hidden');
      resultsMeta.classList.add('hidden');
    }

    function resetToIdle() {
      if (activeController) {
        activeController.abort();
        activeController = null;
      }
      lastSubmittedQuery = '';
      searchInput.value = '';
      toggleClearBtn();
      validationError.classList.add('hidden');
      contextPanel.classList.add('hidden');
      resultsList.replaceChildren();
      hideAllStates();
      idleState.classList.remove('hidden');
      searchBtn.disabled = false;
    }

    async function performSearch(queryText) {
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

      if (activeController) {
        activeController.abort();
      }
      activeController = new AbortController();
      const currentSignal = activeController.signal;

      hideAllStates();
      resultsList.replaceChildren();
      loadingState.classList.remove('hidden');
      searchBtn.disabled = true;

      // Render context expansion preview immediately
      const previewCtx = expandQueryContext(cleaned);
      if (previewCtx.allExpandedTerms.length > 0) {
        contextTerms.textContent = previewCtx.allExpandedTerms.slice(0, 14).join(', ');
      } else {
        contextTerms.textContent = `${cleaned} (menggunakan kueri asli & variasi kontekstual)`;
      }
      contextPanel.classList.remove('hidden');

      try {
        const outcome = await executeSearch(cleaned, currentFilter, currentSignal);
        if (currentSignal.aborted) return;

        loadingState.classList.add('hidden');
        searchBtn.disabled = false;
        activeController = null;

        const bothFailed =
          (currentFilter === 'ALL' && outcome.newsError && outcome.journalError) ||
          (currentFilter === 'NEWS' && outcome.newsError) ||
          (currentFilter === 'JOURNAL' && outcome.journalError);

        if (bothFailed && outcome.items.length === 0) {
          errorDesc.textContent =
            outcome.newsError && outcome.journalError
              ? `${outcome.newsError}. ${outcome.journalError}`
              : outcome.newsError || outcome.journalError;
          errorState.classList.remove('hidden');
          return;
        }

        // Partial source warning when one source failed while the other succeeded
        if (currentFilter === 'ALL' && (outcome.newsError || outcome.journalError)) {
          const partialMsg = outcome.newsError
            ? `Status Sumber — Berita (Google News RSS): Gagal (${outcome.newsError}) · Jurnal (OpenAlex): Berhasil (${outcome.journalCount} hasil).`
            : `Status Sumber — Jurnal (OpenAlex API): Gagal (${outcome.journalError}) · Berita (Google News RSS): Berhasil (${outcome.newsCount} hasil).`;
          sourceAlert.textContent = partialMsg;
          sourceAlert.classList.remove('hidden');
        }

        if (outcome.items.length === 0) {
          emptyState.classList.remove('hidden');
          return;
        }

        const seconds = (outcome.durationMs / 1000).toFixed(2).replace('.', ',');
        const statusSummary = [];
        if (outcome.newsStatus !== 'skipped') {
          statusSummary.push(
            outcome.newsError
              ? 'Berita: Gagal'
              : `Berita: ${outcome.newsCount} hasil`
          );
        }
        if (outcome.journalStatus !== 'skipped') {
          statusSummary.push(
            outcome.journalError
              ? 'Jurnal OpenAlex: Gagal'
              : `Jurnal OpenAlex: ${outcome.journalCount} hasil`
          );
        }
        const breakdown = statusSummary.length > 0 ? ` (${statusSummary.join(' · ')})` : '';
        const dedupNote =
          outcome.removedDuplicates > 0
            ? ` · ${outcome.removedDuplicates} duplikat dihapus`
            : '';
        resultsCount.textContent = `Menampilkan ${outcome.items.length} hasil${breakdown} dalam ${seconds} detik${dedupNote}`;
        resultsMeta.classList.remove('hidden');

        const fragment = document.createDocumentFragment();
        for (const item of outcome.items) {
          fragment.appendChild(createResultCard(item));
        }
        resultsList.replaceChildren(fragment);
      } catch (err) {
        if (err && err.name === 'AbortError') {
          loadingState.classList.add('hidden');
          searchBtn.disabled = false;
          if (!resultsList.hasChildNodes()) {
            idleState.classList.remove('hidden');
          }
          return;
        }
        loadingState.classList.add('hidden');
        searchBtn.disabled = false;
        errorDesc.textContent = err?.message || 'Terjadi kesalahan jaringan saat mengambil data.';
        errorState.classList.remove('hidden');
      }
    }

    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      performSearch(searchInput.value);
    });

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
        performSearch(lastSubmittedQuery);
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

        currentFilter = nextFilter;
        for (const b of filterButtons) {
          const isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        }

        if (lastSubmittedQuery) {
          performSearch(lastSubmittedQuery);
        }
      });
    }

    for (const exBtn of exampleButtons) {
      exBtn.addEventListener('click', () => {
        const q = exBtn.dataset.query || '';
        if (!q) return;
        searchInput.value = q;
        toggleClearBtn();
        performSearch(q);
      });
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
      expandQueryContext,
      deduplicateResults,
      computeRelevanceScore,
      canonicalizeUrl,
      normalizeGuidForDedup,
      normalizeTitleForDedup,
      normalizeDoi,
      reconstructAbstract,
      validateRssTextPayload,
      parseGoogleNewsXml,
      parseRss2JsonPayload,
      parseRetryAfterMs,
      normalizeOpenAlexWork,
      openAlexQueue,
      clearAllCaches,
      executeSearch,
      sanitizeUrl,
      stripHtmlToText
    };
  }
})(typeof window !== 'undefined' ? window : globalThis);
