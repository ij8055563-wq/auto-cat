/* =====================================================================
   Indonesian guide batch — two pages beyond the three /id/ already had.

   Playbook 143 names three queries for Indonesia: "cek token solana",
   "cara cek rugpull" and "apa itu mint authority". The rug pull page has
   been live since batch 2 and the holder-distribution page since batch 4,
   so this file writes the two that were missing, in the same English-slug
   convention every other market uses:

     1. /id/guides/solana-token-check-before-buying.html
        the eight-step pre-buy check, one place to start
     2. /id/guides/what-is-mint-authority.html
        what the mint authority is, how to read it, what revoking it
        does and does not fix

   Same shape as the earlier batches: five or more sections, a three-line
   TL;DR, a quick-answer card, a HowTo, four free-tool cards and four FAQ
   entries. Copy is written in Indonesian. Free public data only, no
   wallet, no profit promise, no holder count, and a closing section on
   what the check cannot prove.
   ===================================================================== */
"use strict";

const GUIDES_INTL_ID = [

  /* ==================================================================
     ID · 1 — cek token Solana sebelum beli (the eight-step order)
     ================================================================== */
  {
    lang: "id",
    slug: "solana-token-check-before-buying",
    date: "2026-12-10",
    title: "Cek Token Solana Sebelum Beli: Delapan Langkah",
    desc: "Cara cek token Solana sebelum membeli: izin mint dan freeze, likuiditas dan LP, distribusi holder, sampai simulasi jual. Delapan langkah, data publik gratis, tanpa wallet.",
    keywords: "cek token solana, cara cek token solana, token solana aman atau tidak, periksa kontrak solana, rugcheck solana, likuiditas token solana, simulasi jual",
    eyebrow: "Panduan 04 · Urutan pemeriksaan",
    h1: "Cek token Solana sebelum beli: delapan langkah yang dibaca berurutan",
    lede: "Antara melihat ticker dan menekan tombol beli ada satu menit yang menentukan. Delapan pemeriksaan di bawah ini disusun dari yang paling murah ke yang paling mahal, dan masing-masing menjawab satu pertanyaan saja — supaya Anda berhenti di tempat yang benar, bukan di tempat yang paling ramai dibicarakan.",
    badges: ["8 langkah", "176 alat · gratis", "Data publik", "Tanpa wallet"],
    tldr: [
      "Cek token bukan satu skor. Delapan pembacaan berbeda — alamat mint, dua izin, likuiditas, distribusi, dan pintu keluar — dan tidak ada yang bisa menggantikan yang lain.",
      "Urutannya penting: baca izin mint dan freeze lebih dulu, karena kalau salah satunya masih hidup, angka lain kehilangan sebagian besar artinya.",
      "Bukti terakhir yang tidak bisa digantikan daftar izin adalah satu putaran kecil beli lalu jual. Kalau penjualan gagal, itu sudah jawabannya."
    ],
    quick: {
      head: "Mulai dari izin mint, akhiri dengan simulasi jual",
      lines: [
        "<b>Alamat mint</b> diambil dari pool tempat perdagangan terjadi, bukan dari komentar atau pesan grup. Ticker yang sama bisa dipakai banyak token.",
        "<b>Izin mint dan freeze</b> adalah dua tanda tangan yang bisa mengubah pasokan atau membekukan akun Anda. Keduanya dibaca di akun mint.",
        "<b>Likuiditas</b> dilihat dari pool terdalam: LP dibakar atau dikunci, dan seberapa dalam pool itu untuk ukuran posisi Anda.",
        "<b>Pintu keluar</b> diuji terakhir: simulasi jual dengan ukuran Anda, lalu satu putaran kecil. Grafik tidak membuktikan Anda bisa keluar."
      ]
    },
    sections: [
      {
        h2: "Kenapa cek token bukan satu skor",
        blocks: [
          { p: "Skor risiko dari layar mana pun menjawab satu pertanyaan: apakah kontraknya punya jalur untuk mencetak pasokan atau membekukan akun. Itu pemeriksaan yang berguna, dan itu juga yang paling sering dibagikan orang. Masalahnya, banyak pembeli berhenti di situ." },
          { ul: [
            "<b>Tentang kontrak</b> — bisakah tim menambah pasokan, membekukan akun, atau memasang biaya jual. Ini yang dibaca skor.",
            "<b>Tentang pasar</b> — seberapa dalam pool, berapa biaya yang Anda bayar saat masuk, dan berapa yang Anda terima saat keluar. Skor tidak membacanya.",
            "<b>Tentang kepemilikan</b> — siapa yang memegang sisa pasokan setelah pool dikeluarkan. Skor juga tidak membacanya."
          ] },
          { note: "Skor yang tinggi tidak salah. Ia hanya menjawab sepertiga pertanyaan, dan dua pertanyaan lainnya adalah tempat kerugian paling sering terjadi." }
        ]
      },
      {
        h2: "Langkah 1–3: alamat mint, akun mint, dan dua izin",
        blocks: [
          { p: "Mulai dari alamat, bukan dari nama. Buka pool tempat token diperdagangkan di DexScreener atau GeckoTerminal, lalu salin alamat mint dari halaman pool itu. Alamat dari komentar, pesan grup, atau hasil pencarian nama bisa milik token lain dengan ticker yang sama." },
          { table: { head: ["Yang dibaca", "Di mana", "Jawaban yang dicari"], rows: [
            ["Alamat mint", "Halaman pool di DexScreener atau GeckoTerminal", "Satu alamat yang sama di semua tempat"],
            ["Mint authority", "Akun mint di explorer atau panel RugCheck", "Kosong (dicabut) atau masih berisi alamat"],
            ["Freeze authority", "Akun mint yang sama", "Kosong, kecuali Anda siap akun Anda dibekukan"],
            ["Ekstensi Token-2022", "Daftar ekstensi di akun mint", "Transfer hook, biaya transfer, permanent delegate"]
          ] } },
          { p: "Kalau salah satu izin masih hidup, risiko yang tersisa besar dan langkah berikutnya menjadi kurang berarti: tim masih bisa mencetak pasokan baru atau membekukan akun Anda sebelum Anda sempat menjual. Untuk mint Token-2022, daftar ekstensi menambah tiga jalur lain yang bisa memblokir penjualan tanpa izin freeze sama sekali." }
        ]
      },
      {
        h2: "Langkah 4–5: likuiditas dan kedalaman pool",
        blocks: [
          { p: "Kalau token punya beberapa pool, yang paling dalam adalah acuannya. Sering kali hanya pool kecil yang LP-nya dibakar, sementara perdagangan sebenarnya terjadi di pool lain yang likuiditasnya masih dipegang dompet pribadi." },
          { ul: [
            "<b>Burn</b> — token LP dikirim ke alamat tanpa kunci, jadi pool tidak bisa ditarik. Ini yang paling kuat.",
            "<b>Lock</b> — program menahan LP sampai tanggal tertentu. Tanggal itu dan kemungkinan pelepasan lebih awal adalah seluruh ceritanya.",
            "<b>Dompet pribadi</b> — tidak ada jaminan; isi pool bisa hilang dalam satu transaksi."
          ] },
          { p: "Periksa juga izin mint dari mint LP. Kalau pasokan LP sudah nol tetapi izinnya masih hidup, likuiditas baru bisa ditambahkan dan komposisi pool berubah. Burn yang bisa dicetak ulang bukan burn." },
          { fine: "Kedalaman pool dibandingkan dengan posisi Anda, bukan dengan harga. Wallet yang memegang 5% pasokan di pool $30 ribu adalah sebagian besar sisi jual; di pool $500 ribu, jumlah yang sama bisa diserap tanpa banyak gerak." }
        ]
      },
      {
        h2: "Langkah 6–7: distribusi pasokan dan asal dana",
        blocks: [
          { p: "Jumlah holder bukan ukuran keamanan. Satu posisi bisa dipecah ke banyak wallet, sehingga daftar holder terlihat lebar sementara satu kelompok menguasai pasokan. Yang dibaca adalah pangsa wallet terbesar setelah alamat pool dikeluarkan, lalu sisa pasokan dari wallet yang membeli di slot peluncuran." },
          { p: "Wallet yang didanai dari sumber yang sama, membeli dengan jumlah hampir identik, pada slot yang sama, adalah satu tangan. Peta klaster menunjukkan hal ini lebih cepat daripada tabel, dan pasokan gabungannya biasanya jauh lebih besar daripada holder terbesar yang terlihat." },
          { note: "Kalau ada dua alamat yang memegang porsi besar dan keduanya didanai dari satu sumber, tanyakan berapa yang akan mereka jual, bukan berapa wallet yang ada di daftar." }
        ]
      },
      {
        h2: "Langkah 8: simulasi jual, lalu satu putaran kecil",
        blocks: [
          { p: "Bagian paling kejam dari token bermasalah bukan harga, tetapi pintu keluar. Ada token yang bisa dibeli tanpa masalah dan gagal dijual. Di situ harga di grafik tidak berarti apa-apa." },
          { ol: [
            "Jalankan simulasi jual dengan ukuran posisi Anda terhadap pool terdalam.",
            "Baca selisih antara harga kutipan dan harga rata-rata yang akan Anda terima.",
            "Kalau masih ingin masuk, beli jumlah kecil dan jual segera. Baca pesan error transaksi kalau gagal.",
            "Catat hasilnya: biaya masuk, biaya keluar, dan selisihnya. Itu harga tiket Anda, bukan kerugian."
          ] },
          { warn: "Token yang simulasi jualnya gagal tidak layak dibeli, seberapa bagus pun grafiknya. Kegagalan itu sudah merupakan jawabannya." }
        ]
      },
      {
        h2: "Tanda bahaya di luar delapan langkah",
        blocks: [
          { p: "Delapan langkah di atas membaca rantai. Ada beberapa hal di luar rantai yang sering dipakai untuk membuat pemeriksaan terasa lebih baik daripada kenyataannya." },
          { ul: [
            "<b>Badge dan klaim audit</b> yang tidak bisa dibuka: kalau laporan audit tidak bisa diakses, anggap tidak ada.",
            "<b>Boost berbayar</b> di halaman pemantau harga. Itu iklan, bukan penilaian.",
            "<b>Komentar \"community takeover\"</b> di ruang obrolan, sementara pasokan besar tetap di tangan yang sama.",
            "<b>Harga naik rapi tanpa volume</b> di pool tipis: mudah dibuat dan mudah dibalik.",
            "<b>Ticker yang sama, alamat berbeda</b> di setiap tautan. Selalu cocokkan alamat mint sebelum menempel apa pun."
          ] },
          { fine: "Satu kebiasaan yang menyelamatkan lebih banyak uang daripada alat apa pun: tempel alamat mint, jangan pernah mencari token dari namanya." }
        ]
      },
      {
        h2: "Apa yang tidak bisa dibuktikan oleh pemeriksaan ini",
        blocks: [
          { p: "Izin kosong dan LP dibakar tidak menjamin harga naik. Pemeriksaan hanya mengurangi jalur bagi tim untuk mengambil uang Anda secara langsung; permintaan pasar adalah hal lain." },
          { p: "Janji di luar rantai juga tidak terlihat: rencana listing, perjanjian dengan market maker, niat wallet besar. Tidak satu pun tercatat di rantai, dan tidak ada alat yang bisa membacanya." },
          { warn: "Pemeriksaan adalah potret satu menit. Izin bisa dicabut malam ini, pasokan besar bisa dijual besok pagi. Baca ulang sebelum menambah posisi, bukan hanya sebelum membeli." }
        ]
      }
    ],
    howto: {
      name: "Urutan cek token Solana dalam lima menit",
      description: "Dari alamat mint sampai simulasi jual, semua dengan data publik gratis dan tanpa menghubungkan wallet.",
      totalTime: "PT5M",
      supply: "Alamat mint",
      steps: [
        { name: "Ambil alamat mint dari pool", text: "Buka pool di DexScreener atau GeckoTerminal dan salin alamat mint dari sana. Jangan mengambil alamat dari komentar atau hasil pencarian nama." },
        { name: "Baca dua izin di akun mint", text: "Pastikan mint authority dan freeze authority kosong. Kalau salah satunya masih hidup, risiko yang tersisa besar dan sisa pemeriksaan menjadi kurang relevan." },
        { name: "Periksa ekstensi Token-2022", text: "Kalau mint memakai Token-2022, buka daftar ekstensinya: transfer hook, biaya transfer, permanent delegate, dan status akun default bisa memblokir penjualan." },
        { name: "Temukan pool terdalam dan status LP", text: "Pakai pool dengan likuiditas terbesar. Bandingkan pasokan mint LP dengan saldo alamat bakar, atau baca tanggal lock kalau LP ditahan program." },
        { name: "Baca konsentrasi dan asal dana", text: "Lihat pangsa wallet terbesar setelah pool dikeluarkan, lalu sisa pasokan dari pembeli slot awal. Kelompokkan wallet menurut pembayar biaya pertamanya." },
        { name: "Simulasikan penjualan Anda", text: "Jalankan simulasi jual sebesar posisi Anda di pool itu, baca harga rata-rata dan biayanya. Kalau angkanya jauh di bawah kutipan, keluar secara ekonomi sudah tidak ada." }
      ]
    },
    toolsHead: "Empat layar gratis untuk urutan ini",
    toolsIntro: "Tanpa wallet dan tanpa pendaftaran, AutoCat menampilkan data publik yang sama yang Anda baca manual di explorer — ditambah perbandingan dengan laporan token lain.",
    tools: [
      ["Pemindai token", "Satu tempel alamat mint: izin mint dan freeze, status LP, konsentrasi holder, dan skor kontrak dalam satu layar.", "/#scanPanel"],
      ["X-ray bundel", "Mengelompokkan pembeli slot awal menurut sumber dana dan menghitung sisa pasokan mereka.", "/#bubblePanel"],
      ["Simulator dampak jual", "Harga rata-rata yang Anda terima kalau menjual sebesar posisi Anda di pool itu sekarang.", "/#whale-cluster"],
      ["289 pemindaian siap baca", "Contoh nyata laporan baik dan buruk, supaya Anda tahu seperti apa angka yang normal.", "/scan/"]
    ],
    faq: [
      ["Apakah perlu wallet atau akun untuk cek token di AutoCat?", "Tidak. Semua pemeriksaan membaca data publik dan tidak meminta wallet, tanda tangan, atau pendaftaran. Anda hanya menempel alamat mint, dan tidak ada yang bisa dipindahkan dari akun Anda karena tidak ada koneksi ke akun Anda."],
      ["Berapa lama cek token sebelum membeli?", "Delapan langkah di atas biasanya selesai dalam lima menit kalau pool dan mint-nya sederhana. Bagian yang paling lama adalah simulasi jual dan satu putaran kecil beli-jual, karena dua hal itu melibatkan transaksi sungguhan."],
      ["Skor risiko yang tinggi berarti token aman?", "Tidak. Skor membaca kontrak — izin dan beberapa penanda risiko — bukan kedalaman pool, bukan konsentrasi pasokan, dan bukan niat pemegang besar. Token dengan skor tinggi di pool tipis tetap bisa kehilangan sebagian besar nilainya dalam satu penjualan."],
      ["Kenapa alamat mint harus diambil dari pool, bukan dari nama token?", "Karena nama dan ticker bisa dipakai ulang tanpa batas. Dua token berbeda bisa memakai ticker yang sama, dan yang dibagikan di komentar sering kali yang lebih baru dan lebih tipis. Alamat dari halaman pool memastikan Anda memeriksa token yang benar-benar diperdagangkan."]
    ],
    utm: "id_guides_tokencheck"
  },

  /* ==================================================================
     ID · 2 — apa itu mint authority
     ================================================================== */
  {
    lang: "id",
    slug: "what-is-mint-authority",
    date: "2026-12-10",
    title: "Apa Itu Mint Authority? Izin Cetak Token Solana",
    desc: "Mint authority adalah izin untuk mencetak pasokan token baru. Tempat membacanya di akun mint, tiga kondisi yang sering tertukar, dan apa yang tidak dijamin setelah dicabut.",
    keywords: "apa itu mint authority, mint authority solana, mencabut mint authority, izin mint token solana, freeze authority, supply token solana",
    eyebrow: "Panduan 05 · Dasar token",
    h1: "Apa itu mint authority, dan kenapa dibaca paling awal",
    lede: "Mint authority adalah satu alamat yang boleh menambah pasokan token. Kalau alamat itu masih hidup, jumlah token yang Anda pegang bisa berubah besok tanpa satu transaksi jual pun dari pemegang lain. Karena itu status ini dibaca lebih dulu daripada grafik, likuiditas, atau jumlah holder.",
    badges: ["5 bagian", "176 alat · gratis", "Data publik", "Tanpa wallet"],
    tldr: [
      "Mint authority adalah alamat yang berhak memanggil mintTo dan menambah pasokan. Kalau kosong, pasokan tetap; kalau berisi alamat, pasokan bisa bertambah kapan saja.",
      "Statusnya dibaca di akun mint di rantai, bukan di badge launchpad atau di situs proyek.",
      "Mencabutnya hanya menutup satu jalur: pemegang besar, LP yang tidak dikunci, freeze authority, dan ekstensi Token-2022 tetap ada."
    ],
    quick: {
      head: "Satu bidang di akun mint yang menjawab banyak hal",
      lines: [
        "<b>Kosong</b> berarti tidak ada yang bisa mencetak lagi; pasokan yang ada sekarang adalah seluruh pasokan selamanya.",
        "<b>Berisi alamat</b> berarti pemegang kunci itu bisa menambah pasokan kapan saja, termasuk setelah LP dibakar.",
        "<b>Bukan jaminan harga</b>: pasokan tetap bisa dijual, pool tipis tetap tipis, dan permintaan pasar tidak ikut berubah.",
        "<b>Periksa mint LP juga</b>, karena izin yang sama pada token LP bisa mengubah komposisi pool dan likuiditasnya."
      ]
    },
    sections: [
      {
        h2: "Definisi: satu alamat, satu wewenang",
        blocks: [
          { p: "Setiap token SPL punya akun mint. Akun itu menyimpan tiga hal penting: jumlah pasokan yang beredar, jumlah desimal, dan dua alamat opsional — mint authority dan freeze authority. Mint authority adalah satu-satunya alamat yang bisa menandatangani instruksi mintTo, yaitu instruksi yang menambah pasokan." },
          { p: "Kalau bidang itu kosong, tidak ada kunci yang bisa menambah pasokan. Pasokan menjadi tetap: yang beredar hari ini adalah seluruh pasokan yang akan pernah ada, kecuali token dibakar oleh pemegangnya." },
          { note: "Jangan tertukar dengan pemilik program token. Pemilik akun mint adalah program SPL Token, bukan tim. Yang menentukan apakah pasokan bisa bertambah adalah mint authority, bukan pemilik akun." }
        ]
      },
      {
        h2: "Kenapa ini angka pertama yang dibaca",
        blocks: [
          { p: "Menambah pasokan berarti mengencerkan pangsa Anda. Token dengan pasokan satu miliar yang kemudian ditambah seratus juta membuat setiap persen yang Anda pegang turun sekitar sembilan persen, tanpa harga bergerak. Itu aritmetika, bukan opini." },
          { p: "Jalurnya sederhana: cetak pasokan baru, jual ke pool, harga turun. Tidak perlu izin siapa pun, tidak perlu mengubah kontrak, dan tidak ada yang bisa dihentikan pembeli. Inilah kenapa pemeriksaan lain menjadi kurang berarti kalau izin ini masih hidup." },
          { warn: "\"LP sudah dibakar\" bukan jawaban untuk mint authority yang hidup. LP mengunci likuiditas; mint authority mengubah pasokan. Keduanya jalur yang berbeda menuju kerugian yang sama." }
        ]
      },
      {
        h2: "Cara membacanya di explorer",
        blocks: [
          { p: "Tempel alamat mint di Solana Explorer atau Solscan, lalu cari bagian mint. Yang dicari hanya dua baris: Mint Authority dan Freeze Authority. Di banyak explorer, nilai kosong ditampilkan sebagai tanda hubung, \"null\", atau \"disabled\"." },
          { table: { head: ["Yang terlihat", "Artinya", "Yang perlu dilakukan"], rows: [
            ["Authority kosong atau null", "Tidak ada yang bisa mencetak", "Lanjut ke likuiditas dan distribusi"],
            ["Authority berisi alamat wallet", "Satu kunci bisa menambah pasokan kapan saja", "Anggap pasokan tidak tetap; kurangi atau lewati"],
            ["Authority berisi program atau PDA", "Bisa mencetak, tetapi lewat aturan program", "Baca programnya; label saja tidak cukup"],
            ["Freeze authority masih hidup", "Akun Anda bisa dibekukan saat menjual", "Risiko terpisah, sering lebih berbahaya"]
          ] } },
          { p: "Untuk mint Token-2022, periksa juga daftar ekstensi: permanent delegate, transfer hook, biaya transfer, dan status akun default. Keempatnya bisa mencegah penjualan tanpa izin freeze sama sekali." }
        ]
      },
      {
        h2: "Tiga kondisi yang sering tertukar",
        blocks: [
          { p: "Sebagian besar kesalahpahaman tentang mint authority datang dari tiga hal yang terlihat mirip di layar tetapi berbeda di rantai." },
          { ul: [
            "<b>Label \"renounced\" di launchpad</b> adalah tampilan, bukan akun mint. Bisa jadi label itu benar, bisa juga merujuk pada hal lain. Satu-satunya sumber adalah akun mint itu sendiri.",
            "<b>Authority yang dipegang program</b> tidak sama dengan dicabut. Kalau programnya bisa di-upgrade atau punya fungsi pencetakan, pasokan masih bisa bertambah — hanya lewat jalur yang berbeda.",
            "<b>Mint dicabut, freeze masih hidup</b> adalah kombinasi yang sangat umum: pasokan tetap, tetapi akun Anda bisa dikunci saat harga naik."
          ] },
          { note: "Baca dua baris itu bersamaan, bukan salah satunya. Pasokan yang tetap tidak menolong kalau akun Anda bisa dibekukan, dan akun yang bebas tidak menolong kalau pasokan bisa ditambah." }
        ]
      },
      {
        h2: "Cara mencabutnya, dan apa yang tidak berubah",
        blocks: [
          { p: "Pencabutan dilakukan di akun mint: dengan perintah spl-token authorize <alamat mint> mint --disable, atau lewat tombol di launchpad yang menyiapkan transaksi yang sama. Setelah transaksi terkonfirmasi, bidang itu menjadi kosong dan tidak bisa diisi kembali — mint baru harus dibuat kalau pasokan ingin ditambah lagi." },
          { p: "Yang berubah setelah dicabut hanya satu: tidak ada yang bisa menambah pasokan. Yang tidak berubah masih panjang." },
          { ul: [
            "Pemegang besar tetap bisa menjual pasokannya ke pool yang sama.",
            "LP yang tidak dibakar atau tidak dikunci tetap bisa ditarik.",
            "Freeze authority tetap bisa membekukan akun Anda.",
            "Ekstensi Token-2022 tetap berlaku, termasuk delegasi permanen dan biaya transfer."
          ] },
          { fine: "Mencabut mint authority adalah satu baris di akun mint. Itu bukan audit, bukan jaminan, dan bukan pengganti pemeriksaan likuiditas serta distribusi." }
        ]
      },
      {
        h2: "Apa yang tidak dibuktikan status authority",
        blocks: [
          { p: "Izin kosong membuktikan satu hal: tidak ada kunci yang bisa menambah pasokan. Ia tidak membuktikan bahwa tim tidak akan menjual, bahwa likuiditas akan bertahan, atau bahwa harga akan naik." },
          { p: "Janji di luar rantai tidak terlihat sama sekali: rencana listing, kesepakatan dengan market maker, unlock di masa depan, dan niat wallet besar. Tidak ada alat yang bisa membaca niat, dan tidak ada status di akun mint yang bisa menggantikannya." },
          { warn: "Pemeriksaan ini adalah potret satu menit. Izin bisa dicabut setelah Anda membeli, atau dicabut sejak awal sementara pasokan sudah terkonsentrasi di beberapa wallet. Baca ulang sebelum menambah posisi." }
        ]
      }
    ],
    howto: {
      name: "Cara memeriksa mint authority dalam tiga menit",
      description: "Dari alamat mint sampai membaca ekstensi, semua dengan data publik gratis dan tanpa menghubungkan wallet.",
      totalTime: "PT3M",
      supply: "Alamat mint",
      steps: [
        { name: "Ambil alamat mint", text: "Salin alamat mint dari halaman pool tempat token diperdagangkan, supaya Anda membaca token yang benar dan bukan salinan dengan ticker yang sama." },
        { name: "Buka akun mint di explorer", text: "Tempel alamat itu di Solana Explorer atau Solscan, lalu buka bagian mint. Jangan membaca dari situs proyek atau badge launchpad." },
        { name: "Baca Mint Authority dan Freeze Authority", text: "Keduanya sebaiknya kosong. Kalau salah satu berisi alamat, baca siapa pemegangnya dan apa yang bisa dilakukannya sebelum Anda memutuskan ukuran posisi." },
        { name: "Periksa ekstensi Token-2022", text: "Kalau mint memakai Token-2022, buka daftar ekstensinya: permanent delegate, transfer hook, biaya transfer, dan status akun default bisa memblokir penjualan." },
        { name: "Bandingkan dengan mint LP", text: "Periksa juga mint token LP dari pool. Kalau pasokan LP sudah nol tetapi izinnya masih hidup, likuiditas baru bisa ditambahkan dan komposisi pool berubah." }
      ]
    },
    toolsHead: "Empat halaman gratis untuk membaca yang sama",
    toolsIntro: "Tanpa wallet dan tanpa pendaftaran, AutoCat menampilkan izin dan ekstensi yang sama yang Anda baca manual di explorer, ditambah konteks dari laporan token lain.",
    tools: [
      ["Pemindai token", "Izin mint dan freeze, status LP, konsentrasi holder, dan skor kontrak dalam satu layar.", "/#scanPanel"],
      ["Glosarium: mint authority", "Definisi singkat dan istilah terkait — freeze authority, authority renounced, Token-2022 — masing-masing dengan hal yang perlu diperiksa.", "/glossary/mint-authority.html"],
      ["289 pemindaian siap baca", "Contoh nyata laporan dengan izin hidup dan izin dicabut, berdampingan dalam format yang sama.", "/scan/"],
      ["Simulator dampak jual", "Setelah izin dibaca, lihat berapa yang tersisa kalau pasokan besar di satu tangan dijual ke pool itu.", "/#whale-cluster"]
    ],
    faq: [
      ["Apakah mint authority bisa dikembalikan setelah dicabut?", "Tidak. Pencabutan mengosongkan bidang itu secara permanen; tidak ada transaksi yang bisa mengisinya kembali. Kalau tim ingin menambah pasokan setelahnya, mereka harus membuat mint baru, dan mint baru itu adalah token yang berbeda."],
      ["Apa bedanya mint authority dan freeze authority?", "Mint authority menambah pasokan, sedangkan freeze authority membekukan akun sehingga token tidak bisa dikirim atau dijual. Keduanya alamat opsional di akun mint yang sama, dan keduanya harus dibaca bersamaan karena risikonya berbeda."],
      ["Kalau mint authority sudah dicabut, apakah tokennya aman?", "Tidak otomatis. Pencabutan hanya menutup jalur penambahan pasokan. Pasokan bisa tetap terkonsentrasi di beberapa wallet, pool bisa dimiliki satu alamat, dan freeze authority atau ekstensi Token-2022 masih bisa menutup pintu keluar Anda."],
      ["Kenapa situs proyek bilang renounced padahal akun mint masih punya authority?", "Karena label di situs dan launchpad adalah tampilan, bukan akun mint. Label itu bisa benar, bisa merujuk pada hal lain, atau bisa sudah usang setelah mint diganti. Yang mengikat hanya bidang mint authority di akun mint yang Anda periksa sendiri di explorer."]
    ],
    utm: "id_guides_mintauth"
  }
];

module.exports = { GUIDES_INTL_ID };
