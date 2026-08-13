import { TeamMember, Project, TechStackItem, LogEntry } from '../types';

export const LOGO_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuAlerXBA87FwplPlByY7333XfwvtvjZ-DYOJovif2V2jng3e-kKPgc_mgDrBD3PRE1It7ZFX4HQfselzisk9M_hpnhwkGgHB6_2qBCMegD2MyQMN7Jgz0xjw_G2_yUiJHMLWzgwhI2Zj9Q4Pa1xGjq4N4SFrJNswfyb6ykiAdJg7bWDKnlWr2zrvyy1Joz3vV-0-bVb6nyO3DWxLvJP4W7h_nyvDi5eJm2Ma0v_HwyFOlt1WCb08CkO";

export const DEV_HERO_ARTWORK = "https://lh3.googleusercontent.com/aida-public/AB6AXuDGmqn0Jvw_MaR_LNkrFjNpzlQoVYd3sqEL19FkJtgEqZrqQHLyNESl49aspwxmXk0ZOasdzxTrBpVlq2LXy3d4h-vajH31wYcVeIDOGHlO3Hg7EJBpJwjxC60NM2OpmudbEjpuFlfShTpnlyaxzUcdBcMLnf2GUjeeIo53CQgQrQn9wfp3JlO-_E719iFlj2lHAXtMYIrU2WG7fbn_CKKgJh6tt0oKQYrQgU34Nldyont5COT4N28d";

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'azzaria',
    name: 'Azzaria',
    role: 'Lead Fullstack Developer',
    avatar: 'A',
    github: 'https://github.com/azzaria-dev',
    bio: 'Fokus pada arsitektur web modern, integrasi REST API, dan pengembangan sistem terdistribusi.',
    skills: ['Laravel', 'PHP', 'React', 'TypeScript', 'MySQL'],
    specialty: 'System Architecture & Database Optimization'
  },
  {
    id: 'maydreaan',
    name: 'Maydreaan',
    role: 'Backend & Logic Specialist',
    avatar: 'M',
    github: 'https://github.com/maydreaan-dev',
    bio: 'Suka memecahkan algoritma kompleks, automasi server, serta manajemen keamanan data basis data.',
    skills: ['Python', 'PHP', 'Node.js', 'MySQL', 'REST API'],
    specialty: 'Backend API Design & Cyber Security Basics'
  },
  {
    id: 'iving',
    name: 'Iving',
    role: 'UI/UX & Frontend Architect',
    avatar: 'I',
    github: 'https://github.com/iving-dev',
    bio: 'Menghadirkan antarmuka futuristik, responsif, dan interaktif dengan estetika cybernetic modern.',
    skills: ['HTML5/CSS3', 'Tailwind CSS', 'JavaScript', 'Bootstrap', 'UI Design'],
    specialty: 'Interactive UI Design & Design Systems'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'lib-app',
    title: 'Aplikasi Perpustakaan',
    shortDesc: 'Sistem manajemen perpustakaan sekolah dengan fitur peminjaman, pengembalian, dan denda otomatis berbasis web.',
    fullDesc: 'Platform digital manajemen perpustakaan sekolah yang terintegrasi penuh. Dilengkapi katalog buku digital, sistem barcode peminjaman, pelacakan tanggal jatuh tempo, perhitungan denda keterlambatan otomatis, serta dasbor analitik statistik statistik peminjaman harian.',
    category: 'Fullstack',
    techStack: ['Laravel', 'MySQL', 'PHP', 'Bootstrap'],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXYv68UV36UgOMMv18Vl2d7x8eR547SW0pMTg-ZluFy_CyRja0KjAHcwJ60V2WvHFtpPVz6FlVoTT-DImI7EW4-ZRc42F_OXMHOU7BH1fZZfceW2NlLj0CR7NEqoTFk9fuAwGUfVeSDyu8otYb0z9gSUkqTeppbotMWYiko6YTdRGez5-z7e3oM9-ANH3a1nsgbqi1PmFtarWAP1GxGhl52ukW7OezV518yNnpfB58s91TJqO_6_N4',
    featured: true,
    highlights: [
      'Fitur QR Code Scanner peminjaman kilat',
      'Kalkulasi denda keterlambatan otomatis per hari',
      'Ekspor laporan transaksi bulanan ke PDF & Excel',
      'Manajemen peran bertingkat (Admin, Pustakawan, Siswa)'
    ],
    codeSnippet: `<?php
namespace App\\Http\\Controllers;

use App\\Models\\BorrowTransaction;
use Illuminate\\Http\\Request;
use Carbon\\Carbon;

class LibraryEngineController extends Controller {
    public function returnBook($transactionId) {
        $trx = BorrowTransaction::findOrFail($transactionId);
        $dueDate = Carbon::parse($trx->due_date);
        $today = Carbon::now();
        
        $lateDays = $today->gt($dueDate) ? $today->diffInDays($dueDate) : 0;
        $fineAmount = $lateDays * 2000; // Rp 2.000 / day
        
        $trx->update([
            'return_date' => $today,
            'fine_amount' => $fineAmount,
            'status' => 'RETURNED'
        ]);
        
        return response()->json(['status' => 'SUCCESS', 'fine' => $fineAmount]);
    }
}`,
    dbSchema: `TABLE books (id INT AUTO_INCREMENT PRIMARY KEY, title VARCHAR(255), isbn VARCHAR(30), category_id INT, stock INT);
TABLE transactions (id INT AUTO_INCREMENT PRIMARY KEY, student_id INT, book_id INT, borrow_date DATE, due_date DATE, return_date DATE, fine_amount DECIMAL(10,2), status ENUM('BORROWED','RETURNED'));`
  },
  {
    id: 'spp-app',
    title: 'Sistem Pembayaran SPP',
    shortDesc: 'Platform pembayaran SPP digital untuk memudahkan tata usaha mencatat dan siswa memantau tagihan bulanan.',
    fullDesc: 'Aplikasi pengelolaan dana pendidikan dan SPP sekolah berbasis web. Menyediakan riwayat transaksi real-time, cetak kuintansi otomatis, pemberitahuan tagihan jatuh tempo, serta integrasi gateway pembayaran simulasi digital.',
    category: 'Backend Logic',
    techStack: ['PHP Native', 'Bootstrap', 'MySQL'],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAoKle4kDkCn0qD0CIt3EoZ5J_GQHh-8EBN5hwsRh2frAD9lqGHqDH2MgZU7iy7n1vK7bWEAdWtYj-WyVNHmbugAna26JFTOpdaqpXA8owARsLiz6eS1xWVR2mgQr6TJ3qUzlzNxLNRiH0woJNeR6JLOXnfHh02D3wLuJ40bxELkmwHCGjtZ7EYCVGdu7Q_DFczwoI7Gh4r7vPFi0zpVGDiyGyPG-Y1ZCoT1skDPjsb2Gt9DbClt9BX',
    featured: true,
    highlights: [
      'Rekap bulanan status lunas / tunggakan siswa',
      'Generator kuitansi cetak berbasis thermal & PDF',
      'Sistem audit trail aktivitas transaksi petugas',
      'Antarmuka mobile responsive untuk siswa & wali murid'
    ],
    codeSnippet: `<?php
require_once 'config/database.php';

function processSPPPayment($nisn, $bulan, $tahun, $jumlah, $petugasId) {
    global $pdo;
    
    $stmt = $pdo->prepare("INSERT INTO pembayaran (id_petugas, nisn, tgl_bayar, bulan_dibayar, tahun_dibayar, jumlah_bayar) VALUES (?, ?, NOW(), ?, ?, ?)");
    $success = $stmt->execute([$petugasId, $nisn, $bulan, $tahun, $jumlah]);
    
    if ($success) {
        return ["status" => true, "receipt" => "SPP-" . date('YmdHis') . "-" . $nisn];
    }
    return ["status" => false, "msg" => "Gagal memproses transaksi."];
}`,
    dbSchema: `TABLE siswa (nisn CHAR(10) PRIMARY KEY, nis CHAR(8), nama VARCHAR(35), id_spp INT);
TABLE pembayaran (id_pembayaran INT AUTO_INCREMENT PRIMARY KEY, id_petugas INT, nisn CHAR(10), tgl_bayar DATE, bulan_dibayar VARCHAR(8), jumlah_bayar INT);`
  },
  {
    id: 'umkm-app',
    title: 'Website Katalog UMKM',
    shortDesc: 'Platform etalase digital untuk membantu usaha mikro lokal mempromosikan produk mereka secara online dengan UI yang responsif.',
    fullDesc: 'Sistem direktori katalog produk untuk pelaku UMKM daerah. Dilengkapi pencarian produk berbasis kategori, filter harga, direct WhatsApp order routing, lokasi toko interaktif, serta desain UI cyber minimalis yang memikat.',
    category: 'Web Development',
    techStack: ['HTML/CSS', 'JS', 'Tailwind CSS'],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYxvGI4vFhXsoyZroFGwKJr9lhiI8lNQArj_EL3QJE9zB43LdcaRYwjoi_cQOEDUE-mNlLofaHOqBndzpNQ53KfVjYMN5HX-HU_JHPbzrmGmeG8lv2Q56Fi6j8AoJUiFNefK75crYcVZVCaEPjdbMhC8Qx9Yqn_hoGxCadvUJnwgduTb-mflqp1Epc0duUWB9pFgCG9OTJRRQ1Q5_lGi1axoLAwn1J0N5rwaXCE2xkWimTS07T8uGa',
    featured: true,
    highlights: [
      'Direct order via WhatsApp dengan format pesan otomatis',
      'Desain grid produk ultra-responsif dengan filter instan',
      'Optimasi SEO lokal & waktu muat halaman under 1.2 detik',
      'Modal galeri foto produk resolusi tinggi'
    ],
    codeSnippet: `// Order Generator via WhatsApp
function checkoutProduct(productName, price, sellerPhone) {
  const message = \`Halo, saya tertarik memesan produk *\${productName}* seharga Rp \${price.toLocaleString('id-ID')}. Apakah stok masih tersedia?\`;
  const encodedMsg = encodeURIComponent(message);
  const waUrl = \`https://wa.me/\${sellerPhone}?text=\${encodedMsg}\`;
  window.open(waUrl, '_blank');
}`,
    dbSchema: `LOCAL JSON / REST Endpoint for Lightweight UMKM Data Directory Structure.`
  },
  {
    id: 'ai-code-app',
    title: 'Cyber AI Code Analyzer',
    shortDesc: 'Asisten pemindaian keamanan & refactoring kode otomatis berbasis AI untuk siswa RPL.',
    fullDesc: 'Perkakas penguji kode tingkat lanjut yang menganalisis bug, rekomendasi refactoring, serta deteksi kerentanan OWASP Top 10 secara otomatis menggunakan kecerdasan buatan.',
    category: 'AI & Systems',
    techStack: ['Python', 'FastAPI', 'React', 'Gemini AI'],
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    featured: false,
    highlights: [
      'Pemeriksaan sintaks & keamanan otomatis',
      'Saran refactoring kode clean code',
      'Generasi dokumentasi fungsi instan'
    ],
    codeSnippet: `def analyze_security(code_snippet: str):
    # Pass to LLM / AST parser
    vulnerabilities = []
    if "eval(" in code_snippet or "shell=True" in code_snippet:
        vulnerabilities.append("HIGH: Potential Remote Code Execution risk found.")
    return {"status": "SECURE" if not vulnerabilities else "WARNING", "issues": vulnerabilities}`
  }
];

export const TECH_STACK: TechStackItem[] = [
  {
    id: 'html-css',
    name: 'HTML5 / CSS3',
    category: 'Frontend',
    icon: 'html',
    proficiency: 95,
    experience: '3+ Tahun',
    desc: 'Penguasaan struktur semantik HTML5, CSS Grid, Flexbox, CSS Variables, dan animasi UI tingkat lanjut.',
    codeExample: `<div class="cyber-badge glow-cyan">
  <span class="pulse-dot"></span>
  <span>HTML5 Semantics</span>
</div>`
  },
  {
    id: 'php-laravel',
    name: 'PHP & Laravel',
    category: 'Backend',
    icon: 'php',
    proficiency: 90,
    experience: '2+ Tahun',
    desc: 'Pengembangan backend tangguh menggunakan Laravel Framework (Blade, Eloquent ORM, Middleware, Routing, Authentication).',
    codeExample: `Route::middleware(['auth', 'role:admin'])->group(function() {
    Route::resource('projects', ProjectController::class);
});`
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    icon: 'database',
    proficiency: 88,
    experience: '2+ Tahun',
    desc: 'Perancangan skema ERD, pengindeksan basis data, penulisan query kompleks, stored procedures, dan migrasi.',
    codeExample: `SELECT p.name, COUNT(t.id) as total_trx 
FROM students p 
JOIN transactions t ON p.nisn = t.nisn 
GROUP BY p.nisn 
ORDER BY total_trx DESC;`
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Language',
    icon: 'code_blocks',
    proficiency: 82,
    experience: '2+ Tahun',
    desc: 'Otomatisasi skrip, pengolahan data, ekstraksi log, serta pembuatan API sederhana menggunakan Flask/FastAPI.',
    codeExample: `def run_cyber_diagnostic(host: str) -> dict:
    return {"status": "ONLINE", "latency_ms": 14, "encryption": "TLS_1_3"}`
  },
  {
    id: 'js-react',
    name: 'JavaScript / React',
    category: 'Frontend',
    icon: 'javascript',
    proficiency: 85,
    experience: '2+ Tahun',
    desc: 'Pengembangan Single Page Application (SPA), React Hooks, state management, dan pemanggilan API asinkron.',
    codeExample: `const [systemStatus, setSystemStatus] = useState('NOMINAL');
useEffect(() => {
  fetchPings().then(res => setSystemStatus(res.status));
}, []);`
  },
  {
    id: 'tailwind-bootstrap',
    name: 'Tailwind CSS & Bootstrap',
    category: 'Frontend',
    icon: 'style',
    proficiency: 92,
    experience: '2+ Tahun',
    desc: 'Penerapan utilitas CSS modern untuk akselerasi pembuatan antarmuka responsif, rapi, dan estetis.',
    codeExample: `@import "tailwindcss";
/* Cybernetic dark utilities */
.glow-neon { box-shadow: 0 0 15px #00dbe9; }`
  }
];

export const INITIAL_LOGS: LogEntry[] = [
  {
    id: 'log-1',
    timestamp: '2026-08-11 19:10:00',
    level: 'INFO',
    subsystem: 'SYS_CORE',
    message: 'RPL Cybernetic Portfolio initialized successfully. Node: SMKN_RPL_HUB.'
  },
  {
    id: 'log-2',
    timestamp: '2026-08-11 19:10:02',
    level: 'SUCCESS',
    subsystem: 'AUTH_GATE',
    message: 'Team active credentials verified: Azzaria (Lead), Maydreaan (Backend), Iving (UI/UX).'
  },
  {
    id: 'log-3',
    timestamp: '2026-08-11 19:10:05',
    level: 'EXEC',
    subsystem: 'PROJECT_DB',
    message: 'Loaded 4 featured software builds (Aplikasi Perpustakaan, SPP, UMKM Katalog, AI Analyzer).'
  },
  {
    id: 'log-4',
    timestamp: '2026-08-11 19:10:09',
    level: 'INFO',
    subsystem: 'NET_STATUS',
    message: 'All system pings operational. Latency: 12ms. Status: ALL SYSTEMS NOMINAL.'
  }
];
