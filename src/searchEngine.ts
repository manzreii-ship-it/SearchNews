export type FilterMode = 'ALL' | 'NEWS' | 'JOURNAL';
export type BatchSize = 25 | 50 | 75 | 100;
export type NewsEdition = 'id' | 'en' | 'en-SG' | 'en-GB';

export interface SearchResultItem {
  id: string;
  guid?: string;
  category: 'NEWS' | 'JOURNAL';
  categoryLabel: string;
  title: string;
  url: string;
  doi: string;
  doiUrl?: string;
  sourceName: string;
  journalName: string;
  authors: string[];
  publicationYear: number | null;
  publicationDate: string;
  timestamp: number;
  description: string;
  citedByCount: number;
  edition: string;
  relevanceScore: number;
  batchAdded?: number;
}

export interface ExpandedContext {
  original: string;
  tokens: string[];
  normalizedTokens: string[];
  idTerms: string[];
  enTerms: string[];
  dynamicVariants: string[];
  allExpandedTerms: string[];
  matchedTopicCount: number;
  newsQueries: Array<{ query: string; edition: NewsEdition; label: string }>;
  academicQueries: Array<{ query: string; label: string }>;
}

export type SourceStatus = 'ok' | 'empty' | 'error' | 'skipped';

export interface SearchOutcome {
  context: ExpandedContext;
  items: SearchResultItem[];
  removedDuplicates: number;
  durationMs: number;
  newsCount: number;
  journalCount: number;
  newsStatus: SourceStatus;
  journalStatus: SourceStatus;
  newsSourceNote: string;
  journalSourceNote: string;
  newsError: string | null;
  journalError: string | null;
}

export interface BatchSearchOutcome extends SearchOutcome {
  batchNumber: number;
  targetBatchSize: BatchSize;
  totalFound: number;
  newItemsCount: number;
  batchDuplicatesSkipped: number;
  hasMore: boolean;
  exhaustedSources: string[];
  sourcesSucceeded: string[];
  sourcesFailed: string[];
  shortfallNote: string;
}

interface ContextCluster {
  id: string;
  triggers: string[];
  idTerms: string[];
  enTerms: string[];
}

const CONTEXT_CLUSTERS: ContextCluster[] = [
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

const BILINGUAL_ROOTS: Record<string, string> = {
  air: 'water', water: 'air',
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
  iklim: 'climate', climate: 'iklim',
  cuaca: 'weather', weather: 'cuaca',
  banjir: 'flood', flood: 'banjir',
  gempa: 'earthquake', earthquake: 'gempa',
  kereta: 'railway', railway: 'kereta',
  kapal: 'ship', ship: 'kapal',
  pesawat: 'aircraft', aircraft: 'pesawat',
  mobil: 'automotive', automotive: 'otomotif',
  listrik: 'electric', electric: 'listrik',
  ekosistem: 'ecosystem', ecosystem: 'ekosistem',
  populasi: 'population', population: 'populasi',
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

const REQUEST_TIMEOUT_MS = 8500;
const DIRECT_RSS_TIMEOUT_MS = 2200;
const RSS_ADAPTER_TIMEOUT_MS = 4800;
const RSS_MAX_RETRIES_ON_503 = 2;
const RSS_BASE_BACKOFF_MS = 400;
const RSS_MIN_WAVE_GAP_MS = 180;

const OPENALEX_MAX_ACTIVE = 1;
const OPENALEX_MIN_INTERVAL_MS = 350;
const OPENALEX_MAX_RETRIES = 2;
const OPENALEX_BASE_BACKOFF_MS = 700;
const OPENALEX_MAX_RETRY_AFTER_WAIT_MS = 5000;
const OPENALEX_QUERY_CACHE_TTL_MS = 5 * 60 * 1000;

const CACHE_TTL_MS = 5 * 60 * 1000;
const MAX_CACHE_ENTRIES = 30;
const LOCAL_STATE_STORAGE_KEY = 'searchnews_local_session_v2';

interface CacheEntry {
  newsItems: SearchResultItem[] | null;
  newsError: string | null;
  newsSourceNote: string;
  journalItems: SearchResultItem[] | null;
  journalError: string | null;
  journalSourceNote: string;
  createdAt: number;
}

const searchCache = new Map<string, CacheEntry>();
const rssUrlCache = new Map<string, { items: SearchResultItem[]; adapterName: string; createdAt: number }>();
const rssAdapterCooldowns = new Map<string, number>();
const inFlightRssRequests = new Map<string, Promise<{ items: SearchResultItem[]; adapterName: string }>>();
const openAlexQueryCache = new Map<string, { data: unknown; createdAt: number }>();
const inFlightOpenAlexRequests = new Map<string, Promise<unknown>>();
const inFlightSearches = new Map<string, Promise<BatchSearchOutcome>>();

export function sanitizeText(str: string): string {
  if (typeof str !== 'string') return '';
  return str.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
}

export function sanitizeUrl(rawUrl: string): string {
  if (typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.href;
    }
    return '';
  } catch {
    return '';
  }
}

function stripHtmlToText(htmlString: string): string {
  if (typeof htmlString !== 'string' || !htmlString.trim()) return '';
  if (typeof DOMParser !== 'undefined') {
    try {
      const doc = new DOMParser().parseFromString(htmlString, 'text/html');
      return sanitizeText(doc.body ? doc.body.textContent || '' : '');
    } catch {
      // Fallback
    }
  }
  return sanitizeText(htmlString.replace(/<[^>]*>/g, ' '));
}

function normalizeToken(token: string): string {
  let t = token.toLowerCase().replace(/[^a-z0-9-]/g, '');
  if (t.length <= 3) return t;
  t = t.replace(/^(mem|men|meng|meny|me|ber|per|pe|ter)/, '');
  if (t.length > 5) t = t.replace(/(kan|nya|isasi)$/, '');
  if (t.length > 5) t = t.replace(/(ing|ied|ies|ment|ness)$/, '');
  else if (t.length > 4) t = t.replace(/(ed|es|s)$/, '');
  return t;
}

function mapCognateVariant(token: string): string[] {
  const clean = token.toLowerCase();
  const variants: string[] = [];
  if (clean.endsWith('asi') && clean.length > 5) variants.push(clean.slice(0, -3) + 'ation');
  else if (clean.endsWith('ation') && clean.length > 7) variants.push(clean.slice(0, -5) + 'asi');
  if (clean.endsWith('tas') && clean.length > 5) variants.push(clean.slice(0, -3) + 'ty');
  else if (clean.endsWith('logi') && clean.length > 5) variants.push(clean.slice(0, -1) + 'y');
  else if (clean.endsWith('logy') && clean.length > 5) variants.push(clean.slice(0, -1) + 'i');
  else if (clean.endsWith('isme') && clean.length > 5) variants.push(clean.slice(0, -1));
  else if (clean.endsWith('ism') && clean.length > 5) variants.push(clean + 'e');
  else if (clean.endsWith('ik') && clean.length > 4) variants.push(clean.slice(0, -1) + 'c');
  return variants;
}

function tokenizeQuery(query: string): string[] {
  return sanitizeText(query)
    .toLowerCase()
    .split(/[\s,;/|]+/)
    .map((t) => t.replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, ''))
    .filter((t) => t.length > 0 && !STOPWORDS.has(t));
}

function uniqueCaseInsensitive(list: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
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

export function expandQueryContext(rawQuery: string): ExpandedContext {
  const original = sanitizeText(rawQuery);
  const lowerOriginal = original.toLowerCase();
  const tokens = tokenizeQuery(original);
  const normalizedTokens = tokens.map(normalizeToken).filter(Boolean);

  const matchedClusters: Array<{ cluster: ContextCluster; score: number }> = [];
  for (const cluster of CONTEXT_CLUSTERS) {
    let score = 0;
    for (const trig of cluster.triggers) {
      const tLower = trig.toLowerCase();
      if (lowerOriginal === tLower) {
        score += 10;
      } else if (lowerOriginal.includes(tLower) || (tLower.length >= 3 && tokens.includes(tLower))) {
        score += 5;
      } else {
        const trigNorm = normalizeToken(tLower);
        if (trigNorm.length >= 3 && normalizedTokens.includes(trigNorm)) {
          score += 3;
        }
      }
    }
    if (score > 0) matchedClusters.push({ cluster, score });
  }

  matchedClusters.sort((a, b) => b.score - a.score);
  const topClusters = matchedClusters.slice(0, 2).map((m) => m.cluster);

  let idTerms: string[] = [];
  let enTerms: string[] = [];
  for (const c of topClusters) {
    idTerms = idTerms.concat(c.idTerms);
    enTerms = enTerms.concat(c.enTerms);
  }

  const tokenTranslations: string[] = [];
  for (const tok of tokens) {
    if (BILINGUAL_ROOTS[tok]) {
      tokenTranslations.push(BILINGUAL_ROOTS[tok]);
    } else {
      const stem = normalizeToken(tok);
      if (BILINGUAL_ROOTS[stem]) tokenTranslations.push(BILINGUAL_ROOTS[stem]);
    }
    for (const cog of mapCognateVariant(tok)) {
      tokenTranslations.push(cog);
    }
  }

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

  const newsQueries: Array<{ query: string; edition: NewsEdition; label: string }> = [];
  const seenNewsQ = new Set<string>();
  const pushNewsQuery = (q: string, edition: NewsEdition, label: string) => {
    const cleaned = sanitizeText(q);
    if (!cleaned) return;
    const key = `${edition}::${cleaned.toLowerCase()}`;
    if (!seenNewsQ.has(key)) {
      seenNewsQ.add(key);
      newsQueries.push({ query: cleaned, edition, label });
    }
  };

  const quoteIfPhrase = (t: string) => (t.includes(' ') ? `"${t}"` : t);
  const idPrimaryGroup = idTerms
    .filter((t) => t.toLowerCase() !== lowerOriginal)
    .slice(0, 4)
    .map(quoteIfPhrase);
  const idSecondaryGroup = idTerms.slice(4, 9).map(quoteIfPhrase);
  const enPrimaryGroup = enTerms.slice(0, 4).map(quoteIfPhrase);
  const enSecondaryGroup = enTerms.slice(4, 9).map(quoteIfPhrase);

  // Wave 1: Primary local & international relevance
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

  const academicQueries: Array<{ query: string; label: string }> = [];
  const seenAcademicQ = new Set<string>();
  const pushAcademicQuery = (q: string, label: string) => {
    const cleaned = sanitizeText(q);
    if (!cleaned) return;
    const key = cleaned.toLowerCase();
    if (!seenAcademicQ.has(key)) {
      seenAcademicQ.add(key);
      academicQueries.push({ query: cleaned, label });
    }
  };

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

async function fetchWithTimeout(
  url: string,
  options: RequestInit,
  timeoutMs: number,
  parentSignal?: AbortSignal
): Promise<Response> {
  const controller = new AbortController();
  const timerId = setTimeout(() => controller.abort(new Error('Request timeout')), timeoutMs);

  const onParentAbort = () => {
    controller.abort(parentSignal?.reason || new Error('Aborted by user'));
  };

  if (parentSignal) {
    if (parentSignal.aborted) {
      clearTimeout(timerId);
      throw new DOMException('Pencarian dibatalkan', 'AbortError');
    }
    parentSignal.addEventListener('abort', onParentAbort, { once: true });
  }

  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timerId);
    if (parentSignal) parentSignal.removeEventListener('abort', onParentAbort);
  }
}

function buildGoogleNewsRssUrl(query: string, edition: NewsEdition): string {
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

export function validateRssTextPayload(xmlText: string): void {
  if (typeof xmlText !== 'string') {
    throw new Error('Respons RSS kosong atau bukan teks');
  }
  const trimmed = xmlText.trim();
  if (!trimmed) {
    throw new Error('Respons HTTP 200 berisi konten RSS kosong');
  }

  const head = trimmed.slice(0, 600).toLowerCase();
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

function decodeXmlEntities(text: string): string {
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

function parseRssXmlFallback(xmlText: string, edition: NewsEdition): SearchResultItem[] {
  const items: SearchResultItem[] = [];
  const itemRegex = /<item\b[^>]*>([\s\S]*?)<\/item>/gi;
  let match: RegExpExecArray | null;
  while ((match = itemRegex.exec(xmlText)) !== null) {
    const block = match[1];
    const extractTag = (tag: string): string => {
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
      title = title.slice(0, title.length - ` - ${sourceName}`.length).trim();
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
      edition: edition === 'id' ? 'id' : 'en',
      relevanceScore: 0
    });
  }
  return items.filter((item) => Boolean(item.title && item.url));
}

export function parseGoogleNewsXml(xmlText: string, edition: NewsEdition): SearchResultItem[] {
  validateRssTextPayload(xmlText);

  if (typeof DOMParser === 'undefined') {
    return parseRssXmlFallback(xmlText, edition);
  }

  const doc = new DOMParser().parseFromString(xmlText, 'text/xml');
  if (doc.querySelector('parsererror')) {
    throw new Error('Gagal mengurai XML Google News RSS (parsererror)');
  }

  const rootTag = (doc.documentElement?.tagName || '').toLowerCase();
  if (rootTag !== 'rss' && rootTag !== 'feed') {
    throw new Error(`Root XML tidak valid (${rootTag || 'unknown'}), bukan feed RSS`);
  }

  return Array.from(doc.querySelectorAll('item'))
    .map((node): SearchResultItem => {
      const rawTitle = sanitizeText(node.querySelector('title')?.textContent || '');
      const url = sanitizeUrl(node.querySelector('link')?.textContent || '');
      const rawGuid = sanitizeText(node.querySelector('guid')?.textContent || '');
      const pubDateRaw = sanitizeText(node.querySelector('pubDate')?.textContent || '');
      const sourceName = sanitizeText(node.querySelector('source')?.textContent || '') || 'Google News';
      const rawDescHtml = node.querySelector('description')?.textContent || '';

      let title = rawTitle;
      if (sourceName && title.endsWith(` - ${sourceName}`)) {
        title = title.slice(0, title.length - ` - ${sourceName}`.length).trim();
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
        id: rawGuid || url || title,
        guid: rawGuid || '',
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
        edition: edition === 'id' ? 'id' : 'en',
        relevanceScore: 0
      };
    })
    .filter((item) => Boolean(item.title && item.url));
}

interface Rss2JsonPayload {
  status?: string;
  message?: string;
  items?: Array<{
    guid?: string;
    id?: string;
    title?: string;
    link?: string;
    author?: string;
    description?: string;
    content?: string;
    pubDate?: string;
  }>;
}

export function parseRss2JsonPayload(json: Rss2JsonPayload, edition: NewsEdition): SearchResultItem[] {
  if (!json || json.status !== 'ok' || !Array.isArray(json.items)) {
    throw new Error(json?.message || 'Adapter rss2json mengembalikan error atau bukan RSS valid');
  }
  return json.items
    .map((entry): SearchResultItem => {
      const rawTitle = sanitizeText(entry.title || '');
      const url = sanitizeUrl(entry.link || '');
      const guid = sanitizeText(entry.guid || entry.id || '');
      let sourceName = sanitizeText(entry.author || '');
      let title = rawTitle;

      const dashIdx = rawTitle.lastIndexOf(' - ');
      if (dashIdx > 8) {
        if (!sourceName) sourceName = rawTitle.slice(dashIdx + 3).trim();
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
      const timestamp = pubDateRaw
        ? Date.parse(pubDateRaw.replace(' ', 'T') + 'Z') || Date.parse(pubDateRaw)
        : NaN;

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
        edition: edition === 'id' ? 'id' : 'en',
        relevanceScore: 0
      };
    })
    .filter((item) => Boolean(item.title && item.url));
}

interface Feed2JsonPayload {
  version?: string;
  title?: string;
  items?: Array<{
    guid?: string;
    id?: string;
    title?: string;
    url?: string;
    link?: string;
    author?: { name?: string };
    authors?: Array<{ name?: string }>;
    content_html?: string;
    content_text?: string;
    summary?: string;
    date_published?: string;
  }>;
}

export function parseFeed2JsonPayload(json: Feed2JsonPayload, edition: NewsEdition): SearchResultItem[] {
  if (!json || typeof json !== 'object' || !Array.isArray(json.items)) {
    throw new Error('Adapter feed2json mengembalikan struktur non-RSS atau tidak valid');
  }
  return json.items
    .map((entry): SearchResultItem => {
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
        edition: edition === 'id' ? 'id' : 'en',
        relevanceScore: 0
      };
    })
    .filter((item) => Boolean(item.title && item.url));
}

interface RssAdapter {
  name: string;
  fetch: (rssUrl: string, edition: NewsEdition, signal?: AbortSignal) => Promise<SearchResultItem[]>;
}

async function fetchRssWithBoundedRetry(
  url: string,
  timeoutMs: number,
  signal: AbortSignal | undefined,
  retryCount: number
): Promise<Response> {
  let lastRes: Response | null = null;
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
      // Jika proxy meminta Retry-After lebih dari 3 detik pada 429, langsung failover ke adapter lain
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
  return lastRes as Response;
}

function buildAdapterError(message: string, opts?: { status?: number; retryAfterMs?: number; isDailyLimit?: boolean }): Error {
  const err = new Error(message) as Error & { status?: number; retryAfterMs?: number; isDailyLimit?: boolean };
  if (opts?.status) err.status = opts.status;
  if (opts?.retryAfterMs) err.retryAfterMs = opts.retryAfterMs;
  if (opts?.isDailyLimit) err.isDailyLimit = opts.isDailyLimit;
  return err;
}

function buildCustomProxyAdapter(): RssAdapter | null {
  const win = typeof globalThis !== 'undefined' ? (globalThis as { RSS_CUSTOM_PROXY_URL?: string }) : {};
  const customBase = typeof win.RSS_CUSTOM_PROXY_URL === 'string' ? win.RSS_CUSTOM_PROXY_URL.trim() : '';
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
      return parseGoogleNewsXml(await res.text(), edition);
    }
  };
}

const RSS_ADAPTERS: RssAdapter[] = [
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
      return parseGoogleNewsXml(await res.text(), edition);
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
      return parseRss2JsonPayload((await res.json()) as Rss2JsonPayload, edition);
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
      const data = (await res.json()) as { contents?: string; status?: { http_code?: number } };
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
      return parseGoogleNewsXml(await res.text(), edition);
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
      return parseGoogleNewsXml(await res.text(), edition);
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
      return parseFeed2JsonPayload((await res.json()) as Feed2JsonPayload, edition);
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
      return parseGoogleNewsXml(await res.text(), edition);
    }
  }
];

let preferredRssAdapter: RssAdapter | null = null;

async function fetchRssUrlViaAdapters(
  rssUrl: string,
  edition: NewsEdition,
  signal?: AbortSignal,
  sessionState?: { deadAdapters: Set<string> }
): Promise<{ items: SearchResultItem[]; adapterName: string }> {
  const cached = rssUrlCache.get(rssUrl);
  if (cached && Date.now() - cached.createdAt <= CACHE_TTL_MS) {
    return { items: cached.items, adapterName: cached.adapterName };
  }

  const inFlightKey = `${edition}::${rssUrl}`;
  const existing = inFlightRssRequests.get(inFlightKey);
  if (existing && !signal?.aborted) {
    return await existing;
  }

  const runFetch = async (): Promise<{ items: SearchResultItem[]; adapterName: string }> => {
    const customAdapter = buildCustomProxyAdapter();
    const baseList = customAdapter ? [RSS_ADAPTERS[0], customAdapter, ...RSS_ADAPTERS.slice(1)] : RSS_ADAPTERS;
    const now = Date.now();
    const ordered =
      preferredRssAdapter && baseList.includes(preferredRssAdapter)
        ? [preferredRssAdapter, ...baseList.filter((a) => a !== preferredRssAdapter)]
        : baseList;

    const failures: string[] = [];
    for (const adapter of ordered) {
      if (signal?.aborted) throw new DOMException('Pencarian dibatalkan', 'AbortError');
      if (sessionState && sessionState.deadAdapters.has(adapter.name)) continue;
      const cooldownUntil = rssAdapterCooldowns.get(adapter.name) || 0;
      if (cooldownUntil > now) {
        failures.push(`${adapter.name}: cooldown aktif`);
        continue;
      }

      try {
        const items = await adapter.fetch(rssUrl, edition, signal);
        if (adapter.name !== 'Custom CORS Proxy') preferredRssAdapter = adapter;
        rssAdapterCooldowns.delete(adapter.name);
        if (rssUrlCache.size >= MAX_CACHE_ENTRIES * 6) {
          const oldest = rssUrlCache.keys().next().value;
          if (oldest) rssUrlCache.delete(oldest);
        }
        rssUrlCache.set(rssUrl, { items, adapterName: adapter.name, createdAt: Date.now() });
        return { items, adapterName: adapter.name };
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError' && signal?.aborted) throw err;
        const typedErr = err as { status?: number; retryAfterMs?: number; isDailyLimit?: boolean };
        const msg = err instanceof Error ? err.message : 'gagal';
        if (typedErr.status === 429) {
          const cooldownMs = Math.min(60000, Math.max(typedErr.retryAfterMs || 0, 15000));
          rssAdapterCooldowns.set(adapter.name, Date.now() + cooldownMs);
        }
        if (sessionState && (typedErr.isDailyLimit || /timeout/i.test(msg) || /HTTP 52\d/.test(msg))) {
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

async function fetchGoogleNewsWithAdapters(
  queryObj: { query: string; edition: NewsEdition },
  signal?: AbortSignal,
  sessionState?: { deadAdapters: Set<string> }
): Promise<SearchResultItem[]> {
  const rssUrl = buildGoogleNewsRssUrl(queryObj.query, queryObj.edition);
  const { items } = await fetchRssUrlViaAdapters(rssUrl, queryObj.edition, signal, sessionState);
  return items;
}

const GOOGLE_NEWS_TOPIC_FEEDS: Array<{ url: string; edition: NewsEdition; topics: string[] }> = [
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

async function fetchGoogleNewsTopicFallback(
  context: ExpandedContext,
  signal?: AbortSignal,
  sessionState?: { deadAdapters: Set<string> }
): Promise<{ items: SearchResultItem[]; nextIndex: number }> {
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

  const matched: SearchResultItem[] = [];
  let idx = 0;
  for (const feed of prioritized.slice(0, 6)) {
    idx++;
    if (signal?.aborted) throw new DOMException('Pencarian dibatalkan', 'AbortError');
    try {
      const { items } = await fetchRssUrlViaAdapters(feed.url, feed.edition, signal, sessionState);
      for (const item of items) {
        const text = `${item.title} ${item.description}`.toLowerCase();
        if (matchPool.some((term) => containsTerm(text, term))) {
          matched.push(item);
        }
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError' && signal?.aborted) throw err;
    }
  }
  return { items: matched, nextIndex: idx };
}

function reconstructAbstract(invertedIndex?: Record<string, number[]> | null): string {
  if (!invertedIndex || typeof invertedIndex !== 'object') return '';
  const entries = Object.entries(invertedIndex);
  if (entries.length === 0) return '';

  const words: string[] = [];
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

function normalizeDoi(rawDoi: string): string {
  if (typeof rawDoi !== 'string') return '';
  const cleaned = rawDoi.trim().replace(/^https?:\/\/(dx\.)?doi\.org\//i, '').toLowerCase();
  return cleaned.startsWith('10.') ? cleaned : '';
}

interface OpenAlexWork {
  id?: string;
  doi?: string;
  title?: string;
  display_name?: string;
  publication_year?: number;
  publication_date?: string;
  primary_location?: {
    landing_page_url?: string;
    source?: { display_name?: string };
  };
  authorships?: Array<{ author?: { display_name?: string } }>;
  abstract_inverted_index?: Record<string, number[]>;
  cited_by_count?: number;
  language?: string;
}

function normalizeOpenAlexWork(work: OpenAlexWork): SearchResultItem {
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
    ? work.authorships.map((a) => sanitizeText(a?.author?.display_name || '')).filter(Boolean)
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
    edition: work.language || 'global',
    relevanceScore: 0
  };
}

function delayWithAbort(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Pencarian dibatalkan', 'AbortError'));
      return;
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    function onAbort() {
      clearTimeout(timer);
      reject(new DOMException('Pencarian dibatalkan', 'AbortError'));
    }
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

function parseRetryAfterMs(headerVal?: string | null): number {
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
  let tail: Promise<unknown> = Promise.resolve();
  let activeCount = 0;
  let peakActiveCount = 0;
  let totalProcessed = 0;
  let lastCompletedAt = 0;

  function enqueue<T>(taskFn: () => Promise<T>, signal?: AbortSignal): Promise<T> {
    if (signal?.aborted) {
      return Promise.reject(new DOMException('Pencarian dibatalkan', 'AbortError'));
    }

    const run = async (): Promise<T> => {
      if (signal?.aborted) {
        throw new DOMException('Pencarian dibatalkan', 'AbortError');
      }
      const elapsed = Date.now() - lastCompletedAt;
      if (lastCompletedAt > 0 && elapsed < OPENALEX_MIN_INTERVAL_MS) {
        await delayWithAbort(OPENALEX_MIN_INTERVAL_MS - elapsed, signal);
      }

      activeCount += 1;
      peakActiveCount = Math.max(peakActiveCount, activeCount);
      totalProcessed += 1;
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
    getStats: () => ({ activeCount, peakActiveCount, totalProcessed, maxActive: OPENALEX_MAX_ACTIVE }),
    resetStats: () => {
      peakActiveCount = 0;
      totalProcessed = 0;
      lastCompletedAt = 0;
    }
  };
}

export const openAlexQueue = createOpenAlexQueue();

interface OpenAlexHttpError extends Error {
  status?: number;
  retryAfterMs?: number;
}

async function requestOpenAlexJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const cached = openAlexQueryCache.get(url);
  if (cached && Date.now() - cached.createdAt <= OPENALEX_QUERY_CACHE_TTL_MS) {
    return cached.data as T;
  }

  const existing = inFlightOpenAlexRequests.get(url);
  if (existing && !signal) {
    return (await existing) as T;
  }

  const promise = openAlexQueue.enqueue(async () => {
    const recheck = openAlexQueryCache.get(url);
    if (recheck && Date.now() - recheck.createdAt <= OPENALEX_QUERY_CACHE_TTL_MS) {
      return recheck.data as T;
    }

    let lastStatus = 0;
    let lastRetryAfterMs = 0;

    for (let attempt = 0; attempt <= OPENALEX_MAX_RETRIES; attempt++) {
      if (signal?.aborted) throw new DOMException('Pencarian dibatalkan', 'AbortError');

      const res = await fetchWithTimeout(
        url,
        { method: 'GET', headers: { Accept: 'application/json' } },
        REQUEST_TIMEOUT_MS,
        signal
      );

      if (res.ok) {
        const data = (await res.json()) as T;
        if (openAlexQueryCache.size >= MAX_CACHE_ENTRIES) {
          const oldestKey = openAlexQueryCache.keys().next().value;
          if (oldestKey) openAlexQueryCache.delete(oldestKey);
        }
        openAlexQueryCache.set(url, { data, createdAt: Date.now() });
        return data;
      }

      lastStatus = res.status;
      if (res.status === 429 || res.status === 503) {
        const retryAfterMs = parseRetryAfterMs(res.headers?.get?.('Retry-After'));
        lastRetryAfterMs = retryAfterMs;

        if (attempt >= OPENALEX_MAX_RETRIES) break;

        if (retryAfterMs > OPENALEX_MAX_RETRY_AFTER_WAIT_MS) {
          const err: OpenAlexHttpError = new Error(
            `OpenAlex HTTP ${res.status} (Retry-After ${Math.ceil(retryAfterMs / 1000)} detik melebihi batas tunggu interaktif)`
          );
          err.status = res.status;
          err.retryAfterMs = retryAfterMs;
          throw err;
        }

        const exponentialMs = OPENALEX_BASE_BACKOFF_MS * Math.pow(2, attempt);
        await delayWithAbort(Math.max(exponentialMs, retryAfterMs), signal);
        continue;
      }

      const err: OpenAlexHttpError = new Error(`OpenAlex API HTTP ${res.status}`);
      err.status = res.status;
      throw err;
    }

    const retryNote = lastRetryAfterMs > 0 ? ` (Retry-After: ${Math.ceil(lastRetryAfterMs / 1000)}s)` : '';
    const limitErr: OpenAlexHttpError = new Error(
      `OpenAlex API mengembalikan HTTP ${lastStatus}${retryNote} setelah ${OPENALEX_MAX_RETRIES}x percobaan ulang.`
    );
    limitErr.status = lastStatus;
    limitErr.retryAfterMs = lastRetryAfterMs;
    throw limitErr;
  }, signal);

  if (!signal) {
    inFlightOpenAlexRequests.set(url, promise);
  }
  try {
    return await promise;
  } finally {
    if (!signal) {
      inFlightOpenAlexRequests.delete(url);
    }
  }
}

interface OpenAlexAutocompleteItem {
  id?: string;
  display_name?: string;
  hint?: string;
  cited_by_count?: number;
  external_id?: string;
}

function normalizeAutocompleteFallbackItem(acItem: OpenAlexAutocompleteItem): SearchResultItem {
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
    edition: 'global',
    relevanceScore: 0
  };
}

async function fetchOpenAlexZeroCreditFallback(
  context: ExpandedContext,
  limit: number,
  signal?: AbortSignal
): Promise<SearchResultItem[]> {
  const acTerms = uniqueCaseInsensitive([
    context.original,
    ...context.enTerms.slice(0, 2),
    ...context.idTerms.slice(0, 1),
    ...context.dynamicVariants.slice(0, 1)
  ]).slice(0, 3);

  const acBatches: OpenAlexAutocompleteItem[][] = [];
  for (const term of acTerms) {
    const url = `https://api.openalex.org/autocomplete/works?q=${encodeURIComponent(term)}`;
    try {
      const data = await requestOpenAlexJson<{ results?: OpenAlexAutocompleteItem[] }>(url, signal);
      acBatches.push(Array.isArray(data?.results) ? data.results : []);
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') throw err;
    }
  }

  const matchPool = uniqueCaseInsensitive([
    context.original,
    ...context.enTerms,
    ...context.idTerms,
    ...context.dynamicVariants
  ]);

  const uniqueByTitle = new Map<string, OpenAlexAutocompleteItem>();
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

  const candidates = Array.from(uniqueByTitle.values()).slice(0, Math.min(15, limit));
  if (candidates.length === 0) return [];

  const fields =
    'id,doi,title,display_name,publication_year,publication_date,primary_location,authorships,abstract_inverted_index,cited_by_count,language';

  const resolved: SearchResultItem[] = [];
  for (const cand of candidates) {
    const workSlug = String(cand.id).replace('https://openalex.org/', '');
    const detailUrl = `https://api.openalex.org/works/${encodeURIComponent(workSlug)}?select=${fields}`;
    try {
      const work = await requestOpenAlexJson<OpenAlexWork>(detailUrl, signal);
      const normalized = normalizeOpenAlexWork(work);
      if (normalized.title && normalized.url) {
        resolved.push(normalized);
        continue;
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') throw err;
    }
    resolved.push(normalizeAutocompleteFallbackItem(cand));
  }

  return resolved.filter((item) => Boolean(item && item.title && item.url));
}

async function fetchOpenAlexForQuery(
  queryObj: { query: string },
  options: { page: number; perPage: number; allowZeroCreditFallback?: boolean },
  context?: ExpandedContext,
  signal?: AbortSignal
): Promise<{
  items: SearchResultItem[];
  sourceNote: string;
  totalCount: number | null;
  hasMorePages: boolean;
  usedZeroCreditFallback: boolean;
}> {
  const fields =
    'id,doi,title,display_name,publication_year,publication_date,primary_location,authorships,abstract_inverted_index,cited_by_count,type,language';
  const safePage = Math.max(1, options.page || 1);
  const safePerPage = Math.max(1, Math.min(200, options.perPage || 25));
  const apiUrl = `https://api.openalex.org/works?search=${encodeURIComponent(queryObj.query)}&page=${safePage}&per-page=${safePerPage}&sort=relevance_score:desc&select=${fields}`;

  try {
    const data = await requestOpenAlexJson<{
      meta?: { count?: number; page?: number; per_page?: number };
      results?: OpenAlexWork[];
    }>(apiUrl, signal);
    if (!data || !Array.isArray(data.results)) {
      return { items: [], sourceNote: '', totalCount: 0, hasMorePages: false, usedZeroCreditFallback: false };
    }
    const items = data.results.map(normalizeOpenAlexWork).filter((item) => Boolean(item.title && item.url));
    const totalCount = typeof data.meta?.count === 'number' ? data.meta.count : null;
    const hasMorePages =
      data.results.length >= safePerPage &&
      (totalCount === null || safePage * safePerPage < totalCount);
    return { items, sourceNote: '', totalCount, hasMorePages, usedZeroCreditFallback: false };
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') throw err;
    const httpErr = err as OpenAlexHttpError;
    if (httpErr && httpErr.status === 429 && context && options.allowZeroCreditFallback) {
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
        `OpenAlex API terkena batas laju (HTTP 429${httpErr.retryAfterMs ? `, Retry-After ${Math.ceil(httpErr.retryAfterMs / 1000)}s` : ''}) setelah ${OPENALEX_MAX_RETRIES}x percobaan ulang.`
      );
    }
    throw err;
  }
}

function canonicalizeUrl(rawUrl: string): string {
  if (!rawUrl) return '';
  try {
    const parsed = new URL(rawUrl);
    const trackingParams = [
      'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id',
      'fbclid', 'gclid', 'oc', 'ved', 'usg', 'ref', 'source', 'rss', 'mc_cid', 'mc_eid'
    ];
    for (const p of trackingParams) parsed.searchParams.delete(p);
    parsed.hash = '';
    parsed.searchParams.sort();
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
    const pathname = parsed.pathname.replace(/\/+$/, '') || '/';
    const search = parsed.searchParams.toString();
    return `${host}${pathname}${search ? '?' + search : ''}`;
  } catch {
    return rawUrl.toLowerCase().trim();
  }
}

function normalizeRawUrlKey(rawUrl: string): string {
  if (!rawUrl) return '';
  return rawUrl.trim().toLowerCase().replace(/#.*$/, '').replace(/\/+$/, '');
}

function extractDateKey(item: Pick<SearchResultItem, 'publicationDate' | 'publicationYear'>): string {
  if (item.publicationDate && /^\d{4}-\d{2}-\d{2}/.test(item.publicationDate)) {
    return item.publicationDate.slice(0, 10);
  }
  if (item.publicationYear) return String(item.publicationYear);
  return '';
}

function normalizeGuidForDedup(rawGuid?: string): string {
  if (typeof rawGuid !== 'string') return '';
  const cleaned = sanitizeText(rawGuid).toLowerCase();
  if (!cleaned) return '';
  if (/^https?:\/\//i.test(cleaned)) {
    return canonicalizeUrl(cleaned);
  }
  return cleaned;
}

function normalizeTitleForDedup(title: string): string {
  if (!title) return '';
  let t = title.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  t = t.replace(/\s+[\-|–—]\s+[^\-|–—]{2,40}$/, '');
  return t.replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

function titleTokenJaccard(a: string, b: string): number {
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

function richnessScore(item: SearchResultItem): number {
  let s = 0;
  if (item.doi) s += 3;
  if (item.authors.length > 0) s += 2;
  if (item.description.length > 80) s += 2;
  if (item.timestamp > 0) s += 1;
  if (item.guid) s += 1;
  return s;
}

export function deduplicateResults(items: SearchResultItem[]): {
  items: SearchResultItem[];
  removedCount: number;
} {
  const unique: Array<SearchResultItem & { _normTitle: string }> = [];
  const seenUrls = new Map<string, number>();
  const seenRawUrls = new Map<string, number>();
  const seenDois = new Map<string, number>();
  const seenGuids = new Map<string, number>();
  const seenTitleDates = new Map<string, number>();
  const seenTitles = new Map<string, number>();
  let removedCount = 0;

  for (const item of items) {
    const normDoi = normalizeDoi(item.doi);
    const normGuid = normalizeGuidForDedup(item.guid || item.id);
    const canonUrl = canonicalizeUrl(item.url);
    const rawUrlKey = normalizeRawUrlKey(item.url);
    const normTitle = normalizeTitleForDedup(item.title);
    const dateKey = extractDateKey(item);
    const titleDateKey = normTitle && dateKey ? `${item.category}::${normTitle}::${dateKey}` : '';
    const identityKey = normTitle ? `${item.category}::${normTitle}` : '';

    let dupIdx = -1;
    if (normDoi && seenDois.has(normDoi)) dupIdx = seenDois.get(normDoi)!;
    else if (normGuid && seenGuids.has(normGuid)) dupIdx = seenGuids.get(normGuid)!;
    else if (canonUrl && seenUrls.has(canonUrl)) dupIdx = seenUrls.get(canonUrl)!;
    else if (rawUrlKey && seenRawUrls.has(rawUrlKey)) dupIdx = seenRawUrls.get(rawUrlKey)!;
    else if (titleDateKey && seenTitleDates.has(titleDateKey)) dupIdx = seenTitleDates.get(titleDateKey)!;
    else if (identityKey && seenTitles.has(identityKey)) dupIdx = seenTitles.get(identityKey)!;
    else if (normTitle) {
      for (let i = 0; i < unique.length; i++) {
        if (unique[i].category !== item.category) continue;
        if (unique[i]._normTitle && titleTokenJaccard(normTitle, unique[i]._normTitle) >= 0.9) {
          dupIdx = i;
          break;
        }
      }
    }

    if (dupIdx !== -1) {
      removedCount++;
      if (richnessScore(item) > richnessScore(unique[dupIdx])) {
        unique[dupIdx] = { ...item, _normTitle: normTitle };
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

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function containsTerm(haystack: string, term: string): boolean {
  if (!haystack || !term) return false;
  const cleanTerm = term.toLowerCase().trim();
  if (!cleanTerm) return false;
  if (!cleanTerm.includes(' ')) {
    return new RegExp(`\\b${escapeRegExp(cleanTerm)}\\b`, 'i').test(haystack);
  }
  return haystack.includes(cleanTerm);
}

export function computeRelevanceScore(item: SearchResultItem, context: ExpandedContext): number {
  const titleLower = (item.title || '').toLowerCase();
  const descLower = (item.description || '').toLowerCase();
  const sourceLower = (item.sourceName || '').toLowerCase();
  const combinedText = `${titleLower} ${descLower}`;

  let score = 15;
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

  const synonymPool = [...context.idTerms, ...context.enTerms, ...context.dynamicVariants].filter(
    (t) => t.toLowerCase() !== origLower
  );

  let titleSynonymHits = 0;
  let descSynonymHits = 0;
  for (const syn of synonymPool) {
    if (containsTerm(titleLower, syn)) titleSynonymHits++;
    if (containsTerm(descLower, syn)) descSynonymHits++;
  }

  if (!exactInTitle && titleSynonymHits > 0) score += Math.min(24, titleSynonymHits * 11);
  else if (titleSynonymHits > 0) score += Math.min(10, titleSynonymHits * 5);

  if (descSynonymHits > 0) score += Math.min(12, descSynonymHits * 4);

  if (item.category === 'NEWS') {
    if (item.edition === 'id') score += 5;
    if (item.timestamp > 0) {
      const ageDays = (Date.now() - item.timestamp) / (1000 * 60 * 60 * 24);
      if (ageDays <= 3) score += 7;
      else if (ageDays <= 14) score += 4;
      else if (ageDays <= 45) score += 2;
    }
    if (
      /\.(id|co\.id|or\.id)$|kompas|tempo|detik|cnn indonesia|antara|republika|bisnis|katadata|tirto|cnbc indonesia/i.test(
        sourceLower + ' ' + item.url
      )
    ) {
      score += 3;
    }
  } else {
    if (item.publicationYear && item.publicationYear >= new Date().getFullYear() - 3) score += 5;
    else if (item.publicationYear && item.publicationYear >= new Date().getFullYear() - 8) score += 2;
    if (item.citedByCount > 0) {
      score += Math.min(6, Math.round(Math.log10(item.citedByCount + 1) * 2.5));
    }
    if (containsTerm(combinedText, 'indonesia') && context.tokens.includes('indonesia')) score += 4;
  }

  return Math.max(0, Math.min(100, Math.round(score)));
}

export const VALID_BATCH_SIZES: readonly BatchSize[] = [25, 50, 75, 100];

export function normalizeBatchSize(size?: number): BatchSize {
  if (size === 50 || size === 75 || size === 100) return size;
  return 25;
}

interface BatchSessionState {
  key: string;
  queryKey: string;
  filterMode: FilterMode;
  context: ExpandedContext;
  batchNumber: number;
  items: SearchResultItem[];
  pendingNewsBuffer: SearchResultItem[];
  pendingJournalBuffer: SearchResultItem[];
  seenDois: Set<string>;
  seenGuids: Set<string>;
  seenUrls: Set<string>;
  seenRawUrls: Set<string>;
  seenTitleDateKeys: Set<string>;
  seenIdentityKeys: Set<string>;
  seenNormTitlesByCategory: Record<'NEWS' | 'JOURNAL', string[]>;
  removedDuplicates: number;
  newsFeedCursor: number;
  newsTopicFallbackUsed: boolean;
  newsExhausted: boolean;
  openAlexNextPage: number;
  journalExhausted: boolean;
  newsError: string | null;
  journalError: string | null;
  newsSourceNote: string;
  journalSourceNote: string;
  lastOutcome: BatchSearchOutcome | null;
}

const batchSessions = new Map<string, BatchSessionState>();

function createEmptyBatchSession(rawQuery: string, filterMode: FilterMode): BatchSessionState {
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
    seenDois: new Set<string>(),
    seenGuids: new Set<string>(),
    seenUrls: new Set<string>(),
    seenRawUrls: new Set<string>(),
    seenTitleDateKeys: new Set<string>(),
    seenIdentityKeys: new Set<string>(),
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

function isAlreadySeenInSession(session: BatchSessionState, item: SearchResultItem): boolean {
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
    const catTitles = session.seenNormTitlesByCategory[item.category];
    for (let i = 0; i < catTitles.length; i++) {
      if (titleTokenJaccard(normTitle, catTitles[i]) >= 0.9) return true;
    }
  }
  return false;
}

function markSeenInSession(session: BatchSessionState, item: SearchResultItem): void {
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
    session.seenNormTitlesByCategory[item.category].push(normTitle);
  }
}

function filterAndDedupeAgainstSession(
  session: BatchSessionState,
  candidates: SearchResultItem[],
  expectedCategory: 'NEWS' | 'JOURNAL'
): { fresh: SearchResultItem[]; duplicateCount: number } {
  const categoryPure = candidates.filter((c) => c && c.category === expectedCategory && c.title && c.url);
  const { items: intraDeduped, removedCount: intraRemoved } = deduplicateResults(categoryPure);

  const fresh: SearchResultItem[] = [];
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

export function clearAllCaches(): void {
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

export function getBatchSessionOutcome(rawQuery: string, filterMode: FilterMode): BatchSearchOutcome | null {
  const context = expandQueryContext(rawQuery);
  const key = `${filterMode}::${context.original.toLowerCase()}`;
  return batchSessions.get(key)?.lastOutcome ?? null;
}

export interface PersistedSearchState {
  query: string;
  filter: FilterMode;
  batchSize: BatchSize;
  currentPage: number;
  sessions: Array<{
    key: string;
    queryKey: string;
    filterMode: FilterMode;
    batchNumber: number;
    items: SearchResultItem[];
    pendingNewsBuffer: SearchResultItem[];
    pendingJournalBuffer: SearchResultItem[];
    removedDuplicates: number;
    newsFeedCursor: number;
    newsTopicFallbackUsed: boolean;
    newsExhausted: boolean;
    openAlexNextPage: number;
    journalExhausted: boolean;
    newsError: string | null;
    journalError: string | null;
    newsSourceNote: string;
    journalSourceNote: string;
    lastOutcome: BatchSearchOutcome | null;
  }>;
}

export function saveLocalSearchState(params: {
  query: string;
  filter: FilterMode;
  batchSize: BatchSize;
  currentPage: number;
}): void {
  if (typeof globalThis === 'undefined') return;
  const storage = (globalThis as { localStorage?: Storage }).localStorage;
  if (!storage) return;

  try {
    const serializedSessions: PersistedSearchState['sessions'] = [];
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

    const payload: PersistedSearchState = {
      query: params.query,
      filter: params.filter,
      batchSize: params.batchSize,
      currentPage: params.currentPage,
      sessions: serializedSessions
    };
    storage.setItem(LOCAL_STATE_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Abaikan QuotaExceededError pada browser dengan penyimpanan terbatas
  }
}

export function loadLocalSearchState(): PersistedSearchState | null {
  if (typeof globalThis === 'undefined') return null;
  const storage = (globalThis as { localStorage?: Storage }).localStorage;
  if (!storage) return null;

  try {
    const raw = storage.getItem(LOCAL_STATE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedSearchState;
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

      for (const item of session.items) {
        markSeenInSession(session, item);
      }
      for (const item of session.pendingNewsBuffer) {
        markSeenInSession(session, item);
      }
      for (const item of session.pendingJournalBuffer) {
        markSeenInSession(session, item);
      }
      batchSessions.set(session.key, session);
    }

    return parsed;
  } catch {
    return null;
  }
}

export function clearLocalSearchState(): void {
  if (typeof globalThis === 'undefined') return;
  const storage = (globalThis as { localStorage?: Storage }).localStorage;
  if (!storage) return;
  try {
    storage.removeItem(LOCAL_STATE_STORAGE_KEY);
  } catch {
    // Abaikan error storage
  }
}

async function runBatchFetch(
  session: BatchSessionState,
  batchSize: BatchSize,
  signal?: AbortSignal
): Promise<BatchSearchOutcome> {
  const startTime = Date.now();
  const nextBatchNum = session.batchNumber + 1;
  const needNews = session.filterMode === 'ALL' || session.filterMode === 'NEWS';
  const needJournals = session.filterMode === 'ALL' || session.filterMode === 'JOURNAL';

  const newsTargetForBatch =
    session.filterMode === 'NEWS' ? batchSize : session.filterMode === 'ALL' ? Math.ceil(batchSize * 0.45) : 0;
  const journalTargetForBatch =
    session.filterMode === 'JOURNAL' ? batchSize : session.filterMode === 'ALL' ? batchSize - newsTargetForBatch : 0;

  let batchDuplicatesSkipped = 0;
  let roundNewsError: string | null = null;
  let roundJournalError: string | null = null;
  let newsAttemptedThisRound = false;

  const newsTask = needNews
    ? (async () => {
        if (session.newsExhausted && session.pendingNewsBuffer.length === 0) return;

        const rssSessionState = { deadAdapters: new Set<string>() };
        const errors: string[] = [];
        const maxFeedsThisBatch = session.filterMode === 'NEWS' ? 4 : 3;
        let feedsTriedThisBatch = 0;

        while (
          session.pendingNewsBuffer.length < newsTargetForBatch &&
          session.newsFeedCursor < session.context.newsQueries.length &&
          feedsTriedThisBatch < maxFeedsThisBatch
        ) {
          if (signal?.aborted) throw new DOMException('Pencarian dibatalkan', 'AbortError');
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
            if (err instanceof Error && err.name === 'AbortError' && signal?.aborted) throw err;
            errors.push(err instanceof Error ? err.message : 'Gagal mengakses Google News RSS');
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
          if (signal?.aborted) throw new DOMException('Pencarian dibatalkan', 'AbortError');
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
            if (err instanceof Error && err.name === 'AbortError') throw err;
            roundJournalError = err instanceof Error ? err.message : 'Gagal mengakses OpenAlex API';
            break;
          }
        }

        session.journalError = roundJournalError;
      })()
    : Promise.resolve();

  const settled = await Promise.allSettled([newsTask, journalTask]);
  for (const s of settled) {
    if (s.status === 'rejected' && s.reason instanceof Error && s.reason.name === 'AbortError') {
      throw s.reason;
    }
  }
  if (settled[0].status === 'rejected' && needNews) {
    roundNewsError = settled[0].reason instanceof Error ? settled[0].reason.message : 'Gagal mengakses Google News RSS';
    session.newsError = roundNewsError;
  }
  if (settled[1].status === 'rejected' && needJournals) {
    roundJournalError = settled[1].reason instanceof Error ? settled[1].reason.message : 'Gagal mengakses OpenAlex API';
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

  const addedThisBatch: SearchResultItem[] = [];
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

  // Urutkan HANYA item baru dalam batch ini agar posisi halaman sebelumnya tidak bergeser atau tercampur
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

  const sourcesSucceeded: string[] = [];
  const sourcesFailed: string[] = [];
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
  const exhaustedSources: string[] = [];
  if (needNews && !newsRemainingAvailable) exhaustedSources.push('Google News RSS');
  if (needJournals && !journalRemainingAvailable) exhaustedSources.push('OpenAlex API');

  const hasMore = newsRemainingAvailable || journalRemainingAvailable;

  let shortfallNote = '';
  if (scoredBatch.length > 0 && scoredBatch.length < batchSize) {
    const reasonParts: string[] = [];
    if (sourcesFailed.length > 0) reasonParts.push(`kendala pada ${sourcesFailed.join(' & ')}`);
    if (!hasMore) reasonParts.push('seluruh halaman/gelombang sumber yang tersedia sudah diambil');
    const reasonText = reasonParts.length > 0 ? ` (${reasonParts.join('; ')})` : '';
    shortfallNote = `Target batch ${batchSize} data, tersedia ${scoredBatch.length} item unik baru pada batch ini${reasonText}.`;
  }

  const outcome: BatchSearchOutcome = {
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

export async function startBatchSearch(
  rawQuery: string,
  filterMode: FilterMode,
  batchSizeInput: number = 25,
  signal?: AbortSignal
): Promise<BatchSearchOutcome> {
  const batchSize = normalizeBatchSize(batchSizeInput);
  const session = createEmptyBatchSession(rawQuery, filterMode);
  batchSessions.set(session.key, session);

  const requestDedupKey = `start::${session.key}::${batchSize}`;
  if (!signal && inFlightSearches.has(requestDedupKey)) {
    return inFlightSearches.get(requestDedupKey)!;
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

export async function fetchNextBatch(
  rawQuery: string,
  filterMode: FilterMode,
  batchSizeInput: number = 25,
  signal?: AbortSignal
): Promise<BatchSearchOutcome> {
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
    const exhaustedList: string[] = [];
    if (filterMode === 'ALL' || filterMode === 'NEWS') exhaustedList.push('Google News RSS');
    if (filterMode === 'ALL' || filterMode === 'JOURNAL') exhaustedList.push('OpenAlex API');

    const exhaustedOutcome: BatchSearchOutcome = {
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
    return inFlightSearches.get(requestDedupKey)!;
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

export async function executeSearch(
  rawQuery: string,
  filterMode: FilterMode,
  signal?: AbortSignal
): Promise<BatchSearchOutcome> {
  return startBatchSearch(rawQuery, filterMode, 25, signal);
}
