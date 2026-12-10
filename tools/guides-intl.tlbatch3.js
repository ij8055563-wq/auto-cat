/* =====================================================================
   Filipino guide batch 3 — the two pages that take /tl/ from five to
   seven.

   The five Filipino pages answer what a Philippine buyer types first —
   "libreng solana token check", "paano i-check ang rugpull", "ano ang mint
   authority", "bundle wallets" and "LP burned o locked". The two questions
   still missing are the ones a reader asks after the first loss:

     1. /tl/guides/solana-honeypot-check.html
        "bakit hindi maibenta ang token": the four Solana mechanisms that
        block a sale, the field each one lives in, and the one test no
        field replaces
     2. /tl/guides/solana-wallet-drainer-signatures.html
        "naubos ang laman ng wallet": the four signatures that empty a
        wallet, the five routes they arrive by, and the first ten minutes
        after signing one

   Both topics already live in other markets (honeypot in nine languages,
   drainer signatures in three), so every hreflang pair this batch adds has
   a twin on the other side. Same shape as the earlier Filipino batches:
   five or more sections, a three-line TL;DR, a quick answer card, a HowTo,
   four free-tool cards and four FAQ entries. Copy is written in Filipino,
   free public data only, no wallet, no profit promise, no holder count.
   ===================================================================== */
"use strict";

const GUIDES_INTL_TL3 = [

  /* ==================================================================
     TL · 6 — honeypot: nabibili, hindi maibenta
     ================================================================== */
  {
    lang: "tl",
    slug: "solana-honeypot-check",
    date: "2026-12-10",
    title: "Honeypot Check sa Solana: Nabibili, Hindi Maibenta",
    desc: "Tinatanggap ng honeypot ang bili at tinatanggihan ang benta. Apat na mekanismo sa Solana na naglo-lock ng labasan, kung saan sila binabasa nang libre, at ang tanging test na nagpapatunay ng benta.",
    keywords: "honeypot solana, token na hindi maibenta, honeypot check, freeze authority, transfer hook, transfer fee token 2022, hindi mabenta ang token, solana sell test",
    eyebrow: "Gabay 06 · Panganib sa labasan",
    h1: "Paano i-check kung honeypot ang isang token sa Solana",
    lede: "Tinatanggap ng honeypot ang bili mo at tinatanggihan ang benta mo. Walang nakatagong code sa Solana: ang harang ay laging isa sa kaunting pampublikong permiso na mababasa bago ka bumili. Ang trabaho ay malaman kung aling field ang titingnan, at gawin ang isang test na walang field na makakapalit.",
    badges: ["4 mekanismo", "176 tool · libre", "Publikong datos", "Walang wallet"],
    tldr: [
      "Ang honeypot ay token na lumulusot ang papasok na transfer at bumabagsak ang palabas — o sisingil ng halos buong halaga kaya walang saysay ang pagbenta.",
      "Ang harang ay laging permiso na nasa mint account na: freeze authority, transfer hook, transfer fee, at permanent delegate sa Token-2022.",
      "Ang listahan ng permiso ay nagpapakita lang ng posibleng harang. Isang benta lang ang patunay — i-simulate muna, tapos isang maliit na bili-benta."
    ],
    quick: {
      head: "Kung isang bagay lang ang titingnan, tingnan kung maibebenta",
      lines: [
        "<b>Ang freeze authority ang klasikong harang</b>: kayang i-freeze ang token account mo para hindi ito makapagpadala.",
        "<b>Nagdadagdag ang Token-2022 ng tatlo</b>: transfer hook, transfer fee na halos kasinlaki ng halaga, at permanent delegate.",
        "<b>Walang pinapatunayan ang matagumpay na bili</b>. Nasa kabilang dulo ang bitag.",
        "<b>Isang benta lang ang patunay</b>: i-simulate, at kung gusto mo pa ring pumasok, gawin ang maliit na bili-benta."
      ]
    },
    sections: [
      {
        h2: "Ano ang honeypot sa Solana",
        blocks: [
          { p: "Ang honeypot ay token na walang problema ang bili at bigong-bigo ang benta, o sisingil ng halagang hindi na makatuwiran. Mukhang buhay ang chart: pumapasok ang bili, tumataas ang presyo, dumarami ang holder." },
          { p: "Sa ibang network, ito ay nakatagong bahagi ng code sa kontrata. Wala ang bahaging iyon sa karaniwang token program ng Solana, kaya ang honeypot ay ginagawa mula sa mga permisong nakalagay na sa mint account." },
          { note: "Mabuting balita iyon: mababasa ang permiso bago bumili, nang hindi kailangang magtiwala sa audit. Iyon din ang dahilan kung bakit listahan ang check na ito, at bakit madalas nalalaktawan ang huling hakbang sa pagmamadali." }
        ]
      },
      {
        h2: "Apat na mekanismong humaharang sa benta",
        blocks: [
          { table: { head: ["Mekanismo", "Paano hinaharang ang benta", "Saan binabasa"], rows: [
            ["Freeze authority", "Naka-freeze ang account at hindi makapagpadala", "Field na freeze authority sa mint"],
            ["Transfer hook", "May program na tumatanggi sa palabas na transfer", "Listahan ng extension ng Token-2022"],
            ["Transfer fee", "Halos buong halaga ang bayad ng benta", "Extension at authority ng fee"],
            ["Permanent delegate", "Kayang ilipat o sunugin ng delegate ang account", "Listahan ng extension"]
          ] } },
          { p: "May ikalimang kaso na hindi mekanismo: masyadong mababaw ang pool kaya walang presyo ang benta. Pareho ang resulta, pero walang mali sa permiso — kaya bahagi rin ng gabay na ito ang lalim ng pool." }
        ]
      },
      {
        h2: "Subukan ang labasan",
        blocks: [
          { p: "Sinasabi ng listahan ng permiso kung ano ang posibleng humarang sa benta. Isang benta lang ang nagsasabi kung ano ang humaharang. Mahalaga ang pagkakaiba dahil kayang gamitin ang freeze mamaya at sa piling wallet lang, kayang umandar ang hook para sa isang partikular na wallet, at kayang itaas ang fee pagkatapos mong bumili." },
          { ol: [
            "Basahin ang permiso: mint, freeze at mga extension ng Token-2022.",
            "Basahin ang pool: lalim at kung sino ang may hawak ng LP.",
            "I-simulate ang laki mo. Kung maliit na bahagi lang ng quote ang execution, wala nang labasan sa ekonomiya.",
            "Gawin ang pinakamaliit na bili-benta. Kung bumagsak ang benta, basahin ang error bago magdagdag ng kahit ano."
          ] },
          { fine: "Dalawang transaksyon at kaunting slippage ang halaga ng test na ito. Iyon ang pinakamurang audit na available." }
        ]
      },
      {
        h2: "Paano basahin ang bigong benta",
        blocks: [
          { p: "Sinasabi ng error ng transaksyon kung aling program ang tumanggi. Error ng token program sa naka-freeze na account ay freeze; custom error ng hindi kilalang program ay madalas hook; error ng slippage ay hindi honeypot, kundi presyong gumalaw." },
          { ul: [
            "<b>Naka-freeze ang account</b>: gumana ang freeze authority, o nag-freeze ang default account state extension sa mga bagong account.",
            "<b>Hindi kilalang custom error</b>: malamang transfer hook. Tingnan din kung sino ang kayang mag-update ng program na iyon.",
            "<b>Mas malaki ang fee kaysa halaga</b>: kinukuha ng Token-2022 fee ang halos lahat ng benta.",
            "<b>Lumampas sa slippage</b>: hindi honeypot; gumalaw ang pool sa pagitan ng quote at execution."
          ] }
        ]
      },
      {
        h2: "Mga pulang bandila sa labas ng listahan",
        blocks: [
          { p: "Karamihan sa honeypot na umiikot ay hindi gumagamit ng bagong trik. Ginagamit nila ang permisong bukas pa habang ang marketing ay nagsasalita tungkol sa komunidad at chart." },
          { ul: [
            "<b>Buhay pa ang freeze authority</b> sa token na ilang araw pa lang: walang teknikal na dahilan para panatilihin iyon.",
            "<b>Transfer fee na higit 10%</b>: nalulusaw ang malaking bahagi ng benta bago pa umabot sa pool.",
            "<b>Transfer hook na kayang i-update</b>: nagbabago ang patakaran pagkatapos mong pumasok.",
            "<b>Permanent delegate sa mint</b>: kayang ilipat ang balanse mo nang wala kang pirma."
          ] },
          { warn: "Ang token na pinopromote ng team ang bili habang bukas ang freeze authority ay hindi karapat-dapat bigyan ng benefit of the doubt. Baka mabuti ang intensyon; hindi mabuti ang permiso." }
        ]
      },
      {
        h2: "Ano ang hindi pinapatunayan ng malinis na check",
        blocks: [
          { p: "Hindi pinapatunayan ng malinis na check na magiging maayos ang benta bukas. Kayang itaas ang fee, kayang i-update ang hook, at kayang i-freeze mamaya ang isang partikular na wallet. Ang binabasa mo ay ang listahan ng permiso ngayon, hindi ang matagumpay na benta isang oras ang nakalipas." },
          { p: "Hindi rin nito pinapatunayan na dapat mong hawakan ang token. Ang teknikal na malinis na token ay pwedeng bumagsak habang hawak mo ito: isa lang ang honeypot sa maraming paraan ng pagkabigo." },
          { warn: "Kung isang bagay lang ang gusto mong masiguro, siguraduhin na makakalabas ka sa laking plano mong bilhin. Ang simulasyon at isang maliit na bili-benta ang sumasagot doon, hindi ang score." }
        ]
      }
    ],
    howto: {
      name: "I-check ang honeypot sa token ng Solana sa limang minuto",
      description: "Permiso, extension, pool, simulasyon at maliit na bili-benta, sa ganitong ayos. Libre hanggang sa huling hakbang.",
      totalTime: "PT5M",
      supply: "Mint address",
      steps: [
        { name: "Basahin ang permiso ng mint", text: "Buksan ang mint sa explorer at tiyaking walang laman ang mint authority at freeze authority. Kung buhay ang isa, kayang harangin ang benta kahit kailan." },
        { name: "Tingnan ang listahan ng extension", text: "Sa Token-2022 mint, buksan ang listahan: transfer hook, transfer fee at permanent delegate. Bawat isa ay humaharang o kumakaltas sa benta." },
        { name: "I-simulate ang benta", text: "Ipasok ang laki ng posisyon mo sa simulator laban sa pinakamalalim na pool. Kung malaki ang agwat ng execution sa quote, wala nang labasan." },
        { name: "Gawin ang maliit na bili-benta", text: "Bumili ng kaunti at ibenta agad. Kung bumagsak, basahin kung aling program ang tumanggi bago magdesisyon." },
        { name: "Ihambing sa lalim ng pool", text: "Tingnan kung gaano kalaking bahagi ng sell side ang posisyon mo. Lampas ng kaunting porsyento, sarili mong benta ang gumagalaw sa presyo." }
      ]
    },
    toolsHead: "Apat na libreng pagbasa para sa ayos na ito",
    toolsIntro: "Pampublikong field ang permiso, extension at lalim ng pool. Inilalapat ng simulator ang curve ng pool sa laki ng posisyon mo.",
    tools: [
      ["Token scanner", "Mint, freeze at update authority ng tamang mint, sa isang screen.", "/#scanPanel"],
      ["Listahan ng extension", "Hook, fee at delegate ng Token-2022 sa parehong card.", "/#scanPanel"],
      ["Simulator ng benta", "Ano ang makukuha ng laki mo, bago ka bumili.", "/#scanPanel"],
      ["Glosaryo: honeypot", "Ang mekanismo at ang hangganan nito sa isang pahina.", "/glossary/honeypot.html"]
    ],
    faq: [
      ["Nade-detect ba ang honeypot nang hindi bumibili?", "Bahagya. Pampubliko ang permisong humaharang sa benta at kayang kuwentahin ng simulator ang labas mo. Ang hindi nakikita nang walang benta ay harang na para lang sa wallet mo, o harang na umiiral pagkatapos ng ilang oras."],
      ["Bumagsak ang benta ko: honeypot ba agad?", "Hindi. Karaniwang dahilan ang naka-freeze na account, hook o fee na tumatanggi sa transfer, at slippage nang gumalaw ang pool habang naghihintay. Ang bigong transaksyon ang nagsasabi kung alin."],
      ["Lahat ba ng Token-2022 ay humaharang sa benta?", "Hindi. Standard ang Token-2022 at karamihan sa mint ay lehitimo ang gamit. Ang tanong ay kung aling extension ang nandiyan at sino ang may kontrol sa permiso."],
      ["Paano kung revoked na ang freeze authority pero mababaw ang pool?", "Makakabenta ka, sa presyong itinatakda ng lalim. Ang bentang halos kakarampot lang ng quote ay katumbas ng harang sa ekonomiya: lumilipat ang token, hindi ang halaga."]
    ],
    utm: "tl_guides_honeypot"
  },

  /* ==================================================================
     TL · 7 — wallet drainer: ang mga pirma na nagpapawala ng laman
     ================================================================== */
  {
    lang: "tl",
    slug: "solana-wallet-drainer-signatures",
    date: "2026-12-10",
    title: "Wallet Drainer sa Solana: Mga Pirmang Nagpapawala",
    desc: "Hindi kailangan ng drainer ang seed phrase mo: isang pirma lang. Apat na uri ng hiling na nagpapawala ng wallet sa Solana, paano basahin ang bawat isa, at ang unang sampung minuto.",
    keywords: "wallet drainer solana, kahina-hinalang pirma solana, naubos ang wallet, i-revoke ang approval solana, phishing crypto, set authority, permanent delegate, solana wallet hack",
    eyebrow: "Gabay 07 · Seguridad ng wallet",
    h1: "Wallet drainer sa Solana: ang mga pirmang nagpapawala ng laman",
    lede: "Hindi kailangan ng drainer ang recovery phrase mo at hindi kailangang pasukin ang kahit ano. Isang pirma mo lang ang kailangan niya, na ibinigay mo habang inaakalang ibang bagay iyon. Ipinapakita ng gabay na ito ang apat na hiling na nagpapawala ng wallet, ang mga daang pinagdaraanan nila, at ang gagawin sa unang sampung minuto pagkatapos ng maling pirma.",
    badges: ["4 hiling", "176 tool · libre", "Publikong datos", "Walang wallet"],
    tldr: [
      "<b>Kasya sa isang pirma ang buong pagwawala.</b> Ang pagbasa ng transaksyon bago mag-approve ang buong depensa — wala nang ikalawang layer pagkatapos.",
      "<b>Apat na hiling</b> ang nagpapawala: approve, transfer, close account at set authority. May panglimang idinadagdag ang Token-2022, ang permanent delegate.",
      "<b>Kung nakapirma ka na</b>: i-revoke ang approval, ilipat ang natira sa bagong wallet, at tingnan kung may nabagong authority — <a href=\"/#scanPanel\">libreng check na walang wallet dito</a>."
    ],
    quick: {
      head: "Hindi hack ang nagpapawala ng wallet, kundi pagpayag",
      lines: [
        "<b>Approve</b> ay pagbibigay sa ibang key ng karapatang gastusin ang token mo. Iyon ang pinakakaraniwan at pinakamadalas mapalampas.",
        "<b>Transfer</b> ay paglilipat ng balanse agad. Pwedeng magmukhang normal na transaksyon ang pagwawala kung itinatago ng interface ang halaga.",
        "<b>Close account at set authority</b> ay halos hindi lehitimo para sa taong bibili o kukuha lang ng token.",
        "<b>Walang halaga ang pagtanggi</b>: walang transaksyon kung walang pirma, at buo ang wallet."
      ]
    },
    sections: [
      {
        h2: "Paano talaga nangyayari ang pagwawala",
        blocks: [
          { p: "Ang larawan ng hacker na sumisira sa server ay hindi tumutugma sa nangyayari sa Solana. Doon, ginagawa lang ng transaksyon ang iniuutos nito, at umiiral lang ang transaksyon pagkatapos mong pumirma. Ang pagwawala ay transaksyong ginawa para magmukhang ibang bagay: pag-claim ng airdrop, pag-verify ng wallet, o pagkuha ng token." },
          { p: "Kaya laging pareho ang depensa: basahin ang ipinapakita ng wallet bago mag-approve. Kapag ipinapakita ng wallet ang program, ang instruction at ang halaga, sapat ang basang iyon para tumanggi. Kapag pangkalahatang buod lang ang ipinapakita, kahina-hinala na ang hiling." },
          { note: "Walang tapat na site ang humihingi ng recovery phrase mo. Ang hiling ng seed ay hindi sopistikadong drainer: iyon ang pinakabastos na bersyon ng parehong pagnanakaw, at dapat isara agad." }
        ]
      },
      {
        h2: "Apat na uri ng hiling",
        blocks: [
          { p: "Bawat pagwawalang dapat mong makilala ay kombinasyon ng kaunting standard na instruction. Umiiral ang mga iyon para sa lehitimong gamit, at iyon ang dahilan kung bakit mabisa sila." },
          { table: {
            head: ["Hiling", "Ano ang ginagawa", "Ano ang babasahin bago pumirma"],
            rows: [
              ["Approve (delegate)", "binibigyan ang ibang key ng karapatang gastusin ang token mo", "address ng delegate at kung walang limit ang halaga"],
              ["Transfer", "inililipat ang SOL o token ngayon", "destinasyon at eksaktong halaga"],
              ["Close account", "isinasara ang account at ipinapadala ang balanse sa ibang address", "sino ang tatanggap ng balanse ng pagsasara"],
              ["Set authority", "pinapalitan ang may-ari ng mint o ng account", "kung hindi mo kilala ang bagong may-ari"],
              ["Permanent delegate (Token-2022)", "binibigyan ang isang key ng kapangyarihang ilipat ang balanse habang-buhay", "kung may ganitong extension ang mint bago ka pumasok"]
            ]
          } },
          { p: "Kayang pagsamahin ng isang transaksyon ang ilang instruksyon: isang approve, isang transfer at isang close account sa isang hiling. Kaya ang tamang ugali ay basahin ang buong listahan, hindi ang pagsasaulo ng pangalan ng mapanganib na instruction." },
          { warn: "Ang approve na walang limitasyon ang pinakatahimik na daan. Pagkapirma, pwedeng maghintay ng ilang linggo ang kabilang panig at gastusin kung kailan nito gusto, nang walang bagong hiling at walang bagong kumpirmasyon mula sa iyo." }
        ]
      },
      {
        h2: "Limang daang pinagdaraanan ng drainer",
        blocks: [
          { ul: [
            "<b>Pekeng airdrop</b> — sinasabi ng isang pahina na may natanggap kang token at humihingi ng pirma para 'i-claim' ito.",
            "<b>Link sa chat</b> — Discord, Telegram at X na may pinaikling link na nagbubukas ng kopya ng tunay na proyekto.",
            "<b>Pekeng mint</b> — site ng launch na ginagaya ang orihinal at humihingi ng approval bago 'pakawalan' ang bili.",
            "<b>Tool na 'verification' ng wallet</b> — kasama ng hiling ng koneksyon ang pirmang hindi basahan lang.",
            "<b>Bayad na ad</b> — ang unang resulta ng paghahanap ng pangalan ng proyekto ay madalas bayad na kopya."
          ] },
          { p: "Wala sa mga daang ito ang nangangailangan ng teknikal na pagkakamali. Nakasalalay silang lahat sa pagmamadali: habang mas nagmamadali ang site, mas mabuting dahan-dahang magbasa." }
        ]
      },
      {
        h2: "Paano basahin ang hiling sa wallet",
        blocks: [
          { ol: [
            "Buksan ang detalye ng transaksyon, hindi ang buod. Teksto ng site ang buod; galing sa wallet ang detalye.",
            "Tingnan ang tinatawag na program: kung token program, basahin ang eksaktong instruction; kung hindi kilalang program, huminto.",
            "Hanapin ang address ng delegate, ng destinasyon at ng bagong may-ari. Kung hindi mo kilala ang isa, huwag pumirma para 'subukan'.",
            "Tingnan kung higit sa isang instruction ang nasa parehong transaksyon. Ang simpleng hiling na naging tatlo ay hindi simpleng hiling.",
            "Kung hindi mo mabasa, tumanggi. Walang nawawala sa pagtanggi: wala ang transaksyon hanggang sa pumirma ka."
          ] },
          { fine: "Mabuting may hiwalay na wallet para subukan ang mga bagong site. Hindi kailangang makilala ng wallet na may halaga ang sikat na site ngayon — isang transaksyon ang halaga ng paghihiwalay at naaayos nito ang malaking bahagi ng problema." }
        ]
      },
      {
        h2: "Kung nakapirma ka na: ang unang sampung minuto",
        blocks: [
          { ol: [
            "I-revoke ang lahat ng approval, simula sa mga token na may halaga pa. Kaya itong gawin sa wallet mismo o sa pagbasa ng token accounts nang direkta.",
            "Ilipat ang SOL at natitirang token sa wallet na hindi pa naipakita ang key. Gawin ito bago mag-imbestiga: maaaring naghihintay ang umaatake sa susunod na deposito.",
            "Hanapin ang SetAuthority sa kahit anong mint na sa iyo. Kung nangyari iyon, hindi na sa iyo ang mint at hindi na mababalik ng revoke.",
            "Itigil ang paggamit ng address na iyon sa pag-approve at pagkonekta ng kahit ano. Ituring itong naipamigay na kahit nalinis na ang approval.",
            "Huwag magbayad para sa 'recovery'. Walang refund sa Solana, at ang nag-aalok ng recovery ay tumitingin sa natitirang laman."
          ] },
          { warn: "Mas mahalaga ang bilis kaysa imbestigasyon. Bawat minutong ginugol sa pag-unawa sa nangyari ay minutong buhay pa ang approval." }
        ]
      },
      {
        h2: "Ano ang hindi kayang iligtas ng check na ito",
        blocks: [
          { p: "Hindi na mababawi ang pirmang naibigay na. Kung nakumpirma na ang transaksyon, wala na ang balanse at hindi na babalik: final ang transaksyon sa Solana, walang refund at walang proseso ng recovery." },
          { p: "At hindi ka pinoprotektahan ng pagbasa ng transaksyon laban sa masamang mint. Umiiral pa rin ang token na may transfer hook, mataas na fee o freeze authority pagkatapos mong dumaan sa wallet; para doon, ang daan ay ang <a href=\"/tl/guides/solana-token-check-before-buying.html\">check bago bumili</a>." },
          { fine: "Dalawang ugali ang sumasagot sa halos lahat ng panganib na ito: basahin ang bawat hiling bago pumirma, at ihiwalay ang wallet para sa halaga sa wallet para sa pagsubok. Wala sa dalawa ang nangangailangan ng bayad na tool." }
        ]
      }
    ],
    howto: {
      name: "I-audit ang wallet pagkatapos ng kahina-hinalang pirma",
      description: "Apat na hakbang sa unang mga minuto, sa ayos ng kayang iligtas pa.",
      totalTime: "PT6M",
      supply: "Address ng wallet",
      steps: [
        { name: "I-revoke ang bukas na approval", text: "Buksan ang approval screen ng wallet o basahin ang token accounts nang direkta. I-revoke ang bawat delegate, simula sa mga token na may halaga pa." },
        { name: "Ilipat ang natira", text: "Ipadala ang SOL at natitirang token sa wallet na hindi pa naipakita ang key. Gawin ito bago mag-imbestiga; maaaring naghihintay ang umaatake sa susunod na deposito." },
        { name: "Hanapin ang pagbabago ng authority", text: "Hanapin ang SetAuthority sa kahit anong mint na sa iyo. Kung nangyari iyon, hindi na sa iyo ang mint at hindi na ito naibabalik ng revoke." },
        { name: "Itigil ang paggamit ng address", text: "Ituring na naipamigay ang address para sa susunod na approval at koneksyon, kahit nalinis na ang lahat ng nakikitang bukas." },
        { name: "Itala ang nangyari", text: "Isulat ang program na tinawag, ang instruction at ang destinasyon. Makakatulong iyon para makilala ang parehong bitag sa susunod na link." }
      ]
    },
    toolsHead: "Apat na libreng screen bago pumirma",
    toolsIntro: "Pagbasa ng pampublikong datos, walang nakakonektang wallet at walang sign-up — nakikita ang ginagawa ng transaksyon bago ang click.",
    tools: [
      ["Token scanner", "Mga extension ng Token-2022, kasama ang permanent delegate at transfer hook, na nananatili kahit na-revoke ang approval.", "/#scanPanel"],
      ["Check bago bumili", "Ang walong hakbang para hindi pumasok sa mint na nakasara na bago pa man.", "/#scanPanel"],
      ["289 nakasulat na scan", "Tunay na kaso ng token na may hook, fee at freeze, para makilala ang pattern.", "/scan/"],
      ["Gabay sa rugpull", "Limang daan ng rugpull at ang bakas na iniiwan ng bawat isa sa chain.", "/tl/guides/solana-rugpull-check.html"]
    ],
    faq: [
      ["Nakukuha ba ng drainer ang recovery phrase ko?", "Hindi kailangan. Isang approval o isang transfer ay sapat na para mawala ang laman, at wala sa dalawa ang humihingi ng key. Ang mga site na humihingi ng recovery phrase ay nagpapatupad ng pinakabastos na bersyon ng parehong pagnanakaw at dapat isara agad, nang walang itinatype."],
      ["Ano ang nangyayari kung tumanggi ako sa pirma?", "Wala. Walang transaksyong umiiral bago ang pirma mo, at buo ang wallet pagkatapos ng tinanggihang hiling. Nasa pirmang ipinapadala mo ang buong panganib, kaya ang pagbasa bago mag-approve ang buong depensa."],
      ["Makukuha ba ang pera pagkatapos ng pagwawala?", "Hindi. Final ang transaksyon sa Solana at walang refund o recovery. Ang sinumang kumontak mamaya na nag-aalok ng recovery ay gumagawa ng pangalawang panloloko, nakatingin sa parehong wallet o sa bayad na pinauna."],
      ["Approval lang ba ang daan ng pagwawala?", "Hindi. May transfer, close account, set authority at malisyosong token account din, at kayang pagsamahin ng isang transaksyon ang ilan sa mga iyon. Kaya ang ugali ay basahin ang instruction, hindi ang pagsasaulo ng isang mapanganib na pangalan."],
      ["Paano mag-revoke ng approval sa Solana?", "Sa karamihan ng wallet may approval o connections screen na may listahan ng delegate kada token, at may revoke ang bawat linya. Kung wala iyon sa wallet, mababasa ang token accounts at makakapag-revoke sa token program. Isang maliit na transaksyon ang bayad kada revoke, at mabuting simulan sa mga token na may halaga pa."]
    ],
    utm: "tl_guides_drainer"
  }
];

module.exports = { GUIDES_INTL_TL3 };
