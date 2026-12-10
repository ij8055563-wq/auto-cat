/* =====================================================================
   Indonesian guide batch 2 — the three pages that take /id/ from five to
   eight.

   The five Indonesian pages already answer the three queries playbook 143
   named — "cek token solana", "cara cek rugpull", "apa itu mint authority"
   — plus the holder-distribution and bundle-wallet reads. What Indonesia's
   search still asks and the cluster did not answer is the other half of the
   same pre-buy decision:

     1. /id/guides/solana-honeypot-check.html
        "kenapa token tidak bisa dijual": the four Solana mechanisms that
        block an exit, the fields that show them, and the one test no field
        replaces
     2. /id/guides/solana-lp-burn-vs-lock-check.html
        "LP dibakar atau dikunci": the LP supply, who holds it, the LP mint
        authority and the unlock date
     3. /id/guides/solana-wallet-drainer-signatures.html
        "wallet kosong tiba-tiba": the four signatures that empty a wallet,
        the routes they arrive by, and the first ten minutes afterwards

   Each topic already lives in at least two other markets (honeypot in nine,
   LP burn-or-lock in five, drainer signatures in three), so every hreflang
   pair this batch adds has a twin on the other side. Same shape as the
   earlier batches: five or more sections, a three-line TL;DR, a quick
   answer card, a HowTo, four free-tool cards and four FAQ entries. Copy is
   written in Indonesian, free public data only, no wallet, no profit
   promise, no holder count.
   ===================================================================== */
"use strict";

const GUIDES_INTL_ID2 = [

  /* ==================================================================
     ID · 6 — cek honeypot (bisa dibeli, tidak bisa dijual)
     ================================================================== */
  {
    lang: "id",
    slug: "solana-honeypot-check",
    date: "2026-12-10",
    title: "Cek Honeypot Solana: Bisa Dibeli, Tidak Bisa Dijual",
    desc: "Honeypot menerima pembelian dan menolak penjualan. Empat mekanisme di Solana yang mengunci pintu keluar, cara membacanya gratis, dan satu-satunya uji yang membuktikan bisa menjual.",
    keywords: "cek honeypot solana, token tidak bisa dijual, honeypot token, freeze authority, transfer hook, biaya transfer token 2022, simulasi penjualan solana, token solana tidak bisa sell",
    eyebrow: "Panduan 06 · Risiko keluar",
    h1: "Cara cek apakah token Solana adalah honeypot",
    lede: "Honeypot menerima pembelian Anda lalu menolak penjualannya. Di Solana tidak ada kode tersembunyi: penghalangnya selalu salah satu dari sedikit izin publik yang bisa dibaca sebelum membeli. Pekerjaannya adalah tahu bidang mana yang harus dibaca, lalu melakukan satu uji yang tidak bisa digantikan bidang mana pun.",
    badges: ["4 mekanisme", "176 alat · gratis", "Data publik", "Tanpa wallet"],
    tldr: [
      "Honeypot adalah token yang transfer masuknya lolos dan transfer keluarnya gagal, atau cukup mahal sehingga menjual tidak masuk akal.",
      "Penghalangnya selalu izin yang sudah ada: freeze authority, transfer hook, biaya transfer, dan permanent delegate di Token-2022.",
      "Daftar izin hanya menunjukkan apa yang bisa memblokir. Satu-satunya bukti adalah penjualan — simulasi dulu, lalu satu putaran kecil beli-jual."
    ],
    quick: {
      head: "Kalau hanya satu yang dicek, cek apakah bisa dijual",
      lines: [
        "<b>Freeze authority adalah penghalang klasik</b>: izin itu bisa membekukan akun token Anda sehingga tidak bisa mengirim.",
        "<b>Token-2022 menambah tiga</b>: transfer hook, biaya transfer yang hampir sebesar nilai, dan permanent delegate.",
        "<b>Pembelian yang berhasil tidak membuktikan apa pun</b>. Perangkapnya ada di sisi keluar.",
        "<b>Bukti satu-satunya adalah penjualan</b>: simulasikan, dan kalau masih ingin masuk, lakukan putaran kecil beli-jual."
      ]
    },
    sections: [
      {
        h2: "Apa itu honeypot di Solana",
        blocks: [
          { p: "Honeypot adalah token yang pembeliannya masuk tanpa masalah dan penjualannya gagal, atau memakan biaya sedemikian besar sehingga menjual tidak lagi masuk akal. Grafiknya terlihat hidup: pembelian masuk, harga naik, daftar holder bertambah." },
          { p: "Di jaringan lain ini biasanya potongan kode tersembunyi di dalam kontrak. Program token standar Solana tidak punya potongan seperti itu, jadi honeypot dibangun dari izin yang sudah ada di akun mint." },
          { note: "Itu kabar baik: izin bisa dibaca sebelum membeli, tanpa perlu percaya audit. Itu juga menjelaskan kenapa pemeriksaan ini berupa daftar, dan kenapa langkah terakhirnya paling sering dilewati karena tergesa-gesa." }
        ]
      },
      {
        h2: "Empat mekanisme yang memblokir penjualan",
        blocks: [
          { table: { head: ["Mekanisme", "Cara memblokir penjualan", "Di mana membacanya"], rows: [
            ["Freeze authority", "Akun dibekukan dan tidak bisa mengirim", "Bidang freeze authority di akun mint"],
            ["Transfer hook", "Program lain menolak transfer keluar", "Daftar ekstensi Token-2022"],
            ["Biaya transfer", "Penjualan membayar hampir seluruh nilainya", "Ekstensi dan authority biaya"],
            ["Permanent delegate", "Delegasi bisa mengosongkan atau membakar akun", "Daftar ekstensi"]
          ] } },
          { p: "Ada kasus kelima yang bukan mekanisme: pool yang terlalu tipis sehingga penjualan tidak punya harga. Hasilnya sama, tetapi tidak ada izin yang salah — karena itu kedalaman pool juga bagian dari pemeriksaan ini." }
        ]
      },
      {
        h2: "Menguji pintu keluar",
        blocks: [
          { p: "Daftar izin memberi tahu apa yang bisa memblokir penjualan. Hanya penjualan yang memberi tahu apa yang benar-benar memblokir. Bedanya penting karena pembekuan bisa dipakai belakangan dan secara selektif, hook bisa menyala untuk wallet tertentu, dan biaya bisa dinaikkan setelah Anda membeli." },
          { ol: [
            "Baca izinnya: mint, freeze, dan ekstensi Token-2022.",
            "Baca pool-nya: kedalaman dan siapa yang memegang LP.",
            "Simulasikan ukuran Anda. Kalau eksekusinya hanya sebagian kecil dari kutipan, pintu keluarnya sudah tidak ada secara ekonomi.",
            "Lakukan putaran kecil beli-jual. Kalau penjualan gagal, baca pesan errornya sebelum menambah apa pun."
          ] },
          { fine: "Uji ini berbiaya dua transaksi dan sedikit slippage. Itu audit termurah yang tersedia." }
        ]
      },
      {
        h2: "Membaca penjualan yang gagal",
        blocks: [
          { p: "Pesan error transaksi menyebutkan program yang menolak. Error dari program token pada akun yang dibekukan berarti pembekuan; error khusus dari program tak dikenal biasanya hook; error slippage bukan honeypot, melainkan harga yang bergerak." },
          { ul: [
            "<b>Akun dibekukan</b>: freeze authority bekerja, atau ekstensi default account state membekukan akun baru.",
            "<b>Error khusus yang tidak dikenal</b>: kemungkinan besar transfer hook. Periksa juga siapa yang bisa meng-update program itu.",
            "<b>Biaya lebih besar dari nilainya</b>: biaya Token-2022 mengambil hampir seluruh hasil penjualan.",
            "<b>Slippage terlampaui</b>: bukan honeypot; pool berubah antara kutipan dan eksekusi."
          ] }
        ]
      },
      {
        h2: "Tanda bahaya di luar daftar izin",
        blocks: [
          { p: "Sebagian besar honeypot yang beredar tidak memakai trik baru. Yang dipakai adalah izin yang dibiarkan terbuka sementara pemasarannya berbicara tentang komunitas dan grafik." },
          { ul: [
            "<b>Freeze authority yang masih hidup</b> pada token yang baru beberapa hari diluncurkan: tidak ada alasan teknis untuk mempertahankannya.",
            "<b>Biaya transfer di atas 10%</b>: penjualan kehilangan sebagian besar nilainya sebelum sampai ke pool.",
            "<b>Transfer hook dengan program yang bisa di-update</b>: aturannya bisa berubah setelah Anda masuk.",
            "<b>Permanent delegate pada mint</b>: saldo Anda bisa dipindahkan tanpa tanda tangan Anda."
          ] },
          { warn: "Token yang timnya mempromosikan pembelian sementara freeze authority-nya terbuka tidak layak diberi prasangka baik. Niatnya mungkin baik; izinnya tidak." }
        ]
      },
      {
        h2: "Apa yang tidak dibuktikan pemeriksaan bersih",
        blocks: [
          { p: "Pemeriksaan bersih tidak membuktikan penjualan akan berhasil besok. Biaya bisa dinaikkan, hook bisa di-update, dan pembekuan bisa diterapkan pada wallet tertentu belakangan. Yang dibaca adalah daftar izin hari ini, bukan penjualan yang berhasil satu jam lalu." },
          { p: "Ia juga tidak membuktikan token layak dipegang. Token yang secara teknis bersih tetap bisa turun selama Anda memegangnya: honeypot hanyalah satu mode kegagalan di antara beberapa." },
          { warn: "Kalau yang ingin Anda pastikan hanya satu hal, pastikan Anda bisa keluar dengan ukuran yang Anda rencanakan. Itu pertanyaan yang dijawab oleh simulasi dan satu putaran kecil, bukan oleh skor." }
        ]
      }
    ],
    howto: {
      name: "Cek honeypot pada token Solana dalam lima menit",
      description: "Izin, ekstensi, pool, simulasi dan putaran kecil, dalam urutan itu. Gratis sampai langkah terakhir.",
      totalTime: "PT5M",
      supply: "Alamat mint",
      steps: [
        { name: "Baca izin mint", text: "Buka mint di explorer dan pastikan mint authority serta freeze authority kosong. Kalau salah satunya masih hidup, penjualan bisa diblokir kapan saja." },
        { name: "Lihat daftar ekstensi", text: "Pada mint Token-2022, buka daftarnya: transfer hook, biaya transfer dan permanent delegate. Masing-masing memblokir atau memotong hasil penjualan." },
        { name: "Simulasikan penjualan", text: "Masukkan ukuran posisi Anda ke simulator terhadap pool terdalam. Kalau harga eksekusinya jatuh jauh, pintu keluarnya sudah tidak ada." },
        { name: "Lakukan putaran kecil beli-jual", text: "Beli jumlah kecil lalu jual segera. Kalau gagal, baca program mana yang menolak sebelum mengambil keputusan lain." },
        { name: "Bandingkan dengan kedalaman pool", text: "Lihat berapa porsi sisi jual yang diwakili posisi Anda. Di atas beberapa persen, penjualan Anda sendiri yang menggerakkan harga." }
      ]
    },
    toolsHead: "Empat pembacaan gratis untuk urutan ini",
    toolsIntro: "Izin, ekstensi dan kedalaman pool adalah bidang publik. Simulator menerapkan kurva pool pada ukuran posisi Anda.",
    tools: [
      ["Kartu izin", "Mint, freeze dan update authority dari mint yang tepat, dalam satu layar.", "/#scanPanel"],
      ["Daftar ekstensi", "Hook, biaya dan delegasi Token-2022 di kartu yang sama.", "/#scanPanel"],
      ["Simulator penjualan", "Perkiraan hasil penjualan ukuran Anda, sebelum Anda membeli.", "/#scanPanel"],
      ["Glosarium: honeypot", "Mekanisme dan batasnya dalam satu halaman.", "/glossary/honeypot.html"]
    ],
    faq: [
      ["Apakah honeypot bisa dideteksi tanpa membeli?", "Sebagian. Izin yang memblokir penjualan bersifat publik dan simulator bisa menghitung hasil penjualan Anda. Yang tidak terdeteksi tanpa menjual adalah blokir yang hanya berlaku untuk wallet Anda, atau yang baru menyala setelah beberapa waktu."],
      ["Penjualan saya gagal: apakah pasti honeypot?", "Tidak. Penyebab paling umum adalah akun yang dibekukan, hook atau biaya yang menolak transfer, dan slippage ketika pool bergerak selama menunggu. Transaksi yang gagal menyebutkan penyebabnya."],
      ["Apakah semua token Token-2022 memblokir penjualan?", "Tidak. Token-2022 adalah standar dan sebagian besar mint memakainya untuk keperluan yang sah. Pertanyaannya adalah ekstensi mana yang ada dan siapa yang mengendalikan izinnya."],
      ["Bagaimana kalau freeze authority sudah dicabut tetapi pool-nya tipis?", "Anda bisa menjual, dengan harga yang ditentukan oleh kedalaman pool. Penjualan yang hanya mengembalikan sebagian kecil dari kutipan secara ekonomi sama dengan blokir: tokennya berpindah, nilainya tidak."]
    ],
    utm: "id_guides_honeypot"
  },

  /* ==================================================================
     ID · 7 — LP dibakar atau dikunci
     ================================================================== */
  {
    lang: "id",
    slug: "solana-lp-burn-vs-lock-check",
    date: "2026-12-10",
    title: "LP Dibakar atau Dikunci? Cek Likuiditas Solana",
    desc: "Dibakar berarti pasokan LP dikirim ke alamat tanpa kunci; dikunci berarti janji dengan tanggal. Cara membaca pasokan LP, siapa yang memegangnya, izin mint LP dan tanggal lock.",
    keywords: "lp dibakar atau dikunci, cek likuiditas solana, lp burn vs lock, alamat burner solana, lock lp, mint authority lp, pool solana",
    eyebrow: "Panduan 07 · Likuiditas",
    h1: "LP dibakar atau dikunci: cara cek likuiditas sebuah pool",
    lede: "Banyak orang memeriksa likuiditas dengan melihat badge di situs proyek. Badge itu tidak ada di rantai. Panduan ini menunjukkan tiga hal yang benar-benar ada — pasokan LP, alamat yang memegangnya, dan tanggal pelepasannya — dan cara membacanya dalam beberapa menit, tanpa wallet dan tanpa biaya.",
    badges: ["3 pembacaan", "176 alat · gratis", "Data publik", "Tanpa wallet"],
    tldr: [
      "<b>Dibakar</b> adalah mengirim token LP ke alamat yang kuncinya tidak dimiliki siapa pun: tidak ada yang bisa menariknya kembali, termasuk pembuat pool.",
      "<b>Dikunci</b> adalah menyerahkan LP ke program yang mengembalikannya pada tanggal tertentu. Kekuatan janji itu ada pada tanggalnya, bukan pada kata lock.",
      "<b>Periksa dengan angka</b>: bandingkan pasokan LP dengan saldo di alamat bakar, lalu baca mint authority dari mint LP itu sendiri — keduanya ada di <a href=\"/#scanPanel\">pemeriksaan gratis AutoCat</a>."
    ],
    quick: {
      head: "Kalau hanya melihat satu hal, lihat berapa banyak LP yang masih ada",
      lines: [
        "<b>Likuiditas</b> adalah yang membuat penjualan Anda terjadi. Menarik likuiditas adalah rug pull tercepat dan termurah.",
        "<b>Dibakar bersifat permanen</b> dan dibuktikan oleh saldo di alamat bakar. <b>Dikunci</b> hanya dibuktikan sampai tanggal pelepasannya.",
        "<b>Baca mint authority mint LP</b>: kalau masih hidup, LP baru bisa dicetak dan menurunkan nilai yang sedang dikunci.",
        "<b>Lihat pool yang diperdagangkan</b>, bukan yang terkecil. Banyak proyek membakar LP pool sampingan lalu mengiklankannya dengan badge."
      ]
    },
    sections: [
      {
        h2: "Dibakar dan dikunci bukan janji yang sama",
        blocks: [
          { p: "Di pool AMM, LP adalah tanda terima simpanan: siapa pun yang memegang token LP bisa menarik bagian likuiditas yang sesuai. Karena itu pertanyaan keamanan bukanlah berapa banyak likuiditas yang dimiliki proyek, melainkan siapa yang memegang LP dan kapan orang itu bisa menariknya." },
          { p: "Membakar berarti mengirim LP ke alamat yang kunci pribadinya tidak diketahui. Secara praktis, bagian likuiditas itu tidak bisa ditarik lagi oleh siapa pun. Mengunci berarti menyerahkan LP ke program dengan janji dikembalikan setelah suatu masa. Bedanya tepat di situ: yang satu tidak punya tanggal, yang lain punya." },
          { note: "Tangkapan layar berisi nilai LP yang dibakar tidak bernilai apa pun. Pasokan LP dan saldo di alamat bakar adalah data publik, jadi bacalah langsung alih-alih percaya gambar." }
        ]
      },
      {
        h2: "Token LP dalam satu paragraf",
        blocks: [
          { p: "Setiap pool AMM di Solana punya mint LP sendiri, dengan pasokan dan akun seperti token lain. Pasokan total mint itu mewakili 100% likuiditas pool: sebagian ada di alamat bakar, sebagian bisa berada di kubah lock, dan sisanya di wallet biasa." },
          { p: "Dua konsekuensi praktis. Pertama, angka yang penting adalah perbandingan antara pasokan dan saldo tiap akun, bukan persentase bulat di situs. Kedua, mint LP juga punya authority — dan mint authority yang hidup di mint itu membuka kembali jalan yang tampaknya sudah ditutup oleh pembakaran." }
        ]
      },
      {
        h2: "Dibakar: selamanya, dan mudah dibuktikan",
        blocks: [
          { p: "Alamat bakar yang dipakai di Solana bersifat publik dan tidak punya kunci pribadi yang diketahui. Ujinya aritmetika: buka mint LP, baca pasokan total, lalu bandingkan dengan saldo mint itu di alamat bakar." },
          { ul: [
            "<b>Saldo sama dengan pasokan</b> — 100% LP dibakar; pool tidak bisa ditarik.",
            "<b>Saldo sebagian</b> — bagian yang tersisa di wallet masih bisa keluar, dan bagian itulah yang menentukan risiko.",
            "<b>Saldo nol</b> — tidak ada yang dibakar, walaupun situsnya mengatakan sebaliknya."
          ] },
          { p: "Pembakaran sebagian umum dan bukan penipuan dengan sendirinya: pembuat pool mungkin menyisakan sebagian kecil untuk penyesuaian. Masalahnya adalah mengiklankan pool sebagai dibakar tanpa menyebut berapa yang tidak dibakar." }
        ]
      },
      {
        h2: "Dikunci: janji yang punya tanggal",
        blocks: [
          { p: "Pada lock, LP disimpan di kubah sebuah program yang mengembalikan token pada tanggal yang disepakati. Kekuatan janji itu sepenuhnya bergantung pada programnya: siapa yang bisa melepas lebih awal, apakah tanggalnya tidak bisa diubah, dan apakah programnya bisa di-update oleh admin." },
          { table: {
            head: ["Yang dibaca di lock", "Kenapa penting"],
            rows: [
              ["Tanggal pelepasannya", "tanggal yang jatuh di dalam periode posisi Anda adalah risiko yang sudah dijadwalkan"],
              ["Siapa yang bisa melepas lebih awal", "kunci admin mengubah lock menjadi wallet dengan pemasaran"],
              ["Apakah programnya bisa di-update", "update mengubah aturan setelah Anda masuk"],
              ["Apakah kubah memegang seluruh pasokan", "lock sebagian menyisakan bagian yang sama seperti pembakaran sebagian"]
            ]
          } },
          { p: "Lock pada program yang diaudit, tanpa admin, dengan tanggal jauh, hampir sekuat pembakaran. Wallet dengan janji publik tidak." }
        ]
      },
      {
        h2: "Pemeriksaan on-chain, langkah demi langkah",
        blocks: [
          { ol: [
            "Buka token di DexScreener atau GeckoTerminal dan temukan pool dengan volume, bukan yang pertama di daftar.",
            "Di halaman pool, salin alamat mint LP — bukan alamat mint token.",
            "Buka mint LP dan baca pasokan totalnya dalam angka, bukan persentase.",
            "Lihat saldo mint itu di alamat bakar, di kubah lock dan di wallet. Ketiganya harus berjumlah sama dengan pasokan.",
            "Baca authority mint LP: mint dan freeze. Mint authority yang hidup berarti LP baru masih bisa dicetak.",
            "Kalau dikunci, baca tanggal dan syarat pelepasan lebih awal di dalam program.",
            "Pastikan pool itu memang yang menampung likuiditas terbesar token. LP yang dibakar di pool sampingan hanyalah detail teknis."
          ] },
          { fine: "Kalau pool-nya likuiditas terkonsentrasi, posisinya muncul sebagai NFT, bukan token LP. Di situ tidak ada pasokan LP untuk dibandingkan, dan pembacaan yang benar adalah siapa pemilik posisinya dan sampai kapan." }
        ]
      },
      {
        h2: "Jebakan yang tidak ditunjukkan badge",
        blocks: [
          { ul: [
            "<b>Mint authority LP masih hidup</b> — pasokan yang sudah dibakar bisa dicetak ulang; pembakaran kehilangan artinya.",
            "<b>Pembakaran di pool yang salah</b> — badge-nya benar dan likuiditas sebenarnya tetap di wallet.",
            "<b>Lock dengan admin</b> — tanggalnya ada di kontrak dan kuncinya bisa mempercepat.",
            "<b>Pembakaran lalu pool baru</b> — tim membuat pool lain, memindahkan volume dan meninggalkan pool lama sebagai etalase.",
            "<b>Freeze authority LP</b> — pemegangnya bisa membekukan akun kubah dan menahan pengembalian."
          ] },
          { warn: "LP yang dibakar tidak membuat token aman. Mint authority token bisa tetap mencetak pasokan dan wallet besar bisa menjual ke dalam pool yang sudah dibakar. Pembakaran menutup satu jalur — yang paling murah ditutup dan paling mudah diperiksa." }
        ]
      },
      {
        h2: "Apa yang dibuktikan dan tidak dibuktikan pemeriksaan LP",
        blocks: [
          { p: "Ia membuktikan satu hal: bagian likuiditas itu tidak bisa ditarik oleh orang yang membakarnya. Ia tidak membuktikan harga akan bertahan, bahwa permintaan ada, atau bahwa pemegang besar akan tinggal." },
          { p: "Dan keadaannya berubah. Lock bisa berakhir, pool baru bisa dibuat, authority bisa dipakai. Potret hari ini tidak menggambarkan bulan depan." },
          { fine: "Kalau ingin menutup siklusnya, lanjutkan ke <a href=\"/id/guides/solana-token-check-before-buying.html\">urutan delapan langkah sebelum membeli</a> dan ke <a href=\"/id/guides/what-is-mint-authority.html\">pembacaan mint authority token</a>." }
        ]
      }
    ],
    howto: {
      name: "Cek LP sebuah pool dalam lima menit",
      description: "Menemukan pool yang diperdagangkan, membaca pasokan LP, di mana pasokan itu berada, dan authority mana yang masih hidup.",
      totalTime: "PT5M",
      supply: "Alamat pool",
      steps: [
        { name: "Pilih pool yang diperdagangkan", text: "Gunakan pool dengan volume, bukan yang pertama di daftar. Catat alamatnya dan likuiditasnya dalam dolar." },
        { name: "Baca pasokan mint LP", text: "Buka akun pool, temukan mint LP, dan catat pasokan totalnya dalam angka, bukan persentase." },
        { name: "Lihat di mana pasokan berada", text: "Periksa saldo di alamat bakar, di kubah lock, dan di wallet. Ketiganya harus berjumlah sama dengan pasokan total." },
        { name: "Baca authority mint LP", text: "Mint authority dan freeze authority. Mint authority yang hidup berarti LP baru bisa dicetak, terlepas dari apa pun yang sudah dibakar." },
        { name: "Baca syarat lock", text: "Kalau dikunci, baca tanggal pelepasannya dan apakah admin bisa melepas lebih awal. Tanggal yang jatuh di dalam periode posisi Anda adalah risiko terjadwal." },
        { name: "Pastikan porsi likuiditas pool itu", text: "Periksa apakah pool itu menampung sebagian besar likuiditas token. LP yang dibakar di pool sampingan adalah detail teknis, bukan jaminan." }
      ]
    },
    toolsHead: "Empat layar gratis untuk likuiditas",
    toolsIntro: "Angka yang sama yang akan Anda baca manual, tanpa wallet dan tanpa pendaftaran, dengan alamat pool di tangan.",
    tools: [
      ["Pemindai token", "Status LP, kedalaman pool dan authority di kartu yang sama dengan authority token.", "/#scanPanel"],
      ["Tangga kedalaman", "Berapa yang diterima penjualan Anda di setiap lapisan pool dan di mana harga mulai menyerah.", "/#whale-cluster"],
      ["Simulator dampak jual", "Rata-rata nyata untuk posisi Anda di pool itu, termasuk biaya transaksinya.", "/#whale-cluster"],
      ["289 pemindaian siap baca", "Pool yang dibakar, dikunci dan dibakar sebagian yang sudah dibaca, untuk dibandingkan dengan pool Anda.", "/scan/"]
    ],
    faq: [
      ["Apakah LP yang dikunci sama baiknya dengan LP yang dibakar?", "Biasanya tidak, dan selalu kurang pasti. Dibakar berarti tokennya hilang dan tidak ada yang bisa menarik pool. Dikunci berarti orang lain memegangnya di bawah aturan sebuah program, jadi kekuatan jaminannya bergantung pada program itu: siapa yang bisa melepas, apakah pelepasannya bisa dipercepat, dan apa yang terjadi kalau programnya di-update. Lock dengan tanggal yang tidak bisa diubah dari program yang diaudit mendekati pembakaran; wallet dengan janji publik tidak."],
      ["Di mana saya menemukan mint LP sebuah pool di Solana?", "Buka akun pool di explorer. Kondisi pool AMM memuat alamat mint LP, dan explorer menandai token LP di halaman pool. Dari situ Anda bisa membaca pasokan total, akun yang memegangnya dan authority mint-nya. Kalau tidak ada mint LP sama sekali, pool-nya mungkin likuiditas terkonsentrasi dengan posisi berupa NFT, yang memerlukan pemeriksaan lain."],
      ["Bisakah rug pull terjadi walaupun LP sudah dibakar?", "Bisa, lewat mint alih-alih pool. Kalau mint authority masih hidup, pasokan bisa dicetak dan dijual ke dalam pool yang sudah dibakar; kalau freeze authority masih hidup di Token-2022, holder bisa dibekukan; kalau satu wallet memegang seperempat pasokan, ia bisa menjual kapan saja. Membakar LP menutup satu dari beberapa jalur, dan jalur termurah untuk diperiksa — bukan satu-satunya yang penting."],
      ["Berapa persen LP yang bisa dianggap terkunci?", "Baca angkanya, jangan dibulatkan. Kalau pasokan LP dibakar dan ada sebagian kecil di wallet, bagian itu tetap bisa menarik likuiditas yang sepadan. Yang menentukan risiko adalah jumlah bagian di wallet ditambah bagian yang lock-nya berakhir dekat, dibandingkan dengan kedalaman pool — bukan badge yang menulis 97%."]
    ],
    utm: "id_guides_lpburnlock"
  },

  /* ==================================================================
     ID · 8 — tanda tangan wallet drainer
     ================================================================== */
  {
    lang: "id",
    slug: "solana-wallet-drainer-signatures",
    date: "2026-12-10",
    title: "Wallet Drainer Solana: Tanda Tangan yang Mengosongkan",
    desc: "Drainer tidak butuh seed phrase Anda: satu tanda tangan cukup. Empat jenis permintaan yang mengosongkan wallet Solana, cara membacanya, dan apa yang harus dilakukan sepuluh menit pertama.",
    keywords: "wallet drainer solana, tanda tangan mencurigakan solana, wallet kosong tiba tiba, cabut approval solana, phishing kripto, set authority, permanent delegate",
    eyebrow: "Panduan 08 · Keamanan wallet",
    h1: "Wallet drainer Solana: tanda tangan yang mengosongkan wallet",
    lede: "Drainer tidak membutuhkan frase pemulihan Anda dan tidak perlu membobol apa pun. Ia hanya membutuhkan satu tanda tangan Anda, yang diberikan sambil mengira itu hal lain. Panduan ini menunjukkan empat permintaan yang mengosongkan wallet, jalur datangnya, dan apa yang harus dilakukan pada sepuluh menit pertama setelah salah tanda tangan.",
    badges: ["4 permintaan", "176 alat · gratis", "Data publik", "Tanpa wallet"],
    tldr: [
      "<b>Seluruh pengosongan muat dalam satu tanda tangan.</b> Membaca transaksi sebelum menyetujuinya adalah pertahanan lengkapnya — tidak ada lapisan kedua setelahnya.",
      "<b>Empat permintaan</b> mengosongkan wallet: approve, transfer, close account, dan set authority. Token Token-2022 bisa menambah yang kelima, permanent delegate.",
      "<b>Kalau Anda sudah menandatangani</b>: cabut approval, pindahkan sisa saldo ke wallet baru, dan periksa apakah ada perubahan authority — <a href=\"/#scanPanel\">pemeriksaan gratis tanpa wallet di sini</a>."
    ],
    quick: {
      head: "Yang mengosongkan wallet bukan hack, tetapi persetujuan",
      lines: [
        "<b>Approve</b> memberi kunci lain hak untuk membelanjakan token Anda. Itu permintaan paling umum dan paling sering terlewat.",
        "<b>Transfer</b> memindahkan saldo saat itu juga. Pengosongan bisa tampak seperti transaksi normal kalau antarmukanya menyembunyikan nilai.",
        "<b>Close account dan set authority</b> hampir tidak pernah sah bagi orang yang hanya ingin membeli atau mengklaim sesuatu.",
        "<b>Menolak tidak berbiaya</b>: tanpa tanda tangan tidak ada transaksi, dan wallet tetap utuh."
      ]
    },
    sections: [
      {
        h2: "Bagaimana pengosongan sebenarnya terjadi",
        blocks: [
          { p: "Gambaran peretas yang membobol server tidak menggambarkan apa yang terjadi di Solana. Di sana transaksi hanya melakukan apa yang diperintahkannya, dan transaksi hanya ada setelah Anda menandatanganinya. Pengosongan adalah transaksi yang dirancang agar terlihat seperti hal lain: klaim airdrop, verifikasi wallet, atau pengambilan token." },
          { p: "Karena itu pertahanannya selalu sama: baca apa yang ditampilkan wallet sebelum menyetujui. Ketika wallet menampilkan program, instruksi dan nilainya, bacaan itu cukup untuk menolak. Ketika wallet hanya menampilkan ringkasan umum, permintaannya sudah mencurigakan." },
          { note: "Tidak ada situs jujur yang meminta frase pemulihan Anda. Permintaan seed bukan drainer canggih: itu versi paling kasar dari pencurian yang sama, dan harus langsung ditutup." }
        ]
      },
      {
        h2: "Empat jenis permintaan",
        blocks: [
          { p: "Setiap pengosongan yang perlu Anda kenali adalah gabungan beberapa instruksi standar. Instruksi itu ada untuk penggunaan yang sah, dan itulah yang membuatnya efektif." },
          { table: {
            head: ["Permintaan", "Apa yang dilakukannya", "Apa yang dibaca sebelum menandatangani"],
            rows: [
              ["Approve (delegate)", "memberi kunci lain hak membelanjakan token Anda", "alamat delegate dan apakah nilainya tidak terbatas"],
              ["Transfer", "memindahkan SOL atau token sekarang", "alamat tujuan dan nilai persisnya"],
              ["Close account", "menutup akun dan mengirim saldonya ke alamat lain", "siapa yang menerima saldo penutupan"],
              ["Set authority", "mengganti pemilik mint atau akun", "apakah pemilik baru alamat yang tidak Anda kenal"],
              ["Permanent delegate (Token-2022)", "memberi satu kunci hak memindahkan saldo selamanya", "apakah mint memiliki ekstensi ini sebelum Anda masuk"]
            ]
          } },
          { p: "Satu transaksi bisa merangkai beberapa instruksi sekaligus: satu approve, satu transfer dan satu close account dalam satu permintaan. Karena itu kebiasaan yang benar adalah membaca seluruh daftar instruksi, bukan menghafal nama instruksi berbahaya." },
          { warn: "Approve dengan nilai tidak terbatas adalah jalur paling sunyi. Setelah ditandatangani, pihak lain bisa menunggu berminggu-minggu dan membelanjakan kapan saja, tanpa permintaan baru dan tanpa konfirmasi baru dari Anda." }
        ]
      },
      {
        h2: "Lima jalur datangnya drainer",
        blocks: [
          { ul: [
            "<b>Airdrop palsu</b> — sebuah halaman menyatakan Anda menerima token dan meminta tanda tangan untuk 'mengklaimnya'.",
            "<b>Link di ruang obrolan</b> — Discord, Telegram dan X dengan tautan pendek yang membuka halaman tiruan proyek nyata.",
            "<b>Mint palsu</b> — situs peluncuran yang meniru aslinya dan meminta approval sebelum 'melepas' pembelian.",
            "<b>Alat 'verifikasi' wallet</b> — permintaan koneksi datang bersama tanda tangan yang bukan sekadar membaca.",
            "<b>Iklan berbayar</b> — hasil pertama pencarian nama proyek sering kali salinan yang dibayar."
          ] },
          { p: "Tidak satu pun jalur ini membutuhkan kesalahan teknis. Semuanya bergantung pada ketergesaan: semakin mendesak situsnya, semakin lambat sebaiknya Anda membaca." }
        ]
      },
      {
        h2: "Cara membaca permintaan di wallet",
        blocks: [
          { ol: [
            "Buka detail transaksi, bukan ringkasannya. Ringkasan adalah teks situs; detail berasal dari wallet.",
            "Lihat program yang dipanggil: kalau program token, baca instruksi persisnya; kalau program tak dikenal, berhenti.",
            "Cari alamat delegate, alamat tujuan dan pemilik baru. Kalau salah satunya tidak dikenal, jangan tanda tangani untuk 'mencoba'.",
            "Periksa apakah ada lebih dari satu instruksi dalam transaksi yang sama. Permintaan sederhana yang menjadi tiga permintaan bukan permintaan sederhana.",
            "Kalau tidak bisa membacanya, tolak. Menolak tidak kehilangan apa pun: transaksi tidak ada sampai ditandatangani."
          ] },
          { fine: "Sebaiknya punya wallet terpisah untuk menguji situs baru. Wallet yang menyimpan nilai tidak perlu mengenal situs yang sedang ramai — pemisahan itu berbiaya satu transaksi dan menyelesaikan sebagian besar masalah." }
        ]
      },
      {
        h2: "Kalau Anda sudah menandatangani: sepuluh menit pertama",
        blocks: [
          { ol: [
            "Cabut semua approval, mulai dari token yang masih bernilai. Bisa dilakukan di wallet itu sendiri atau dengan membaca akun token langsung.",
            "Pindahkan SOL dan token yang tersisa ke wallet yang kuncinya tidak pernah terekspos. Lakukan sebelum menyelidiki: penyerang bisa sedang menunggu setoran berikutnya.",
            "Cari instruksi SetAuthority di mint mana pun yang milik Anda. Kalau ada, mint itu bukan lagi milik Anda dan pencabutan tidak membatalkannya.",
            "Berhenti memakai alamat itu untuk menyetujui dan menghubungkan apa pun. Perlakukan sebagai sudah terekspos walaupun approval sudah dibersihkan.",
            "Jangan membayar untuk 'pemulihan'. Di Solana tidak ada pengembalian dana, dan pihak yang menawarkan pemulihan membidik sisa saldo Anda."
          ] },
          { warn: "Kecepatan lebih bernilai daripada penyelidikan. Setiap menit yang dipakai mencoba memahami apa yang terjadi adalah menit di mana approval masih hidup." }
        ]
      },
      {
        h2: "Apa yang tidak bisa diselamatkan pemeriksaan ini",
        blocks: [
          { p: "Tanda tangan yang sudah diberikan tidak bisa dibatalkan. Kalau transaksinya sudah dikonfirmasi, saldonya sudah pergi dan tidak kembali: transaksi di Solana bersifat final, tanpa pengembalian dana dan tanpa proses pemulihan." },
          { p: "Dan membaca transaksi tidak melindungi dari mint yang buruk. Token dengan transfer hook, biaya tinggi atau freeze authority tetap ada setelah Anda melewati wallet; untuk itu jalurnya adalah <a href=\"/id/guides/solana-token-check-before-buying.html\">pemeriksaan sebelum membeli</a>." },
          { fine: "Dua kebiasaan menyelesaikan hampir seluruh risiko ini: membaca setiap permintaan sebelum menandatangani, dan memisahkan wallet untuk nilai dari wallet untuk mencoba. Keduanya tidak memerlukan alat berbayar." }
        ]
      }
    ],
    howto: {
      name: "Audit wallet setelah tanda tangan mencurigakan",
      description: "Empat langkah pada menit-menit pertama, sesuai urutan hal yang masih bisa diselamatkan.",
      totalTime: "PT6M",
      supply: "Alamat wallet",
      steps: [
        { name: "Cabut approval yang terbuka", text: "Buka layar approval di wallet atau baca akun token langsung. Cabut setiap delegate, mulai dari token yang masih bernilai." },
        { name: "Pindahkan sisanya", text: "Kirim SOL dan token yang tersisa ke wallet yang kuncinya tidak pernah terekspos. Lakukan sebelum menyelidiki; penyerang bisa menunggu setoran berikutnya." },
        { name: "Cari perubahan authority", text: "Cari instruksi SetAuthority di mint mana pun yang milik Anda. Kalau sudah terjadi, mint itu bukan milik Anda lagi dan pencabutan tidak mengembalikannya." },
        { name: "Berhenti memakai alamat itu", text: "Perlakukan alamat itu sebagai sudah terekspos untuk approval dan koneksi berikutnya, walaupun semua yang terlihat sudah dibersihkan." },
        { name: "Catat apa yang terjadi", text: "Catat program yang dipanggil, instruksinya dan alamat tujuan. Catatan itu berguna untuk mengenali perangkap yang sama pada tautan berikutnya." }
      ]
    },
    toolsHead: "Empat layar gratis untuk memeriksa sebelum menandatangani",
    toolsIntro: "Pembacaan data publik, tanpa wallet terhubung dan tanpa pendaftaran — apa yang dilakukan transaksi terlihat sebelum Anda menekan setuju.",
    tools: [
      ["Pemindai token", "Ekstensi Token-2022, termasuk permanent delegate dan transfer hook, yang tetap berlaku walaupun approval sudah dicabut.", "/#scanPanel"],
      ["Cek sebelum beli", "Urutan delapan langkah supaya tidak masuk ke mint yang sudah terkunci sejak lahir.", "/#scanPanel"],
      ["289 pemindaian siap baca", "Kasus nyata token dengan hook, biaya dan pembekuan, untuk mengenali polanya.", "/scan/"],
      ["Panduan rug pull", "Lima jalur rug pull dan jejak on-chain yang ditinggalkan masing-masing.", "/id/guides/solana-rugpull-check.html"]
    ],
    faq: [
      ["Bisakah drainer mendapatkan frase pemulihan saya?", "Tidak perlu. Satu approval atau satu transfer sudah mengosongkan wallet, dan keduanya tidak meminta kunci. Situs yang meminta frase pemulihan menjalankan versi paling kasar dari pencurian yang sama dan harus segera ditutup, tanpa mengetik apa pun."],
      ["Apa yang terjadi kalau saya menolak tanda tangan?", "Tidak ada. Tidak ada transaksi sebelum tanda tangan Anda, dan permintaan yang ditolak membiarkan wallet utuh. Seluruh risikonya ada pada tanda tangan yang Anda kirim, dan karena itu membaca permintaan sebelum menyetujui adalah pertahanan seluruhnya."],
      ["Bisakah dana dipulihkan setelah wallet dikosongkan?", "Tidak. Transaksi di Solana bersifat final dan tidak ada pengembalian dana atau proses pemulihan. Pihak yang menghubungi Anda setelahnya menawarkan pemulihan sedang menjalankan penipuan kedua, membidik wallet yang sama atau biaya di muka."],
      ["Apakah approval satu-satunya jalur pengosongan?", "Tidak. Transfer, close account, set authority dan akun token berbahaya juga ada, dan satu transaksi bisa merangkai beberapa sekaligus. Karena itu kebiasaannya adalah membaca instruksinya, bukan menghafal nama satu instruksi berbahaya."],
      ["Bagaimana mencabut approval di Solana?", "Di sebagian besar wallet ada layar approval atau koneksi yang memuat daftar delegate per token, dan setiap barisnya punya opsi mencabut. Kalau wallet tidak menampilkannya, akun token bisa dibaca dan approval dicabut lewat program token. Biayanya satu transaksi kecil per pencabutan, dan sebaiknya dimulai dari token yang masih bernilai."]
    ],
    utm: "id_guides_drainer"
  }
];

module.exports = { GUIDES_INTL_ID2 };
