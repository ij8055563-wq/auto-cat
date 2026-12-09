/* =====================================================================
   Filipino (Tagalog) guide batch — the first two /tl/ pages.

   Playbook 146 names two queries for the Philippines: "libreng solana
   token check" and "paano i-check ang rugpull". Five markets were already
   written and the Philippine one was not, even though Filipino traders
   search in Tagalog and English side by side — an English page ranks for
   the second half of a mixed query and misses the first.

   Both pages use the cluster's English-slug convention, so the same topic
   keeps one address in every market:

     1. /tl/guides/solana-token-check-before-buying.html
        the eight-step pre-buy order: mint address from the pool, the two
        authorities, liquidity and pool depth, supply distribution, and
        the sell simulation
     2. /tl/guides/solana-rugpull-check.html
        the rug pull check: the two authorities, LP burned or locked,
        supply concentration, and the sell test, plus what none of them
        proves

   Copy is written in Filipino, with the on-chain terms kept in English
   the way a Filipino trader reads them (mint authority, freeze authority,
   LP lock, slippage). Same shape as the other batches: five or more
   sections, a three-line TL;DR, a quick-answer card, a HowTo, four free
   tool cards and four FAQ entries. Free public data only, no wallet, no
   profit promise, no holder count, and a closing section on what the
   check cannot prove.
   ===================================================================== */
"use strict";

const GUIDES_INTL_TL = [

  /* ==================================================================
     TL · 1 — libreng Solana token check bago bumili (the eight steps)
     ================================================================== */
  {
    lang: "tl",
    slug: "solana-token-check-before-buying",
    date: "2026-12-10",
    title: "Libreng Solana token check bago bumili: 8 hakbang",
    desc: "Paano i-check ang Solana token nang libre bago bumili: mint at freeze authority, liquidity at LP, distribusyon ng supply, hanggang sell simulation. Publikong datos, walang wallet.",
    keywords: "libreng solana token check, solana token check, paano i-check ang solana token, ligtas ba ang token, rugcheck solana, liquidity ng token, sell simulation",
    eyebrow: "Gabay 04 · Ayos ng pagsusuri",
    h1: "Libreng Solana token check bago bumili: walong hakbang na sunod-sunod",
    lede: "Sa pagitan ng pagkakita mo sa ticker at ng pagpindot sa buy button may isang minuto na nagdedesisyon. Ang walong pagsusuri sa ibaba ay nakaayos mula sa pinakamurang gawin hanggang sa pinakamahal, at isang tanong lang ang sinasagot ng bawat isa — para sa tamang lugar ka tumigil, hindi sa pinaka-maingay na usapan.",
    badges: ["8 hakbang", "176 tool · libre", "Publikong datos", "Walang wallet"],
    tldr: [
      "Hindi isang score ang token check. Walong magkaibang pagbasa — mint address, dalawang authority, liquidity, distribusyon, at labasan — at wala sa kanila ang kayang pumalit sa iba.",
      "Mahalaga ang ayos: basahin muna ang mint at freeze authority, dahil kung buhay pa ang isa sa kanila, kalahating kahulugan lang ang natitira sa ibang numero.",
      "Ang huling patunay na hindi kayang palitan ng listahan ng authority ay isang maliit na buy-and-sell round. Kung nabigo ang benta, sagot na iyon."
    ],
    quick: {
      head: "Magsimula sa mint authority, tapusin sa sell simulation",
      lines: [
        "<b>Mint address</b> ang kukunin mo sa pool kung saan talaga nangyayari ang kalakalan, hindi sa komento o group chat. Maraming token ang gumagamit ng parehong ticker.",
        "<b>Mint at freeze authority</b> ang dalawang pirma na kayang magpalit ng supply o mag-freeze ng account mo. Pareho silang binabasa sa mint account.",
        "<b>Liquidity</b> ay tinitignan sa pinakamalalim na pool: burned ba o locked ang LP, at gaano kalalim ang pool para sa laki ng posisyon mo.",
        "<b>Ang labasan</b> ang huling sinusubukan: sell simulation sa laki mo, tapos isang maliit na round. Hindi pinapatunayan ng chart na makakalabas ka."
      ]
    },
    sections: [
      {
        h2: "Bakit hindi isang score lang ang token check",
        blocks: [
          { p: "Ang risk score mula sa kahit anong screen ay sumasagot sa isang tanong: may natitirang paraan ba ang kontrata para mag-mint ng bagong supply o mag-freeze ng account. Kapaki-pakinabang iyon, at iyon din ang pinaka-madalas i-share ng mga tao. Ang problema, maraming bumibili doon na nagtatapos." },
          { ul: [
            "<b>Tungkol sa kontrata</b> — kayang magdagdag ng supply, mag-freeze ng account, o maglagay ng bayad sa benta. Ito ang binabasa ng score.",
            "<b>Tungkol sa market</b> — gaano kalalim ang pool, magkano ang binabayaran mo pagpasok, at magkano ang matatanggap mo paglabas. Hindi ito binabasa ng score.",
            "<b>Tungkol sa pagmamay-ari</b> — sino ang may hawak ng natitirang supply kapag inalis na ang pool. Hindi rin ito binabasa ng score."
          ] },
          { note: "Hindi mali ang mataas na score. Sinasagot lang nito ang isang-katlo ng tanong, at sa dalawang natitirang tanong madalas nangyayari ang malaking lugi." }
        ]
      },
      {
        h2: "Hakbang 1–3: mint address, mint account, at ang dalawang authority",
        blocks: [
          { p: "Magsimula sa address, hindi sa pangalan. Buksan ang pool kung saan ipinagpapalit ang token sa DexScreener o GeckoTerminal, tapos kopyahin ang mint address mula sa page ng pool na iyon. Ang address mula sa komento, group chat, o resulta ng paghahanap sa pangalan ay puwedeng ibang token na may parehong ticker." },
          { table: { head: ["Ano ang binabasa", "Saan", "Sagot na hinahanap"], rows: [
            ["Mint address", "Pool page sa DexScreener o GeckoTerminal", "Isang address na pareho sa lahat ng lugar"],
            ["Mint authority", "Mint account sa explorer o panel ng RugCheck", "Walang laman (revoked) o may address pa rin"],
            ["Freeze authority", "Parehong mint account", "Walang laman, maliban kung handa kang ma-freeze ang account mo"],
            ["Token-2022 extensions", "Listahan ng extension sa mint account", "Transfer hook, transfer fee, permanent delegate"]
          ] } },
          { p: "Kung buhay pa ang isa sa dalawang authority, malaki ang natitirang panganib at kakaunti na lang ang saysay ng susunod na hakbang: kayang mag-mint ng bagong supply o i-freeze ang account mo bago ka pa makabenta. Sa Token-2022 mint, may tatlo pang daan ang listahan ng extension na kayang harangin ang benta kahit walang freeze authority." }
        ]
      },
      {
        h2: "Hakbang 4–5: liquidity at lalim ng pool",
        blocks: [
          { p: "Kung maraming pool ang token, ang pinakamalalim ang pagbabatayan. Madalas, maliit na pool lang ang burned ang LP habang ang totoong kalakalan ay nasa ibang pool na hawak pa ng personal na wallet ang liquidity." },
          { ul: [
            "<b>Burn</b> — ipinadala ang LP token sa address na walang susi, kaya hindi na mababawi ang pool. Ito ang pinakamatibay na senyales.",
            "<b>Lock</b> — hinahawakan ng programa ang LP hanggang isang takdang petsa. Ang petsang iyon at kung puwedeng maaga itong buksan ang buong usapan.",
            "<b>Personal na wallet</b> — walang kasiguraduhan; kayang mawala ang laman ng pool sa isang transaksyon."
          ] },
          { p: "Tingnan din ang mint authority ng LP mint. Kung zero na ang supply ng LP pero buhay pa ang authority nito, kayang magdagdag ng bagong liquidity at magbago ang komposisyon ng pool. Hindi burn ang burn na kayang i-mint ulit." },
          { fine: "Ang lalim ng pool ay ikinukumpara sa posisyon mo, hindi sa presyo. Ang wallet na may 5% ng supply sa $30 libong pool ay malaking bahagi ng sell side; sa $500 libong pool, kayang lunukin ang parehong dami nang halos walang galaw." }
        ]
      },
      {
        h2: "Hakbang 6–7: distribusyon ng supply at pinagmulan ng pondo",
        blocks: [
          { p: "Ang bilang ng holder ay hindi sukatan ng kaligtasan. Kayang hatiin ang isang posisyon sa maraming wallet, kaya mukhang malawak ang listahan ng holder habang isang grupo lang ang may kontrol sa supply. Ang binabasa ay ang bahagi ng pinakamalaking wallet kapag inalis na ang pool address, tapos ang natitirang supply ng mga bumili sa launch slot." },
          { p: "Ang mga wallet na pinondohan ng parehong source, bumili ng halos parehong dami, sa parehong slot, ay isang kamay. Ipinapakita ito ng cluster map nang mas mabilis kaysa sa table, at kadalasan mas malaki ang pinagsamang supply nila kaysa sa pinakamalaking holder na nakikita." },
          { note: "Kung may dalawang address na may malaking bahagi at pareho silang pinondohan ng isang source, itanong kung magkano ang ibebenta nila — hindi kung ilan ang wallet sa listahan." }
        ]
      },
      {
        h2: "Hakbang 8: sell simulation, tapos isang maliit na round",
        blocks: [
          { p: "Ang pinakamalupit na bahagi ng problemang token ay hindi ang presyo kundi ang labasan. May token na kayang bilhin nang walang problema at hindi kayang ibenta. Doon, wala nang saysay ang presyo sa chart." },
          { ol: [
            "Patakbuhin ang sell simulation sa laki ng posisyon mo laban sa pinakamalalim na pool.",
            "Basahin ang agwat ng quote na presyo at ng average na matatanggap mo.",
            "Kung gusto mo pa ring pumasok, bumili ng maliit na dami at ibenta agad. Basahin ang error message ng transaksyon kung nabigo.",
            "Isulat ang resulta: bayad sa pagpasok, bayad sa paglabas, at ang agwat. Iyon ang presyo ng tiket mo, hindi ang lugi mo."
          ] },
          { warn: "Ang token na nabigo sa sell simulation ay hindi dapat bilhin, gaano man kaganda ang chart. Sagot na ang pagkabigong iyon." }
        ]
      },
      {
        h2: "Mga red flag sa labas ng walong hakbang",
        blocks: [
          { p: "Ang walong hakbang ay nagbabasa ng chain. May ilang bagay sa labas ng chain na madalas gamitin para mukhang mas maayos ang pagsusuri kaysa sa totoo." },
          { ul: [
            "<b>Badge at claim na audit</b> na hindi mabuksan: kung hindi ma-access ang ulat ng audit, ituring na wala ito.",
            "<b>Bayad na boost</b> sa mga page ng price tracker. Iyon ay patalastas, hindi pagtatasa.",
            "<b>Komento ng \"community takeover\"</b> sa chat room habang malaking bahagi ng supply ay nasa parehong kamay pa rin.",
            "<b>Maayos na pagtaas ng presyo na walang volume</b> sa manipis na pool: madaling gawin at madaling baliktarin.",
            "<b>Parehong ticker, ibang address</b> sa bawat link. Palaging itapat ang mint address bago mag-paste ng kahit ano."
          ] },
          { fine: "Isang ugali ang nagliligtas ng mas maraming pera kaysa sa anumang tool: i-paste ang mint address, at huwag kailanman hanapin ang token sa pangalan nito." }
        ]
      },
      {
        h2: "Ano ang hindi kayang patunayan ng pagsusuring ito",
        blocks: [
          { p: "Ang walang laman na authority at burned na LP ay hindi garantiya na tataas ang presyo. Binabawasan lang ng pagsusuri ang direktang daan ng team para kunin ang pera mo; ibang usapan ang demand sa market." },
          { p: "Hindi rin nakikita ang mga pangako sa labas ng chain: plano sa listing, usapan sa market maker, intensyon ng malaking wallet. Wala sa mga iyon ang nakasulat sa chain, at walang tool na kayang magbasa niyon." },
          { warn: "Litrato ng isang minuto ang pagsusuri. Kayang i-revoke ang authority mamayang gabi, at kayang ibenta bukas ng umaga ang malaking supply. Basahin ulit bago magdagdag ng posisyon, hindi lang bago bumili." }
        ]
      }
    ],
    howto: {
      name: "Ang ayos ng Solana token check sa limang minuto",
      description: "Mula sa mint address hanggang sell simulation, lahat sa libreng publikong datos at walang konektadong wallet.",
      totalTime: "PT5M",
      supply: "Mint address",
      steps: [
        { name: "Kunin ang mint address sa pool", text: "Buksan ang pool sa DexScreener o GeckoTerminal at kopyahin doon ang mint address. Huwag kumuha ng address sa komento o sa resulta ng paghahanap sa pangalan." },
        { name: "Basahin ang dalawang authority sa mint account", text: "Tiyaking walang laman ang mint authority at freeze authority. Kung buhay pa ang isa, malaki ang natitirang panganib at kakaunti na lang ang saysay ng ibang hakbang." },
        { name: "Tingnan ang Token-2022 extensions", text: "Kung Token-2022 ang mint, buksan ang listahan ng extension: transfer hook, transfer fee, permanent delegate, at default account state ay kayang harangin ang benta." },
        { name: "Hanapin ang pinakamalalim na pool at ang estado ng LP", text: "Gamitin ang pool na may pinakamalaking liquidity. Itapat ang supply ng LP mint sa balance ng burn address, o basahin ang petsa ng lock kung hinahawakan ito ng programa." },
        { name: "Basahin ang konsentrasyon at pinagmulan ng pondo", text: "Tingnan ang bahagi ng pinakamalaking wallet kapag inalis na ang pool, tapos ang natitirang supply ng mga bumili sa unang slot. Pagsama-samahin ang wallet ayon sa unang nagbayad ng fee." },
        { name: "Simulahin ang benta mo", text: "Patakbuhin ang sell simulation sa laki ng posisyon mo sa pool na iyon, at basahin ang average na presyo at bayad. Kung malayo ito sa quote, wala nang saysay sa ekonomiya ang paglabas." }
      ]
    },
    toolsHead: "Apat na libreng screen para sa ayos na ito",
    toolsIntro: "Walang wallet at walang sign-up, ipinapakita ng AutoCat ang parehong publikong datos na mano-mano mong binabasa sa explorer — dagdag pa ang paghahambing sa ulat ng ibang token.",
    tools: [
      ["Token scanner", "Isang paste ng mint address: mint at freeze authority, estado ng LP, konsentrasyon ng holder, at score ng kontrata sa isang screen.", "/#scanPanel"],
      ["Bundle X-ray", "Pinagsasama-sama ang mga bumili sa unang slot ayon sa pinagmulan ng pondo at kinukuwenta ang natitirang supply nila.", "/#bubblePanel"],
      ["Sell-impact simulator", "Ang average na presyo na matatanggap mo kung ibebenta ngayon ang laki ng posisyon mo sa pool na iyon.", "/#whale-cluster"],
      ["289 na nakasulat na scan", "Totoong halimbawa ng maganda at masamang ulat, para malaman mo kung ano ang normal na numero.", "/scan/"]
    ],
    faq: [
      ["Kailangan ba ng wallet o account para mag-check ng token sa AutoCat?", "Hindi. Publikong datos lang ang binabasa ng lahat ng pagsusuri at hindi ito humihingi ng wallet, pirma, o sign-up. Nagpa-paste ka lang ng mint address, at wala silang makukuha sa account mo dahil walang koneksyon sa account mo."],
      ["Gaano katagal ang token check bago bumili?", "Ang walong hakbang sa itaas ay kadalasang natatapos sa loob ng limang minuto kung simple ang pool at mint. Ang pinakamatagal ay ang sell simulation at ang maliit na buy-and-sell round, dahil totoong transaksyon ang dalawang iyon."],
      ["Mataas na risk score, ibig sabihin ba ay safe ang token?", "Hindi. Ang score ay nagbabasa ng kontrata — authority at ilang risk marker — hindi ng lalim ng pool, hindi ng konsentrasyon ng supply, at hindi ng intensyon ng malalaking holder. Ang token na may mataas na score sa manipis na pool ay kayang mawala ang malaking bahagi ng halaga sa isang benta."],
      ["Bakit sa pool kukunin ang mint address, hindi sa pangalan ng token?", "Dahil walang hanggan ang paggamit muli ng pangalan at ticker. Dalawang magkaibang token ay kayang gumamit ng parehong ticker, at madalas na mas bago at mas manipis ang binabahagi sa komento. Ang address mula sa pool page ang nagtitiyak na ang sinusuri mo ay ang token na talagang ipinagpapalit."]
    ],
    utm: "tl_guides_tokencheck"
  },

  /* ==================================================================
     TL · 2 — paano i-check ang rugpull
     ================================================================== */
  {
    lang: "tl",
    slug: "solana-rugpull-check",
    date: "2026-12-10",
    title: "Paano i-check ang rugpull sa Solana bago bumili",
    desc: "Paano i-check ang rugpull sa Solana: mint at freeze authority, LP burned o locked, konsentrasyon ng supply, at sell test. Apat na pagsusuri, publikong datos, walang wallet.",
    keywords: "paano i-check ang rugpull, rugpull solana, rug pull check, paano malalaman kung scam ang token, lp lock solana, freeze authority, rugcheck",
    eyebrow: "Gabay 01 · Pagsusuri bago bumili",
    h1: "Paano i-check ang rugpull sa Solana bago ka bumili",
    lede: "Ang rug pull ay hindi isang hakbang kundi apat na magkaibang daan na magkasunod na binuksan ng team: mag-mint ng bagong supply, i-freeze ang account mo, bawiin ang liquidity, o ibenta ang hawak nila sa manipis na pool. May sariling pagsusuri ang bawat daan, at ang pag-check ng isa lang ay hindi sagot.",
    badges: ["7 bahagi", "176 tool · libre", "Publikong datos", "Walang wallet"],
    tldr: [
      "Apat na daan ang rug pull sa Solana — bagong supply, freeze, pagbawi ng LP, at pagbenta ng malaking holder — at apat na magkaibang bagay ang kailangang basahin para sa bawat isa.",
      "Ang mataas na risk score ay hindi kasiguraduhan: binabasa nito ang kontrata, hindi ang pool, hindi ang distribusyon, at hindi ang kakayahang makalabas.",
      "Ang huling patunay ay isang maliit na buy-and-sell round. Kung hindi mabenta, wala nang ibang numero ang mahalaga."
    ],
    quick: {
      head: "Apat na daan paloob, apat na pagbasa",
      lines: [
        "<b>Bagong supply</b> — kung may laman ang mint authority, kayang mag-mint ng supply at ibenta sa pool kahit burned na ang LP.",
        "<b>Freeze</b> — kung buhay ang freeze authority, kayang i-lock ang account mo habang pataas ang presyo, at hindi ka makakabenta.",
        "<b>Pagbawi ng LP</b> — kung hindi burned o hindi locked ang LP, kayang alisin ang liquidity sa isang transaksyon.",
        "<b>Malaking holder</b> — kung isang kamay ang may malaking bahagi ng supply, ang benta nila sa manipis na pool ang pinakamabilis na rug pull."
      ]
    },
    sections: [
      {
        h2: "Ano ang rug pull sa Solana, at bakit hindi ito nakikita sa chart",
        blocks: [
          { p: "Ang rug pull ay anumang paraan ng pag-alis ng halaga na hindi mo kayang pigilan. Sa Solana, apat ang madalas: pag-mint ng bagong supply, pag-freeze ng token account, pagbawi ng liquidity sa pool, at pagbenta ng malaking bahagi ng supply sa pool na masyadong manipis." },
          { p: "Ang chart ay nagpapakita ng presyo at volume, hindi ng kakayahan ng kontrata, hindi ng may-ari ng liquidity, at hindi ng distribusyon ng supply. Kaya may mga token na maayos ang chart hanggang sa isang transaksyon na hindi mo nakita." },
          { note: "Ang unang tanong ay hindi kung magkano ang tataas, kundi kung kanino pa nakasalalay ang desisyon. Kung may hawak pa ng susi, may daan pa ang rug pull." }
        ]
      },
      {
        h2: "Unang dalawang linya: mint authority at freeze authority",
        blocks: [
          { p: "I-paste ang mint address sa Solana Explorer o Solscan, tapos hanapin ang mint section. Dalawang linya lang ang hinahanap: Mint Authority at Freeze Authority. Sa maraming explorer, ipinapakita ang walang laman bilang gitling, \"null\", o \"disabled\"." },
          { table: { head: ["Ano ang nakikita", "Ibig sabihin", "Gagawin"], rows: [
            ["Walang laman ang authority", "Walang makakapag-mint", "Pumunta sa liquidity at distribusyon"],
            ["May address ang authority", "Kayang magdagdag ng supply anumang oras", "Ituring na hindi fixed ang supply; bawasan o laktawan"],
            ["Program o PDA ang authority", "Kayang mag-mint, pero sa pamamagitan ng programa", "Basahin ang programa; hindi sapat ang label"],
            ["Buhay ang freeze authority", "Kayang i-freeze ang account mo kapag bumebenta", "Hiwalay na panganib, kadalasan mas delikado"]
          ] } },
          { p: "Kapag burned na ang LP pero buhay pa ang mint authority, hindi sagot ang \"LP burn\". Magkaibang daan ang LP at ang pag-mint, at pareho silang patungo sa parehong lugi." }
        ]
      },
      {
        h2: "LP burned ba o locked — at bakit kulang pa rin ito",
        blocks: [
          { ul: [
            "<b>Burned</b> — wala nang susi sa LP token, kaya hindi na mababawi ang liquidity. Ito ang pinakamatibay.",
            "<b>Locked</b> — hinahawakan ng programa hanggang isang petsa. Ang petsang iyon, at kung puwedeng maaga itong buksan, ang buong usapan.",
            "<b>Personal na wallet</b> — walang kasiguraduhan. Kayang mawala ang laman ng pool sa isang transaksyon."
          ] },
          { p: "Kung maraming pool ang token, ang pinakamalalim ang titingnan, dahil doon nangyayari ang totoong kalakalan. Madalas, maliit na pool ang may burned na LP habang ang malaking pool ay hawak pa ng personal na wallet." },
          { p: "Tingnan din ang mint authority ng LP mint. Kung zero na ang supply ng LP pero buhay pa ang authority nito, kayang magdagdag ng bagong liquidity at magbago ang komposisyon ng pool." },
          { warn: "Kulang ang burned na LP kung buhay pa ang mint authority: kayang mag-mint ng supply at ibenta ito sa pool mong pinagkatiwalaan." }
        ]
      },
      {
        h2: "Konsentrasyon ng supply at bundle wallet",
        blocks: [
          { p: "Hindi sukatan ng kaligtasan ang bilang ng holder. Kayang hatiin ang isang posisyon sa maraming wallet, kaya mukhang marami ang holder habang isang kamay lang ang may kontrol. Ang binabasa ay ang bahagi ng pinakamalaking wallet kapag inalis na ang pool, tapos ang natitirang supply ng mga bumili sa launch slot." },
          { ul: [
            "<b>Parehong nagbayad ng fee</b> ang isang grupo ng wallet sa unang slot: isang kamay lang iyon.",
            "<b>Halos parehong dami</b> ang binili ng maraming wallet sa loob ng ilang segundo: bundle iyon.",
            "<b>Fresh wallet</b> na pinondohan mula sa isang source bago ang launch: madaling itago pero pareho rin ang pinagmulan."
          ] },
          { fine: "Itanong kung magkano ang kayang ibenta ng pinakamalaking kamay, hindi kung ilan ang wallet sa listahan. Sa manipis na pool, ang isang benta lang ang sapat." }
        ]
      },
      {
        h2: "Ang sell test: ang tanging patunay na may labasan",
        blocks: [
          { p: "May mga token na kayang bilhin nang walang problema at hindi kayang ibenta: honeypot, freeze, transfer hook, o bayad sa benta na mas malaki sa natitirang halaga mo. Walang score ang makakapagsabi niyon nang tiyak, pero ang isang maliit na transaksyon ay kayang." },
          { ol: [
            "Patakbuhin muna ang sell simulation sa laki ng posisyon mo laban sa pinakamalalim na pool.",
            "Basahin ang agwat ng quote at ng average na matatanggap mo, kasama ang bayad sa benta.",
            "Bumili ng maliit na dami at ibenta agad. Basahin ang error message kung nabigo.",
            "Isulat ang bayad sa pagpasok at sa paglabas. Iyon ang presyo ng tiket bago mo pa isipin ang presyo."
          ] },
          { warn: "Ang token na hindi mabenta ay hindi dapat bilhin, gaano man kaganda ang chart o ang komunidad sa chat." }
        ]
      },
      {
        h2: "Apat na senyales sa labas ng chain",
        blocks: [
          { p: "May mga senyales na hindi nasa chain pero madalas nauuna sa rug pull. Hindi sila patunay, pero magkakasama silang nagpapababa ng oras na kailangan mong magdesisyon." },
          { ul: [
            "<b>Isang admin lang</b> sa Telegram o Discord na kayang mag-delete ng lahat ng usapan: walang kalaban-laban na komunidad.",
            "<b>Pangakong presyo</b> o \"tataas ng ilang beses mamayang gabi\": wala itong base sa datos at madalas senyales ng pump.",
            "<b>Bayad na boost</b> sa price tracker: patalastas, hindi pagtatasa.",
            "<b>Audit badge</b> na hindi mabuksan o walang petsa: ituring na wala."
          ] },
          { note: "Ang mga senyales sa labas ng chain ay hindi kapalit ng pagsusuri sa chain. Dagdag lang sila sa parehong desisyon." }
        ]
      },
      {
        h2: "Ano ang hindi kayang patunayan ng rug check",
        blocks: [
          { p: "Ang rug check ay nagpapababa ng tiyansa, hindi nag-aalis ng panganib. Ang walang laman na authority at burned na LP ay hindi garantiya na tataas ang presyo o na may buyer sa oras na gusto mong lumabas." },
          { p: "Hindi rin nakikita ang mga pangako sa labas ng chain, ang mga unlock sa hinaharap, at ang intensyon ng malaking holder. Wala sa mga iyon ang nakasulat sa chain." },
          { warn: "Litrato ng isang minuto ang pagsusuri. Kayang magbago ang authority o ang LP pagkatapos mong bilhin. Basahin ulit bago magdagdag ng posisyon." }
        ]
      }
    ],
    howto: {
      name: "Ang rug pull check sa apat na hakbang",
      description: "Mula sa mint address hanggang sell test, lahat sa libreng publikong datos at walang konektadong wallet.",
      totalTime: "PT5M",
      supply: "Mint address",
      steps: [
        { name: "Kunin ang mint address sa pool", text: "Kopyahin ang mint address mula sa pool page kung saan talaga ipinagpapalit ang token, para ang sinusuri mo ay ang totoong token at hindi ang kopya na may parehong ticker." },
        { name: "Basahin ang mint at freeze authority", text: "Sa mint account sa explorer, dapat walang laman ang dalawang iyon. Kung may address, alamin kung sino ang may hawak at ano ang kayang gawin bago ka magdesisyon sa laki ng posisyon." },
        { name: "Itapat ang LP sa pinakamalalim na pool", text: "Hanapin ang pool na may pinakamalaking liquidity. Itapat ang supply ng LP mint sa burn address, o basahin ang petsa ng lock kung hinahawakan ito ng programa." },
        { name: "Basahin ang konsentrasyon ng supply", text: "Tingnan ang bahagi ng pinakamalaking wallet kapag inalis na ang pool, tapos i-group ang mga bumili sa unang slot ayon sa pinagmulan ng pondo." },
        { name: "Subukan ang benta", text: "Patakbuhin ang sell simulation sa laki mo, tapos isang maliit na buy-and-sell round. Kung nabigo ang benta, sagot na iyon kahit gaano kaganda ang chart." }
      ]
    },
    toolsHead: "Apat na libreng pahina para sa parehong pagbasa",
    toolsIntro: "Walang wallet at walang sign-up, ipinapakita ng AutoCat ang parehong authority at LP na mano-mano mong binabasa sa explorer, dagdag ang konteksto mula sa ulat ng ibang token.",
    tools: [
      ["Token scanner", "Mint at freeze authority, estado ng LP, konsentrasyon ng holder, at score ng kontrata sa isang screen.", "/#scanPanel"],
      ["Glosaryo: rug pull", "Ano ang rug pull, ang apat na daan nito, at ang tinitignan sa bawat isa — kasama ang LP burn at ang authority.", "/glossary/rug-pull.html"],
      ["289 na nakasulat na scan", "Totoong ulat na may buhay at revoked na authority, magkatabi sa parehong format.", "/scan/"],
      ["Sell-impact simulator", "Pagkatapos basahin ang authority, tingnan kung magkano ang matitira kapag ibinenta ng isang kamay ang malaking supply sa pool na iyon.", "/#whale-cluster"]
    ],
    faq: [
      ["Paano ko malalaman kung rug pull ang isang Solana token?", "Wala pang isang senyales na kayang magsabi nang tiyak. Ang pinakamalapit ay pagsamahin ang apat na pagbasa: walang laman na mint at freeze authority, burned o locked na LP sa pinakamalalim na pool, walang isang kamay na may malaking bahagi ng supply, at isang benta na gumagana. Kung kulang ang isa, malaki pa rin ang natitirang panganib."],
      ["Bakit hindi sapat ang burned na LP?", "Dahil magkaibang daan ang LP at ang supply. Ang burn ay nagsasara ng daan sa pagbawi ng liquidity, pero kung buhay pa ang mint authority, kayang mag-mint ng bagong supply at ibenta ito sa pool. Kailangang sarado ang dalawa."],
      ["Ang mataas na risk score ba ay ibig sabihin na hindi rug pull?", "Hindi. Ang score ay nagbabasa ng kontrata at ilang risk marker, hindi ng lalim ng pool, hindi ng distribusyon ng supply, at hindi ng kakayahang makalabas. Maraming token na maayos ang score ay nawalan ng halaga dahil sa isang malaking benta sa manipis na pool."],
      ["May libre bang paraan para i-check ito nang walang wallet?", "Mayroon. Ang mint at freeze authority, ang LP, at ang distribusyon ay publikong datos, at kayang basahin sa explorer, sa DexScreener, at sa RugCheck nang walang konektadong wallet. Sa AutoCat, isang paste lang ng mint address ang kailangan at wala itong hinihinging sign-up."],
      ["Kailangan ko bang mag-sign up o magbigay ng email?", "Hindi. Walang account, walang email, at walang password na hinihingi — buksan lang ang page at ilagay ang mint address. Hindi rin ito humihingi ng seed phrase o private key, at walang wallet na ikinokonekta, kaya walang maitatransfer na pondo kahit mapindot ka nang mali."],
      ["May bayad ba, o kailangan ng API key?", "Libre. Gumagana ang 176 na tool nang walang bayad, walang paid API sa likod, walang card at walang trial, at walang API key na kailangan. Galing sa libreng public source ang datos (Solana RPC, RugCheck, DexScreener, Jupiter, GeckoTerminal); kapag hindi sumagot ang isang libreng feed, sinasabi ng card na wala pang datos sa halip na maghula ng numero."],
      ["Gumagana ba sa browser ng cellphone? Kailangan bang mag-install ng app?", "Walang ia-install: bumubukas ang autocatsol.com sa Chrome o Safari ng cellphone, at doon ka na magbabasa ng gabay at magche-check ng mint address. Mas mabagal sa cellphone ang mabibigat na scan, tulad ng cluster map ng maraming wallet, at puwedeng huminto kapag na-limit ang libreng feed; sasabihin ito ng page, subukan lang muli o gamitin ang computer."]
    ],
    utm: "tl_guides_rugpull"
  }
];

module.exports = { GUIDES_INTL_TL };
