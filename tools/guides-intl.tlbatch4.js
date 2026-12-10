/* =====================================================================
   Filipino guide batch 4 — the one page that takes /tl/ from seven to
   eight.

   The seven Filipino guides already answer the questions the Philippine
   market types first — the pre-buy check, the rug pull, the mint
   authority, bundle wallets at launch, LP burned or locked, the honeypot
   and the drainer signatures. The one topic that set is missing, and the
   one that /id/ carries beside the same seven, is the holder list:

     /tl/guides/read-solana-token-holder-distribution.html
       who holds the float once the pool is removed, why a bundle can
       look like a healthy crowd, and how to turn the list into an exit
       estimate against the pool's depth

   The topic already lives in German and Indonesian, so the hreflang pair
   this page adds has a twin on both sides; the English member is
   /guides/read-solana-token-holder-distribution.html.

   Same shape as the earlier Filipino batches: six sections, a three-line
   TL;DR, a quick-answer card, a HowTo of five steps, four free-tool
   cards and four FAQ entries. Copy is written in Filipino, free public
   data only, no wallet, no profit promise, no holder count.
   ===================================================================== */
"use strict";

const GUIDES_INTL_TL4 = [

  /* ==================================================================
     TL · 8 — basahin ang holder distribution
     ================================================================== */
  {
    lang: "tl",
    slug: "read-solana-token-holder-distribution",
    date: "2026-12-10",
    title: "Holder distribution ng Solana token: paano basahin",
    desc: "Hindi health score ang listahan ng holder. Paano alisin ang pool at exchange vault, makita ang bundle sa likod ng maraming wallet, at gawing exit estimate ang distribusyon — libre at walang wallet.",
    keywords: "holder distribution solana, top holders solana, token holder analysis, holder concentration, sino ang may hawak ng supply, bundle wallets, exit estimate solana",
    eyebrow: "Gabay 08 · Forensics ng supply",
    h1: "Paano basahin ang holder distribution ng isang Solana token",
    lede: "May listahan ng holder ang bawat token page, at halos lahat ng nagbabasa ay nagtatapos sa maling konklusyon: kakaunti ang holder, delikado; marami ang holder, malusog. Pareho silang hindi tumitingin sa dalawang bagay na mahalaga — sino ang may kontrol sa supply, at gaano karami nito ang maaaring ibenta sa labasan mo.",
    badges: ["Exit estimate", "176 tool · libre", "Publikong datos", "Walang wallet"],
    tldr: [
      "<b>Hindi holder ang pool.</b> Ang balanse nito ay liquidity at naibebenta lang sa pamamagitan ng trade, kaya hindi ito kasama sa concentration.",
      "<b>Maraming wallet ay puwedeng isang kamay.</b> Basahin ang funding trace kung saan galing ang unang pondo ng bawat wallet, hindi ang bilang ng address.",
      "<b>Gawing sell size ang distribusyon</b> at ihambing sa lalim ng pool — iyon ang buong dahilan ng pagbasa nito. <a href=\"/#scanPanel\">Simulan ang libreng pagbasa dito</a>."
    ],
    quick: {
      head: "Kung isang bagay lang ang titingnan mo, alisin muna ang pool",
      lines: [
        "<b>Hindi holder ang pool.</b> Supply ng pool ang hawak nito, at naibebenta lang iyon sa trade, hindi sa isang desisyon ng isang tao.",
        "<b>Exchange vault ay pinagsamang pondo ng customer</b>: tunay na sell pressure, pero hindi posisyon ng isang tao.",
        "<b>Maraming wallet ay puwedeng isang kamay.</b> Dosenang address na parehong slot ang binilhan at parehong pinagmulan ng pondo ay isang posisyon.",
        "<b>Gawing sell size ang distribusyon</b> at ihambing sa lalim ng pool. Iyon ang tanging tanong na kayang sagutin ng listahan."
      ]
    },
    sections: [
      {
        h2: "Bakit nakakalito ang bilang sa dalawang direksyon",
        blocks: [
          { p: "Ang bagong token na may maliit na pool ay madalas magpakita ng dalawa o tatlong dominante na account: ang pool at isang exchange vault. Ang natitira ay nakakalat sa maliliit na mamimili. Ang nagbibilang ng wallet ay nakakakita ng kakaunting holder at naghihinuha na concentrated ang token, samantalang ang float ay aktuwal na nakalat at ang dalawang malaking account ay hindi maaaring ibenta sa isang desisyon." },
          { p: "Ang bundled launch ay kabaligtaran ang ipinapakita: daan-daang wallet, walang malaking holder, at isang grupo ang may kontrol sa supply sa pamamagitan ng dalawampung address na bumili sa parehong slot. Mukhang malusog ang bilang at ganap ang kontrol." },
          { note: "Sinasagot ng bilang kung ilang address ang mayroon. Ang mahahalagang tanong ay sino ang makakabenta, gaano karami, at gaano karami ang kayang lunukin ng pool." }
        ]
      },
      {
        h2: "Ang mga dapat alisin, at bakit mahalaga ang bawat isa",
        blocks: [
          { p: "Bago magbigay ng anumang konklusyon, markahan ang apat na uri ng account na hindi basta mamimili. Ang bawat isa ay may sariling dahilan kung bakit hindi ito dapat bilangin bilang isang posisyong naghihintay magbenta." },
          { table: {
            head: ["Account", "Bilangin?", "Bakit"],
            rows: [
              ["Token account ng AMM pool", "Hindi", "Liquidity ito, naibebenta lang sa kurba ng pool"],
              ["Deposit vault ng exchange", "Ihiwalay ang tala", "Pondo ng customer, puwedeng i-withdraw at ibenta anumang oras"],
              ["Lock o vesting program", "I-talâ kasama ang petsa", "Magiging mabebenta sa araw ng release"],
              ["Burn address", "Hindi", "Walang key; inalis na ang supply"],
              ["Lahat ng iba", "Oo", "Ang mga wallet na ito ang magdedesisyon sa labasan mo"]
            ]
          } },
          { p: "Hindi kosmetiko ang mga pagbubukod. Ang token na 40% ng supply ay nasa pool ay mukhang sobrang concentrated sa hilaw na listahan, samantalang nakalat pala ang float sa daan-daang wallet. Ang token na ang pinakamalaking wallet ay exchange vault ay mukhang balyena, pero queue pala ito ng mga withdrawal." }
        ]
      },
      {
        h2: "Gawing exit estimate ang listahan",
        blocks: [
          { p: "Ang listahan ay nagiging kapaki-pakinabang kapag isinalin sa laki ng benta. Apat na hakbang, lahat mula sa publikong datos, at walang kailangang bayaran." },
          { ol: [
            "<b>Kunin ang top-five share ng float</b> matapos ang mga pagbubukod. Iyon ang concentration number na sulit ihambing sa ibang token.",
            "<b>Kunin ang pinakamalaking libreng wallet</b> at i-multiply ang hawak sa presyo. Iyon ang isang potensyal na benta.",
            "<b>Ihambing sa SOL side ng pool.</b> Kung malaking bahagi ng pool ang benta na iyon, kayang ilipat ng isang wallet ang presyo.",
            "<b>Ulitin sa pangalawa at pangatlong wallet.</b> Tatlong wallet na 5% ng supply ang tatlong labasan na nakapila sa likod mo."
          ] },
          { fine: "Isang madaling buod: ilang wallet ang kayang magbenta ng halagang katumbas ng ikasampu ng pool, at mukha bang isang kamay sila? Dalawang numero, parehong galing sa publikong datos." }
        ]
      },
      {
        h2: "Makita ang bundle sa likod ng listahan",
        blocks: [
          { p: "Ang grupo ng wallet na bumili sa parehong slot, pinondohan mula sa isang address, at halos magkapareho ang hawak ay isang posisyon. Nakikita ito ng holder list bilang maraming holder; nakikita ito ng cluster view bilang isang grupo na may pinagsamang share." },
          { ul: [
            "<b>Parehong slot</b>: isang dosenang bili sa slot ng launch, lahat lampas sa pinakamaliit na sukat.",
            "<b>Parehong pinagmulan ng pondo</b>: ang unang fee payer ng bawat wallet ay bumabalik sa isang address.",
            "<b>Parehong laki ng bag</b>: magkakalapit sa loob ng isang porsyento, binili sa loob ng ilang minuto.",
            "<b>Internal transfers</b>: paglipat ng token sa pagitan ng mga wallet pagkatapos ng launch, senyales na nagbabalanse ulit ang grupo."
          ] },
          { p: "Ang pinagsamang share ang numerong mahalaga, at karaniwang mas malaki ito kaysa sa pinakamalaking iisang holder. Sa bundled launch, kayang humawak ang grupo ng ikatlong bahagi ng float sa mga wallet na mukhang maliit isa-isa." }
        ]
      },
      {
        h2: "Ano ang hindi sinasabi ng distribusyon",
        blocks: [
          { p: "Hindi nito sinasabi kung kailan magbebenta ang sinuman. Ang concentrated na float ay puwedeng manatiling tahimik nang ilang buwan, at ang distributed na float ay puwedeng mag-panic nang sabay. Potensyal ang concentration, hindi intensyon." },
          { p: "Hindi rin nito sinasabi kung maganda ang token. Ang malawak na distribusyon na may burned na LP at walang demand ay maayos na nakalat na token na patungo pa rin sa zero." },
          { warn: "Huwag gamitin ang bilang ng holder bilang pamalit sa pagiging lehitimo. Ito ang pinakamadaling palakihin na numero, dahil kayang gumawa ng bundle ng kahit ilang holder sa halaga ng ilang fee." }
        ]
      },
      {
        h2: "Isang ayos ng pagbasa na gumagana",
        blocks: [
          { p: "Magsimula sa pool: lalim at kung sino ang may hawak ng LP. Pagkatapos ang listahan ng holder na may mga pagbubukod at top-five share. Pagkatapos ang cluster view para sa mga unang wallet. Pagkatapos ang kasaysayan ng pinakamalaking libreng wallet, para makita kung nagbebenta na ito." },
          { p: "Apat na pagbasa, lahat libre, at sabay nilang sinasagot ang tanging tanong na kayang sagutin ng distribusyon: kung bibili ako dito, sino ang nasa kabila ng labasan ko, at gaano karami sila?" },
          { fine: "Ipinapakita ng AutoCat ang mga top holder na wala ang pool at ang mga insider network kasama ang natitirang share sa isang card, ang pinakamabilis na bersyon ng pagkakasunod-sunod na ito." }
        ]
      }
    ],
    howto: {
      name: "Basahin ang holder distribution ng isang Solana token",
      description: "Limang pagbasa na ginagawang exit estimate ang listahan ng holder, sa maayos na ayos.",
      totalTime: "PT5M",
      supply: "Mint address",
      steps: [
        { name: "Kilalanin ang pool at mga vault", text: "Buksan ang holder list at markahan ang token account ng pool, mga exchange vault, lock program at burn address. Ito ang mga account na hindi malayang nagbebenta." },
        { name: "Kuwentahin ang adjusted top-five", text: "Alisin ang pool at ang burn address, pagkatapos kuwentahin ang share ng limang pinakamalaking natitirang wallet. Iyon ang concentration number na ihahambing sa ibang token." },
        { name: "Basahin ang mga unang wallet", text: "Pangkatin ang mga unang bumili ayon sa pinagmulan ng pondo at sa slot. Ang isang cluster ay isang kamay, at ang pinagsamang share nito ang overhang na binibilhan mo." },
        { name: "Ihambing sa lalim ng pool", text: "Gawing sell size ang pinakamalaking hawak at ihambing sa SOL side ng pool. Kung kayang ilipat ng isang wallet ang presyo, iayon ang sukat ng posisyon doon." },
        { name: "Balikan bago magdagdag", text: "I-screenshot ang listahan sa oras ng bili at tingnan muli kapag kumita ka na. Kung nandoon pa rin ang parehong mga wallet, sila ang nasa kabila ng labasan mo." }
      ]
    },
    toolsHead: "Ang mga libreng pagbasa sa likod ng gabay na ito",
    toolsIntro: "Publikong datos ang holder, cluster at lalim ng pool. Libre ang pagbasa at ilang minuto lang ang kailangan.",
    tools: [
      ["Concentration panel", "Mga top holder na wala ang pool, kasama ang top-ten share.", "/#whale-cluster"],
      ["Bundle X-ray", "Pinagpapangkat ang mga unang wallet ayon sa slot at pinagmulan ng pondo, at ipinapakita ang hawak pa nila.", "/#scanPanel"],
      ["Whale cluster map", "Ang parehong ugnayan na iginuhit bilang graph, mas madaling basahin kapag marami.", "/#bubblePanel"],
      ["Termino: holder concentration", "Ang depinisyon at ang mga panuntunan sa pagbubukod.", "/glossary/holder-concentration.html"]
    ],
    faq: [
      ["Mas ligtas ba ang token na maraming holder?", "Hindi laging. Kayang gumawa ng bundle ng daan-daang holder mula sa isang posisyon, at ang malusog na launch ay puwedeng magkaroon ng ilang daang tunay na mamimili. Ang tanong ay sino ang may kontrol sa supply at gaano karami nito ang kayang ibenta nang sabay — hindi ito sinasagot ng bilang."],
      ["Bakit ang pinakamalaking holder ay madalas ang liquidity pool?", "Dahil hawak ng pool ang token side ng reserve nito, na sa bagong token ay halos ang buong tradeable supply. Liquidity ang balanseng iyon, hindi posisyon, at naibebenta lang ito sa trade sa presyo ng pool, kaya hindi ito dapat bilangin bilang concentration."],
      ["Dapat bang bilangin ang exchange wallet bilang balyena?", "Tunay silang sell pressure, dahil ang deposit ng customer ay puwedeng i-withdraw at ibenta anumang oras, pero hindi sila desisyon ng isang tao. Ihiwalay ang tala: sinasabi nila na nakalista ang token sa isang lugar, hindi na kayang mag-dump ng isang holder."],
      ["Gaano karaming concentration ang sobra?", "Sapat para ang labasan ng isang holder ay magpalipat ng presyo nang higit sa kaya mong tanggapin. Depende ito sa pool, hindi sa takdang porsyento: kayang lunukin ng malalim na pool ang 25% ng supply, at hindi kayang lunukin ng $30k pool ang 10%."]
    ],
    utm: "tl_guides_holders"
  }
];

module.exports = { GUIDES_INTL_TL4 };
