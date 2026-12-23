#!/usr/bin/env node
/* =====================================================================
   The twelve language roots — /ko/ /ja/ /zh/ /es/ /fr/ /de/ /pt/ /vi/
   /id/ /tr/ /hi/ /tl/

   Before this builder existed, every one of those twelve addresses was a
   404: the folders held only guides/, GitHub Pages looks for index.html,
   and nothing served it. The audit of 2026-12-11 (playbook 4001-4500,
   Part 5, 4401) measured 12/12 = 404, with no internal link pointing at
   any of them — only a typed address or an outside link could land there.

   Three ways to close it were on the table (4402-4405): a landing page per
   language (this file), twelve Cloudflare redirect rules, or a language
   block on the 404 page. This is the landing page, because a redirect
   needs an account-side rule nobody can review in the repository, and the
   404 page only helps someone who is already lost.

   2026-12-18: the twelve roots are index,follow and listed in sitemap.xml.
   Until today they were noindex,follow doors while zh and tr had no guide
   hub at all; the 12-18 audit found the 12 roots missing from the sitemap
   and closed it. Now every language has its own /xx/guides/ hub (zh and tr
   got theirs the same day), and the root is the language landing page: the
   title and description from 4406, the twelve-language switcher from 4407,
   canonical to itself, index,follow,max-image-preview:large, and one plain
   link to every guide below it.

   2026-12-18 (later the same day): the root now carries its own 14-line
   hreflang cluster — en and x-default to the English home, each of the
   twelve roots to its own address — and its top and bottom nav labels are
   in the page's language instead of English. Both were findings of the
   same-day 12-language audit: the roots had become indexable without any
   declaration tying the twelve together, and only their body was local.

   What the page carries is read from the repository, not typed twice: the
   guides listed are the .html files in <lang>/guides/ (minus its hub), in
   the order that hub cards them when a hub exists, otherwise by file name;
   each card's title is the page's own <h1> and its line the page's own meta
   description. Adding a guide to a folder and re-running this script is the
   whole maintenance story.

   2026-12-18: every root now ends with the Telegram bot CTA the English hub
   already carried — the block from tools/bot-cta.js, in the page's own
   language, above the four referral desks. Twelve doors that led a reader to
   one tap of work (paste an address, read the panel) and then left them with
   nothing to tap were the last dead ends in the language clusters.

   Run:  node tools/build-lang-roots.js           # write the twelve pages
         node tools/build-lang-roots.js --check   # fail if disk differs
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const { canonicalHrefs, canonicalText } = require("./canonical-hrefs.js");
const { newsNav } = require("./footer-news.js");
const { botCta } = require("./bot-cta.js");
const { ftBrand } = require("./footer-brand.js");

const ROOT = path.join(__dirname, "..");
/* Every file this builder writes goes through the one link rule
   (tools/canonical-hrefs.js, 2026-12-18): a page address is printed without
   .html, a directory as /dir/, and /guides.html as the /guides/ hub. The old
   hub-only pass could not reach the page bodies, the footer rows and the
   patches this builder writes into other pages — 154,595 links in all.
   tools/normalize-canonical-links.js --check (tests/canonical-links.test.js)
   reads the tree afterwards, so a rebuild that skips this cannot ship. */
function writeCanonical(file, content) {
  const text = typeof content === "string" ? content : String(content);
  /* href/JSON-LD first, then any bare address in the prose or in a line of
     llms.txt — both name the same page, and both should name it once. */
  fs.writeFileSync(file, canonicalText(canonicalHrefs(text)));
}

const SITE = "https://autocatsol.com";

/* 2026-12-18: the twelve roots now declare their own hreflang cluster — the
   English home is the `en` member and the x-default, the other twelve roots
   are the language members. Until today the root carried no alternate row
   (only the hub did), so the twelve pages newly made index,follow had no
   declaration tying them to one cluster. `tl` is the hreflang code the hubs
   use even though the html lang of the Filipino pages is `fil`. */
const HREFLANG_CODE = { ko: "ko-KR", ja: "ja-JP", zh: "zh-Hans", es: "es", fr: "fr", de: "de",
  pt: "pt-BR", vi: "vi", tr: "tr", id: "id", hi: "hi", tl: "tl" };

/* The copy lives here, one block per language, written in that language.
   The tool section keeps the site's own English section names (Q&A,
   Glossary, Token scans …) because those are the words printed on every
   page they open; the line under it says so in the reader's language. */
const LANGS = [
  {
    code: "ko", hreflang: "ko-KR", locale: "ko_KR", name: "한국어", english: "Korean",
    navLabel: ["홈","쉬운 도구","가이드","개발자 도구","토큰 스캔"],
    footLabel: ["홈","가이드","소개","문의","개인정보","이용약관"],
    title: "무료 솔라나 도구 176종 · 한국어 가이드 | AutoCat",
    desc: "한국어 솔라나 가이드와 무료 도구 176종으로 가는 입구입니다. 계정도 지갑도 필요 없고, 입력한 내용은 전송되지 않습니다.",
    h1: "한국어로 읽는 솔라나 가이드",
    lead: "이 주소는 한국어 자료의 입구입니다. 아래 가이드는 모두 무료 공개 데이터로 확인하는 방법을 다루고, 도구 176종은 설치 없이 브라우저에서 바로 열립니다.",
    guidesH: "한국어 가이드",
    cta: "가이드 읽기 →",
    hub: "한국어 가이드 전체 보기 →",
    toolsH: "도구는 영어로 제공됩니다",
    toolsNote: "176종 모두 무료이고 계정·지갑·결제가 필요 없습니다. 붙여넣은 내용은 서버로 전송되지 않습니다.",
    langsH: "다른 언어"
  },
  {
    code: "ja", hreflang: "ja-JP", locale: "ja_JP", name: "日本語", english: "Japanese",
    navLabel: ["ホーム","かんたんツール","ガイド","開発ツール","トークンスキャン"],
    footLabel: ["ホーム","ガイド","概要","お問い合わせ","プライバシー","利用規約"],
    title: "無料ソラナツール176種・日本語ガイド | AutoCat",
    desc: "日本語のソラナガイドと無料ツール176種への入り口です。アカウントもウォレットも不要で、貼り付けた内容は送信されません。",
    h1: "日本語で読むソラナガイド",
    lead: "このページは日本語の資料への入り口です。どのガイドも無料の公開データだけで確認する手順を扱い、176種のツールはインストールなしでブラウザで開けます。",
    guidesH: "日本語ガイド",
    cta: "ガイドを読む →",
    hub: "日本語ガイドをすべて見る →",
    toolsH: "ツールの画面は英語です",
    toolsNote: "176種すべて無料。アカウント・ウォレット・支払いは不要で、貼り付けた内容はサーバーに送られません。",
    langsH: "他の言語"
  },
  {
    code: "zh", hreflang: "zh-Hans", locale: "zh_CN", name: "中文", english: "Chinese",
    navLabel: ["首页","简单工具","指南","开发者工具","代币扫描"],
    footLabel: ["首页","指南","关于","联系","隐私","条款"],
    title: "176 款免费 Solana 工具 · 中文指南 | AutoCat",
    desc: "中文 Solana 指南与 176 款免费工具的入口。无需账户、无需钱包，粘贴的内容不会上传。",
    h1: "用中文读 Solana 指南",
    lead: "这个地址是中文资料的入口。每篇指南只用免费的公开数据说明核对步骤，176 款工具在浏览器里直接打开，不用安装。",
    guidesH: "中文指南",
    cta: "阅读指南 →",
    hub: "查看全部中文指南 →",
    toolsH: "工具界面是英文",
    toolsNote: "176 款全部免费，不需要账户、钱包或付款；粘贴的内容不会发送到服务器。",
    langsH: "其他语言"
  },
  {
    code: "es", hreflang: "es", locale: "es_ES", name: "Español", english: "Spanish",
    navLabel: ["Inicio","Herramientas fáciles","Guías","Herramientas para devs","Escaneos"],
    footLabel: ["Inicio","Guías","Acerca de","Contacto","Privacidad","Términos"],
    title: "176 herramientas Solana gratis · guías en español | AutoCat",
    desc: "La entrada a las guías de Solana en español y a 176 herramientas gratis. Sin cuenta, sin monedero y sin subir nada.",
    h1: "Guías de Solana en español",
    lead: "Esta dirección es la entrada al material en español. Cada guía explica cómo comprobar un dato con fuentes públicas y gratuitas, y las 176 herramientas se abren en el navegador sin instalar nada.",
    guidesH: "Guías en español",
    cta: "Leer la guía →",
    hub: "Ver todas las guías en español →",
    toolsH: "Las herramientas están en inglés",
    toolsNote: "Las 176 son gratis: sin cuenta, sin monedero y sin pago. Lo que pegas no se envía a ningún servidor.",
    langsH: "Otros idiomas"
  },
  {
    code: "fr", hreflang: "fr", locale: "fr_FR", name: "Français", english: "French",
    navLabel: ["Accueil","Outils simples","Guides","Outils dev","Scans"],
    footLabel: ["Accueil","Guides","À propos","Contact","Confidentialité","Conditions"],
    title: "176 outils Solana gratuits · guides en français | AutoCat",
    desc: "L'entrée vers les guides Solana en français et 176 outils gratuits. Sans compte, sans portefeuille, rien n'est téléversé.",
    h1: "Les guides Solana en français",
    lead: "Cette adresse est l'entrée des pages en français. Chaque guide montre comment vérifier une donnée avec des sources publiques et gratuites, et les 176 outils s'ouvrent dans le navigateur, sans installation.",
    guidesH: "Guides en français",
    cta: "Lire le guide →",
    hub: "Tous les guides en français →",
    toolsH: "Les outils sont en anglais",
    toolsNote: "Les 176 sont gratuits : sans compte, sans portefeuille, sans paiement. Ce que vous collez n'est jamais envoyé à un serveur.",
    langsH: "Autres langues"
  },
  {
    code: "de", hreflang: "de", locale: "de_DE", name: "Deutsch", english: "German",
    navLabel: ["Start","Einfache Tools","Guides","Dev-Tools","Token-Scans"],
    footLabel: ["Start","Guides","Über uns","Kontakt","Datenschutz","AGB"],
    title: "176 gratis Solana-Tools · Anleitungen auf Deutsch | AutoCat",
    desc: "Der Einstieg zu den Solana-Anleitungen auf Deutsch und zu 176 kostenlosen Tools. Ohne Konto, ohne Wallet, nichts wird hochgeladen.",
    h1: "Solana-Anleitungen auf Deutsch",
    lead: "Diese Adresse ist der Einstieg in die deutschsprachigen Seiten. Jede Anleitung zeigt, wie sich ein Wert mit kostenlosen öffentlichen Quellen prüfen lässt; die 176 Tools öffnen sich im Browser, ohne Installation.",
    guidesH: "Anleitungen auf Deutsch",
    cta: "Anleitung lesen →",
    hub: "Alle deutschen Anleitungen →",
    toolsH: "Die Tools sind auf Englisch",
    toolsNote: "Alle 176 sind kostenlos: kein Konto, keine Wallet, keine Zahlung. Was du einfügst, wird nie an einen Server geschickt.",
    langsH: "Andere Sprachen"
  },
  {
    code: "pt", hreflang: "pt-BR", locale: "pt_BR", name: "Português", english: "Portuguese",
    navLabel: ["Início","Ferramentas fáceis","Guias","Ferramentas de dev","Scans"],
    footLabel: ["Início","Guias","Sobre","Contato","Privacidade","Termos"],
    title: "176 ferramentas Solana grátis · guias em português | AutoCat",
    desc: "A entrada para os guias de Solana em português e para 176 ferramentas grátis. Sem conta, sem carteira e sem enviar nada.",
    h1: "Guias de Solana em português",
    lead: "Este endereço é a entrada do material em português. Cada guia mostra como conferir um dado com fontes públicas e gratuitas, e as 176 ferramentas abrem no navegador, sem instalar nada.",
    guidesH: "Guias em português",
    cta: "Ler o guia →",
    hub: "Ver todos os guias em português →",
    toolsH: "As ferramentas estão em inglês",
    toolsNote: "As 176 são gratuitas: sem conta, sem carteira, sem pagamento. O que você cola não é enviado a nenhum servidor.",
    langsH: "Outros idiomas"
  },
  {
    code: "vi", hreflang: "vi", locale: "vi_VN", name: "Tiếng Việt", english: "Vietnamese",
    navLabel: ["Trang chủ","Công cụ dễ dùng","Hướng dẫn","Công cụ nhà phát triển","Quét token"],
    footLabel: ["Trang chủ","Hướng dẫn","Giới thiệu","Liên hệ","Quyền riêng tư","Điều khoản"],
    title: "176 công cụ Solana miễn phí · hướng dẫn tiếng Việt | AutoCat",
    desc: "Cửa vào các hướng dẫn Solana tiếng Việt và 176 công cụ miễn phí. Không cần tài khoản, không cần ví, không tải lên gì.",
    h1: "Hướng dẫn Solana bằng tiếng Việt",
    lead: "Địa chỉ này là cửa vào các bài viết tiếng Việt. Mỗi bài chỉ cách kiểm tra một chỉ số bằng nguồn dữ liệu công khai, miễn phí; 176 công cụ mở ngay trong trình duyệt, không cần cài đặt.",
    guidesH: "Hướng dẫn tiếng Việt",
    cta: "Đọc hướng dẫn →",
    hub: "Xem tất cả hướng dẫn tiếng Việt →",
    toolsH: "Giao diện công cụ bằng tiếng Anh",
    toolsNote: "Cả 176 đều miễn phí: không tài khoản, không ví, không thanh toán. Nội dung bạn dán không được gửi lên máy chủ.",
    langsH: "Ngôn ngữ khác"
  },
  {
    code: "id", hreflang: "id", locale: "id_ID", name: "Bahasa Indonesia", english: "Indonesian",
    navLabel: ["Beranda","Alat mudah","Panduan","Alat pengembang","Pemindaian token"],
    footLabel: ["Beranda","Panduan","Tentang","Kontak","Privasi","Ketentuan"],
    title: "176 alat Solana gratis · panduan bahasa Indonesia | AutoCat",
    desc: "Pintu masuk ke panduan Solana bahasa Indonesia dan 176 alat gratis. Tanpa akun, tanpa wallet, tidak ada yang diunggah.",
    h1: "Panduan Solana dalam bahasa Indonesia",
    lead: "Alamat ini adalah pintu masuk materi bahasa Indonesia. Setiap panduan menunjukkan cara memeriksa satu angka dengan sumber publik yang gratis, dan 176 alat terbuka di browser tanpa pemasangan.",
    guidesH: "Panduan bahasa Indonesia",
    cta: "Baca panduan →",
    hub: "Lihat semua panduan bahasa Indonesia →",
    toolsH: "Antarmuka alat berbahasa Inggris",
    toolsNote: "Semua 176 gratis: tanpa akun, tanpa wallet, tanpa pembayaran. Yang Anda tempel tidak dikirim ke server mana pun.",
    langsH: "Bahasa lain"
  },
  {
    code: "tr", hreflang: "tr", locale: "tr_TR", name: "Türkçe", english: "Turkish",
    navLabel: ["Ana sayfa","Kolay araçlar","Rehberler","Geliştirici araçları","Token tarama"],
    footLabel: ["Ana sayfa","Rehberler","Hakkında","İletişim","Gizlilik","Koşullar"],
    title: "176 ücretsiz Solana aracı · Türkçe rehberler | AutoCat",
    desc: "Türkçe Solana rehberlerine ve 176 ücretsiz araca açılan kapı. Hesap yok, cüzdan yok, hiçbir şey yüklenmiyor.",
    h1: "Türkçe Solana rehberleri",
    lead: "Bu adres Türkçe sayfaların girişidir. Her rehber bir değeri ücretsiz ve herkese açık kaynaklarla nasıl doğrulayacağınızı anlatır; 176 aracın hepsi kurulum olmadan tarayıcıda açılır.",
    guidesH: "Türkçe rehberler",
    cta: "Rehberi oku →",
    hub: "Tüm Türkçe rehberleri gör →",
    toolsH: "Araçların arayüzü İngilizce",
    toolsNote: "176 aracın hepsi ücretsiz: hesap, cüzdan veya ödeme yok. Yapıştırdığınız metin hiçbir sunucuya gönderilmez.",
    langsH: "Diğer diller"
  },
  {
    code: "hi", hreflang: "hi", locale: "hi_IN", name: "हिन्दी", english: "Hindi",
    navLabel: ["होम","आसान टूल","गाइड","डेवलपर टूल","टोकन स्कैन"],
    footLabel: ["होम","गाइड","परिचय","संपर्क","प्राइवेसी","शर्तें"],
    title: "176 मुफ़्त Solana टूल · हिंदी गाइड | AutoCat",
    desc: "हिंदी Solana गाइड और 176 मुफ़्त टूल का प्रवेश द्वार। खाता नहीं, वॉलेट नहीं, कुछ भी अपलोड नहीं होता।",
    h1: "हिंदी में Solana गाइड",
    lead: "यह पता हिंदी सामग्री का प्रवेश द्वार है। हर गाइड बताती है कि किसी आँकड़े को मुफ़्त सार्वजनिक स्रोतों से कैसे जाँचें, और 176 टूल बिना इंस्टॉल ब्राउज़र में खुलते हैं।",
    guidesH: "हिंदी गाइड",
    cta: "गाइड पढ़ें →",
    hub: "सभी हिंदी गाइड देखें →",
    toolsH: "टूल का इंटरफ़ेस अंग्रेज़ी में है",
    toolsNote: "सभी 176 मुफ़्त हैं: खाता, वॉलेट या भुगतान नहीं। आप जो पेस्ट करते हैं वह किसी सर्वर पर नहीं भेजा जाता।",
    langsH: "अन्य भाषाएँ",
    /* 2026-12-18 (1218x, beginner 136 #100): the Hindi door leads with the
       three beginner tools first (BMI, percentage, unit) — the three /dev/
       calculators with the widest beginner demand — before the nine shelf
       links below. The tool interface is English; the copy here is Hindi. */
    beginner: {
      h: "शुरुआती 3 आसान टूल",
      lead: "कोड, खाता या वॉलेट की ज़रूरत नहीं — शुरुआत के लिए तीन सबसे काम के टूल (टूल का इंटरफ़ेस अंग्रेज़ी में है)।",
      items: [
        ["/dev/bmi-calorie-calculator", "BMI और कैलोरी कैलकुलेटर", "ऊँचाई और वज़न से BMI, और वही वज़न बनाए रखने की रोज़ की कैलोरी।"],
        ["/dev/percentage-calculator", "प्रतिशत कैलकुलेटर", "किसी संख्या का प्रतिशत, बढ़त या छूट — टाइप करते ही जवाब।"],
        ["/dev/unit-converter", "यूनिट कन्वर्टर", "लंबाई, वज़न, तापमान और क्षेत्रफल — सेमी, किग्रा, किमी में।"]
      ],
      /* 2026-12-19 (1218y, beginner 136 #100): the three Hindi beginner guides
         behind those tools, linked straight from the door so the reader who
         lands on /hi/ sees the guide before the tool. */
      guides: [
        ["/hi/guides/bmi-kaise-nikale", "BMI कैसे निकालें?"],
        ["/hi/guides/percentage-kaise-nikale", "प्रतिशत कैसे निकालें?"],
        ["/hi/guides/unit-convert-kaise-kare", "यूनिट कन्वर्ट कैसे करें?"]
      ]
    }
  },
  {
    code: "tl", hreflang: "tl", locale: "tl_PH", name: "Filipino", english: "Filipino",
    navLabel: ["Home","Madaling tool","Mga gabay","Mga tool para sa dev","Token scan"],
    footLabel: ["Home","Mga gabay","Tungkol","Kontak","Privacy","Terms"],
    title: "176 libreng Solana tool · gabay sa Filipino | AutoCat",
    desc: "Ang pasukan sa mga gabay na Filipino at sa 176 libreng tool. Walang account, walang wallet, walang ina-upload.",
    h1: "Mga gabay sa Solana sa Filipino",
    lead: "Ang address na ito ang pasukan sa mga pahinang Filipino. Ipinapakita ng bawat gabay kung paano suriin ang isang numero gamit ang libre at pampublikong source, at bumubukas ang 176 tool sa browser na walang i-install.",
    guidesH: "Mga gabay sa Filipino",
    cta: "Basahin ang gabay →",
    hub: "Lahat ng gabay sa Filipino →",
    toolsH: "Ingles ang interface ng mga tool",
    toolsNote: "Libre ang lahat ng 176: walang account, wallet o bayad. Hindi ipinapadala sa server ang idinikit mo.",
    langsH: "Ibang wika"
  }
];

/* the nine tool shelves every language door opens, with the site's own
   section names; each one is index,follow and needs no account */
const TOOLS = [
  ["/", "AutoCat terminal — the scanner"],
  ["/dev/", "32 browser tools"],
  ["/easy/", "13 everyday tools"],
  ["/qa/", "Q&A — 4130 answers"],
  ["/errors/", "120 error messages"],
  ["/glossary/", "60 glossary terms"],
  ["/scan/", "289 token scans"],
  ["/cheatsheets/", "51 cheat sheets"],
  ["/guides/", "47 guides in English"]
];

const GA4 = "G-HHENTPNWC8";

function read(p) { return fs.readFileSync(p, "utf8"); }
function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function stripTags(s) {
  return s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
function h1Of(html) {
  const m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  return m ? stripTags(m[1]) : "";
}
function descOf(html) {
  const m = html.match(/<meta name="description" content="([^"]*)"/i);
  return m ? stripTags(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&#39;/g, "'")) : "";
}
/* A card line is one sentence of the page's own description. CJK text has
   no ". " to cut on, so a long one is trimmed at a character count with a
   single ellipsis instead of being cut mid-tag. */
function cardLine(s) {
  if (!s) return "";
  const firstStop = s.search(/\.\s/);
  let out = firstStop > 40 ? s.slice(0, firstStop + 1) : s;
  if (out.length > 150) out = out.slice(0, 149).replace(/[,،、,;\s]+$/, "") + "…";
  return out;
}

/* the order the language's own hub cards the guides in; anything the hub
   does not card (a page added after the hub was written) follows by name,
   so nothing is ever silently left off the root */
function guideOrder(dir, files) {  const hub = path.join(dir, "index.html");
  if (!fs.existsSync(hub)) return files.slice().sort();
  const html = read(hub);
  const order = [];
  const re = /<a[^>]+class="hub-card"[^>]*href="[^"]*\/guides\/([a-z0-9-]+\.html)"/g;
  let m;
  while ((m = re.exec(html))) {
    const f = m[1];
    if (files.indexOf(f) !== -1 && order.indexOf(f) === -1) order.push(f);
  }
  files.slice().sort().forEach(f => { if (order.indexOf(f) === -1) order.push(f); });
  return order;
}

/* ---------- the four referral desks (2026-12-11) ----------
   The root page is the door into a language's guides, and from today it ends
   the same way those guides do: the card and the footer chip row are lifted
   out of the language's own guide page character for character, because
   that is the only translation of this block that exists and a second one
   typed here would drift from it. The guide files are already read above for
   their titles, so this costs one more parse and no new data file; if a
   language's guides ever lose the block, the builder stops instead of
   shipping a root that promises a door it cannot open. */
const FT_CACHE = {};
function affiliate(lang) {
  if (FT_CACHE[lang.code]) return FT_CACHE[lang.code];
  const dir = path.join(ROOT, lang.code, "guides");
  const files = fs.existsSync(dir)
    ? fs.readdirSync(dir).filter(f => f.endsWith(".html") && f !== "index.html").sort()
    : [];
  for (const f of files) {
    const html = read(path.join(dir, f));
    const card = html.match(/[ \t]*<section class="fasttrade"[\s\S]*?<\/section>/);
    const chips = html.match(/[ \t]*<div class="ft-foot"[\s\S]*?\n    <\/div>/);
    if (card && chips) {
      FT_CACHE[lang.code] = { card: card[0], chips: chips[0] };
      return FT_CACHE[lang.code];
    }
  }
  console.log("FAIL  " + lang.code + "/guides/ carries no four-desk block to copy");
  process.exit(1);
}

function page(lang) {
  const ft = affiliate(lang);
  const dir = path.join(ROOT, lang.code, "guides");
  const files = fs.existsSync(dir)
    ? fs.readdirSync(dir).filter(f => f.endsWith(".html") && f !== "index.html")
    : [];
  const ordered = guideOrder(dir, files);
  const others = LANGS.filter(l => l.code !== lang.code);
  /* Two of the twelve clusters — zh and tr — were never given a hub page, so
     the sentence the other ten can state ("the indexable hub is /xx/guides/")
     would name an address that answers 404. The door says only what is true
     for the cluster it belongs to. */
  const hasHub = fs.existsSync(path.join(dir, "index.html"));
  const doorNote = hasHub
    ? `<!-- The language landing page, index,follow and listed in sitemap.xml\n     since 2026-12-18. Its guide hub is /${lang.code}/guides/, which declares\n     the hub hreflang cluster; the root links every guide below it, the hub\n     as well, and carries the 14-line root hreflang cluster in its own head.\n     It closed the 404 of 2026-12-11 (playbook 4401-4405). -->`
    : `<!-- The language landing page, index,follow and listed in sitemap.xml\n     since 2026-12-18. This cluster has no /${lang.code}/guides/ hub, so the\n     page links its guides directly. It closed the 404 of 2026-12-11\n     (playbook 4401-4405). -->`;

  const cards = ordered.map((f, i) => {
    const html = read(path.join(dir, f));
    const title = h1Of(html) || f.replace(/-/g, " ").replace(/\.html$/, "");
    const line = cardLine(descOf(html));
    const n = String(i + 1).padStart(2, "0");
    return `        <li>\n          <a href="/${lang.code}/guides/${f}">\n            <span class="n">${n}</span>\n            <b>${esc(title)}</b>\n` +
      (line ? `            <span class="d">${esc(line)}</span>\n` : "") +
      `          </a>\n        </li>`;
  }).join("\n");

  const switcher = [`<a href="https://autocatsol.com/guides/">English</a>`]
    .concat(others.map(l => ` <a href="https://autocatsol.com/${l.code}/" lang="${l.hreflang}">${esc(l.name)}</a>`))
    .join(" ·");

  const tools = TOOLS.map(t => `        <li><a href="${t[0]}">${esc(t[1])}</a></li>`).join("\n");
  const beginnerHtml = lang.beginner
    ? `  <section aria-labelledby="starter">
    <h2 id="starter">${esc(lang.beginner.h)}</h2>
    <p class="lead">${esc(lang.beginner.lead)}</p>
    <ul class="cards">
${lang.beginner.items.map((it, i) => `        <li>
          <a href="${it[0]}">
            <span class="n">0${i + 1}</span>
            <b>${esc(it[1])}</b>
            <span class="d">${esc(it[2])}</span>
          </a>
        </li>`).join("\n")}
    </ul>
${lang.beginner.guides ? `    <p class="fine">हर टूल की पूरी हिन्दी गाइड: ${lang.beginner.guides.map(it => `<a href="${it[0]}">${esc(it[1])}</a>`).join(" · ")}</p>\n` : ""}  </section>

` : "";

  const hreflang = [
    `  <link rel="alternate" hreflang="en" href="${SITE}/">`,
    ...LANGS.map(l => `  <link rel="alternate" hreflang="${HREFLANG_CODE[l.code]}" href="${SITE}/${l.code}/">`),
    `  <link rel="alternate" hreflang="x-default" href="${SITE}/">`
  ].join("\n");

  return `<!DOCTYPE html>
<html lang="${lang.hreflang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(lang.title)}</title>
<meta name="description" content="${esc(lang.desc)}">
${doorNote}
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${SITE}/${lang.code}/">
${hreflang}
<meta name="theme-color" content="#06040F">
<meta property="og:type" content="website">
<meta property="og:site_name" content="AutoCat">
<meta property="og:locale" content="${lang.locale}">
<meta property="og:title" content="${esc(lang.h1)}">
<meta property="og:description" content="${esc(lang.desc)}">
<meta property="og:url" content="${SITE}/${lang.code}/">
<meta property="og:image" content="https://autocatsol.com/og/autocat-og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@autocat_ai">
<meta name="twitter:title" content="${esc(lang.h1)}">
<meta name="twitter:description" content="${esc(lang.desc)}">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/legal.css">
<style>
  .lg-root main{padding:28px 0 8px}
  .lg-root h1{font-size:clamp(24px,4.4vw,34px);line-height:1.25;margin:0 0 10px}
  .lg-root .lead{max-width:70ch;opacity:.9;margin:0 0 26px}
  .lg-root h2{font-size:clamp(18px,2.6vw,22px);margin:30px 0 12px}
  .lg-root ul.cards{list-style:none;margin:0;padding:0;display:grid;gap:10px}
  .lg-root ul.cards li a{display:grid;grid-template-columns:auto 1fr;gap:2px 12px;padding:14px 16px;border:1px solid rgba(255,255,255,.14);border-radius:12px;text-decoration:none;background:rgba(255,255,255,.02)}
  .lg-root ul.cards li a:hover{border-color:rgba(120,220,255,.55)}
  .lg-root ul.cards .n{grid-row:span 2;font-variant-numeric:tabular-nums;opacity:.5;align-self:center}
  .lg-root ul.cards b{font-weight:600}
  .lg-root ul.cards .d{font-size:14px;opacity:.75;line-height:1.45}
  .lg-root ul.tools{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px}
  .lg-root ul.tools a{display:inline-block;padding:8px 12px;border:1px solid rgba(255,255,255,.14);border-radius:999px;text-decoration:none;font-size:14px}
  .lg-root .fine{font-size:13px;opacity:.7;margin:12px 0 0}
  .lg-root .langs{margin:6px 0 0;line-height:2;font-size:14px}
  .lg-root .hub{display:inline-block;margin-top:14px;font-weight:600}
</style>
<script>
/* Google Analytics 4 — fetched after the first paint or the first tap, so a
   visit is measured without holding the page up (same loader as about.html). */
(function () {
  "use strict";
  var loaded = false;
  function loadTag() {
    if (loaded) return;
    loaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=${GA4}";
    document.head.appendChild(s);
  }
  ["pointerdown", "touchstart", "keydown", "scroll"].forEach(function (ev) {
    window.addEventListener(ev, loadTag, { once: true, passive: true });
  });
  window.addEventListener("load", function () { setTimeout(loadTag, 1200); });
})();
</script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', '${GA4}');
</script>
</head>
<body class="lg-root">

<header class="lg-head">
  <div class="wrap">
    <a class="lg-brand" href="/">AutoCat<span>$AUTOCAT</span></a>
    <nav aria-label="Site">
      <a href="/">${esc(lang.navLabel[0])}</a>
      <a href="/easy/">${esc(lang.navLabel[1])}</a>
      <a href="/guides/">${esc(lang.navLabel[2])}</a>
      <a href="/dev/">${esc(lang.navLabel[3])}</a>
      <a href="/scan/">${esc(lang.navLabel[4])}</a>
    </nav>
  </div>
</header>

<main class="wrap">
  <h1>${esc(lang.h1)}</h1>
  <p class="lead">${esc(lang.lead)}</p>

  <section aria-labelledby="guides">
    <h2 id="guides">${esc(lang.guidesH)} (${ordered.length})</h2>
    <ul class="cards">
${cards}
    </ul>
${lang.hub ? `    <a class="hub" href="/${lang.code}/guides/">${esc(lang.hub)}</a>` : ""}
  </section>

  <section aria-labelledby="tools">
    <h2 id="tools">${esc(lang.toolsH)}</h2>
    <ul class="tools">
${tools}
    </ul>
    <p class="fine">${esc(lang.toolsNote)}</p>
  </section>

${beginnerHtml}  <section aria-labelledby="langs">
    <h2 id="langs">${esc(lang.langsH)}</h2>
    <p class="langs">${switcher}</p>
  </section>

${botCta(lang.code)}

${ft.card}
</main>

<footer class="lg-foot">
  <div class="wrap">
    <span>© 2026 AutoCat · Solana · free public data</span>
${ftBrand()}
${ft.chips}
    <nav aria-label="Footer">
      <a href="/">${esc(lang.footLabel[0])}</a>
      <a href="/guides/">${esc(lang.footLabel[1])}</a>
      <a href="/about.html">${esc(lang.footLabel[2])}</a>
      <a href="/contact.html">${esc(lang.footLabel[3])}</a>
      <a href="/privacy.html">${esc(lang.footLabel[4])}</a>
      <a href="/terms.html">${esc(lang.footLabel[5])}</a>
${newsNav(lang.code)}
    </nav>
  </div>
</footer>

<script src="/assets/js/ac-visit.js" defer></script>
</body>
</html>
`;
}

const CHECK = process.argv.indexOf("--check") !== -1;
let written = 0, same = 0, changed = [];

LANGS.forEach(lang => {
  const file = path.join(ROOT, lang.code, "index.html");
  /* page() prints .html addresses and the deploy folder holds the canonical
     form, so the comparison — and the --check this test suite runs — has to
     happen on the canonical text (2026-12-18). */
  const next = canonicalText(canonicalHrefs(page(lang)));
  const old = fs.existsSync(file) ? read(file) : null;
  if (CHECK) {
    if (old !== next) changed.push(lang.code + "/index.html");
    else same++;
    return;
  }
  if (old !== next) { writeCanonical(file, next); written++; }
  else same++;
});

if (CHECK) {
  if (changed.length) {
    console.log("FAIL  " + changed.length + " language root(s) differ from what this script writes: " + changed.join(", "));
    process.exit(1);
  }
  console.log("PASS  all twelve language roots match this script (" + same + " pages)");
} else {
  console.log("wrote " + written + ", unchanged " + same + " — " + LANGS.map(l => "/" + l.code + "/").join(" "));
}
