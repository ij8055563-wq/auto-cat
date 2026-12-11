/* =====================================================================
   Localized guide batch 2 — ten more pages on top of the eighteen.

     1. /id/guides/solana-rugpull-check.html      Indonesian, rug check
     2. /id/guides/solana-bundle-wallet-check.html Indonesian, bundle check
     3-10. /ko/ /ja/ /zh/ /fr/ /es/ /de/ /pt/ /tr/
           guides/solana-honeypot-check.html      honeypot check, 8 languages

   Why this shape: the two existing topics now exist in ten languages,
   and the third exists in the eight that carry the most traffic for it.
   Every page declares hreflang only for the languages that actually have
   that topic, so no alternate points at a 404.

   Copy is written in each language. Same rules as batch 1: free public
   data only, no wallet, no profit promise, and a closing paragraph on
   what the check cannot prove.
   ===================================================================== */
"use strict";

/* ---------------- Indonesian interface strings ---------------- */
const UI_ID = {
  htmlLang: "id",
  locale: "id_ID",
  label: "Bahasa Indonesia",
  nav: ["Terminal", "Alat mudah", "Pemindaian token", "Perbandingan", "Panduan", "Glosarium", "Privasi"],
  crumbGuides: "Panduan",
  meta: (d) => `Terbit ${d} · meja riset AutoCat · hanya data publik gratis · tanpa wallet, tanpa pendaftaran`,
  shortAnswer: "Jawaban singkat",
  fiveMin: "Sekitar lima menit, tanpa perlu memasang apa pun.",
  ctaPrimary: "Buka terminal 176 alat gratis →",
  ctaScans: "Pemindaian token langsung →",
  ctaTg: "26 perintah di Telegram ↗",
  faqTitle: (t) => `${t}: pertanyaan yang sering muncul`,
  ctaRun: "Jalankan pemeriksaan gratis →",
  ctaAll: "Lihat semua panduan bahasa Inggris →",
  readNext: "Baca berikutnya",
  langHead: "Baca dalam bahasa lain",
  sameLang: "Panduan lain dalam bahasa yang sama",
  allInLang: "Hub panduan bahasa Inggris",
  ftK: "⚡ Fast Trade &amp; Snipe",
  ftSub: "Sudah baca panduannya, eksekusi di desk yang biasa Anda pakai.",
  ftTag: "Referral",
  ftNote: "Tautan referral · biaya Anda tidak berubah, dan hasilnya menjaga AutoCat tetap gratis.",
  ftFootK: "⚡ Fast Trade &amp; Snipe",
  stripHead: "autocat · terminal gratis · yang diperiksa sebelum transaksi",
  strip: [
    ["Koneksi wallet", "tidak diminta", "ok"],
    ["Akun / pendaftaran", "tidak diminta", "ok"],
    ["Risiko kontrak", "skor RugCheck + penanda", ""],
    ["Wallet bundel dan sniper", "X-ray bundel + jejak dana", ""],
    ["Kedalaman pool untuk jual Anda", "tangga kedalaman + slippage", ""],
    ["Eksekusi order di AutoCat", "tidak ada — hanya baca", "off"]
  ],
  disclaimer: (d) => `<b>Bukan saran investasi.</b> Artikel ini bersifat edukasi dan hanya membaca data publik gratis. Tidak ada ajakan membeli, menjual, atau menyimpan aset, dan tulisan ini tidak bisa melihat kesepakatan di luar rantai, unlock di masa depan, atau niat siapa pun. Aset kripto sangat volatil dan Anda bisa kehilangan seluruh modal. Angka di artikel adalah contoh dan diperiksa pada ${d}; periksa sendiri mint dan pool sebelum bertindak.`,
  foot: ["Terminal", "Pemindaian token", "Perbandingan", "Panduan", "Glosarium", "Perpustakaan riset", "Privasi", "Ketentuan", "Whitepaper"]
};

const GUIDES_INTL2 = [
  /* ==================================================================
     19 · Indonesian — rug check
     ================================================================== */
  {
    lang: "id",
    slug: "solana-rugpull-check",
    title: "Cara Cek Rug Pull Solana Sebelum Membeli Token",
    desc: "Urutan memeriksa izin mint dan freeze, likuiditas serta LP, konsentrasi holder dan kemampuan menjual — semuanya dengan data publik gratis, beserta batasnya.",
    keywords: "cek rug pull solana, cara cek token solana, rugcheck solana, izin mint, lp burn, token scam solana, honeypot solana",
    eyebrow: "Panduan 01 · Pemeriksaan sebelum beli",
    h1: "Cara cek rug pull Solana sebelum membeli",
    lede: "Rug pull bukan satu kejadian, melainkan kumpulan cara: menarik likuiditas, mencetak pasokan baru, membekukan akun penjual, atau membiarkan pemegang awal menjual diam-diam. Tempat memeriksanya berbeda untuk masing-masing, dan urutannya menentukan apakah Anda menemukannya sebelum atau sesudah membeli.",
    badges: ["4 pemeriksaan", "176 alat · gratis", "Data publik", "Tanpa wallet"],
    quick: {
      head: "Kalau hanya satu yang dicek, periksa izin mint dan freeze",
      lines: [
        "<b>Izin mint</b> memungkinkan tim mencetak pasokan baru kapan saja, bahkan setelah LP dibakar. Kalau izin ini masih hidup, pemeriksaan lain hampir tidak berarti.",
        "<b>Izin freeze</b> memungkinkan tim mengunci akun Anda sehingga tidak bisa menjual. Ini bahaya yang paling sering diabaikan pembeli.",
        "<b>LP harus dibakar atau dikunci</b> oleh program dengan tanggal jelas. LP di dompet pribadi bukan jaminan apa pun.",
        "<b>Terakhir, pastikan bisa menjual</b>: simulasi jual dan satu putaran kecil adalah satu-satunya bukti yang tidak bisa digantikan oleh daftar izin.",
      ],
    },
    sections: [
      {
        h2: "Rug pull bukan satu peristiwa",
        blocks: [
          { p: "Orang mengingat rug pull sebagai satu gambar: grafik jatuh vertikal dan likuiditas hilang. Di Solana ada beberapa cara berbeda, dan masing-masing meninggalkan jejak yang berbeda di rantai." },
          { ul: [
            "<b>Menarik likuiditas</b> — pemegang LP mengambil isi pool. Cara tertua, dan tidak mungkin kalau LP sudah dibakar.",
            "<b>Mencetak pasokan</b> — izin mint yang hidup memungkinkan mencetak token baru lalu menjualnya ke pool.",
            "<b>Membekukan akun</b> — izin freeze mengunci akun pemegang sehingga tidak bisa mengirim token.",
            "<b>Honeypot</b> — transfer hook atau biaya transfer membuat penjualan gagal, sementara pembelian berhasil.",
            "<b>Dumping pemegang awal</b> — tidak ada manipulasi teknis, tetapi pasokan besar ada di satu tangan yang menjual lebih dulu.",
          ] },
          { note: "Kalau kelima cara ini tidak dibedakan, pemeriksaan berhenti di tempat yang salah. Token dengan LP dibakar tetapi izin mint hidup adalah kasus yang sangat umum." },
        ],
      },
      {
        h2: "Pemeriksaan 1 — izin mint dan freeze",
        blocks: [
          { p: "Buka akun mint di explorer. Ada dua nilai yang harus dibaca: mint authority dan freeze authority. Keduanya sebaiknya kosong (revoked). Kalau salah satu masih hidup, tim masih bisa mengubah pasokan atau mengunci akun Anda." },
          { table: { head: ["Status izin", "Yang bisa dilakukan tim", "Penilaian"], rows: [
            ["Keduanya kosong", "Tidak bisa menyentuh pasokan atau akun", "Lolos garis dasar"],
            ["Hanya mint", "Mencetak pasokan dan menjualnya", "Risiko tinggi — kurangi atau lewati"],
            ["Hanya freeze", "Mengunci akun Anda saat Anda menjual", "Risiko tinggi, terutama Token-2022"],
            ["Keduanya hidup", "Keduanya bisa dilakukan", "Tidak ada alasan masuk tanpa pemeriksaan lain"],
          ] } },
          { p: "Untuk mint Token-2022, daftar ekstensi menambah tiga kemungkinan lagi: permanent delegate, transfer hook, dan biaya transfer. Ketiganya bisa memblokir penjualan tanpa izin freeze sama sekali." },
        ],
      },
      {
        h2: "Pemeriksaan 2 — likuiditas dan LP",
        blocks: [
          { p: "Temukan pool tempat perdagangan sebenarnya terjadi. Kalau token punya beberapa pool, yang paling dalam adalah acuannya; sering kali hanya pool kecil yang LP-nya dibakar." },
          { ul: [
            "<b>Burn</b> — token LP dikirim ke alamat tanpa kunci, jadi pool tidak bisa ditarik. Ini yang paling kuat.",
            "<b>Lock</b> — program menahan LP sampai tanggal tertentu. Tanggal dan kemungkinan pelepasan lebih awal adalah seluruh ceritanya.",
            "<b>Dompet pribadi</b> — tidak ada jaminan; pool bisa hilang dalam satu transaksi.",
          ] },
          { p: "Perhatikan juga izin mint dari mint LP. Kalau pasokan LP sudah nol tetapi izinnya masih hidup, likuiditas baru bisa dicetak dan komposisi pool berubah. Burn yang bisa dicetak ulang bukan burn." },
        ],
      },
      {
        h2: "Pemeriksaan 3 — distribusi dan pasokan pemegang awal",
        blocks: [
          { p: "Jumlah holder bukan ukuran keamanan. Satu wallet bisa memegang sebagian besar pasokan sementara daftar holder berisi ratusan alamat. Yang perlu dibaca adalah pangsa dari wallet terbesar setelah pool dikeluarkan, dan sisa pasokan dari wallet yang membeli di slot peluncuran." },
          { p: "Wallet yang didanai dari sumber yang sama, membeli dengan jumlah hampir identik, pada slot yang sama, adalah satu tangan. Peta klaster menunjukkan hal ini lebih cepat daripada tabel, dan pasokan gabungannya biasanya jauh lebih besar daripada holder terbesar." },
          { fine: "Bandingkan pasokan itu dengan kedalaman pool. Wallet dengan 5% pasokan di pool $30 ribu adalah sebagian besar sisi jual; di pool $500 ribu, hal yang sama bisa diserap." },
        ],
      },
      {
        h2: "Pemeriksaan 4 — bisakah Anda menjual",
        blocks: [
          { p: "Bagian paling kejam dari rug pull bukan harga, tetapi pintu keluar. Ada token yang bisa dibeli tanpa masalah dan gagal dijual. Di situ harga di grafik tidak berarti apa-apa." },
          { ol: [
            "Jalankan simulasi jual dengan ukuran Anda terhadap pool terdalam.",
            "Baca daftar ekstensi Token-2022: hook, biaya, dan delegate.",
            "Periksa apakah izin freeze masih hidup, lalu anggap akun Anda bisa dibekukan kapan saja.",
            "Kalau masih ingin masuk, beli jumlah kecil dan jual segera. Baca error transaksi kalau gagal.",
          ] },
          { warn: "Token yang simulasi jualnya gagal tidak layak dibeli, seberapa bagus pun grafiknya. Kegagalan itu sudah merupakan jawabannya." },
        ],
      },
      {
        h2: "Apa yang tidak bisa dibuktikan oleh pemeriksaan ini",
        blocks: [
          { p: "Izin kosong dan LP dibakar tidak menjamin harga naik. Pemeriksaan hanya mengurangi jalur bagi tim untuk mengambil uang Anda secara langsung; permintaan pasar adalah hal lain." },
          { p: "Janji di luar rantai juga tidak terlihat: rencana listing, perjanjian dengan market maker, niat wallet besar. Tidak satu pun tercatat di rantai, dan tidak ada alat yang bisa membacanya." },
          { warn: "Pemeriksaan adalah potret satu menit. Izin bisa dicabut malam ini, pasokan bisa dijual besok pagi. Baca ulang sebelum menambah posisi, bukan hanya sebelum membeli." },
        ],
      },
    ],
    howto: {
      name: "Urutan pemeriksaan rug pull dalam lima menit",
      description: "Mulai dari izin mint, lalu likuiditas, distribusi, dan kemampuan menjual. Catat risiko yang tersisa dalam angka.",
      totalTime: "PT5M",
      supply: "Alamat mint",
      steps: [
        { name: "Baca dua izin di akun mint", text: "Buka mint di explorer dan pastikan mint authority serta freeze authority kosong. Kalau salah satu hidup, risiko yang tersisa besar dan sisa pemeriksaan menjadi kurang relevan." },
        { name: "Temukan pool yang benar-benar dipakai", text: "Kalau ada beberapa pool, pakai yang paling dalam. Pool kecil sering menjadi satu-satunya yang LP-nya dibakar, dan itu menyesatkan." },
        { name: "Periksa burn atau lock pada LP", text: "Bandingkan pasokan mint LP dengan saldo alamat bakar, atau baca tanggal lock kalau LP ditahan program. Periksa juga apakah mint LP masih bisa mencetak." },
        { name: "Baca distribusi pasokan", text: "Lihat pangsa wallet terbesar setelah pool dikeluarkan, lalu sisa pasokan dari pembeli slot awal. Itu dinding jual di atas harga masuk Anda." },
        { name: "Uji pintu keluar", text: "Simulasikan penjualan sebesar posisi Anda. Kalau hasilnya jauh di bawah kutipan, keluar secara ekonomi sudah tidak ada." },
        { name: "Tulis risiko yang tersisa", text: "Setelah semua pemeriksaan, catat apa yang masih tersisa: pasokan pemegang awal, pool tipis, saldo deployer. Tentukan ukuran posisi dari daftar itu, bukan dari grafik." },
      ],
    },
    toolsHead: "Empat layar gratis untuk pemeriksaan yang sama",
    toolsIntro: "Tanpa wallet dan tanpa pendaftaran, AutoCat menampilkan data publik yang sama yang Anda baca manual di explorer.",
    tools: [
      ["Panel RugCheck", "Izin mint dan freeze, status LP, dan konsentrasi holder dalam satu tampilan.", "/#scanPanel"],
      ["X-ray bundel", "Mengelompokkan pembeli awal menurut sumber dana dan slot, lalu menghitung sisa pasokan mereka.", "/#bubblePanel"],
      ["Simulator dampak jual", "Harga rata-rata dan biaya yang akan diterima penjualan Anda di pool itu.", "/#whale-cluster"],
      ["Pemindaian token langsung", "289 contoh nyata, supaya Anda tahu seperti apa laporan yang buruk.", "/scan/"],
    ],
    faq: [
      ["Apakah token dengan izin dicabut selalu aman?", "Tidak. Izin kosong hanya berarti tim tidak bisa mencetak pasokan atau membekukan akun. Pasokan bisa tetap terkonsentrasi di beberapa wallet, pool bisa dimiliki satu alamat, dan Token-2022 bisa membawa permanent delegate atau transfer hook. Keamanan adalah kumpulan pembacaan, bukan satu status."],
      ["Kenapa LP yang dibakar masih bisa berbahaya?", "Karena yang dibakar adalah klaim atas pool saat itu. Kalau mint LP masih bisa mencetak, likuiditas baru bisa ditambahkan dan komposisi pool berubah; kalau program pool bisa di-upgrade, aturannya bisa berubah. Burn menghapus satu jalur, bukan semua."],
      ["Bagaimana cara cepat tahu sebuah token adalah honeypot?", "Baca izin dan ekstensi terlebih dahulu: freeze authority, transfer hook, biaya transfer mendekati maksimum, atau permanent delegate. Lalu simulasikan penjualan Anda. Kalau Anda tetap ingin masuk, lakukan putaran kecil beli-jual; hanya itu yang menguji transfer keluar yang sebenarnya."],
      ["Apakah jumlah holder yang banyak berarti token sehat?", "Tidak. Satu posisi bisa dipecah ke banyak wallet dalam satu slot, sehingga daftar holder terlihat lebar sementara satu kelompok menguasai pasokan. Yang menentukan adalah siapa yang bisa menjual dan seberapa dalam pool-nya, bukan berapa alamat yang ada."],
      ["Apakah saya harus menghubungkan wallet untuk mengecek token?", "Tidak. AutoCat hanya membaca data publik: Anda tempel alamat mint lalu melihat hasilnya. Tidak ada wallet yang dihubungkan, tidak ada pendaftaran atau email, dan seed phrase atau private key tidak pernah diminta. Karena tidak ada yang ditandatangani, transaksi tidak bisa terkirim dari wallet Anda, bahkan karena salah pencet."],
      ["Apakah benar-benar gratis? Perlu kartu, uji coba, atau API key?", "Gratis. 176 alat berjalan tanpa pembayaran, tidak ada API berbayar di belakangnya, tidak perlu kartu atau masa uji coba, dan tidak perlu API key. Datanya dari sumber publik gratis (Solana RPC, RugCheck, DexScreener, Jupiter, GeckoTerminal); kalau feed gratis tidak menjawab, kartu menulis datanya belum ada, bukan menebak angka."],
      ["Bisa dipakai di browser HP? Harus pasang aplikasi?", "Tidak perlu memasang aplikasi: autocatsol.com langsung terbuka di Chrome atau Safari HP, dan membaca panduan serta mengecek alamat mint bisa dilakukan di situ. Pemindaian berat, misalnya peta klaster banyak wallet, lebih lambat di HP dan bisa berhenti saat feed gratis kena batas; halaman akan memberi tahu, coba lagi atau pakai komputer."]
    ],
  },

  /* ==================================================================
     20 · Indonesian — bundle wallet check
     ================================================================== */
  {
    lang: "id",
    slug: "solana-bundle-wallet-check",
    title: "Cek Wallet Bundel Solana Saat Peluncuran Token",
    desc: "Wallet yang membeli di slot yang sama, didanai dari satu sumber, dengan jumlah hampir sama, biasanya satu tangan. Cara menemukannya dan sisa pasokannya.",
    keywords: "wallet bundel solana, cek bundle token, sniper wallet, peluncuran token solana, klaster wallet, pasokan insider",
    eyebrow: "Panduan 02 · Forensik peluncuran",
    h1: "Cek wallet bundel Solana saat peluncuran",
    lede: "Bundel adalah cara tim peluncuran mengambil sebagian besar token tanpa ada satu wallet yang terlihat besar. Ini tidak ilegal dan tidak selalu penipuan, tetapi hampir selalu tidak terlihat di grafik harga. Panduan ini adalah urutan membaca sinyalnya dan apa yang masing-masing sinyal tidak bisa buktikan.",
    badges: ["6 sinyal", "176 alat · gratis", "Data publik", "Tanpa wallet"],
    quick: {
      head: "Kalau hanya satu yang dicek, lihat siapa yang membayar biaya transaksi",
      lines: [
        "<b>Bundel</b> adalah pembelian terkoordinasi yang dipecah ke banyak wallet, biasanya di slot peluncuran, jadi daftar holder terlihat sehat sementara satu tangan menguasai pasokan.",
        "<b>Sniper</b> adalah satu bot yang membeli lebih awal. Itu normal. Bundel adalah ide yang sama dalam skala besar.",
        "<b>Petunjuk termurah</b> adalah pembayar biaya pertama dari setiap wallet awal. Wallet yang didanai dari satu alamat dalam satu batch dibuat oleh satu orang.",
        "<b>Angka yang penting</b> bukan berapa wallet yang dibundel, tetapi berapa banyak pasokan itu yang <em>masih dipegang</em>.",
      ],
    },
    sections: [
      {
        h2: "Apa itu bundel, dan apa yang bukan",
        blocks: [
          { p: "Solana mengonfirmasi pool baru dan mengizinkan siapa pun bertransaksi di slot yang sama, sekitar 400 milidetik. Tim peluncuran bisa menyiapkan dua puluh transaksi beli yang sudah ditandatangani dan mengirimnya bersamaan, sehingga semuanya masuk di slot pertama." },
          { p: "Di rantai, ini terlihat seperti dua puluh pembeli terpisah yang kebetulan datang lebih awal. Dalam praktiknya satu posisi yang dipecah dua puluh cara. Ada tiga hal berbeda yang disebut bundling dan risikonya tidak sama." },
          { ul: [
            "<b>Sniper</b> — satu wallet, biasanya bot, membeli di slot pertama dan menjual di gelombang pertama.",
            "<b>Bundel</b> — banyak wallet membeli dalam satu transaksi atau satu slot, didanai dari satu sumber.",
            "<b>Klaster</b> — wallet yang tidak satu transaksi tetapi didanai, diperdagangkan, atau ditarik bersamaan dalam hitungan jam.",
          ] },
          { note: "Tidak satu pun membuktikan niat. Tim membundel untuk mencegah sniper memakan candle pertama, dan itu alasan yang sah. Yang dijamin bundel adalah pasokan berada di tangan orang yang membayar sebagian kecil dari harga Anda." },
        ],
      },
      {
        h2: "Sinyal 1 dan 2 — slot yang sama dan satu pembayar biaya",
        blocks: [
          { p: "Buka daftar transaksi token dan urutkan menurut waktu. Kalau selusin wallet membeli di slot transaksi pertama pool, mereka ditandatangani lebih dulu dan dikirim bersamaan. Itu bundel, dengan sangat sedikit pengecualian." },
          { p: "Setiap wallet butuh SOL untuk biaya. Wallet bundel biasanya dibuat dalam satu batch dari satu sumber beberapa menit sebelum peluncuran. Membaca pembayar biaya pertama dari transaksi paling awal setiap holder awal akan menunjukkan batangnya." },
          { fine: "Ini sinyal tunggal terkuat, karena pendanaan mahal untuk disembunyikan dalam skala. Tim yang ingin setiap wallet terlihat mandiri harus mendanai masing-masing dari sumber berbeda, waktu berbeda, jumlah berbeda — dan sebagian besar tidak melakukannya." },
        ],
      },
      {
        h2: "Sinyal 3 dan 4 — jumlah yang sama dan jaringan insider",
        blocks: [
          { p: "Holder organik membeli ukuran berbeda pada waktu berbeda, karena mereka orang dengan anggaran berbeda. Wallet bundel didanai dengan jumlah yang sama dan membeli ukuran yang sama. Deretan wallet yang memegang 1,86%, 1,87%, 1,88% adalah tanda tangan, bukan kebetulan." },
          { table: { head: ["Pola holder", "Artinya biasanya", "Keyakinan"], rows: [
            ["Ukuran dalam 1–2% satu sama lain, berdekatan waktunya", "Satu pemberi dana, satu ukuran beli", "Tinggi"],
            ["Angka bulat pasokan (1.000.000 tepat)", "Pembelian skrip, bukan manusia", "Tinggi"],
            ["Ukuran sangat berbeda, tersebar berjam-jam", "Organik, atau klaster yang sabar", "Rendah"],
            ["Satu wallet besar plus banyak wallet debu", "Airdrop atau dusting, bukan bundel", "Sedang"],
          ] } },
          { p: "Laporan seperti RugCheck juga membangun jaringan transfer antar holder teratas dan menampilkan jumlah awal serta sisa kepemilikan. Selisih keduanya adalah angka paling berguna di seluruh laporan: jaringan yang mengambil 9% dan sekarang memegang 0,4% sudah keluar; yang masih memegang 8,6% adalah dinding di atas harga masuk Anda." },
        ],
      },
      {
        h2: "Sinyal 5 dan 6 — kapan penjualan pertama dan biaya keluar",
        blocks: [
          { p: "Bundel tidak harus langsung menjual. Pola yang merugikan pembeli adalah bundel yang bertahan melewati kenaikan pertama, membiarkan uang organik menaikkan harga, lalu mulai menjual di gelombang kedua. Periksa sisi penjual, bukan hanya sisi pembeli: untuk setiap wallet awal, buka transaksi terbarunya dan lihat apakah sudah menjual dan pada harga berapa." },
          { p: "Sinyal terakhir bukan tentang bundel: apakah Anda bisa keluar kalau mau. Dua angka menentukan itu — pangsa lima holder teratas tanpa pool, dan kedalaman pool dibanding ukuran keluar Anda." },
          { ul: [
            "<b>Holder teratas di bawah sekitar 20–25%</b> dan likuiditas sekitar 5% dari kapitalisasi pasar adalah struktur yang wajar.",
            "<b>Holder teratas di atas 50%</b> dengan pool tipis berarti Anda adalah pembeli terakhir dalam antrean.",
            "<b>Ukuran keluar Anda di bawah 1% kedalaman pool</b> berarti penjualan tidak akan mengguncang harga. Di atas 5%, harga bergerak sebelum Anda selesai.",
          ] },
        ],
      },
      {
        h2: "Apa yang tidak bisa dibuktikan sinyal ini",
        blocks: [
          { p: "Atribusi. Pendanaan bersama adalah bukti kuat koordinasi, bukan bukti identitas. Orang yang sama juga bisa mendanai dua puluh wallet melalui dua puluh hop." },
          { p: "Pemisahan yang sabar. Tim bisa membeli dari wallet yang didanai berminggu-minggu sebelumnya, selama sepuluh menit, tanpa ledakan slot yang sama. Tidak ada data publik yang menangkapnya dengan andal." },
          { warn: "Gunakan sinyal ini sebagai filter, bukan putusan. Kalau jejak pendanaan jelas dan sisa pasokan insider masih besar, membeli adalah taruhan bahwa kelompok itu akan sabar. Kadang itu menguntungkan; tetap saja itu taruhan." },
        ],
      },
    ],
    howto: {
      name: "Cara memeriksa bundel pada token Solana",
      description: "Enam pemeriksaan, dari yang termurah, memakai data publik gratis dan tanpa koneksi wallet.",
      totalTime: "PT5M",
      supply: "Alamat mint",
      steps: [
        { name: "Tempel alamat mint", text: "Buka AutoCat dengan alamat kontrak. Kartu pemindaian mengembalikan risiko kontrak, konsentrasi holder, dan X-ray bundel untuk mint itu." },
        { name: "Baca slot pertama", text: "Di X-ray bundel, lihat berapa banyak pembelian masuk di slot pertama pool. Ledakan wallet dalam satu slot berarti bundel." },
        { name: "Lacak pembayar biaya", text: "Lihat jejak pendanaan: alamat mana yang membayar biaya wallet tersebut. Satu pemberi dana berarti satu tangan." },
        { name: "Bandingkan ukuran", text: "Periksa apakah wallet awal memegang jumlah yang hampir sama. Ukuran sama plus pemberi dana bersama sudah cukup untuk bertindak." },
        { name: "Baca sisa pasokan insider", text: "Bandingkan jumlah awal dengan kepemilikan sekarang. Sisa itulah dinding di atas harga masuk Anda." },
        { name: "Periksa keluar", text: "Bandingkan ukuran yang Anda rencanakan dengan kedalaman sisi jual. Kalau separuhnya tidak bisa dijual dalam satu order, kurangi ukuran atau lewati." },
      ],
    },
    toolsHead: "Empat layar untuk pemeriksaan yang sama",
    toolsIntro: "Satu pertanyaan, empat jawaban terbuka, tanpa wallet dan tanpa pendaftaran.",
    tools: [
      ["X-ray bundel", "Mengelompokkan pembeli pertama menurut slot dan sumber dana, lalu menunjukkan sisa pasokan kelompok.", "/#bubblePanel"],
      ["Jejak dana", "Mengikuti pembayar biaya pertama sampai ke wallet asal, sehingga sebuah klaster punya nama.", "/#scanPanel"],
      ["Peta klaster", "Menggambar hubungan antar wallet teratas sehingga sebuah cincin langsung terlihat.", "/#whale-cluster"],
      ["Simulator dampak", "Menghitung seberapa jauh harga turun kalau pangsa kelompok dijual dalam satu penjualan.", "/#whale-cluster"],
    ],
    faq: [
      ["Bagaimana menemukan wallet bundel pada token Solana?", "Baca tiga hal bersamaan: wallet yang membeli di slot transaksi pertama, wallet yang pembayar biaya pertamanya sama, dan wallet dengan ukuran pembelian identik. Dua dari tiga sudah cukup untuk menyimpulkan; satu saja hanya petunjuk."],
      ["Apakah bundling itu ilegal?", "Tidak. Membeli begitu likuiditas terbentuk adalah praktik pasar yang umum dan sebagian besar launchpad mengizinkannya. Masalahnya biasanya pada platform yang membocorkan alamat mint sebelum peluncuran. Bagi pembeli, pertanyaannya bukan legalitas tetapi paparan."],
      ["Haruskah saya menghindari bundel yang masih memegang pasokannya?", "Tidak ada jawaban tunggal, ada angka. Sisa 5% dan pool bisa menyerapnya: dapat diterima. Sisa 20% di pool tipis: grafik akan rusak. Refleks yang benar adalah memasukkan angka itu ke simulator sebelum membeli, bukan memutuskan dengan perasaan."],
      ["Apakah banyak garis di peta berarti buruk?", "Tidak. Wallet bursa, bridge, dan alat peluncuran menghubungkan ribuan wallet yang tidak berkaitan, jadi garis menumpuk. Yang penting adalah wallet yang terhubung melalui transfer langsung, membeli jumlah sama, di slot sama. Lihat jenis garisnya, bukan jumlahnya."],
    ],
  },

  /* ==================================================================
     21 · Korean — honeypot check
     ================================================================== */
  {
    lang: "ko",
    slug: "solana-honeypot-check",
    title: "솔라나 허니팟 확인법: 살 수는 있는데 팔 수 없는 토큰",
    desc: "허니팟은 매수는 되고 매도가 막힌 토큰입니다. 솔라나의 네 가지 차단 장치, 무료로 확인하는 순서, 그리고 필드로는 대신할 수 없는 한 번의 매도 테스트.",
    keywords: "솔라나 허니팟 확인, 토큰 매도 안됨, 허니팟 토큰 구별, 프리즈 권한 매도, 전송 훅, 솔라나 매도 실패",
    eyebrow: "가이드 03 · 출구 위험",
    h1: "솔라나 토큰, 허니팟인지 어떻게 확인할까",
    lede: "허니팟은 매수는 받아주고 매도는 거부하는 토큰입니다. 솔라나에는 숨은 컨트랙트 로직이 없고, 차단은 언제나 몇 가지 권한 중 하나로 만들어집니다. 그래서 확인은 '어떤 필드를 읽을지'와 '필드가 대신할 수 없는 한 번의 매도'로 끝납니다.",
    badges: ["4가지 장치", "176개 도구 · 무료", "공개 데이터", "지갑 없음"],
    quick: {
      head: "하나만 본다면, 매도가 가능한지 보세요",
      lines: [
        "<b>프리즈 권한이 가장 고전적인 차단</b>입니다. 계정을 얼리면 전송이 실패합니다.",
        "<b>Token-2022는 세 가지를 더합니다</b>: 전송 훅, 거의 최대치인 전송 수수료, 영구 위임자.",
        "<b>매수가 된다는 것은 아무것도 증명하지 않습니다.</b> 함정은 반대편에 있습니다.",
        "<b>확실한 증거는 매도뿐</b>입니다. 시뮬레이션하고, 그래도 들어가려면 소액으로 왕복해 보세요.",
      ],
    },
    sections: [
      {
        h2: "허니팟은 어떻게 만들어지나",
        blocks: [
          { p: "허니팟은 들어오는 전송은 되고 나가는 전송은 안 되거나, 비용이 너무 커서 매도가 무의미한 토큰입니다. 차트는 살아 있어 보입니다. 매수가 들어오고 가격이 조금씩 오르고 홀더가 늘어납니다. 나가려는 순간까지 아무것도 고장 나 보이지 않습니다." },
          { p: "다른 체인에서는 토큰 컨트랙트 안의 숨은 코드가 보통입니다. 솔라나의 표준 토큰 프로그램에는 그런 분기가 없어서, 허니팟은 이미 존재하는 권한으로 만들어야 합니다." },
          { note: "이 점이 유리합니다. 권한은 매수 전에 읽을 수 있고, 감사 보고서를 믿을 필요도 없습니다. 불리한 점은 확인이 '체크리스트'라는 것이고, 그래서 순서를 정해 두지 않으면 흥분한 순간에 한 단계가 빠집니다." },
        ],
      },
      {
        h2: "네 가지 장치",
        blocks: [
          { table: { head: ["장치", "매도를 막는 방식", "어디서 보나"], rows: [
            ["프리즈 권한", "내 토큰 계정을 얼려 전송 불가", "민트 계정의 freeze authority"],
            ["전송 훅", "프로그램이 전송을 거부", "Token-2022 확장 목록과 훅 프로그램"],
            ["전송 수수료", "매도 금액의 대부분을 수수료로 차감", "확장 목록과 수수료 권한"],
            ["영구 위임자", "위임자가 계정을 비우거나 소각", "확장 목록"],
          ] } },
          { p: "다섯 번째 경우는 장치가 아닙니다. 풀이 너무 얇아서 매도할 가격이 없는 경우입니다. 민트에는 아무 문제가 없고, 어떤 권한 검사도 잡지 못하지만 결과는 같습니다. 그래서 이 가이드에서 깊이는 별도 주제가 아닙니다." },
        ],
      },
      {
        h2: "필드가 증명하는 것과 매도가 증명하는 것",
        blocks: [
          { p: "권한 목록은 '무엇이 매도를 막을 수 있는지' 알려줍니다. 매도만이 '무엇이 실제로 막는지' 알려줍니다. 차이가 중요한 이유는 프리즈 권한이 나중에 선택적으로 쓰일 수 있고, 훅이 특정 지갑에서만 발동할 수 있고, 수수료 권한이 매수 후에 인상될 수 있기 때문입니다." },
          { ol: [
            "권한을 읽습니다. 민트·프리즈 권한, 그리고 Token-2022 확장.",
            "풀을 읽습니다. 깊이와 LP 소유자.",
            "내 크기로 매도를 시뮬레이션합니다. 체결가가 견적의 일부라면 출구는 이미 없습니다.",
            "소액으로 왕복합니다. 매도가 실패하면 익스플로러에서 오류를 먼저 읽습니다.",
          ] },
          { fine: "왕복 비용은 수수료 두 번과 약간의 슬리피지입니다. 컨트랙트를 완전히 이해하지 못한 토큰에서 쓸 수 있는 가장 싼 감사입니다." },
        ],
      },
      {
        h2: "실패한 매도 읽는 법",
        blocks: [
          { p: "매도가 실패하면 트랜잭션의 오류가 거부한 프로그램을 알려줍니다. 얼린 계정의 토큰 프로그램 오류는 프리즈, 훅 프로그램의 커스텀 오류는 훅, 슬리피지 오류는 허니팟이 아니라 가격이 이미 움직인 경우입니다." },
          { ul: [
            "<b>계정이 얼려짐</b> — 프리즈 권한이 작동했거나, 생성 시 기본 상태가 frozen인 확장입니다.",
            "<b>알 수 없는 프로그램의 커스텀 오류</b> — 전송 훅일 가능성이 큽니다. 확장 목록에서 프로그램 주소와 업그레이드 권한을 확인합니다.",
            "<b>수수료가 금액을 초과</b> — Token-2022 전송 수수료가 매도 대금을 가져갑니다.",
            "<b>슬리피지 초과</b> — 허니팟이 아닙니다. 풀이 움직였고, 더 나쁜 가격이면 체결됐을 거래입니다.",
          ] },
        ],
      },
      {
        h2: "깨끗한 확인이 보장하지 않는 것",
        blocks: [
          { p: "내일도 팔 수 있다는 보장이 없습니다. 수수료 권한이 수수료를 올릴 수 있고, 훅 프로그램이 업그레이드될 수 있고, 프리즈 권한이 특정 지갑을 나중에 얼릴 수 있습니다. 안전한 판단은 성공한 매도 한 번이 아니라 현재의 권한 목록입니다." },
          { p: "토큰의 가치도 증명하지 않습니다. 모든 권한이 해제되고 시뮬레이션 매도가 깨끗한 토큰도, 보유하는 동안 가격이 떨어질 수 있습니다. 허니팟은 여러 실패 방식 중 하나입니다." },
          { warn: "프리즈 권한이 살아 있는데 매수만 홍보하는 토큰은 선의를 가정할 이유가 없습니다. 의도는 좋을 수 있지만 권한은 아닙니다." },
        ],
      },
    ],
    howto: {
      name: "솔라나 토큰 허니팟 5분 확인",
      description: "권한에서 시작해 풀, 시뮬레이션, 왕복 테스트 순으로 확인합니다. 마지막 단계만 돈이 듭니다.",
      totalTime: "PT5M",
      supply: "민트 주소",
      steps: [
        { name: "민트의 프리즈 권한을 읽습니다", text: "익스플로러에서 민트를 열고 freeze authority가 비어 있는지 확인합니다. 살아 있으면 언제든 매도가 막힐 수 있고 나머지 확인은 의미가 줄어듭니다." },
        { name: "확장 목록을 봅니다", text: "Token-2022라면 전송 훅, 수수료, 영구 위임자를 확인합니다. 각각 매도를 막거나 세금을 매기는 장치입니다." },
        { name: "매도를 시뮬레이션합니다", text: "가장 깊은 풀에 내 크기로 매도를 돌립니다. 체결가가 견적의 일부라면 경제적으로 출구가 없는 것입니다." },
        { name: "소액 왕복 테스트를 합니다", text: "작게 사고 바로 팝니다. 실패하면 어떤 프로그램이 거부했는지 트랜잭션에서 읽고, 그 전에는 절대 추가 매수하지 않습니다." },
        { name: "깊이를 숫자로 확인합니다", text: "내 매도 규모가 풀의 매도 측 깊이에서 몇 퍼센트인지 봅니다. 5%가 넘으면 매도 자체가 가격을 크게 떨어뜨립니다." },
      ],
    },
    toolsHead: "무료로 확인하는 네 가지 화면",
    toolsIntro: "권한, 확장, 깊이는 모두 공개 필드입니다. 시뮬레이터는 풀의 곡선을 내 크기에 적용합니다.",
    tools: [
      ["프리즈·권한 카드", "정확한 민트의 민트·프리즈·업데이트 권한을 한 화면에.", "/#scanPanel"],
      ["확장 목록", "Token-2022 훅, 수수료, 위임자를 같은 카드에.", "/#scanPanel"],
      ["매도 임팩트 시뮬레이터", "사기 전에 내 크기의 체결가를 확인.", "/#scanPanel"],
      ["용어사전 허니팟", "장치와 한계를 한 페이지로.", "/glossary/honeypot.html"],
    ],
    faq: [
      ["사지 않고 허니팟을 알 수 있나요?", "부분적으로 가능합니다. 매도를 막는 권한은 공개되어 있고 시뮬레이터로 출구 가격을 계산할 수 있습니다. 매도 없이는 알 수 없는 것은 특정 지갑에서만, 또는 일정 시간 뒤에 발동하는 차단입니다. 그래서 소액 왕복이 유일한 확정 테스트입니다."],
      ["매도 실패는 항상 허니팟 때문인가요?", "아닙니다. 흔한 원인은 얼린 계정, 전송을 거부하는 훅이나 수수료, 그리고 슬리피지입니다. 세 번째는 풀이 먼저 움직여 내 한도를 넘은 경우로 허니팟과 무관합니다. 실패한 트랜잭션이 어느 쪽인지 알려줍니다."],
      ["Token-2022 토큰은 모두 매도를 막나요?", "아닙니다. Token-2022는 표준이고, 대부분의 민트는 합법적인 목적으로 기능을 씁니다. 중요한 것은 어떤 확장이 붙어 있고 누가 그 권한을 쥐고 있는지입니다."],
      ["프리즈 권한이 해제됐는데 풀이 얇으면요?", "팔 수는 있지만 풀 깊이가 정한 가격으로만 팔립니다. 견적의 일부만 돌아오는 매도는 막힌 것과 경제적으로 같습니다. 권한과 함께 깊이를 보세요."],
    ],
  },

  /* ==================================================================
     22 · Japanese — honeypot check
     ================================================================== */
  {
    lang: "ja",
    slug: "solana-honeypot-check",
    title: "Solanaのハニーポット判定：買えるのに売れないトークン",
    desc: "ハニーポットは買いだけ通るトークンです。Solanaで売却を止める4つの仕組み、無料で確認する順番、そして項目では代えられない一度の売却テスト。",
    keywords: "solana ハニーポット, 売れないトークン, ハニーポット 判定, フリーズ権限, トランスファーフック, solana 売却 失敗",
    eyebrow: "ガイド 03 · 出口リスク",
    h1: "Solanaトークンがハニーポットかどうか確認する方法",
    lede: "ハニーポットは買いを受け付け、売りを拒むトークンです。Solanaには隠れたコントラクトコードはなく、売却の遮断は必ずいくつかの権限のどれかで作られます。確認は「どの項目を読むか」と「項目では代えられない一度の売却」に集約されます。",
    badges: ["4つの仕組み", "176ツール · 無料", "公開データ", "ウォレット不要"],
    quick: {
      head: "ひとつだけ見るなら、売却できるかを確認します",
      lines: [
        "<b>フリーズ権限が古典的な遮断</b>です。保有アカウントを凍結されると送金できません。",
        "<b>Token-2022は3つ追加します</b>。トランスファーフック、上限近い送金手数料、永久デリゲートです。",
        "<b>買えたことは何も証明しません</b>。罠は取引の反対側にあります。",
        "<b>確かな証拠は売却だけ</b>です。シミュレーションし、それでも入るなら少額で往復します。",
      ],
    },
    sections: [
      {
        h2: "ハニーポットはどう作られるか",
        blocks: [
          { p: "ハニーポットは、入ってくる送金は通り、出ていく送金が通らない、または手数料で利益が消えるトークンです。チャートは生きて見えます。買いが入り、価格が少し上がり、保有者が増えます。出ようとする瞬間まで壊れて見えません。" },
          { p: "他のチェーンではコントラクト内の隠れた分岐が一般的ですが、Solanaの標準トークンプログラムにはその分岐がありません。だからハニーポットは既存の権限の組み合わせで作られます。" },
          { note: "これは利点です。権限は買う前に読め、監査を信じる必要もありません。欠点は、確認がチェックリストになることです。順番を決めておかないと、興奮した瞬間に一段落ちます。" },
        ],
      },
      {
        h2: "4つの仕組み",
        blocks: [
          { table: { head: ["仕組み", "売却を止める方法", "どこで見るか"], rows: [
            ["フリーズ権限", "保有アカウントを凍結して送金不可にする", "ミントの freeze authority"],
            ["トランスファーフック", "プログラムが送金を拒否する", "Token-2022の拡張一覧とフックプログラム"],
            ["送金手数料", "売却額の大半を手数料で取る", "拡張一覧と手数料権限"],
            ["永久デリゲート", "デリゲートが残高を移す・焼却する", "拡張一覧"],
          ] } },
          { p: "5つ目は仕組みではなく、プールが薄すぎて売る価格が存在しない場合です。ミントに問題はなく、どの権限チェックでも捕まりませんが、結果は同じです。だからこのガイドでは深さを別項目にしていません。" },
        ],
      },
      {
        h2: "項目が示すことと、売却が示すこと",
        blocks: [
          { p: "権限一覧は「何が売却を止めうるか」を教えます。売却だけが「実際に何が止めているか」を教えます。差が重要なのは、フリーズ権限が後から特定の相手だけに使えること、フックが特定ウォレットで発火しうること、手数料権限が買った後に引き上げられることです。" },
          { ol: [
            "権限を読みます。ミント・フリーズ権限、そしてToken-2022の拡張です。",
            "プールを読みます。深さとLPの所有者です。",
            "自分のサイズで売却をシミュレーションします。約定が引用の一部なら出口はすでにありません。",
            "少額で往復します。失敗したら、追加する前にエクスプローラでエラーを読みます。",
          ] },
          { fine: "往復のコストは手数料2回と少しのスリッページです。コントラクトを完全に理解していないトークンで使える、最も安い監査です。" },
        ],
      },
      {
        h2: "失敗した売却の読み方",
        blocks: [
          { p: "売却が失敗すると、トランザクションのエラーが拒否したプログラムを示します。凍結アカウントのトークンプログラムエラーはフリーズ、フックプログラムのカスタムエラーはフック、スリッページエラーはハニーポットではなく価格がすでに動いたケースです。" },
          { ul: [
            "<b>アカウント凍結</b> — フリーズ権限が働いたか、作成時の既定状態が凍結の拡張です。",
            "<b>未知のプログラムのカスタムエラー</b> — トランスファーフックの可能性が高いです。拡張一覧でプログラムIDとアップグレード権限を確認します。",
            "<b>手数料が金額を超える</b> — Token-2022の送金手数料が売却代金を取っています。",
            "<b>スリッページ超過</b> — ハニーポットではありません。プールが動き、より悪い価格なら成立していた取引です。",
          ] },
        ],
      },
      {
        h2: "きれいな確認が保証しないこと",
        blocks: [
          { p: "明日も売れる保証はありません。手数料権限が手数料を上げられ、フックプログラムがアップグレードされ、フリーズ権限が特定ウォレットを後から凍結できます。安全な読みは、成功した売却1回ではなく現在の権限一覧です。" },
          { p: "トークンの価値も証明しません。すべての権限が外れ、シミュレーションもきれいなトークンでも、保有中に価格が下がります。ハニーポットは失敗の形のひとつにすぎません。" },
          { warn: "フリーズ権限が生きているのに買いだけを宣伝するトークンに、善意を仮定する理由はありません。意図は善良でも、権限はそうではありません。" },
        ],
      },
    ],
    howto: {
      name: "Solanaトークンのハニーポット5分チェック",
      description: "権限から始めて、プール、シミュレーション、往復テストの順に確認します。お金がかかるのは最後だけです。",
      totalTime: "PT5M",
      supply: "ミントアドレス",
      steps: [
        { name: "ミントのフリーズ権限を読む", text: "エクスプローラでミントを開き、freeze authorityが空か確認します。生きていればいつでも売却が止まり、残りの確認は意味を減らします。" },
        { name: "拡張一覧を見る", text: "Token-2022ならトランスファーフック、手数料、永久デリゲートを確認します。それぞれ売却を止めるか課税する仕組みです。" },
        { name: "売却をシミュレーションする", text: "最も深いプールに自分のサイズで売却を流します。約定が引用の一部なら、経済的に出口はありません。" },
        { name: "少額で往復する", text: "少し買ってすぐ売ります。失敗したらどのプログラムが拒否したかをトランザクションで読み、それまでは絶対に買い増しません。" },
        { name: "深さを数字で確認する", text: "自分の売却量が売り側の深さの何%かを見ます。5%を超えると、売却そのものが価格を大きく下げます。" },
      ],
    },
    toolsHead: "無料で確認できる4つの画面",
    toolsIntro: "権限、拡張、深さはすべて公開項目です。シミュレータはプールの曲線をあなたのサイズに適用します。",
    tools: [
      ["権限カード", "正確なミントのミント・フリーズ・更新権限を1画面に。", "/#scanPanel"],
      ["拡張一覧", "Token-2022のフック、手数料、デリゲートを同じカードに。", "/#scanPanel"],
      ["売却インパクト", "買う前に自分のサイズの約定を確認。", "/#scanPanel"],
      ["用語集ハニーポット", "仕組みと限界を1ページで。", "/glossary/honeypot.html"],
    ],
    faq: [
      ["買わずにハニーポットと分かりますか？", "部分的には可能です。売却を止める権限は公開され、シミュレータで出口価格を計算できます。売却なしでは分からないのは、特定ウォレットだけ、または一定時間後に発火する遮断です。だから少額往復が唯一の確定テストです。"],
      ["売却失敗はいつもハニーポットですか？", "いいえ。よくある原因は凍結アカウント、送金を拒否するフックや手数料、そしてスリッページです。3つ目はプールが先に動いて上限を超えたケースで、ハニーポットとは無関係です。失敗したトランザクションがどれかを示します。"],
      ["Token-2022はすべて売却を止めますか？", "いいえ。Token-2022は標準で、多くのミントは正当な目的で機能を使います。重要なのは、どの拡張が付いていて、誰がその権限を持つかです。"],
      ["フリーズ権限が外れていてもプールが薄い場合は？", "売れますが、プールの深さが決めた価格でしか売れません。引用の一部しか戻らない売却は、止められているのと経済的に同じです。権限と一緒に深さを見てください。"],
    ],
  },

  /* ==================================================================
     23 · Chinese — honeypot check
     ================================================================== */
  {
    lang: "zh",
    slug: "solana-honeypot-check",
    title: "Solana 蜜罐币检测：能买不能卖的代币",
    desc: "蜜罐币只放行买入，拦截卖出。Solana 上四种阻断卖出的机制、免费检查的顺序，以及任何字段都替代不了的一次真实卖出测试。",
    keywords: "solana 蜜罐检测, 买了卖不掉 代币, 蜜罐币 判断, 冻结权限, 转账钩子, solana 卖出失败",
    eyebrow: "指南 03 · 退出风险",
    h1: "如何判断 Solana 代币是不是蜜罐",
    lede: "蜜罐币接受你的买入，拒绝你的卖出。Solana 上没有隐藏的合约代码，拦截永远由少数几个权限构成，而每个权限都是公开字段。难的不是找到它们，而是记住卖出那一侧才是陷阱所在。",
    badges: ["4 种机制", "176 工具 · 免费", "公开数据", "不连钱包"],
    quick: {
      head: "只查一件事的话，查能不能卖",
      lines: [
        "<b>冻结权限是最经典的阻断</b>：冻结你的代币账户，转账直接失败。",
        "<b>Token-2022 又多三种</b>：转账钩子、接近上限的转账费、永久委托。",
        "<b>买入成功不能证明任何事</b>。陷阱在交易的另一边。",
        "<b>唯一的证据是卖出</b>：先模拟，如果仍想进，小额买入后立刻卖出。",
      ],
    },
    sections: [
      {
        h2: "蜜罐币是怎么做出来的",
        blocks: [
          { p: "蜜罐币让转入成功、转出失败，或者让卖出成本高到没有意义。图上看起来一切正常：买单不断成交，价格慢慢抬升，持有人数增长。直到有人想离场，问题才出现。" },
          { p: "在其他链上，这通常是合约里的一段隐藏代码。Solana 的标准代币程序没有这种分支，所以蜜罐只能用已有的权限组合出来。" },
          { note: "这是好消息：权限在买入前就能读到，也不需要相信任何审计报告。坏消息是检查变成一张清单，而清单最容易在兴奋时漏掉最后一项。" },
        ],
      },
      {
        h2: "四种机制",
        blocks: [
          { table: { head: ["机制", "如何阻断卖出", "在哪里看"], rows: [
            ["冻结权限", "冻结账户，无法转账", "代币账户的 freeze authority"],
            ["转账钩子", "程序拒绝转出", "Token-2022 扩展列表与钩子程序"],
            ["转账费", "卖出被扣掉接近全部金额", "扩展列表与费用权限"],
            ["永久委托", "委托方可清空或销毁账户", "扩展列表"],
          ] } },
          { p: "还有第五种情况，它不是机制：池子太浅，卖出根本没有价格。链上没有任何问题，任何权限检查都发现不了，但结果相同。所以本指南把深度也算进检查里。" },
        ],
      },
      {
        h2: "字段能证明什么，卖出能证明什么",
        blocks: [
          { p: "权限列表告诉你“什么可能阻断卖出”，只有一次卖出告诉你“什么确实在阻断”。差距重要的原因是：冻结权限可以以后针对某个钱包使用，钩子可以在特定地址上触发，费用权限可以在你买入后调高。" },
          { ol: [
            "读权限：代币与冻结权限，再看 Token-2022 扩展。",
            "读池子：深度和 LP 持有人。",
            "按你的数量模拟卖出。若成交价只剩报价的一小部分，出口已经不存在。",
            "小额买入立刻卖出。若失败，先在区块浏览器里读错误，再决定下一步。",
          ] },
          { fine: "一次来回的成本是两笔手续费和一点滑点，这是你最便宜的审计。" },
        ],
      },
      {
        h2: "读懂失败的卖出",
        blocks: [
          { p: "卖出失败时，交易错误会指出拒绝它的程序。代币程序报账户已冻结，就是冻结；未知程序的自定义错误，多半是钩子；滑点错误则根本不是蜜罐，而是价格已经越过你的上限。" },
          { ul: [
            "<b>账户被冻结</b>：冻结权限生效，或该扩展默认状态就是冻结。",
            "<b>未知程序的自定义错误</b>：很可能是转账钩子，去扩展列表看程序地址和升级权限。",
            "<b>手续费超过金额</b>：Token-2022 转账费吃掉了卖出所得。",
            "<b>滑点超限</b>：不是蜜罐，是池子先动了，只是这笔交易本会以更差的价格成交。",
          ] },
        ],
      },
      {
        h2: "干净的检查不能保证什么",
        blocks: [
          { p: "它不保证明天还能卖。费用权限可以调高费率，钩子程序可以升级，冻结权限可以以后冻结某个钱包。可靠的判断是当下的权限列表，而不是你一小时前看到的一次成功卖出。" },
          { p: "它也不保证代币值得持有。权限全部撤销、模拟卖出顺畅的代币，价格一样可能下跌。蜜罐只是众多失败方式之一。" },
          { warn: "冻结权限还开着却只宣传买入的代币，没有理由给它善意假设。意图也许无害，权限不是。" },
        ],
      },
    ],
    howto: {
      name: "Solana 代币蜜罐五分钟检查",
      description: "从权限开始，依次看池子、模拟、来回测试。只有最后一步要花钱。",
      totalTime: "PT5M",
      supply: "代币合约地址",
      steps: [
        { name: "读代币的冻结权限", text: "在浏览器打开 mint，确认 freeze authority 为空。如果还活着，卖出随时可能被挡，后面的检查意义也就变小。" },
        { name: "看扩展列表", text: "如果是 Token-2022，检查转账钩子、转账费和永久委托。每一项都能阻断或抽走卖出所得。" },
        { name: "模拟卖出", text: "用你的数量对最深的池子做卖单模拟。若成交价只剩报价的一小部分，经济上的出口已经不存在。" },
        { name: "小额来回", text: "小量买入后立即卖出。失败就读交易里是哪个程序拒绝的，在那之前绝不再加仓。" },
        { name: "把深度变成数字", text: "算你的卖出量占卖侧深度的百分之几。超过 5% 时，卖出本身就会把价格打下去。" },
      ],
    },
    toolsHead: "免费查看的四个界面",
    toolsIntro: "权限、扩展、深度都是公开字段。模拟器把你的数量套进池子的曲线。",
    tools: [
      ["权限卡片", "精确到该 mint 的代币、冻结与更新权限。", "/#scanPanel"],
      ["扩展列表", "Token-2022 的钩子、费用与委托，同一张卡。", "/#scanPanel"],
      ["卖出冲击模拟", "买入之前先看你的数量能成交多少。", "/#scanPanel"],
      ["术语表：蜜罐", "机制与局限，一页读完。", "/glossary/honeypot.html"],
    ],
    faq: [
      ["不买入能发现蜜罐吗？", "部分可以。阻断卖出的权限是公开字段，模拟器也能按池子曲线算出你的退出价格，这两项加起来能排除大多数粗糙的陷阱。没有真实卖出就查不到的，是只对你这个钱包生效、或延迟一段时间才触发的拦截，比如钩子按地址白名单放行、冻结在某个时间点执行。所以如果你仍然想进场，小额买入再立刻卖出，是唯一能确认出口的测试，成本只是两笔手续费。"],
      ["卖出失败一定是蜜罐吗？", "不是。最常见的三种原因是：账户被冻结，钩子或转账费拒绝这笔转出，以及滑点在等待期间被突破——第三种只是池子先动了，价格已经越过你的上限，和蜜罐无关。这三种在区块浏览器里看起来完全不同：失败的那笔交易会明确指出是哪个程序报错、报了什么错，先读它，再决定是把滑点调宽还是直接放弃这个代币。"],
      ["Token-2022 代币都会阻断卖出吗？", "不会。Token-2022 只是新一代代币标准，多数项目用它做正当的事，比如给国库收一点转账费、用钩子做合规检查。真正要判断的是三件事：这个 mint 上具体有哪些扩展，每个扩展的权限现在由谁持有，以及这个权限能不能在买入之后被改高或被替换成别的规则。标准本身不是风险，被谁控制才是。"],
      ["冻结权限撤销了但池子很浅？", "你能卖，但只能按池子深度给出的价格卖，而那个价格可能远低于图表上的报价。只拿回报价一小部分的卖出，与完全卖不出去在经济上是同一件事：代币可以转走，价值转不走。所以权限检查和深度检查必须一起做——权限决定你能不能动，深度决定动了以后还剩下多少。"],
    ],
  },

  /* ==================================================================
     24 · French — honeypot check
     ================================================================== */
  {
    lang: "fr",
    slug: "solana-honeypot-check",
    title: "Vérifier un honeypot Solana : acheter oui, vendre non",
    desc: "Un honeypot accepte l'achat et bloque la vente. Les quatre mécanismes Solana qui bloquent une sortie, les contrôles gratuits, et le seul test qui prouve une vente.",
    keywords: "honeypot solana, token impossible à vendre, vérifier honeypot, autorité de gel, transfer hook, vente bloquée solana",
    eyebrow: "Guide 03 · Risque de sortie",
    h1: "Comment vérifier qu'un token Solana est un honeypot",
    lede: "Un honeypot accepte votre achat et refuse votre vente. Sur Solana, il n'y a pas de code caché à chercher : le blocage est toujours l'une de quelques autorisations publiques. Le travail consiste à savoir quel champ lire, et à faire le seul test qu'aucun champ ne remplace.",
    badges: ["4 mécanismes", "176 outils · gratuit", "Données publiques", "Sans portefeuille"],
    quick: {
      head: "Si vous ne vérifiez qu'une chose, vérifiez qu'une vente est possible",
      lines: [
        "<b>L'autorité de gel est le blocage classique</b> : elle empêche votre compte de token d'envoyer.",
        "<b>Token-2022 en ajoute trois</b> : un transfer hook, des frais de transfert proches du maximum, un délégué permanent.",
        "<b>Un achat réussi ne prouve rien</b>. Le piège est de l'autre côté de la transaction.",
        "<b>La seule preuve est une vente</b> : simulez-la, et si vous entrez quand même, faites un aller-retour minuscule.",
      ],
    },
    sections: [
      {
        h2: "Ce qu'est un honeypot sur Solana",
        blocks: [
          { p: "Un honeypot est un token dont les transferts entrants passent et dont les transferts sortants échouent, ou coûtent tellement que la vente n'a plus de sens. Le graphique reste vivant : les achats arrivent, le prix monte, la liste des détenteurs grandit." },
          { p: "Sur d'autres chaînes, c'est une branche cachée dans le contrat. Le programme de token standard de Solana n'a pas cette branche, donc un honeypot doit être construit avec des autorisations existantes." },
          { note: "C'est une bonne nouvelle : les autorisations se lisent avant l'achat, sans faire confiance à un audit. C'est aussi pourquoi le contrôle est une liste, et pourquoi la dernière étape saute quand on est pressé." },
        ],
      },
      {
        h2: "Les quatre mécanismes",
        blocks: [
          { table: { head: ["Mécanisme", "Comment il bloque la vente", "Où le lire"], rows: [
            ["Autorité de gel", "Votre compte est gelé et ne peut plus envoyer", "Champ freeze authority du mint"],
            ["Transfer hook", "Un programme refuse le transfert sortant", "Liste des extensions Token-2022"],
            ["Frais de transfert", "La vente paie des frais proches du total", "Extensions et autorité de frais"],
            ["Délégué permanent", "Le délégué peut vider ou brûler votre compte", "Liste des extensions"],
          ] } },
          { p: "Un cinquième cas n'est pas un mécanisme : un pool si mince qu'une vente n'a pas de prix. Le résultat est le même, mais aucune autorisation n'est en cause, et c'est pourquoi la profondeur fait partie de ce guide." },
        ],
      },
      {
        h2: "Tester la sortie",
        blocks: [
          { p: "La liste des autorisations indique ce qui pourrait bloquer une vente. Seule une vente indique ce qui la bloque réellement. L'écart compte : une autorité de gel peut être utilisée plus tard, un hook peut se déclencher sur un portefeuille précis, des frais peuvent être augmentés après votre achat." },
          { ol: [
            "Lisez les autorisations : mint, gel, puis les extensions Token-2022.",
            "Lisez le pool : profondeur et propriétaire du LP.",
            "Simulez votre taille : si l'exécution n'est qu'une fraction du devis, la sortie a déjà disparu.",
            "Faites un aller-retour minuscule. Si la vente échoue, lisez l'erreur avant d'ajouter quoi que ce soit.",
          ] },
          { fine: "L'aller-retour coûte deux frais et un peu de slippage. C'est l'audit le moins cher disponible." },
        ],
      },
      {
        h2: "Lire une vente échouée",
        blocks: [
          { p: "L'erreur de la transaction nomme le programme qui a refusé. Une erreur du programme de token sur un compte gelé est un gel ; une erreur personnalisée d'un programme inconnu est probablement un hook ; une erreur de slippage n'est pas un honeypot mais un prix qui a bougé." },
          { ul: [
            "<b>Compte gelé</b> : l'autorité de gel a agi, ou l'extension par défaut fige les nouveaux comptes.",
            "<b>Erreur personnalisée inconnue</b> : un transfer hook. Vérifiez son autorité de mise à jour.",
            "<b>Frais supérieurs au montant</b> : des frais Token-2022 prennent le produit de la vente.",
            "<b>Slippage dépassé</b> : pas un honeypot, le pool a bougé entre le devis et l'exécution.",
          ] },
        ],
      },
      {
        h2: "Ce qu'un contrôle propre ne prouve pas",
        blocks: [
          { p: "Il ne prouve pas que la sortie fonctionnera demain. Des frais peuvent augmenter, un hook être mis à jour, une autorité de gel être utilisée sur un portefeuille précis. La lecture sûre est la liste des autorisations actuelles, pas la vente réussie que vous avez vue il y a une heure." },
          { p: "Il ne prouve pas non plus que le token mérite d'être détenu. Un token parfaitement propre peut baisser pendant que vous le détenez." },
          { warn: "Un token dont l'équipe promeut l'achat alors que l'autorité de gel est ouverte ne mérite aucun bénéfice du doute. L'intention peut être bonne ; l'autorisation ne l'est pas." },
        ],
      },
    ],
    howto: {
      name: "Vérifier un token Solana en cinq minutes",
      description: "Autorisations, pool, simulation, aller-retour : dans cet ordre, gratuit jusqu'à la dernière étape.",
      totalTime: "PT5M",
      supply: "Adresse du mint",
      steps: [
        { name: "Lire les autorisations du mint", text: "Ouvrez le mint sur un explorateur et vérifiez que mint et freeze authority sont vides. Si l'une vit, une vente peut être bloquée à tout moment." },
        { name: "Lister les extensions", text: "Pour un mint Token-2022, lisez la liste : hook, frais, délégué permanent. Chacun bloque ou taxe une sortie." },
        { name: "Simuler la vente", text: "Passez votre taille dans le simulateur contre le pool le plus profond. Si l'exécution s'effondre, la sortie n'existe plus." },
        { name: "Faire un aller-retour minuscule", text: "Achetez peu et vendez aussitôt. Si la vente échoue, lisez quel programme a refusé avant toute autre décision." },
        { name: "Comparer avec la profondeur", text: "Regardez quelle part du côté vendeur votre position représente. Au-delà de quelques pourcents, la vente déplace le prix." },
      ],
    },
    toolsHead: "Les quatre lectures gratuites",
    toolsIntro: "Autorisations, extensions et profondeur sont des champs publics. Le simulateur applique la courbe du pool à votre taille.",
    tools: [
      ["Carte des autorisations", "Mint, gel et mise à jour pour l'adresse exacte.", "/#scanPanel"],
      ["Liste des extensions", "Hooks, frais et délégués Token-2022 sur la même carte.", "/#scanPanel"],
      ["Simulateur de vente", "Ce que votre taille obtiendrait, avant d'acheter.", "/#scanPanel"],
      ["Glossaire : honeypot", "Le mécanisme et ses limites en une page.", "/glossary/honeypot.html"],
    ],
    faq: [
      ["Peut-on détecter un honeypot sans acheter ?", "En partie. Les autorisations qui bloquent une vente sont publiques et un simulateur peut chiffrer votre sortie. Ce qui ne se détecte pas sans vente, c'est un blocage qui ne vise que votre portefeuille, ou qui se déclenche après un délai."],
      ["Ma vente échoue : est-ce toujours un honeypot ?", "Non. Trois causes courantes : un compte gelé, un hook ou des frais qui refusent le transfert, et le slippage, quand le pool a bougé pendant l'attente. La transaction échouée indique laquelle."],
      ["Tous les tokens Token-2022 bloquent-ils les ventes ?", "Non. Token-2022 est un standard et la plupart des mints l'utilisent à des fins légitimes. La question est quelles extensions sont présentes et qui contrôle leurs autorisations."],
      ["Et si l'autorité de gel est révoquée mais le pool est mince ?", "Vous pouvez vendre, au prix que la profondeur impose. Une vente qui ne rend qu'une fraction du devis équivaut économiquement à un blocage : le token est transférable, la valeur ne l'est pas."],
    ],
  },

  /* ==================================================================
     25 · Spanish — honeypot check
     ================================================================== */
  {
    lang: "es",
    slug: "solana-honeypot-check",
    title: "Comprobar un honeypot en Solana: se compra, no se vende",
    desc: "Un honeypot acepta la compra y bloquea la venta. Los cuatro mecanismos de Solana que la bloquean, las comprobaciones gratis y la única prueba que demuestra una salida.",
    keywords: "honeypot solana, token que no se puede vender, comprobar honeypot, autoridad de congelación, transfer hook, venta bloqueada solana",
    eyebrow: "Guía 03 · Riesgo de salida",
    h1: "Cómo comprobar si un token de Solana es un honeypot",
    lede: "Un honeypot acepta tu compra y rechaza tu venta. En Solana no hay código oculto que buscar: el bloqueo siempre es uno de unos pocos permisos públicos. El trabajo es saber qué campo leer y hacer la única prueba que ningún campo sustituye.",
    badges: ["4 mecanismos", "176 herramientas · gratis", "Datos públicos", "Sin cartera"],
    quick: {
      head: "Si solo compruebas una cosa, comprueba que se pueda vender",
      lines: [
        "<b>La autoridad de congelación es el bloqueo clásico</b>: impide que tu cuenta de token envíe.",
        "<b>Token-2022 añade tres más</b>: un transfer hook, una comisión de transferencia casi máxima y un delegado permanente.",
        "<b>Que la compra funcione no prueba nada</b>. La trampa está al otro lado de la operación.",
        "<b>La única prueba es una venta</b>: simúlala y, si aún quieres entrar, compra poco y vende de inmediato.",
      ],
    },
    sections: [
      {
        h2: "Qué es un honeypot en Solana",
        blocks: [
          { p: "Un honeypot es un token cuyas transferencias de entrada funcionan y cuyas transferencias de salida fallan, o cuestan tanto que vender no tiene sentido. El gráfico parece vivo: entran compras, el precio sube, crece la lista de tenedores." },
          { p: "En otras cadenas suele ser una rama oculta en el contrato. El programa de token estándar de Solana no tiene esa rama, así que un honeypot se construye con permisos que ya existen." },
          { note: "Eso es bueno: los permisos se leen antes de comprar y no hace falta confiar en una auditoría. También explica por qué la comprobación es una lista, y por qué el último paso se salta cuando hay prisa." },
        ],
      },
      {
        h2: "Los cuatro mecanismos",
        blocks: [
          { table: { head: ["Mecanismo", "Cómo bloquea la venta", "Dónde se mira"], rows: [
            ["Autoridad de congelación", "Tu cuenta queda congelada y no puede enviar", "Campo freeze authority del mint"],
            ["Transfer hook", "Un programa rechaza la transferencia de salida", "Lista de extensiones Token-2022"],
            ["Comisión de transferencia", "Vender paga una comisión casi total", "Extensiones y autoridad de comisión"],
            ["Delegado permanente", "El delegado puede vaciar o quemar tu cuenta", "Lista de extensiones"],
          ] } },
          { p: "Hay un quinto caso que no es un mecanismo: un pool tan fino que una venta no tiene precio. El resultado es el mismo, pero ningún permiso está mal, y por eso la profundidad forma parte de esta guía." },
        ],
      },
      {
        h2: "Probar la salida",
        blocks: [
          { p: "La lista de permisos dice qué podría bloquear una venta. Solo una venta dice qué la bloquea. La diferencia importa porque la congelación puede usarse después y de forma selectiva, un hook puede activarse solo para una cartera y la comisión puede subir tras tu compra." },
          { ol: [
            "Lee los permisos: mint, congelación y extensiones Token-2022.",
            "Lee el pool: profundidad y propietario del LP.",
            "Simula tu tamaño: si la ejecución es una fracción del precio cotizado, la salida ya no existe.",
            "Haz un ida y vuelta mínimo. Si la venta falla, lee el error antes de añadir nada.",
          ] },
          { fine: "El ida y vuelta cuesta dos comisiones y algo de slippage. Es la auditoría más barata disponible." },
        ],
      },
      {
        h2: "Leer una venta fallida",
        blocks: [
          { p: "El error de la transacción nombra el programa que la rechazó. Un error del programa de tokens sobre una cuenta congelada es congelación; un error personalizado de un programa desconocido suele ser un hook; un error de slippage no es un honeypot, sino un precio que se movió." },
          { ul: [
            "<b>Cuenta congelada</b>: actuó la autoridad de congelación, o la extensión de estado inicial congela las cuentas nuevas.",
            "<b>Error personalizado desconocido</b>: probablemente un transfer hook. Revisa su autoridad de actualización.",
            "<b>Comisión mayor que el importe</b>: una comisión Token-2022 se lleva el producto de la venta.",
            "<b>Slippage superado</b>: no es un honeypot; el pool se movió entre la cotización y la ejecución.",
          ] },
        ],
      },
      {
        h2: "Lo que una comprobación limpia no demuestra",
        blocks: [
          { p: "No demuestra que mañana puedas salir. Una autoridad puede subir la comisión, un hook puede actualizarse, una congelación puede aplicarse después a una cartera concreta. La lectura segura es la lista actual de permisos, no la venta que viste hace una hora." },
          { p: "Tampoco demuestra que el token merezca tenerse. Un token impecable puede caer mientras lo tienes: el honeypot es un modo de fallo entre varios." },
          { warn: "Un token cuyo equipo promueve compras con la autoridad de congelación abierta no merece el beneficio de la duda. La intención puede ser buena; el permiso no." },
        ],
      },
    ],
    howto: {
      name: "Comprobar un token de Solana en cinco minutos",
      description: "Permisos, pool, simulación y ida y vuelta, en ese orden. Gratis hasta el último paso.",
      totalTime: "PT5M",
      supply: "Dirección del mint",
      steps: [
        { name: "Lee los permisos del mint", text: "Abre el mint en un explorador y comprueba que la autoridad de emisión y la de congelación están vacías. Si una sigue viva, una venta puede bloquearse en cualquier momento." },
        { name: "Revisa las extensiones", text: "En un mint Token-2022, mira la lista: hook, comisión y delegado permanente. Cada uno bloquea o grava una salida." },
        { name: "Simula la venta", text: "Pasa tu tamaño por el simulador contra el pool más profundo. Si la ejecución se desploma, la salida ya no existe." },
        { name: "Haz un ida y vuelta mínimo", text: "Compra poco y vende al instante. Si falla, lee qué programa la rechazó antes de tomar otra decisión." },
        { name: "Compara con la profundidad", text: "Mira qué parte del lado vendedor representa tu posición. Por encima de unos pocos puntos, tu venta mueve el precio." },
      ],
    },
    toolsHead: "Las cuatro lecturas gratuitas",
    toolsIntro: "Permisos, extensiones y profundidad son campos públicos. El simulador aplica la curva del pool a tu tamaño.",
    tools: [
      ["Tarjeta de permisos", "Emisión, congelación y actualización del mint exacto.", "/#scanPanel"],
      ["Lista de extensiones", "Hooks, comisiones y delegados Token-2022 en la misma tarjeta.", "/#scanPanel"],
      ["Simulador de venta", "Lo que obtendría tu tamaño, antes de comprar.", "/#scanPanel"],
      ["Glosario: honeypot", "El mecanismo y sus límites en una página.", "/glossary/honeypot.html"],
    ],
    faq: [
      ["¿Se puede detectar un honeypot sin comprar?", "En parte. Los permisos que bloquean una venta son públicos y un simulador puede valorar tu salida. Lo que no se detecta sin vender es un bloqueo que solo se activa para tu cartera, o después de un tiempo."],
      ["¿Mi venta falla siempre por un honeypot?", "No. Las causas habituales son una cuenta congelada, un hook o una comisión que rechazan la transferencia, y el slippage, cuando el pool se movió mientras esperabas. La transacción fallida indica cuál es."],
      ["¿Todos los tokens Token-2022 bloquean las ventas?", "No. Token-2022 es un estándar y la mayoría lo usa con fines legítimos. La pregunta es qué extensiones tiene y quién controla sus permisos."],
      ["¿Y si la autoridad de congelación está revocada pero el pool es fino?", "Puedes vender, al precio que impone la profundidad. Una venta que devuelve una fracción de lo cotizado equivale económicamente a un bloqueo: el token se transfiere, el valor no."],
    ],
  },

  /* ==================================================================
     26 · German — honeypot check
     ================================================================== */
  {
    lang: "de",
    slug: "solana-honeypot-check",
    title: "Solana-Honeypot prüfen: kaufen ja, verkaufen nein",
    desc: "Ein Honeypot nimmt den Kauf an und blockiert den Verkauf. Die vier Solana-Mechanismen, die einen Ausstieg verhindern, die kostenlosen Prüfungen und der eine Verkaufstest.",
    keywords: "solana honeypot prüfen, token nicht verkaufbar, honeypot erkennen, freeze authority, transfer hook, solana verkauf fehlgeschlagen",
    eyebrow: "Leitfaden 03 · Ausstiegsrisiko",
    h1: "Wie man prüft, ob ein Solana-Token ein Honeypot ist",
    lede: "Ein Honeypot nimmt deinen Kauf an und verweigert deinen Verkauf. Auf Solana gibt es keinen versteckten Vertragscode: Die Sperre ist immer eines von wenigen öffentlichen Rechten. Die Arbeit besteht darin zu wissen, welches Feld man liest, und den einen Test zu machen, den kein Feld ersetzt.",
    badges: ["4 Mechanismen", "176 Tools · gratis", "Öffentliche Daten", "Kein Wallet"],
    quick: {
      head: "Wenn du nur eines prüfst, prüfe, ob ein Verkauf möglich ist",
      lines: [
        "<b>Die Freeze Authority ist die klassische Sperre</b>: Sie stoppt dein Token-Konto beim Senden.",
        "<b>Token-2022 fügt drei weitere hinzu</b>: Transfer Hook, nahezu maximale Transfergebühr, Permanent Delegate.",
        "<b>Ein funktionierender Kauf beweist nichts</b>. Die Falle liegt auf der anderen Seite.",
        "<b>Der einzige Beweis ist ein Verkauf</b>: simuliere ihn, und wenn du einsteigst, mache einen winzigen Hin-und-Zurück-Test.",
      ],
    },
    sections: [
      {
        h2: "Was ein Honeypot auf Solana ist",
        blocks: [
          { p: "Ein Honeypot ist ein Token, bei dem eingehende Transfers funktionieren und ausgehende scheitern oder so teuer sind, dass ein Verkauf sinnlos wird. Der Chart wirkt lebendig: Käufe landen, der Preis steigt, die Halterliste wächst." },
          { p: "Auf anderen Chains ist das ein versteckter Zweig im Vertrag. Das Standard-Tokenprogramm von Solana hat diesen Zweig nicht, deshalb wird ein Honeypot aus vorhandenen Rechten gebaut." },
          { note: "Das ist die gute Nachricht: Rechte lassen sich vor dem Kauf lesen, ohne einem Audit zu vertrauen. Es erklärt aber auch, warum die Prüfung eine Liste ist – und warum der letzte Schritt unter Zeitdruck ausgelassen wird." },
        ],
      },
      {
        h2: "Die vier Mechanismen",
        blocks: [
          { table: { head: ["Mechanismus", "Wie er den Verkauf blockiert", "Wo man ihn liest"], rows: [
            ["Freeze Authority", "Das Konto wird eingefroren und kann nicht senden", "Feld freeze authority des Mints"],
            ["Transfer Hook", "Ein Programm lehnt den ausgehenden Transfer ab", "Token-2022-Erweiterungsliste"],
            ["Transfergebühr", "Der Verkauf zahlt nahezu den gesamten Betrag", "Erweiterungen und Gebühren-Authority"],
            ["Permanent Delegate", "Der Delegate kann das Konto leeren oder verbrennen", "Erweiterungsliste"],
          ] } },
          { p: "Ein fünfter Fall ist kein Mechanismus: ein Pool so dünn, dass ein Verkauf keinen Preis hat. Das Ergebnis ist dasselbe, aber kein Recht ist falsch, und deshalb gehört die Tiefe zu diesem Leitfaden." },
        ],
      },
      {
        h2: "Den Ausstieg testen",
        blocks: [
          { p: "Die Rechte-Liste sagt, was einen Verkauf blockieren könnte. Nur ein Verkauf sagt, was ihn blockiert. Der Unterschied zählt, weil eine Freeze Authority später gezielt genutzt, ein Hook für ein bestimmtes Wallet auslösen und eine Gebühr nach dem Kauf erhöht werden kann." },
          { ol: [
            "Lies die Rechte: Mint, Freeze und die Token-2022-Erweiterungen.",
            "Lies den Pool: Tiefe und LP-Eigentümer.",
            "Simuliere deine Größe: Ist die Ausführung nur ein Bruchteil des Kurses, ist der Ausstieg weg.",
            "Mache einen winzigen Hin-und-Zurück-Test. Scheitert der Verkauf, lies den Fehler, bevor du etwas ergänzt.",
          ] },
          { fine: "Der Test kostet zwei Gebühren und etwas Slippage. Es ist das billigste Audit, das es gibt." },
        ],
      },
      {
        h2: "Einen gescheiterten Verkauf lesen",
        blocks: [
          { p: "Der Transaktionsfehler nennt das Programm, das abgelehnt hat. Ein Token-Programm-Fehler auf einem eingefrorenen Konto ist ein Freeze, ein Custom Error eines unbekannten Programms ist meist ein Hook, ein Slippage-Fehler ist kein Honeypot, sondern ein bewegter Preis." },
          { ul: [
            "<b>Konto eingefroren</b>: Die Freeze Authority hat gehandelt, oder ein Default-State friert neue Konten ein.",
            "<b>Unbekannter Custom Error</b>: wahrscheinlich ein Transfer Hook. Prüfe dessen Upgrade-Authority.",
            "<b>Gebühr über dem Betrag</b>: Eine Token-2022-Gebühr nimmt den Verkaufserlös.",
            "<b>Slippage überschritten</b>: kein Honeypot, der Pool bewegte sich zwischen Kurs und Ausführung.",
          ] },
        ],
      },
      {
        h2: "Was eine saubere Prüfung nicht beweist",
        blocks: [
          { p: "Sie beweist nicht, dass der Ausstieg morgen klappt. Eine Gebühr kann steigen, ein Hook aktualisiert, eine Freeze Authority später auf ein Wallet angewendet werden. Die sichere Lesart ist die aktuelle Rechte-Liste, nicht der Verkauf von vor einer Stunde." },
          { p: "Sie beweist auch nicht, dass der Token es wert ist. Ein technisch sauberer Token kann fallen, während du ihn hältst." },
          { warn: "Ein Token, dessen Team Käufe bewirbt, während die Freeze Authority offen ist, verdient keinen Vertrauensvorschuss. Die Absicht mag gut sein, das Recht ist es nicht." },
        ],
      },
    ],
    howto: {
      name: "Einen Solana-Token in fünf Minuten prüfen",
      description: "Rechte, Pool, Simulation, Testkauf – in dieser Reihenfolge, kostenlos bis zum letzten Schritt.",
      totalTime: "PT5M",
      supply: "Mint-Adresse",
      steps: [
        { name: "Mint-Rechte lesen", text: "Öffne den Mint im Explorer und prüfe, ob Mint- und Freeze-Authority leer sind. Ist eine aktiv, kann ein Verkauf jederzeit blockiert werden." },
        { name: "Erweiterungen prüfen", text: "Bei Token-2022: Hook, Gebühr und Permanent Delegate lesen. Jede blockiert oder besteuert einen Ausstieg." },
        { name: "Verkauf simulieren", text: "Gib deine Größe gegen den tiefsten Pool in den Simulator. Bricht die Ausführung ein, existiert der Ausstieg nicht mehr." },
        { name: "Kleinen Testkauf machen", text: "Kaufe wenig und verkaufe sofort. Scheitert es, lies zuerst, welches Programm abgelehnt hat." },
        { name: "Mit der Tiefe vergleichen", text: "Prüfe, welchen Anteil der Verkaufsseite deine Position ausmacht. Über wenigen Prozent bewegt dein Verkauf den Preis." },
      ],
    },
    toolsHead: "Die vier kostenlosen Lesarten",
    toolsIntro: "Rechte, Erweiterungen und Tiefe sind öffentliche Felder. Der Simulator legt deine Größe auf die Pool-Kurve.",
    tools: [
      ["Rechte-Karte", "Mint-, Freeze- und Update-Authority für genau diesen Mint.", "/#scanPanel"],
      ["Erweiterungsliste", "Hooks, Gebühren und Delegates von Token-2022 auf derselben Karte.", "/#scanPanel"],
      ["Verkaufs-Simulator", "Was deine Größe erlösen würde, bevor du kaufst.", "/#scanPanel"],
      ["Glossar: Honeypot", "Mechanismus und Grenzen auf einer Seite.", "/glossary/honeypot.html"],
    ],
    faq: [
      ["Kann man einen Honeypot ohne Kauf erkennen?", "Teilweise. Die blockierenden Rechte sind öffentlich, und ein Simulator kann deinen Ausstieg bepreisen. Ohne Verkauf nicht erkennbar ist eine Sperre, die nur dein Wallet betrifft oder erst nach einer Verzögerung greift."],
      ["Scheitert mein Verkauf immer wegen eines Honeypots?", "Nein. Häufig sind ein eingefrorenes Konto, ein Hook oder eine Gebühr und Slippage, wenn der Pool sich während des Wartens bewegt hat. Die gescheiterte Transaktion nennt die Ursache."],
      ["Blockieren alle Token-2022-Token den Verkauf?", "Nein. Token-2022 ist ein Standard, und die meisten Mints nutzen ihn legitim. Entscheidend ist, welche Erweiterungen vorhanden sind und wer ihre Rechte hält."],
      ["Und wenn die Freeze Authority weg ist, der Pool aber dünn ist?", "Du kannst verkaufen, zu dem Preis, den die Tiefe vorgibt. Ein Verkauf, der nur einen Bruchteil des Kurses bringt, ist wirtschaftlich eine Sperre: Der Token ist übertragbar, der Wert nicht."],
    ],
  },

  /* ==================================================================
     27 · Portuguese — honeypot check
     ================================================================== */
  {
    lang: "pt",
    slug: "solana-honeypot-check",
    title: "Verificar honeypot na Solana: compra sim, venda não",
    desc: "Um honeypot aceita a compra e bloqueia a venda. Os quatro mecanismos da Solana que travam a saída, as verificações gratuitas e o único teste que prova uma venda.",
    keywords: "honeypot solana, token que não vende, verificar honeypot, autoridade de congelamento, transfer hook, venda bloqueada solana",
    eyebrow: "Guia 03 · Risco de saída",
    h1: "Como verificar se um token da Solana é um honeypot",
    lede: "Um honeypot aceita a sua compra e recusa a sua venda. Na Solana não existe código escondido: o bloqueio é sempre uma de poucas permissões públicas. O trabalho é saber qual campo ler e fazer o único teste que nenhum campo substitui.",
    badges: ["4 mecanismos", "176 ferramentas · grátis", "Dados públicos", "Sem carteira"],
    quick: {
      head: "Se verificar só uma coisa, verifique se dá para vender",
      lines: [
        "<b>A autoridade de congelamento é o bloqueio clássico</b>: ela impede a sua conta de token de enviar.",
        "<b>Token-2022 acrescenta três</b>: transfer hook, taxa de transferência quase máxima e delegado permanente.",
        "<b>A compra funcionar não prova nada</b>. A armadilha está do outro lado.",
        "<b>A única prova é uma venda</b>: simule e, se ainda quiser entrar, faça um ida e volta pequeno.",
      ],
    },
    sections: [
      {
        h2: "O que é um honeypot na Solana",
        blocks: [
          { p: "Um honeypot é um token cujas transferências de entrada passam e cujas transferências de saída falham, ou custam tanto que vender não faz sentido. O gráfico parece vivo: compras entram, o preço sobe, a lista de detentores cresce." },
          { p: "Em outras redes isso costuma ser um trecho escondido no contrato. O programa de token padrão da Solana não tem esse trecho, então um honeypot é construído com permissões que já existem." },
          { note: "Isso é bom: permissões podem ser lidas antes da compra, sem confiar em auditoria. Também explica por que a verificação é uma lista, e por que o último passo costuma ser esquecido com pressa." },
        ],
      },
      {
        h2: "Os quatro mecanismos",
        blocks: [
          { table: { head: ["Mecanismo", "Como bloqueia a venda", "Onde ler"], rows: [
            ["Autoridade de congelamento", "A conta é congelada e não envia", "Campo freeze authority do mint"],
            ["Transfer hook", "Um programa recusa a transferência de saída", "Lista de extensões Token-2022"],
            ["Taxa de transferência", "A venda paga quase o valor inteiro", "Extensões e autoridade da taxa"],
            ["Delegado permanente", "O delegado pode esvaziar ou queimar a conta", "Lista de extensões"],
          ] } },
          { p: "Há um quinto caso que não é mecanismo: um pool tão raso que a venda não tem preço. O resultado é o mesmo, mas nenhuma permissão está errada — por isso a profundidade faz parte deste guia." },
        ],
      },
      {
        h2: "Testar a saída",
        blocks: [
          { p: "A lista de permissões diz o que poderia bloquear uma venda. Só uma venda diz o que bloqueia. A diferença importa porque o congelamento pode ser usado depois e de forma seletiva, um hook pode disparar para uma carteira específica e a taxa pode subir após a sua compra." },
          { ol: [
            "Leia as permissões: mint, congelamento e extensões Token-2022.",
            "Leia o pool: profundidade e dono do LP.",
            "Simule o seu tamanho. Se a execução for uma fração da cotação, a saída já não existe.",
            "Faça um ida e volta mínimo. Se a venda falhar, leia o erro antes de acrescentar qualquer coisa.",
          ] },
          { fine: "O teste custa duas taxas e um pouco de slippage. É a auditoria mais barata disponível." },
        ],
      },
      {
        h2: "Ler uma venda que falhou",
        blocks: [
          { p: "O erro da transação nomeia o programa que recusou. Um erro do programa de token numa conta congelada é congelamento; um erro personalizado de programa desconhecido costuma ser hook; um erro de slippage não é honeypot, é preço que se moveu." },
          { ul: [
            "<b>Conta congelada</b>: a autoridade de congelamento agiu, ou a extensão de estado padrão congela contas novas.",
            "<b>Erro personalizado desconhecido</b>: provavelmente um transfer hook. Veja a autoridade de atualização.",
            "<b>Taxa maior que o valor</b>: uma taxa Token-2022 leva o produto da venda.",
            "<b>Slippage excedido</b>: não é honeypot; o pool mudou entre a cotação e a execução.",
          ] },
        ],
      },
      {
        h2: "O que uma verificação limpa não prova",
        blocks: [
          { p: "Não prova que a saída funcionará amanhã. A taxa pode subir, o hook pode ser atualizado, o congelamento pode ser aplicado depois a uma carteira específica. A leitura segura é a lista atual de permissões, não a venda bem-sucedida de uma hora atrás." },
          { p: "Também não prova que o token merece ser mantido. Um token tecnicamente limpo pode cair enquanto você o detém: o honeypot é um modo de falha entre vários." },
          { warn: "Um token cuja equipe promove compras com a autoridade de congelamento aberta não merece o benefício da dúvida. A intenção pode ser boa; a permissão não." },
        ],
      },
    ],
    howto: {
      name: "Verificar um token da Solana em cinco minutos",
      description: "Permissões, pool, simulação e ida e volta, nessa ordem. Grátis até o último passo.",
      totalTime: "PT5M",
      supply: "Endereço do mint",
      steps: [
        { name: "Leia as permissões do mint", text: "Abra o mint num explorador e confirme que as autoridades de emissão e de congelamento estão vazias. Se uma estiver ativa, a venda pode ser bloqueada a qualquer momento." },
        { name: "Veja as extensões", text: "Num mint Token-2022, leia a lista: hook, taxa e delegado permanente. Cada uma bloqueia ou tributa uma saída." },
        { name: "Simule a venda", text: "Passe o seu tamanho pelo simulador contra o pool mais profundo. Se a execução desabar, a saída não existe mais." },
        { name: "Faça um ida e volta mínimo", text: "Compre pouco e venda na hora. Se falhar, leia qual programa recusou antes de qualquer outra decisão." },
        { name: "Compare com a profundidade", text: "Veja que fração do lado vendedor a sua posição representa. Acima de poucos por cento, a sua venda move o preço." },
      ],
    },
    toolsHead: "As quatro leituras gratuitas",
    toolsIntro: "Permissões, extensões e profundidade são campos públicos. O simulador aplica a curva do pool ao seu tamanho.",
    tools: [
      ["Cartão de permissões", "Emissão, congelamento e atualização do mint exato.", "/#scanPanel"],
      ["Lista de extensões", "Hooks, taxas e delegados Token-2022 no mesmo cartão.", "/#scanPanel"],
      ["Simulador de venda", "O que o seu tamanho obteria, antes de comprar.", "/#scanPanel"],
      ["Glossário: honeypot", "O mecanismo e os seus limites numa página.", "/glossary/honeypot.html"],
    ],
    faq: [
      ["É possível detectar um honeypot sem comprar?", "Em parte. As permissões que bloqueiam a venda são públicas e um simulador pode calcular a sua saída. O que não se detecta sem vender é um bloqueio que só vale para a sua carteira, ou que dispara depois de um tempo."],
      ["Minha venda falhou: é sempre honeypot?", "Não. As causas comuns são conta congelada, hook ou taxa recusando a transferência, e slippage quando o pool se moveu durante a espera. A transação falhada indica qual foi."],
      ["Todo token Token-2022 bloqueia vendas?", "Não. Token-2022 é um padrão e a maioria dos mints o usa para fins legítimos. A questão é quais extensões existem e quem controla as permissões."],
      ["E se a autoridade de congelamento estiver revogada, mas o pool for raso?", "Dá para vender, pelo preço que a profundidade impõe. Uma venda que devolve uma fração da cotação equivale economicamente a um bloqueio: o token transfere, o valor não."],
    ],
  },

  /* ==================================================================
     28 · Turkish — honeypot check
     ================================================================== */
  {
    lang: "tr",
    slug: "solana-honeypot-check",
    title: "Solana honeypot kontrolü: alınır ama satılamaz",
    desc: "Honeypot alımı kabul eder, satışı engeller. Solana'da satışı kilitleyen dört mekanizma, ücretsiz kontroller ve bir satışın kanıtladığı tek test.",
    keywords: "solana honeypot kontrol, satılamayan token, honeypot tespit, freeze authority, transfer hook, solana satış başarısız",
    eyebrow: "Rehber 03 · Çıkış riski",
    h1: "Bir Solana tokenının honeypot olup olmadığı nasıl anlaşılır",
    lede: "Honeypot alımınızı kabul eder, satışınızı reddeder. Solana'da saklı kontrat kodu yoktur: engel her zaman birkaç genel izinden biridir. İş, hangi alanı okuyacağını bilmek ve hiçbir alanın yerini tutamayacağı o tek testi yapmaktır.",
    badges: ["4 mekanizma", "176 araç · ücretsiz", "Açık veri", "Cüzdan yok"],
    quick: {
      head: "Tek bir şey kontrol edecekseniz satışın mümkün olup olmadığına bakın",
      lines: [
        "<b>Freeze authority klasik engeldir</b>: token hesabınızın göndermesini durdurur.",
        "<b>Token-2022 üç tane daha ekler</b>: transfer hook, maksimuma yakın transfer ücreti, kalıcı delege.",
        "<b>Alımın çalışması hiçbir şey kanıtlamaz</b>. Tuzak işlemin diğer tarafındadır.",
        "<b>Tek kanıt satıştır</b>: simüle edin, hâlâ girmek istiyorsanız küçük bir al-sat turu yapın.",
      ],
    },
    sections: [
      {
        h2: "Honeypot Solana'da nasıl kurulur",
        blocks: [
          { p: "Honeypot, gelen transferlerin geçtiği ve giden transferlerin başarısız olduğu ya da satışı anlamsız kılacak kadar pahalı olduğu tokendır. Grafik canlı görünür: alımlar gelir, fiyat biraz yükselir, tutucu listesi büyür." },
          { p: "Diğer zincirlerde bu genelde kontrat içinde gizli bir daldır. Solana'nın standart token programında böyle bir dal yoktur; bu yüzden honeypot var olan izinlerle kurulur." },
          { note: "Bu iyi haber: izinler satın almadan önce okunabilir ve bir denetime güvenmek gerekmez. Aynı zamanda kontrolün bir liste olmasının ve acele edildiğinde son adımın atlanmasının nedenidir." },
        ],
      },
      {
        h2: "Dört mekanizma",
        blocks: [
          { table: { head: ["Mekanizma", "Satışı nasıl engeller", "Nerede okunur"], rows: [
            ["Freeze authority", "Hesap dondurulur ve gönderemez", "Mint'in freeze authority alanı"],
            ["Transfer hook", "Bir program giden transferi reddeder", "Token-2022 uzantı listesi"],
            ["Transfer ücreti", "Satış bedelinin neredeyse tamamını alır", "Uzantılar ve ücret yetkisi"],
            ["Kalıcı delege", "Delege hesabı boşaltabilir veya yakabilir", "Uzantı listesi"],
          ] } },
          { p: "Mekanizma olmayan beşinci bir durum var: satışın fiyatı olmayacak kadar sığ bir havuz. Sonuç aynıdır ama hiçbir izin bozuk değildir; bu yüzden derinlik bu rehberin parçasıdır." },
        ],
      },
      {
        h2: "Çıkışı test etmek",
        blocks: [
          { p: "İzin listesi satışı neyin engelleyebileceğini söyler. Satışı neyin engellediğini yalnızca satış söyler. Fark önemlidir: dondurma sonradan seçici kullanılabilir, bir hook belirli bir cüzdanda tetiklenebilir, ücret alımdan sonra artırılabilir." },
          { ol: [
            "İzinleri okuyun: mint, dondurma ve Token-2022 uzantıları.",
            "Havuzu okuyun: derinlik ve LP sahibi.",
            "Kendi boyutunuzla satışı simüle edin. Gerçekleşme kotanın küçük bir kısmıysa çıkış zaten yoktur.",
            "Küçük bir al-sat turu yapın. Satış başarısızsa hiçbir şey eklemeden önce hatayı okuyun.",
          ] },
          { fine: "Tur, iki ücret ve biraz slippage maliyetindedir. Mevcut en ucuz denetimdir." },
        ],
      },
      {
        h2: "Başarısız satışı okumak",
        blocks: [
          { p: "İşlem hatası reddeden programı söyler. Donmuş hesapta token programı hatası dondurmadır; bilinmeyen bir programın özel hatası büyük olasılıkla hook'tur; slippage hatası honeypot değil, hareket etmiş fiyattır." },
          { ul: [
            "<b>Hesap dondurulmuş</b>: dondurma yetkisi işledi veya varsayılan durum uzantısı yeni hesapları dondurur.",
            "<b>Bilinmeyen özel hata</b>: büyük olasılıkla transfer hook. Güncelleme yetkisine bakın.",
            "<b>Ücret tutardan büyük</b>: Token-2022 ücreti satış gelirini alıyor.",
            "<b>Slippage aşıldı</b>: honeypot değil; havuz kotadan sonra hareket etti.",
          ] },
        ],
      },
      {
        h2: "Temiz bir kontrolün kanıtlamadıkları",
        blocks: [
          { p: "Yarın da satabileceğinizi kanıtlamaz. Ücret yetkisi oranı yükseltebilir, hook programı güncellenebilir, dondurma yetkisi sonradan belirli bir cüzdana uygulanabilir. Güvenli okuma, bir saat önce gördüğünüz başarılı satış değil, güncel izin listesidir." },
          { p: "Tokenın tutulmaya değer olduğunu da kanıtlamaz. Teknik olarak temiz bir token, siz tutarken düşebilir." },
          { warn: "Dondurma yetkisi açıkken yalnızca alımı öven bir token iyi niyet varsayımını hak etmez. Niyet iyi olabilir; izin değil." },
        ],
      },
    ],
    howto: {
      name: "Bir Solana tokenını beş dakikada kontrol edin",
      description: "İzinler, havuz, simülasyon ve al-sat turu; son adıma kadar ücretsiz.",
      totalTime: "PT5M",
      supply: "Mint adresi",
      steps: [
        { name: "Mint izinlerini okuyun", text: "Mint'i bir gezginde açın ve mint ile freeze yetkilerinin boş olduğunu doğrulayın. Biri açıksa satış her an engellenebilir." },
        { name: "Uzantıları görün", text: "Token-2022 ise listeyi okuyun: hook, ücret ve kalıcı delege. Her biri çıkışı engeller veya vergilendirir." },
        { name: "Satışı simüle edin", text: "Boyutunuzu en derin havuza karşı simülatörde çalıştırın. Gerçekleşme çöküyorsa çıkış yoktur." },
        { name: "Küçük al-sat turu yapın", text: "Az alın ve hemen satın. Başarısızsa hangi programın reddettiğini okuyun." },
        { name: "Derinlikle karşılaştırın", text: "Pozisyonunuzun satış tarafının ne kadarını oluşturduğuna bakın. Birkaç yüzdenin üzerinde satışınız fiyatı oynatır." },
      ],
    },
    toolsHead: "Dört ücretsiz okuma",
    toolsIntro: "İzinler, uzantılar ve derinlik açık alanlardır. Simülatör havuzun eğrisini boyutunuza uygular.",
    tools: [
      ["İzin kartı", "Tam o mint için mint, dondurma ve güncelleme yetkileri.", "/#scanPanel"],
      ["Uzantı listesi", "Token-2022 hook, ücret ve delegeleri aynı kartta.", "/#scanPanel"],
      ["Satış etkisi simülatörü", "Satın almadan önce boyutunuzun ne alacağını gösterir.", "/#scanPanel"],
      ["Sözlük: honeypot", "Mekanizma ve sınırları tek sayfada.", "/glossary/honeypot.html"],
    ],
    faq: [
      ["Satın almadan honeypot anlaşılır mı?", "Kısmen. Satışı engelleyen izinler açıktır ve simülatör çıkışınızı fiyatlayabilir. Satış olmadan anlaşılamayan şey, yalnızca sizin cüzdanınız için veya bir süre sonra tetiklenen engeldir."],
      ["Satışım hep honeypot yüzünden mi başarısız olur?", "Hayır. Yaygın nedenler dondurulmuş hesap, transferi reddeden hook veya ücret ve bekleme sırasında havuzun hareket ettiği slippage'dir. Başarısız işlem hangisi olduğunu söyler."],
      ["Tüm Token-2022 tokenları satışı engeller mi?", "Hayır. Token-2022 bir standarttır ve çoğu mint onu meşru amaçlarla kullanır. Soru hangi uzantıların olduğu ve izinlerini kimin tuttuğudur."],
      ["Dondurma yetkisi kaldırılmış ama havuz sığsa?", "Satabilirsiniz, derinliğin belirlediği fiyattan. Kotanın küçük bir kısmını geri veren satış, ekonomik olarak engelle aynıdır: token aktarılır, değer aktarılmaz."],
    ],
  },
];

module.exports = { UI_ID, GUIDES_INTL2 };
