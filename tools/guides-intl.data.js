/* =====================================================================
   Data for the localized /guides/ cluster: /ko/ /ja/ /zh/ /fr/.

   Two topics, translated, so every language version has an exact
   counterpart to point hreflang at:

     solana-rugpull-check       — the pre-buy rug checklist
     solana-bundle-wallet-check — bundle wallets at launch

   Copy is written in each language rather than machine-translated, and
   every page keeps the same rules as the English cluster: free public
   data only, no wallet, no promise of profit, and a closing paragraph
   on what the check cannot prove.

   The builder for these pages is tools/build-guides-intl.js.
   ===================================================================== */
"use strict";

const TODAY = "2026-12-08";
const LAST_CHECKED = "8 December 2026";

/* ---------------- per-language interface strings ---------------- */
const UI = {
  ko: {
    htmlLang: "ko",
    locale: "ko_KR",
    label: "한국어",
    nav: ["터미널", "토큰 스캔", "비교", "가이드", "용어사전", "개인정보"],
    crumbGuides: "가이드",
    meta: (d) => `게시 ${d} · AutoCat 리서치 데스크 · 무료 공개 데이터만 사용 · 지갑 연결 없음, 가입 없음`,
    shortAnswer: "한 줄 요약",
    fiveMin: "약 5분이면 끝나고, 설치할 것은 없습니다.",
    ctaPrimary: "무료 176도구 터미널 열기 →",
    ctaScans: "실시간 토큰 스캔 →",
    ctaTg: "텔레그램 명령 26개 ↗",
    faqTitle: (t) => `${t} — 자주 묻는 질문`,
    ctaRun: "무료 검사 실행 →",
    ctaAll: "영문 가이드 전체 보기 →",
    readNext: "이어서 읽기",
    langHead: "다른 언어로 읽기",
    sameLang: "같은 언어의 다른 가이드",
    allInLang: "영문 가이드 허브",
    ftK: "⚡ 빠른 거래 &amp; 스나이프",
    ftSub: "가이드를 읽었으면, 쓰던 거래소에서 바로 실행하세요.",
    ftTag: "레퍼럴",
    ftNote: "레퍼럴 링크입니다 · 수수료는 그대로이고, 수익금은 AutoCat 무료 운영에 쓰입니다.",
    ftFootK: "⚡ 빠른 거래 &amp; 스나이프",
    stripHead: "autocat · 무료 터미널 · 거래 전에 확인하는 것",
    strip: [
      ["지갑 연결", "요구하지 않음", "ok"],
      ["계정 / 가입", "요구하지 않음", "ok"],
      ["컨트랙트 위험", "RugCheck 점수 + 플래그", ""],
      ["번들 · 스나이퍼 지갑", "번들 X-ray + 자금 추적", ""],
      ["내 매도 규모의 풀 깊이", "깊이 사다리 + 슬리피지", ""],
      ["AutoCat 안에서의 주문 실행", "없음 — 읽기 전용", "off"]
    ],
    disclaimer: (d) => `<b>투자 권유가 아닙니다.</b> 이 글은 교육 목적이며 무료 공개 데이터만 읽습니다. 매수·매도·보유를 권하는 내용이 아니고, 체인 밖의 약속이나 앞으로의 언락, 사람의 의도까지 볼 수는 없습니다. 암호자산은 변동성이 매우 크고 원금 전부를 잃을 수 있습니다. 본문의 수치는 설명을 위한 예시이며 ${d} 기준이므로, 실제 풀과 민트는 직접 확인하세요.`,
    foot: ["터미널", "토큰 스캔", "비교", "가이드", "용어사전", "리서치 라이브러리", "소개", "문의", "개인정보", "이용약관", "백서"]
  },
  ja: {
    htmlLang: "ja",
    locale: "ja_JP",
    label: "日本語",
    nav: ["ターミナル", "トークンスキャン", "比較", "ガイド", "用語集", "プライバシー"],
    crumbGuides: "ガイド",
    meta: (d) => `公開 ${d} · AutoCat リサーチデスク · 無料の公開データのみ · ウォレット接続なし・登録なし`,
    shortAnswer: "ひとことで言うと",
    fiveMin: "5分ほどで終わり、インストールするものはありません。",
    ctaPrimary: "無料176ツールのターミナルを開く →",
    ctaScans: "リアルタイムのトークンスキャン →",
    ctaTg: "Telegramの26コマンド ↗",
    faqTitle: (t) => `${t}についてよくある質問`,
    ctaRun: "無料チェックを実行 →",
    ctaAll: "英語ガイドをすべて見る →",
    readNext: "次に読む",
    langHead: "ほかの言語で読む",
    sameLang: "同じ言語の別ガイド",
    allInLang: "英語ガイドの一覧",
    ftK: "⚡ 高速トレード＆スナイプ",
    ftSub: "ガイドを読んだら、いつもの取引所でそのまま実行してください。",
    ftTag: "紹介リンク",
    ftNote: "紹介リンクです · 手数料は変わりません。収益はAutoCatの無料運営に使われます。",
    ftFootK: "⚡ 高速トレード＆スナイプ",
    stripHead: "autocat · 無料ターミナル · 取引前に確認する項目",
    strip: [
      ["ウォレット接続", "求めません", "ok"],
      ["アカウント / 登録", "求めません", "ok"],
      ["コントラクトのリスク", "RugCheck スコア＋フラグ", ""],
      ["バンドル・スナイパーウォレット", "バンドルX線＋資金追跡", ""],
      ["自分の売却量に対するプール深度", "深度ラダー＋スリッページ", ""],
      ["AutoCat内での注文執行", "なし — 閲覧専用", "off"]
    ],
    disclaimer: (d) => `<b>投資助言ではありません。</b>この記事は教育目的で、無料の公開データだけを読んでいます。買い・売り・保有を勧めるものではなく、チェーン外の約束や将来のアンロック、人の意図までは見えません。暗号資産は変動が非常に大きく、投入した全額を失うことがあります。本文の数値は説明用の例で${d}時点のものです。実際のプールとミントは必ず自分で確認してください。`,
    foot: ["ターミナル", "トークンスキャン", "比較", "ガイド", "用語集", "リサーチライブラリ", "概要", "お問い合わせ", "プライバシー", "利用規約", "ホワイトペーパー"]
  },
  zh: {
    htmlLang: "zh-Hans",
    locale: "zh_CN",
    label: "中文",
    nav: ["终端", "代币扫描", "对比", "指南", "术语表", "隐私"],
    crumbGuides: "指南",
    meta: (d) => `发布 ${d} · AutoCat 研究台 · 仅使用免费公开数据 · 不连钱包、不需注册`,
    shortAnswer: "一句话结论",
    fiveMin: "大约五分钟，什么都不用安装。",
    ctaPrimary: "打开免费 176 工具终端 →",
    ctaScans: "实时代币扫描 →",
    ctaTg: "Telegram 26 个命令 ↗",
    faqTitle: (t) => `${t}：常见问题`,
    ctaRun: "运行免费检查 →",
    ctaAll: "查看全部英文指南 →",
    readNext: "接着读",
    langHead: "其他语言版本",
    sameLang: "同语言的其他指南",
    allInLang: "英文指南总目录",
    ftK: "⚡ 快速交易与狙击",
    ftSub: "读完指南，就在你常用的交易台执行。",
    ftTag: "推荐链接",
    ftNote: "这是推荐链接 · 你的费率不变，收益用于维持 AutoCat 免费运行。",
    ftFootK: "⚡ 快速交易与狙击",
    stripHead: "autocat · 免费终端 · 交易前检查的项目",
    strip: [
      ["钱包连接", "不要求", "ok"],
      ["账号 / 注册", "不要求", "ok"],
      ["合约风险", "RugCheck 评分 + 标记", ""],
      ["捆绑与狙击钱包", "捆绑透视 + 资金来源追踪", ""],
      ["你的卖单对应的池子深度", "深度阶梯 + 滑点", ""],
      ["在 AutoCat 内下单", "没有 — 只读", "off"]
    ],
    disclaimer: (d) => `<b>不构成投资建议。</b>本文仅用于教育，只读取免费公开数据，不构成买入、卖出或持有的建议，也无法看到链下承诺、未来的解锁或任何人的意图。加密资产波动极大，可能损失全部本金。文中的数字仅用于说明，核对时间为 ${d}，真实的池子和铸造信息请自行确认。`,
    foot: ["终端", "代币扫描", "对比", "指南", "术语表", "研究文库", "关于", "联系", "隐私", "条款", "白皮书"]
  },
  fr: {
    htmlLang: "fr",
    locale: "fr_FR",
    label: "Français",
    nav: ["Terminal", "Scans", "Comparatifs", "Guides", "Glossaire", "Confidentialité"],
    crumbGuides: "Guides",
    meta: (d) => `Publié le ${d} · AutoCat, bureau de recherche · données publiques gratuites uniquement · sans portefeuille, sans inscription`,
    shortAnswer: "La réponse courte",
    fiveMin: "Environ cinq minutes, et rien à installer.",
    ctaPrimary: "Ouvrir le terminal gratuit de 176 outils →",
    ctaScans: "Scans de tokens en direct →",
    ctaTg: "26 commandes Telegram ↗",
    faqTitle: (t) => `${t} : questions fréquentes`,
    ctaRun: "Lancer le contrôle gratuit →",
    ctaAll: "Voir tous les guides en anglais →",
    readNext: "À lire ensuite",
    langHead: "Lire dans une autre langue",
    sameLang: "L'autre guide dans la même langue",
    allInLang: "Le hub des guides anglais",
    ftK: "⚡ Trading rapide et snipe",
    ftSub: "Lisez le guide, puis exécutez sur le desk que vous utilisez déjà.",
    ftTag: "Lien de parrainage",
    ftNote: "Lien de parrainage · vos frais ne changent pas, et le revenu fait vivre AutoCat gratuitement.",
    ftFootK: "⚡ Trading rapide et snipe",
    stripHead: "autocat · terminal gratuit · ce qui est vérifié avant une transaction",
    strip: [
      ["Connexion du portefeuille", "non demandée", "ok"],
      ["Compte / inscription", "non demandés", "ok"],
      ["Risque du contrat", "score RugCheck + drapeaux", ""],
      ["Portefeuilles groupés et snipers", "radiographie de bundle + traçage des fonds", ""],
      ["Profondeur du pool pour votre vente", "échelle de profondeur + slippage", ""],
      ["Exécution d'un ordre dans AutoCat", "aucune — lecture seule", "off"]
    ],
    disclaimer: (d) => `<b>Ceci n'est pas un conseil en investissement.</b> Ce guide est pédagogique et ne lit que des données publiques gratuites. Il ne recommande ni d'acheter, ni de vendre, ni de conserver quoi que ce soit, et ne peut pas voir les accords hors chaîne, les déblocages futurs ou l'intention de qui que ce soit. Les actifs crypto sont extrêmement volatils et vous pouvez perdre tout ce que vous y mettez. Les chiffres cités sont illustratifs et vérifiés le ${d} ; vérifiez vous-même chaque pool et chaque mint avant d'agir.`,
    foot: ["Terminal", "Scans", "Comparatifs", "Guides", "Glossaire", "Bibliothèque", "À propos", "Contact", "Confidentialité", "Conditions", "Livre blanc"]
  },
  es: {
    htmlLang: "es",
    locale: "es_ES",
    label: "Español",
    nav: ["Terminal", "Escaneos", "Comparativas", "Guías", "Glosario", "Privacidad"],
    crumbGuides: "Guías",
    meta: (d) => `Publicado el ${d} · mesa de investigación de AutoCat · solo datos públicos y gratuitos · sin cartera y sin registro`,
    shortAnswer: "La respuesta corta",
    fiveMin: "Unos cinco minutos, y nada que instalar.",
    ctaPrimary: "Abrir el terminal gratuito de 176 herramientas →",
    ctaScans: "Escaneos de tokens en vivo →",
    ctaTg: "26 comandos en Telegram ↗",
    faqTitle: (t) => `${t}: preguntas frecuentes`,
    ctaRun: "Ejecutar la comprobación gratuita →",
    ctaAll: "Ver todas las guías en inglés →",
    readNext: "Sigue leyendo",
    langHead: "Leer en otro idioma",
    sameLang: "La otra guía en el mismo idioma",
    allInLang: "El índice de guías en inglés",
    ftK: "⚡ Trading rápido y snipe",
    ftSub: "Lee la guía y ejecuta en el panel que ya usas.",
    ftTag: "Enlace de referido",
    ftNote: "Enlaces de referido · tu comisión no cambia y ayudan a mantener AutoCat gratis.",
    ftFootK: "⚡ Trading rápido y snipe",
    stripHead: "autocat · terminal gratuita · qué se comprueba antes de operar",
    strip: [
      ["Conexión de cartera", "no se pide", "ok"],
      ["Cuenta / registro", "no se pide", "ok"],
      ["Riesgo del contrato", "puntuación RugCheck + alertas", ""],
      ["Carteras bundle y sniper", "radiografía de bundle + rastro de fondos", ""],
      ["Profundidad del pool para tu venta", "escalera de profundidad + slippage", ""],
      ["Ejecución dentro de AutoCat", "ninguna — solo lectura", "off"]
    ],
    disclaimer: (d) => `<b>No es asesoramiento financiero.</b> Esta guía es educativa y solo lee datos públicos y gratuitos. No recomienda comprar, vender ni mantener nada, y no puede ver acuerdos fuera de la cadena, desbloqueos futuros ni la intención de nadie. Los criptoactivos son muy volátiles y puedes perder todo lo que pongas. Las cifras son ejemplos y se revisaron el ${d}; comprueba tú mismo cada pool y cada mint antes de actuar.`,
    foot: ["Terminal", "Escaneos", "Comparativas", "Guías", "Glosario", "Biblioteca", "Acerca de", "Contacto", "Privacidad", "Términos", "Whitepaper"]
  },
  de: {
    htmlLang: "de",
    locale: "de_DE",
    label: "Deutsch",
    nav: ["Terminal", "Token-Scans", "Vergleich", "Guides", "Glossar", "Datenschutz"],
    crumbGuides: "Guides",
    meta: (d) => `Veröffentlicht am ${d} · AutoCat Research-Desk · nur kostenlose öffentliche Daten · ohne Wallet, ohne Anmeldung`,
    shortAnswer: "Die kurze Antwort",
    fiveMin: "Etwa fünf Minuten, und nichts zu installieren.",
    ctaPrimary: "Kostenloses Terminal mit 176 Tools öffnen →",
    ctaScans: "Live-Token-Scans →",
    ctaTg: "26 Telegram-Befehle ↗",
    faqTitle: (t) => `${t}: häufige Fragen`,
    ctaRun: "Kostenlose Prüfung starten →",
    ctaAll: "Alle englischen Guides ansehen →",
    readNext: "Weiterlesen",
    langHead: "In einer anderen Sprache lesen",
    sameLang: "Der andere Guide in derselben Sprache",
    allInLang: "Der englische Guide-Hub",
    ftK: "⚡ Schneller Handel & Snipe",
    ftSub: "Guide lesen, dann auf dem Desk ausführen, den du schon nutzt.",
    ftTag: "Referral-Link",
    ftNote: "Referral-Links · deine Gebühr bleibt gleich, und sie halten AutoCat kostenlos.",
    ftFootK: "⚡ Schneller Handel & Snipe",
    stripHead: "autocat · kostenloses Terminal · was vor einem Trade geprüft wird",
    strip: [
      ["Wallet-Verbindung", "wird nicht verlangt", "ok"],
      ["Konto / Anmeldung", "wird nicht verlangt", "ok"],
      ["Contract-Risiko", "RugCheck-Score + Flags", ""],
      ["Bundle- und Sniper-Wallets", "Bundle-Röntgen + Geldfluss", ""],
      ["Pool-Tiefe für deine Verkaufsgröße", "Tiefen-Leiter + Slippage", ""],
      ["Ausführung in AutoCat", "keine — nur Lesen", "off"]
    ],
    disclaimer: (d) => `<b>Keine Anlageberatung.</b> Dieser Guide ist Bildung und liest ausschließlich kostenlose öffentliche Daten. Er empfiehlt weder Kauf noch Verkauf noch Halten und kann Absprachen außerhalb der Chain, künftige Unlocks oder die Absicht irgendjemandes nicht sehen. Krypto-Assets sind extrem volatil, und du kannst alles verlieren, was du einsetzt. Die Zahlen sind Beispiele und wurden am ${d} geprüft; prüfe jeden Pool und jeden Mint selbst, bevor du handelst.`,
    foot: ["Terminal", "Token-Scans", "Vergleich", "Guides", "Glossar", "Bibliothek", "Über uns", "Kontakt", "Datenschutz", "AGB", "Whitepaper"]
  },
  pt: {
    htmlLang: "pt",
    locale: "pt_BR",
    label: "Português",
    nav: ["Terminal", "Scans", "Comparativos", "Guias", "Glossário", "Privacidade"],
    crumbGuides: "Guias",
    meta: (d) => `Publicado em ${d} · mesa de pesquisa do AutoCat · apenas dados públicos gratuitos · sem carteira, sem cadastro`,
    shortAnswer: "A resposta curta",
    fiveMin: "Cerca de cinco minutos, e nada para instalar.",
    ctaPrimary: "Abrir o terminal gratuito de 176 ferramentas →",
    ctaScans: "Scans de tokens ao vivo →",
    ctaTg: "26 comandos no Telegram ↗",
    faqTitle: (t) => `${t}: perguntas frequentes`,
    ctaRun: "Rodar a checagem gratuita →",
    ctaAll: "Ver todos os guias em inglês →",
    readNext: "Leia também",
    langHead: "Ler em outro idioma",
    sameLang: "O outro guia neste idioma",
    allInLang: "O índice de guias em inglês",
    ftK: "⚡ Trade rápido e snipe",
    ftSub: "Leu o guia? Execute na mesa que você já usa.",
    ftTag: "Link de indicação",
    ftNote: "Links de indicação · sua taxa não muda, e eles mantêm o AutoCat gratuito.",
    ftFootK: "⚡ Trade rápido e snipe",
    stripHead: "autocat · terminal gratuito · o que é checado antes de uma operação",
    strip: [
      ["Conexão de carteira", "não pedida", "ok"],
      ["Conta / cadastro", "não pedidos", "ok"],
      ["Risco do contrato", "score RugCheck + flags", ""],
      ["Carteiras bundle e sniper", "raio-X de bundle + rastro dos fundos", ""],
      ["Profundidade do pool para a sua venda", "escada de profundidade + slippage", ""],
      ["Execução de ordem no AutoCat", "nenhuma — só leitura", "off"]
    ],
    disclaimer: (d) => `<b>Isto não é recomendação de investimento.</b> Este guia é educativo e lê apenas dados públicos gratuitos. Não recomenda comprar, vender nem manter nada, e não consegue ver acordos fora da blockchain, desbloqueios futuros ou a intenção de ninguém. Criptoativos são extremamente voláteis e você pode perder tudo o que colocar. Os números citados são exemplos, revisados em ${d}; confira você mesmo cada pool e cada mint antes de agir.`,
    foot: ["Terminal", "Scans", "Comparativos", "Guias", "Glossário", "Biblioteca", "Sobre", "Contato", "Privacidade", "Termos", "Whitepaper"]
  },
  vi: {
    htmlLang: "vi",
    locale: "vi_VN",
    label: "Tiếng Việt",
    nav: ["Terminal", "Quét token", "So sánh", "Hướng dẫn", "Thuật ngữ", "Quyền riêng tư"],
    crumbGuides: "Hướng dẫn",
    meta: (d) => `Xuất bản ${d} · bàn nghiên cứu AutoCat · chỉ dùng dữ liệu công khai miễn phí · không ví, không đăng ký`,
    shortAnswer: "Trả lời ngắn",
    fiveMin: "Khoảng năm phút, và không cần cài gì.",
    ctaPrimary: "Mở terminal 176 công cụ miễn phí →",
    ctaScans: "Quét token trực tiếp →",
    ctaTg: "26 lệnh trên Telegram ↗",
    faqTitle: (t) => `${t}: câu hỏi thường gặp`,
    ctaRun: "Chạy kiểm tra miễn phí →",
    ctaAll: "Xem toàn bộ hướng dẫn tiếng Anh →",
    readNext: "Đọc tiếp",
    langHead: "Đọc bằng ngôn ngữ khác",
    sameLang: "Hướng dẫn khác cùng ngôn ngữ",
    allInLang: "Mục lục hướng dẫn tiếng Anh",
    ftK: "⚡ Giao dịch nhanh & snipe",
    ftSub: "Đọc xong hướng dẫn, thực hiện ngay trên sàn bạn vẫn dùng.",
    ftTag: "Link giới thiệu",
    ftNote: "Đây là link giới thiệu · phí của bạn không đổi, và chúng giúp AutoCat miễn phí.",
    ftFootK: "⚡ Giao dịch nhanh & snipe",
    stripHead: "autocat · terminal miễn phí · những gì được kiểm tra trước khi vào lệnh",
    strip: [
      ["Kết nối ví", "không yêu cầu", "ok"],
      ["Tài khoản / đăng ký", "không yêu cầu", "ok"],
      ["Rủi ro hợp đồng", "điểm RugCheck + cờ cảnh báo", ""],
      ["Ví bundle và ví sniper", "X-ray bundle + truy vết nguồn tiền", ""],
      ["Độ sâu pool cho lệnh bán của bạn", "thang độ sâu + trượt giá", ""],
      ["Đặt lệnh trong AutoCat", "không — chỉ đọc", "off"]
    ],
    disclaimer: (d) => `<b>Đây không phải lời khuyên đầu tư.</b> Bài viết mang tính giáo dục và chỉ đọc dữ liệu công khai miễn phí. Nó không khuyên mua, bán hay nắm giữ bất cứ thứ gì, và không thể thấy các thỏa thuận ngoài chuỗi, lịch mở khóa sắp tới hay ý định của bất kỳ ai. Tài sản mã hóa biến động rất mạnh và bạn có thể mất toàn bộ số tiền đã bỏ vào. Các con số trong bài chỉ để minh họa và được kiểm tra ngày ${d}; hãy tự xác minh từng pool và từng mint trước khi hành động.`,
    foot: ["Terminal", "Quét token", "So sánh", "Hướng dẫn", "Thuật ngữ", "Thư viện", "Giới thiệu", "Liên hệ", "Quyền riêng tư", "Điều khoản", "Whitepaper"]
  },
  tr: {
    htmlLang: "tr",
    locale: "tr_TR",
    label: "Türkçe",
    nav: ["Terminal", "Token tarama", "Karşılaştırma", "Rehberler", "Sözlük", "Gizlilik"],
    crumbGuides: "Rehberler",
    meta: (d) => `Yayın ${d} · AutoCat araştırma masası · yalnızca ücretsiz açık veri · cüzdansız, kayıtsız`,
    shortAnswer: "Kısa yanıt",
    fiveMin: "Yaklaşık beş dakika, kurulacak bir şey yok.",
    ctaPrimary: "Ücretsiz 176 araçlık terminali aç →",
    ctaScans: "Canlı token taramaları →",
    ctaTg: "Telegram'da 26 komut ↗",
    faqTitle: (t) => `${t}: sık sorulan sorular`,
    ctaRun: "Ücretsiz kontrolü çalıştır →",
    ctaAll: "Tüm İngilizce rehberleri gör →",
    readNext: "Sırada",
    langHead: "Başka bir dilde oku",
    sameLang: "Aynı dildeki diğer rehber",
    allInLang: "İngilizce rehber dizini",
    ftK: "⚡ Hızlı işlem & snipe",
    ftSub: "Rehberi okudun, şimdi zaten kullandığın masada uygula.",
    ftTag: "Referans bağlantısı",
    ftNote: "Referans bağlantıları · komisyonun değişmez, AutoCat'i ücretsiz tutar.",
    ftFootK: "⚡ Hızlı işlem & snipe",
    stripHead: "autocat · ücretsiz terminal · işlemden önce ne kontrol edilir",
    strip: [
      ["Cüzdan bağlantısı", "istenmez", "ok"],
      ["Hesap / kayıt", "istenmez", "ok"],
      ["Kontrat riski", "RugCheck puanı + bayraklar", ""],
      ["Bundle ve sniper cüzdanları", "bundle röntgeni + para izi", ""],
      ["Satış büyüklüğün için havuz derinliği", "derinlik merdiveni + kayma", ""],
      ["AutoCat içinde emir", "yok — sadece okuma", "off"]
    ],
    disclaimer: (d) => `<b>Yatırım tavsiyesi değildir.</b> Bu rehber eğitim amaçlıdır ve yalnızca ücretsiz açık veriyi okur. Hiçbir şeyi almanızı, satmanızı veya tutmanızı önermez; zincir dışı anlaşmaları, gelecekteki kilit açımlarını ya da kimsenin niyetini göremez. Kripto varlıklar aşırı oynaktır ve koyduğunuz her şeyi kaybedebilirsiniz. Metindeki sayılar örnektir ve ${d} tarihinde kontrol edilmiştir; işlem yapmadan önce her havuzu ve her mint'i kendiniz doğrulayın.`,
    foot: ["Terminal", "Token tarama", "Karşılaştırma", "Rehberler", "Sözlük", "Kütüphane", "Hakkında", "İletişim", "Gizlilik", "Koşullar", "Whitepaper"]
  }
};

/* ---------------- the guides ---------------- */
const GUIDES_INTL = [

  /* ======================= KO — rug pull ======================= */
  {
    lang: "ko",
    slug: "solana-rugpull-check",
    title: "솔라나 러그풀 확인법: 매수 전 7가지 체크",
    desc: "솔라나 밈코인을 사기 전에 민트·프리즈 권한, LP 소각과 락, 홀더 집중도, 매도 가능 여부를 무료 공개 데이터로 확인하는 순서와 한계.",
    keywords: "솔라나 러그풀 확인, 솔라나 러그 확인 방법, 밈코인 러그풀, 솔라나 민트 권한, LP 소각 확인, 솔라나 사기 토큰 구별",
    eyebrow: "가이드 01 · 매수 전 점검",
    h1: "솔라나 밈코인, 러그풀인지 어떻게 확인할까",
    lede: "러그풀은 한 가지 사건이 아니라 여러 수법의 총칭입니다. 유동성을 빼는 것, 민트 권한으로 수량을 찍어내는 것, 계정을 얼려 매도를 막는 것, 인사이더가 조용히 던지는 것 — 확인하는 곳이 각각 다릅니다. 이 글은 그 순서와, 각 확인이 무엇을 증명하고 무엇은 증명하지 못하는지 정리한 것입니다.",
    badges: ["7가지 체크", "176개 도구 · 무료", "공개 데이터", "지갑 없음"],
    quick: {
      head: "하나만 본다면 민트 권한과 프라이즈 권한입니다",
      lines: [
        "<b>러그풀</b>은 한 수법이 아닙니다. 유동성 회수, 무한 발행, 계정 동결, 인사이더 덤핑이 각각 다른 방식으로 일어납니다.",
        "<b>가장 먼저</b> 민트 권한(mint authority)과 프리즈 권한(freeze authority)을 봅니다. 둘 중 하나라도 살아 있으면 팀이 언제든 공급이나 계정을 건드릴 수 있습니다.",
        "<b>두 번째는 LP</b>입니다. 소각(burn)과 락(lock)은 서로 다른 약속이고, 락은 해제일이 전부입니다.",
        "<b>세 번째는 매도</b>입니다. 살 수는 있는데 팔 수 없는 토큰이 가장 위험하고, 이건 매도 시뮬레이션으로만 확인됩니다."
      ]
    },
    sections: [
      {
        h2: "러그풀은 한 사건이 아닙니다",
        blocks: [
          { p: "사람들은 러그풀을 하나의 그림으로 기억합니다. 차트가 수직으로 떨어지고 유동성이 사라지는 장면입니다. 실제로는 방법이 다섯 가지이고, 각 방법은 체인 위에 다른 흔적을 남깁니다." },
          { ul: [
            "<b>유동성 회수</b> — LP를 들고 있는 지갑이 풀을 빼갑니다. 가장 오래된 방식이고, LP가 소각되어 있으면 불가능합니다.",
            "<b>무한 발행</b> — 민트 권한이 살아 있어 새 수량을 찍어 풀에 팝니다. LP가 소각되어 있어도 됩니다.",
            "<b>계정 동결</b> — 프리즈 권한으로 홀더 계정을 얼려 매도를 막습니다. Token-2022에서 특히 조심할 부분입니다.",
            "<b>매도 차단(honeypot)</b> — 전송 훅이나 수수료 설정으로 매도만 실패하게 만듭니다. 사고 나서 알게 되는 경우가 많습니다.",
            "<b>인사이더 덤핑</b> — 기술적인 조작은 없지만 초기 물량이 한 손에 있어, 그 손이 나갈 때 가격이 무너집니다."
          ] },
          { p: "이 다섯 가지를 구분하지 않으면 확인이 엉뚱한 곳에서 끝납니다. LP가 소각된 토큰을 보고 안전하다고 판단했는데, 민트 권한이 살아 있어서 공급이 두 배가 된 사례는 흔합니다." },
          { note: "체크리스트는 “위험을 0으로 만드는 도구”가 아니라 “위험을 숫자로 바꾸는 도구”입니다. 확인할수록 남는 위험이 줄어드는 것이 아니라, 무엇을 감수하는지 알게 됩니다." }
        ]
      },
      {
        h2: "체크 1 — 민트 권한과 프리즈 권한",
        blocks: [
          { p: "민트 계정을 열면 두 가지 권한이 보입니다. 민트 권한은 새 토큰을 발행할 수 있는 권한이고, 프리즈 권한은 특정 계정의 토큰을 잠글 수 있는 권한입니다. 둘 다 “없음(revoked)”이어야 기본적인 안전선에 서는 것입니다." },
          { p: "확인은 익스플로러에서 민트 주소를 열고 authority 항목을 읽으면 끝납니다. AutoCat의 RugCheck 패널은 같은 값을 배지로 보여주지만, 배지는 요약이고 원본은 민트 계정입니다." },
          { table: {
            head: ["권한 상태", "팀이 할 수 있는 일", "판단"],
            rows: [
              ["둘 다 없음", "공급과 계정을 건드릴 수 없음", "기본선 통과"],
              ["민트 권한만 있음", "수량을 찍어 풀에 팔 수 있음", "위험 — 크게 줄이거나 건너뛰기"],
              ["프리즈 권한만 있음", "홀더 계정을 얼려 매도를 막을 수 있음", "위험 — 특히 Token-2022"],
              ["둘 다 있음", "위 두 가지 모두 가능", "확인 없이 들어갈 이유가 없음"]
            ]
          } },
          { p: "Token-2022 토큰은 여기에 확장 기능이 더 붙습니다. 전송 수수료, 영구 위임(permanent delegate), 전송 훅은 민트 권한과 별개로 동작하므로 따로 확인해야 합니다. <a href=\"/guides/token-2022-freeze-authority-risks.html\">Token-2022 권한 가이드</a>에서 각 확장이 무엇을 할 수 있는지 다룹니다." }
        ]
      },
      {
        h2: "체크 2 — 유동성과 LP",
        blocks: [
          { p: "거래가 실제로 일어나는 풀을 찾는 것이 먼저입니다. 토큰 페이지에 풀이 세 개 있으면 거래량이 가장 큰 풀이 기준입니다. 작은 풀의 LP만 소각된 경우가 흔합니다." },
          { ul: [
            "<b>소각(burn)</b> — LP가 소각 주소로 보내져 아무도 풀을 뺄 수 없습니다. 공급량과 소각 주소 잔액을 비교하면 검증됩니다.",
            "<b>락(lock)</b> — 락 프로그램이 LP를 보관하고 날짜에 풀어줍니다. 해제일과 조기 해제 가능 여부를 봐야 합니다.",
            "<b>지갑 보관</b> — 아무 보장도 없습니다. 그 지갑이 언제든 풀을 뺄 수 있습니다."
          ] },
          { p: "여기서 놓치기 쉬운 것이 LP 민트의 권한입니다. 소각으로 공급이 0이 되었더라도 민트 권한이 살아 있으면 새 LP를 찍어낼 수 있습니다. 소각된 LP와 살아 있는 민트 권한의 조합은 “안전해 보이게 만든 풀”입니다." },
          { p: "자세한 절차는 <a href=\"/guides/solana-lp-burn-vs-lock-check.html\">LP 소각과 락 확인 가이드</a>에 단계별로 정리되어 있습니다." }
        ]
      },
      {
        h2: "체크 3 — 홀더 분포와 인사이더 물량",
        blocks: [
          { p: "홀더 수는 안전의 지표가 아닙니다. 지갑 하나가 공급의 30%를 들고 있어도 홀더가 수천 명일 수 있습니다. 봐야 할 것은 상위 지갑의 합계와, 그 지갑들이 언제 샀는지입니다." },
          { p: "특히 런치 첫 슬롯에 산 지갑들이 아직 들고 있는 물량을 봅니다. 그 물량은 당신보다 훨씬 낮은 가격에 산 사람의 것이고, 팔리면 당신의 매도 자금이 됩니다." },
          { ul: [
            "<b>상위 10개 지갑의 합계</b>가 공급의 25%를 넘으면, 그중 누가 매도 버튼을 누르는지가 가격을 결정합니다.",
            "<b>같은 자금원에서 나온 지갑들</b>은 하나의 손으로 봐야 합니다. 번들 지갑 확인 가이드에서 자세히 다룹니다.",
            "<b>배포자 지갑의 잔액</b>은 가장 솔직한 지표입니다. 배포자가 들고 있으면 그 사람은 아직 팔지 않은 것입니다."
          ] },
          { p: "AutoCat의 번들 X-ray와 클러스터 맵은 이 지갑들을 자금원과 슬롯으로 묶어서 보여줍니다. 표로 보는 것보다 그림이 빠를 때가 많고, 그림이 과장될 때도 많으니 두 가지를 같이 보는 편이 낫습니다." }
        ]
      },
      {
        h2: "체크 4 — 무엇보다 먼저 \"팔 수 있는지\"를 봅니다",
        blocks: [
          { p: "러그풀 중 가장 잔인한 것은 가격이 아니라 출구입니다. 살 때는 문제없이 되는데, 팔려고 하면 트랜잭션이 실패하는 토큰이 있습니다. 이 경우 가격표는 의미가 없습니다." },
          { p: "원인은 대부분 세 가지입니다. 전송 훅이 특정 주소로의 전송만 허용하는 경우, 전송 수수료가 비정상적으로 높게 설정된 경우, 프리즈 권한이 매도 직전에 계정을 잠그는 경우입니다." },
          { ol: [
            "매도 시뮬레이션을 돌려 실제로 팔리는지 확인합니다.",
            "Token-2022 확장 목록에서 전송 훅과 수수료를 읽습니다.",
            "프리즈 권한이 살아 있으면, 그 토큰은 언제든 팔 수 없게 될 수 있다고 가정합니다.",
            "소액으로 한 번 왕복해 보고, 수수료와 슬리피지를 기록합니다."
          ] },
          { warn: "매수 전에 매도 시뮬레이션이 실패하는 토큰은, 가격이 아무리 좋아 보여도 사지 않는 것이 맞습니다. 그 실패는 이미 답입니다." }
        ]
      },
      {
        h2: "체크리스트가 증명하지 못하는 것",
        blocks: [
          { p: "권한이 없고 LP가 소각되었고 홀더가 분산되어 있어도, 가격이 오른다는 보장은 없습니다. 이 체크들은 “팀이 당신의 돈을 직접 가져갈 수 있는 경로”를 줄일 뿐입니다." },
          { p: "또한 체인 밖의 약속은 보이지 않습니다. 텔레그램에서 한 약속, 향후 상장 계획, 재단의 지갑 — 이 중 어느 것도 온체인에 없고, 확인할 방법도 없습니다." },
          { p: "마지막으로, 확인은 항상 늦습니다. 배포자가 권한을 오늘 저녁에 포기할 수도 있고, 내일 아침에 물량을 던질 수도 있습니다. 확인은 그 시점의 상태이고, 상태는 바뀝니다." },
          { warn: "이 글은 매수·매도 판단을 대신하지 않습니다. 확인 결과는 “무엇을 얼마나 감수하는지”를 알려줄 뿐이고, 그 결정은 투자자 본인의 몫입니다." }
        ]
      }
    ],
    howto: {
      name: "솔라나 토큰 러그풀, 5분 체크 순서",
      description: "민트 권한에서 시작해 LP, 홀더, 매도 가능 여부 순으로 확인하고, 남는 위험을 숫자로 적습니다.",
      totalTime: "PT5M",
      steps: [
        { name: "민트 계정의 두 권한을 읽습니다", text: "익스플로러에서 민트 주소를 열고 민트 권한과 프리즈 권한이 모두 해제되었는지 확인합니다. 둘 중 하나라도 살아 있으면 위험이 크게 남습니다." },
        { name: "거래되는 풀을 찾습니다", text: "토큰에 풀이 여러 개면 거래량이 가장 큰 풀을 기준으로 잡습니다. 작은 풀의 LP만 소각된 경우가 흔합니다." },
        { name: "LP의 소각과 락을 확인합니다", text: "LP 민트의 총공급과 소각 주소 잔액을 비교하고, 락이라면 해제일과 조기 해제 가능성을 읽습니다." },
        { name: "상위 지갑과 초기 물량을 봅니다", text: "상위 지갑의 합계와 런치 초반 매수 지갑의 잔여 물량을 확인합니다. 그 물량이 위쪽의 매도 벽입니다." },
        { name: "매도 시뮬레이션으로 출구를 확인합니다", text: "팔 수 있는지 먼저 확인합니다. 전송 훅, 수수료, 프리즈 권한이 매도를 막는 토큰은 가격과 무관하게 제외합니다." },
        { name: "남는 위험을 적고 크기를 정합니다", text: "확인 후에도 남은 위험(인사이더 물량, 얇은 풀, 배포자 잔액)을 적고, 전부 팔려도 견디는 크기로만 진입합니다." }
      ]
    },
    toolsHead: "무료로 확인하는 네 가지 화면",
    toolsIntro: "지갑도 가입도 없이, 공개 데이터로 같은 확인을 할 수 있는 AutoCat 화면입니다.",
    tools: [
      ["RugCheck 패널", "민트·프리즈 권한, LP 상태, 홀더 집중도를 한 화면에 보여줍니다.", "/#scanPanel"],
      ["번들 X-ray", "초기 매수 지갑을 자금원과 슬롯으로 묶어 남은 물량을 계산합니다.", "/#bubblePanel"],
      ["매도 임팩트 시뮬레이터", "내 매도 규모가 풀에서 받을 평균 가격과 비용을 보여줍니다.", "/#whale-cluster"],
      ["매매 전 8단계 게이트", "권한, LP, 물량, 출구를 순서대로 확인하는 체크리스트입니다.", "/#scanPanel"]
    ],
    faq: [
      ["솔라나 러그풀은 어떻게 확인하나요?", "순서가 있습니다. 민트 권한과 프리즈 권한이 해제되었는지, 거래되는 풀의 LP가 소각 또는 락 되었는지, 상위 지갑과 초기 매수 지갑이 얼마를 들고 있는지, 마지막으로 매도가 실제로 되는지 확인합니다. 네 가지 모두 무료 공개 데이터로 확인할 수 있고, AutoCat은 같은 값을 한 화면에 모아 보여줍니다."],
      ["LP가 소각되면 안전한 토큰인가요?", "아닙니다. LP 소각은 유동성 회수라는 한 가지 수법만 막습니다. 민트 권한이 살아 있으면 새 수량을 찍어 풀에 팔 수 있고, 프리즈 권한이 살아 있으면 홀더 계정을 얼릴 수 있으며, 인사이더가 물량을 들고 있으면 언제든 던질 수 있습니다. LP는 여러 확인 항목 중 하나이고, 가장 싸게 확인되는 항목입니다."],
      ["홀더 수가 많으면 안전한가요?", "아닙니다. 지갑은 무료로 만들 수 있어서 홀더 수는 조작하기 가장 쉬운 지표입니다. 봐야 할 것은 상위 지갑의 합계와 그 지갑들이 언제 샀는지입니다. 같은 자금원에서 나온 지갑 여러 개는 홀더 수를 늘리지만 실제로는 한 사람의 물량입니다."],
      ["매수는 되는데 매도가 안 되는 토큰은 왜 생기나요?", "Token-2022의 전송 훅이나 전송 수수료, 또는 프리즈 권한 때문인 경우가 대부분입니다. 전송 훅은 특정 주소로의 전송만 허용하도록 프로그램될 수 있고, 프리즈 권한은 매도 직전에 계정을 잠글 수 있습니다. 매수 전에 매도 시뮬레이션을 돌려보면 대부분 미리 드러납니다."]
    ]
  },

  /* ======================= KO — bundle wallets ======================= */
  {
    lang: "ko",
    slug: "solana-bundle-wallet-check",
    title: "솔라나 번들 지갑 확인법: 같은 슬롯과 공통 자금원",
    desc: "런치 첫 슬롯 매수, 공통 자금원, 똑같은 수량, 남은 물량 — 번들 지갑을 무료 공개 데이터로 찾는 네 가지 신호와 각 신호가 증명하는 것.",
    keywords: "솔라나 번들 지갑, 번들 확인, 솔라나 스나이퍼 지갑, 런치 첫 슬롯 매수, 솔라나 자금 추적, 밈코인 번들",
    eyebrow: "가이드 02 · 런치 분석",
    h1: "솔라나 번들 지갑, 이렇게 확인합니다",
    lede: "번들은 런치 팀이 큰 물량을 여러 지갑에 나눠 들고 있는 방식입니다. 불법도 아니고 항상 사기가도 아니며, 가격 차트에는 거의 보이지 않습니다. 이 글은 번들을 드러내는 네 가지 신호를 보이는 순서대로 정리하고, 각 신호가 무엇을 증명하고 무엇은 증명하지 못하는지 적은 것입니다.",
    badges: ["4가지 신호", "176개 도구 · 무료", "공개 데이터", "지갑 없음"],
    quick: {
      head: "하나만 본다면, 수수료를 누가 냈는지 보세요",
      lines: [
        "<b>번들</b>은 하나의 매수를 여러 지갑으로 나눠, 홀더 목록은 건강해 보이는데 한 손이 공급을 쥐고 있는 상태입니다.",
        "<b>스나이퍼</b>는 단일 봇의 초기 매수입니다. 흔한 일이고, 번들은 같은 개념을 규모 있게 한 것입니다.",
        "<b>가장 싼 단서</b>는 초기 지갑들의 첫 수수료 납부자입니다. 한 주소에서 한 번에 자금을 받은 지갑들은 한 사람이 만든 것입니다.",
        "<b>중요한 숫자</b>는 몇 개 지갑이 묶였는지가 아니라, 그 물량이 아직 얼마나 남아 있는지입니다."
      ]
    },
    sections: [
      {
        h2: "번들이란 무엇인가",
        blocks: [
          { p: "솔라나는 새 풀이 생기고 같은 400ms 슬롯 안에 누구나 거래할 수 있습니다. 런치 팀은 미리 서명한 매수 트랜잭션 스무 개를 준비해 한꺼번에 보낼 수 있고, 그러면 스무 개가 첫 슬롯에 들어갑니다. 체인에서는 스무 명이 우연히 초기에 산 것처럼 보입니다." },
          { p: "\"번들\"이라고 불리는 것에는 세 가지가 있고, 위험도가 같지 않습니다." },
          { ul: [
            "<b>스나이퍼</b> — 보통 봇인 지갑 하나가 첫 슬롯에 사고 첫 상승에 팝니다. 모든 무허가 런치패드에 있습니다. 하나쯤은 감수하는 비용입니다.",
            "<b>번들</b> — 여러 지갑이 한 트랜잭션 또는 한 슬롯에 조직적으로 샀고, 자금원이 같습니다. 팀이 큰 물량을 들고 있으면서 홀더 목록에는 작게 보이는 방식입니다.",
            "<b>클러스터</b> — 같은 트랜잭션은 아니지만 몇 시간에 걸쳐 함께 자금을 받고 거래하는 지갑들입니다. 증명하기 가장 어렵고, 러그 리포트가 실제로 말하는 것도 대부분 이것입니다."
          ] },
          { p: "어느 것도 의도를 증명하지는 않습니다. 팀이 스나이퍼를 막으려고 번들을 쓰는 것은 정당한 이유입니다. 다만 번들이 보장하는 것은, 그 물량이 당신보다 훨씬 싼 가격에 산 사람 손에 있고 그들이 먼저 나갈 수 있다는 사실입니다." },
          { note: "쓸모 있는 질문은 \"번들인가?\"가 아닙니다. 어느 정도는 번들되어 있다고 가정하는 편이 맞습니다. 질문은 \"그 번들이 아직 얼마나 들고 있는가\"입니다. 이미 판 번들은 사라진 부담이고, 공급 8%를 들고 있는 번들은 당신 위의 벽입니다." }
        ]
      },
      {
        h2: "신호 1 — 한 슬롯에 몰린 매수",
        blocks: [
          { p: "토큰의 트랜잭션 목록을 시간순으로 열고 슬롯 번호를 봅니다. 솔라나는 슬롯이 약 400ms마다 하나씩 생기므로, 슬롯 번호가 사실상 순서입니다. 풀의 첫 거래와 같은 슬롯에 열 개 이상의 지갑이 샀다면, 그 지갑들은 미리 서명되어 함께 발사된 것입니다." },
          { p: "기록할 것: 첫 슬롯에 있던 지갑 수, 각 지갑의 매수 규모, 합계가 차지하는 공급 비율. 증명하는 것: 조직적인 동시 매수. 증명하지 못하는 것: 그 지갑들이 지금도 들고 있는지, 그리고 런치 팀이 그들과 관련 있는지." },
          { table: {
            head: ["패턴", "보통의 의미", "신뢰도"],
            rows: [
              ["첫 슬롯에 3~10개 지갑, 작은 규모, 5분 안에 매도", "상업용 스나이퍼 봇", "높음 — 위험은 이미 지불됨"],
              ["첫 두 슬롯에 10개 이상, 비슷한 규모, 매도 없음", "물량을 든 조직적 번들", "높음 — 인사이더 물량으로 취급"],
              ["첫 슬롯에 큰 매수 하나, 몇 분 전 자금 수령", "프로젝트 관계자의 자기 곡선 매수", "높음 — 자금원 이력 확인"],
              ["풀이 열리고 30~90초 후 첫 매수", "사람과 느린 봇", "일반적인 런치 잡음"]
            ]
          } },
          { fine: "익스플로러 팁: 시간이 아니라 슬롯으로 정렬하세요. 타임스탬프는 반올림되어 있고, 바쁜 슬롯에는 수십 건의 트랜잭션이 들어갑니다. 솔라나가 보장하는 순서는 슬롯 번호입니다." }
        ]
      },
      {
        h2: "신호 2 — 첫 수수료를 낸 지갑",
        blocks: [
          { p: "모든 지갑은 수수료와 계정 임대료를 낼 SOL이 필요합니다. 번들 지갑은 보통 런치 몇 분 전에 한 출처에서 한꺼번에 만들어집니다. 초기 홀더 각각의 첫 트랜잭션에서 수수료를 낸 주소를 따라가면 줄기가 드러납니다." },
          { p: "이것이 가장 강한 단일 신호입니다. 자금을 감추는 일은 규모가 커지면 비싸지기 때문입니다. 지갑마다 다른 출처, 다른 시각, 다른 금액으로 자금을 넣어야 독립적으로 보이는데, 대부분은 그렇게까지 하지 않습니다." },
          { p: "공통 자금원은 거래소 핫월렛일 수도 있습니다. 그러면 아무것도 증명하지 못합니다. 봐야 할 것은 모양입니다. 같은 분에 같은 금액을 수십 개 지갑에 보냈다면 그것은 군중이 아니라 배치입니다." },
          { p: "AutoCat의 번들 X-ray는 첫 매수자들을 공통 자금원과 슬롯으로 묶고, 그 그룹의 남은 보유량을 공급 비율로 출력합니다. 지갑이 서른 개면 표보다 <a href=\"/#bubblePanel\">버블 맵</a>이 읽기 쉽습니다." }
        ]
      },
      {
        h2: "신호 3 — 똑같은 수량, 남은 물량",
        blocks: [
          { p: "자연스러운 홀더는 예산도 타이밍도 달라서 매수 규모가 제각각입니다. 번들 지갑은 같은 금액을 받아 같은 크기로 삽니다. 공급의 1.86%, 1.87%, 1.88%를 든 지갑이 연달아 있으면 그것은 우연이 아니라 서명입니다." },
          { p: "다만 똑같은 수량만으로는 증거가 약합니다. 공통 자금원과 함께 있을 때 결론이 됩니다. 그리고 진짜 중요한 숫자는 보유량 자체가 아니라 남은 비율입니다." },
          { ul: [
            "<b>이미 다 판 번들</b> — 위쪽 매도 벽이 사라졌습니다. 차트는 생각보다 깨끗합니다.",
            "<b>일부만 판 번들</b> — 남은 물량이 위쪽 공급입니다. 이 경우 진입 규모를 줄이는 쪽이 맞습니다.",
            "<b>하나도 안 판 번들</b> — 팀이 자기 물량을 들고 있다는 뜻이고, 가장 위험한 상태입니다."
          ] },
          { note: "번들 지갑의 현재 잔액을 사진으로 남겨두는 습관이 좋습니다. 당신이 익절할 때 그 지갑들이 여전히 있다면, 당신이 출구 유동성입니다." }
        ]
      },
      {
        h2: "신호 4 — 클러스터와 번들은 다릅니다",
        blocks: [
          { p: "번들은 같은 슬롯, 같은 트랜잭션, 같은 자금원이라는 강한 증거가 있습니다. 클러스터는 더 느슨하고, 그래서 더 흔하며, 더 많이 오해됩니다." },
          { p: "클러스터 맵은 지갑 사이의 전송, 공통 자금원, 같은 슬롯 거래를 선으로 잇습니다. 링을 가장 빨리 보는 방법이고, 없는 링을 보는 가장 쉬운 방법이기도 합니다." },
          { p: "클러스터 맵을 부풀리는 세 가지가 있습니다. 거래소와 브리지 지갑(수천 명의 남을 연결합니다), 배포자가 여러 사용자의 계정 임대료를 내는 경우, 인기 런치 도구가 모든 매수자의 첫 트랜잭션에 자금을 대는 경우입니다. 셋 다 \"공유된 인프라\"이지 \"공유된 주인\"이 아닙니다." },
          { p: "그래서 선이 무엇을 증명하는지 물어야 합니다. A에서 B로의 직접 송금은 A가 B에 닿은 자금을 통제했다는 증거입니다. 거래소인 공통 자금원은 아무것도 증명하지 못합니다. 같은 슬롯 거래는 그 순간의 조정을 증명하고, 소유권은 증명하지 않습니다." }
        ]
      },
      {
        h2: "이 확인이 말해주지 않는 것",
        blocks: [
          { p: "번들 여부는 의도를 말해주지 않습니다. 팀이 스나이퍼를 막으려고 번들을 쓰는 경우가 많고, 그것은 정당한 방어입니다. 확인이 알려주는 것은 누가 초기에 있었고 아직 남아 있는지입니다." },
          { p: "또한 실패한 트랜잭션은 보이지 않습니다. 실패한 번들, 경쟁에서 밀린 스나이퍼, 취소된 주문은 온체인에 없습니다. 매 거래마다 새 중간 지갑을 쓰는 운영자는 추적이 거의 불가능합니다." },
          { p: "무엇보다 이 확인은 당신의 포지션 크기를 정해주지 않습니다. 지갑 목록과 남은 물량, 취득 가격이 출력이고, 그 숫자를 얼마로 옮길지는 별개의 결정입니다. 무료 도구는 그 결정을 돕지만 대신하지 않습니다." },
          { warn: "모든 초기 매수가 봇은 아니고, 모든 봇이 위협은 아닙니다. 양쪽으로 돈이 새는 실수는 첫 슬롯 매수를 러그의 증거로 보거나, 조용한 첫 1분을 깨끗한 런치의 증거로 보는 것입니다." }
        ]
      }
    ],
    howto: {
      name: "솔라나 런치 번들, 5분 확인 절차",
      description: "첫 슬롯, 수수료, 자금원, 매도 패턴 순으로 읽고 나서 그 물량이 떠나는지 남는지 판단합니다.",
      totalTime: "PT5M",
      steps: [
        { name: "가장 이른 트랜잭션을 슬롯으로 정렬합니다", text: "시간이 아니라 슬롯으로 정렬하고, 풀의 첫 거래가 들어간 슬롯을 찾습니다. 그 슬롯의 매수를 모두 적습니다." },
        { name: "첫 슬롯 지갑 수와 합계를 셉니다", text: "지갑이 몇 개였는지, 각각 얼마를 샀는지, 합쳐서 공급의 몇 %인지 적습니다. 열 지갑이 6%인 것과 40%인 것은 다른 사실입니다." },
        { name: "그 거래의 수수료를 읽습니다", text: "우선순위 수수료와 Jito 팁을 같은 날 일반 거래와 비교합니다. 중간값의 열 배를 낸 거래는 경쟁에서 이기려고 돈을 쓴 소프트웨어입니다." },
        { name: "각 지갑의 첫 자금을 추적합니다", text: "자금 추적이나 익스플로러로 첫 수수료를 낸 주소를 확인합니다. 공통 자금원은 여러 사람을 한 운영자로 바꿉니다." },
        { name: "지금 얼마를 들고 있는지 확인합니다", text: "산 수량과 현재 잔액을 비교합니다. 이미 판 물량은 지불된 비용이고, 남은 물량은 기다리는 매도자입니다." },
        { name: "매수 전에 규칙을 씁니다", text: "받아들일 인사이더 비율, 다시 볼 지갑 목록, 전부 팔려도 견디는 크기를 미리 정합니다." }
      ]
    },
    toolsHead: "런치 슬롯을 무료로 읽기",
    toolsIntro: "지갑도 가입도 없이 번들 질문에 답하는 네 가지 화면입니다.",
    tools: [
      ["번들 X-ray", "첫 매수자를 공통 슬롯과 자금원으로 묶고 그룹의 남은 보유량을 보여줍니다.", "/#bubblePanel"],
      ["자금 추적", "각 지갑의 첫 수수료 납부자를 만든 주소까지 거슬러 올라갑니다.", "/#scanPanel"],
      ["클러스터 맵", "상위 지갑 사이의 관계를 그림으로 그려 링을 한눈에 보게 합니다.", "/#whale-cluster"],
      ["매도 임팩트 시뮬레이터", "인사이더 물량을 하나의 매도로 넣었을 때의 비용을 계산합니다.", "/#whale-cluster"]
    ],
    faq: [
      ["솔라나 번들 지갑은 어떻게 찾나요?", "세 가지를 같이 봅니다. 풀의 첫 거래와 같은 슬롯에 산 지갑, 첫 수수료를 낸 주소가 같은 지갑, 매수 수량이 비슷하게 맞춰진 지갑입니다. 셋 중 둘이 겹치면 사실상 확실하고, 하나만으로는 단서입니다. AutoCat의 번들 X-ray가 이 셋을 한 번에 묶어 보여줍니다."],
      ["번들은 불법인가요?", "아닙니다. 유동성이 생기자마자 사는 것은 평범한 거래이고, 대부분의 런치패드가 허용합니다. 문제가 되는 것은 런치패드의 비공개 API를 이용해 민트 주소를 먼저 얻는 행위이고, 그건 운영자와 플랫폼 사이의 문제입니다. 투자자 입장에서는 합법성보다 노출도가 중요합니다."],
      ["번들 물량이 남아 있으면 사면 안 되나요?", "정답은 없고 숫자가 답입니다. 남은 물량이 공급의 5%이고 풀이 그걸 흡수할 수 있으면 감수할 만하고, 20%이고 풀이 얇으면 그 매도는 차트를 무너뜨립니다. 매도 임팩트 시뮬레이터에 그 물량을 넣어 비용을 먼저 확인하는 것이 순서입니다."],
      ["클러스터 맵에 선이 많으면 위험한 토큰인가요?", "아닙니다. 거래소 지갑, 브리지, 인기 런치 도구는 수천 개의 무관한 지갑을 연결하므로 선이 많아집니다. 위험한 것은 직접 송금으로 이어진 지갑들, 같은 분에 같은 금액을 받은 지갑들, 같은 슬롯에 함께 산 지갑들입니다. 선의 종류를 봐야 합니다."]
    ]
  },

  /* ======================= JA — rug pull ======================= */
  {
    lang: "ja",
    slug: "solana-rugpull-check",
    title: "ソラナのラグプル確認法：買う前の7つのチェック",
    desc: "ソラナのミームコインを買う前に、ミント権限・フリーズ権限、LPの焼却とロック、保有者の集中度、売却できるかを無料の公開データで確認する手順と限界。",
    keywords: "ソラナ ラグプル 確認, ソラナ ラグプル 見分け方, ミームコイン 詐欺, ソラナ ミント権限, LP 焼却 確認, ソラナ 売れない トークン",
    eyebrow: "ガイド01 · 買う前の点検",
    h1: "ソラナのミームコインがラグプルかどうか、どう確認するか",
    lede: "ラグプルは一つの事件ではなく、いくつもの手口の総称です。流動性を抜く、ミント権限で供給を増やす、アカウントを凍結して売却を止める、インサイダーが静かに売り抜ける——確認する場所はそれぞれ違います。この記事はその順番と、各チェックが何を証明し、何を証明しないのかを整理したものです。",
    badges: ["7つのチェック", "176ツール・無料", "公開データ", "ウォレット不要"],
    quick: {
      head: "一つだけ見るなら、ミント権限とフリーズ権限です",
      lines: [
        "<b>ラグプル</b>は一つの手口ではありません。流動性の引き上げ、無限発行、アカウント凍結、インサイダーの投げ売りは、それぞれ別の仕組みです。",
        "<b>最初に見るのは</b>ミント権限（mint authority）とフリーズ権限（freeze authority）です。どちらかが生きていれば、チームはいつでも供給やアカウントに触れられます。",
        "<b>次はLP</b>です。焼却（burn）とロック（lock）は別の約束で、ロックは解除日がすべてです。",
        "<b>三つ目は売却</b>です。買えるのに売れないトークンが最も危険で、これは売却シミュレーションでしか分かりません。"
      ]
    },
    sections: [
      {
        h2: "ラグプルは一つの事件ではありません",
        blocks: [
          { p: "人はラグプルを一つの光景として覚えています。チャートが垂直に落ち、流動性が消える場面です。実際には手口が五つあり、それぞれがオンチェーンに別の痕跡を残します。" },
          { ul: [
            "<b>流動性の引き上げ</b> — LPを持つウォレットがプールを抜きます。最も古い手口で、LPが焼却されていれば不可能です。",
            "<b>無限発行</b> — ミント権限が生きていて、新しい供給を作ってプールに売ります。LPが焼却されていても実行できます。",
            "<b>アカウント凍結</b> — フリーズ権限で保有者のアカウントを凍結し、売却を止めます。Token-2022では特に注意が必要です。",
            "<b>売却ブロック（ハニーポット）</b> — 転送フックや手数料の設定で、売却だけが失敗するようにします。買った後に気づくケースが多い手口です。",
            "<b>インサイダーの投げ売り</b> — 技術的な細工はありませんが、初期供給が一人の手にあり、その手が売ったときに価格が崩れます。"
          ] },
          { p: "この五つを区別しないと、確認が的外れな場所で終わります。LPが焼却されたトークンを見て安全だと判断したのに、ミント権限が生きていて供給が二倍になっていた、という例は珍しくありません。" },
          { note: "チェックリストは「リスクをゼロにする道具」ではなく、「リスクを数字に変える道具」です。確認するほど残るリスクが消えるのではなく、何を受け入れるのかが分かってきます。" }
        ]
      },
      {
        h2: "チェック1 — ミント権限とフリーズ権限",
        blocks: [
          { p: "ミントアカウントを開くと、二つの権限が表示されます。ミント権限は新しいトークンを発行できる権限、フリーズ権限は特定のアカウントのトークンを凍結できる権限です。両方が「なし（revoked）」であることが、最低限の安全線です。" },
          { p: "確認はエクスプローラーでミントアドレスを開き、authorityの項目を読めば終わります。AutoCatのRugCheckパネルは同じ値をバッジで表示しますが、バッジは要約で、原本はミントアカウントです。" },
          { table: {
            head: ["権限の状態", "チームにできること", "判断"],
            rows: [
              ["両方なし", "供給にもアカウントにも触れられない", "最低線は通過"],
              ["ミント権限のみ", "供給を作ってプールに売れる", "危険 — サイズを大きく下げるか見送る"],
              ["フリーズ権限のみ", "保有者のアカウントを凍結して売却を止められる", "危険 — 特にToken-2022"],
              ["両方あり", "上の両方が可能", "確認せずに入る理由はない"]
            ]
          } },
          { p: "Token-2022のトークンには拡張機能が加わります。転送手数料、永続デリゲート（permanent delegate）、転送フックはミント権限とは別に動くので、個別に確認が必要です。それぞれが何をできるかは<a href=\"/guides/token-2022-freeze-authority-risks.html\">Token-2022権限のガイド</a>で扱っています。" }
        ]
      },
      {
        h2: "チェック2 — 流動性とLP",
        blocks: [
          { p: "まず、実際に取引が成立しているプールを見つけます。トークンページに三つのプールがあれば、出来高が最も大きいプールが基準です。小さなプールのLPだけが焼却されている例はよくあります。" },
          { ul: [
            "<b>焼却（burn）</b> — LPが焼却アドレスに送られ、誰もプールを抜けません。供給量と焼却アドレスの残高を比べれば検証できます。",
            "<b>ロック（lock）</b> — ロックプログラムがLPを保管し、日付で解放します。解除日と、早期解除が可能かを確認する必要があります。",
            "<b>ウォレット保管</b> — 保証は何もありません。そのウォレットがいつでもプールを抜けます。"
          ] },
          { p: "見落としやすいのがLPミントの権限です。焼却で供給がゼロになっていても、ミント権限が生きていれば新しいLPを作れます。焼却済みのLPと生きているミント権限の組み合わせは、「安全に見せるために作られたプール」です。" },
          { p: "詳しい手順は<a href=\"/guides/solana-lp-burn-vs-lock-check.html\">LP焼却とロックの確認ガイド</a>に段階的にまとめてあります。" }
        ]
      },
      {
        h2: "チェック3 — 保有分布とインサイダーの量",
        blocks: [
          { p: "保有者数は安全の指標ではありません。一つのウォレットが供給の30%を持っていても、保有者は数千人になり得ます。見るべきは上位ウォレットの合計と、それらがいつ買ったかです。" },
          { p: "特に、ローンチ最初のスロットで買ったウォレットがまだ持っている量を見ます。その量はあなたよりずっと安い価格で買った人のもので、売られればあなたの売却先を奪います。" },
          { ul: [
            "<b>上位10ウォレットの合計</b>が供給の25%を超えるなら、その中の誰が売却ボタンを押すかが価格を決めます。",
            "<b>同じ資金源から出たウォレット</b>は一つの手として扱うべきです。バンドルウォレットのガイドで詳しく扱っています。",
            "<b>デプロイヤーのウォレット残高</b>が最も正直な指標です。持っていれば、その人はまだ売っていません。"
          ] },
          { p: "AutoCatのバンドルX線とクラスター・マップは、これらのウォレットを資金源とスロットでまとめて表示します。表より図が速いことが多く、図が誇張されることも多いので、両方を見るのが安全です。" }
        ]
      },
      {
        h2: "チェック4 — 何より先に「売れるか」を見ます",
        blocks: [
          { p: "ラグプルで最も残酷なのは価格ではなく出口です。買うときは問題なく成立するのに、売ろうとするとトランザクションが失敗するトークンがあります。その場合、価格表に意味はありません。" },
          { p: "原因はほとんど三つです。転送フックが特定のアドレスへの転送だけを許可している、転送手数料が異常に高く設定されている、フリーズ権限が売却直前にアカウントを凍結する。" },
          { ol: [
            "売却シミュレーションを実行し、実際に成立するか確認します。",
            "Token-2022の拡張一覧で転送フックと手数料を読みます。",
            "フリーズ権限が生きていれば、いつでも売れなくなる可能性があると前提します。",
            "少額で一度往復し、手数料とスリッページを記録します。"
          ] },
          { warn: "買う前に売却シミュレーションが失敗するトークンは、価格がどれだけ良く見えても買わないのが正解です。その失敗はすでに答えです。" }
        ]
      },
      {
        h2: "チェックリストが証明しないこと",
        blocks: [
          { p: "権限がなく、LPが焼却され、保有者が分散していても、価格が上がる保証はありません。これらのチェックは「チームがあなたの資金を直接取れる経路」を減らすだけです。" },
          { p: "オフチェーンの約束も見えません。Telegramでした約束、今後の上場計画、財団のウォレット——どれもオンチェーンになく、確認する方法もありません。" },
          { p: "そして確認は常に遅れます。デプロイヤーが今夜権限を放棄するかもしれませんし、明朝に供給を投げるかもしれません。確認はその時点の状態であり、状態は変わります。" },
          { warn: "この記事は売買の判断を代わりにしません。確認の結果は「何をどれだけ受け入れるか」を教えるだけで、その決定は投資家自身のものです。" }
        ]
      }
    ],
    howto: {
      name: "ソラナのトークンを5分でラグプル・チェックする手順",
      description: "ミント権限から始めてLP、保有者、売却可否の順に確認し、残るリスクを数字で書き留めます。",
      totalTime: "PT5M",
      steps: [
        { name: "ミントアカウントの二つの権限を読みます", text: "エクスプローラーでミントアドレスを開き、ミント権限とフリーズ権限が両方とも解除されているか確認します。どちらかが生きていればリスクは大きく残ります。" },
        { name: "取引されているプールを探します", text: "プールが複数ある場合は出来高が最大のものを基準にします。小さなプールのLPだけが焼却されていることがよくあります。" },
        { name: "LPの焼却とロックを確認します", text: "LPミントの総供給と焼却アドレスの残高を比べ、ロックなら解除日と早期解除の可否を読みます。" },
        { name: "上位ウォレットと初期の量を見ます", text: "上位ウォレットの合計と、ローンチ初期に買ったウォレットの残量を確認します。その量が上にある売り壁です。" },
        { name: "売却シミュレーションで出口を確認します", text: "売れるかを先に確認します。転送フック、手数料、フリーズ権限が売却を妨げるトークンは、価格に関係なく除外します。" },
        { name: "残るリスクを書いてサイズを決めます", text: "確認後も残るリスク（インサイダーの量、薄いプール、デプロイヤーの残高）を書き、全部売られても耐えられるサイズでだけ入ります。" }
      ]
    },
    toolsHead: "無料で確認できる4つの画面",
    toolsIntro: "ウォレットも登録もなしで、公開データから同じ確認ができるAutoCatの画面です。",
    tools: [
      ["RugCheckパネル", "ミント・フリーズ権限、LPの状態、保有集中度を一画面に表示します。", "/#scanPanel"],
      ["バンドルX線", "初期の買い手を資金源とスロットでまとめ、残っている量を計算します。", "/#bubblePanel"],
      ["売却インパクト・シミュレーター", "自分の売却量がプールで得られる平均価格とコストを示します。", "/#whale-cluster"],
      ["取引前8項目ゲート", "権限、LP、供給量、出口を順に確認するチェックリストです。", "/#scanPanel"]
    ],
    faq: [
      ["ソラナのラグプルはどう確認すればいいですか？", "順番があります。ミント権限とフリーズ権限が解除されているか、取引されているプールのLPが焼却またはロックされているか、上位ウォレットと初期の買い手がどれだけ持っているか、最後に実際に売却できるか。四つとも無料の公開データで確認でき、AutoCatは同じ値を一画面にまとめて表示します。"],
      ["LPが焼却されていれば安全なトークンですか？", "いいえ。LPの焼却は流動性の引き上げという一つの手口だけを防ぎます。ミント権限が生きていれば新しい供給を作ってプールに売れますし、フリーズ権限が生きていれば保有者のアカウントを凍結できます。インサイダーが量を持っていれば、いつでも投げられます。LPは複数ある確認項目の一つで、最も安く確認できる項目です。"],
      ["保有者数が多ければ安全ですか？", "いいえ。ウォレットは無料で作れるため、保有者数は最も偽装しやすい指標です。見るべきは上位ウォレットの合計と、それらがいつ買ったかです。同じ資金源から出た複数のウォレットは保有者数を増やしますが、実際には一人分の量です。"],
      ["買えるのに売れないトークンはなぜ生まれるのですか？", "Token-2022の転送フックや転送手数料、あるいはフリーズ権限が原因のことがほとんどです。転送フックは特定アドレスへの転送だけを許可するようにプログラムでき、フリーズ権限は売却直前にアカウントを凍結できます。買う前に売却シミュレーションを実行すれば、ほとんどは事前に分かります。"]
    ]
  },

  /* ======================= JA — bundle wallets ======================= */
  {
    lang: "ja",
    slug: "solana-bundle-wallet-check",
    title: "ソラナのバンドルウォレット確認法：同一スロットと共通資金源",
    desc: "ローンチ最初のスロットの買い、共通の資金源、揃った数量、残っている量——バンドルウォレットを無料の公開データで見つける4つのシグナルと、それぞれが証明すること。",
    keywords: "ソラナ バンドルウォレット, バンドル 確認, ソラナ スナイパー ウォレット, ローンチ 最初のスロット, ソラナ 資金追跡, ミームコイン バンドル",
    eyebrow: "ガイド02 · ローンチ分析",
    h1: "ソラナのバンドルウォレットは、こう確認します",
    lede: "バンドルとは、ローンチチームが大きな供給を複数のウォレットに分けて持つ方法です。違法でも、必ず詐欺でもなく、価格チャートにはほとんど現れません。この記事はバンドルを浮かび上がらせる四つのシグナルを、見える順に整理し、それぞれが何を証明し、何を証明しないのかを書いたものです。",
    badges: ["4つのシグナル", "176ツール・無料", "公開データ", "ウォレット不要"],
    quick: {
      head: "一つだけ見るなら、手数料を誰が払ったかを見てください",
      lines: [
        "<b>バンドル</b>は一つの買いを多数のウォレットに分けた状態で、保有者リストは健全に見えるのに、一つの手が供給を握っています。",
        "<b>スナイパー</b>は単一のボットによる初期の買いです。よくあることで、バンドルは同じ発想を規模でやったものです。",
        "<b>最も安い手がかり</b>は、初期ウォレットの最初の手数料の支払い元です。一つのアドレスからまとめて資金を受けたウォレットは、一人が作ったものです。",
        "<b>大事な数字</b>はいくつのウォレットが束ねられたかではなく、その供給が今どれだけ残っているかです。"
      ]
    },
    sections: [
      {
        h2: "バンドルとは何か",
        blocks: [
          { p: "ソラナでは新しいプールができ、同じ約400msのスロットの中で誰でも取引できます。ローンチチームは事前に署名した買い注文を二十件用意し、まとめて送ることができ、その二十件が最初のスロットに入ります。オンチェーンでは、二十人が偶然早く買ったように見えます。" },
          { p: "「バンドル」と呼ばれるものには三種類あり、危険度は同じではありません。" },
          { ul: [
            "<b>スナイパー</b> — 通常はボットである一つのウォレットが最初のスロットで買い、最初の上昇で売ります。すべての許可制でないローンチパッドに存在します。一つ程度は許容コストです。",
            "<b>バンドル</b> — 複数のウォレットが一つのトランザクションまたは一つのスロットで組織的に買い、資金源が共通です。チームが大きな供給を持ちながら、保有者リストでは小さく見せる方法です。",
            "<b>クラスター</b> — 同じトランザクションではないものの、数時間かけて一緒に資金を受け取り取引するウォレット群です。証明が最も難しく、ラグ報告が実際に指しているのもたいていこれです。"
          ] },
          { p: "どれも意図を証明しません。チームがスナイパーを防ぐためにバンドルを使うのは正当な理由です。ただしバンドルが保証するのは、その供給があなたよりずっと安く買った人の手にあり、その人が先に出られるという事実です。" },
          { note: "役に立つ問いは「バンドルか？」ではありません。多少はバンドルされていると仮定するのが正しい。問いは「そのバンドルがまだどれだけ持っているか」です。すでに売られたバンドルは消えた負担で、供給の8%を持つバンドルはあなたの上にある壁です。" }
        ]
      },
      {
        h2: "シグナル1 — 一つのスロットに集まった買い",
        blocks: [
          { p: "トークンのトランザクション一覧を時間順に開き、スロット番号を見ます。ソラナは約400msごとにスロットが生まれるので、スロット番号が事実上の順序です。プールの最初の取引と同じスロットに十以上のウォレットが買っていれば、それらは事前に署名されて一緒に発射されたものです。" },
          { p: "記録すること：最初のスロットにいたウォレット数、各ウォレットの買い規模、合計が占める供給比。証明すること：組織的な同時買い。証明しないこと：それらが今も持っているか、ローンチチームと関係があるか。" },
          { table: {
            head: ["パターン", "通常の意味", "信頼度"],
            rows: [
              ["最初のスロットに3〜10ウォレット、小さめ、5分以内に売却", "商用スナイパーボット", "高 — リスクはすでに支払われている"],
              ["最初の2スロットに10以上、似た規模、売却なし", "供給を持つ組織的なバンドル", "高 — インサイダー供給として扱う"],
              ["最初のスロットに大きな買い一つ、数分前に資金受領", "プロジェクト関係者による自分のカーブへの買い", "高 — 資金源の履歴を確認"],
              ["プール開始から30〜90秒後の最初の買い", "人間と遅いボット", "通常のローンチのノイズ"]
            ]
          } },
          { fine: "エクスプローラーのヒント：時間ではなくスロットで並べ替えてください。タイムスタンプは丸められており、混雑したスロットには数十件のトランザクションが入ります。ソラナが保証する順序はスロット番号です。" }
        ]
      },
      {
        h2: "シグナル2 — 最初の手数料を払ったウォレット",
        blocks: [
          { p: "すべてのウォレットは、手数料とアカウントの賃料を払うSOLが必要です。バンドル用のウォレットは通常、ローンチの数分前に一つの出所からまとめて作られます。初期保有者それぞれの最初のトランザクションで手数料を払ったアドレスをたどると、幹が現れます。" },
          { p: "これが最も強い単一のシグナルです。資金を隠す作業は、規模が大きくなると高くつくからです。ウォレットごとに別の出所、別の時刻、別の金額で資金を入れる必要がありますが、ほとんどの運用者はそこまでしません。" },
          { p: "共通の資金源が取引所のホットウォレットであることもあります。その場合は何も証明しません。見るべきは形です。同じ分に同じ金額を数十のウォレットへ送っていれば、それは群衆ではなくバッチです。" },
          { p: "AutoCatのバンドルX線は、最初の買い手を共通の資金源とスロットでまとめ、そのグループの残存保有量を供給比で出力します。ウォレットが三十個あると、表より<a href=\"/#bubblePanel\">バブルマップ</a>のほうが読みやすいです。" }
        ]
      },
      {
        h2: "シグナル3 — 揃った数量と、残っている量",
        blocks: [
          { p: "自然な保有者は予算もタイミングも違うので、買いの規模はばらばらです。バンドルのウォレットは同じ金額を受け取り、同じ大きさで買います。供給の1.86%、1.87%、1.88%を持つウォレットが続いていれば、それは偶然ではなく署名です。" },
          { p: "ただし揃った数量だけでは証拠として弱い。共通の資金源と組み合わさって初めて結論になります。そして本当に大事な数字は保有量そのものではなく、残っている割合です。" },
          { ul: [
            "<b>すでに全部売ったバンドル</b> — 上にある売り壁は消えました。チャートは見た目よりきれいです。",
            "<b>一部だけ売ったバンドル</b> — 残りが上の供給です。この場合は入る規模を下げるのが正解です。",
            "<b>一つも売っていないバンドル</b> — チームが自分の供給を持っているという意味で、最も危険な状態です。"
          ] },
          { note: "バンドルのウォレットの現在の残高を写真に残す習慣が役に立ちます。あなたが利確するときにそのウォレットがまだいれば、あなたが出口の流動性です。" }
        ]
      },
      {
        h2: "シグナル4 — クラスターとバンドルは違います",
        blocks: [
          { p: "バンドルには、同じスロット、同じトランザクション、同じ資金源という強い証拠があります。クラスターはより緩く、だからより多く、そしてより誤解されます。" },
          { p: "クラスター・マップは、ウォレット間の送金、共通の資金源、同じスロットの取引を線で結びます。輪を見る最短の方法であり、存在しない輪を見る最も簡単な方法でもあります。" },
          { p: "クラスター・マップを膨らませるものが三つあります。取引所やブリッジのウォレット（数千の他人をつなぎます）、デプロイヤーが多くの利用者のアカウント賃料を払っている場合、人気のローンチツールがすべての買い手の最初のトランザクションに資金を出している場合です。どれも「共有されたインフラ」で、「共有された持ち主」ではありません。" },
          { p: "だから線が何を証明するかを問う必要があります。AからBへの直接送金は、AがBに届いた資金を管理していた証拠です。取引所という共通の資金源は何も証明しません。同じスロットの取引はその瞬間の調整を証明し、所有権は証明しません。" }
        ]
      },
      {
        h2: "この確認が教えてくれないこと",
        blocks: [
          { p: "バンドルの有無は意図を語りません。チームがスナイパーを防ぐためにバンドルを使うことは多く、それは正当な防御です。確認が教えるのは、誰が初期にいて、まだ残っているかです。" },
          { p: "失敗したトランザクションも見えません。失敗したバンドル、競争に負けたスナイパー、取り消された注文はオンチェーンにありません。取引ごとに新しい中間ウォレットを使う運用者は、ほぼ追跡できません。" },
          { p: "何より、この確認はあなたのポジションサイズを決めません。ウォレットのリストと残量、取得価格が出力で、その数字をいくらに移すかは別の決定です。無料のツールはその決定を助けますが、代わりはしません。" },
          { warn: "すべての初期の買いがボットではなく、すべてのボットが脅威でもありません。両方向に損をする誤りは、最初のスロットの買いをラグの証拠と見ること、静かな最初の1分をきれいなローンチの証拠と見ることです。" }
        ]
      }
    ],
    howto: {
      name: "ソラナのローンチでバンドルを5分で確認する手順",
      description: "最初のスロット、手数料、資金源、売却パターンの順に読み、その供給が出ていくのか残るのかを判断します。",
      totalTime: "PT5M",
      steps: [
        { name: "最も早いトランザクションをスロットで並べます", text: "時間ではなくスロットで並べ、プールの最初の取引が入ったスロットを見つけます。そのスロットの買いをすべて書き出します。" },
        { name: "最初のスロットのウォレット数と合計を数えます", text: "何個のウォレットが、いくら買い、合計で供給の何%になったかを記録します。十個で6%と40%は別の事実です。" },
        { name: "その取引の手数料を読みます", text: "優先手数料とJitoチップを、同じ日の通常の取引と比べます。中央値の十倍を払った取引は、競争に勝つためにお金を使ったソフトウェアです。" },
        { name: "各ウォレットの最初の資金をたどります", text: "資金追跡やエクスプローラーで最初の手数料を払ったアドレスを確認します。共通の資金源は、複数の人を一人の運用者に変えます。" },
        { name: "今どれだけ持っているかを確認します", text: "買った量と現在の残高を比べます。すでに売った量は支払われたコストで、残っている量は待っている売り手です。" },
        { name: "買う前にルールを書きます", text: "受け入れるインサイダー比率、再度見るウォレットのリスト、全部売られても耐えられるサイズを先に決めます。" }
      ]
    },
    toolsHead: "ローンチのスロットを無料で読む",
    toolsIntro: "ウォレットも登録もなしで、バンドルの問いに答える4つの画面です。",
    tools: [
      ["バンドルX線", "最初の買い手を共通スロットと資金源でまとめ、グループの残存保有量を示します。", "/#bubblePanel"],
      ["資金追跡", "各ウォレットの最初の手数料の支払い元を、作成したアドレスまで遡ります。", "/#scanPanel"],
      ["クラスター・マップ", "上位ウォレットの関係を図にして、輪を一目で見せます。", "/#whale-cluster"],
      ["売却インパクト・シミュレーター", "インサイダーの量を一つの売却として入れたときのコストを計算します。", "/#whale-cluster"]
    ],
    faq: [
      ["ソラナのバンドルウォレットはどう探しますか？", "三つを一緒に見ます。プールの最初の取引と同じスロットで買ったウォレット、最初の手数料を払ったアドレスが同じウォレット、買った数量が揃っているウォレット。三つのうち二つが重なればほぼ確実で、一つだけでは手がかりです。AutoCatのバンドルX線はこの三つをまとめて表示します。"],
      ["バンドルは違法ですか？", "いいえ。流動性ができた直後に買うのは普通の取引で、ほとんどのローンチパッドが認めています。問題になるのは、ローンチパッドの非公開APIを使ってミントアドレスを先に得る行為で、それは運用者とプラットフォームの間の問題です。投資家にとっては合法性より露出度が重要です。"],
      ["バンドルの量が残っていたら買ってはいけませんか？", "正解はなく、数字が答えです。残りが供給の5%でプールが吸収できるなら許容範囲、20%でプールが薄ければその売却はチャートを壊します。売却インパクト・シミュレーターにその量を入れてコストを先に確認するのが順序です。"],
      ["クラスター・マップに線が多いと危険なトークンですか？", "いいえ。取引所のウォレット、ブリッジ、人気のローンチツールは数千の無関係なウォレットをつなぐので線が増えます。危険なのは、直接送金でつながったウォレット、同じ分に同じ金額を受け取ったウォレット、同じスロットで一緒に買ったウォレットです。線の種類を見る必要があります。"]
    ]
  }
,

  /* ======================= ZH — rug pull ======================= */
  {
    lang: "zh",
    slug: "solana-rugpull-check",
    title: "Solana 迷因币跑路盘自查：买入前的 7 项检查",
    desc: "买入 Solana 迷因币之前，用免费公开数据检查铸造权限与冻结权限、LP 销毁还是锁定、持币集中度，以及这个币到底能不能卖出去。",
    keywords: "solana 跑路盘 检查, solana 貔貅盘, 迷因币 跑路, solana 铸造权限, LP 销毁 检查, solana 卖不出去",
    eyebrow: "指南 01 · 买入前检查",
    h1: "索拉纳迷因币是不是跑路盘，怎么查",
    lede: "跑路不是一件事，而是一类手法：撤走流动性、用铸造权限增发、冻结账户让你卖不掉、内部人悄悄砸盘。每一种在链上留下的痕迹都不同，要查的地方也不同。这篇按顺序讲清楚，以及每一项检查能证明什么、不能证明什么。",
    badges: ["7 项检查", "176 个工具 · 免费", "公开数据", "不连钱包"],
    quick: {
      head: "只看一项的话，看铸造权限和冻结权限",
      lines: [
        "<b>跑路</b>不止一种。撤流动性、无限增发、冻结账户、内部人砸盘，是四套不同的机制。",
        "<b>最先看</b>铸造权限（mint authority）和冻结权限（freeze authority）。只要有一个还在，团队随时能碰供应量或你的账户。",
        "<b>第二个是 LP</b>。销毁（burn）和锁定（lock）是两种不同的承诺，锁定的话，解锁日期就是全部。",
        "<b>第三个是能不能卖</b>。买得进、卖不出的币最危险，而这只能用卖出模拟来验证。"
      ]
    },
    sections: [
      {
        h2: "跑路不是一件事",
        blocks: [
          { p: "大家记住的跑路是一个画面：K 线垂直砸下去，流动性消失。实际上至少有五种做法，每种在链上留下的痕迹都不一样。" },
          { ul: [
            "<b>撤走流动性</b> —— 持有 LP 的钱包把池子抽走。最老的手法，LP 销毁过就做不到了。",
            "<b>无限增发</b> —— 铸造权限还在，凭空造出新供应卖进池子。LP 销毁了也照样能做。",
            "<b>冻结账户</b> —— 用冻结权限锁住持币账户，让你卖不掉。Token-2022 代币尤其要小心。",
            "<b>貔貅盘</b> —— 通过转账钩子或手续费设置，让只有卖出会失败。往往是买了之后才发现。",
            "<b>内部人砸盘</b> —— 没有技术手法，但早期筹码在一只手里，那只手出货时价格就塌了。"
          ] },
          { p: "不区分这五种，检查就会停在错误的地方。看到 LP 已销毁就判断安全，可铸造权限还活着、供应量后来翻倍的例子并不少见。" },
          { note: "清单不是把风险变成零的工具，而是把风险变成数字的工具。查得越多，不是剩下的风险越少，而是你越清楚自己在承担什么。" }
        ]
      },
      {
        h2: "检查 1 — 铸造权限与冻结权限",
        blocks: [
          { p: "打开 mint 账户会看到两项权限。铸造权限可以新发代币，冻结权限可以锁住某个账户里的代币。两项都显示为已放弃（revoked），才算过了最基本的线。" },
          { p: "在区块浏览器里打开 mint 地址、读 authority 字段就完成了。AutoCat 的 RugCheck 面板会把同样的值做成标记，但标记只是摘要，原始数据在 mint 账户里。" },
          { table: {
            head: ["权限状态", "团队能做什么", "判断"],
            rows: [
              ["两项都已放弃", "碰不到供应和账户", "过了基本线"],
              ["只剩铸造权限", "可以造币卖进池子", "高风险 —— 大幅减仓或直接跳过"],
              ["只剩冻结权限", "可以冻结持币账户让你卖不掉", "高风险 —— Token-2022 尤其如此"],
              ["两项都在", "上面两种都能做", "没有理由在没查清前进场"]
            ]
          } },
          { p: "Token-2022 代币还会多出扩展功能：转账手续费、永久代理（permanent delegate）、转账钩子，这些和铸造权限是分开的，要单独看。<a href=\"/guides/token-2022-freeze-authority-risks.html\">Token-2022 权限指南</a>里逐项讲了它们能做什么。" }
        ]
      },
      {
        h2: "检查 2 — 流动性与 LP",
        blocks: [
          { p: "先找到真正在成交的池子。一个币有三个池时，以成交量最大的那个为准。只把小池子的 LP 销毁掉，是很常见的障眼法。" },
          { ul: [
            "<b>销毁（burn）</b> —— LP 被转到销毁地址，谁都不能撤池。比对总供应量和销毁地址余额就能验证。",
            "<b>锁定（lock）</b> —— 由锁定程序保管，到期释放。要看解锁时间和能不能提前解锁。",
            "<b>放在钱包里</b> —— 没有任何保证，那个钱包随时能撤池。"
          ] },
          { p: "最容易漏掉的是 LP 代币的权限。就算销毁后供应量为零，只要 LP 的铸造权限还在，就能再造出 LP。销毁的 LP 加活着的铸造权限，等于一个被做成看起来很安全的池子。" },
          { p: "具体步骤写在<a href=\"/guides/solana-lp-burn-vs-lock-check.html\">LP 销毁与锁定检查指南</a>里。" }
        ]
      },
      {
        h2: "检查 3 — 持币分布与内部人筹码",
        blocks: [
          { p: "持币人数不是安全指标。一个钱包拿着 30% 的供应，持币人数照样可以有几千。要看的是前几大钱包的合计，以及它们是什么时候买的。" },
          { p: "重点是开盘第一个区块买入的钱包现在还剩多少。那部分是比你便宜得多的人持有的筹码，卖掉时就是你的买盘。" },
          { ul: [
            "<b>前 10 个钱包合计</b>超过供应的 25%，价格就取决于其中谁先按卖出键。",
            "<b>来自同一资金来源的钱包</b>要当成一只手来看，捆绑钱包指南里有详细方法。",
            "<b>部署者钱包的余额</b>是最诚实的指标。还拿着，就说明他自己还没卖。"
          ] },
          { p: "AutoCat 的捆绑透视和集群图会按资金来源和区块把这些钱包归组显示。图比表格快，但图也容易夸张，两个一起看比较稳。" }
        ]
      },
      {
        h2: "检查 4 — 先确认「能不能卖」",
        blocks: [
          { p: "跑路里最残酷的不是价格，是出口。有些币买入毫无问题，一卖交易就失败。这种情况下，报价没有任何意义。" },
          { p: "原因大多是三种：转账钩子只允许转到特定地址；转账手续费被设得异常高；冻结权限在你要卖的前一刻锁住账户。" },
          { ol: [
            "先跑一次卖出模拟，确认真的能成交。",
            "在 Token-2022 扩展里读转账钩子和手续费。",
            "只要冻结权限还在，就假设这个币随时可能卖不出去。",
            "用小额走一遍来回，记下手续费和滑点。"
          ] },
          { warn: "买入前卖出模拟就失败的币，价格再好看也不该买。那次失败本身就是答案。" }
        ]
      },
      {
        h2: "清单证明不了的事",
        blocks: [
          { p: "权限都放弃了、LP 销毁了、持币也分散了，也不保证价格会涨。这些检查只是减少「团队能直接拿走你钱」的路径。" },
          { p: "链下的承诺也看不到。Telegram 里说过的话、以后上大所的计划、基金会的钱包，都不在链上，也没有办法验证。" },
          { p: "而且检查永远是滞后的。部署者可能今晚放弃权限，也可能明早开始砸盘。检查只是那一刻的状态，状态会变。" },
          { warn: "这篇文章不代替买卖判断。检查结果只告诉你「你在承担什么、承担多少」，决定要由投资者自己做。" }
        ]
      }
    ],
    howto: {
      name: "Solana 代币 5 分钟跑路自查流程",
      description: "从铸造权限开始，依次看 LP、持币集中度、能不能卖，最后把剩下的风险写成数字。",
      totalTime: "PT5M",
      steps: [
        { name: "读 mint 账户的两项权限", text: "在浏览器里打开 mint 地址，确认铸造权限和冻结权限都已放弃。只要有一个还在，风险就仍然很大。" },
        { name: "找到真正在成交的池子", text: "一个币有多个池时，以成交量最大的池为准。只销毁小池子 LP 的情况很常见。" },
        { name: "确认 LP 是销毁还是锁定", text: "比对 LP 代币总供应量和销毁地址余额；如果是锁定，读解锁时间和能否提前解锁。" },
        { name: "看前排钱包和早期筹码", text: "看前几大钱包合计占比，以及开盘时买入的钱包还剩多少。那部分是压在你上方的卖墙。" },
        { name: "用卖出模拟确认出口", text: "先确认卖得掉。转账钩子、手续费或冻结权限让卖出失败的币，不管价格如何都先排除。" },
        { name: "写下剩余风险再决定仓位", text: "把剩余风险（内部筹码、池子太薄、部署者余额）写下来，只用以「全部砸下来也能扛住」的仓位进场。" }
      ]
    },
    toolsHead: "四个免费检查画面",
    toolsIntro: "不连钱包、不用注册，用公开数据完成同样的检查。",
    tools: [
      ["RugCheck 面板", "铸造与冻结权限、LP 状态、持币集中度放在同一屏。", "/#scanPanel"],
      ["捆绑透视", "按共同资金来源和区块把早期买家归组，并算出剩余筹码。", "/#bubblePanel"],
      ["卖出冲击模拟器", "看你的卖单会拿到什么平均价格、付出多少成本。", "/#whale-cluster"],
      ["交易前 8 项闸门", "权限、LP、筹码、出口按顺序过一遍的清单。", "/#scanPanel"]
    ],
    faq: [
      ["Solana 上的跑路盘怎么查？", "有固定顺序：铸造权限和冻结权限是否已放弃；交易所在池子的 LP 是销毁还是锁定；前排钱包和开盘买入的钱包持有多少；最后这个币到底卖不卖得掉。四项都能用免费公开数据完成，AutoCat 会把同样的值集中在一屏显示。"],
      ["LP 销毁了就是安全的币吗？", "不是。销毁 LP 只堵住了撤流动性这一种手法。铸造权限还在，就能造币卖进池子；冻结权限还在，就能冻结持币账户；内部人拿着筹码，随时可以砸。LP 只是检查项之一，也是成本最低的一项。"],
      ["持币人数多就安全吗？", "不是。钱包是免费创建的，持币人数是最容易作假的指标。要看前排钱包的合计，以及它们是什么时候买的。同一个资金来源下的一堆钱包，会让持币人数变多，但实际只是一只手。"],
      ["为什么有的币买得进却卖不出？", "多数是 Token-2022 的转账钩子、转账手续费，或者冻结权限。转账钩子可以被写成只允许转到特定地址；冻结权限可以在你卖出前锁住账户。买入前跑一次卖出模拟，通常就能提前发现。"]
    ]
  },

  /* ======================= ZH — bundle wallets ======================= */
  {
    lang: "zh",
    slug: "solana-bundle-wallet-check",
    title: "Solana 捆绑钱包怎么看：同一区块与共同资金来源",
    desc: "开盘第一个区块的买单、共同资金来源、一模一样的数量、还剩多少筹码——用免费公开数据识别捆绑钱包的四个信号，以及每个信号能证明什么。",
    keywords: "solana 捆绑钱包, 捆绑 检查, solana 狙击钱包, 开盘 第一个区块, solana 资金追踪, 迷因币 捆绑",
    eyebrow: "指南 02 · 开盘分析",
    h1: "索拉纳的捆绑钱包，这样查",
    lede: "捆绑是项目方把大量筹码分散到多个钱包里持有。它不违法，也不一定是骗局，而且几乎不会出现在价格图上。这篇按出现的顺序讲四个能暴露捆绑的信号，并说明每个信号证明什么、不证明什么。",
    badges: ["4 个信号", "176 个工具 · 免费", "公开数据", "不连钱包"],
    quick: {
      head: "只看一项的话，看谁付了手续费",
      lines: [
        "<b>捆绑</b>是把一笔买入拆成很多钱包，持币名单看起来很健康，实际上一只手握着供应。",
        "<b>狙击</b>是一个机器人早期买入，很常见；捆绑是把同一件事放大到规模。",
        "<b>最便宜的线索</b>是早期钱包的第一笔手续费由谁支付。同一地址在同一批里打款的钱包，是同一个人造的。",
        "<b>真正重要的数字</b>不是捆了多少个钱包，而是那部分筹码现在还剩多少。"
      ]
    },
    sections: [
      {
        h2: "什么是捆绑",
        blocks: [
          { p: "Solana 上一个新池子出现后，在同一个约 400 毫秒的区块里谁都能交易。项目方可以提前签好二十笔买单一起发出去，二十笔就都落在第一个区块。链上看起来像二十个人碰巧都很早，实际是一个仓位被切成二十份。" },
          { p: "被叫作「捆绑」的有三种，危险程度并不相同。" },
          { ul: [
            "<b>狙击</b> —— 通常是一个机器人钱包在前几个区块买入，在第一波上涨中卖出。所有无需许可的发射台上都有。一两个是必须接受的成本。",
            "<b>捆绑</b> —— 多个钱包在同一笔交易或同一个区块里协同买入，资金来源相同。团队借此持有大量筹码，而持币名单上只显示小额。",
            "<b>集群</b> —— 不是同一笔交易，但在几小时内一起收钱、一起交易的钱包群。最难证明，而大多数「跑路报告」实际说的是这个。"
          ] },
          { p: "三种都不能证明意图。团队为了挡住狙击而做捆绑，是完全正当的理由。但捆绑保证的是一件事实：那部分筹码在你便宜得多的人手里，而他们能比你先走。" },
          { note: "有用的问题不是「有没有捆绑」，默认多少有一点。问题是「这个捆绑现在还拿着多少」。已经卖掉的捆绑是消失的压力，还拿着 8% 供应的捆绑是你头顶的墙。" }
        ]
      },
      {
        h2: "信号 1 — 挤在同一个区块的买单",
        blocks: [
          { p: "打开代币的交易列表，按区块号看最早的几笔。Solana 大约每 400 毫秒出一个区块，所以区块号就是顺序。如果十几个钱包和池子的第一笔交易在同一个区块买入，它们是被提前签好、一起发出的。" },
          { p: "要记下来的是：第一个区块里有多少钱包、各自买了多少、合计占供应多少。它证明的是组织化的同时买入；它不能证明这些钱包现在还在持有，也不能证明它们和项目方有关。" },
          { table: {
            head: ["模式", "通常意味着", "可信度"],
            rows: [
              ["第一个区块 3 到 10 个钱包，金额不大，5 分钟内卖完", "商用狙击机器人", "高 —— 风险已经付过"],
              ["前两个区块 10 个以上，金额相近，一个都没卖", "有组织的捆绑，筹码还在手上", "高 —— 按内部筹码对待"],
              ["第一个区块一笔大买单，几分钟前才收到资金", "项目内部人买自己的曲线", "高 —— 查明资金来源"],
              ["池子开盘后 30 到 90 秒才有第一笔买入", "真人和慢速机器人", "正常的开盘噪音"]
            ]
          } },
          { fine: "浏览器小技巧：按区块排序，不要按时间。时间戳是取整的，繁忙区块里有几十笔交易；Solana 保证的顺序是区块号。" }
        ]
      },
      {
        h2: "信号 2 — 谁付了第一笔手续费",
        blocks: [
          { p: "每个钱包都需要 SOL 来付手续费和账户租金。捆绑钱包通常在开盘前几分钟由同一个来源批量创建。沿着每个早期钱包最早那笔交易的手续费付款方往上找，树干就露出来了。" },
          { p: "这是最强的单一信号，因为在大规模上隐藏资金来源很贵。要让每个钱包看起来独立，就得用不同来源、不同时间、不同金额分别打款，而大多数运营者不会费这个劲。" },
          { p: "共同来源也可能是交易所热钱包，那就什么也证明不了。要看的是形状：同一分钟给几十个钱包打了同样金额，那是批次，不是人群。" },
          { p: "AutoCat 的捆绑透视会把第一批买家按资金来源和区块归组，并输出这一组的剩余持仓占比。钱包有三十个时，<a href=\"/#bubblePanel\">气泡图</a>比表格更容易读。" }
        ]
      },
      {
        h2: "信号 3 — 一模一样的数量，和剩下的筹码",
        blocks: [
          { p: "自然的持币者预算不同、时机不同，买入金额也就参差。捆绑钱包拿到同样的资金，买入同样的数量。连续出现持有 1.86%、1.87%、1.88% 供应的钱包，那不是巧合，是签名。" },
          { p: "但只有数量相同，证据还很弱。和共同资金来源一起出现时才是结论。而真正的关键数字不是持仓本身，而是剩下的比例。" },
          { ul: [
            "<b>已经卖光的捆绑</b> —— 上方的卖墙消失了，图比看上去干净。",
            "<b>只卖了一部分的捆绑</b> —— 剩下的就是上方供应，这种时候应该缩小仓位。",
            "<b>一个都没卖的捆绑</b> —— 团队自己拿着筹码，这是最危险的状态。"
          ] },
          { note: "养成给捆绑钱包的当前余额截图存档的习惯。你准备止盈的时候如果这些钱包还在，你就是出口的流动性。" }
        ]
      },
      {
        h2: "信号 4 — 集群和捆绑不是一回事",
        blocks: [
          { p: "捆绑有很硬的证据：同一个区块、同一笔交易、同一个资金来源。集群更松散，因此更常见，也更容易被误读。" },
          { p: "集群图把钱包之间的转账、共同资金来源、同区块交易连成线。它是最快看见一圈关系的方法，也是最容易看见不存在的圈的方法。" },
          { p: "有三种情况会让集群图虚胖：交易所和跨链桥钱包（连接成千上万的陌生人）、项目方替很多用户付账户租金、热门发射工具替所有买家的第一笔交易出钱。这三种都是共享基础设施，不是同一个主人。" },
          { p: "所以要问一条线证明了什么。A 直接转给 B 的 SOL，证明 A 控制过到达 B 的资金；共同来源是交易所，什么都证明不了；同区块成交只证明那一刻的协同，不证明所有权。" }
        ]
      },
      {
        h2: "这项检查说不出的事",
        blocks: [
          { p: "有没有捆绑，说明不了意图。团队为了防狙击做捆绑很常见，那是正当防御。检查告诉你的是谁在早期、现在还在不在。" },
          { p: "失败过的交易也看不到。失败的捆绑、被挤掉的狙击、取消的订单都不在链上。每次交易都换一个新中转钱包的运营者，几乎无法追踪。" },
          { p: "最重要的是，这项检查不会替你决定仓位。输出是钱包列表、剩余筹码和买入成本，把这些数字换算成多少钱，是另一个决定。免费工具帮你做这个决定，但不替你做。" },
          { warn: "不是所有早期买入都是机器人，也不是所有机器人都是威胁。两个方向都亏钱的错误是：把第一个区块的买单当成跑路的证据，或者把安静的第一分钟当成干净开盘的证据。" }
        ]
      }
    ],
    howto: {
      name: "Solana 开盘 5 分钟捆绑检查流程",
      description: "依次读第一个区块、手续费、资金来源、卖出模式，再判断那批筹码是在离开还是在等待。",
      totalTime: "PT5M",
      steps: [
        { name: "把最早的交易按区块排序", text: "按区块而不是时间排序，找到池子第一笔交易所在的区块，把那个区块里的买单都记下来。" },
        { name: "数第一个区块的钱包数和合计", text: "记下有多少个钱包、各买了多少、合计占供应多少。十个钱包 6% 和 40% 是两件不同的事。" },
        { name: "读这些交易的手续费", text: "把优先手续费和 Jito 小费同当天普通交易对比。付了中位数十倍的，是为了抢位次花钱的软件。" },
        { name: "追每个钱包的第一笔资金", text: "用资金追踪或浏览器查第一笔手续费的付款方。共同来源会把一群人变成同一个运营者。" },
        { name: "确认现在还拿着多少", text: "把买入数量和当前余额对比。已经卖掉的筹码是已经付过的成本，还在的就是在等着的卖方。" },
        { name: "买入前先写下规则", text: "提前定好能接受的内部筹码比例、要复查的钱包名单，以及全部砸下来也能扛住的仓位。" }
      ]
    },
    toolsHead: "免费读懂开盘区块",
    toolsIntro: "不连钱包、不用注册，四个画面回答捆绑的问题。",
    tools: [
      ["捆绑透视", "按共同区块和资金来源把第一批买家归组，并给出这一组的剩余持仓。", "/#bubblePanel"],
      ["资金追踪", "沿着每个钱包第一笔手续费的付款方，一路追到创建它的地址。", "/#scanPanel"],
      ["集群图", "把前排钱包之间的关系画出来，一眼看到一圈。", "/#whale-cluster"],
      ["卖出冲击模拟器", "把内部筹码当成一笔卖单，算出对池子的真实成本。", "/#whale-cluster"]
    ],
    faq: [
      ["Solana 的捆绑钱包怎么找？", "三件事一起看：和池子第一笔交易同区块买入的钱包、第一笔手续费付款方相同的钱包、买入数量整齐划一的钱包。三者中两个重合基本可以确认，只有一个只是线索。AutoCat 的捆绑透视会把这三项合在一起显示。"],
      ["捆绑违法吗？", "不违法。流动性一出现就买入是正常交易，大多数发射台都允许。真正成问题的是用发射台的非公开 API 提前拿到 mint 地址，那是运营者和平台之间的事。对投资者来说，重要的是暴露度，不是合不合法。"],
      ["捆绑筹码还剩着就不能买吗？", "没有标准答案，数字才是答案。剩下 5% 而池子能吸收，可以接受；剩下 20% 而池子很薄，那笔卖单会把图砸穿。正确顺序是先把这部分填进卖出冲击模拟器，看清成本。"],
      ["集群图上线很多就代表危险吗？", "不是。交易所钱包、跨链桥、热门发射工具会连接成千上万个无关钱包，线自然多。危险的是直接转账连起来的钱包、同一分钟收到同样金额的钱包、同区块一起买入的钱包。要看线的类型，不看线的数量。"]
    ]
  },

  /* ======================= FR — rug pull ======================= */
  {
    lang: "fr",
    slug: "solana-rugpull-check",
    title: "Rug pull sur Solana : la checklist avant d'acheter",
    desc: "Avant d'acheter un memecoin Solana : autorités de mint et de freeze, LP brûlé ou verrouillé, concentration des détenteurs, et la seule question qui compte, peut-on vendre ?",
    keywords: "rug pull solana, verifier rug pull solana, memecoin arnaque, autorite mint solana, verifier lp burn, token solana invendable",
    eyebrow: "Guide 01 · Contrôle avant achat",
    h1: "Ce token Solana est-il un rug pull ? Les 7 vérifications",
    lede: "Un rug pull n'est pas un événement unique mais une famille de méthodes : retirer la liquidité, créer de l'offre avec l'autorité de mint, geler le compte d'un détenteur pour l'empêcher de vendre, ou sortir discrètement quand on a acheté au premier slot. Chacune laisse une trace différente sur la chaîne, et se vérifie à un endroit différent. Voici l'ordre, et ce que chaque contrôle prouve — ou ne prouve pas.",
    badges: ["7 contrôles", "176 outils · gratuit", "Données publiques", "Sans portefeuille"],
    quick: {
      head: "Si vous ne vérifiez qu'une chose : l'autorité de mint et celle de freeze",
      lines: [
        "<b>Un rug pull</b> n'est pas une seule technique : retrait de liquidité, émission infinie, gel des comptes et déversement d'initiés sont quatre mécanismes distincts.",
        "<b>Le premier contrôle</b> porte sur l'autorité de mint et l'autorité de freeze. Si l'une des deux est encore active, l'équipe peut toucher à l'offre ou à votre compte.",
        "<b>Le deuxième, c'est le LP.</b> Brûlé et verrouillé sont deux promesses différentes, et pour un verrou, la date de libération est toute l'histoire.",
        "<b>Le troisième, c'est la sortie.</b> Un token qu'on peut acheter mais pas vendre est le plus dangereux, et seule une simulation de vente le montre."
      ]
    },
    sections: [
      {
        h2: "Un rug pull n'est pas un seul événement",
        blocks: [
          { p: "On retient un rug pull comme une image : un graphique qui tombe à la verticale et une liquidité qui disparaît. En pratique il y a cinq méthodes, et chacune laisse une trace différente sur la chaîne." },
          { ul: [
            "<b>Retrait de liquidité</b> — le portefeuille qui détient le LP retire le pool. La méthode la plus ancienne, impossible si le LP est brûlé.",
            "<b>Émission infinie</b> — l'autorité de mint est active, de nouvelles unités sont créées et vendues dans le pool. Possible même avec un LP brûlé.",
            "<b>Gel des comptes</b> — l'autorité de freeze bloque le compte d'un détenteur pour l'empêcher de vendre. Un point à surveiller tout particulièrement sur Token-2022.",
            "<b>Pot de miel</b> — un transfer hook ou des frais configurés pour que seule la vente échoue. On le découvre souvent après l'achat.",
            "<b>Déversement d'initiés</b> — aucune manipulation technique, mais l'offre initiale est dans une seule main, et le graphique casse quand elle sort."
          ] },
          { p: "Sans distinguer ces cinq cas, le contrôle s'arrête au mauvais endroit. Les exemples ne manquent pas de tokens jugés sûrs parce que le LP était brûlé, alors que l'autorité de mint était active et que l'offre avait doublé." },
          { note: "Une checklist ne met pas le risque à zéro : elle le convertit en chiffres. Plus vous vérifiez, moins vous croyez que le risque diminue, et plus vous savez exactement ce que vous acceptez." }
        ]
      },
      {
        h2: "Contrôle 1 — autorité de mint et autorité de freeze",
        blocks: [
          { p: "Le compte de mint affiche deux autorités. Celle de mint peut créer de nouveaux tokens ; celle de freeze peut bloquer les tokens d'un compte donné. Les deux doivent être révoquées pour que la ligne de base soit tenue." },
          { p: "La vérification tient en une lecture : ouvrez l'adresse du mint dans un explorateur et regardez le champ authority. Le panneau RugCheck d'AutoCat affiche les mêmes valeurs sous forme de badges, mais un badge est un résumé ; la source est le compte de mint." },
          { table: {
            head: ["État des autorités", "Ce que l'équipe peut faire", "Lecture"],
            rows: [
              ["Les deux révoquées", "Ni l'offre ni les comptes ne sont touchables", "Ligne de base tenue"],
              ["Mint seulement", "Créer de l'offre et la vendre dans le pool", "Risque — réduire fortement ou passer"],
              ["Freeze seulement", "Geler un détenteur et l'empêcher de vendre", "Risque — surtout sur Token-2022"],
              ["Les deux actives", "Les deux à la fois", "Aucune raison d'entrer sans avoir vérifié"]
            ]
          } },
          { p: "Les tokens Token-2022 ajoutent des extensions : frais de transfert, délégué permanent, transfer hook. Elles fonctionnent indépendamment de l'autorité de mint et se vérifient à part. Le <a href=\"/guides/token-2022-freeze-authority-risks.html\">guide des autorités Token-2022</a> détaille ce que chacune permet." }
        ]
      },
      {
        h2: "Contrôle 2 — liquidité et LP",
        blocks: [
          { p: "Trouvez d'abord le pool où les échanges ont réellement lieu. Si un token a trois pools, c'est celui au volume le plus élevé qui compte. Brûler le LP du petit pool est une mise en scène fréquente." },
          { ul: [
            "<b>Brûlé</b> — le LP est envoyé à une adresse d'incinération et personne ne peut retirer le pool. La vérification est arithmétique : offre totale du mint LP contre solde de l'adresse d'incinération.",
            "<b>Verrouillé</b> — un programme détient le LP et le libère à une date. La date de libération et la possibilité de la devancer sont tout le sujet.",
            "<b>Détenu par un portefeuille</b> — aucune garantie : ce portefeuille peut retirer le pool à tout moment."
          ] },
          { p: "Le point le plus souvent manqué est l'autorité du mint LP. Même avec une offre brûlée à zéro, une autorité de mint encore active permet de recréer du LP. Un LP brûlé avec une autorité de mint vivante, c'est un pool fabriqué pour paraître sûr." },
          { p: "La procédure détaillée est dans le <a href=\"/guides/solana-lp-burn-vs-lock-check.html\">guide LP brûlé ou verrouillé</a>." }
        ]
      },
      {
        h2: "Contrôle 3 — répartition et position des initiés",
        blocks: [
          { p: "Le nombre de détenteurs n'est pas un indicateur de sécurité : un portefeuille peut détenir 30 % de l'offre et le token avoir des milliers de détenteurs. Ce qu'il faut lire, c'est le total des principaux portefeuilles et la date de leurs achats." },
          { p: "Regardez surtout ce que détiennent encore les portefeuilles qui ont acheté au premier slot. Cette part a été payée bien moins cher que vous, et c'est elle qui financera votre vente." },
          { ul: [
            "<b>Les dix premiers portefeuilles</b> au-delà de 25 % de l'offre : le prix dépend de qui appuie sur vendre en premier.",
            "<b>Les portefeuilles issus d'une même source de financement</b> doivent être lus comme une seule main. Le guide des portefeuilles bundlés détaille la méthode.",
            "<b>Le solde du portefeuille du déployeur</b> est l'indicateur le plus honnête : s'il détient encore, il n'a pas encore vendu."
          ] },
          { p: "La radiographie de bundle et la carte de clusters d'AutoCat regroupent ces portefeuilles par source de financement et par slot. Une carte est plus rapide qu'un tableau, et plus facile à exagérer : regardez les deux." }
        ]
      },
      {
        h2: "Contrôle 4 — vérifier d'abord si l'on peut vendre",
        blocks: [
          { p: "Ce qui fait le plus mal dans un rug pull n'est pas le prix, c'est la sortie. Certains tokens s'achètent sans problème et font échouer toute vente. Dans ce cas, le prix affiché ne veut plus rien dire." },
          { p: "Trois causes dominent : un transfer hook qui n'autorise que certains destinataires, des frais de transfert anormalement élevés, ou une autorité de freeze qui gèle le compte juste avant la vente." },
          { ol: [
            "Lancez une simulation de vente et vérifiez qu'elle aboutit vraiment.",
            "Lisez le transfer hook et les frais dans les extensions Token-2022.",
            "Si l'autorité de freeze est active, partez du principe que la vente peut être bloquée à tout moment.",
            "Faites un aller-retour sur un petit montant et notez les frais et le slippage réels."
          ] },
          { warn: "Un token dont la simulation de vente échoue avant l'achat ne s'achète pas, quel que soit le prix. Cet échec est déjà la réponse." }
        ]
      },
      {
        h2: "Ce que la checklist ne prouve pas",
        blocks: [
          { p: "Autorités révoquées, LP brûlé et détenteurs dispersés ne garantissent pas que le prix monte. Ces contrôles réduisent les chemins par lesquels l'équipe peut prendre votre argent directement, rien de plus." },
          { p: "Les promesses hors chaîne restent invisibles : ce qui a été dit sur Telegram, un projet de listing, le portefeuille d'une fondation. Rien de tout cela n'est sur la chaîne, et rien ne permet de le vérifier." },
          { p: "Enfin, un contrôle est toujours en retard. Le déployeur peut révoquer ses autorités ce soir et déverser son offre demain matin. Un contrôle décrit un état à un instant, et l'état change." },
          { warn: "Ce guide ne décide pas à votre place d'acheter ou de vendre. Le résultat dit ce que vous acceptez et à quelle hauteur ; la décision reste celle de l'investisseur." }
        ]
      }
    ],
    howto: {
      name: "Vérifier un token Solana en 5 minutes",
      description: "Commencer par les autorités, puis le LP, les détenteurs et la sortie, et finir en écrivant le risque qui reste.",
      totalTime: "PT5M",
      steps: [
        { name: "Lire les deux autorités du mint", text: "Ouvrez l'adresse du mint dans un explorateur et vérifiez que l'autorité de mint et celle de freeze sont révoquées. Si l'une reste active, le risque reste important." },
        { name: "Trouver le pool qui échange vraiment", text: "Si le token a plusieurs pools, prenez celui au volume le plus élevé. Brûler le LP d'un petit pool est courant et ne veut rien dire." },
        { name: "Vérifier burn ou lock du LP", text: "Comparez l'offre totale du mint LP au solde de l'adresse d'incinération ; si c'est verrouillé, lisez la date de libération et la possibilité de la devancer." },
        { name: "Regarder les principaux portefeuilles", text: "Additionnez les dix premiers portefeuilles et regardez ce qu'il reste aux acheteurs du premier slot. Cette part est le mur au-dessus de votre entrée." },
        { name: "Simuler la sortie", text: "Vérifiez d'abord que la vente passe. Un token dont le transfer hook, les frais ou le freeze bloquent la vente est écarté quel que soit le prix." },
        { name: "Écrire le risque restant et la taille", text: "Notez ce qui reste (part des initiés, pool mince, solde du déployeur) et n'entrez qu'avec une taille qui survit à une vente totale de cette part." }
      ]
    },
    toolsHead: "Quatre écrans gratuits pour vérifier",
    toolsIntro: "Sans portefeuille ni inscription, AutoCat fait les mêmes contrôles sur des données publiques.",
    tools: [
      ["Panneau RugCheck", "Autorités de mint et de freeze, état du LP et concentration des détenteurs sur un écran.", "/#scanPanel"],
      ["Radiographie de bundle", "Regroupe les premiers acheteurs par source de financement et par slot, et calcule leur part restante.", "/#bubblePanel"],
      ["Simulateur d'impact", "Le prix moyen et le coût en dollars de votre vente contre le pool actuel.", "/#whale-cluster"],
      ["Porte des 8 contrôles", "Une checklist qui passe les autorités, le LP, l'offre et la sortie dans l'ordre.", "/#scanPanel"]
    ],
    faq: [
      ["Comment vérifier un rug pull sur Solana ?", "Dans l'ordre : les autorités de mint et de freeze sont-elles révoquées ; le LP du pool qui échange vraiment est-il brûlé ou verrouillé ; combien détiennent les principaux portefeuilles et ceux du premier slot ; et enfin, peut-on réellement vendre. Les quatre se vérifient sur des données publiques gratuites, et AutoCat les réunit sur un seul écran."],
      ["Un LP brûlé rend-il un token sûr ?", "Non. Brûler le LP bloque une seule méthode, le retrait de liquidité. Une autorité de mint active permet de créer de l'offre et de la vendre dans le pool ; une autorité de freeze active permet de geler un détenteur ; un initié qui détient une part peut sortir quand il veut. Le LP est un contrôle parmi d'autres, et le moins cher à faire."],
      ["Beaucoup de détenteurs, est-ce un signe de sécurité ?", "Non. Un portefeuille se crée gratuitement, donc le nombre de détenteurs est l'indicateur le plus facile à gonfler. Ce qu'il faut lire, c'est le total des principaux portefeuilles et la date de leurs achats. Une série de portefeuilles financés par la même source augmente le compte des détenteurs sans changer qu'une seule main détient la part."],
      ["Pourquoi certains tokens s'achètent mais ne se vendent pas ?", "Le plus souvent à cause du transfer hook ou des frais de Token-2022, ou de l'autorité de freeze. Un transfer hook peut n'autoriser que certains destinataires, et l'autorité de freeze peut bloquer le compte juste avant la vente. Une simulation de vente avant l'achat révèle la plupart de ces cas."]
    ]
  },

  /* ======================= FR — bundle wallets ======================= */
  {
    lang: "fr",
    slug: "solana-bundle-wallet-check",
    title: "Portefeuilles bundlés : même slot, même financement",
    desc: "Achats au premier slot, source de financement commune, tailles identiques, part encore détenue : quatre signaux pour repérer un bundle Solana sur des données publiques gratuites.",
    keywords: "portefeuille bundle solana, detecter bundle solana, sniper wallet solana, premier slot solana, tracer financement solana, memecoin bundle",
    eyebrow: "Guide 02 · Analyse de lancement",
    h1: "Repérer un bundle de portefeuilles sur Solana",
    lede: "Un bundle, c'est une équipe qui détient une grosse part de l'offre répartie sur plusieurs portefeuilles. Ce n'est ni illégal ni nécessairement une arnaque, et cela ne se voit presque jamais sur un graphique. Voici les quatre signaux qui le révèlent, dans l'ordre où ils apparaissent, et ce que chacun prouve — ou pas.",
    badges: ["4 signaux", "176 outils · gratuit", "Données publiques", "Sans portefeuille"],
    quick: {
      head: "Si vous ne vérifiez qu'une chose : qui a payé les frais",
      lines: [
        "<b>Un bundle</b> est un achat unique découpé en de nombreux portefeuilles : la liste des détenteurs paraît saine alors qu'une seule main tient l'offre.",
        "<b>Un sniper</b> est un bot qui achète tôt. C'est normal ; un bundle est la même idée à l'échelle, avec l'offre cachée du décompte.",
        "<b>L'indice le moins cher</b> est le premier payeur de frais de chaque portefeuille précoce. Des portefeuilles financés depuis une adresse, dans un même lot, ont été créés par une personne.",
        "<b>Le chiffre qui compte</b> n'est pas le nombre de portefeuilles regroupés, mais la part de cette offre qui est encore détenue."
      ]
    },
    sections: [
      {
        h2: "Ce qu'est un bundle",
        blocks: [
          { p: "Sur Solana, un nouveau pool apparaît et n'importe qui peut échanger dans le même slot d'environ 400 ms. Une équipe peut préparer vingt transactions d'achat signées et les envoyer ensemble : les vingt arrivent dans le premier slot ou le deuxième. Sur la chaîne, cela ressemble à vingt acheteurs qui se trouvaient tous être là tôt. En pratique, c'est une position découpée en vingt." },
          { p: "Trois choses différentes portent le nom de bundle, et elles ne sont pas également dangereuses." },
          { ul: [
            "<b>Un sniper</b> — un portefeuille, souvent un bot, qui achète dans les premiers slots et revend dans la première vague. Présent sur presque tous les launchpads sans permission. Un sniper, c'est un coût d'entrée.",
            "<b>Un bundle</b> — plusieurs portefeuilles ont acheté dans une même transaction ou un même slot, financés par une même source. C'est ainsi qu'une équipe détient une grosse part pendant que la liste des détenteurs affiche de petits montants.",
            "<b>Un cluster</b> — des portefeuilles qui ne viennent pas de la même transaction mais sont financés, échangés ou retirés ensemble sur des heures. Plus difficile à prouver, et c'est souvent ce que décrivent les rapports de rug."
          ] },
          { p: "Aucun des trois ne prouve l'intention. Les équipes font des bundles pour empêcher les snipers de manger leur première bougie, et c'est une raison légitime. Ce qu'un bundle garantit, c'est que cette offre est dans des mains qui ont payé une fraction de votre prix et qui peuvent sortir avant vous." },
          { note: "La bonne question n'est jamais « est-ce bundlé ? » — partez du principe que quelque chose l'est. C'est « quelle part du bundle est encore détenue ? ». Un bundle qui a déjà vendu est un poids qui a disparu ; un bundle qui détient encore 8 % de l'offre est un mur au-dessus de votre entrée." }
        ]
      },
      {
        h2: "Signal 1 — des achats dans le même slot",
        blocks: [
          { p: "Ouvrez la liste des transactions du token et triez par slot. Solana produit un slot toutes les 400 ms environ, donc le numéro de slot est l'ordre réel. Si une douzaine de portefeuilles ont acheté dans le slot du premier échange du pool, ils étaient signés à l'avance et envoyés ensemble." },
          { p: "À noter : le nombre de portefeuilles du premier slot, la taille de chacun et la part totale de l'offre. Ce que cela prouve : une coordination au lancement. Ce que cela ne prouve pas : qu'ils détiennent encore, ni qu'ils sont liés à l'équipe." },
          { table: {
            head: ["Motif", "Ce que cela suggère", "Poids à lui donner"],
            rows: [
              ["3 à 10 achats dans le premier slot, petits, revendus en 5 minutes", "Un bot sniper commercial", "Faible — déjà intégré au prix"],
              ["10+ achats dans les deux premiers slots, tailles proches, aucune vente", "Un bundle organisé, offre encore détenue", "Élevé — traitez cette offre comme initiée"],
              ["Un gros achat au premier slot, financé quelques minutes avant", "Un initié du projet qui achète sa propre courbe", "Élevé — vérifiez l'historique du financeur"],
              ["Premiers achats 30 à 90 secondes après l'ouverture", "Humains et bots lents", "Bruit normal de lancement"]
            ]
          } },
          { fine: "Astuce d'explorateur : triez par slot et non par heure. Les horodatages sont arrondis et un slot chargé contient des dizaines de transactions ; le seul ordre garanti par Solana est le numéro de slot." }
        ]
      },
      {
        h2: "Signal 2 — qui a payé le premier frais",
        blocks: [
          { p: "Chaque portefeuille a besoin de SOL pour payer les frais et le loyer des comptes. Les portefeuilles d'un bundle sont généralement créés en lot, quelques minutes avant le lancement, depuis une même source. Remontez au payeur du premier frais de chaque portefeuille précoce : la tige apparaît." },
          { p: "C'est le signal isolé le plus fort, parce que masquer un financement à grande échelle coûte cher. Pour que chaque portefeuille paraisse indépendant, il faut une source, une heure et un montant différents à chaque fois, et la plupart des opérateurs ne s'en donnent pas la peine." },
          { p: "La source commune peut aussi être le portefeuille chaud d'un exchange, et alors elle ne prouve rien. Ce qu'il faut lire, c'est la forme : des dizaines de portefeuilles recevant le même montant rond dans la même minute, ce n'est pas une foule, c'est un lot." },
          { p: "La radiographie de bundle d'AutoCat regroupe les premiers acheteurs par financement et par slot, puis affiche la part restante du groupe. Avec trente portefeuilles, la <a href=\"/#bubblePanel\">carte de bulles</a> se lit mieux qu'un tableau." }
        ]
      },
      {
        h2: "Signal 3 — des tailles identiques, et ce qu'il en reste",
        blocks: [
          { p: "Un détenteur naturel a un budget et un moment à lui, donc une taille d'achat différente. Un portefeuille de bundle reçoit le même montant et achète la même taille. Une série de portefeuilles à 1,86 %, 1,87 %, 1,88 % de l'offre est une signature, pas une coïncidence." },
          { p: "Mais des tailles égales seules restent une preuve faible. Combinées à une source de financement commune, elles deviennent concluantes. Et le chiffre qui compte vraiment n'est pas le montant détenu, c'est la part qui reste." },
          { ul: [
            "<b>Un bundle qui a tout vendu</b> — le mur au-dessus a disparu, le graphique est plus propre qu'il n'y paraît.",
            "<b>Un bundle qui a vendu une partie</b> — le reste est l'offre au-dessus, et il faut réduire la taille d'entrée.",
            "<b>Un bundle qui n'a rien vendu</b> — l'équipe détient sa propre offre, et c'est l'état le plus dangereux."
          ] },
          { note: "Prenez l'habitude de noter le solde actuel des portefeuilles du bundle au moment où vous entrez. S'ils sont encore là quand vous prenez vos profits, c'est vous la liquidité de sortie." }
        ]
      },
      {
        h2: "Signal 4 — un cluster n'est pas un bundle",
        blocks: [
          { p: "Un bundle dispose de preuves dures : même slot, même transaction, même financement. Un cluster est plus flou, donc plus fréquent, et plus souvent mal lu." },
          { p: "La carte de clusters relie par des traits les transferts entre portefeuilles, les financements communs et les transactions d'un même slot. C'est le moyen le plus rapide de voir un anneau, et le plus facile d'en voir un qui n'existe pas." },
          { p: "Trois choses gonflent une carte de clusters : les portefeuilles d'exchanges et de bridges (qui relient des milliers d'inconnus), un déployeur qui paie le loyer des comptes de nombreux utilisateurs, et un outil de lancement populaire qui finance la première transaction de chaque acheteur. Ce sont des infrastructures partagées, pas un propriétaire partagé." },
          { p: "La discipline consiste à demander ce qu'un trait prouve. Un transfert direct de A vers B prouve que A contrôlait des fonds arrivés à B. Un financeur commun qui est un exchange ne prouve rien. Un achat dans le même slot prouve une coordination à cet instant, pas une propriété." }
        ]
      },
      {
        h2: "Ce que ce contrôle ne dit pas",
        blocks: [
          { p: "La présence d'un bundle ne dit rien de l'intention. Les équipes en font souvent pour bloquer les snipers, et c'est une défense légitime. Le contrôle indique qui était là tôt et qui y est encore." },
          { p: "Il ne voit pas non plus les transactions qui ont échoué : un bundle perdant, un sniper doublé, un ordre annulé ne sont pas sur la chaîne. Et un opérateur qui passe par un portefeuille intermédiaire neuf à chaque transaction est presque impossible à suivre." },
          { p: "Surtout, ce contrôle ne fixe pas votre taille de position. La sortie, c'est une liste de portefeuilles, des parts restantes et un prix d'acquisition ; traduire ces chiffres en montant est une décision séparée. Les outils gratuits aident à la prendre, ils ne la prennent pas." },
          { warn: "Tout achat précoce n'est pas un bot, et tout bot n'est pas une menace. L'erreur qui coûte de l'argent dans les deux sens, c'est de lire un achat du premier slot comme la preuve d'un rug, ou une première minute calme comme la preuve d'un lancement propre." }
        ]
      }
    ],
    howto: {
      name: "Vérifier un bundle sur un lancement Solana en 5 minutes",
      description: "Lire le premier slot, les frais, les financeurs puis les ventes, et décider si cette offre part ou reste.",
      totalTime: "PT5M",
      steps: [
        { name: "Trier les premières transactions par slot", text: "Triez par slot et non par heure, puis trouvez le slot du premier échange du pool. Notez tous les achats de ce slot." },
        { name: "Compter les portefeuilles et leur total", text: "Combien de portefeuilles, quel montant chacun, et quelle part de l'offre au total. Dix portefeuilles à 6 % et à 40 % sont deux faits différents." },
        { name: "Lire les frais de ces transactions", text: "Comparez la priority fee et le tip Jito à une transaction ordinaire du même jour. Des frais dix fois la médiane, c'est un logiciel qui a payé pour gagner une course." },
        { name: "Tracer le premier financement de chaque portefeuille", text: "Avec le traçage de fonds ou un explorateur, identifiez le payeur du premier frais. Un financeur commun transforme une foule en un seul opérateur." },
        { name: "Vérifier ce qui est encore détenu", text: "Comparez le montant acheté au solde actuel. Ce qui est vendu est un coût déjà payé ; ce qui reste est un vendeur qui attend." },
        { name: "Écrire la règle avant d'acheter", text: "Fixez la part d'initiés acceptable, la liste de portefeuilles à revérifier et la taille qui survit à une vente totale." }
      ]
    },
    toolsHead: "Lire le premier slot gratuitement",
    toolsIntro: "Quatre vues d'AutoCat répondent à la question du bundle sur des données publiques, sans portefeuille ni inscription.",
    tools: [
      ["Radiographie de bundle", "Regroupe les premiers acheteurs par slot et par financeur, puis affiche la part restante du groupe.", "/#bubblePanel"],
      ["Traçage de fonds", "Remonte du premier payeur de frais jusqu'à l'adresse qui a créé le portefeuille.", "/#scanPanel"],
      ["Carte de clusters", "Dessine les relations entre les principaux portefeuilles pour voir un anneau d'un coup d'œil.", "/#whale-cluster"],
      ["Simulateur d'impact", "Chiffre ce que coûte la part des initiés si elle sort en une seule vente.", "/#whale-cluster"]
    ],
    faq: [
      ["Comment trouver les portefeuilles bundlés d'un token Solana ?", "Trois éléments se lisent ensemble : les portefeuilles qui ont acheté dans le slot du premier échange, ceux dont le premier frais a été payé par la même adresse, et ceux dont les tailles d'achat se ressemblent. Deux des trois suffisent à conclure, un seul reste un indice."],
      ["Un bundle est-il illégal ?", "Non. Acheter dès que la liquidité existe est une pratique de marché ordinaire, autorisée par la plupart des launchpads. Ce qui pose problème, c'est d'utiliser l'API privée d'un launchpad pour obtenir l'adresse du mint à l'avance, et cela concerne l'opérateur et la plateforme. Pour un investisseur, la question n'est pas la légalité mais l'exposition."],
      ["Faut-il éviter un token dont le bundle détient encore une part ?", "Il n'y a pas de réponse unique, il y a un chiffre. Une part restante de 5 % que le pool absorbe est acceptable ; 20 % sur un pool mince cassent le graphique. Le bon réflexe est de saisir cette part dans le simulateur d'impact avant d'acheter."],
      ["Beaucoup de traits sur une carte de clusters, est-ce mauvais signe ?", "Non. Les portefeuilles d'exchanges, les bridges et les outils de lancement relient des milliers de portefeuilles sans lien, donc les traits s'accumulent. Ce qui compte, ce sont les portefeuilles reliés par des transferts directs, ceux qui ont reçu le même montant dans la même minute et ceux qui ont acheté dans le même slot. Regardez la nature du trait, pas son nombre."]
    ]
  },

  /* ======================= ES — rug pull ======================= */
  {
    lang: "es",
    slug: "solana-rugpull-check",
    title: "Cómo detectar un rug pull en Solana: 7 comprobaciones",
    desc: "Las siete comprobaciones que separan una memecoin de Solana de un rug pull: autoridades de mint y freeze, LP quemada o bloqueada, reparto de carteras y si se puede vender.",
    keywords: "detectar rug pull solana, cómo saber si una memecoin es estafa, autoridad de mint solana, LP quemada, comprobar token solana gratis, memecoins solana",
    eyebrow: "Guía 01 · Revisión antes de comprar",
    h1: "Cómo saber si una memecoin de Solana es un rug pull",
    lede: "Un rug pull no es un solo golpe: son varias formas distintas de quitarle la salida a quien compró. Vaciar la liquidez, imprimir más tokens, congelar cuentas o vender una bolsa de los primeros minutos dejan rastros diferentes en la cadena. Esta guía recorre esas comprobaciones en el orden en que conviene hacerlas, con datos públicos y gratis, y añade lo que cada una no demuestra.",
    badges: ["7 comprobaciones", "176 herramientas · gratis", "Datos públicos", "Sin cartera"],
    quick: {
      head: "Si solo vas a mirar una cosa, mira las autoridades de mint y de freeze",
      lines: [
        "<b>Un rug pull</b> tiene al menos cinco formas: retirar la liquidez, imprimir supply, congelar cuentas, bloquear la venta o vender la bolsa inicial.",
        "<b>Empieza por el mint:</b> si la autoridad de mint o la de freeze siguen activas, alguien puede tocar la supply o tu cuenta sin tu permiso.",
        "<b>Después el LP:</b> quemado y bloqueado no son lo mismo, y un bloqueo vale lo que vale su fecha de desbloqueo.",
        "<b>Y al final la salida:</b> un token en el que se puede comprar pero no vender es el más caro de todos, y sólo se ve simulando la venta."
      ]
    },
    sections: [
      {
        h2: "Un rug pull no es un solo suceso",
        blocks: [
          { p: "La imagen que todo el mundo recuerda es una vela vertical hacia abajo y la liquidez desapareciendo. En la práctica hay al menos cinco maneras de llegar a ese gráfico, y cada una deja una huella distinta en la cadena." },
          { ul: [
            "<b>Retirada de liquidez</b> — la cartera que tiene el LP saca el pool. Es el método más antiguo y el único que la quema de LP hace imposible.",
            "<b>Emisión infinita</b> — la autoridad de mint sigue activa y se acuñan tokens nuevos para venderlos contra el pool. La LP puede estar quemada y el ataque funciona igual.",
            "<b>Congelación de cuentas</b> — la autoridad de freeze bloquea tu cuenta y ya no puedes vender. En Token-2022 hay que mirar también el estado congelado por defecto.",
            "<b>Venta bloqueada (honeypot)</b> — un transfer hook o una comisión de transferencia hacen que sólo falle la venta.",
            "<b>Venta de la bolsa inicial</b> — no hay trampa técnica: quien compró en el primer slot vende cuando quiere y el precio cae solo."
          ] },
          { p: "Si no distingues estas cinco cosas, la revisión termina en el sitio equivocado. Es muy común ver una LP quemada y concluir que el token es seguro, cuando lo que había era una autoridad de mint activa que duplicó la supply al día siguiente." },
          { note: "Una lista de comprobaciones no elimina el riesgo: lo convierte en un número. No sales con menos riesgo, sales sabiendo qué estás aceptando." }
        ]
      },
      {
        h2: "Comprobación 1: autoridad de mint y autoridad de freeze",
        blocks: [
          { p: "El mint de un token de Solana tiene dos permisos. La autoridad de mint puede crear más tokens; la autoridad de freeze puede bloquear cualquier cuenta de ese mint. Las dos deben aparecer como revocadas para estar en la línea base de seguridad." },
          { p: "Se lee en un clic: abre el mint en un explorador y mira el campo de autoridades. El panel de RugCheck de AutoCat muestra los mismos valores como alertas, pero la alerta es un resumen y el original es la cuenta del mint." },
          { table: {
            head: ["Estado de las autoridades", "Qué puede hacer el equipo", "Lectura"],
            rows: [
              ["Ninguna de las dos", "No puede tocar la supply ni las cuentas", "Línea base superada"],
              ["Sólo mint", "Acuñar y vender contra el pool", "Riesgo alto — reducir o pasar"],
              ["Sólo freeze", "Congelar cuentas y bloquear ventas", "Riesgo alto — peor en Token-2022"],
              ["Las dos", "Las dos cosas a la vez", "No hay motivo para entrar sin mirar"]
            ]
          } },
          { p: "En Token-2022 se suman las extensiones: comisión de transferencia, delegado permanente y transfer hooks viven fuera de estas dos autoridades y se comprueban aparte. La <a href=\"/guides/token-2022-freeze-authority-risks.html\">guía de Token-2022</a> explica qué puede hacer cada una." }
        ]
      },
      {
        h2: "Comprobación 2: liquidez y LP",
        blocks: [
          { p: "Primero hay que encontrar el pool donde de verdad se opera. Si el token tiene tres pools, el que manda es el de más volumen: es habitual que sólo el pequeño tenga la LP quemada." },
          { ul: [
            "<b>Quemada</b> — el LP se envió a una dirección de quema y nadie puede sacarlo. Se verifica comparando la supply del token de LP con el saldo de esa dirección.",
            "<b>Bloqueada</b> — un programa guarda el LP y lo libera en una fecha. Lo que importa es la fecha y si se puede desbloquear antes.",
            "<b>En una cartera</b> — no hay ninguna garantía: esa cartera puede retirar el pool cuando quiera."
          ] },
          { p: "El detalle que casi nadie mira es la autoridad de mint del propio token de LP. Aunque la supply esté a cero por la quema, si la autoridad sigue viva se pueden acuñar más LP y volver a montar el pool. LP quemada con autoridad de mint activa es la combinación que hace que un pool parezca seguro." },
          { p: "El procedimiento paso a paso está en la <a href=\"/guides/solana-lp-burn-vs-lock-check.html\">guía de LP quemada frente a bloqueada</a>." }
        ]
      },
      {
        h2: "Comprobación 3: reparto de carteras y bolsas de los inicios",
        blocks: [
          { p: "El número de carteras no mide seguridad. Un solo wallet con el 30 % de la supply puede convivir con miles de carteras. Lo que hay que mirar es la suma de las mayores y, sobre todo, cuándo compraron." },
          { p: "La pregunta concreta es cuánto sigue en manos que compraron en el primer slot. Ese dinero entró mucho más abajo que el tuyo, y cuando salga será el que compre tu venta." },
          { ul: [
            "<b>Suma de las diez mayores carteras</b> por encima del 25 % de la supply significa que quien pulse vender decide el precio.",
            "<b>Carteras con el mismo origen de fondos</b> son una sola mano y se cuentan juntas; la guía de bundle explica cómo verlo.",
            "<b>El saldo del creador</b> es el dato más honesto: si sigue lleno, esa persona todavía no ha vendido."
          ] },
          { p: "La radiografía de bundle y el mapa de clústeres de AutoCat agrupan esas carteras por origen y por slot. A veces el dibujo se entiende antes que la tabla, y a veces exagera; conviene mirar los dos." }
        ]
      },
      {
        h2: "Comprobación 4: primero de todo, ¿se puede vender?",
        blocks: [
          { p: "Lo más cruel de un rug pull no es el precio, es la salida. Hay tokens que se compran sin problema y en los que cada intento de venta falla. En esos casos el gráfico da igual." },
          { ol: [
            "Simula la venta antes de comprar y comprueba que la transacción se construye y pasa.",
            "Lee las extensiones de Token-2022: transfer hook y comisión de transferencia son las dos causas más comunes.",
            "Si la autoridad de freeze está activa, asume que en cualquier momento no podrás vender.",
            "Haz una ida y vuelta pequeña y anota la comisión real y el slippage que pagaste."
          ] },
          { warn: "Un token cuya simulación de venta falla antes de comprar no se compra, por muy bien que se vea el precio. Ese fallo ya es la respuesta." }
        ]
      },
      {
        h2: "Lo que esta lista no demuestra",
        blocks: [
          { p: "Con las autoridades revocadas, la LP quemada y las carteras repartidas, el precio no tiene ninguna obligación de subir. Estas comprobaciones reducen los caminos por los que el equipo puede llevarse tu dinero; no crean demanda." },
          { p: "Tampoco se ve lo que se promete fuera de la cadena: un acuerdo en Telegram, un plan de listado, la cartera de una fundación. Nada de eso está on-chain y nada de eso se puede verificar." },
          { p: "Y la revisión siempre llega tarde: el creador puede renunciar a la autoridad esta noche o vender mañana por la mañana. Lo que compruebas es un estado, y los estados cambian." },
          { warn: "Esta guía no decide por ti. El resultado de una revisión te dice qué estás aceptando y en qué cantidad; la decisión sigue siendo tuya." }
        ]
      }
    ],
    howto: {
      name: "Revisar un rug pull en Solana en cinco minutos",
      description: "Empieza por las autoridades, sigue por el LP y las carteras, y termina comprobando si la venta funciona. Anota el riesgo que queda.",
      totalTime: "PT5M",
      steps: [
        { name: "Lee las dos autoridades del mint", text: "Abre el mint en un explorador y comprueba si la autoridad de mint y la de freeze están revocadas. Si alguna sigue activa, el riesgo es alto." },
        { name: "Encuentra el pool que de verdad opera", text: "Si hay varios pools, toma el de más volumen. Es habitual que sólo el pool pequeño tenga la LP quemada." },
        { name: "Comprueba la quema o el bloqueo del LP", text: "Compara la supply del token de LP con el saldo de la dirección de quema; si está bloqueado, lee la fecha de desbloqueo." },
        { name: "Mira las mayores carteras y la bolsa inicial", text: "Suma las diez mayores y estima cuánto sigue en manos que compraron en el primer slot: ese es el muro de venta que tienes encima." },
        { name: "Simula la venta", text: "Antes de comprar, comprueba que se puede vender. Si la simulación falla por hook, comisión o freeze, descarta el token." },
        { name: "Anota el riesgo y decide el tamaño", text: "Escribe lo que queda (bolsa de los inicios, pool fino, saldo del creador) y entra sólo con una cantidad que puedas perder entera." }
      ]
    },
    toolsHead: "Cuatro pantallas gratuitas para hacer la misma revisión",
    toolsIntro: "Las mismas comprobaciones con datos públicos, sin cartera y sin registro, dentro de AutoCat.",
    tools: [
      ["Panel RugCheck", "Autoridades de mint y freeze, estado del LP y concentración en una sola pantalla.", "/#scanPanel"],
      ["Radiografía de bundle", "Agrupa las compras iniciales por origen y por slot y calcula lo que aún no se ha vendido.", "/#bubblePanel"],
      ["Simulador de impacto de venta", "Qué precio medio y qué coste tendría tu venta en el pool actual.", "/#whale-cluster"],
      ["Puerta de 8 puntos", "Autoridades, LP, tamaños y salida, en el orden en que conviene mirarlos.", "/#scanPanel"]
    ],
    faq: [
      ["¿Cómo puedo saber si una memecoin de Solana es un rug pull?", "En este orden: si las autoridades de mint y de freeze están revocadas, si el LP del pool con más volumen está quemado o bloqueado, cuánta supply sigue en carteras que compraron al principio, y si la venta se puede simular. Todo se hace con datos públicos y gratis, y el panel de RugCheck de AutoCat muestra los mismos campos juntos."],
      ["¿Si la LP está quemada el token es seguro?", "No. La quema de LP sólo impide uno de los cinco caminos: retirar la liquidez. Si la autoridad de mint sigue activa se puede imprimir supply y venderla contra el pool, si la de freeze sigue activa se puede congelar tu cuenta, y si alguien tiene la bolsa de los inicios puede vender cuando quiera. La LP es la comprobación más barata, no la única."],
      ["¿Un token con muchas carteras es más seguro?", "No. Crear carteras es gratis, así que el número de carteras es el dato más fácil de inflar. Lo que importa es la suma de las mayores y el momento en que compraron. Diez carteras financiadas desde la misma dirección cuentan como una sola mano aunque sumen diez en el contador."],
      ["¿Por qué se puede comprar un token y no venderlo?", "Casi siempre por una extensión de Token-2022 que sólo permite transferir a ciertas direcciones, por una comisión de transferencia altísima o por una autoridad de freeze que congela la cuenta justo antes de la venta. Simular la venta antes de comprar lo revela en la mayoría de los casos."]
    ]
  },

  /* ======================= ES — bundle wallets ======================= */
  {
    lang: "es",
    slug: "solana-bundle-wallet-check",
    title: "Carteras bundle en Solana: cómo detectarlas gratis",
    desc: "Cómo encontrar las carteras bundle de un lanzamiento en Solana con datos públicos: el mismo slot, el mismo pagador de comisiones, cantidades parecidas y la parte sin vender.",
    keywords: "carteras bundle solana, detectar bundle, sniper solana, primer slot de un lanzamiento, rastrear fondos solana, memecoin bundle",
    eyebrow: "Guía 02 · Análisis de lanzamiento",
    h1: "Carteras bundle: cómo se detectan en un lanzamiento",
    lede: "Un bundle es el equipo de un lanzamiento repartiendo una posición grande entre varias carteras. No es ilegal y no siempre es una estafa, y en el gráfico casi no se ve. Esta guía ordena las cuatro señales que lo delatan, en el orden en que aparecen, y dice qué prueba cada una y qué no.",
    badges: ["4 señales", "176 herramientas · gratis", "Datos públicos", "Sin cartera"],
    quick: {
      head: "Si solo miras una cosa, mira quién pagó la comisión",
      lines: [
        "<b>Bundle</b> es una compra repartida en varias carteras: la lista de holders parece sana mientras una sola mano tiene la supply.",
        "<b>Sniper</b> es la compra inicial de un bot. Es normal, y un bundle es la misma idea a escala.",
        "<b>La huella más fuerte</b> es el pagador: la primera comisión de todas esas carteras salió de la misma dirección.",
        "<b>Lo que importa al final</b> no es cuántas carteras hay, sino cuánto de esa bolsa sigue sin vender y qué tamaño tiene el pool que debe absorberla."
      ]
    },
    sections: [
      {
        h2: "Qué es un bundle y qué no",
        blocks: [
          { p: "Un lanzamiento en Solana crea el mint y la liquidez casi a la vez. Quien ve esa transacción antes que nadie puede comprar en el primer slot, y quien controla el lanzamiento puede hacerlo desde varias carteras a la vez. Eso es un bundle: no una vulnerabilidad, sino una posición repartida." },
          { table: {
            head: ["Lo que ves", "Lo que suele ser", "Lo que no prueba"],
            rows: [
              ["20 carteras compran en el mismo slot", "Un bot o un bundle coordinado", "Quién está detrás ni qué piensa hacer"],
              ["Todas pagaron la comisión desde una dirección", "Una sola persona pagó el lanzamiento", "Que vaya a vender"],
              ["Todas compraron exactamente la misma cantidad", "Compra programada desde un script", "Que no haya más manos fuera del grupo"],
              ["Varias carteras venden a la vez", "El grupo está saliendo", "Si el precio va a seguir cayendo"]
            ]
          } },
          { p: "La distinción importa porque el bundle no es el problema en sí: el problema es el tamaño de la posición que queda y la profundidad del pool que tiene que absorberla cuando salga." }
        ]
      },
      {
        h2: "Señal 1: el mismo slot y el mismo pagador",
        blocks: [
          { p: "El primer slot es la ventana más corta y la más difícil de alcanzar sin preparación. Si veinte carteras compraron en ese slot, no fue casualidad: fue un script, un bot o una API del launchpad." },
          { p: "La segunda mitad de la señal es más limpia: cada cartera nueva necesita lamports para pagar su primera comisión, y ese primer pago se ve en la cadena. Si diez carteras recibieron su primer SOL de la misma dirección, son una sola persona aunque tengan diez nombres distintos." },
          { ul: [
            "<b>Mismo slot</b> — compras en el bloque del lanzamiento, no en el siguiente.",
            "<b>Mismo pagador de comisión</b> — el primer fee de cada cartera sale de la misma dirección.",
            "<b>Mismo minuto</b> — varias carteras creadas y financiadas en menos de un minuto."
          ] },
          { note: "Un dato solo es un indicio; dos de estas tres señales juntas son una conclusión razonable. La tercera, si aparece, casi siempre confirma." }
        ]
      },
      {
        h2: "Señal 2: cantidades iguales y saldos que se mueven juntos",
        blocks: [
          { p: "Un humano compra cantidades redondas y distintas según el día. Un script compra la misma cantidad en cada cartera porque la cantidad viene de una variable. Si cinco carteras tienen exactamente el mismo número de tokens con seis decimales, es una compra programada." },
          { p: "Después vienen los movimientos. Las carteras de un mismo grupo suelen vender en la misma ventana o transferir entre ellas antes de vender a un exchange. Ese patrón es más difícil de ocultar que la compra inicial." },
          { ol: [
            "Ordena los holders por cantidad y mira si hay grupos con cifras idénticas.",
            "Comprueba si esas carteras transfirieron entre ellas o a la misma dirección de depósito.",
            "Compara las fechas de salida: ventas en el mismo bloque son un grupo, no una coincidencia."
          ] }
        ]
      },
      {
        h2: "Señal 3: cuánto queda y qué pool tiene que absorberlo",
        blocks: [
          { p: "La pregunta útil no es cuántas carteras hay en el bundle, sino cuántos tokens del grupo siguen sin vender y qué porcentaje de la supply representan. Un grupo que ya vendió la mitad es un riesgo mucho menor que uno intacto." },
          { p: "El segundo número es la profundidad del pool. Si la bolsa que queda es el 15 % de la supply y el pool tiene unos miles de dólares, esa venta no es una corrección: es el final del gráfico. El simulador de impacto de venta pone las dos cifras juntas." },
          { warn: "Una bolsa grande en un pool profundo es un riesgo gestionable; una bolsa mediana en un pool fino no lo es. Mira los dos números, nunca uno." }
        ]
      },
      {
        h2: "Lo que la detección no prueba",
        blocks: [
          { p: "Encontrar un bundle no demuestra que haya un plan de estafa. Muchos equipos compran en el lanzamiento porque es su proyecto y lo dicen abiertamente. La detección sirve para saber cuánta supply está en pocas manos y cuándo puede llegar al mercado." },
          { p: "Tampoco demuestra lo contrario: que no encuentres un bundle no significa que no exista. Un operador cuidadoso usa pagadores distintos, cantidades distintas y espera unos minutos. La ausencia de señal baja la confianza en el riesgo; no la convierte en cero." },
          { p: "Y no dice nada sobre las autoridades del mint ni sobre el LP. Son comprobaciones distintas, y la de las autoridades es más rápida: dos campos y ya está." }
        ]
      }
    ],
    howto: {
      name: "Encontrar carteras bundle en cinco minutos",
      description: "De la compra en el primer slot al pagador de la comisión, y de ahí al tamaño de la bolsa que queda.",
      totalTime: "PT5M",
      steps: [
        { name: "Ordena las compras por slot", text: "Localiza el slot del primer intercambio y mira cuántas carteras compraron en él. Más de diez es una señal fuerte de compra coordinada." },
        { name: "Mira quién pagó la primera comisión", text: "En cada cartera sospechosa, abre su primera transacción y lee quién la financió. La misma dirección en varias carteras las convierte en una sola mano." },
        { name: "Compara las cantidades", text: "Cantidades idénticas con los mismos decimales indican un script. Anota qué porcentaje de la supply suman juntas." },
        { name: "Resta lo que ya se vendió", text: "Cuenta las ventas del grupo desde el lanzamiento. La bolsa que queda es el riesgo real, no la bolsa original." },
        { name: "Mide el pool que debe absorberla", text: "Compara esa bolsa con la liquidez del pool principal. Si la venta equivale a una parte grande del pool, el riesgo es de precio, no de contrato." },
        { name: "Decide el tamaño o pasa", text: "Con la cifra delante, elige un tamaño que aguante esa venta o busca otro token. No hace falta adivinar la intención de nadie." }
      ]
    },
    toolsHead: "Leer el primer slot gratis",
    toolsIntro: "Cuatro vistas de AutoCat responden a la pregunta del bundle con datos públicos, sin cartera y sin registro.",
    tools: [
      ["Radiografía de bundle", "Agrupa a los primeros compradores por slot y por financiador y muestra la parte que queda del grupo.", "/#bubblePanel"],
      ["Rastro de fondos", "Sube desde el primer pagador de comisiones hasta la dirección que creó la cartera.", "/#scanPanel"],
      ["Mapa de clústeres", "Dibuja las relaciones entre las mayores carteras para ver un anillo de un vistazo.", "/#whale-cluster"],
      ["Simulador de impacto", "Calcula lo que cuesta la parte del grupo si sale en una sola venta.", "/#whale-cluster"]
    ],
    faq: [
      ["¿Cómo encuentro las carteras bundle de un token en Solana?", "Se leen tres cosas juntas: las carteras que compraron en el slot del primer intercambio, las que pagaron su primera comisión desde la misma dirección y las que tienen cantidades de compra idénticas. Con dos de las tres se puede concluir; con una sola es un indicio."],
      ["¿Un bundle es ilegal?", "No. Comprar en cuanto existe la liquidez es una práctica normal y la mayoría de los launchpads la permiten. Lo que sí es un problema es usar la API privada de un launchpad para conocer la dirección del mint antes de tiempo, y eso afecta al operador y a la plataforma. Para un inversor la pregunta no es la legalidad, sino la exposición."],
      ["¿Debo evitar un token cuyo bundle aún tiene una parte?", "No hay una respuesta única, hay un número. Una parte restante del 5 % que el pool absorbe es aceptable; un 20 % en un pool fino rompe el gráfico. Lo correcto es meter esa parte en el simulador de impacto antes de comprar."],
      ["¿Muchas líneas en un mapa de clústeres es mala señal?", "No. Las carteras de exchanges, los bridges y las herramientas de lanzamiento conectan miles de carteras sin relación, así que las líneas se acumulan. Lo que importa son las carteras unidas por transferencias directas, las que recibieron el mismo importe en el mismo minuto y las que compraron en el mismo slot. Mira la naturaleza de la línea, no su número."]
    ]
  },

  /* ======================= DE — rug pull ======================= */
  {
    lang: "de",
    slug: "solana-rugpull-check",
    title: "Solana Rug Pull erkennen: 7 Prüfungen vor dem Kauf",
    desc: "Die sieben Prüfungen, die eine Solana-Memecoin von einem Rug Pull trennen: Mint- und Freeze-Authority, verbrannte oder gesperrte LP, Wallet-Verteilung und ob der Verkauf geht.",
    keywords: "solana rug pull erkennen, memecoin betrug erkennen, mint authority prüfen, lp verbrannt, solana token prüfen kostenlos, honeypot erkennen",
    eyebrow: "Guide 01 · Prüfung vor dem Kauf",
    h1: "Ist diese Solana-Memecoin ein Rug Pull?",
    lede: "Ein Rug Pull ist kein einzelner Schlag, sondern eine Reihe von Wegen, einem Käufer den Ausstieg zu nehmen: Liquidität abziehen, Supply nachdrucken, Konten einfrieren, den Verkauf blockieren oder eine frühe Position still verkaufen. Jeder Weg hinterlässt eine andere Spur on-chain. Dieser Guide geht die Prüfungen in der Reihenfolge durch, in der sie sich lohnen — mit kostenlosen öffentlichen Daten — und sagt zu jeder, was sie nicht beweist.",
    badges: ["7 Prüfungen", "176 Tools · kostenlos", "Öffentliche Daten", "Keine Wallet"],
    quick: {
      head: "Wenn du nur eines prüfst, prüfe Mint- und Freeze-Authority",
      lines: [
        "<b>Rug Pull</b> hat mindestens fünf Formen: Liquidität abziehen, Supply nachdrucken, Konten einfrieren, den Verkauf blockieren oder die eigene frühe Position verkaufen.",
        "<b>Zuerst das Mint:</b> steht die Mint- oder die Freeze-Authority noch, kann jemand die Supply oder dein Konto ohne dein Zutun verändern.",
        "<b>Dann die LP:</b> verbrannt und gesperrt sind nicht dasselbe, und eine Sperre ist nur so viel wert wie ihr Enddatum.",
        "<b>Zuletzt der Ausstieg:</b> ein Token, den man kaufen, aber nicht verkaufen kann, ist der teuerste von allen — sichtbar nur in einer Verkaufssimulation."
      ]
    },
    sections: [
      {
        h2: "Ein Rug Pull ist kein einzelnes Ereignis",
        blocks: [
          { p: "Das Bild, an das alle denken, ist eine senkrechte Kerze nach unten und eine verschwundene Liquidität. In der Praxis führen mindestens fünf Wege zu diesem Chart, und jeder hinterlässt eine andere Spur on-chain." },
          { ul: [
            "<b>Liquidität abziehen</b> — die Wallet mit der LP nimmt den Pool heraus. Das ist die älteste Methode und die einzige, die eine verbrannte LP unmöglich macht.",
            "<b>Unbegrenzte Emission</b> — die Mint-Authority ist noch aktiv, neue Token werden geprägt und gegen den Pool verkauft. Die LP kann verbrannt sein und der Angriff funktioniert trotzdem.",
            "<b>Konten einfrieren</b> — die Freeze-Authority sperrt dein Token-Konto, und der Verkauf ist vorbei. Bei Token-2022 kommt der Default-Frozen-Zustand dazu.",
            "<b>Verkauf blockiert (Honeypot)</b> — ein Transfer-Hook oder eine Transfer-Gebühr lässt nur den Verkauf scheitern.",
            "<b>Verkauf der frühen Position</b> — keine technische Sperre: wer im ersten Slot gekauft hat, verkauft irgendwann, und der Preis fällt von allein."
          ] },
          { p: "Wer diese fünf Fälle nicht trennt, beendet die Prüfung an der falschen Stelle. Es ist sehr verbreitet, eine verbrannte LP zu sehen und daraus „sicher“ zu schließen — während eine aktive Mint-Authority am nächsten Tag die Supply verdoppelt hat." },
          { note: "Eine Prüfliste beseitigt Risiko nicht, sie macht es zu einer Zahl. Du steigst nicht mit weniger Risiko aus, sondern mit dem Wissen, welches du eingehst." }
        ]
      },
      {
        h2: "Prüfung 1: Mint-Authority und Freeze-Authority",
        blocks: [
          { p: "Das Mint eines Solana-Tokens hat zwei Rechte. Die Mint-Authority darf neue Token prägen; die Freeze-Authority darf jedes Token-Konto dieses Mints einfrieren. Beide müssen widerrufen sein, um auf der Grundlinie zu stehen." },
          { p: "Das ist ein Klick: Mint im Explorer öffnen und die Authority-Felder lesen. Das RugCheck-Panel von AutoCat zeigt dieselben Werte als Flag, aber das Flag ist eine Zusammenfassung — das Original ist das Mint-Konto." },
          { table: {
            head: ["Stand der Authorities", "Was das Team tun kann", "Lesart"],
            rows: [
              ["Beide widerrufen", "Supply und Konten sind unantastbar", "Grundlinie bestanden"],
              ["Nur Mint", "Nachprägen und gegen den Pool verkaufen", "Hohes Risiko — Größe senken oder auslassen"],
              ["Nur Freeze", "Konten einfrieren und Verkäufe blockieren", "Hohes Risiko — bei Token-2022 besonders"],
              ["Beide aktiv", "Beides gleichzeitig", "Kein Grund, ohne Prüfung einzusteigen"]
            ]
          } },
          { p: "Bei Token-2022 kommen Erweiterungen dazu: Transfer-Gebühr, Permanent Delegate und Transfer-Hook stehen außerhalb dieser beiden Authorities und werden einzeln geprüft. Der <a href=\"/guides/token-2022-freeze-authority-risks.html\">Token-2022-Guide</a> erklärt, was jede davon kann." }
        ]
      },
      {
        h2: "Prüfung 2: Liquidität und LP",
        blocks: [
          { p: "Zuerst muss der Pool gefunden werden, in dem wirklich gehandelt wird. Hat ein Token drei Pools, zählt der mit dem größten Volumen: Es ist üblich, dass nur der kleine Pool eine verbrannte LP hat." },
          { ul: [
            "<b>Verbrannt</b> — die LP wurde an eine Burn-Adresse geschickt, niemand kann sie herausnehmen. Nachprüfbar über Supply des LP-Tokens gegen den Saldo dieser Adresse.",
            "<b>Gesperrt</b> — ein Programm hält die LP und gibt sie zu einem Datum frei. Entscheidend sind Datum und vorzeitige Freigabe.",
            "<b>In einer Wallet</b> — keine Zusage: Diese Wallet kann den Pool jederzeit herausnehmen."
          ] },
          { p: "Der Punkt, den fast niemand prüft, ist die Mint-Authority des LP-Tokens selbst. Ist die Supply durch Verbrennen auf null, aber die Authority noch aktiv, lassen sich neue LP prägen und der Pool neu aufsetzen. Verbrannte LP plus lebende Mint-Authority ist die Kombination, die einen Pool sicher aussehen lässt." },
          { p: "Das Vorgehen Schritt für Schritt steht im <a href=\"/guides/solana-lp-burn-vs-lock-check.html\">Guide zu verbrannter und gesperrter LP</a>." }
        ]
      },
      {
        h2: "Prüfung 3: Wallet-Verteilung und frühe Positionen",
        blocks: [
          { p: "Die Zahl der Wallets ist kein Sicherheitsmaß. Eine einzelne Wallet mit 30 % der Supply kann neben Tausenden anderen bestehen. Relevant sind die Summe der größten Wallets und vor allem der Zeitpunkt ihres Kaufs." },
          { p: "Die konkrete Frage lautet: Wie viel liegt noch bei denen, die im ersten Slot gekauft haben? Dieses Geld ist viel tiefer eingestiegen als deins, und wenn es herausgeht, kauft es deinen Verkauf." },
          { ul: [
            "<b>Summe der zehn größten Wallets</b> über 25 % der Supply heißt: Wer auf Verkaufen drückt, bestimmt den Preis.",
            "<b>Wallets mit derselben Funding-Quelle</b> sind eine Hand und werden zusammengezählt; der Bundle-Guide zeigt, wie man das liest.",
            "<b>Der Saldo des Erstellers</b> ist die ehrlichste Zahl: Ist er noch gefüllt, hat diese Person noch nicht verkauft."
          ] },
          { p: "Bundle-Röntgen und Cluster-Karte von AutoCat gruppieren diese Wallets nach Herkunft und Slot. Manchmal ist das Bild schneller als die Tabelle, und manchmal übertreibt es — beide zusammen ansehen." }
        ]
      },
      {
        h2: "Prüfung 4: Zuerst prüfen, ob der Verkauf überhaupt geht",
        blocks: [
          { p: "Das Grausamste am Rug Pull ist nicht der Preis, sondern der Ausgang. Es gibt Token, die sich problemlos kaufen und bei denen jeder Verkaufsversuch scheitert. In dem Fall ist der Chart bedeutungslos." },
          { ol: [
            "Simuliere den Verkauf, bevor du kaufst, und prüfe, ob die Transaktion durchläuft.",
            "Lies die Token-2022-Erweiterungen: Transfer-Hook und Transfer-Gebühr sind die zwei häufigsten Ursachen.",
            "Ist die Freeze-Authority aktiv, gehe davon aus, dass du jederzeit nicht verkaufen kannst.",
            "Mach einen kleinen Hin-und-Rück-Trade und notiere die tatsächliche Gebühr und den Slippage."
          ] },
          { warn: "Ein Token, dessen Verkaufssimulation vor dem Kauf scheitert, wird nicht gekauft — egal wie gut der Preis aussieht. Der Fehlschlag ist die Antwort." }
        ]
      },
      {
        h2: "Was diese Liste nicht beweist",
        blocks: [
          { p: "Mit widerrufenen Authorities, verbrannter LP und verteilten Wallets muss der Preis nicht steigen. Diese Prüfungen verkleinern die Wege, auf denen das Team dir Geld nehmen kann; Nachfrage erzeugen sie nicht." },
          { p: "Was außerhalb der Chain versprochen wird, sieht man ebenfalls nicht: eine Absprache im Telegram, ein Listing-Plan, die Wallet einer Foundation. Nichts davon steht on-chain, nichts davon ist prüfbar." },
          { p: "Und die Prüfung ist immer zu spät: Der Ersteller kann die Authority heute Abend aufgeben oder morgen früh verkaufen. Was du prüfst, ist ein Zustand, und Zustände ändern sich." },
          { warn: "Dieser Guide entscheidet nicht für dich. Das Ergebnis sagt dir, was du in welcher Größe eingehst; die Entscheidung bleibt deine." }
        ]
      }
    ],
    howto: {
      name: "Solana-Rug-Pull-Check in fünf Minuten",
      description: "Von den Authorities über LP und Wallets bis zur Frage, ob der Verkauf funktioniert — und dem Restrisiko als Zahl.",
      totalTime: "PT5M",
      steps: [
        { name: "Lies beide Authorities des Mints", text: "Öffne das Mint im Explorer und prüfe, ob Mint- und Freeze-Authority widerrufen sind. Steht eine davon, ist das Risiko groß." },
        { name: "Finde den Pool, in dem gehandelt wird", text: "Bei mehreren Pools zählt der mit dem größten Volumen. Oft ist nur der kleine Pool mit verbrannter LP — ein häufiger Irrtum." },
        { name: "Prüfe Burn oder Sperre der LP", text: "Vergleiche Supply des LP-Tokens mit dem Saldo der Burn-Adresse; bei einer Sperre lies das Enddatum und ob eine vorzeitige Freigabe möglich ist." },
        { name: "Sieh die größten Wallets und die frühe Position", text: "Summiere die zehn größten und schätze, wie viel noch bei Käufern des ersten Slots liegt: Das ist die Verkaufswand über dir." },
        { name: "Simuliere den Verkauf", text: "Prüfe vor dem Kauf, ob verkauft werden kann. Scheitert die Simulation an Hook, Gebühr oder Freeze, fällt der Token raus." },
        { name: "Notiere das Restrisiko und die Größe", text: "Schreib auf, was bleibt (frühe Position, dünner Pool, Saldo des Erstellers), und steige nur mit einer Größe ein, deren Totalverlust du verkraftest." }
      ]
    },
    toolsHead: "Vier kostenlose Ansichten für dieselbe Prüfung",
    toolsIntro: "Dieselben Checks mit öffentlichen Daten, ohne Wallet und ohne Registrierung, direkt in AutoCat.",
    tools: [
      ["RugCheck-Panel", "Mint- und Freeze-Authority, LP-Status und Konzentration auf einem Bildschirm.", "/#scanPanel"],
      ["Bundle-Röntgen", "Gruppiert die frühen Käufe nach Herkunft und Slot und rechnet den noch nicht verkauften Anteil.", "/#bubblePanel"],
      ["Verkaufs-Impact-Simulator", "Welchen Durchschnittspreis und welche Kosten dein Verkauf im aktuellen Pool hätte.", "/#whale-cluster"],
      ["8-Punkte-Gate", "Authorities, LP, Größen und Ausstieg in der Reihenfolge, in der sie zählen.", "/#scanPanel"]
    ],
    faq: [
      ["Wie erkenne ich, ob eine Solana-Memecoin ein Rug Pull ist?", "In dieser Reihenfolge: ob Mint- und Freeze-Authority widerrufen sind, ob die LP des Pools mit dem größten Volumen verbrannt oder gesperrt ist, wie viel Supply noch bei den frühen Käufern liegt, und ob der Verkauf simulierbar ist. Alles mit kostenlosen öffentlichen Daten; das RugCheck-Panel von AutoCat zeigt dieselben Felder zusammen."],
      ["Ist ein Token mit verbrannter LP sicher?", "Nein. Ein LP-Burn verhindert nur einen der fünf Wege, nämlich das Abziehen der Liquidität. Steht die Mint-Authority noch, lässt sich Supply nachprägen und gegen den Pool verkaufen; steht die Freeze-Authority noch, kann dein Konto eingefroren werden; hält jemand die frühe Position, kann er jederzeit verkaufen. Der LP-Burn ist der billigste Check, nicht der einzige."],
      ["Sind viele Wallets ein Zeichen für Sicherheit?", "Nein. Wallets lassen sich umsonst erstellen, deshalb ist die Wallet-Zahl die am leichtesten aufblasbare Zahl. Entscheidend sind die Summe der größten Wallets und der Zeitpunkt ihres Kaufs. Zehn Wallets aus derselben Funding-Adresse sind eine Hand, auch wenn der Zähler zehn sagt."],
      ["Warum kann ich einen Token kaufen, aber nicht verkaufen?", "Meist durch eine Token-2022-Erweiterung, die nur Transfers an bestimmte Adressen erlaubt, durch eine extrem hohe Transfer-Gebühr oder durch eine Freeze-Authority, die das Konto kurz vor dem Verkauf einfriert. Eine Verkaufssimulation vor dem Kauf deckt das in den meisten Fällen auf."]
    ]
  },

  /* ======================= DE — bundle wallets ======================= */
  {
    lang: "de",
    slug: "solana-bundle-wallet-check",
    title: "Bundle-Wallets auf Solana erkennen: gleicher Slot, gleiche Quelle",
    desc: "Wie du Bundle-Wallets eines Solana-Launches mit öffentlichen Daten findest: gleicher Slot, gleicher Gebührenzahler, gleiche Beträge und der Anteil, der noch nicht verkauft ist.",
    keywords: "bundle wallets solana, bundle erkennen, sniper solana, erster slot launch, funding trace solana, memecoin bundle prüfen",
    eyebrow: "Guide 02 · Launch-Analyse",
    h1: "Bundle-Wallets in einem Solana-Launch erkennen",
    lede: "Ein Bundle ist ein Launch-Team, das eine große Position auf mehrere Wallets verteilt. Es ist nicht illegal und nicht automatisch ein Betrug, und im Chart ist es fast unsichtbar. Dieser Guide ordnet die vier Signale, die es verraten, in der Reihenfolge, in der sie auftreten — und sagt zu jedem, was es beweist und was nicht.",
    badges: ["4 Signale", "176 Tools · kostenlos", "Öffentliche Daten", "Keine Wallet"],
    quick: {
      head: "Wenn du nur eines prüfst, prüfe, wer die Gebühr bezahlt hat",
      lines: [
        "<b>Bundle</b> heißt: ein Kauf auf mehrere Wallets verteilt, sodass die Holder-Liste gesund aussieht, während eine Hand die Supply hält.",
        "<b>Sniper</b> ist der Ersteinkauf eines Bots. Das ist normal, und ein Bundle ist dieselbe Idee in größerem Maßstab.",
        "<b>Die stärkste Spur</b> ist der Zahler: Die erste Gebühr all dieser Wallets kam aus derselben Adresse.",
        "<b>Am Ende zählt</b> nicht, wie viele Wallets es sind, sondern wie viel dieser Position noch unverkauft ist und wie tief der Pool ist, der sie aufnehmen muss."
      ]
    },
    sections: [
      {
        h2: "Was ein Bundle ist und was nicht",
        blocks: [
          { p: "Ein Launch auf Solana erstellt Mint und Liquidität fast gleichzeitig. Wer diese Transaktion früher sieht als andere, kann im ersten Slot kaufen, und wer den Launch kontrolliert, kann es aus mehreren Wallets gleichzeitig tun. Das ist ein Bundle: keine Sicherheitslücke, sondern eine verteilte Position." },
          { table: {
            head: ["Was du siehst", "Was es meist ist", "Was es nicht beweist"],
            rows: [
              ["20 Wallets kaufen im selben Slot", "Ein Bot oder ein koordiniertes Bundle", "Wer dahintersteht und was er vorhat"],
              ["Alle zahlten die Gebühr aus einer Adresse", "Eine Person hat den Launch bezahlt", "Dass sie verkaufen wird"],
              ["Alle kauften exakt dieselbe Menge", "Programmierter Kauf aus einem Skript", "Dass es keine weiteren Hände außerhalb der Gruppe gibt"],
              ["Mehrere Wallets verkaufen gleichzeitig", "Die Gruppe steigt aus", "Ob der Preis weiter fällt"]
            ]
          } },
          { p: "Die Unterscheidung ist wichtig, weil das Bundle selbst nicht das Problem ist: Das Problem sind die Größe der verbleibenden Position und die Tiefe des Pools, der sie beim Ausstieg aufnehmen muss." }
        ]
      },
      {
        h2: "Signal 1: derselbe Slot und derselbe Zahler",
        blocks: [
          { p: "Der erste Slot ist das kürzeste Fenster und ohne Vorbereitung kaum erreichbar. Wenn zwanzig Wallets in diesem Slot gekauft haben, war das kein Zufall, sondern ein Skript, ein Bot oder die API eines Launchpads." },
          { p: "Die zweite Hälfte des Signals ist sauberer: Jede neue Wallet braucht Lamports für ihre erste Gebühr, und diese erste Zahlung ist on-chain sichtbar. Haben zehn Wallets ihr erstes SOL aus derselben Adresse erhalten, sind sie eine Person — auch wenn sie zehn Namen tragen." },
          { ul: [
            "<b>Gleicher Slot</b> — Käufe im Block des Launches, nicht im nächsten.",
            "<b>Gleicher Gebührenzahler</b> — die erste Fee jeder Wallet kommt aus derselben Adresse.",
            "<b>Gleiche Minute</b> — mehrere Wallets in weniger als einer Minute erstellt und finanziert."
          ] },
          { note: "Ein Merkmal allein ist ein Hinweis; zwei dieser drei zusammen sind eine belastbare Schlussfolgerung. Das dritte bestätigt sie fast immer." }
        ]
      },
      {
        h2: "Signal 2: gleiche Mengen und gemeinsame Bewegungen",
        blocks: [
          { p: "Ein Mensch kauft runde und je nach Tag unterschiedliche Mengen. Ein Skript kauft in jeder Wallet dieselbe Menge, weil die Menge aus einer Variablen kommt. Haben fünf Wallets exakt dieselbe Token-Zahl mit sechs Nachkommastellen, war es ein programmierter Kauf." },
          { p: "Danach kommen die Bewegungen. Wallets einer Gruppe verkaufen oft im selben Fenster oder transferieren untereinander, bevor sie an eine Börse gehen. Dieses Muster ist schwerer zu verstecken als der Ersteinkauf." },
          { ol: [
            "Sortiere die Holder nach Menge und suche Gruppen mit identischen Zahlen.",
            "Prüfe, ob diese Wallets untereinander oder an dieselbe Einzahlungsadresse transferiert haben.",
            "Vergleiche die Ausstiegszeiten: Verkäufe im selben Block sind eine Gruppe, kein Zufall."
          ] }
        ]
      },
      {
        h2: "Signal 3: wie viel bleibt und welcher Pool es aufnehmen muss",
        blocks: [
          { p: "Die nützliche Frage ist nicht, wie viele Wallets im Bundle sind, sondern wie viele Token der Gruppe noch unverkauft sind und welchen Anteil der Supply sie ausmachen. Eine Gruppe, die die Hälfte verkauft hat, ist ein viel kleineres Risiko als eine unberührte." },
          { p: "Die zweite Zahl ist die Pool-Tiefe. Ist die verbleibende Position 15 % der Supply und der Pool hält ein paar tausend Dollar, ist dieser Verkauf keine Korrektur, sondern das Ende des Charts. Der Verkaufs-Impact-Simulator stellt beide Zahlen nebeneinander." },
          { warn: "Eine große Position in einem tiefen Pool ist ein beherrschbares Risiko; eine mittlere Position in einem dünnen Pool ist es nicht. Sieh beide Zahlen, nie nur eine." }
        ]
      },
      {
        h2: "Was die Erkennung nicht beweist",
        blocks: [
          { p: "Ein Bundle zu finden beweist keinen Betrugsplan. Viele Teams kaufen beim Launch, weil es ihr Projekt ist — und sagen es offen. Die Erkennung sagt, wie viel Supply in wenigen Händen liegt und wann sie auf den Markt kommen kann." },
          { p: "Sie beweist auch das Gegenteil nicht: Findest du kein Bundle, heißt das nicht, dass keines existiert. Ein vorsichtiger Operateur nutzt verschiedene Zahler, verschiedene Mengen und wartet ein paar Minuten. Fehlende Signale senken die Zuversicht ins Risiko, sie machen es nicht null." },
          { p: "Und über Mint-Authorities oder die LP sagt sie nichts. Das sind andere Prüfungen, und die der Authorities ist die schnellere: zwei Felder, fertig." }
        ]
      }
    ],
    howto: {
      name: "Bundle-Wallets in fünf Minuten finden",
      description: "Vom Kauf im ersten Slot über den Gebührenzahler bis zur Größe der verbleibenden Position.",
      totalTime: "PT5M",
      steps: [
        { name: "Sortiere die Käufe nach Slot", text: "Finde den Slot des ersten Trades und zähle, wie viele Wallets darin gekauft haben. Mehr als zehn sind ein starkes Signal für einen koordinierten Kauf." },
        { name: "Prüfe, wer die erste Gebühr bezahlt hat", text: "Öffne in jeder verdächtigen Wallet die erste Transaktion und lies, wer sie finanziert hat. Dieselbe Adresse bei mehreren Wallets macht daraus eine Hand." },
        { name: "Vergleiche die Mengen", text: "Identische Mengen mit denselben Nachkommastellen deuten auf ein Skript. Notiere, welchen Anteil der Supply sie zusammen halten." },
        { name: "Ziehe das Verkaufte ab", text: "Zähle die Verkäufe der Gruppe seit dem Launch. Die verbleibende Position ist das echte Risiko, nicht die ursprüngliche." },
        { name: "Messe den Pool, der sie aufnehmen muss", text: "Vergleiche diese Position mit der Liquidität des Hauptpools. Entspricht der Verkauf einem großen Teil des Pools, ist das Risiko ein Preisrisiko, kein Vertragsrisiko." },
        { name: "Größe wählen oder auslassen", text: "Mit der Zahl vor Augen: eine Größe wählen, die diesen Verkauf verkraftet, oder einen anderen Token suchen. Niemandes Absicht muss man dafür erraten." }
      ]
    },
    toolsHead: "Den ersten Slot kostenlos lesen",
    toolsIntro: "Vier Ansichten von AutoCat beantworten die Bundle-Frage mit öffentlichen Daten, ohne Wallet und ohne Registrierung.",
    tools: [
      ["Bundle-Röntgen", "Gruppiert die frühen Käufer nach Slot und Finanzierer und zeigt den verbleibenden Anteil der Gruppe.", "/#bubblePanel"],
      ["Funding-Trace", "Geht vom ersten Gebührenzahler bis zur Adresse, die die Wallet erstellt hat, zurück.", "/#scanPanel"],
      ["Cluster-Karte", "Zeichnet die Verbindungen zwischen den größten Wallets, sodass ein Ring auf einen Blick sichtbar wird.", "/#whale-cluster"],
      ["Impact-Simulator", "Rechnet aus, was der Anteil der Gruppe kostet, wenn er in einem Verkauf herausgeht.", "/#whale-cluster"]
    ],
    faq: [
      ["Wie finde ich die Bundle-Wallets eines Solana-Tokens?", "Drei Dinge zusammen lesen: Wallets, die im Slot des ersten Trades gekauft haben; Wallets, deren erste Gebühr aus derselben Adresse bezahlt wurde; Wallets mit identischen Kaufmengen. Zwei von drei reichen für eine Schlussfolgerung, eines allein bleibt ein Hinweis."],
      ["Ist ein Bundle illegal?", "Nein. Zu kaufen, sobald Liquidität existiert, ist übliche Marktpraxis und von den meisten Launchpads erlaubt. Problematisch ist die private API eines Launchpads, mit der man die Mint-Adresse vorab erfährt — das betrifft den Betreiber und die Plattform. Für Anleger ist nicht die Legalität die Frage, sondern die Exposure."],
      ["Sollte ich einen Token meiden, dessen Bundle noch einen Anteil hält?", "Es gibt keine einzige Antwort, es gibt eine Zahl. Ein verbleibender Anteil von 5 %, den der Pool aufnimmt, ist vertretbar; 20 % in einem dünnen Pool zerlegen den Chart. Der richtige Reflex ist, diesen Anteil vor dem Kauf in den Impact-Simulator zu geben."],
      ["Sind viele Linien auf einer Cluster-Karte ein schlechtes Zeichen?", "Nein. Börsen-Wallets, Bridges und Launch-Tools verbinden Tausende nicht zusammenhängende Wallets, deshalb sammeln sich Linien. Entscheidend sind Wallets, die durch direkte Transfers verbunden sind, die im selben Moment denselben Betrag erhielten und die im selben Slot gekauft haben. Sieh die Art der Linie an, nicht ihre Zahl."]
    ]
  },

  /* ======================= PT — rug pull ======================= */
  {
    lang: "pt",
    slug: "solana-rugpull-check",
    title: "Como verificar rug pull na Solana antes de comprar",
    desc: "As checagens que separam uma memecoin Solana de um rug pull: autoridade de mint e de freeze, LP queimada ou travada, concentração e se dá para vender.",
    keywords: "verificar rug pull solana, como saber se é rug pull, memecoin solana, autoridade de mint, autoridade de congelamento, lp queimada, checar token solana",
    eyebrow: "Guia 01 · Checagem antes da compra",
    h1: "Essa memecoin da Solana é um rug pull? Como verificar",
    lede: "Rug pull não é um evento único, é um conjunto de golpes diferentes: puxar a liquidez, cunhar supply novo com a autoridade de mint, congelar carteiras para ninguém vender, ou um insider despejando a posição aos poucos. Cada um deixa um rastro diferente na blockchain, e é por isso que a checagem precisa de ordem. Este guia mostra essa ordem e, em cada passo, o que ele prova e o que não prova.",
    badges: ["7 checagens", "176 ferramentas · grátis", "Dados públicos", "Sem carteira"],
    quick: {
      head: "Se olhar só uma coisa, olhe as duas autoridades",
      lines: [
        "<b>Rug pull</b> tem vários formatos: liquidez puxada, cunhagem infinita, contas congeladas e despejo de insiders. Cada um se confere em um lugar diferente.",
        "<b>Primeiro</b> veja a autoridade de mint e a de freeze. Se qualquer uma estiver ativa, o time ainda pode mexer no supply ou travar a sua carteira.",
        "<b>Depois</b> olhe o LP: queimado e travado são promessas diferentes, e no travado a data de liberação é tudo.",
        "<b>Por último</b> confirme que dá para vender. Comprar quase sempre funciona; a simulação de venda é o único teste honesto."
      ]
    },
    sections: [
      {
        h2: "Rug pull não é um evento só",
        blocks: [
          { p: "Quem viveu um rug lembra de uma imagem só: o gráfico cai na vertical e a liquidez desaparece. Na prática são cinco métodos, e cada um deixa um rastro diferente no Explorer." },
          { ul: [
            "<b>Puxada de liquidez</b> — a carteira que detém o LP retira o pool. É o mais antigo; com o LP queimado, esse caminho fecha.",
            "<b>Cunhagem infinita</b> — a autoridade de mint continua ativa e o time cria tokens novos para vender no pool. Funciona mesmo com o LP queimado.",
            "<b>Congelamento de contas</b> — a autoridade de freeze trava a sua conta para você não vender. É o risco mais subestimado do Token-2022.",
            "<b>Venda bloqueada (honeypot)</b> — um transfer hook ou uma taxa abusiva faz só a venda falhar. Você descobre depois de comprar.",
            "<b>Despejo de insiders</b> — sem nenhuma manipulação técnica, o supply inicial está na mão de poucos e eles vendem quando o gráfico sobe."
          ] },
          { p: "Sem separar esses cinco, a checagem termina no lugar errado. É comum ver gente concluir que um token é seguro porque o LP foi queimado, quando a autoridade de mint continuava ativa e o supply podia dobrar no dia seguinte." },
          { note: "A checklist não zera o risco, ela transforma risco em número. A cada item conferido você não fica mais seguro por mágica: você passa a saber o que está aceitando." }
        ]
      },
      {
        h2: "Checagem 1 — autoridade de mint e de freeze",
        blocks: [
          { p: "Ao abrir a conta de mint aparecem duas permissões. A autoridade de mint pode criar novos tokens; a de freeze pode congelar o saldo de qualquer conta. As duas precisam estar revogadas para o token ficar na linha de base." },
          { p: "A conferência é direta: abra o endereço do mint no Explorer e leia o campo authority. O painel RugCheck do AutoCat mostra os mesmos valores em forma de selo, mas o original é a conta de mint — quando houver dúvida, vale o Explorer." },
          { table: {
            head: ["Estado das autoridades", "O que o time ainda pode fazer", "Leitura"],
            rows: [
              ["As duas revogadas", "Nada sobre supply ou contas", "Linha de base ok"],
              ["Só mint ativa", "Criar tokens e vender no pool", "Risco alto — evite ou reduza muito"],
              ["Só freeze ativa", "Congelar contas e impedir venda", "Risco alto — pior no Token-2022"],
              ["As duas ativas", "As duas coisas", "Sem motivo para entrar sem conferir"]
            ]
          } },
          { p: "Token-2022 acrescenta extensões que funcionam à parte das autoridades: taxa de transferência, delegate permanente e transfer hook. Cada uma muda o que o token pode fazer com o seu saldo, e o <a href=\"/guides/token-2022-freeze-authority-risks.html\">guia de permissões do Token-2022</a> explica uma por uma." }
        ]
      },
      {
        h2: "Checagem 2 — liquidez e LP",
        blocks: [
          { p: "Antes de olhar o LP, encontre o pool onde a negociação realmente acontece. Se o token tem três pools, o que vale é o de maior volume; é comum o LP só do pool pequeno estar queimado." },
          { ul: [
            "<b>Queimado (burn)</b> — o LP foi enviado para o endereço de queima e ninguém consegue retirar o pool. Dá para conferir comparando o supply do LP com o saldo do endereço de queima.",
            "<b>Travado (lock)</b> — um programa de lock guarda o LP e devolve na data marcada. Leia a data e se existe saída antecipada.",
            "<b>Na carteira de alguém</b> — nenhuma garantia. Aquela carteira pode retirar o pool a qualquer momento."
          ] },
          { p: "Um detalhe que passa batido: a autoridade de mint do próprio LP. Se o supply do LP foi queimado mas a autoridade continua ativa, ainda é possível cunhar LP novo. LP queimado com autoridade viva é a combinação que faz um pool parecer seguro." },
          { p: "O passo a passo de burn e lock está no <a href=\"/guides/solana-lp-burn-vs-lock-check.html\">guia de LP queimada versus travada</a>." }
        ]
      },
      {
        h2: "Checagem 3 — distribuição e a fatia dos insiders",
        blocks: [
          { p: "Número de holders não mede segurança. Uma carteira pode ter 30% do supply e o token ter milhares de holders. O que importa é a soma das maiores carteiras e quando elas compraram." },
          { p: "Olhe em especial o que os compradores do primeiro slot ainda seguram. Esse saldo pertence a quem pagou muito menos que você, e quando ele sai, o seu dinheiro financia a saída." },
          { ul: [
            "<b>Soma das dez maiores carteiras</b> acima de 25% do supply: quem aperta o botão de venda define o preço.",
            "<b>Carteiras com a mesma origem de fundos</b> contam como uma só mão. O guia de bundle mostra como agrupar.",
            "<b>O saldo da carteira do deployer</b> é o indicador mais honesto: se ele ainda tem tokens, ainda não vendeu."
          ] },
          { p: "O raio-X de bundle e o mapa de clusters do AutoCat agrupam essas carteiras por origem de fundos e slot. Às vezes uma imagem responde mais rápido que uma tabela — e às vezes exagera, por isso vale olhar as duas." }
        ]
      },
      {
        h2: "Checagem 4 — antes de tudo, dá para vender?",
        blocks: [
          { p: "A parte mais cruel de um rug não é o preço, é a saída. Existem tokens em que a compra passa sem problema e a venda simplesmente falha. Nesse caso a cotação não significa nada." },
          { p: "Quase sempre são três causas: um transfer hook que só permite envio para endereços específicos, uma taxa de transferência absurda, ou a autoridade de freeze travando a conta no momento da venda." },
          { ol: [
            "Rode a simulação de venda e veja se a transação realmente passa.",
            "Leia as extensões do Token-2022: transfer hook e taxas de transferência.",
            "Se a autoridade de freeze estiver ativa, assuma que o token pode ficar invendável a qualquer momento.",
            "Faça um ciclo pequeno de compra e venda e anote a taxa e o slippage que pagou."
          ] },
          { warn: "Se a simulação de venda falha antes da compra, o token não entra na lista. Por melhor que o gráfico pareça, a falha já é a resposta." }
        ]
      },
      {
        h2: "O que a checklist não prova",
        blocks: [
          { p: "Autoridades revogadas, LP queimado e holders espalhados não fazem o preço subir. Essas checagens só reduzem os caminhos pelos quais o time pode tirar o seu dinheiro." },
          { p: "Acordos fora da cadeia também não aparecem. Uma promessa no Telegram, um plano de listagem, a carteira de uma fundação: nada disso está on-chain e não há como conferir." },
          { p: "E a checagem envelhece. O deployer pode revogar a autoridade hoje à noite e despejar supply amanhã de manhã. O que você leu é o estado daquele minuto, e estado muda." },
          { warn: "Este texto não decide compra nem venda por você. Ele mostra o que você está aceitando; a decisão continua sendo de quem assina a transação." }
        ]
      }
    ],
    howto: {
      name: "Rug pull na Solana: a sequência de checagem em 5 minutos",
      description: "Comece pelas autoridades, siga para o LP, depois para a distribuição e termine na simulação de venda, anotando o risco que sobra.",
      totalTime: "PT5M",
      steps: [
        { name: "Leia as duas autoridades do mint", text: "Abra o endereço do mint no Explorer e confira se mint e freeze estão revogadas. Qualquer uma ativa deixa um risco grande na mesa." },
        { name: "Encontre o pool que negocia", text: "Com vários pools, use o de maior volume como referência. O LP só do pool pequeno estar queimado é um clássico." },
        { name: "Confira burn e lock do LP", text: "Compare o supply do LP com o saldo do endereço de queima; se for lock, leia a data de liberação e a possibilidade de saída antecipada." },
        { name: "Olhe as maiores carteiras e o supply inicial", text: "Veja a soma das dez maiores e o saldo dos compradores do começo. Esse saldo é a parede de venda acima do preço." },
        { name: "Simule a venda, não a compra", text: "Rode a venda no tamanho que você pretende usar. Hook, taxa ou freeze que impedem a saída eliminam o token independentemente do preço." },
        { name: "Anote o risco que sobra e defina o tamanho", text: "Liste o que restou — insider, pool raso, saldo do deployer — e entre apenas com um tamanho que você aguenta perder inteiro." }
      ]
    },
    toolsHead: "Quatro telas gratuitas para conferir",
    toolsIntro: "Sem carteira e sem cadastro, as mesmas checagens ficam em um só lugar no AutoCat, com a fonte de cada número impressa.",
    tools: [
      ["Painel RugCheck", "Autoridades de mint e freeze, estado do LP e concentração em uma tela só.", "/#scanPanel"],
      ["Raio-X de bundle", "Agrupa os primeiros compradores por origem de fundos e slot e calcula o supply que ainda está na mão.", "/#bubblePanel"],
      ["Simulador de impacto de venda", "Mostra o preço médio e o custo que a sua venda receberia do pool de verdade.", "/#whale-cluster"],
      ["Gate de 8 pontos", "Permissões, liquidez, supply e saída, conferidos na ordem antes de qualquer entrada.", "/#scanPanel"]
    ],
    faq: [
      ["Como saber se um token da Solana é um rug pull?", "Siga uma ordem. Primeiro, se as autoridades de mint e de freeze estão revogadas. Depois, se o LP do pool que realmente negocia foi queimado ou travado e até quando. Em seguida, quanto do supply está nas maiores carteiras e nos compradores do primeiro slot. Por fim, se a venda passa de verdade. Tudo isso sai de dados públicos gratuitos, e o AutoCat junta os quatro em uma tela."],
      ["Se a LP foi queimada, o token é seguro?", "Não. Queimar o LP bloqueia só a puxada de liquidez. Com a autoridade de mint ativa dá para criar tokens e vender no pool; com o freeze ativo dá para congelar a sua conta; e um insider com supply na mão pode despejar a qualquer momento. O LP é um item da lista, e o mais barato de conferir."],
      ["Muitos holders significam segurança?", "Não. Criar carteira na Solana é gratuito, então o número de holders é a métrica mais fácil de inflar. O que vale é a soma das maiores carteiras e quando elas compraram. Várias carteiras financiadas pela mesma origem aumentam a contagem sem dividir o risco."],
      ["Por que eu consigo comprar e não consigo vender?", "Na maioria dos casos, por um transfer hook ou uma taxa de transferência do Token-2022, ou pela autoridade de freeze. O hook pode permitir envio apenas para endereços escolhidos, e o freeze pode travar a conta exatamente na hora da venda. Rodar a simulação de venda antes da compra mostra isso quase sempre."]
    ]
  },

  /* ======================= PT — bundle wallets ======================= */
  {
    lang: "pt",
    slug: "solana-bundle-wallet-check",
    title: "Carteiras bundle na Solana: como identificar no lançamento",
    desc: "Primeiro slot, mesma origem de fundos, valores iguais, saldo ainda na mão: quatro sinais para achar carteiras bundle na Solana com dados públicos gratuitos.",
    keywords: "carteiras bundle solana, bundle check, carteira sniper solana, lançamento memecoin, rastro de fundos solana, como detectar bundle",
    eyebrow: "Guia 02 · Análise de lançamento",
    h1: "Carteiras bundle na Solana: como identificar",
    lede: "Bundle é quando o time do lançamento divide um lote grande entre várias carteiras. Não é ilegal, não é sempre golpe, e quase não aparece no gráfico. Este guia mostra os quatro sinais na ordem em que aparecem, o que cada um prova, e o que nenhum deles prova.",
    badges: ["4 sinais", "176 ferramentas · grátis", "Dados públicos", "Sem carteira"],
    quick: {
      head: "Se olhar só uma coisa, veja quem pagou a taxa",
      lines: [
        "<b>Bundle</b> é supply dividido entre carteiras que nasceram juntas. O gráfico não mostra, porque cada carteira parece um comprador.",
        "<b>O sinal mais forte</b> é a origem do primeiro SOL: carteiras que receberam a taxa de gas do mesmo endereço são uma mão só.",
        "<b>O segundo</b> é o slot de compra: quem comprou na mesma janela em que a liquidez nasceu não chegou de paraquedas.",
        "<b>O que decide</b> é o saldo que sobrou. Um bundle que já vendeu é histórico; um bundle com 20% do supply é uma parede."
      ]
    },
    sections: [
      {
        h2: "O que é um bundle, sem drama",
        blocks: [
          { p: "Quando a liquidez nasce em um pool, alguém está na frente da fila. Em muitos lançamentos é o próprio time, comprando em várias carteiras na mesma transação ou nos primeiros segundos, antes de qualquer comprador de fora."
          },
          { p: "Isso tem usos legítimos: travar parte do supply, criar profundidade inicial, evitar que um sniping bot leve tudo. O problema aparece depois, quando o mesmo bundle segura uma fatia grande e vende na primeira alta." },
          { note: "Bundle é estrutura, não veredito. A pergunta útil não é se existe, é quanto ainda está na mão e a que preço saiu." }
        ]
      },
      {
        h2: "Sinal 1 — o slot em que o token nasceu",
        blocks: [
          { p: "Na Solana, transações do mesmo slot acontecem no mesmo instante. Se vinte carteiras compraram no slot em que o pool foi criado, não foi coincidência: foi uma transação composta ou uma fila preparada." },
          { p: "Como conferir: abra o token no Explorer, ordene as transações pelo slot e veja quantas compras aparecem no primeiro. O raio-X de bundle do AutoCat faz essa divisão e mostra o supply que ficou com esse grupo." }
        ]
      },
      {
        h2: "Sinal 2 — de onde veio o primeiro SOL",
        blocks: [
          { p: "Toda carteira nova precisa de SOL para pagar taxa de conta e de transação. Quem pagou essa primeira taxa é o elo mais forte entre duas carteiras: raramente alguém financia vinte carteiras por acaso." },
          { p: "O rastro vai do endereço que pagou a taxa até a carteira criada. Se cinco carteiras que compraram no primeiro slot foram criadas pelo mesmo pagador, você tem uma mão, não cinco compradores." },
          { ul: [
            "<b>Mesmo pagador</b> — o sinal mais direto; vale mesmo que as carteiras comprem em slots diferentes.",
            "<b>Mesma exchange</b> — mais fraco: corretoras pagam taxas de milhares de usuários, então isso sozinho não une ninguém.",
            "<b>Transferência entre carteiras</b> — indica relação, mas pode ser OTC, pagamento de serviço ou devolução."
          ] }
        ]
      },
      {
        h2: "Sinal 3 — valores quase idênticos",
        blocks: [
          { p: "Bundles feitos por script compram valores redondos e parecidos: dez carteiras com 0,5 SOL, ou com a mesma quantidade de tokens. Origens diferentes com tamanhos idênticos no mesmo minuto são um padrão difícil de explicar de outra forma." },
          { p: "Isso é indício, não prova. Um lançamento popular pode ter compras parecidas por sorte, e um bundle cuidadoso varia os valores justamente para não aparecer. Use como reforço dos outros sinais, nunca sozinho." }
        ]
      },
      {
        h2: "Sinal 4 — quanto ainda está na mão",
        blocks: [
          { p: "O sinal mais importante é o saldo atual do grupo. Um bundle que comprou 30% do supply e já vendeu tudo é história; um que ainda segura 18% é a oferta que vai cair no seu lucro." },
          { p: "Traduza para dinheiro antes de decidir: rode o simulador de impacto de venda no tamanho do grupo e veja quanto o preço cai. É a diferença entre 18% ser um número e 18% ser metade do seu ganho." },
          { warn: "A pergunta certa não é se o bundle é grande, é se ele está acima do preço que você pagou. Bundle que já saiu não ameaça; bundle que ainda tem supply, sim." }
        ]
      },
      {
        h2: "O que esses sinais não provam",
        blocks: [
          { p: "Nenhum deles prova intenção. Várias carteiras com o mesmo financiador podem ser um fundo legítimo, um airdrop ou uma mesa de mercado — e uma distribuição limpa pode ser uma pessoa usando carteiras novas e nunca reaproveitando as antigas." },
          { p: "Também não há como ver o que foi combinado fora da cadeia. Um acordo de não vender por trinta dias pode existir e não estar em lugar nenhum; um plano de vender na primeira alta também." },
          { p: "O que esses sinais dão é uma estimativa de exposição: quanto do supply pode chegar ao mercado de uma vez, e quanto isso custaria ao preço que você vê agora." }
        ]
      }
    ],
    howto: {
      name: "Encontrar carteiras bundle em um lançamento: passo a passo",
      description: "Do primeiro slot à origem dos fundos, e do saldo restante ao impacto no preço — tudo com dados públicos, sem carteira.",
      totalTime: "PT6M",
      steps: [
        { name: "Copie o mint e abra as transações", text: "Abra o token no Explorer e ordene as transações pelo slot para ver quantas compras existem no slot em que o pool nasceu." },
        { name: "Separe quem comprou no primeiro slot", text: "Liste as carteiras do primeiro slot e as do minuto seguinte. As do primeiro slot são candidatas a bundle; as do segundo são curiosos." },
        { name: "Rastreie quem pagou a primeira taxa", text: "Para cada candidata, veja o endereço que financiou a criação. Um pagador comum une as carteiras em uma única mão." },
        { name: "Compare os tamanhos de compra", text: "Valores idênticos ou redondos no mesmo minuto reforçam o bundle; valores variados nos dois sentidos não eliminam nada." },
        { name: "Some o que ainda está na mão", text: "Calcule quanto do supply o grupo ainda segura. É esse número, não o supply original, que se vira contra você." },
        { name: "Coloque o grupo no simulador", text: "Rode a venda do saldo do grupo no simulador de impacto e leia a queda em reais. Aí a decisão fica fácil." }
      ]
    },
    toolsHead: "As quatro telas do AutoCat",
    toolsIntro: "Mesma pergunta, quatro respostas públicas, sem carteira e sem cadastro.",
    tools: [
      ["Raio-X de bundle", "Agrupa os primeiros compradores por slot e financiador e mostra o supply restante do grupo.", "/#bubblePanel"],
      ["Rastro de fundos", "Vai do primeiro pagador de taxa até a carteira criada, para um cluster virar um grupo com nome.", "/#scanPanel"],
      ["Mapa de clusters", "Desenha as ligações entre as maiores carteiras para um anel aparecer de imediato.", "/#whale-cluster"],
      ["Simulador de impacto", "Calcula quanto o preço cai se a fatia do grupo sair em uma venda só.", "/#whale-cluster"]
    ],
    faq: [
      ["Como achar as carteiras bundle de um token na Solana?", "Leia três coisas juntas: carteiras que compraram no slot do primeiro trade, carteiras cuja primeira taxa veio do mesmo endereço e carteiras com quantidades de compra iguais. Dois desses três já sustentam uma conclusão; um sozinho é só indício."],
      ["Fazer bundle é ilegal?", "Não. Comprar assim que a liquidez existe é prática comum de mercado e permitida por quase todas as launchpads. O que costuma ser problema é a API privada de algumas plataformas usada para descobrir o endereço do mint antes do lançamento — isso é assunto do operador e da plataforma. Para o comprador, a questão não é legalidade, é exposição."],
      ["Devo evitar um token cujo bundle ainda tem saldo?", "Não existe uma resposta única, existe um número. Sobrou 5% do supply e o pool absorve isso: aceitável. Sobrou 20% em um pool raso: o gráfico quebra. O reflexo certo é pôr esse saldo no simulador antes de comprar, não decidir no susto."],
      ["Muitas linhas no mapa significam perigo?", "Não. Carteiras de corretoras, bridges e ferramentas de lançamento ligam milhares de carteiras sem relação, por isso as linhas acumulam. O que importa são carteiras ligadas por transferência direta, que receberam o mesmo valor no mesmo instante e compraram no mesmo slot. Olhe o tipo da linha, não a quantidade."]
    ]
  },
  /* ======================= VI — rug pull ======================= */
  {
    lang: "vi",
    slug: "solana-rugpull-check",
    title: "Cách kiểm tra rug pull trên Solana trước khi mua",
    desc: "Bảy bước kiểm tra để phân biệt một memecoin Solana với một vụ rug pull: quyền mint và đóng băng, LP đã đốt hay khóa, mức tập trung và có bán được không.",
    keywords: "kiểm tra rug pull solana, cách nhận biết rug pull, memecoin solana, quyền mint, quyền đóng băng, lp đã đốt, check token solana",
    eyebrow: "Hướng dẫn 01 · Kiểm tra trước khi mua",
    h1: "Memecoin Solana này có phải rug pull? Cách kiểm tra",
    lede: "Rug pull không phải một sự kiện duy nhất mà là một nhóm cách lừa khác nhau: rút thanh khoản, dùng quyền mint để đúc thêm, đóng băng ví để không ai bán được, hoặc insider xả hàng từ từ. Mỗi cách để lại dấu vết khác nhau trên chuỗi, nên thứ tự kiểm tra rất quan trọng. Bài này đưa ra thứ tự đó và nói rõ mỗi bước chứng minh được gì, không chứng minh được gì.",
    badges: ["7 bước kiểm tra", "176 công cụ · miễn phí", "Dữ liệu công khai", "Không cần ví"],
    quick: {
      head: "Nếu chỉ xem một thứ, hãy xem hai quyền của mint",
      lines: [
        "<b>Rug pull</b> có nhiều dạng: rút thanh khoản, đúc thêm token, đóng băng tài khoản, insider xả hàng. Mỗi dạng phải kiểm ở một chỗ khác nhau.",
        "<b>Đầu tiên</b> xem quyền mint và quyền đóng băng. Chỉ cần một quyền còn mở, đội dự án vẫn có thể thay đổi nguồn cung hoặc khóa ví của bạn.",
        "<b>Tiếp theo</b> xem LP: đốt và khóa là hai lời hứa khác nhau, và với LP khóa thì ngày mở khóa là tất cả.",
        "<b>Cuối cùng</b> xác nhận là bán được. Mua thì gần như luôn được; mô phỏng bán là phép thử trung thực duy nhất."
      ]
    },
    sections: [
      {
        h2: "Rug pull không chỉ có một kiểu",
        blocks: [
          { p: "Ai từng bị rug thường chỉ nhớ một hình ảnh: biểu đồ lao dốc và thanh khoản biến mất. Thực tế có năm cách, và mỗi cách để lại dấu vết riêng trên Explorer." },
          { ul: [
            "<b>Rút thanh khoản</b> — ví đang giữ LP rút toàn bộ pool. Cách lâu đời nhất; nếu LP đã đốt thì đường này đóng lại.",
            "<b>Đúc thêm token</b> — quyền mint còn mở nên đội dự án đúc thêm và bán vào pool. LP đốt vẫn không cứu được trường hợp này.",
            "<b>Đóng băng tài khoản</b> — quyền đóng băng khóa ví của bạn để bạn không bán được. Đây là rủi ro bị xem nhẹ nhất ở Token-2022.",
            "<b>Chặn bán (honeypot)</b> — transfer hook hoặc phí chuyển quá cao khiến chỉ lệnh bán bị lỗi. Bạn chỉ biết sau khi đã mua.",
            "<b>Insider xả hàng</b> — không có thao túng kỹ thuật, nhưng phần lớn nguồn cung nằm trong tay vài người và họ bán khi giá vừa xanh."
          ] },
          { p: "Nếu không tách năm cách này, bạn sẽ kiểm tra sai chỗ. Rất nhiều người kết luận một token an toàn vì LP đã đốt, trong khi quyền mint vẫn mở và nguồn cung có thể tăng gấp đôi ngay hôm sau." },
          { note: "Danh sách kiểm tra không đưa rủi ro về 0, nó biến rủi ro thành con số. Càng kiểm, bạn càng biết mình đang chấp nhận điều gì — chứ không phải tự nhiên an toàn hơn." }
        ]
      },
      {
        h2: "Bước 1 — quyền mint và quyền đóng băng",
        blocks: [
          { p: "Mở tài khoản mint là thấy hai quyền. Quyền mint cho phép tạo thêm token; quyền đóng băng cho phép khóa số dư của bất kỳ ví nào. Cả hai phải ở trạng thái đã thu hồi thì token mới đạt mức cơ bản." },
          { p: "Cách kiểm rất trực tiếp: mở địa chỉ mint trên Explorer và đọc trường authority. Bảng RugCheck của AutoCat hiển thị cùng giá trị dưới dạng nhãn, nhưng bản gốc vẫn là tài khoản mint — khi nghi ngờ thì tin Explorer." },
          { table: {
            head: ["Trạng thái quyền", "Đội dự án còn làm được gì", "Kết luận"],
            rows: [
              ["Cả hai đã thu hồi", "Không đụng được nguồn cung hay tài khoản", "Đạt mức cơ bản"],
              ["Chỉ còn quyền mint", "Đúc thêm token và bán vào pool", "Rủi ro cao — bỏ qua hoặc giảm mạnh"],
              ["Chỉ còn quyền đóng băng", "Khóa ví để chặn bán", "Rủi ro cao — nặng hơn với Token-2022"],
              ["Còn cả hai", "Cả hai việc trên", "Không có lý do vào khi chưa kiểm"]
            ]
          } },
          { p: "Token-2022 thêm các tiện ích chạy độc lập với hai quyền: phí chuyển, delegate vĩnh viễn và transfer hook. Mỗi thứ thay đổi cách token tác động lên số dư của bạn; <a href=\"/guides/token-2022-freeze-authority-risks.html\">bài về quyền của Token-2022</a> giải thích từng loại." }
        ]
      },
      {
        h2: "Bước 2 — thanh khoản và LP",
        blocks: [
          { p: "Trước khi xem LP, hãy tìm đúng pool đang giao dịch. Nếu token có ba pool, pool đáng xem là pool có khối lượng lớn nhất; chuyện chỉ pool nhỏ được đốt LP là rất phổ biến." },
          { ul: [
            "<b>Đốt (burn)</b> — LP được gửi tới địa chỉ đốt nên không ai rút pool được. Kiểm bằng cách so nguồn cung của LP với số dư ở địa chỉ đốt.",
            "<b>Khóa (lock)</b> — một chương trình giữ LP và trả lại đúng ngày. Phải đọc ngày mở khóa và xem có rút sớm được không.",
            "<b>Nằm trong ví ai đó</b> — không có bảo đảm nào. Ví đó có thể rút pool bất cứ lúc nào."
          ] },
          { p: "Một chi tiết dễ bỏ qua: quyền mint của chính LP. Nếu nguồn cung LP đã về 0 nhưng quyền mint còn mở thì vẫn đúc thêm LP được. LP đốt cộng với quyền mint còn sống là kiểu pool được dựng cho trông an toàn." },
          { p: "Quy trình đốt và khóa được viết từng bước trong <a href=\"/guides/solana-lp-burn-vs-lock-check.html\">bài LP đốt hay khóa</a>." }
        ]
      },
      {
        h2: "Bước 3 — phân bố nguồn cung và phần của insider",
        blocks: [
          { p: "Số lượng holder không đo được mức an toàn. Một ví có thể giữ 30% nguồn cung trong khi token có hàng nghìn holder. Điều cần xem là tổng của các ví lớn nhất và thời điểm họ mua." },
          { p: "Đặc biệt chú ý phần mà nhóm mua ở slot đầu còn giữ. Số token đó thuộc về người đã mua rẻ hơn bạn rất nhiều, và khi họ bán, tiền của bạn chính là thanh khoản cho họ thoát." },
          { ul: [
            "<b>Tổng 10 ví lớn nhất</b> vượt 25% nguồn cung: ai bấm nút bán quyết định giá.",
            "<b>Các ví có cùng nguồn tiền</b> phải tính là một tay. Bài về ví bundle chỉ cách gộp.",
            "<b>Số dư ví của người triển khai</b> là chỉ số thành thật nhất: còn token nghĩa là chưa bán."
          ] },
          { p: "Tính năng X-ray bundle và bản đồ cluster của AutoCat gộp các ví này theo nguồn tiền và slot. Có lúc một hình trả lời nhanh hơn bảng số — và cũng có lúc hình phóng đại, nên xem cả hai." }
        ]
      },
      {
        h2: "Bước 4 — trước hết, có bán được không?",
        blocks: [
          { p: "Phần tàn nhẫn nhất của một vụ rug không phải giá mà là lối ra. Có những token mua thì trót lọt còn bán thì giao dịch lỗi liên tục. Khi đó con số trên biểu đồ không còn ý nghĩa." },
          { p: "Nguyên nhân thường là ba: transfer hook chỉ cho gửi tới một số địa chỉ, phí chuyển đặt cao bất thường, hoặc quyền đóng băng khóa ví đúng lúc bạn bán." },
          { ol: [
            "Chạy mô phỏng bán và xem giao dịch có thực sự thành công không.",
            "Đọc danh sách tiện ích Token-2022: transfer hook và phí chuyển.",
            "Nếu quyền đóng băng còn mở, hãy coi như token có thể bị khóa bất cứ lúc nào.",
            "Thử một vòng mua bán nhỏ và ghi lại phí cùng trượt giá đã trả."
          ] },
          { warn: "Token mà mô phỏng bán đã lỗi từ trước khi mua thì không vào danh sách. Biểu đồ đẹp đến đâu cũng không thay đổi được điều đó." }
        ]
      },
      {
        h2: "Những gì danh sách kiểm tra không chứng minh được",
        blocks: [
          { p: "Quyền đã thu hồi, LP đã đốt, holder phân tán — tất cả không làm giá tăng. Những bước này chỉ giảm bớt các con đường để đội dự án lấy tiền của bạn." },
          { p: "Các thỏa thuận ngoài chuỗi cũng không hiện ra. Một lời hứa trên Telegram, kế hoạch lên sàn, ví của quỹ: không thứ nào nằm trên chuỗi và không có cách nào kiểm chứng." },
          { p: "Và kết quả kiểm tra sẽ cũ đi. Người triển khai có thể thu hồi quyền tối nay và xả hàng sáng mai. Bạn đọc trạng thái của phút đó, mà trạng thái thì thay đổi." },
          { warn: "Bài này không quyết định mua hay bán thay bạn. Nó cho bạn biết mình đang chấp nhận điều gì; quyết định vẫn thuộc về người ký giao dịch." }
        ]
      }
    ],
    howto: {
      name: "Kiểm tra rug pull Solana: trình tự 5 phút",
      description: "Bắt đầu từ hai quyền, sang LP, rồi phân bố nguồn cung và kết thúc bằng mô phỏng bán, ghi lại phần rủi ro còn lại.",
      totalTime: "PT5M",
      steps: [
        { name: "Đọc hai quyền của mint", text: "Mở địa chỉ mint trên Explorer và xem quyền mint cùng quyền đóng băng đã thu hồi chưa. Chỉ một quyền còn mở là đã đủ để loại." },
        { name: "Tìm pool đang giao dịch", text: "Với token có nhiều pool, lấy pool có khối lượng lớn nhất làm chuẩn. Chỉ pool nhỏ được đốt LP là kiểu rất hay gặp." },
        { name: "Kiểm đốt và khóa LP", text: "So nguồn cung LP với số dư tại địa chỉ đốt; nếu là khóa thì đọc ngày mở khóa và khả năng rút sớm." },
        { name: "Xem các ví lớn và phần mua sớm", text: "Xem tổng 10 ví lớn và số dư của nhóm mua ở slot đầu. Đó chính là bức tường bán phía trên giá hiện tại." },
        { name: "Mô phỏng bán, không phải mua", text: "Chạy lệnh bán đúng khối lượng bạn định dùng. Hook, phí hay đóng băng chặn bán thì bỏ token bất kể giá." },
        { name: "Ghi phần rủi ro còn lại và chọn khối lượng", text: "Liệt kê những gì còn lại — insider, pool mỏng, số dư của người triển khai — và chỉ vào với khối lượng chấp nhận mất toàn bộ." }
      ]
    },
    toolsHead: "Bốn màn hình miễn phí để kiểm",
    toolsIntro: "Không ví, không đăng ký, cùng dữ liệu công khai, và mỗi con số đều ghi rõ nguồn.",
    tools: [
      ["Bảng RugCheck", "Quyền mint và đóng băng, trạng thái LP và mức tập trung trên một màn hình.", "/#scanPanel"],
      ["X-ray bundle", "Gộp nhóm mua đầu tiên theo nguồn tiền và slot rồi tính lượng cung còn trong tay họ.", "/#bubblePanel"],
      ["Mô phỏng tác động bán", "Cho biết giá trung bình và chi phí mà lệnh bán của bạn thực sự nhận được từ pool.", "/#whale-cluster"],
      ["Cổng 8 bước", "Quyền, thanh khoản, nguồn cung và lối ra, kiểm theo thứ tự trước khi vào lệnh.", "/#scanPanel"]
    ],
    faq: [
      ["Làm sao biết một token Solana là rug pull?", "Đi theo thứ tự. Một là quyền mint và quyền đóng băng đã thu hồi chưa. Hai là LP của pool đang giao dịch đã đốt hay khóa, và khóa đến bao giờ. Ba là bao nhiêu nguồn cung nằm ở các ví lớn và nhóm mua ở slot đầu. Bốn là lệnh bán có thực sự chạy không. Tất cả đều là dữ liệu công khai miễn phí, và AutoCat gộp bốn bước vào một màn hình."],
      ["LP đã đốt thì token có an toàn không?", "Không. Đốt LP chỉ chặn một cách là rút thanh khoản. Quyền mint còn mở thì vẫn đúc thêm và bán vào pool; quyền đóng băng còn mở thì vẫn khóa được ví; insider còn hàng thì vẫn xả được bất cứ lúc nào. LP là một mục trong danh sách, và là mục dễ kiểm nhất."],
      ["Nhiều holder có nghĩa là an toàn?", "Không. Tạo ví trên Solana miễn phí nên số holder là chỉ số dễ làm giả nhất. Điều đáng xem là tổng của các ví lớn nhất và thời điểm họ mua. Nhiều ví được tài trợ từ cùng một nguồn làm tăng số holder mà không chia nhỏ rủi ro."],
      ["Vì sao mua được mà không bán được?", "Phần lớn là do transfer hook hoặc phí chuyển của Token-2022, hoặc do quyền đóng băng. Hook có thể chỉ cho gửi tới địa chỉ do đội dự án chọn, còn quyền đóng băng có thể khóa ví đúng lúc bạn bán. Chạy mô phỏng bán trước khi mua hầu như luôn phát hiện được."]
    ]
  },

  /* ======================= VI — bundle wallets ======================= */
  {
    lang: "vi",
    slug: "solana-bundle-wallet-check",
    title: "Ví bundle trên Solana: cách phát hiện lúc mở bán",
    desc: "Slot đầu tiên, cùng nguồn tiền, số lượng giống nhau, phần còn giữ lại: bốn dấu hiệu nhận diện ví bundle trên Solana bằng dữ liệu công khai miễn phí.",
    keywords: "ví bundle solana, cách phát hiện bundle, ví sniper solana, mở bán memecoin, truy vết nguồn tiền solana, check bundle",
    eyebrow: "Hướng dẫn 02 · Phân tích mở bán",
    h1: "Ví bundle trên Solana: cách phát hiện",
    lede: "Bundle là khi đội dự án chia một lượng lớn token ra nhiều ví. Không phải bất hợp pháp, không phải lúc nào cũng là lừa đảo, và gần như không hiện trên biểu đồ. Bài này xếp bốn dấu hiệu theo thứ tự, nói rõ mỗi dấu hiệu chứng minh điều gì và không chứng minh điều gì.",
    badges: ["4 dấu hiệu", "176 công cụ · miễn phí", "Dữ liệu công khai", "Không cần ví"],
    quick: {
      head: "Nếu chỉ xem một thứ, hãy xem ai đã trả phí",
      lines: [
        "<b>Bundle</b> là nguồn cung chia cho các ví sinh ra cùng lúc. Biểu đồ không thấy vì mỗi ví trông như một người mua riêng.",
        "<b>Dấu hiệu mạnh nhất</b> là nguồn SOL đầu tiên: các ví nhận phí tạo tài khoản từ cùng một địa chỉ là một tay.",
        "<b>Dấu hiệu thứ hai</b> là slot mua: ai mua ngay trong khoảng thời gian thanh khoản vừa được tạo thì không phải người đến sau.",
        "<b>Điều quyết định</b> là phần còn giữ. Bundle đã bán hết chỉ là lịch sử; bundle còn 20% nguồn cung là một bức tường."
      ]
    },
    sections: [
      {
        h2: "Bundle là gì, nói gọn",
        blocks: [
          { p: "Khi thanh khoản vừa vào pool, luôn có người đứng đầu hàng đợi. Ở nhiều dự án đó chính là đội làm token, mua qua nhiều ví trong cùng một giao dịch hoặc trong vài giây đầu, trước bất kỳ người mua bên ngoài nào." },
          { p: "Việc này có mục đích hợp lý: giữ một phần nguồn cung, tạo độ sâu ban đầu, tránh để bot snipe lấy hết. Vấn đề xuất hiện sau đó, khi chính nhóm đó còn giữ phần lớn và bán ở cây nến xanh đầu tiên." },
          { note: "Bundle là cấu trúc, không phải bản án. Câu hỏi hữu ích không phải là có bundle hay không, mà là còn bao nhiêu và đã bán ở giá nào." }
        ]
      },
      {
        h2: "Dấu hiệu 1 — token được tạo ở slot nào",
        blocks: [
          { p: "Trên Solana, các giao dịch trong cùng một slot xảy ra cùng một thời điểm. Nếu hai mươi ví mua ngay ở slot mà pool được tạo, đó không phải trùng hợp: đó là một giao dịch gộp hoặc một hàng đợi được chuẩn bị trước." },
          { p: "Cách kiểm: mở token trên Explorer, sắp giao dịch theo slot và đếm số lệnh mua ở slot đầu. X-ray bundle của AutoCat chia đúng nhóm này và tính phần nguồn cung họ còn giữ." }
        ]
      },
      {
        h2: "Dấu hiệu 2 — SOL đầu tiên đến từ đâu",
        blocks: [
          { p: "Mọi ví mới đều cần SOL để trả phí tạo tài khoản và phí giao dịch. Người trả khoản phí đầu tiên là mối liên kết mạnh nhất giữa hai ví: hiếm khi ai đó tài trợ hai mươi ví một cách tình cờ." },
          { p: "Vết đi từ địa chỉ trả phí tới ví được tạo. Nếu năm ví mua ở slot đầu đều được tạo bởi cùng một người trả phí thì bạn có một tay, không phải năm người mua." },
          { ul: [
            "<b>Cùng người trả phí</b> — dấu hiệu trực tiếp nhất; đúng cả khi các ví mua ở slot khác nhau.",
            "<b>Cùng một sàn</b> — yếu hơn nhiều: sàn trả phí cho hàng nghìn người dùng nên điều này không nối ai với ai.",
            "<b>Chuyển tiền giữa các ví</b> — cho thấy có quan hệ, nhưng có thể là giao dịch OTC, trả tiền dịch vụ hoặc hoàn tiền."
          ] }
        ]
      },
      {
        h2: "Dấu hiệu 3 — số lượng gần như giống hệt",
        blocks: [
          { p: "Bundle chạy bằng script thường mua số tròn và na ná nhau: mười ví cùng 0,5 SOL, hoặc cùng một lượng token. Các nguồn khác nhau nhưng khối lượng giống hệt trong cùng một phút là kiểu khó giải thích bằng cách khác." },
          { p: "Đây là dấu hiệu phụ, không phải bằng chứng. Một dự án đông người có thể tình cờ có các lệnh mua tương tự, và một nhóm cẩn thận sẽ thay đổi khối lượng đúng để không lộ. Dùng nó để củng cố các dấu hiệu khác, đừng dùng một mình." }
        ]
      },
      {
        h2: "Dấu hiệu 4 — còn bao nhiêu trong tay",
        blocks: [
          { p: "Dấu hiệu quan trọng nhất là số dư hiện tại của cả nhóm. Một bundle từng mua 30% nguồn cung và đã bán hết chỉ là quá khứ; một bundle còn giữ 18% chính là nguồn cung sẽ đổ vào lợi nhuận của bạn." },
          { p: "Hãy đổi sang tiền trước khi quyết định: chạy mô phỏng tác động bán với đúng khối lượng của nhóm và xem giá giảm bao nhiêu. Đó là khác biệt giữa 18% là một con số và 18% là một nửa lợi nhuận của bạn." },
          { warn: "Câu hỏi đúng không phải bundle lớn hay nhỏ, mà là nó nằm trên mức giá bạn đã mua hay không. Bundle đã thoát không đe dọa ai; bundle còn hàng thì có." }
        ]
      },
      {
        h2: "Những dấu hiệu này không chứng minh điều gì",
        blocks: [
          { p: "Không dấu hiệu nào chứng minh ý định. Nhiều ví cùng một người tài trợ có thể là quỹ hợp pháp, airdrop hoặc market maker — và một phân bố trông sạch có thể là một người dùng ví mới liên tục và không bao giờ dùng lại ví cũ." },
          { p: "Cũng không có cách nào thấy những gì đã thỏa thuận ngoài chuỗi. Một cam kết không bán trong ba mươi ngày có thể tồn tại mà không nằm ở đâu cả; kế hoạch bán ở cây nến đầu tiên cũng vậy." },
          { p: "Thứ những dấu hiệu này cho bạn là ước lượng mức phơi nhiễm: bao nhiêu nguồn cung có thể đổ ra thị trường cùng lúc, và điều đó tốn bao nhiêu so với mức giá bạn đang thấy." }
        ]
      }
    ],
    howto: {
      name: "Tìm ví bundle trong một dự án mới: từng bước",
      description: "Từ slot đầu tới nguồn tiền, từ phần còn giữ tới tác động lên giá — tất cả bằng dữ liệu công khai, không cần ví.",
      totalTime: "PT6M",
      steps: [
        { name: "Lấy địa chỉ mint và mở giao dịch", text: "Mở token trên Explorer và sắp xếp giao dịch theo slot để đếm số lệnh mua trong slot mà pool được tạo." },
        { name: "Tách nhóm mua ở slot đầu", text: "Lập danh sách ví mua ở slot đầu và ví mua trong phút sau. Nhóm đầu là nghi vấn bundle; nhóm sau là người đến muộn." },
        { name: "Truy người trả phí đầu tiên", text: "Với từng ví nghi vấn, xem địa chỉ đã tài trợ cho việc tạo ví. Một người trả phí chung gộp các ví thành một tay." },
        { name: "So khối lượng mua", text: "Khối lượng giống nhau hoặc số tròn trong cùng một phút củng cố bundle; khối lượng khác nhau không loại trừ được gì." },
        { name: "Cộng phần còn trong tay", text: "Tính xem nhóm còn giữ bao nhiêu phần trăm nguồn cung. Chính con số này, không phải nguồn cung ban đầu, mới quay lại chống bạn." },
        { name: "Đưa nhóm vào mô phỏng", text: "Chạy lệnh bán đúng khối lượng của nhóm trong mô phỏng tác động và đọc mức giảm. Lúc đó quyết định trở nên dễ hơn nhiều." }
      ]
    },
    toolsHead: "Bốn màn hình của AutoCat",
    toolsIntro: "Cùng một câu hỏi, bốn câu trả lời công khai, không ví và không đăng ký.",
    tools: [
      ["X-ray bundle", "Gộp nhóm mua đầu theo slot và người tài trợ, hiển thị phần nguồn cung còn lại của nhóm.", "/#bubblePanel"],
      ["Truy vết nguồn tiền", "Đi từ người trả phí đầu tiên tới ví được tạo để một cụm trở thành nhóm có tên.", "/#scanPanel"],
      ["Bản đồ cluster", "Vẽ liên kết giữa các ví lớn nhất để một vòng tròn lộ ra ngay.", "/#whale-cluster"],
      ["Mô phỏng tác động", "Tính giá giảm bao nhiêu nếu phần của nhóm được bán trong một lệnh.", "/#whale-cluster"]
    ],
    faq: [
      ["Làm sao tìm ví bundle của một token Solana?", "Đọc ba thứ cùng lúc: các ví mua ở slot của lệnh đầu tiên, các ví có khoản phí đầu tiên trả từ cùng một địa chỉ, và các ví có khối lượng mua bằng nhau. Hai trong ba đã đủ để kết luận; một mình thì chỉ là gợi ý."],
      ["Làm bundle có phải là vi phạm pháp luật?", "Không. Mua ngay khi thanh khoản xuất hiện là thực hành thị trường phổ biến và hầu hết launchpad đều cho phép. Vấn đề thường nằm ở API riêng của một số nền tảng bị dùng để biết địa chỉ mint trước khi mở bán — đó là chuyện của bên vận hành và nền tảng. Với người mua, câu hỏi không phải hợp pháp hay không mà là mức phơi nhiễm."],
      ["Có nên tránh token mà bundle còn giữ hàng?", "Không có một câu trả lời duy nhất, chỉ có một con số. Còn 5% nguồn cung và pool hấp thụ được: chấp nhận được. Còn 20% trong pool mỏng: biểu đồ sẽ gãy. Phản xạ đúng là đưa phần đó vào mô phỏng trước khi mua, không phải quyết định theo cảm giác."],
      ["Bản đồ có nhiều đường có nghĩa là nguy hiểm?", "Không. Ví của sàn, bridge và công cụ launch nối hàng nghìn ví không liên quan nên đường sẽ dày lên. Điều quan trọng là các ví nối bằng chuyển tiền trực tiếp, nhận cùng một lượng tiền trong cùng thời điểm và mua ở cùng slot. Hãy xem loại đường, không xem số đường."]
    ]
  },
  /* ======================= TR — rug pull ======================= */
  {
    lang: "tr",
    slug: "solana-rugpull-check",
    title: "Solana rug pull kontrolü: satın almadan önce 7 adım",
    desc: "Bir Solana memecoin'ini rug pull'dan ayıran yedi kontrol: mint ve dondurma yetkisi, LP yakımı veya kilidi, sahiplik dağılımı ve satışın çalışıp çalışmadığı.",
    keywords: "solana rug pull kontrolü, rug pull nasıl anlaşılır, memecoin solana, mint yetkisi, dondurma yetkisi, lp yakıldı mı, token kontrol",
    eyebrow: "Rehber 01 · Almadan önce kontrol",
    h1: "Bu Solana memecoin'i rug pull mı? Nasıl kontrol edilir",
    lede: "Rug pull tek bir olay değil, farklı yöntemlerin ortak adı: likiditeyi çekmek, mint yetkisiyle yeni arz basmak, satışı engellemek için hesapları dondurmak ya da insider'ın malı yavaş yavaş boşaltması. Her yöntem zincirde farklı iz bırakır, bu yüzden kontrolün bir sırası olmalı. Bu rehber o sırayı ve her adımın neyi kanıtladığını, neyi kanıtlamadığını anlatır.",
    badges: ["7 kontrol", "176 araç · ücretsiz", "Açık veri", "Cüzdansız"],
    quick: {
      head: "Tek bir şeye bakacaksanız iki yetkiye bakın",
      lines: [
        "<b>Rug pull</b> tek bir şey değil: likidite çekme, sonsuz basım, hesap dondurma ve insider satışı. Her biri başka bir yerde kontrol edilir.",
        "<b>Önce</b> mint ve dondurma yetkisine bakın. Biri bile açıksa ekip arza veya hesabınıza dokunabilir.",
        "<b>Sonra</b> LP'ye bakın: yakmak ve kilitlemek farklı taahhütler, kilitte ise açılma tarihi her şeydir.",
        "<b>En son</b> satışın çalıştığını doğrulayın. Alım neredeyse her zaman geçer; satış simülasyonu tek dürüst testtir."
      ]
    },
    sections: [
      {
        h2: "Rug pull tek bir olay değil",
        blocks: [
          { p: "Rug yaşayan biri tek bir görüntü hatırlar: grafik dik iner ve likidite kaybolur. Gerçekte beş yöntem var ve her biri Explorer'da farklı iz bırakır." },
          { ul: [
            "<b>Likidite çekme</b> — LP'yi tutan cüzdan havuzu çıkarır. En eski yöntem; LP yakılmışsa bu yol kapanır.",
            "<b>Sonsuz basım</b> — mint yetkisi açıkken ekip yeni token basıp havuza satar. LP yakılmış olsa da işler.",
            "<b>Hesap dondurma</b> — dondurma yetkisi hesabınızı kilitler, satamazsınız. Token-2022'de en çok küçümsenen risk.",
            "<b>Satış engeli (honeypot)</b> — transfer hook veya aşırı yüksek transfer ücreti yalnızca satışı bozar. Aldıktan sonra anlarsınız.",
            "<b>Insider satışı</b> — teknik bir müdahale yoktur; arzın büyük kısmı az sayıda cüzdanda durur ve grafik yeşile döndüğünde satarlar."
          ] },
          { p: "Bu beşi ayrılmazsa kontrol yanlış yerde biter. LP yakıldı diye tokenı güvenli sayan, mint yetkisi açıkken arzın ertesi gün iki katına çıkabileceğini gözden kaçırır." },
          { note: "Kontrol listesi riski sıfırlamaz, sayıya çevirir. Her madde sizi sihirli biçimde güvene almaz; neyi kabul ettiğinizi gösterir." }
        ]
      },
      {
        h2: "Kontrol 1 — mint ve dondurma yetkisi",
        blocks: [
          { p: "Mint hesabını açtığınızda iki yetki görürsünüz. Mint yetkisi yeni token üretebilir; dondurma yetkisi herhangi bir hesabın bakiyesini kilitleyebilir. Temel çizgi için ikisinin de iptal edilmiş olması gerekir." },
          { p: "Kontrol doğrudan: mint adresini Explorer'da açın ve authority alanını okuyun. AutoCat'in RugCheck paneli aynı değerleri etiket olarak gösterir, ama asıl kaynak mint hesabıdır — şüphede Explorer kazanır." },
          { table: {
            head: ["Yetki durumu", "Ekip ne yapabilir", "Karar"],
            rows: [
              ["İkisi de iptal", "Arza veya hesaplara dokunamaz", "Temel çizgi tamam"],
              ["Yalnız mint açık", "Token basıp havuza satar", "Yüksek risk — atla veya çok küçült"],
              ["Yalnız dondurma açık", "Hesabı kilitleyip satışı engeller", "Yüksek risk — Token-2022'de daha kötü"],
              ["İkisi de açık", "İkisini de yapar", "Kontrol etmeden girmek için sebep yok"]
            ]
          } },
          { p: "Token-2022 iki yetkiden bağımsız çalışan eklentiler getirir: transfer ücreti, kalıcı delegate ve transfer hook. Her biri tokenın bakiyenizle ne yapabileceğini değiştirir; <a href=\"/guides/token-2022-freeze-authority-risks.html\">Token-2022 yetki rehberi</a> her birini ayrı ayrı anlatır." }
        ]
      },
      {
        h2: "Kontrol 2 — likidite ve LP",
        blocks: [
          { p: "LP'ye bakmadan önce işlemin gerçekten döndüğü havuzu bulun. Tokenın üç havuzu varsa ölçü en yüksek hacimli olandır; sadece küçük havuzun LP'sinin yakılmış olması çok yaygın bir durumdur." },
          { ul: [
            "<b>Yakılmış (burn)</b> — LP yakma adresine gönderilmiştir, kimse havuzu çekemez. LP arzını yakma adresinin bakiyesiyle karşılaştırarak doğrulanır.",
            "<b>Kilitli (lock)</b> — bir kilit programı LP'yi tutar ve belirtilen tarihte bırakır. Açılma tarihini ve erken çıkış olup olmadığını okuyun.",
            "<b>Birinin cüzdanında</b> — hiçbir garanti yok. O cüzdan havuzu istediği an çekebilir."
          ] },
          { p: "Atlanan bir ayrıntı: LP'nin kendi mint yetkisi. LP arzı sıfıra yakılmış olsa bile mint yetkisi açıksa yeni LP basılabilir. Yakılmış LP ile açık mint yetkisi, havuzu güvenli göstermek için kurulmuş bir kombinasyondur." },
          { p: "Yakma ve kilitleme adımları <a href=\"/guides/solana-lp-burn-vs-lock-check.html\">LP yakıldı mı, kilitli mi rehberinde</a> adım adım anlatılıyor." }
        ]
      },
      {
        h2: "Kontrol 3 — dağılım ve insider payı",
        blocks: [
          { p: "Holder sayısı güvenlik ölçüsü değildir. Tek bir cüzdan arzın %30'unu tutarken tokenın binlerce holderı olabilir. Bakılacak şey en büyük cüzdanların toplamı ve ne zaman aldıklarıdır." },
          { p: "Özellikle ilk slottaki alıcıların elinde kalan miktara bakın. O pay sizden çok daha ucuza almış birinin elindedir ve sattığında sizin paranız onun çıkış likiditesi olur." },
          { ul: [
            "<b>En büyük on cüzdanın toplamı</b> arzın %25'ini geçiyorsa satış düğmesine kimin bastığı fiyatı belirler.",
            "<b>Aynı kaynaktan fonlanan cüzdanlar</b> tek el sayılmalıdır. Bundle rehberi bunları nasıl gruplayacağınızı anlatır.",
            "<b>Deployer cüzdanının bakiyesi</b> en dürüst göstergedir: hâlâ tokenı varsa henüz satmamıştır."
          ] },
          { p: "AutoCat'in bundle röntgeni ve cluster haritası bu cüzdanları fon kaynağına ve slota göre gruplar. Bazen bir görüntü tablodan hızlı cevap verir — bazen de abartır, o yüzden ikisine birlikte bakmak daha iyidir." }
        ]
      },
      {
        h2: "Kontrol 4 — her şeyden önce satabiliyor muyum?",
        blocks: [
          { p: "Bir rugun en acımasız yanı fiyat değil, çıkıştır. Alımın sorunsuz geçtiği ama satışın sürekli hata verdiği tokenlar var. O durumda fiyat tabelasının anlamı kalmaz." },
          { p: "Neden neredeyse her zaman üç tanedir: yalnız belirli adreslere gönderime izin veren bir transfer hook, anormal yüksek transfer ücreti veya satış anında hesabı kilitleyen dondurma yetkisi." },
          { ol: [
            "Satış simülasyonunu çalıştırıp işlemin gerçekten geçtiğini görün.",
            "Token-2022 eklenti listesinden transfer hook ve ücretlerini okuyun.",
            "Dondurma yetkisi açıksa tokenın her an satılamaz hale gelebileceğini varsayın.",
            "Küçük bir al-sat turu yapıp ödediğiniz ücreti ve kaymayı not edin."
          ] },
          { warn: "Alımdan önce satış simülasyonu hata veren token, grafik ne kadar iyi görünürse görünsün listeye girmez. O hata zaten cevaptır." }
        ]
      },
      {
        h2: "Kontrol listesinin kanıtlayamadıkları",
        blocks: [
          { p: "Yetkiler iptal, LP yakılmış ve holderlar dağılmış olsa bile fiyatın yükseleceğinin garantisi yoktur. Bu kontroller yalnızca ekibin paranızı alabileceği yolları azaltır." },
          { p: "Zincir dışı anlaşmalar da görünmez. Telegram'da verilen söz, borsa listeleme planı, bir vakfın cüzdanı: hiçbiri zincirde değildir ve doğrulama yolu yoktur." },
          { p: "Kontrol de eskir. Deployer yetkiyi bu akşam iptal edip yarın sabah malı boşaltabilir. Okuduğunuz o dakikanın durumudur, durum ise değişir." },
          { warn: "Bu metin sizin yerinize alım veya satım kararı vermez. Neyi kabul ettiğinizi gösterir; karar işlemi imzalayanındır." }
        ]
      }
    ],
    howto: {
      name: "Solana rug pull kontrolü: 5 dakikalık sıra",
      description: "Yetkilerle başlayın, LP'ye, sonra dağılıma geçin ve satış simülasyonuyla bitirin; kalan riski not alın.",
      totalTime: "PT5M",
      steps: [
        { name: "Mint'in iki yetkisini okuyun", text: "Mint adresini Explorer'da açıp mint ve dondurma yetkisinin iptal edilip edilmediğine bakın. Biri açıksa büyük risk masada kalır." },
        { name: "İşlem gören havuzu bulun", text: "Birden fazla havuz varsa en yüksek hacimliyi ölçü alın. Yalnızca küçük havuzun LP'sinin yakılmış olması klâsik bir tuzaktır." },
        { name: "LP yakımını ve kilidini kontrol edin", text: "LP arzını yakma adresinin bakiyesiyle karşılaştırın; kilitse açılma tarihini ve erken çıkış imkânını okuyun." },
        { name: "Büyük cüzdanlara ve ilk alımlara bakın", text: "En büyük on cüzdanın toplamına ve ilk slottaki alıcıların kalan bakiyesine bakın. O bakiye fiyatın üstündeki satış duvarıdır." },
        { name: "Alımı değil satışı simüle edin", text: "Satmayı düşündüğünüz büyüklükte satışı çalıştırın. Hook, ücret veya dondurma satışı engelliyorsa fiyattan bağımsız olarak tokenı bırakın." },
        { name: "Kalan riski yazın ve boyutu belirleyin", text: "Geriye kalanları — insider, sığ havuz, deployer bakiyesi — listeleyin ve tamamını kaybetmeye dayanacağınız boyutla girin." }
      ]
    },
    toolsHead: "Kontrol için dört ücretsiz ekran",
    toolsIntro: "Cüzdansız ve kayıtsız, aynı açık veriyle; her sayı kaynağıyla birlikte yazılır.",
    tools: [
      ["RugCheck paneli", "Mint ve dondurma yetkisi, LP durumu ve sahiplik yoğunluğu tek ekranda.", "/#scanPanel"],
      ["Bundle röntgeni", "İlk alıcıları fon kaynağına ve slota göre gruplar, ellerinde kalan arzı hesaplar.", "/#bubblePanel"],
      ["Satış etkisi simülatörü", "Satışınızın havuzdan alacağı ortalama fiyatı ve maliyeti gösterir.", "/#whale-cluster"],
      ["8 maddelik ön kontrol", "Yetki, likidite, arz ve çıkış, girişten önce sırayla kontrol edilir.", "/#scanPanel"]
    ],
    faq: [
      ["Bir Solana tokenının rug pull olup olmadığını nasıl anlarım?", "Bir sıra izleyin. Önce mint ve dondurma yetkisinin iptal edilip edilmediği. Sonra gerçekten işlem gören havuzun LP'sinin yakılmış mı kilitli mi olduğu ve kilitse tarihi. Ardından arzın ne kadarının en büyük cüzdanlarda ve ilk slottaki alıcılarda olduğu. En son satışın gerçekten çalışıp çalışmadığı. Hepsi ücretsiz açık veriden çıkar ve AutoCat dördünü tek ekranda toplar."],
      ["LP yakılmışsa token güvenli mi?", "Hayır. LP yakmak yalnızca likidite çekme yolunu kapatır. Mint yetkisi açıksa yeni token basılıp havuza satılabilir; dondurma yetkisi açıksa hesabınız kilitlenebilir; elinde arz tutan bir insider istediği an satabilir. LP listedeki bir maddedir ve kontrolü en ucuz olanıdır."],
      ["Holder sayısı fazlaysa güvenli midir?", "Değildir. Solana'da cüzdan açmak ücretsizdir, bu yüzden holder sayısı taklit edilmesi en kolay ölçüdür. Bakılacak şey en büyük cüzdanların toplamı ve ne zaman aldıklarıdır. Aynı kaynaktan fonlanan çok sayıda cüzdan sayıyı artırır ama riski bölmez."],
      ["Neden alabiliyorum ama satamıyorum?", "Çoğunlukla Token-2022'nin transfer hook'u veya transfer ücreti, ya da dondurma yetkisi yüzünden. Hook yalnızca seçilen adreslere gönderime izin verebilir, dondurma yetkisi ise tam satış anında hesabı kilitleyebilir. Alımdan önce satış simülasyonu çalıştırmak bunu neredeyse her zaman gösterir."]
    ]
  },

  /* ======================= TR — bundle wallets ======================= */
  {
    lang: "tr",
    slug: "solana-bundle-wallet-check",
    title: "Solana'da bundle cüzdanlar: lansmanda nasıl bulunur",
    desc: "İlk slot alımları, ortak fon kaynağı, aynı tutarlar ve elde kalan pay: Solana'da bundle cüzdanları ücretsiz açık veriyle bulmanın dört sinyali.",
    keywords: "bundle cüzdan solana, bundle nasıl anlaşılır, sniper cüzdan solana, memecoin lansman, fon izi solana, bundle kontrolü",
    eyebrow: "Rehber 02 · Lansman analizi",
    h1: "Solana'da bundle cüzdanlar: nasıl bulunur",
    lede: "Bundle, lansman ekibinin büyük bir payı çok sayıda cüzdana bölmesidir. Yasa dışı değildir, her zaman dolandırıcılık da değildir ve grafikte neredeyse görünmez. Bu rehber dört sinyali görünme sırasına göre diziyor ve her birinin neyi kanıtladığını, neyi kanıtlamadığını yazıyor.",
    badges: ["4 sinyal", "176 araç · ücretsiz", "Açık veri", "Cüzdansız"],
    quick: {
      head: "Tek bir şeye bakacaksanız ücreti kimin ödediğine bakın",
      lines: [
        "<b>Bundle</b>, birlikte doğmuş cüzdanlara bölünmüş arzdır. Grafik göstermez çünkü her cüzdan ayrı bir alıcı gibi görünür.",
        "<b>En güçlü sinyal</b> ilk SOL'un kaynağıdır: hesap ücretini aynı adresten alan cüzdanlar tek eldir.",
        "<b>İkinci sinyal</b> alım slotudur: likiditenin doğduğu anda alan kişi sonradan gelmiş biri değildir.",
        "<b>Kararı veren</b> elde kalan paydır. Satmış bir bundle tarihtir; arzın %20'sini tutan bundle bir duvardır."
      ]
    },
    sections: [
      {
        h2: "Bundle nedir, abartmadan",
        blocks: [
          { p: "Likidite havuza girdiğinde kuyruğun başında biri vardır. Çoğu lansmanda bu, tokenı çıkaran ekibin kendisidir: aynı işlem içinde ya da ilk saniyelerde birçok cüzdanla alır, dışarıdan hiçbir alıcı gelmeden." },
          { p: "Bunun meşru kullanımları var: arzın bir kısmını kilitlemek, başlangıç derinliği yaratmak, sniper botların hepsini almasını önlemek. Sorun sonrasında çıkar: aynı grup büyük bir payı tutup ilk yeşil mumda satarsa." },
          { note: "Bundle bir yapıdır, hüküm değil. Faydalı soru var mı yok mu değil, ne kadarı elde ve hangi fiyattan çıktı." }
        ]
      },
      {
        h2: "Sinyal 1 — token hangi slotta doğdu",
        blocks: [
          { p: "Solana'da aynı slottaki işlemler aynı anda gerçekleşir. Havuzun kurulduğu slotta yirmi cüzdan aldıysa bu tesadüf değildir: ya tek bir bileşik işlemdir ya da önceden hazırlanmış bir kuyruk." },
          { p: "Kontrol: tokenı Explorer'da açın, işlemleri slota göre sıralayın ve ilk slottaki alım sayısını sayın. AutoCat'in bundle röntgeni bu grubu ayırır ve ellerinde kalan arzı hesaplar." }
        ]
      },
      {
        h2: "Sinyal 2 — ilk SOL nereden geldi",
        blocks: [
          { p: "Her yeni cüzdanın hesap ve işlem ücreti için SOL'a ihtiyacı vardır. Bu ilk ücreti ödeyen kişi iki cüzdan arasındaki en güçlü bağdır: kimse tesadüfen yirmi cüzdanı fonlamaz." },
          { p: "İz, ücreti ödeyen adresten yaratılan cüzdana gider. İlk slotta alan beş cüzdan aynı ödeyici tarafından yaratıldıysa elinizde beş alıcı değil, tek el vardır." },
          { ul: [
            "<b>Aynı ödeyici</b> — en doğrudan sinyal; cüzdanlar farklı slotlarda alsa da geçerlidir.",
            "<b>Aynı borsa</b> — çok daha zayıf: borsalar binlerce kullanıcının ücretini öder, bu tek başına kimseyi birleştirmez.",
            "<b>Cüzdanlar arası transfer</b> — ilişki gösterir, ama OTC, hizmet ödemesi ya da geri iade olabilir."
          ] }
        ]
      },
      {
        h2: "Sinyal 3 — neredeyse aynı tutarlar",
        blocks: [
          { p: "Scriptle kurulan bundle'lar yuvarlak ve benzer tutarlar alır: on cüzdan 0,5 SOL ya da aynı miktarda token. Aynı dakikada, farklı kaynaklardan, birebir aynı büyüklükler başka türlü açıklaması zor bir örüntüdür." },
          { p: "Bu bir ipucudur, kanıt değil. Popüler bir lansmanda benzer alımlar şans eseri olabilir ve dikkatli bir grup tam da görünmemek için tutarları değiştirir. Diğer sinyalleri desteklemek için kullanın, tek başına değil." }
        ]
      },
      {
        h2: "Sinyal 4 — elde ne kadar kaldı",
        blocks: [
          { p: "En önemli sinyal grubun bugünkü bakiyesidir. Arzın %30'unu alıp hepsini satmış bir bundle geçmiştir; %18'ini hâlâ tutan bir bundle ise sizin kârınıza düşecek arz demektir." },
          { p: "Karar vermeden önce paraya çevirin: satış etkisi simülatöründe grubun büyüklüğünde bir satış çalıştırın ve fiyatın ne kadar düştüğüne bakın. %18'in bir sayı olmasıyla kârınızın yarısı olması arasındaki fark budur." },
          { warn: "Doğru soru bundle'ın büyük mü küçük mü olduğu değil, sizin aldığınız fiyatın üstünde olup olmadığıdır. Çıkmış bir bundle kimseyi tehdit etmez; malı kalan eder." }
        ]
      },
      {
        h2: "Bu sinyallerin kanıtlamadıkları",
        blocks: [
          { p: "Hiçbiri niyeti kanıtlamaz. Aynı fonlayıcıya sahip birçok cüzdan meşru bir fon, bir airdrop ya da piyasa yapıcı olabilir; temiz görünen bir dağılım da sürekli yeni cüzdan açıp eskisini bir daha kullanmayan tek bir kişi olabilir." },
          { p: "Zincir dışında ne konuşulduğunu da göremezsiniz. Otuz gün satmama sözü hiçbir yerde yazmadan var olabilir; ilk mumda satma planı da öyle." },
          { p: "Bu sinyallerin verdiği şey maruziyet tahminidir: arzın ne kadarı bir anda piyasaya gelebilir ve bu, şu an gördüğünüz fiyata ne kadar mal olur." }
        ]
      }
    ],
    howto: {
      name: "Yeni bir lansmanda bundle cüzdanları bulmak",
      description: "İlk slottan fon kaynağına, kalan paydan fiyat etkisine — hepsi açık veriyle, cüzdansız.",
      totalTime: "PT6M",
      steps: [
        { name: "Mint adresini alıp işlemleri açın", text: "Tokenı Explorer'da açın ve işlemleri slota göre sıralayarak havuzun kurulduğu slottaki alım sayısını sayın." },
        { name: "İlk slottaki alıcıları ayırın", text: "İlk slotta alanları ve sonraki dakikada alanları listeleyin. İlk grup bundle adayıdır, sonrakiler geç kalanlardır." },
        { name: "İlk ücreti kimin ödediğini izleyin", text: "Her aday için cüzdanı yaratan adresi bulun. Ortak bir ödeyici cüzdanları tek elde birleştirir." },
        { name: "Alım tutarlarını karşılaştırın", text: "Aynı dakikada aynı ya da yuvarlak tutarlar bundle'ı destekler; farklı tutarlar hiçbir şeyi ortadan kaldırmaz." },
        { name: "Elde kalanı toplayın", text: "Grubun arzın yüzde kaçını hâlâ tuttuğunu hesaplayın. Size zarar veren, başlangıçtaki değil bu kalan miktardır." },
        { name: "Grubu simülatöre koyun", text: "Grubun bakiyesi kadar bir satışı etki simülatöründe çalıştırıp düşüşü okuyun. Karar o zaman kolaylaşır." }
      ]
    },
    toolsHead: "AutoCat'in dört ekranı",
    toolsIntro: "Aynı soru, dört açık cevap, cüzdansız ve kayıtsız.",
    tools: [
      ["Bundle röntgeni", "İlk alıcıları slota ve fonlayıcıya göre gruplar, grubun kalan arzını gösterir.", "/#bubblePanel"],
      ["Fon izi", "İlk ücret ödeyicisinden yaratılan cüzdana kadar gidip bir kümenin adı olmasını sağlar.", "/#scanPanel"],
      ["Cluster haritası", "En büyük cüzdanlar arasındaki bağları çizer, bir halka hemen görünür.", "/#whale-cluster"],
      ["Etki simülatörü", "Grubun payı tek satışla çıkarsa fiyatın ne kadar düşeceğini hesaplar.", "/#whale-cluster"]
    ],
    faq: [
      ["Bir Solana tokenının bundle cüzdanlarını nasıl bulurum?", "Üç şeyi birlikte okuyun: ilk işlemin slotunda alan cüzdanlar, ilk ücreti aynı adresten ödenen cüzdanlar ve alım tutarları aynı olan cüzdanlar. Üçten ikisi bir sonuç için yeterlidir; biri tek başına yalnızca ipucudur."],
      ["Bundle yapmak yasa dışı mı?", "Hayır. Likidite oluşur oluşmaz almak yaygın bir piyasa pratiğidir ve çoğu launchpad buna izin verir. Sorun genelde bazı platformların özel API'siyle mint adresinin lansmandan önce öğrenilmesidir — bu, işletmeci ve platform tarafını ilgilendirir. Alıcı için soru yasallık değil maruziyettir."],
      ["Payı hâlâ elinde olan bir bundle'dan kaçınmalı mıyım?", "Tek bir cevap yok, bir sayı var. Arzın %5'i kaldı ve havuz bunu kaldırıyor: kabul edilebilir. Sığ bir havuzda %20 kaldı: grafik dağılır. Doğru refleks, kararı hisle vermek değil o payı almadan önce simülatöre koymaktır."],
      ["Haritada çok çizgi olması kötü işaret mi?", "Hayır. Borsa cüzdanları, bridge'ler ve lansman araçları birbiriyle ilgisiz binlerce cüzdanı bağlar, bu yüzden çizgiler birikir. Önemli olan doğrudan transferle bağlı, aynı anda aynı tutarı almış ve aynı slotta almış cüzdanlardır. Çizginin türüne bakın, sayısına değil."]
    ]
  },

];

/* Batch 2 adds Indonesian as a tenth language and a third topic
   (honeypot checks) in the eight languages that carry it. The merge is
   here so the builder, the tests and the sitemap read one list. */
const { UI_ID, GUIDES_INTL2 } = require("./guides-intl.batch2.js");
UI.id = UI_ID;

/* Batch 3 adds a fifth topic per market — one high-intent guide each in
   Japanese, Korean, Spanish, German and French. */
const { GUIDES_INTL3 } = require("./guides-intl.batch3.js");

/* Batch 4 brings the same five high-intent topics to the other five
   markets — Portuguese, Vietnamese, Turkish, Indonesian and Chinese — so
   both halves of the ten-language cluster carry them. */
const { GUIDES_INTL4 } = require("./guides-intl.batch4.js");

module.exports = {
  UI,
  GUIDES_INTL: GUIDES_INTL.concat(GUIDES_INTL2, GUIDES_INTL3, GUIDES_INTL4),
  TODAY,
  LAST_CHECKED,
  LANGS: ["ko", "ja", "zh", "fr", "es", "de", "pt", "vi", "tr", "id"]
};
