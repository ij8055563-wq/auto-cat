/* =====================================================================
   Turkish batch — the three guides that take /tr/ from four to seven
   (2026-12-18, playbook 407 follow-up, audit 1218).

   The /tr/ cluster opened on 2026-12-18 with four guides (rug pull,
   bundle wallets, honeypot, slippage and MEV) and a hub. Three of the
   eight-topic set were still missing, and the hub still introduced a
   "sniper botları" article that did not exist. This file writes the three
   missing Turkish guides, each one the Turkish member of an existing
   hreflang cluster:

     1. solana-token-check-before-buying — the eight-step order before a buy
     2. what-is-mint-authority         — the field, its states, and what a
                                          revocation does not fix
     3. solana-lp-burn-vs-lock-check   — burned versus locked, in five minutes

   Same shape as the other batches: six to eight sections, a three-line
   TL;DR, a four-line quick card, a HowTo of six steps, four free-tool
   cards and four or five FAQ entries. Copy is written in Turkish with the
   on-chain terms kept where a Turkish trader reads them that way (mint
   yetkisi, LP, slippage, transfer hook, dondurma yetkisi). Free public
   data only, no wallet, no profit promise, no holder count, and a closing
   section on what each check cannot prove. Every article links its own
   Turkish cluster and /#scanPanel.
   ===================================================================== */
"use strict";

const GUIDES_INTL_TR = [

  /* ==================================================================
     TR · 5 — Satın almadan önce token kontrolü
     ================================================================== */
  {
    lang: "tr",
    slug: "solana-token-check-before-buying",
    date: "2026-12-18",
    title: "Solana token kontrolü: satın almadan önce 8 adım",
    desc: "Mint adresi, iki yetki, Token-2022 uzantıları, LP ve havuz derinliği, sahiplik dağılımı ve satış testi: satın almadan önce sırayla sekiz kontrol.",
    keywords: "solana token kontrolü, satın almadan önce token kontrol, mint yetkisi, dondurma yetkisi, lp yakıldı mı, havuz derinliği, satış simülasyonu, ücretsiz açık veri, cüzdansız",
    eyebrow: "Rehber 05 · Satın almadan önce kontrol",
    h1: "Bir Solana tokenını satın almadan önce nasıl kontrol edersiniz: sırayla sekiz adım",
    lede: "Ticker ile al tuşu arasında bir dakika vardır ve kararı o dakika verir. Aşağıdaki sekiz kontrol en ucuzdan en pahalıya doğru gider; her biri tek bir soruyu yanıtlar, böylece en gürültülü yerde değil, doğru yerde durursunuz.",
    badges: ["8 adım", "176 araç · ücretsiz", "Açık veri", "Cüzdansız"],
    tldr: [
      "<b>Token kontrolü bir sertifika değildir.</b> Sekiz ayrı okumadır — mint adresi, iki yetki, likidite, dağılım ve çıkış — ve hiçbiri diğerinin yerini tutmaz.",
      "<b>Sıra önemlidir.</b> Önce mint ve yetkilere bakın: biri hâlâ açıksa sonrasındaki her şeyin ağırlığı azalır.",
      "<b>Son test küçüktür:</b> az alın ve hemen satın. Satış başarısız olursa cevap odur — <a href=\"/#scanPanel\">buradan cüzdansız ücretsiz kontrol</a>."
    ],
    quick: {
      head: "Mint yetkisiyle başlayın, satış testiyle bitirin",
      lines: [
        "<b>Mint adresi</b> tokenın gerçekten işlem gördüğü havuzun sayfasından kopyalanır; yorumdan veya sohbet grubundan değil: aynı ticker birden fazla tokenda bulunur.",
        "<b>Mint yetkisi ve dondurma yetkisi</b> yeni arz basabilen ya da hesabınızı dondurabilen iki imzadır; ikisi de mint hesabında yazılıdır.",
        "<b>Likidite</b> en derin havuzda okunur: LP yakılmış mı kilitli mi ve derinlik sizin boyutunuza yetiyor mu.",
        "<b>Çıkış</b> en sondadır: boyutunuzu simüle edin, girerseniz küçük bir gidiş-dönüş yapın. Grafik satabildiğinizi kanıtlamaz."
      ]
    },
    sections: [
      {
        h2: "Tek bir şeye bakacaksanız mint yetkisiyle başlayın, satış testiyle bitirin",
        blocks: [
          { p: "Tüm tarayıcılar bir risk notu döndürür ve o not tek bir soruyu yanıtlar: kontratta arz basmak ya da hesabınızı dondurmak için açık bir kapı var mı? Bu gerekli bir kontroldür ve en çok paylaşılanıdır. Sorun, birçok kişinin orada durup notu sertifika saymasıdır." },
          { ul: [
            "<b>Kontrat hakkında</b> — ekibin arz basıp basamadığı, hesapları dondurup dondurmadığı ya da satarken komisyon alıp almadığı. Notun okuduğu şey budur.",
            "<b>Piyasa hakkında</b> — havuzun ne kadar derin olduğu, girişin ne kadar pahalıya geldiği ve çıkarken ne kaldığı. Not bunu okumaz.",
            "<b>Sahiplik hakkında</b> — havuzdan artan arzı kimin tuttuğu ve o adresin ne zaman aldığı. Not bunu da okumaz."
          ] },
          { note: "Yüksek not bir hata değildir. Sorunun üçte birini yanıtlar; kalan iki üçlük ise zararın sık sık oluştuğu yerdedir: sığ bir havuz ve az sayıda elde toplanmış arz." }
        ]
      },
      {
        h2: "Token kontrolü neden tek bir puana indirgenmez",
        blocks: [
          { p: "Bir puanı güvenli sanmak en pahalı alışkanlıktır. Aynı token, puanı yüksekken ince bir havuzda tek satışla değer kaybedebilir; puanı ortalama bir tokenda ise arz geniş bir tabana yayılmış olabilir. Puan kontratı ölçer, piyasayı ve sahipliği ölçmez." },
          { p: "Bu yüzden kontrolü sıraya koymak gerekir: önce kontrat, sonra piyasa, sonra sahiplik, en sonda çıkış. Her adım bir öncekinden daha pahalıdır; ucuz olanı geçmeden pahalıya geçmek zaman kaybettirir." },
          { warn: "«LP yakıldı» mint yetkisi sorusunun cevabı değildir. LP likiditeyi kapatır, mint yetkisi arzı değiştirir. İki ayrı yol, aynı zararda buluşur." }
        ]
      },
      {
        h2: "1–3. adım: mint adresi, mint hesabı ve iki yetki",
        blocks: [
          { p: "İsimle değil adresle başlayın. DexScreener veya GeckoTerminal'de tokenın gerçekten işlem gördüğü havuzu açın ve mint adresini oradan kopyalayın. Yorumdan, Telegram grubundan ya da isim aramasından gelen bir adres, aynı tickerı taşıyan başka bir tokana ait olabilir." },
          { table: {
            head: ["Ne okuyorsunuz", "Nerede", "Neye bakıyorsunuz"],
            rows: [
              ["Mint adresi", "DexScreener veya GeckoTerminal'deki havuz sayfası", "her yerde aynı adres olduğuna"],
              ["Mint yetkisi", "Blok gezginindeki mint hesabı ya da RugCheck paneli", "boş mu (iptal) yoksa bir adres mi"],
              ["Dondurma yetkisi", "Aynı mint hesabı", "boş — değilse donmuş hesapla girin"],
              ["Token-2022 uzantıları", "Mint'in uzantı listesi", "transfer hook, transfer ücreti, kalıcı delege"]
            ]
          } },
          { p: "İki yetkiden biri bile açıksa kalan risk büyüktür ve sonraki adımların ağırlığı azalır: ekip siz satmadan önce arz basabilir ya da düşüşün ortasında hesabınızı dondurabilir. Token-2022 mintinde uzantı listesi, dondurma yetkisi olmasa bile satışı kilitleyen üç yol daha ekler." },
          { p: "Mint yetkisinin tek başına ne yaptığı ve iptal etmenin neyi çözmediği <a href=\"/tr/guides/what-is-mint-authority.html\">mint yetkisi rehberinde</a>." }
        ]
      },
      {
        h2: "4–5. adım: likidite ve havuz derinliği",
        blocks: [
          { p: "Birden fazla havuz varsa en derinine bakın. LP'nin yalnızca küçük havuzda yakılmış olması, gerçek hacmin likiditesi özel bir cüzdanda duran ikinci havuzda koşması sık görülür." },
          { ul: [
            "<b>Yakılmış (burn)</b> — LP tokenleri kimsenin anahtarına sahip olmadığı bir adrese gönderilmiştir; havuz artık çekilemez. Piyasadaki en güçlü taahhüttür.",
            "<b>Kilitli (lock)</b> — bir program LP'yi tutar ve bir tarihte geri verir. O tarih ve erken açılma imkânı hikâyenin tamamıdır.",
            "<b>Özel cüzdan</b> — hiçbir güvence yok: havuz tek işlemde kaybolabilir."
          ] },
          { p: "LP tokenının kendi mint yetkisini de okuyun. LP arzı sıfıra kadar yakılmış olsa bile yetki açıksa yeni LP basılıp havuz yeniden kurulabilir. Yeniden basılabilen bir yakım yakım değildir. Yöntem <a href=\"/tr/guides/solana-lp-burn-vs-lock-check.html\">LP yakıldı mı, kilitli mi</a> rehberinde." },
          { fine: "Havuz derinliğini fiyatla değil, kendi pozisyonunuzla karşılaştırın. Arzın yüzde beşini tutan bir cüzdan, otuz bin dolarlık havuzda dev bir satıştır; aynı miktar beş yüz bin dolarlık havuzda sorunsuz emilir." }
        ]
      },
      {
        h2: "6–7. adım: arz dağılımı ve paranın nereden geldiği",
        blocks: [
          { p: "Cüzdan saymak güvenliği ölçmez. Aynı pozisyon onlarca adrese dağılmış olabilir; liste geniş görünür ama arz hâlâ tek eldedir. Havuz adreslerini çıkarın, en büyük cüzdanların payına bakın, ardından ilk slottaki alıcılarda kalanı okuyun." },
          { p: "Aynı kaynaktan fonlanan, benzer tutarlarda alan ve aynı slotta giren cüzdanlar tek eldir. Küme haritası bunu tablodan hızlı gösterir ve toplam çoğu zaman görünen en büyük tutucudan epey yüksektir." },
          { ul: [
            "<b>En büyük cüzdanların toplamı</b> arzın çeyreğini geçiyorsa sat tuşuna basan fiyatı belirler.",
            "<b>Aynı fon kaynağı</b> cüzdanları tek elde toplar; yöntem <a href=\"/tr/guides/solana-bundle-wallet-check.html\">bundle cüzdan rehberinde</a>.",
            "<b>Geliştiricinin bakiyesi</b> en dürüst sinyaldir: hâlâ elindeyse henüz satmamıştır."
          ] },
          { note: "İki adresin payı büyükse ve ikisi de aynı kaynaktan fonlanmışsa «listede kaç cüzdan var» diye sormayın; «bu ikisi ne kadar satacak» diye sorun." }
        ]
      },
      {
        h2: "8. adım: satışı simüle edin, sonra küçük bir gidiş-dönüş yapın",
        blocks: [
          { p: "Sorunlu bir tokenın en sert darbesi fiyat değil, çıkıştır. Kolayca alınan ama satılamayan tokenlar vardır; orada grafikteki fiyat hiçbir anlam taşımaz." },
          { ol: [
            "Pozisyonunuzun büyüklüğünde satışı en derin havuzda simüle edin.",
            "Sonucu fiyatla karşılaştırın. Fark büyükse çıkış artık yoktur.",
            "Yine de girmek istiyorsanız küçük bir tutar alın ve hemen satın; satış başarısız olursa bir şeyi artırmadan önce hatayı okuyun.",
            "Sonucu not alın: giriş maliyeti, çıkış maliyeti ve aradaki fark. Sizin giriş fiyatınız budur, kaybınız değil."
          ] },
          { warn: "Satış simülasyonu almadan önce başarısız olan token, grafik ne kadar iyi görünürse görünsün alınmaz. Başarısızlık cevaptır." }
        ]
      },
      {
        h2: "Sekiz adımın dışındaki kırmızı bayraklar",
        blocks: [
          { p: "Sekiz adım zinciri okur. Zincir dışında, kontrolü olduğundan iyi göstermeye çalışan işaretler de vardır." },
          { ul: [
            "<b>«renounced» rozeti ve denetim</b> — bağlantısı açılmayan rapor yok hükmündedir; onu pazarlama sayın.",
            "<b>Fiyat sitelerindeki ücretli öne çıkarma</b> — bu reklamdır, değerlendirme değil.",
            "<b>Sohbetteki «topluluğa devir» anlatısı</b> — aynı eski el hâlâ büyük arzı tutuyorsa sözde kalır.",
            "<b>Sığ havuzda hacimsiz temiz yükseliş</b> — çizmesi kolay, silmesi de kolaydır.",
            "<b>Farklı bağlantılarda aynı ticker</b> — bir yere yapıştırmadan önce mint adresini doğrulayın."
          ] },
          { fine: "Her araçtan daha çok para kazandıran bir alışkanlık: mint adresini yapıştırın, tokenı asla adıyla aramayın." }
        ]
      },
      {
        h2: "Bu kontrolün kanıtlayamadıkları",
        blocks: [
          { p: "Yetkiler iptal edilmiş ve LP yakılmış olsa bile fiyatın yükseleceğine dair hiçbir söz yoktur. Kontrol yalnızca ekibin size doğrudan para kaybettirebileceği yolları daraltır; talep başka bir konudur." },
          { p: "Zincir dışı sözler de burada görünmez: bir liste planı, piyasa yapıcıyla anlaşma, büyük bir cüzdanın niyeti. Hiçbiri zincirde değildir ve hiçbir araç niyet okumaz." },
          { warn: "Kontrol bir dakikalık bir fotoğraftır. Yetki bu gece bırakılabilir, büyük arz yarın sabah satılabilir. Yalnızca ilk alımdan önce değil, pozisyonu artırmadan önce de yeniden okuyun." }
        ]
      }
    ],
    howto: {
      name: "Solana tokenını beş dakikada satın alma öncesi kontrol etme sırası",
      description: "Mint adresinden satış simülasyonuna kadar hepsi ücretsiz açık veriyle ve cüzdan bağlamadan.",
      totalTime: "PT5M",
      supply: "Mint adresi",
      steps: [
        { name: "Mint'i havuzdan kopyalayın", text: "DexScreener veya GeckoTerminal'de havuzu açın ve mint adresini oradan kopyalayın. Yorumdan, gruptan ya da isim aramasından gelen adresi kullanmayın." },
        { name: "Mint'in iki yetkisini okuyun", text: "Mint yetkisi ve dondurma yetkisinin boş olup olmadığına bakın. Biri açıksa kalan risk büyüktür ve kontrolün geri kalanının ağırlığı azalır." },
        { name: "Token-2022 uzantılarını listeleyin", text: "Mint Token-2022 ise uzantı listesini açın: transfer hook, transfer ücreti, kalıcı delege ve hesapların varsayılan durumu satışı kilitleyebilir." },
        { name: "En derin havuzu ve LP durumunu bulun", text: "Likiditesi en yüksek havuzu alın. LP arzını yakma adresinin bakiyesiyle karşılaştırın; kilitliyse kilit tarihini okuyun." },
        { name: "Dağılımı ve fon kaynağını okuyun", text: "Havuzu arzdan çıkarın, en büyük cüzdanların payına ve ilk slottaki alımlara bakın. Cüzdanları ilk ücreti ödeyen adrese göre gruplayın." },
        { name: "Satışınızı simüle edin", text: "Boyutunuzdaki satışı en derin havuzda çalıştırın, ortalamayı ve maliyetleri okuyun. Rakam fiyatın çok altındaysa çıkış artık yoktur." }
      ]
    },
    toolsHead: "Bu sıra için dört ücretsiz ekran",
    toolsIntro: "Cüzdansız ve kayıtsız; AutoCat gezginde elle okuduğunuz aynı açık veriyi tek ekranda toplar.",
    tools: [
      ["Token tarayıcı", "Mint'i yapıştırın: mint ve dondurma yetkisi, LP durumu, tutucu yoğunluğu ve kontrat notu tek ekranda.", "/#scanPanel"],
      ["Bundle röntgeni", "İlk slot alıcılarını fon kaynağına göre gruplar ve ellerinde kalanı toplar.", "/#bubblePanel"],
      ["Slippage hesaplayıcı", "İmzalamadan önce emrinizin ne kadarının fiyat etkisi ve ücretlere gideceğini görün.", "/dev/slippage-calculator.html"],
      ["289 token taraması", "İyi ve kötü raporların gerçek örnekleri; normal bir rakamın nasıl göründüğünü tanıyın.", "/scan/"]
    ],
    faq: [
      ["Token satın almadan önce en az hangi kontroller yapılmalı?", "En azından mint yetkisi ile dondurma yetkisinin boş olduğuna, en derin havuzun LP'sinin yakılmış ya da kilitli olduğuna ve satış simülasyonunun çalıştığına bakın. Bu üçü en ucuz ve en çok haber veren kontroldür; Token-2022 uzantıları ve sahiplik dağılımı bunları tamamlar."],
      ["Mint adresini nereden kopyalamalıyım?", "Tokenın gerçekten işlem gördüğü havuzun sayfasından: DexScreener veya GeckoTerminal. İsim ve ticker sınırsız yeniden kullanılabildiği için yorum, grup ya da isim aramasından gelen adres, aynı adı taşıyan başka ve daha sığ bir tokana ait olabilir."],
      ["Token kontrolü neden tek bir puana indirgenemez?", "Puan kontrattaki açık yetkileri okur; havuzun derinliğini, arzın az sayıda elde toplanmasını ve çıkışın gerçekten çalışıp çalışmadığını okumaz. Yüksek puanlı bir token ince havuzda tek satışla değer kaybedebilir; bu yüzden sekiz okuma ayrı ayrı yapılır."],
      ["Satış simülasyonu nasıl yapılır?", "Pozisyonunuzun büyüklüğünü en derin havuzda satış yönünde çalıştırın ve ortalama fiyatla maliyeti okuyun. Aradaki fark büyükse çıkış yoktur; yine de girmek istiyorsanız küçük bir tutar alıp hemen satın ve hatayı okuyun."],
      ["Kontrol için cüzdan bağlamak gerekir mi?", "Hayır. Yukarıdaki kontrollerin hepsi açık veriyi okur; cüzdan, imza ya da kayıt istemez. Mint adresini yapıştırırsınız ve hesabınızda hiçbir şey oynayamaz, çünkü cüzdanınızla bağlantı kurulmaz."]
    ],
    utm: "tr_guides_prebuy"
  },

  /* ==================================================================
     TR · 6 — Mint yetkisi nedir
     ================================================================== */
  {
    lang: "tr",
    slug: "what-is-mint-authority",
    date: "2026-12-18",
    title: "Mint yetkisi nedir? Solana'da yeni arz üreten izin",
    desc: "Mint yetkisi bir Solana tokenında yeni arz üretebilen adrestir. Alanın yeri, ekranda karıştırılan üç durum ve yetki iptal edilse bile çözülmeyenler.",
    keywords: "mint yetkisi nedir, mint authority, mint yetkisi kontrol, yetki iptal etmek, dondurma yetkisi, solana token arzı, token kontrolü",
    eyebrow: "Rehber 06 · Arz kontrolü",
    h1: "Mint yetkisi nedir ve neden okunacak ilk alan",
    lede: "Mint yetkisi, bir tokanda yeni arz üretme hakkını taşıyan tek bir adrestir. O adres durdukça bugün elinizde olan yarın piyasada tek bir satış olmadan değişebilir. Bu yüzden bu alan grafikten, likiditeden ve tutucu sayısından önce okunur.",
    badges: ["1 alan", "176 araç · ücretsiz", "Açık veri", "Cüzdansız"],
    tldr: [
      "<b>Mint yetkisi</b>, mintTo (basım) talimatını imzalayan adrestir. Boşsa arz sabittir; bir adres yazıyorsa her an artabilir.",
      "<b>Durum mint hesabındadır</b>, bir launchpad rozetinde ya da projenin sitesinde değil.",
      "<b>İptal bir yolu kapatır</b>: büyük cüzdan, kilitsiz LP, dondurma yetkisi ve Token-2022 uzantıları olduğu gibi kalır — <a href=\"/#scanPanel\">buradan cüzdansız ücretsiz kontrol</a>."
    ],
    quick: {
      head: "Tek bir şeye bakacaksanız alanın boş olup olmadığına bakın",
      lines: [
        "<b>Boş</b> demek kimsenin daha fazla basamayacağı demektir; bugün var olan arz sonsuza kadar o arzdır.",
        "<b>Bir adres</b> demek o anahtarı tutanın istediği zaman arzı artırabilmesi demektir; LP yakılmış olsa bile.",
        "<b>Fiyat vaadi değildir</b>: arz satılabilir, havuz sığ kalabilir ve talep kendiliğinden değişmez.",
        "<b>LP mint'ini de okuyun</b>, çünkü bir LP tokenı üzerindeki aynı yetki havuzun bileşimini ve likiditesini değiştirir."
      ]
    },
    sections: [
      {
        h2: "Tek bir şeye bakacaksanız alanın boş olup olmadığına bakın",
        blocks: [
          { p: "Bir tokenın güvenliğiyle ilgili tek bir alana bakacaksanız o alan mint yetkisidir. Doluysa arz her an seyreltilebilir: bugün elinizdeki yüzde, mutfakta hiçbir satış olmadan azalır. Boşsa arz kapısı kapanmıştır ve kontrolün geri kalanı likidite ile çıkış üzerine yoğunlaşır." },
          { warn: "«LP yakıldı, o zaman güvenli» cümlesi mint yetkisi sorusunu yanıtlamaz. İkisi ayrı kapılardır; biri likiditeyi, diğeri arzı kapatır." }
        ]
      },
      {
        h2: "Tanım: tek bir adres, tek bir izin",
        blocks: [
          { p: "Her SPL tokenının bir mint hesabı vardır. Bu hesapta üç önemli şey bulunur: dolaşımdaki arz, ondalık sayısı ve iki isteğe bağlı adres — mint yetkisi ve dondurma yetkisi. Mint yetkisi, mintTo talimatını, yani yeni arz üretmeyi imzalayabilen tek adrestir." },
          { p: "Bu alan boşsa hiçbir anahtar arzı artıramaz. Arz kapalıdır: bugün dolaşan miktar sonsuza kadar toplamdır; biri kendi isteğiyle token yakmadıkça." },
          { note: "Mint hesabının sahibi (owner) ile karıştırmayın. Mint'in sahibi ekip değil, SPL token programıdır. Arzın büyüyüp büyümeyeceğine karar veren mint yetkisidir, hesabın sahibi değil." }
        ]
      },
      {
        h2: "Neden bu, ilk okunacak alan",
        blocks: [
          { p: "Yeni arz üretmek payınızı seyreltmektir. Bir milyar birimlik bir tokanda ek yüz milyon basmak, fiyat hiç kıpırdamadan elinizdeki her yüzde birimin değerini yaklaşık yüzde dokuz düşürür. Bu bir görüş değil, aritmetiktir." },
          { p: "Yol açıktır: bas, havuza sat, fiyatı çökert. Bunun için kimsenin iznine gerek yoktur, kontratı değiştirmek gerekmez ve alan kişi engelleyemez. Bu yetki açık kaldıkça diğer kontrollerin ağırlığı bu yüzden azalır." },
          { warn: "«LP yakılmış» mint yetkisi sorusunun yanıtı değildir. LP likiditeyi kapatır; mint yetkisi arzı değiştirir. İki ayrı yol, aynı kayıpta buluşur." }
        ]
      },
      {
        h2: "Blok gezgininde nasıl okunur",
        blocks: [
          { p: "Mint adresini Solscan'a ya da Solana Explorer'a yapıştırın ve mint bölümünü açın. Aranacak iki satır vardır: Mint Authority ve Freeze Authority. Birçok gezgin boş değeri tire, «null» ya da «disabled» olarak gösterir." },
          { table: {
            head: ["Orada ne yazıyor", "Ne demek", "Şimdi ne yapıyorsunuz"],
            rows: [
              ["Yetki boş ya da null", "kimse basamaz", "likidite ve dağılımla devam"],
              ["Bir cüzdan adresi", "bir anahtar her an arzı artırabilir", "arzı sabit saymayın; küçültün ya da çıkın"],
              ["Bir program ya da PDA", "basım var, ama programın kurallarına göre", "sadece adı değil programı okuyun"],
              ["Dondurma yetkisi hâlâ açık", "satış sırasında hesabınız donabilir", "ayrı bir risk, çoğu zaman en kötüsü"]
            ]
          } },
          { p: "Karşılaştırma için ikinci yer mint'in geçmişidir. Arz lansmandan sonra ve iptalden önce artmışsa biri basmıştır — ilginç olan o tokenların nereye gittiğidir." },
          { p: "Bir de çok imzalı (multisig) yetki vardır: alan bir program ya da çok imzalı hesap gösteriyorsa basım hâlâ mümkündür, ama tek bir kişinin değil, eşiğe ve imza sahiplerine bağlıdır. Programın kendisini okumadan «boş değil» diye paniklemeyin; «tek imza mı, çok imza mı» diye sorun." }
        ]
      },
      {
        h2: "Ekranda karıştırılan üç durum",
        blocks: [
          { p: "Pratikte okuma hatalarının neredeyse tamamı şu üç durumdan birinden gelir ve üçü de proje sitelerinde ya da lansman videolarında aynı şeymiş gibi sunulur." },
          { ul: [
            "<b>Launchpad'in «renounced» rozeti</b> — launchpad'in oluşturduğu token üzerindeki yetkisinden söz eder, sizin mint'inizden şart değil. Belge mint hesabıdır.",
            "<b>Yetki bir program</b> — bir program adresi ya da PDA da basabilir. Dürüst bir basım kontratı olabilir ama güç vardır ve koda bağlıdır.",
            "<b>Mint iptal, dondurma yetkisi açık</b> — arz sabittir ve hesabınız yine donabilir. Doğru bir okuma diğerini kapsamaz.",
            "<b>Çok imzalı (multisig) yetki</b> — tek bir kişiye değil, bir eşik ve imza sahiplerine bağlıdır. Güven düzeyi sahiplerin kim olduğuna ve eşiğe göre değişir."
          ] },
          { note: "İki kaynak çeliştiğinde kazanan mint hesabıdır. Bir rozet, bir site ve bir gönderi iddiadır; mint alanı durumdur." }
        ]
      },
      {
        h2: "Yetki iptal edilse bile çözülmeyenler",
        blocks: [
          { p: "Mint yetkisini iptal etmek gerçek bir iyileşmedir ve yine de yalnızca tek bir alandır. Token başka beş yolla size zarar vermeye devam edebilir; bunlar ayrıca okunur." },
          { ul: [
            "<b>Dondurma yetkisi</b> — hesabınızı dondurur ve satamazsınız. Mint iptal edilmiş olsa bile sık sık unutulur.",
            "<b>Kalıcı delege (Token-2022)</b> — bir vekil herhangi bir tutucunun tokenlarını transfer edebilir ya da yakabilir. Sizin imzanıza asla ihtiyaç duymaz.",
            "<b>Transfer hook ve transfer ücreti</b> — bir program giden transferleri reddedebilir ya da satışın bir kısmına ücret olarak el koyabilir.",
            "<b>Tek elde toplanmış arz</b> — mint'i iptal edilmiş ve yüzde sekseni tek adreste olan bir token, fiyatını o adresin belirlediği bir token olmaya devam eder.",
            "<b>Kilitsiz LP</b> — sahibinin çekebildiği bir havuz, her an kapanabilen bir çıkıştır."
          ] },
          { p: "İptal o zaman tek bir soruyu yanıtlar: yeni arz hâlâ ortaya çıkabilir mi? Geri kalan her şey açıktır ve sırayla <a href=\"/tr/guides/solana-token-check-before-buying.html\">satın alma öncesi kontrol rehberinde</a> okunur." }
        ]
      },
      {
        h2: "Bu okumanın kanıtlamadıkları",
        blocks: [
          { p: "İptal edilmiş bir mint tokenın bir değeri olduğunu söylemez. Yalnızca arzın artık büyüyemeyeceğini söyler. Talep, ekip, ürün ve piyasa başka sorulardır ve hiçbiri bu alanda yoktur." },
          { p: "Niyet hakkında da hiçbir şey söylemez. Bir ekip yetkiyi kendi isteğiyle bırakıp ardından aynı adla yeni bir token çıkarabilir. Tek kimlik adrestir." },
          { warn: "Pozisyonu artırmadan önce alanı yeniden okuyun. Bu sabahki durum bir fotoğraftır; bir yetki devredilirse mint iki blok arasında farklı görünebilir." }
        ]
      }
    ],
    howto: {
      name: "Mint yetkisini üç dakikada okuyun",
      description: "Mint adresini gezginde açın, iki yetki alanına bakın ve durumu doğru yerleştirin — ücretsiz, cüzdansız.",
      totalTime: "PT3M",
      supply: "Mint adresi",
      steps: [
        { name: "Mint'i havuzdan kopyalayın", text: "DexScreener veya GeckoTerminal'deki havuz sayfasından adresi alın; gerçekten işlem gören tokenı okuyun, adaşını değil." },
        { name: "Mint hesabını gezginde açın", text: "Solscan ya da Solana Explorer'da adresi yapıştırın ve mint bölümünü açın. Arz, ondalıklar ve iki yetki alanı oradadır." },
        { name: "Mint yetkisini okuyun", text: "Boş, null ya da tire kimsenin basamayacağı anlamına gelir. Bir cüzdan adresi yazıyorsa o anahtarı tutan arzı her an artırabilir." },
        { name: "Dondurma yetkisini ayrıca kontrol edin", text: "Boş alan kimsenin hesabınızı dondurmayacağı demektir. Doluysa satış mint yetkisinden bağımsız olarak her an engellenebilir." },
        { name: "Arz geçmişine bakın", text: "Arz lansmandan sonra artmışsa biri basmıştır. İptali rahatlama diye okumadan önce o tokenların nereye gittiğini izleyin." },
        { name: "Token-2022 ise uzantıları inceleyin", text: "Kalıcı delege, transfer hook ve transfer ücreti iki yetki boş olsa bile satışı kapatabilir ya da vergilendirebilir." }
      ]
    },
    toolsHead: "Bu alan için dört ücretsiz ekran",
    toolsIntro: "AutoCat aynı mint hesabını okur ve iki yetkiyi, uzantıları ve LP durumunu tek ekranda gösterir.",
    tools: [
      ["Yetki kartı", "Yapıştırdığınız mint'in mint ve dondurma yetkisi, Token-2022 uzantılarıyla aynı panelde.", "/#scanPanel"],
      ["Risk notu", "0 ile 100 arasında bir değer ve önce yetkileri adlandıran tek cümlelik gerekçe.", "/#scanPanel"],
      ["LP durumu", "LP yakılmış mı kilitli mi ve LP tokenının mint yetkisi kimde.", "/#whale-cluster"],
      ["Dev: lamport dönüştürücü", "Arzı ve hesap kirasını birim hatası olmadan okumak için.", "/dev/lamports-rent.html"]
    ],
    faq: [
      ["Mint yetkisi iptal edilmişse token güvenli mi?", "Hayır. Mint yetkisinin iptali yalnızca yeni arz yolunu kapatır. Dondurma yetkisi, Token-2022'nin kalıcı delegesi, transfer hook'u ya da transfer ücreti ve az sayıda elde toplanmış arz size zarar vermeye devam edebilir. Bu kontrol gerekli bir adımdır, sertifika değil."],
      ["Mint yetkisi nerede görünür?", "Mint hesabının kendisinde: Solscan ya da Solana Explorer'da mint bölümündeki Mint Authority alanında, ya da RugCheck panelinde. Bir launchpad rozeti, proje sitesi veya gönderi iddiadır; durum mint hesabındadır."],
      ["Mint yetkisi sonradan geri açılabilir mi?", "Hayır. İptal edilmiş bir alan boş kalır ve yeniden doldurulamaz; iptalin anlamı budur. Geri gelebilecek olan, başka bir mint adresinde aynı ad ve tickerla yeni bir tokandır; bu yüzden tek kimlik adrestir."],
      ["Multisig mint yetkisi güvenli mi?", "Tek bir kişinin elinde olmasından daha iyidir ama sıfır risk değildir: eşiğe, imza sahiplerinin kim olduğuna ve o adreslerin nasıl korunduğuna bağlıdır. Alan bir program ya da çok imzalı hesap gösteriyorsa adına değil programın kendisine bakın."],
      ["Mint yetkisi ile dondurma yetkisi arasındaki fark nedir?", "Mint yetkisi yeni arz üretir ve payınızı seyreltir. Dondurma yetkisi token hesabınızı dondurur ve satmayı engeller. Birincisi değeri, ikincisi çıkışı ilgilendirir ve iki alan da aynı mint hesabındadır."]
    ],
    utm: "tr_guides_mintauth"
  },

  /* ==================================================================
     TR · 7 — LP yakıldı mı, kilitli mi
     ================================================================== */
  {
    lang: "tr",
    slug: "solana-lp-burn-vs-lock-check",
    date: "2026-12-18",
    title: "LP yakıldı mı, kilitli mi? Solana havuz likiditesi",
    desc: "Yakılan LP kalıcıdır, kilitli LP tarihli bir sözdür. Bir Solana havuzunun LP arzını, LP mint yetkisini ve kilidin açılma tarihini zincirde okuyun.",
    keywords: "lp yakıldı mı, lp kilitli mi, lp lock kontrol, solana havuz likiditesi, lp mint authority, havuz derinliği, rug pull kontrol, solana token kontrolü",
    eyebrow: "Rehber 07 · Likidite",
    h1: "LP yakıldı mı yoksa kilitli mi? Bir Solana havuzunun likiditesi nasıl kontrol edilir",
    lede: "LP havuzun anahtarıdır. Onu tutan kişi likiditeyi çebilir ve piyasayı tek işlemde bitirebilir. Yakılmış olması ile yalnızca kilitli olması arasındaki fark, geri dönüşü olmayan bir söz ile son kullanma tarihi olan bir söz arasındaki farktır ve ekranda sık sık karıştırılır.",
    badges: ["1 havuz", "176 araç · ücretsiz", "Açık veri", "Cüzdansız"],
    tldr: [
      "<b>Yakıldı</b>, LP tokenlarının kimsenin anahtarına sahip olmadığı bir adreste durması demektir: havuz artık çekilemez ve bu piyasanın en güçlü taahhüdüdür.",
      "<b>Kilitli</b>, bir programın LP'yi bir tarihe kadar tutması demektir. O tarih, miktar ve erken açılma imkânı hikâyenin tamamıdır.",
      "<b>LP tokenının mint yetkisini de kontrol edin</b>, çünkü yakılmış bir arz açık yetkiyle yeniden basılabilir — <a href=\"/#scanPanel\">buradan cüzdansız ücretsiz kontrol</a>."
    ],
    quick: {
      head: "Tek bir şeye bakacaksanız hâlâ LP basabilen kişiye bakın",
      lines: [
        "<b>En derin havuzu sayın</b>, LP'si en güzel görüneni değil: hacim ve likidite sık sık tanıtılan havuzdan başka bir havuzdadır.",
        "<b>LP arzını yakma adresinin bakiyesiyle karşılaştırın</b>; proje sitesindeki bir rozete inanmak yerine.",
        "<b>Kilitliyse tarihi ve miktarı okuyun</b>: LP'nin yüzde onu üzerindeki bir kilit havuzun kilidi değildir.",
        "<b>LP tokenının mint yetkisi</b>, bugünkü bir yakımın yarın yeniden basılıp basılamayacağını belirler."
      ]
    },
    sections: [
      {
        h2: "Tek bir şeye bakacaksanız hâlâ LP basabilen kişiye bakın",
        blocks: [
          { p: "Havuzun LP'si yakılmış ya da kilitli görünse bile tek bir soru kalır: LP tokenının mint yetkisi açık mı? Açıksa yeni LP basılır, havuza likidite eklenir ve eski yakma adresi bugünkü likidite hakkında hiçbir şey söylemez. Önce bu kapıyı, sonra yakım ve kilit durumunu okuyun." },
          { warn: "Rozet ile zincir çeliştiğinde zincir kazanır. Bir site «yüzde yüz yakıldı» yazabilir; ölçü LP arzının toplamına oranla yakma adresinin bakiyesidir." }
        ]
      },
      {
        h2: "Tek paragrafta LP tokenleri",
        blocks: [
          { p: "Bir AMM havuzunda biri çiftin iki tarafını — örneğin token ve SOL — yatırır ve karşılığında LP tokenı alır. O LP tokenları havuz üzerindeki haktır. Tutan kişi onları bozdurabilir ve iki tarafı geri çekebilir; bu tam olarak bir likidite çekmedir (liquidity pull)." },
          { p: "Bu yüzden soru «havuz var mı» değil, «havuz üzerindeki hak kimde ve hangi koşullarla» sorusudur. Bir milyon dolar derinliği olan ama LP'si özel bir cüzdanda duran bir havuz, her an kaybolabilecek bir havuzdur." },
          { note: "Likidite kaynaklı bir rug pull tek bir satışa bile ihtiyaç duymaz. LP'yi bozdurmak yeterlidir; tokenın arzı değişmeden grafik sıfıra iner." }
        ]
      },
      {
        h2: "Yakıldı: geri dönüşü yok, doğrulaması hesap işi",
        blocks: [
          { p: "Yakma, LP tokenlarını kimsenin anahtarına sahip olmadığı bir adrese göndermektir. Solana'da bu adres çoğunlukla incinerator adresidir: 1nc1nerator11111111111111111111111111111111. Bazı launchpad'ler de göç sırasında buraya yakar." },
          { p: "Doğrulaması hesap işidir: LP tokenının toplam arzını okur, yakma adresinin bakiyesiyle karşılaştırırsınız. Arzın yüzde yüzü o adreste duruyorsa havuzu kimse çekemez. Yüzde sekseni duruyorsa kalan yüzde yirmi başka bir yerdedir ve önemli olan o yerdir." },
          { ul: [
            "<b>Yüzde yüz yakım</b> — havuz tamamen çekilemez; en güçlü taahhüt budur.",
            "<b>Kısmi yakım</b> — kalan kısım hâlâ çekilebilir; güvence yalnızca yakılan orandır.",
            "<b>Yanlış adres</b> — rozetin gösterdiği adres ile LP tokenının mint adresinin aynı olup olmadığına bakın; her havuzun kendi LP tokenı vardır."
          ] }
        ]
      },
      {
        h2: "Kilitli: son kullanma tarihi olan bir söz",
        blocks: [
          { p: "Kilit, LP tokenlarını bir programın tutması ve belirli bir tarihte serbest bırakması demektir. Yakımdan farkı, sözün bir son kullanma tarihi olması ve o tarihten sonra likiditenin çekilebilmesidir." },
          { p: "Kilitte üç şey okunur: açılma tarihi, kilitlenen miktarın toplam LP arzına oranı ve kilit programının kendisinin güncellenebilir olup olmadığı. Güncelleme yetkisi olan bir kilit programı, arka kapısı olan bir sözdür." },
          { note: "Kilit tarihi dolduğunda ne olur sorusunun cevabı programın kendisindedir: bazı kilitler süre sonunda otomatik olarak çözülür, bazıları sahibinin talebiyle. Her iki durumda da tarih geçtikten sonra likidite yeniden risk altındadır." }
        ]
      },
      {
        h2: "Zincir üzerinde kontrol, adım adım",
        blocks: [
          { p: "Hesap ya da cüzdan gerekmez. Dört adres ve bir tarih yeterlidir." },
          { ol: [
            "DexScreener veya GeckoTerminal'de havuzu açın ve bugün en çok hacimliyi değil, en yüksek likiditeli olanı alın.",
            "LP tokenının mint adresini gezginde açın: LP tokenlarının toplam arzı oradadır.",
            "LP tokenının mint yetkisini okuyun. Boşsa LP miktarı büyüyemez; doluysa yeni LP basılıp havuz yeniden kurulabilir.",
            "LP'nin en büyük tutucularını açın. Anahtarı olmayan bir adres (programın yakma adresi) yakım, tarihli bir kilit programı kilit, sıradan bir cüzdan özel demektir.",
            "Yakma adresinin payını toplam LP arzıyla karşılaştırın. Havuzun ne kadarının gerçekten korunduğunu yalnızca bu oran söyler."
          ] },
          { warn: "Kilit programının güncelleme yetkisi varsa kilit arka kapılı bir sözdür. Kilidi bir durum olarak okumadan önce programı kimin değiştirebildiğine bakın." }
        ]
      },
      {
        h2: "Bir rozetin göstermeyeceği tuzaklar",
        blocks: [
          { p: "Yakılmış LP'nin küçük bir havuza ait olması, piyasanın ise aynı ekibin sonradan açtığı ikinci bir havuzda koşması sık görülür. O zaman rozet yalan değildir: başka bir soruyu yanıtlar." },
          { ul: [
            "<b>Çifti kontrol edin</b>: tanıtılan havuz token/SOL olabilir, işlem ise token/USDC'de dönüyordur.",
            "<b>Yaşı kontrol edin</b>: üç günlük bir havuz genelde tanıtılan havuzdur, hacim ise daha eski olandadır.",
            "<b>Derinliği kontrol edin</b>: yirmi bin dolarlık bir havuz sizin boyutunuzdaki satışı LP'ye nasıl bakarsanız bakın ememez.",
            "<b>Her havuzun yetkisini kontrol edin</b>: her havuzun kendi LP tokenı ve kendi mint yetkisi vardır."
          ] },
          { p: "Ayrıca en sık atlanan tuzak: LP mint yetkisi hâlâ bir cüzdanda açıkken arzın yakılmış olması. Yeni LP basılır, havuz yeniden kurulur ve fiyat tek işlemde boşaltılır. Yakım yalnızca o anki arzı yakar, yetkiyi kapatmaz." },
          { fine: "Zaman kazandıran bir sıra: önce en derin havuz, sonra onun LP durumu, en son gerisi. Kalan her şey dipnottur." }
        ]
      },
      {
        h2: "LP kontrolünün kanıtladığı ve kanıtlamadığı şeyler",
        blocks: [
          { p: "Yakılmış bir LP tek bir yolu — likiditenin çekilmesini — kapatır, başka hiçbirini değil. Token hâlâ dondurma yetkisi, transfer hook'u ya da transfer ücreti taşıyabilir ve arz tek elde toplanmış olabilir." },
          { p: "Fiyat hakkında da hiçbir şey söylemez. Çekilemeyen bir havuz, büyük bir cüzdan satarsa yüzde doksan da düşebilir. Korunan likiditedir, değer değil." },
          { warn: "Bu bir şu anki durumdur. Token-2022 çiftinde bir transfer hook daha sonra satışı pahalılandırabilir ve LP değişmez. LP, kontrolün içindeki bir alandır, kontrolün kendisi değil." },
          { p: "LP yakmak mint ya da dondurma yetkisini kapatmaz ve Token-2022 transfer hook'unu da kapatmaz. Bu üçünü <a href=\"/tr/guides/what-is-mint-authority.html\">mint yetkisi</a> ve <a href=\"/tr/guides/solana-token-check-before-buying.html\">satın alma öncesi kontrol</a> rehberlerinde ayrıca okuyun." }
        ]
      }
    ],
    howto: {
      name: "Bir Solana havuzunun LP'sini beş dakikada doğrulayın",
      description: "En derin havuzdan LP arzına, yakma adresine ve LP mint yetkisine kadar hepsi açık veriyle.",
      totalTime: "PT5M",
      supply: "Tokenın mint adresi",
      steps: [
        { name: "En derin havuzu bulun", text: "Tokenı DexScreener veya GeckoTerminal'de açın ve likiditesi en yüksek havuzu alın. Birden fazla havuz normaldir; en derini piyasayı taşıyandır." },
        { name: "LP mint adresini açın", text: "Her havuzun kendi LP tokenı vardır. Gezginde açın ve toplam arzı okuyun; sonraki her payı bu sayıya oranla hesaplayacaksınız." },
        { name: "LP'nin mint yetkisini okuyun", text: "Boşsa LP miktarı büyüyemez. Doluysa eski LP yakılmış olsa bile yeni LP basılıp havuz yeniden kurulabilir." },
        { name: "LP'nin en büyük tutucularına bakın", text: "Anahtarı olmayan adres yakım, tarihli kilit programı kilit, cüzdan özel demektir. Kilitsa tarihi ve miktarı okuyun." },
        { name: "Payı toplam arza oranla hesaplayın", text: "Yakma adresinin bakiyesini toplam LP arzıyla karşılaştırın. Yüzde altmış yakılmışsa havuzun yüzde kırkı hâlâ çekilebilir." },
        { name: "Derinliği boyutunuzla karşılaştırın", text: "Satışınızın derinliğin ne kadarını hareket ettirdiğine bakın. Yüzde beşin üzeri, LP'den bağımsız olarak satışın kendisinin fiyatı oynattığı anlamına gelir." }
      ]
    },
    toolsHead: "Likidite için dört ücretsiz ekran",
    toolsIntro: "Gezginde aradığınız aynı adresler AutoCat panelinde, cüzdansız ve hesapsız.",
    tools: [
      ["LP paneli", "LP arzı, yakma adresi, kilit tarihi ve LP'nin mint yetkisi tek görünümde.", "/#scanPanel"],
      ["Derinlik merdiveni", "Satışınızın bu havuzda ne kadarını hareket ettirdiği, yüzde ve dolar olarak.", "/#whale-cluster"],
      ["Havuz karşılaştırıcı", "Bir mint'in bütün havuzları derinlik ve hacimle, doğru olanı okuyun.", "/scan/"],
      ["Dev: FDV hesaplayıcı", "Likiditeyi yalnızca dolar olarak değil, arza ve değerlemeye oranla görmek için.", "/dev/fdv-calculator.html"]
    ],
    faq: [
      ["LP yakılmış mı kilitli mi nasıl anlarım?", "LP tokenının toplam arzına ve en büyük tutucularına bakın. Arzın tamamı anahtarı olmayan bir adreste (genellikle incinerator) ise yakılmıştır. Tarihli bir kilit programında ise kilitlidir; tarihi, miktarı ve programın güncellenebilir olup olmadığını okuyun. Bir cüzdanda ise özel bir cüzdandadır ve hiçbir güvence yoktur."],
      ["LP kilidi dolunca ne olur?", "Likidite yeniden sahibinin tasarrufuna açılır ve çekilebilir. Kilit süresince güvence verir, süre bitince vermez. Bu yüzden kilitte yalnızca tarih değil, kilit programının erken açılmaya izin verip vermediği ve güncellenebilir olup olmadığı da okunur."],
      ["LP yakıldıysa rug pull riski biter mi?", "Hayır. Yakım yalnızca likidite çekme yolunu kapatır. Mint yetkisi açıksa yeni arz basılabilir, dondurma yetkisi açıksa hesabınız kilitlenebilir, transfer hook satışı engelleyebilir ve tek elde toplanmış arz fiyatı çökertmeye yeter."],
      ["LP mint yetkisi açık olması ne anlama gelir?", "LP tokenlarının arzı bugün yakılmış olsa bile yeni LP basılabileceği anlamına gelir. Yeni LP ile havuz yeniden kurulur ve likidite yeniden çekilebilir hale gelir. Bu yüzden yakım oranı tek başına değil, LP mint yetkisiyle birlikte okunur."],
      ["Yarısı yakılmış LP ne demek?", "Havuzun yalnızca yakılan oranı korunur; kalan kısım hâlâ çekilebilir. Proje siteleri yüzde yüz gösterebilir çünkü oranı kendi bakiyelerine göre hesaplar. Her zaman toplam LP arzına oranla hesaplayın, ekibin «bizim LP'miz» dediğine göre değil."]
    ],
    utm: "tr_guides_lpburn"
  }
];

module.exports = { GUIDES_INTL_TR };
