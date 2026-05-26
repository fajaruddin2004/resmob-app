// Initial Mock Data and Database System inside localStorage
// For Ditreskrimum Polda Sultra (Resmob) - SIDAC-PRO

export const MOCK_POLRES = [
  { id: 1, nama: "Polres Kendari", kode_wilayah: "KDR", kota: "Kendari", lat: -3.9806, lng: 122.5147 },
  { id: 2, nama: "Polres Baubau", kode_wilayah: "BBU", kota: "Baubau", lat: -5.4678, lng: 122.6075 },
  { id: 3, nama: "Polres Kolaka", kode_wilayah: "KLK", kota: "Kolaka", lat: -4.0532, lng: 121.6015 },
  { id: 4, nama: "Polres Muna", kode_wilayah: "MNA", kota: "Raha", lat: -4.8465, lng: 122.7153 },
  { id: 5, nama: "Polres Konawe", kode_wilayah: "KNW", kota: "Unaaha", lat: -3.8692, lng: 122.0625 },
  { id: 6, nama: "Polres Wakatobi", kode_wilayah: "WKT", kota: "Wangi-Wangi", lat: -5.3283, lng: 123.5852 },
  { id: 7, nama: "Polres Bombana", kode_wilayah: "BBM", kota: "Rumbia", lat: -4.8021, lng: 122.0125 }
];

export const MOCK_USERS = [
  { id: 101, username: "polda.pimpinan", password: "polda123", role: "pimpinan_polda", polres_id: null, nama_petugas: "Jhon Doe" },
  { id: 102, username: "polres.kendari", password: "kendari123", role: "admin_polres", polres_id: 1, nama_petugas: "Jhon Doe" },
  { id: 103, username: "polres.baubau", password: "baubau123", role: "admin_polres", polres_id: 2, nama_petugas: "Jhon Doe" },
  { id: 104, username: "polres.kolaka", password: "kolaka123", role: "admin_polres", polres_id: 3, nama_petugas: "Jhon Doe" },
  { id: 105, username: "polres.muna", password: "muna123", role: "admin_polres", polres_id: 4, nama_petugas: "Jhon Doe" },
  { id: 106, username: "polres.konawe", password: "konawe123", role: "admin_polres", polres_id: 5, nama_petugas: "Jhon Doe" },
];

const MOCK_LAPORAN_SEED_BASE = [
  {
    id: 1001,
    nama_pelapor: "Jhon Doe",
    no_hp_pelapor: "081245678901",
    tanggal_lapor: "2026-05-23", // today
    alamat_tkp: "Jl. MT Haryono No. 14, Kel. Wua-Wua",
    no_mesin: "JM31E-1049281",
    no_rangka: "MH1JM3118GK409281",
    keterangan: "Honda Beat Hitam 2021, Stiker Resmob di spakbor belakang, goresan di knalpot.",
    status: "Proses",
    polres_id: 1, // Kendari
    created_at: new Date(Date.now() - 3600000 * 2).toISOString() // 2 hours ago
  },
  {
    id: 1002,
    nama_pelapor: "Jhon Doe",
    no_hp_pelapor: "085288771122",
    tanggal_lapor: "2026-05-23", // today
    alamat_tkp: "Jl. Jend. Sudirman depan Toko Indomaret, Kel. Tobimeita",
    no_mesin: "MH1KC51E9JK-982134",
    no_rangka: "MH1KC51E9JK-982134",
    keterangan: "Yamaha NMAX Silver 2022, Box Touring hitam merk Givi di belakang, velg warna emas.",
    status: "Proses",
    polres_id: 1, // Kendari
    created_at: new Date(Date.now() - 3600000 * 6).toISOString() // 6 hours ago
  },
  {
    id: 1003,
    nama_pelapor: "Jhon Doe",
    no_hp_pelapor: "082199884433",
    tanggal_lapor: "2026-05-22", // yesterday
    alamat_tkp: "Jl. Wolter Monginsidi samping ATM BRI, Kel. Betoambari",
    no_mesin: "E3R2E-0994123",
    no_rangka: "MH3E3R2E0FK-099412",
    keterangan: "Honda Scoopy Merah Putih 2020, Spion bulat variasi chrome, plat nomor DT 4910 BA.",
    status: "Selesai",
    polres_id: 2, // Baubau
    created_at: "2026-05-22T10:14:32.000Z"
  },
  {
    id: 1004,
    nama_pelapor: "Jhon Doe",
    no_hp_pelapor: "081399882200",
    tanggal_lapor: "2026-05-21",
    alamat_tkp: "Pasar Baru Kolaka, Jl. Pemuda",
    no_mesin: "G3G2E-0129482",
    no_rangka: "MH1G3G2E0KK-012948",
    keterangan: "Honda Vario 150 Hitam Matte, lampu depan ada sticker film merah, knalpot Tsukigi.",
    status: "Proses",
    polres_id: 3, // Kolaka
    created_at: "2026-05-21T15:30:00.000Z"
  },
  {
    id: 1005,
    nama_pelapor: "Jhon Doe",
    no_hp_pelapor: "085344338877",
    tanggal_lapor: "2026-05-20",
    alamat_tkp: "Jl. Gatot Subroto, Kel. Raha III",
    no_mesin: "JB81E-2094182",
    no_rangka: "MH1JB81E8LK-209418",
    keterangan: "Honda Supra X 125 Hitam Striping Merah, Keranjang besi di bagian depan.",
    status: "Selesai",
    polres_id: 4, // Muna
    created_at: "2026-05-20T08:45:00.000Z"
  },
  {
    id: 1006,
    nama_pelapor: "Jhon Doe",
    no_hp_pelapor: "081288443311",
    tanggal_lapor: "2026-05-18",
    alamat_tkp: "Jl. Poros Unaaha - Kendari, Kel. Tumpas",
    no_mesin: "H3F1E-9028481",
    no_rangka: "MH3H3F1E0JK-902848",
    keterangan: "Kawasaki Ninja 250 Merah 2019, Knalpot racing Akrapovic, tanpa spion.",
    status: "Proses",
    polres_id: 5, // Konawe
    created_at: "2026-05-18T22:10:00.000Z"
  },
  {
    id: 1007,
    nama_pelapor: "Jhon Doe",
    no_hp_pelapor: "082344556677",
    tanggal_lapor: "2026-05-15",
    alamat_tkp: "Kawasan Wisata Pantai Patuno, Kec. Wangi-Wangi",
    no_mesin: "M551E-0029841",
    no_rangka: "MH1M551E0HK-002984",
    keterangan: "Yamaha Mio M3 Kuning Hitam 2018, Shockbreaker belakang warna merah merk YSS.",
    status: "Selesai",
    polres_id: 6, // Wakatobi
    created_at: "2026-05-15T14:20:00.000Z"
  },
  {
    id: 1008,
    nama_pelapor: "Jhon Doe",
    no_hp_pelapor: "081299003344",
    tanggal_lapor: "2026-05-12",
    alamat_tkp: "Kec. Rumbia, Kel. Kasipute",
    no_mesin: "JF51E-9920194",
    no_rangka: "MH1JF51E5GK-992019",
    keterangan: "Honda CRF 150L Hitam Merah, Spakbor depan diganti model lancip, knalpot Norifumi.",
    status: "Proses",
    polres_id: 7, // Bombana
    created_at: "2026-05-12T11:05:00.000Z"
  },
  {
    id: 1009,
    nama_pelapor: "Jhon Doe",
    no_hp_pelapor: "085277884433",
    tanggal_lapor: "2026-05-10",
    alamat_tkp: "Jl. Sao-Sao No. 90, Kel. Badiada",
    no_mesin: "MH1KC61E8JK-110294",
    no_rangka: "MH1KC61E8JK-110294",
    keterangan: "Yamaha Aerox Biru Matte 2021, Sticker decal shark di body kiri-kanan.",
    status: "Selesai",
    polres_id: 1, // Kendari
    created_at: "2026-05-10T16:40:00.000Z"
  },
  {
    id: 1010,
    nama_pelapor: "Jhon Doe",
    no_hp_pelapor: "082211993344",
    tanggal_lapor: "2026-05-05",
    alamat_tkp: "Pelabuhan Murhum Baubau",
    no_mesin: "JM51E-8830192",
    no_rangka: "MH1JM51E2GK-883019",
    keterangan: "Honda Beat Street Hitam, Stang telanjang, ada karat di shockbreaker depan.",
    status: "Selesai",
    polres_id: 2, // Baubau
    created_at: "2026-05-05T09:00:00.000Z"
  }
];

const INDO_NAMES = [
  "Jhon Doe"
];

const JALAN_NAMES = [
  "Jl. MT Haryono depan Lipo Plaza", "Jl. Jend. Sudirman samping Bank Mandiri",
  "Jl. Pemuda No. 45", "Jl. Wolter Monginsidi depan ATM", "Jl. Sao-Sao No. 12",
  "Jl. Poros Unaaha - Kendari", "Jl. Gatot Subroto", "Jl. H. Alala samping hotel",
  "Jl. Tapak Kuda depan ruko", "Jl. Made Sabara", "Jl. Edi Sabara Bypass",
  "Jl. Bunggasi", "Jl. Chairil Anwar", "Jl. HEA Mokodompit depan kampus UHO"
];

const MOTOR_TYPES = [
  "Honda Beat Hitam 2021", "Yamaha NMAX Silver 2022", "Honda Scoopy Merah Putih 2020",
  "Honda Vario 150 Hitam", "Honda Supra X 125", "Kawasaki Ninja 250 Merah",
  "Yamaha Mio M3 Kuning", "Honda CRF 150L Hitam", "Yamaha Aerox Biru Matte 2021",
  "Honda Beat Street Hitam", "Honda PCX Putih 2023", "Yamaha Lexi Abu-abu",
  "Suzuki Satria FU Biru", "Honda Genio Merah"
];

const generateMockReports = (seedList) => {
  const seed = [...seedList];
  let currentId = 1011;
  for (let i = 0; i < 100; i++) {
    const day = Math.floor(Math.random() * 24) + 1; // 1 to 24
    const dayStr = day.toString().padStart(2, '0');
    const tanggal_lapor = `2026-05-${dayStr}`;
    
    const nama_pelapor = "Jhon Doe";
    const no_hp_pelapor = "08" + Math.floor(100000000 + Math.random() * 900000000).toString();
    const polres_id = Math.floor(Math.random() * 6) + 1; // 1 to 6
    const motor = MOTOR_TYPES[Math.floor(Math.random() * MOTOR_TYPES.length)];
    
    const alamat_tkp = JALAN_NAMES[Math.floor(Math.random() * JALAN_NAMES.length)] + `, Kel. Wua-Wua`;
    const no_mesin = "JM" + Math.floor(100000 + Math.random() * 900000).toString() + "E-" + Math.floor(1000000 + Math.random() * 9000000).toString();
    const no_rangka = "MH1JM" + Math.floor(100000 + Math.random() * 900000).toString() + "GK" + Math.floor(100000 + Math.random() * 900000).toString();
    
    const status = Math.random() > 0.4 ? "Selesai" : "Proses"; // ~60% clearance rate
    
    seed.push({
      id: currentId++,
      nama_pelapor,
      no_hp_pelapor,
      tanggal_lapor,
      alamat_tkp,
      no_mesin,
      no_rangka,
      keterangan: `${motor}, hilang malam hari.`,
      status,
      polres_id,
      created_at: `${tanggal_lapor}T${Math.floor(Math.random() * 24).toString().padStart(2, '0')}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}:00.000Z`
    });
  }
  return seed;
};

export const MOCK_LAPORAN_SEED = generateMockReports(MOCK_LAPORAN_SEED_BASE);

// Initialize database in localStorage if empty
export const initDb = () => {
  const currentReports = JSON.parse(localStorage.getItem("sidac_laporan") || "[]");
  if (!localStorage.getItem("patron_initialized_v2") || currentReports.length < 50) {
    localStorage.setItem("sidac_polres", JSON.stringify(MOCK_POLRES));
    localStorage.setItem("sidac_users", JSON.stringify(MOCK_USERS));
    localStorage.setItem("sidac_laporan", JSON.stringify(MOCK_LAPORAN_SEED));
    localStorage.setItem("patron_initialized_v2", "true");
    console.log("SIDAC-PRO Local Database Initialized & Seeded Successfully with 100+ items.");
  }
};

// CRUD Operations
export const getPolres = () => {
  initDb();
  return JSON.parse(localStorage.getItem("sidac_polres"));
};

export const getReports = () => {
  initDb();
  return JSON.parse(localStorage.getItem("sidac_laporan")) || [];
};

// Check duplicate engine/frame number across all Polres
export const checkDuplicate = (noMesin, noRangka) => {
  const reports = getReports();
  const polresList = getPolres();

  const cleanMesin = noMesin.trim().toLowerCase();
  const cleanRangka = noRangka.trim().toLowerCase();

  const duplicate = reports.find(
    (r) =>
      (r.no_mesin.trim().toLowerCase() === cleanMesin ||
       r.no_rangka.trim().toLowerCase() === cleanRangka)
  );

  if (duplicate) {
    const parentPolres = polresList.find((p) => p.id === duplicate.polres_id);
    return {
      isDuplicate: true,
      polres: parentPolres ? parentPolres.nama : "Polres Lain",
      tanggal_lapor: duplicate.tanggal_lapor,
      nama_pelapor: duplicate.nama_pelapor,
      no_mesin: duplicate.no_mesin,
      no_rangka: duplicate.no_rangka,
    };
  }

  return { isDuplicate: false };
};

// Save a new report
export const addReport = (reportData, loggedInPolresId) => {
  initDb();
  const reports = getReports();

  // Validate duplicate first
  const dupCheck = checkDuplicate(reportData.no_mesin, reportData.no_rangka);
  if (dupCheck.isDuplicate) {
    throw new Error(
      `Nomor Rangka/Mesin ini sudah pernah dilaporkan di ${dupCheck.polres} oleh Pelapor: ${dupCheck.nama_pelapor} pada tanggal ${dupCheck.tanggal_lapor}!`
    );
  }

  // Create new report
  const newId = reports.length > 0 ? Math.max(...reports.map((r) => r.id)) + 1 : 1001;
  const newReport = {
    ...reportData,
    id: newId,
    polres_id: loggedInPolresId,
    status: "Proses", // Default status is always Proses
    created_at: new Date().toISOString()
  };

  reports.unshift(newReport); // Add to the beginning
  localStorage.setItem("sidac_laporan", JSON.stringify(reports));

  return newReport;
};

// Toggle status (DPB <-> Ditemukan)
export const updateReportStatus = (reportId, newStatus) => {
  initDb();
  const reports = getReports();
  const index = reports.findIndex((r) => r.id === reportId);
  
  if (index !== -1) {
    reports[index].status = newStatus;
    localStorage.setItem("sidac_laporan", JSON.stringify(reports));
    return reports[index];
  }
  
  throw new Error("Laporan tidak ditemukan!");
};

// Get metrics and clearance rates per Polres
export const getAnalytics = (timeFilter = 'semua', customStart = null, customEnd = null) => {
  initDb();
  const reports = getReports();
  const polresList = getPolres();

  // 1. Apply Time Filtering
  const filteredReports = reports.filter((r) => {
    if (timeFilter === 'semua') return true;

    const reportDate = new Date(r.tanggal_lapor);
    const today = new Date();
    
    // Set hours to 0 to compare dates only
    today.setHours(0,0,0,0);
    const reportDateTime = reportDate.getTime();

    if (timeFilter === 'hari_ini') {
      const todayStr = new Date().toISOString().split('T')[0];
      return r.tanggal_lapor === todayStr;
    }

    if (timeFilter === 'minggu_ini') {
      const oneWeekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000).getTime();
      return reportDateTime >= oneWeekAgo;
    }

    if (timeFilter === 'bulan_ini') {
      const oneMonthAgo = new Date(today.getFullYear(), today.getMonth() - 1, today.getDate()).getTime();
      return reportDateTime >= oneMonthAgo;
    }

    if (timeFilter.match(/^\d{4}-\d{2}$/) || timeFilter.match(/^\d{4}$/)) {
      return r.tanggal_lapor.startsWith(timeFilter);
    }

    if (timeFilter === 'custom' && customStart && customEnd) {
      const start = new Date(customStart).getTime();
      const end = new Date(customEnd).getTime();
      return reportDateTime >= start && reportDateTime <= end;
    }

    return true;
  });

  // 2. Calculate Global Metrics
  const totalLaporan = filteredReports.length;
  const totalDpb = filteredReports.filter(r => r.status === 'Proses').length;
  const totalDitemukan = filteredReports.filter(r => r.status === 'Selesai').length;
  const clearanceRateGlobal = totalLaporan > 0 ? Math.round((totalDitemukan / totalLaporan) * 100) : 0;

  // 3. Hotspot Leaderboard Data (grouped by Polres)
  const polresStats = polresList.map((p) => {
    const polresReports = filteredReports.filter(r => r.polres_id === p.id);
    const count = polresReports.length;
    const dpb = polresReports.filter(r => r.status === 'Proses').length;
    const ditemukan = polresReports.filter(r => r.status === 'Selesai').length;
    const clearanceRate = count > 0 ? Math.round((ditemukan / count) * 100) : 0;

    return {
      id: p.id,
      nama: p.nama,
      kode: p.kode_wilayah,
      count,
      dpb,
      ditemukan,
      clearanceRate,
      lat: p.lat,
      lng: p.lng
    };
  });

  // Sort Leaderboard: highest count first
  const leaderboard = [...polresStats].sort((a, b) => b.count - a.count);

  return {
    totalLaporan,
    totalDpb,
    totalDitemukan,
    clearanceRateGlobal,
    leaderboard, // Sorted desc by report count
    polresStats,  // All details
    filteredReports
  };
};

// Get metrics specific to one Polres
export const getAnalyticsByPolres = (timeFilter, polresId) => {
  const globalAnalytics = getAnalytics(timeFilter);
  const localReports = globalAnalytics.filteredReports.filter(r => r.polres_id === polresId);
  
  const totalLaporan = localReports.length;
  const totalDpb = localReports.filter(r => r.status === 'Proses').length;
  const totalDitemukan = localReports.filter(r => r.status === 'Selesai').length;
  const clearanceRate = totalLaporan > 0 ? Math.round((totalDitemukan / totalLaporan) * 100) : 0;
  
  return {
    totalLaporan,
    totalDpb,
    totalDitemukan,
    clearanceRate,
    filteredReports: localReports
  };
};
