/* =====================================================================
   Filipino (Tagalog) guide batch 2 — the three pages that take /tl/ from
   two to five.

   The first Filipino batch answered the two queries the Philippine market
   actually types — "libreng solana token check" and "paano i-check ang
   rugpull". Those two are the front door; they are not the whole question.
   A reader who has opened the mint account, or who has been told "burned
   na ang LP", still needs the three pages this file writes:

     1. /tl/guides/what-is-mint-authority.html
        what the mint authority is, where it is read, the three states
        that get confused on screen, and what revoking it does not fix
     2. /tl/guides/solana-bundle-wallet-check.html
        bundle wallets at launch: the first slot, the shared fee payer and
        funding source, the supply nobody sold, and the sell test
     3. /tl/guides/solana-lp-burn-vs-lock-check.html
        burned versus locked LP, the five-minute on-chain check, and the
        live LP mint authority a badge hides

   Copy is written in Filipino, with the on-chain terms kept in English the
   way a Filipino trader reads a chart (mint authority, freeze authority,
   LP lock, bundle, slippage). Same shape as the earlier batches: five or
   more sections, a three-line TL;DR, a quick-answer card, a HowTo of five
   steps, four free-tool cards and four FAQ entries. Free public data only,
   no wallet, no profit promise, no holder count, and a closing section on
   what the check cannot prove.
   ===================================================================== */
"use strict";

const GUIDES_INTL_TL2 = [

  /* ==================================================================
     TL · 3 — ano ang mint authority (the first field to read)
     ================================================================== */
  {
    lang: "tl",
    slug: "what-is-mint-authority",
    date: "2026-12-10",
    title: "Ano ang Mint Authority sa Solana? Ang karapatang mag-mint",
    desc: "Ang mint authority ay ang address na puwedeng mag-mint ng bagong supply. Saan ito binabasa sa mint account, tatlong sitwasyon na madalas paghaluin, at ano ang hindi nagbabago kahit i-revoke ito.",
    keywords: "ano ang mint authority, mint authority solana, mint authority tagalog, paano basahin ang mint authority, freeze authority, solana supply, i-revoke ang mint authority",
    eyebrow: "Gabay 06 · Batayan ng token",
    h1: "Ano ang mint authority, at bakit ito ang unang binabasa",
    lede: "Ang mint authority ay ang isang address na may karapatang mag-mint ng bagong supply ng token. Kung buhay pa ang address na iyon, puwedeng magbago bukas ang dami ng token na hawak mo nang walang anumang benta. Kaya binabasa ito bago ang chart, bago ang liquidity, at bago ang bilang ng holder.",
    badges: ["Isang field", "176 tool · libre", "Publikong datos", "Walang wallet"],
    tldr: [
      "<b>Mint authority</b> ang address na kayang pumirma sa mintTo instruction at magdagdag ng supply. Walang laman, maayos; may address, puwedeng tumaas ang supply kahit kailan.",
      "<b>Sa mint account ito binabasa</b>, hindi sa badge ng launchpad at hindi sa site ng proyekto.",
      "<b>Ang revoke ay isang daan lang ang isinasara</b>: nandiyan pa rin ang malaking holder, ang LP na walang lock, ang freeze authority at ang Token-2022 extensions — <a href=\"/#scanPanel\">libreng check na walang wallet dito</a>."
    ],
    quick: {
      head: "Isang field ng mint account na sumasagot sa maraming tanong",
      lines: [
        "<b>Walang laman</b> ang ibig sabihin, wala nang kayang mag-mint; ang supply na nasa sirkulasyon ngayon ang siyang buong supply habang-buhay.",
        "<b>May address</b> ang ibig sabihin, ang may hawak ng susi ay puwedeng magdagdag ng supply kahit kailan, kahit burned na ang LP.",
        "<b>Walang garantiya sa presyo</b>: puwedeng maibenta ang bagong supply, manatiling manipis ang pool, at hindi kusang tumataas ang demand.",
        "<b>Tingnan din ang LP mint</b>, dahil ang parehong uri ng authority sa LP token ang kayang magpalit ng laman ng pool."
      ]
    },
    sections: [
      {
        h2: "Depinisyon: isang address, isang karapatan",
        blocks: [
          { p: "Bawat SPL token ay may isang mint account. Tatlong bagay ang laman nito: ang supply na nasa sirkulasyon, ang bilang ng decimal, at dalawang opsyonal na address — ang mint authority at ang freeze authority. Ang mint authority ang nag-iisang address na kayang pumirma sa mintTo instruction, ibig sabihin, kayang magdagdag ng supply." },
          { p: "Kung walang laman ang field na iyon, walang susi na makakapagdagdag ng supply. Nakatakda ang supply: ang nasa sirkulasyon ngayon ang siyang buong supply habang-buhay — maliban kung ang mga holder mismo ang mag-burn ng token." },
          { note: "Huwag itong ipagkamali sa owner ng token program. Ang owner ng mint account ay ang SPL Token program, hindi ang team. Ang mint authority ang nagsasabi kung kayang tumaas ang supply, hindi ang owner ng account." }
        ]
      },
      {
        h2: "Bakit ito ang unang numero",
        blocks: [
          { p: "Ang pagdagdag ng supply ay pagpapaliit ng bahagi mo. Sa isang token na may isang bilyong supply, ang dagdag na isandaang milyon ay nagpapababa sa halaga ng bawat porsiyento mo nang halos siyam na porsiyento, nang hindi gumagalaw ang presyo. Aritmetika iyon, hindi opinyon." },
          { p: "Direkta ang daan: mag-mint ng bagong supply, ibenta sa pool, pababain ang presyo. Walang kailangang pahintulot, walang kailangang palitan sa kontrata, at hindi ito kayang pigilan ng bumili. Kaya kung buhay ang authority na ito, mas kaunti ang halaga ng ibang pagsusuri." },
          { warn: "Ang sagot na “burned na ang LP” ay hindi sagot sa tanong ng mint authority. Ang LP ang nagsasara ng liquidity; ang mint authority ang nagbabago ng supply. Dalawang magkaibang daan iyon, at parehong kayang magtapos sa parehong lugi." }
        ]
      },
      {
        h2: "Paano basahin sa explorer",
        blocks: [
          { p: "I-paste ang mint address sa Solana Explorer o Solscan at buksan ang mint section. Dalawang linya lang ang hahanapin: Mint Authority at Freeze Authority. Maraming explorer ang nagpapakita ng walang laman bilang gitling, “null” o “disabled”." },
          { table: {
            head: ["Ano ang nakikita", "Kahulugan", "Ano ang gawin ngayon"],
            rows: [
              ["Authority na walang laman o null", "Walang makakapag-mint", "Lumipat sa liquidity at distribusyon"],
              ["Wallet address sa authority", "May isang susi na kayang magdagdag ng supply kahit kailan", "Huwag ituring na fixed ang supply; bawasan o laktawan"],
              ["Program o PDA sa authority", "May minting, pero sa ilalim ng tuntunin ng program", "Basahin ang program, hindi lang ang pangalan"],
              ["Buhay ang freeze authority", "Puwedeng mag-freeze ng account mo kapag nagbebenta ka", "Ibang panganib, at madalas mas malaki"]
            ]
          } },
          { p: "Sa Token-2022 mint, tingnan din ang listahan ng extension: permanent delegate, transfer hook, transfer fee at default account state. Apat silang kayang harangin ang benta kahit walang freeze authority. Nasa <a href=\"/guides/token-2022-freeze-authority-risks.html\">gabay sa Token-2022 authority</a> ang gawain ng bawat isa." }
        ]
      },
      {
        h2: "Tatlong sitwasyon na nagkakahalo",
        blocks: [
          { p: "Halos lahat ng maling akala tungkol sa mint authority ay nagmumula sa tatlong bagay na magkamukha sa screen pero magkaiba sa chain." },
          { ul: [
            "<b>Ang “renounced” badge sa launchpad</b> ay larawan, hindi mint account. Puwedeng tama ito, puwedeng tumutukoy sa ibang bagay, at puwedeng luma na matapos palitan ang mint. Ang tanging buhay na pinagmulan ay ang mint account mismo.",
            "<b>Authority na hawak ng isang program</b> ay hindi revoke. Kung kayang i-upgrade ang program o may minting function ito, kayang tumaas ang supply — sa ibang daan lang.",
            "<b>Revoked ang mint, buhay ang freeze</b> ang pinakakaraniwang tambalan: nakatakda ang supply, pero puwedeng ma-lock ang account mo habang tumataas ang presyo."
          ] },
          { note: "Basahin ang dalawang linya nang sabay, hindi isa lang. Walang silbi ang fixed na supply kung puwedeng mag-freeze ng account, at walang silbi ang bukas na account kung kayang tumaas ang supply." }
        ]
      },
      {
        h2: "Paano i-revoke, at ano ang hindi nagbabago",
        blocks: [
          { p: "Ang revoke ay nangyayari sa mint account: sa pamamagitan ng <code>spl-token authorize &lt;mint address&gt; mint --disable</code>, o sa button ng launchpad na naghahanda ng parehong transaksyon. Kapag nakumpirma ang transaksyon, mananatiling walang laman ang field at hindi na ito muling mapupuno — kung kailangan pang magdagdag ng supply, bagong mint ang gagawin, at bagong token na iyon." },
          { p: "Isang bagay lang ang nagbabago pagkatapos ng revoke: walang makakapagdagdag ng supply. Ang listahan ng hindi nagbabago ay mahaba pa rin." },
          { ul: [
            "Puwedeng ibenta ng malaking holder ang supply niya sa parehong pool.",
            "Ang LP na hindi burned o locked ay kayang bawiin kahit kailan.",
            "Puwedeng i-freeze ng freeze authority ang account mo.",
            "Mananatiling buhay ang Token-2022 extensions, kasama ang permanent delegate at transfer fee."
          ] },
          { fine: "Ang pag-revoke ng mint authority ay isang linya sa mint account. Hindi ito audit, hindi garantiya, at hindi kapalit ng pagsusuri sa liquidity at distribusyon." }
        ]
      },
      {
        h2: "Ano ang hindi pinapatunayan ng authority",
        blocks: [
          { p: "Ang walang laman na authority ay isang bagay lang ang pinapatunayan: walang susi na makakapagdagdag ng supply. Hindi nito pinapatunayan na hindi magbebenta ang team, na tatagal ang liquidity, o na tataas ang presyo." },
          { p: "Ang mga pangako sa labas ng chain ay hindi nakikita: ang plano sa listing, ang kasunduan sa market maker, ang mga unlock sa hinaharap, at ang intensyon ng malaking wallet. Walang tool na bumibasa ng intensyon, at walang estado ng mint account ang pumapalit doon." },
          { warn: "Litrato ng isang minuto ang check na ito. Puwedeng iwanan ang authority kahit matapos kang bumili, o bukas na ito mula pa noon habang nakaimpake na ang supply sa ilang wallet. Basahin ulit bago magdagdag ng posisyon." }
        ]
      }
    ],
    howto: {
      name: "Ang mint authority check sa limang hakbang",
      description: "Mula sa mint address hanggang sa extension ng Token-2022, lahat sa libreng publikong datos at walang konektadong wallet.",
      totalTime: "PT5M",
      supply: "Mint address",
      steps: [
        { name: "Kunin ang mint address sa pool", text: "Kopyahin ang mint address mula sa pool page kung saan talaga ipinagpapalit ang token, para ang binabasa mo ay ang totoong token at hindi ang kopya na may parehong ticker." },
        { name: "Buksan ang mint account sa explorer", text: "I-paste ang address sa Solana Explorer o Solscan at buksan ang mint section. Huwag basahin ang site ng proyekto o ang badge ng launchpad bilang kapalit." },
        { name: "Basahin ang Mint Authority at Freeze Authority", text: "Dapat parehong walang laman. Kung may address sa alinman, alamin kung kanino ito at ano ang kayang gawin bago mo itakda ang laki ng posisyon." },
        { name: "Tingnan ang Token-2022 extensions", text: "Kung Token-2022 ang mint, tingnan ang permanent delegate, transfer hook, transfer fee at default account state, dahil kayang harangin ng mga ito ang benta mo." },
        { name: "Itapat sa mint ng LP", text: "Tingnan din ang mint ng LP token ng pool. Kung walang laman ang LP supply pero buhay pa ang authority, kayang mag-mint ng bagong liquidity at baguhin ang laman ng pool." }
      ]
    },
    toolsHead: "Apat na libreng pahina para sa parehong pagbasa",
    toolsIntro: "Walang wallet at walang sign-up, ipinapakita ng AutoCat ang parehong authority at extensions na mano-mano mong binabasa sa explorer, dagdag ang konteksto mula sa ulat ng ibang token.",
    tools: [
      ["Token scanner", "Mint at freeze authority, estado ng LP, konsentrasyon ng holder, at score ng kontrata sa isang screen.", "/#scanPanel"],
      ["Glosaryo: mint authority", "Maikling depinisyon at mga kaugnay na termino — freeze authority, authority renounced, Token-2022 — bawat isa may dapat tignan.", "/glossary/mint-authority.html"],
      ["289 na nakasulat na scan", "Totoong ulat na may buhay at revoked na authority, magkatabi sa parehong format.", "/scan/"],
      ["Sell-impact simulator", "Pagkatapos basahin ang authority, tingnan kung magkano ang matitira kapag ibinenta ng isang kamay ang malaking supply sa pool na iyon.", "/#whale-cluster"]
    ],
    faq: [
      ["Puwede bang ibalik ang mint authority pagkatapos i-revoke?", "Hindi. Kapag na-revoke, mananatiling walang laman ang field na iyon habang-buhay at walang transaksyon ang makakapuno muli. Kung kailangan pang magdagdag ng supply, bagong mint ang gagawin ng team, at ang bagong mint ay ibang token na may ibang address."],
      ["Ano ang pagkakaiba ng mint authority at freeze authority?", "Ang mint authority ay nagdadagdag ng supply, habang ang freeze authority ay nagpapalamig ng account para hindi ito makapagpadala o makapagbenta ng token. Pareho silang opsyonal na address sa iisang mint account at dapat basahin nang sabay, dahil magkaiba ang panganib na dala ng bawat isa."],
      ["Kung revoked ang mint authority, safe na ba ang token?", "Hindi kusa. Ang revoke ay nagsasara lang ng daan sa pagdagdag ng supply. Puwedeng nakaimpake pa rin ang supply sa ilang wallet, puwedeng isang address lang ang may-ari ng pool, at puwedeng harangin ng freeze authority o ng Token-2022 extensions ang labasan mo."],
      ["Bakit sinasabi ng site na renounced pero may authority sa mint account?", "Dahil larawan ang site at ang badge ng launchpad, hindi account. Puwedeng tama ang sinasabi nito, puwedeng ibang bagay ang tinutukoy, o puwedeng luma na ito matapos palitan ang mint. Ang bugtong na mababasa mo mismo sa explorer ang siyang tunay na pinagmulan."]
    ],
    utm: "tl_guides_mintauth"
  },

  /* ==================================================================
     TL · 4 — paano tingnan ang bundle wallets (the launch slot)
     ================================================================== */
  {
    lang: "tl",
    slug: "solana-bundle-wallet-check",
    date: "2026-12-10",
    title: "Paano tingnan ang bundle wallets sa isang Solana launch",
    desc: "Ang bundle ay maraming wallet na bumili sa unang slot. Paano hanapin ang parehong fee payer, dami at pinagmulan ng pondo, ang natitirang supply, at ang sell test na hindi kayang gawin ng scanner.",
    keywords: "solana bundle wallet check, paano tingnan ang bundle, bundle wallets solana, sniper wallet, launch slot, fee payer, distribusyon ng supply, solana token check",
    eyebrow: "Gabay 02 · Pagsusuri sa launch",
    h1: "Paano tingnan ang bundle wallets sa isang Solana launch",
    lede: "Ang bundle ay isang grupo ng wallet na bumili sa parehong sandali ng launch, kadalasan sa iisang slot, gamit ang iisang fee payer o pinagmulan ng pondo. Sa chart, isang berdeng kandila lang ang bundle. Sa chain, may bakas ito: magkakaparehong oras, magkakaparehong halaga, at magkakaparehong pinagmulan. Ito ang gabay sa pagbasa ng bakas na iyon — at sa hangganan nito.",
    badges: ["4 pagsusuri", "176 tool · libre", "Publikong datos", "Walang wallet"],
    tldr: [
      "<b>Bundle</b> ang sabay na pagbili ng maraming wallet sa unang slot. Hindi ito ilegal; ang tanong ng bumibili ay kung gaano karami sa supply ang hawak ng isang kamay at kailan ito ibebenta.",
      "<b>Tatlong bakas</b> ang naghahayag nito: parehong slot at fee payer, halos parehong dami sa loob ng ilang segundo, at isang pinagmulan ng pondo bago ang launch.",
      "<b>Ang natitirang supply at ang sell test</b> ang tunay na sagot — may bundle na maayos, at may token na walang bundle pero hindi kayang ibenta — <a href=\"/#scanPanel\">libreng check na walang wallet dito</a>."
    ],
    quick: {
      head: "Tingnan ang unang slot, tapos ang natitirang supply",
      lines: [
        "<b>Ang unang slot</b> ang buong kwento: kung ilang wallet ang bumili sa loob ng iisang bloke, at kung sino ang nagbayad ng fee para sa kanilang lahat.",
        "<b>Parehong dami sa magkaibang wallet</b> sa loob ng ilang segundo ay bundle. Iba-iba ang dami ng tunay na bumibili, dahil iba-iba ang laki ng wallet nila.",
        "<b>Ang pinagmulan ng pondo</b> ang pinakamatibay na bakas: iisang address na nagpadala ng SOL sa mga bagong wallet bago pa ang launch.",
        "<b>Ang natitirang supply</b> ang tunay na sukatan, hindi ang bilang ng wallet sa listahan. Itanong kung magkano ang kayang ibenta ng pinakamalaking kamay."
      ]
    },
    sections: [
      {
        h2: "Ano ang bundle, at bakit hindi ito nakikita sa chart",
        blocks: [
          { p: "Ang bundle ay hindi isang opisyal na feature ng Solana; gawi ito ng mga naglulunsad. Sa sandaling mabuo ang pool, maraming transaksyong nakahanda na ang sabay na pumapasok sa parehong slot, kaya ang unang kandila ay naglalaman ng dose-dosenang bili na hindi mo nakita. Sa chart, isang kandila; sa chain, isang bloke na may maraming buyer." },
          { p: "Bakit ito ginagawa: ang unang bumili ang may pinakamurang presyo, at kapag itinaas ng ibang buyer ang presyo, ibebenta ng bundle ang natitira. Sa madaling salita, ang bundle ay isang posisyong binili bago ka pa dumating, at ang tubo nito ay galing sa mga dumating pagkatapos." },
          { note: "Hindi lahat ng bundle ay mandarambong. May mga team na sinasadyang maglagay ng paunang liquidity sa maraming wallet para hindi maging isang benta ang buong pool. Iyon ang dahilan kung bakit ang bilang ng wallet ay hindi sagot; ang natitirang supply at ang pag-uugali ng benta ang sagot." }
        ]
      },
      {
        h2: "Ang unang slot: tatlong bagay na naghahayag ng bundle",
        blocks: [
          { p: "Buksan ang pool page sa DexScreener o GeckoTerminal, tapos ang transactions ng pool na iyon, at tingnan ang pinakaunang mga bili. Tatlong bagay lang ang hahanapin, at magkasama silang lumilitaw kapag bundle." },
          { ul: [
            "<b>Parehong slot at parehong fee payer.</b> Kung ang unang sampung bili ay may isang address na nagbayad ng fee para sa lahat, isang kamay ang naghanda niyon, gaano man karaming wallet ang ginamit.",
            "<b>Halos parehong dami sa loob ng ilang segundo.</b> Ang tunay na mga bumibili ay may iba-ibang laki ng posisyon; ang bundle ay may parehong numero na kinopya sa maraming wallet.",
            "<b>Iisang pinagmulan ng pondo.</b> Kung ang mga wallet ay bagong gawa at lahat natanggap ng SOL mula sa isang address bago ang launch, isang tao ang may hawak sa kanila."
          ] },
          { table: {
            head: ["Ano ang binabasa", "Saan", "Sagot na hinahanap"],
            rows: [
              ["Mga bili sa unang slot", "Transactions ng pool sa DexScreener o GeckoTerminal", "Ilang wallet ang bumili sa loob ng isang bloke"],
              ["Fee payer ng bawat bili", "Solscan o Solana Explorer, bawat transaksyon", "Isang address ba ang nagbayad para sa lahat"],
              ["Pinagmulan ng pondo", "Unang SOL transfer ng bawat bagong wallet", "Isang source ba, at kailan ito nangyari"],
              ["Natitirang balanse", "Token account ng bawat wallet ngayon", "Magkano pa ang hindi naibenta"]
            ]
          } }
        ]
      },
      {
        h2: "Ang natitirang supply ang tunay na sukatan",
        blocks: [
          { p: "Ang tanong na mahalaga ay hindi kung ilan ang wallet sa unang slot, kundi magkano sa supply ang hawak pa nila ngayon. Maraming bundle ang nagbebenta ng kalahati sa unang oras at nag-iiwan ng natitira para sa susunod na pagtaas; ang natitira iyon ang bubulusok sa pool kapag tumaas ang presyo." },
          { p: "Para sa bawat wallet sa unang slot, dalawang numero ang kailangan: ang binili nito noon, at ang hawak pa nito ngayon. Ang pagkakaiba ang naibenta na. Kung ang kabuuang hawak ng grupo ay malaki kumpara sa lalim ng pool, isang benta lang ang kayang magpabagsak ng presyo." },
          { ul: [
            "<b>Hawak pa ang lahat</b> — hindi pa nagbebenta ang grupo. Mas malaki ang panganib kapag tumaas ang presyo.",
            "<b>Naibenta na ang kalahati</b> — mas kaunti ang natitira, pero ang natitira ay maaaring nasa malaking wallet na naghihintay.",
            "<b>Lipat sa bagong wallet</b> — kung lumipat ang token sa bagong wallet na walang kasaysayan, hindi ito nabawasan; itinago lang ang bakas."
          ] },
          { fine: "Kung hindi kayang bilangin ang natitirang supply ng grupo, ituring na malaki ito. Ang hindi mo kayang sukatin ay hindi mo kayang balewalain." }
        ]
      },
      {
        h2: "Ang sell test at ang lalim ng pool",
        blocks: [
          { p: "Ang bundle check ay tungkol sa kung sino ang may supply. Ang sell test ay tungkol sa kung may labasan ka. Dalawang magkaibang tanong, at ang pangalawa ang mas madalas kalimutan." },
          { ol: [
            "Patakbuhin ang sell simulation sa laki ng posisyon mo laban sa pinakamalalim na pool, hindi sa unang pool na lumabas sa listahan.",
            "Basahin ang agwat ng quote at ng average na matatanggap mo, kasama ang fee sa benta at ang slippage.",
            "Bumili ng maliit na dami at ibenta agad. Kung nabigo ang benta, sagot na iyon.",
            "Isulat ang fee sa pagpasok at sa paglabas. Iyon ang presyo ng tiket bago mo pa isipin ang presyo."
          ] },
          { warn: "Sa manipis na pool, ang bundle na hawak pa ang malaking bahagi ay hindi lang panganib sa presyo; puwedeng maubos ang liquidity bago mo pa maibenta ang sa iyo." }
        ]
      },
      {
        h2: "Apat na senyales sa labas ng chain",
        blocks: [
          { p: "May mga senyales na hindi nakasulat sa chain pero madalas nauuna sa isang bundle na bumabagsak. Hindi sila patunay, pero magkakasama silang nagpapababa ng oras na kailangan mo para magdesisyon." },
          { ul: [
            "<b>Isang admin lang</b> sa Telegram o Discord na kayang mag-delete ng lahat ng usapan: walang komunidad na kayang sumagot.",
            "<b>Pangakong presyo</b> o “tataas ng ilang beses mamayang gabi”: walang base sa datos at madalas senyales ng pump.",
            "<b>Bayad na boost</b> sa price tracker: patalastas iyon, hindi pagtatasa.",
            "<b>Badge ng audit</b> na hindi mabuksan o walang petsa: ituring na wala."
          ] },
          { note: "Ang mga senyales sa labas ng chain ay hindi kapalit ng pagsusuri sa chain. Dagdag lang sila sa parehong desisyon, at hindi sila kayang basahin kapag wala ang komunidad." }
        ]
      },
      {
        h2: "Ano ang hindi kayang sabihin ng bundle check",
        blocks: [
          { p: "Ang bundle check ay nagpapaliit ng panganib, hindi nag-aalis nito. Ang isang bundle na maayos ang distribusyon ay puwedeng mawalan ng halaga dahil sa isang malaking benta ng non-bundle holder, at ang token na walang bundle ay puwedeng may buhay pang mint authority." },
          { p: "Hindi rin nito nakikita ang mga pangako sa labas ng chain, ang mga unlock sa hinaharap, at ang intensyon ng team. Wala sa mga iyon ang nakasulat sa chain, at walang scanner ang bumibasa ng intensyon." },
          { warn: "Litrato ng isang sandali ang check na ito. Puwedeng magbago ang distribusyon pagkatapos mong bilhin, kaya basahin ulit ang natitirang supply bago magdagdag ng posisyon." }
        ]
      }
    ],
    howto: {
      name: "Ang bundle check sa limang hakbang",
      description: "Mula sa unang slot hanggang sa natitirang supply, lahat sa libreng publikong datos at walang konektadong wallet.",
      totalTime: "PT6M",
      supply: "Mint address",
      steps: [
        { name: "Kunin ang mint address sa pool", text: "Kopyahin ang mint address mula sa pool page kung saan talaga ipinagpapalit ang token, para ang sinusuri mo ay ang totoong token at hindi ang kopya na may parehong ticker." },
        { name: "Buksan ang mga unang transaksyon", text: "Sa transactions ng pool, hanapin ang pinakaunang mga bili. Tandaan ang slot, ang fee payer ng bawat isa, at ang dami na binili ng bawat wallet sa loob ng ilang segundo." },
        { name: "Itapat ang pinagmulan ng pondo", text: "Para sa bawat bagong wallet sa unang slot, tingnan kung saan galing ang unang SOL. Kung isang address lang ang nagpadala bago ang launch, isang kamay ang may hawak sa kanila." },
        { name: "Bilangin ang natitirang supply", text: "Sa token account ng bawat wallet ngayon, tingnan kung magkano pa ang hawak. Itapat iyon sa lalim ng pinakamalalim na pool at itanong kung magkano ang kayang ibenta ng grupo." },
        { name: "Subukan ang benta", text: "Patakbuhin ang sell simulation sa laki mo, tapos isang maliit na buy-and-sell round. Kung nabigo o malaki ang slippage, sagot na iyon kahit gaano kaganda ang chart." }
      ]
    },
    toolsHead: "Apat na libreng pahina para sa parehong pagbasa",
    toolsIntro: "Walang wallet at walang sign-up, ipinapakita ng AutoCat ang parehong slot, fee payer at balanse na mano-mano mong binabasa sa explorer, dagdag ang konteksto mula sa ulat ng ibang launch.",
    tools: [
      ["Bundle X-ray", "Pinaghihiwalay ang mga bili ng unang slot at ipinapakita kung magkano pa ang hawak ng grupo.", "/#bubblePanel"],
      ["Fund trace", "Sinusundan ang unang SOL mula sa pinagmulan hanggang sa mga bagong wallet, para maging isang pangalan ang isang grupo.", "/#scanPanel"],
      ["Cluster map", "Ginuguhit ang daloy ng pondo sa pagitan ng malalaking wallet para makita ang grupo sa isang tingin.", "/#whale-cluster"],
      ["Sell-impact simulator", "Kinukuwenta ang average na tatanggapin mo at ang pagbaba ng pool kapag ibinenta ng grupo ang natitirang supply.", "/#whale-cluster"]
    ],
    faq: [
      ["Paano ko malalaman kung may bundle sa isang Solana launch?", "Tingnan ang mga transaksyon ng unang slot. Kung sampu o labindalawang bili ang nangyari sa loob ng isang slot, malamang na nakahanda na ang mga iyon at hindi dumating nang dahan-dahan. Pagkatapos, itapat ang fee payer, ang dami at ang pinagmulan ng pondo ng mga wallet na iyon — kapag pareho, isang kamay ang grupo."],
      ["Masama ba ang bundle sa launch?", "Hindi kusa. Ang pagbili sa sandaling dumating ang liquidity ay normal na gawi sa merkado at pinapayagan ng karamihan ng launchpad. Ang tunay na problema ay kapag ang parehong grupo ang may malaking bahagi ng supply at maaaring ibenta iyon sa manipis na pool bago ka pa makalabas."],
      ["Ang bagong wallet ba ay senyales agad ng bot?", "Hindi. Ang bagong wallet ay puwedeng bumibili lang na bagong bukas ang account. Ang tinitingnan ay ang pinagmulan ng pondo: kung iisang address ang nagbayad ng fee o nagpadala ng SOL sa lahat, isang kamay iyon, gaano man kabago ang bawat wallet."],
      ["May libre bang paraan para i-check ito nang walang wallet?", "Mayroon. Ang slot, fee payer, unang SOL transfer at kasalukuyang balanse ay publikong datos, at kayang basahin sa Solscan, sa Solana Explorer at sa DexScreener nang walang konektadong wallet. Sa AutoCat, isang paste lang ng mint address ang kailangan at walang hinihinging sign-up."]
    ],
    utm: "tl_guides_bundle"
  },

  /* ==================================================================
     TL · 5 — LP burn o LP lock (the liquidity promise)
     ================================================================== */
  {
    lang: "tl",
    slug: "solana-lp-burn-vs-lock-check",
    date: "2026-12-10",
    title: "LP Burn vs LP Lock sa Solana: pagkakaiba at pag-check",
    desc: "Ang LP burn at LP lock ay dalawang magkaibang pangako. Paano itapat ang LP supply sa burn address, basahin ang petsa at maagang labasan ng lock, at ang buhay na LP mint authority na hindi nakikita sa badge.",
    keywords: "lp burn vs lp lock, ano ang lp burn, paano i-check ang lp lock, solana liquidity burn, lp mint authority, incinerator address, rug pull solana, liquidity pool",
    eyebrow: "Gabay 07 · Pagsusuri ng liquidity",
    h1: "LP burn o LP lock? Ang tamang pag-check ng pool sa Solana",
    lede: "Halos lahat ng rug report ay isa sa dalawang bagay ang sinasabi tungkol sa liquidity: burned ang LP o locked ang LP. Hindi iisang pangako ang dalawang iyon, at wala sa kanila ang garantiya tungkol sa token. Ipinaliwanag ng gabay na ito ang pagkakaiba, ang limang minutong on-chain check na hindi umaasa sa badge, at ang mga bitag na natitira pagkatapos ng dalawang salita.",
    badges: ["5 minutong check", "176 tool · libre", "Publikong datos", "Walang wallet"],
    tldr: [
      "<b>Ang LP token</b> ang bahagi ng pool. Ang may hawak ng mga token na iyon ay kayang bawiin ang bahagi niya ng liquidity kahit kailan.",
      "<b>Burn</b> ang pagpapadala ng token sa address na walang may susi; permanente ito at nasusukat sa supply. <b>Lock</b> ay pangakong may petsa, at hindi burn.",
      "<b>Ang tunay na bitag</b> ay buhay na LP mint authority: burn na ang supply pero may kayang mag-mint ng bagong LP — <a href=\"/#scanPanel\">libreng check na walang wallet dito</a>."
    ],
    quick: {
      head: "Kung isang bagay lang ang titingnan, tingnan kung sino ang kayang mag-mint ng LP",
      lines: [
        "<b>Ang LP token</b> ang share ng pool; ang may-ari nito ay kayang maglabas ng bahagi niya ng liquidity.",
        "<b>Burn</b> ay permanente at nasusukat sa supply — hindi paniniwala, kuwenta.",
        "<b>Lock</b> ay pangakong nasa kamay ng isang program: tingnan ang petsa, ang maagang labasan, at kung kanina ang programa.",
        "<b>Bitag</b> ang buhay na LP mint authority: kahit burned ang LP, kayang mag-mint ng bagong LP at baguhin ang pool."
      ]
    },
    sections: [
      {
        h2: "Burn at lock: hindi isang pangako",
        blocks: [
          { p: "Dalawang salita ang ginagamit ng mga rug report tungkol sa liquidity, at madalas silang ituring na pareho. Sa totoo, dalawang magkaibang tanong ang sinasagot nila: ang burn ay nagtatanong kung nawasak ba ang susi, ang lock ay nagtatanong kung hanggang kailan mananatili ang susi sa ibang kamay." },
          { ul: [
            "<b>Burn</b> — ang LP token ay napunta sa address na walang pribadong susi. Hindi na sila makakagalaw habang-buhay, at nasusukat ito sa pamamagitan ng pagbasa ng supply.",
            "<b>Lock</b> — ang LP token ay nasa isang program na magpapalaya sa kanila sa takdang petsa. Totoong hadlang habang tumatagal ito, at ang halaga nito ay tatlong bagay: ang petsa, ang maagang labasan, at kung sino ang may kontrol sa programa.",
            "<b>LP na nasa wallet</b> — walang pangako. Kayang bawiin ng wallet na iyon ang buong pool kahit kailan."
          ] },
          { p: "Ang pinakakaraniwang pagkakamali ay ituring na burn ang isang lock. Ang lock na magbubukas sa loob ng tatlong araw ay hindi seguridad; takdang petsa lang ng panganib. Kung ang petsang iyon ay nasa loob ng panahong balak mong hawakan ang posisyon, bilangin mo ito bilang unlock ng token." },
          { note: "Wala sa dalawa ang nagbibigay katiyakan sa token. Isang pagsalakay ang liquidity; iba pang pagsalakay ang freeze authority ng mint, ang supply ng insider, at ang transfer hook ng Token-2022, at nasa ibang pahina ng report ang mga iyon." }
        ]
      },
      {
        h2: "Ang LP token sa isang talata",
        blocks: [
          { p: "Ang AMM pool ay isang palayok ng dalawang asset na kayang kalakalan ng kahit sino. Ang pagmamay-ari ng palayok ay nakasulat sa isang token: ang LP mint. Kung naglagay ka ng 10% ng halaga ng palayok, may 10% ka ng LP supply, at kayang mong palitan iyon sa 10% ng pool kahit kailan." },
          { p: "Kaya ang LP mint ang susi sa pool. Ang may malaking bahagi nito ay kayang maglabas ng ganito kalaking liquidity — at ang pagbawi ng liquidity ay siya mismong rug. Ang buong bokabularyo ng burn at lock ay sumasagot sa isang tanong: kanino ang susi, at puwede ba niyang gamitin ito." }
        ]
      },
      {
        h2: "Burn: permanente, at madaling i-check",
        blocks: [
          { p: "Ang LP burn ay pagpapadala ng LP token sa address na walang pribadong susi, para hindi na ito gumalaw habang-buhay. Sa Solana, ang karaniwang destinasyon ay ang incinerator address, 1nc1nerator11111111111111111111111111111111, at maraming launchpad ang nagsusunog doon sa oras ng migration." },
          { p: "Ang check sa burn ay kuwenta, hindi paniniwala. Basahin ang kabuuang supply ng LP mint, basahin ang balanse ng incinerator, at itapat. Kung nasa burn address ang buong supply, walang makakababawi ng pool. Kung 87% ang nandoon, may 13% sa ibang lugar — at ang tunay na tanong ay ang “ibang lugar” na iyon." },
          { ul: [
            "<b>Burn sa disenyo</b> — ginagawa ito ng launchpad sa migration. Pinakamainam na kalagayan, at madaling makita: ang LP supply ay na-mint at na-burn sa iisang proseso.",
            "<b>Team ang nag-burn mamaya</b> — minsan ilang buwan pagkatapos ng launch. Maayos, pero tingnan din ang nangyari bago ang burn.",
            "<b>Kalahating burn</b> — isang bahagi burned at isang bahagi nasa kamay ng isang tao. Ang natirang bahagi ang tunay na sagot, at madalas iyon ang sariling posisyon ng team."
          ] },
          { p: "Ang burn ang pinakamatibay na pahayag ng team tungkol sa liquidity, dahil kinukuha nito ang sarili nilang kapangyarihang gumalaw. Pinakamadali rin itong i-claim nang mali, dahil ang burn ng isang maliit na pool ay walang sinasabi tungkol sa pool kung saan talaga nakikipagkalakal ang mga tao." }
        ]
      },
      {
        h2: "Lock: pangakong may petsa",
        blocks: [
          { p: "Ang lock ay pagpapadala ng LP token sa isang program na humaharang sa kanila at nagpapalaya sa takdang oras. Maraming lugar ang lock sa Solana at hindi sila pareho: may program na hindi na mapapalitan at may takdang petsa, may vault na kayang bawiin ng admin ng team gamit ang susi nila, at may pangakong walang programa sa likod. Hindi ito pinag-iiba ng badge na may nakasulat na “LP LOCKED”." },
          { table: {
            head: ["Ano ang sinasabi ng report", "Ano ang titingnan", "Natitirang panganib"],
            rows: [
              ["100% burned ang LP", "LP supply na katumbas ng balanse ng incinerator", "Authority ng mint at ng token lang"],
              ["Locked, may petsa", "Address ng programa, oras ng unlock, kayang lumabas agad ng admin", "Maagang labasan, at ang petsang iyon mismo"],
              ["Locked, walang petsa", "Aling lock program, at kanino ito", "Hindi alam; ituring na walang lock"],
              ["Nasa wallet ang LP", "Kasaysayan ng wallet, at kaugnayan sa deployer", "Kayang bawiin ang buong pool kahit kailan"]
            ]
          } },
          { p: "Isang bagay pang hindi lumalabas sa badge: may lock program na kayang lumabas agad ng admin. Ang ganoong lock ay hindi burn kundi escrow — nasa ibang kamay ang token at kayang niyang bitawan o hawakan ito. Sa halip na basahin ang badge, basahin ang address ng programa at tingnan kung kaninong susi ang gumagana dito." }
        ]
      },
      {
        h2: "Ang limang minutong on-chain check",
        blocks: [
          { p: "Kayang gawin ito sa loob ng limang minuto sa block explorer, na walang tool. Ipinapakita ng AutoCat ang parehong numero na may badge na handa nang basahin — maginhawa iyon, pero hindi kapalit ng pag-aaral." },
          { ol: [
            "Hanapin ang pool kung saan talaga nangyayari ang kalakalan — hindi ang unang pool sa listahan ng token page, kundi ang may volumen. Puwedeng tatlo ang pool ng isang token, at nasa pinakamaliit ang burn.",
            "Buksan ang pool account at hanapin ang LP mint nito. Sa AMM, ang LP mint ay isang field ng pool state at ipinapakita ng explorer bilang LP token.",
            "Basahin ang supply ng LP mint, tapos ang balanse ng incinerator, at kung may lock program o vault, ang balanse ng mga iyon.",
            "Basahin ang authority ng LP mint. Kung may laman pa ang mint authority, kayang mag-mint ng bagong LP at kayang bawiin ang pool kahit burned na.",
            "Tingnan kung gaano kalaki sa buong liquidity ng token ang nasa pool na ito. Ang pool na may 4% ng liquidity ay teknikal lang ang burn; nasa ibang lugar ang natitira."
          ] },
          { fine: "Tip sa explorer: dapat magtapat ang supply ng LP mint at ang balanse ng incinerator hanggang lamport. Nag-i-round off ang badge sa porsiyento at kayang itago ang natirang 2% — sa pool na dalawang daang libong dolyar, apat na libong dolyar iyon na bawi na hindi lock." }
        ]
      },
      {
        h2: "Ang mga bitag na hindi ipinapakita ng badge",
        blocks: [
          { p: "Ito ang mga kalagayan kung saan sinasabi ng page na burned o locked ang LP pero kayang bawiin pa rin ang pool, o may label na hindi tumutugma sa kahulugan." },
          { ul: [
            "<b>Buhay na LP mint authority</b> — pinapatunayan ng burn na hindi na gumagalaw ang kasalukuyang LP. Ang authority ay nangangahulugang kayang mag-mint ng bagong LP at ibenta sa pool, o sirain ang kuwenta ng pool. Dapat revoked ang dalawang authority.",
            "<b>Freeze authority sa LP mint</b> — hindi nito naibabalik ang burned token, pero kayang i-freeze ang LP ng lock program, kaya nagiging permanente ang isang lock, o kayang i-freeze ang natirang bahagi na nasa vault.",
            "<b>Konsentradong liquidity (CLMM)</b> — posisyon ang liquidity doon, madalas nasa anyong NFT. Ang porsiyentong burned na mula sa LP mint ay puwedeng walang kahulugan doon dahil hindi homogenous na token ang mga posisyon.",
            "<b>Maraming pool</b> — ang burn ng pool na may sampung libong dolyar ay walang sinasabi tungkol sa pool na may ilang daang libo. Tingnan ang pool na may volumen.",
            "<b>Lock na kayang kanselahin ng nag-lock</b> — hindi badge, kundi programa ang basahin. Kung kayang bitawan ng admin key ang token, escrow itong may pangako."
          ] },
          { p: "Iyon ang dahilan kung bakit ipinapakita ng RugCheck panel ng AutoCat ang estado ng LP sa tabi mismo ng mint authority: magkaibang katotohanan sila, at mas malaki ang kahulugan kapag pinagsama. Ang burned na LP na may revoked na mint ay ibang bagay sa burned na LP na may buhay na mint." }
        ]
      },
      {
        h2: "Ano ang pinapatunayan at hindi ng LP check",
        blocks: [
          { p: "May pinapatunayan itong makitid at kapaki-pakinabang: kung may kayang mag-alis ng liquidity na kinakalakalan mo. Sinasara nito ang isang partikular na daan ng rug, at sulit itong tingnan tuwing bago pumasok dahil mura ito." },
          { p: "Hindi nito pinapatunayan na safe ang token. Kahit permanente ang lock ng pool, kayang ibenta ng pinakamalaking holder ang malaking bahagi ng supply, kayang magdagdag ng supply kung buhay ang mint authority, kayang mag-freeze kung buhay ang freeze authority, at kayang bumagsak sa zero ang presyo dahil walang gustong bumili." },
          { p: "Hindi rin nito pinapatunayan ang intensyon. Maraming tapat na proyekto ang hindi kailanman nag-lock ng LP, at maraming manloloko ang dumadating na may malaking “LOCKED” badge na ang susi sa pagbawi ay nasa sarili nilang bulsa." },
          { warn: "Tiyakin na ang petsa ng lock ay mas mahaba kaysa sa panahong balak mong hawakan ang posisyon, kung hindi, hindi iyon seguridad kundi panganib na nakaupo sa kalendaryo. Itala ang petsa ng unlock at tantiyahin nang maaga kung gaano pa ang lalim ng pool sa araw na iyon." }
        ]
      }
    ],
    howto: {
      name: "Ang LP burn at lock check sa limang hakbang",
      description: "Mula sa tamang pool hanggang sa authority ng LP mint, lahat sa publikong datos at isang block explorer.",
      totalTime: "PT5M",
      supply: "Address ng pool",
      steps: [
        { name: "Hanapin ang tamang pool", text: "Hanapin ang pool na may pinakamalaking volumen, hindi ang unang pool na lumabas sa token page, dahil doon nangyayari ang tunay na kalakalan at doon ang sagot na kailangan mo." },
        { name: "Buksan ang pool at hanapin ang LP mint", text: "Sa pool account, hanapin ang LP mint. Sa AMM, isang field ito ng pool state at ipinapakita ng explorer bilang LP token, at iyon ang susi sa laman ng pool." },
        { name: "Itapat ang supply sa burn address", text: "Basahin ang kabuuang supply ng LP mint at ang balanse ng incinerator, tapos ang balanse ng lock program o vault kung mayroon. Dapat magtapat ang supply at ang nandoon." },
        { name: "Basahin ang authority ng LP mint", text: "Kung may laman pa ang mint authority, kayang mag-mint ng bagong LP at bawiin ang pool kahit burned ang lumang LP, kaya dapat revoked ang dalawang authority." },
        { name: "Ihambing sa buong liquidity", text: "Tingnan kung gaano kalaki sa buong liquidity ng token ang nasa pool na iyon. Ang burn ng maliit na pool ay hindi sagot tungkol sa pool kung saan talaga nakikipagkalakal." }
      ]
    },
    toolsHead: "Apat na libreng pahina para sa parehong pagbasa",
    toolsIntro: "Walang wallet at walang sign-up, ipinapakita ng AutoCat ang parehong supply, burn address at authority na mano-mano mong binabasa sa explorer, dagdag ang konteksto mula sa ulat ng ibang pool.",
    tools: [
      ["Token scanner", "Estado ng LP, mint at freeze authority, konsentrasyon ng holder, at score ng kontrata sa isang screen.", "/#scanPanel"],
      ["Glosaryo: LP lock", "Ano ang LP lock at LP burn, ang burn address, at ang mga tuntunin ng lock na dapat tignan bago pumasok.", "/glossary/lp-burn.html"],
      ["289 na nakasulat na scan", "Totoong ulat na may burned at locked na LP, magkatabi sa parehong format.", "/scan/"],
      ["Sell-impact simulator", "Pagkatapos basahin ang LP, tingnan kung magkano ang matitira kapag ibinenta ng isang kamay ang natitirang supply sa pool na iyon.", "/#whale-cluster"]
    ],
    faq: [
      ["Ano ang pagkakaiba ng LP burn at LP lock?", "Ang burn ay pagpapadala ng LP token sa address na walang pribadong susi, kaya permanente at hindi na mababawi; ang lock ay paglalagay ng LP token sa isang program na nagpapalaya sa kanila sa takdang petsa. Ang burn ay kuwentang nasusukat sa supply, ang lock ay pangakong may petsa at may maagang labasan."],
      ["Paano ko i-check ang LP lock nang libre?", "Hanapin ang pool na may volumen, buksan ang pool account, hanapin ang LP mint, tapos itapat ang supply ng LP mint sa balanse ng incinerator at ng lock program. Ang authority ng LP mint ang huling basahin. Lahat iyon ay publikong datos sa Solscan o Solana Explorer, walang konektadong wallet."],
      ["Burned na ang LP, safe na ba ang token?", "Hindi. Ang burn ay nagsasara lang ng daan sa pagbawi ng liquidity. Kung buhay pa ang mint authority, kayang magdagdag ng supply at ibenta iyon sa parehong pool; kung buhay ang freeze authority, kayang i-freeze ang account mo; at kayang ibenta ng malaking holder ang bahagi niya kahit permanente ang lock."],
      ["Bakit may nagsasabing burned pero may laman pa ang LP mint authority?", "Dahil magkaibang field ang supply at authority. Pinapatunayan ng burn na hindi na gumagalaw ang kasalukuyang LP token, pero kung may laman pa ang mint authority, kayang mag-mint ng bagong LP at ibenta iyon sa pool. Dapat revoked ang dalawa, at sa burnt na LP lang hindi sapat ang isa."]
    ],
    utm: "tl_guides_lpburnlock"
  }
];

module.exports = { GUIDES_INTL_TL2 };
