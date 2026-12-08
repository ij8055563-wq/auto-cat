/* =====================================================================
   Localized guide batch 3 — five new high-intent topics, one per market.

     1. /ja/guides/token-2022-freeze-authority-risks.html
        Token-2022 extensions and the freeze authority (Japanese)
     2. /ko/guides/solana-lp-burn-vs-lock-check.html
        LP burned or locked, plus the live LP mint authority (Korean)
     3. /es/guides/solana-slippage-mev-protection.html
        Slippage, price impact and MEV (Spanish)
     4. /de/guides/read-solana-token-holder-distribution.html
        Reading the holder distribution (German)
     5. /fr/guides/solana-sniper-bot-detection.html
        Spotting sniper bots at launch (French)

   Each topic exists in one language for now, so the builder writes an
   hreflang set with no peers and points x-default at the English hub —
   no alternate ever targets a page that is not there. Every page also
   carries a three-line TL;DR under the hero (a shape answer engines can
   quote) and a terminal CTA tagged with its own utm_source.

   Copy is written in the page's language. Same rules as batches 1 and 2:
   free public data only, no wallet, no profit promise, no holder count,
   and a closing section on what the check cannot prove.
   ===================================================================== */
"use strict";

const GUIDES_INTL3 = [

  /* ==================================================================
     1 · Japanese — Token-2022 freeze authority and extensions
     ================================================================== */
  {
    lang: "ja",
    slug: "token-2022-freeze-authority-risks",
    utm: "ja_guides_token2022",
    title: "Token-2022のフリーズ権限：買う前にミントを読む方法",
    desc: "Token-2022の拡張機能のうち、買い手の出口を奪うもの——フリーズ権限、永久委任、既定アカウント状態、転送フックと転送手数料。ミントアカウントで無料に確認する順序と、確認しても分からないこと。",
    keywords: "Token-2022 フリーズ権限, Token-2022 拡張機能, ソラナ トークン 凍結, 永久委任, 転送フック, ソラナ ミント 確認",
    eyebrow: "ガイド 04 · トークン規格",
    h1: "Token-2022のフリーズ権限と、買う前に読むべき拡張機能",
    lede: "Token-2022はソラナの新しいトークン規格で、元の規格よりできることが多い——それが利点であり、同時に問題でもあります。ミントは、元の規格では表現できなかった拡張を持てます。アカウントを凍結する権限、保有者に代わって送金する委任、後から変えられる手数料。この記事は、それぞれが何をするのかを平易に説明し、買う前にミントを読む手順を示します。",
    badges: ["拡張機能の一覧", "176ツール・無料", "公開データ", "ウォレット不要"],
    tldr: [
      "Token-2022のミントは、元のSPL Tokenにはない拡張を持てます。危険なのは規格そのものではなく、どの拡張が、誰の手に残っているかです。",
      "買い手の出口を直接奪うのは三つです。<b>フリーズ権限</b>（アカウントを凍結して売却を止める）、<b>永久委任</b>（あなたの署名なしに送金できる）、<b>既定アカウント状態</b>（新しい口座が凍結状態で作られる）。",
      "確認は無料です。ミントアカウントを開くと拡張とその権限者が全部並びます。RugCheckはそのほとんどに印を付け、エクスプローラーはすべてを表示します。"
    ],
    quick: {
      head: "一つだけ見るなら、ミントに残っている権限です",
      lines: [
        "<b>フリーズ権限</b>は、その保有者があなたのトークン口座への送金を止められる権限です。買えるのに売れない状態を作れます。",
        "<b>永久委任</b>は、発行済みのトークンについては取り消せないToken-2022の拡張で、任意の口座からいつでもトークンを移せます。自己保管ではありません。",
        "<b>転送フックと転送手数料</b>は、送金のたびにコードを走らせ、一部を取ります。手数料率は権限者があとから上限まで上げられることがあります。",
        "<b>確認は無料</b>です。ミントアカウントに拡張と権限者がすべて載っています。価格や時価総額、保有者リストからは一切分かりません。"
      ]
    },
    sections: [
      {
        h2: "二つのトークン規格、一つのティッカー",
        blocks: [
          { p: "ソラナにはトークンの規格が二つあります。元のSPL Tokenプログラムは機能が小さく固定されています——ミント権限、フリーズ権限、小数桁、供給量。これまで取引してきたトークンのほとんどはこちらです。新しいToken-2022（Token Extensionsとも呼ばれます）は、そのすべてを保ちながら、トークンの振る舞いを変える任意のモジュールを追加できます。" },
          { p: "Token-2022のトークンのほとんどは、ごく普通のトークンです。拡張には実際の理由があります。規制対象の資産には凍結スイッチが要り、報酬型トークンには利息の計上が必要で、ゲームには譲渡不可のアイテムが要り、手数料を取る発行体には回避できない手数料が要ります。危険なのは規格ではなく、特定の権限の手に残った特定の拡張です。そして、チャートを見ている買い手にはそれがまったく見えないという事実です。" },
          { p: "どちらの規格でもルールは同じです。価格、時価総額、保有者リストからは分かりません。ミントアカウントを読む必要があります。" }
        ]
      },
      {
        h2: "買い手を傷つける拡張機能",
        blocks: [
          { p: "拡張は数十種類ありますが、買い手の出口に直接影響するものは限られます。次の表は、その中でも重いものです。" },
          { table: {
            head: ["拡張", "できること", "どれくらい気にするべきか"],
            rows: [
              ["フリーズ権限", "トークン口座を凍結し、持ち主の送金・売却を止める。Token-2022では新しい口座を最初から凍結状態で作ることもできる。", "高 — 生きたウォレットが持っていれば、買えても売れない"],
              ["永久委任", "一つのアドレスが、あなたの署名なしに任意の口座からトークンを移せる。発行済み分は取り消せない。", "非常に高 — 自己保管ではない"],
              ["転送手数料", "送金のたびに一定率を徴収し、手数料権限者へ送る。上限まで引き上げられることが多い。", "中 — コストであり、出口を高くする手段"],
              ["転送フック", "送金のたびにプログラムを走らせ、送金を拒否したり条件を付けたりできる。", "中〜高 — 許可リストやブロックが可能"],
              ["既定アカウント状態", "新しいトークン口座が凍結状態で作られ、権限者が解除するまで使えない。", "高 — 受け取ることも売ることもできない場合がある"],
              ["譲渡不可", "誰も譲渡できない。設計としてソウルバウンド。", "取引には致命的"],
              ["ミントクローズ権限", "ミントアカウントを閉じられる。おおむね事務的。", "単体では低"]
            ]
          } },
          { p: "このうち二つは独立した段落に値します。フリーズ権限と永久委任です。それ以外は送金の経済性を変えるだけですが、この二つは資産の支配を取り上げます。" }
        ]
      },
      {
        h2: "フリーズ権限 — 出口を止めるスイッチ",
        blocks: [
          { p: "ミントのフリーズ権限は、そのミントの任意のトークン口座を凍結できます。凍結された口座は受け取りはできますが、持ち主は送金できません。つまり、誰もあなたから買わないトークンを保有することになります。送金が巻き戻るからです。" },
          { p: "元の規格ではこれは単純な真偽値でした。権限があるか、恒久的に取り消されたかです。Token-2022は同じ考えを保ちつつ、既定アカウント状態の拡張を加えます。新しい口座を凍結状態で作り、権限者が解除するまで使えなくできます。この拡張を持つトークンは、売る前に保有者がホワイトリストに載ることを求めます。チームの解除が手作業なら、あなたの出口は誰かが返事をするかどうかにかかっています。" },
          { p: "修正はフリーズ権限の取り消しで、どちらの規格でも取り消しは不可逆です。一度取り消せば、誰も凍結できません。だからこそ「フリーズ権限: 取り消し済み」はラグ報告が最初に印字する項目の一つであり、規制目的のないトークンに生きたフリーズ権限があるのは、中立な事実ではなく赤信号です。" },
          { note: "凍結された口座は、価格が上がっても下がっても同じ状態です。チャートは何も語りません。ミントの権限だけが語ります。" }
        ]
      },
      {
        h2: "永久委任と既定アカウント状態 — 自己保管ではなくなる",
        blocks: [
          { p: "永久委任はToken-2022で最も強い拡張です。指定されたアドレスが、あなたの署名なしに、任意の口座からトークンを移したり焼却したりできます。発行済みのトークンについては取り消せません。この拡張を持つトークンを保有することは、自分のウォレットに保有することではなく、誰かのカストディに預けることに近くなります。" },
          { p: "正当な用途もあります。規制された証券、回収可能なロイヤルティ、ゲーム内資産の再配布などです。しかし買い手の側から見れば、その権限が誰にあるかを知るまで、リスクの大きさは分かりません。" },
          { ul: [
            "<b>永久委任のアドレス</b>が公開プログラムなら、条件がコードに書かれています。読めます。",
            "<b>通常のウォレット</b>なら、その人が善意で動く前提になります。前提は保証ではありません。",
            "<b>既定アカウント状態が凍結</b>なら、解除の手順が公開されているかを確認します。手作業の解除は、あなたの出口が人の対応待ちになることを意味します。"
          ] },
          { warn: "「永久委任あり、フリーズ権限なし」という組み合わせは、一見安全に見えます。フリーズできないだけで、送金はできます。どちらもあなたの支配ではないという点では同じです。" }
        ]
      },
      {
        h2: "転送フックと転送手数料 — 売るたびに取られる",
        blocks: [
          { p: "転送手数料は、送金のたびに一定率を徴収します。設定された上限まで、権限者が後から率を上げられることが一般的です。買うときは1%だった手数料が、売るときに5%になっている可能性があります。" },
          { p: "転送フックは、送金のたびに別のプログラムを呼びます。このプログラムは送金を拒否できます。許可リストにないアドレスへの送金を失敗させる、特定の条件を満たすまで送らせない、といった設計が可能です。ハニーポットの新しい作り方であり、買う前のチェックでは見えにくい部分です。" },
          { p: "この二つは、価格の話ではなくコストの話です。手数料10%のトークンを1回往復すると、それだけで20%が消えます。フックが売却を拒否するなら、コストは無限です。" },
          { p: "AutoCatのToken-2022インスペクターは、ミントの拡張とそれぞれの権限者を一覧にします。<a href=\"/#token2022Panel\">Token-2022パネル</a>で、買う前にどの拡張が有効かを見られます。" }
        ]
      },
      {
        h2: "ミントアカウントを5分で読む手順",
        blocks: [
          { ol: [
            "エクスプローラーでミントアドレスを開きます。トークンのページではなく、ミントそのものです。",
            "所有者がToken-2022プログラムか、元のSPL Tokenプログラムかを確認します。Token-2022なら拡張の節があります。",
            "ミント権限とフリーズ権限を読みます。「なし」以外なら、そのアドレスが誰かを確認します。",
            "拡張の一覧を開き、永久委任・転送フック・既定アカウント状態・転送手数料の有無を確認します。",
            "転送手数料があれば率と上限を、フックがあれば呼ばれるプログラムを確認します。",
            "最後に、実際に売れるかを少額で確かめます。読んだ内容と実行結果が違うこともあります。"
          ] },
          { p: "AutoCatの<a href=\"/#scanPanel\">スキャンパネル</a>は同じ値を要約して表示します。要約は便利ですが、原本はミントアカウントです。判断が重いときは必ず原本を読みます。" }
        ]
      },
      {
        h2: "この確認が教えてくれないこと",
        blocks: [
          { p: "権限がすべて取り消されていても、価格が上がる保証はありません。この確認は「チームがあなたの資産を直接動かせる経路」を減らすだけで、需要や流動性には何も触れません。" },
          { p: "拡張はあとから追加できません。ミント作成時に決まります。したがって、いま読んだ内容は変わらない——ただし、権限の保有者が変わることはあります。権限がウォレットにあるなら、そのウォレットが売却される可能性もあります。" },
          { p: "そして、チェーン外の約束は見えません。テレグラムで「凍結はしない」と言っていても、それはオンチェーンにありません。読めるのは権限の状態だけです。" },
          { warn: "この記事は投資助言ではありません。確認の結果は、何をどれだけ受け入れるかを数字にするだけです。買うかどうかは別の決定です。" }
        ]
      }
    ],
    howto: {
      name: "Token-2022のミントを5分で読む手順",
      description: "所有者、権限、拡張の順に読み、買う前に出口が残っているかを判断します。",
      totalTime: "PT5M",
      steps: [
        { name: "ミントアドレスを開きます", text: "エクスプローラーでミントそのものを開きます。トークンのマーケットページではありません。所有者のプログラム名が最初に出ます。" },
        { name: "トークンプログラムを確認します", text: "所有者がToken-2022プログラムなら、拡張の節があり、元の規格にはない項目が並びます。元のSPL Tokenなら、確認は権限二つで終わりです。" },
        { name: "ミント権限とフリーズ権限を読みます", text: "どちらも「なし」でなければ、そのアドレスが誰のものかを確認します。権限の取り消しは不可逆なので、取り消し済みは恒久的な安全線です。" },
        { name: "拡張の一覧を確認します", text: "永久委任、転送フック、既定アカウント状態、転送手数料の四つを探します。この四つが買い手の出口とコストに直接効きます。" },
        { name: "手数料率とフックのプログラムを読みます", text: "転送手数料は率と上限、フックは呼ばれるプログラムのアドレスを確認します。プログラムが公開されていれば、条件を読めます。" },
        { name: "少額で売却を試します", text: "読んだ内容と実際の挙動は違うことがあります。買う前に一度売って、通るか、いくら引かれるかを記録します。" }
      ]
    },
    toolsHead: "無料で読むための四つの画面",
    toolsIntro: "ウォレットも登録もなしで、ミントの権限と出口を確認できるAutoCatの画面です。",
    tools: [
      ["Token-2022インスペクター", "ミントの拡張と、それぞれを制御している権限者を一覧にします。", "/#token2022Panel"],
      ["RugCheckパネル", "権限・LP・危険フラグをまとめたスコアと一文の判定を出します。", "/#scanPanel"],
      ["プール深度ラダー", "売却量ごとにプールがどれだけ動くかを並べ、出口のコストを先に見せます。", "/#poolHealthPanel"],
      ["売却インパクト・シミュレーター", "保有量を一つの売却として入れたときの平均価格とコストを計算します。", "/#whale-cluster"]
    ],
    faq: [
      ["Token-2022のフリーズ権限はどう確認しますか？", "エクスプローラーでミントアドレスを開き、フリーズ権限の欄を読みます。アドレスが入っていれば権限は生きており、その保有者は任意のトークン口座を凍結できます。「なし」なら恒久的に取り消されています。AutoCatのスキャンパネルは同じ値を要約して表示し、Token-2022パネルは拡張の一覧まで出します。"],
      ["Token-2022は危険な規格なのですか？", "いいえ。規格そのものは中立で、拡張には規制資産、報酬、ゲーム内資産といった正当な用途があります。危険なのは、買い手がチャートからは見えない拡張が、生きた権限の手に残っている場合です。同じToken-2022でも、拡張がすべて取り消されていれば元の規格とほぼ同じように読めます。"],
      ["永久委任があるトークンは買ってはいけませんか？", "一律の答えはありませんが、意味を理解してから決めるべきです。永久委任があると、指定アドレスはあなたの署名なしにトークンを移せます。自己保管ではなく、そのアドレスへの信頼になります。公開プログラムなら条件を読めますが、通常のウォレットなら人の善意が前提になります。"],
      ["転送手数料はあとから変わりますか？", "多くの場合、変わります。ミント作成時に率と上限が決まり、手数料権限者が上限まで引き上げられます。買うときの率ではなく、上限を見てください。上限が5%なら、売るときに5%を取られる可能性を前提にサイズを決めます。"]
    ]
  },

  /* ==================================================================
     2 · Korean — LP burned or locked, and the live LP mint authority
     ================================================================== */
  {
    lang: "ko",
    slug: "solana-lp-burn-vs-lock-check",
    utm: "ko_guides_lp_burn_lock",
    title: "LP 소각과 락, 무엇이 다른가: 5분 온체인 확인",
    desc: "소각은 되돌릴 수 없고 락은 만료일이 있는 약속입니다. LP 민트 권한까지 포함해, 배지가 아니라 온체인 수치로 유동성을 확인하는 순서와 남는 함정.",
    keywords: "LP 소각 확인, LP 락 확인, 솔라나 유동성 확인, LP 민트 권한, 러그풀 유동성 회수, 솔라나 풀 확인",
    eyebrow: "가이드 04 · 유동성 점검",
    h1: "LP 소각과 락은 다릅니다 — 온체인으로 확인하는 방법",
    lede: "러그풀 리포트는 유동성에 대해 두 가지 중 하나를 말합니다. LP를 소각했다, 또는 LP를 락했다. 둘은 같은 약속이 아니고, 어느 쪽도 토큰에 대한 보장이 아닙니다. 이 글은 그 차이를 평이하게 설명하고, 배지에 기대지 않고 5분 안에 온체인 수치로 확인하는 절차와, 두 단어를 모두 통과하는 함정을 정리한 것입니다.",
    badges: ["4가지 확인", "176개 도구 · 무료", "공개 데이터", "지갑 없음"],
    tldr: [
      "LP 토큰은 풀의 지분입니다. 그 지분을 가진 사람이 풀의 유동성을 비례해서 빼갈 수 있으므로, 소각과 락은 결국 “누가 열쇠를 갖고 있고, 쓸 수 있는가”의 문제입니다.",
      "<b>소각</b>은 아무도 키를 갖지 못하게 만든 것이고, <b>락</b>은 만료일이 있는 약속입니다. 락은 해제일, 조기 해제 가능성, 프로그램 소유자 세 가지를 봐야 합니다.",
      "가장 흔한 함정은 <b>살아 있는 LP 민트 권한</b>입니다. LP 공급이 소각됐어도 민트 권한이 있으면 새 LP를 찍어 풀을 다시 만들 수 있습니다."
    ],
    quick: {
      head: "하나만 본다면, LP를 아직 찍어낼 수 있는지 보세요",
      lines: [
        "<b>LP 토큰</b>은 풀의 지분증서입니다. 지분만큼 언제든 유동성을 인출할 수 있으므로, 이 토큰을 쥔 사람이 풀의 열쇠를 쥔 사람입니다.",
        "<b>소각</b>은 그 지분을 아무도 통제하지 않는 주소로 보낸 것입니다. 되돌릴 수 없고, 공급량을 읽으면 검증됩니다.",
        "<b>락</b>은 프로그램이 지분을 보관하고 날짜에 풀어주는 것입니다. 만료일이 있는 계약이지 소각이 아닙니다.",
        "<b>함정</b>은 살아 있는 LP 민트 권한입니다. 소각된 공급 + 새 LP를 찍을 수 있는 지갑 = 여전히 비울 수 있는 풀입니다."
      ]
    },
    sections: [
      {
        h2: "LP 토큰 한 문단으로 이해하기",
        blocks: [
          { p: "자동화 마켓 메이커(AMM) 풀은 두 자산이 담긴 항아리이고, 누구나 그 항아리와 거래할 수 있습니다. 항아리의 소유권은 토큰으로 표현됩니다. LP 민트입니다. 풀 가치의 10%를 넣었다면 LP 공급의 10%를 갖고, 언제든 그것을 풀의 10%로 바꿀 수 있습니다." },
          { p: "그래서 LP 민트는 풀의 열쇠입니다. 큰 지분을 가진 사람은 그만큼의 유동성을 빼갈 수 있고, 그것이 유동성 회수(liquidity pull)입니다. 소각이니 락이니 하는 어휘는 전부 한 가지 질문에 답하기 위한 것입니다. 누가 열쇠를 갖고 있고, 그 사람이 쓸 수 있는가." },
          { p: "어느 답도 토큰 자체를 보호하지는 않습니다. 유동성은 공격 경로 하나이고, 민트의 프리즈 권한, 인사이더 물량, Token-2022 전송 훅은 다른 경로이며 리포트의 다른 페이지에 있습니다." }
        ]
      },
      {
        h2: "소각 — 되돌릴 수 없고, 산수로 검증됩니다",
        blocks: [
          { p: "LP를 소각한다는 것은 LP 토큰을 개인키가 존재하지 않는 주소로 보내는 것입니다. 그러면 그 토큰은 다시는 움직일 수 없습니다. 솔라나의 대표적인 목적지는 소각 주소 1nc1nerator11111111111111111111111111111111이고, 여러 런치패드가 마이그레이션 과정에서 여기로 소각합니다." },
          { p: "소각 검증은 신뢰가 아니라 산수입니다. LP 민트의 총공급을 읽고, 소각 주소가 보유한 잔액을 읽고, 비교합니다. 공급의 100%가 소각 주소에 있으면 아무도 풀을 인출할 수 없습니다. 87%가 있으면 13%는 다른 곳에 있고, 그 다른 곳이 중요한 것입니다." },
          { ul: [
            "<b>설계상 소각</b> — 런치패드가 마이그레이션 때 소각합니다. 가장 좋은 경우이고 확인도 쉽습니다. 공급이 생성되고 같은 흐름에서 소각됩니다.",
            "<b>나중에 팀이 소각</b> — 수동 소각이고, 런치 1년 뒤일 수도 있습니다. 나쁘지 않지만 소각 전에 무슨 일이 있었는지를 봐야 합니다.",
            "<b>부분 소각</b> — 일부만 소각하고 일부는 들고 있습니다. 들고 있는 지분이 실제 답이고, 그것이 팀의 포지션인 경우가 많습니다."
          ] },
          { note: "소각은 팀이 유동성에 대해 할 수 있는 가장 강한 선언입니다. 자기 손으로 행동할 능력을 없애기 때문입니다. 동시에 가장 쉽게 오해를 만드는 말이기도 합니다. 두 번째로 작은 풀을 소각해도, 사람들이 실제로 거래하는 풀에 대해서는 아무것도 증명하지 않습니다." }
        ]
      },
      {
        h2: "락 — 만료일이 있는 약속",
        blocks: [
          { p: "락은 LP 토큰을 프로그램에 맡기고 일정에 따라 돌려받는 방식입니다. 지속되는 동안은 실제 제약이고, 다음 세 가지에 대해서만 유효합니다. 해제일, 조기 해제 가능 여부, 프로그램을 누가 통제하는가." },
          { p: "솔라나에는 락을 제공하는 곳이 여러 군데 있고, 서로 같지 않습니다. 고정된 해제일을 가진 불변 프로그램도 있고, 같은 팀이 토큰을 되찾을 수 있는 관리자 통제 금고도 있고, 프로그램 없이 공개 약속만 한 지갑도 있습니다. “LP LOCKED” 배지는 이 셋을 구분하지 않습니다." },
          { table: {
            head: ["리포트에 나오는 말", "실제로 확인할 것", "남는 위험"],
            rows: [
              ["LP 100% 소각", "LP 공급 = 소각 주소 잔액", "민트 권한과 토큰 자체의 권한만"],
              ["LP 락, 날짜 표시", "프로그램 주소, 해제 시각, 관리자가 조기 해제할 수 있는지", "조기 해제, 날짜 자체"],
              ["LP 락, 날짜 없음", "락 프로그램이 무엇이고 누가 소유하는지", "알 수 없음 — 락이 아닌 것으로 취급"],
              ["LP를 지갑이 보관", "그 지갑의 이력과 배포자와의 관계", "언제든 전액 인출 가능"]
            ]
          } },
          { p: "3일 뒤 만료되는 락은 안전 기능이 아니라 예정된 위험입니다. 해제일이 내 보유 기간 안에 있다면, 토큰 언락을 계획하듯 계획해야 합니다. 날짜를 알고, 그때 풀에 얼마나 깊이가 남을지 알아야 합니다." }
        ]
      },
      {
        h2: "함정 — 살아 있는 LP 민트 권한",
        blocks: [
          { p: "소각과 락을 확인했다면, 그다음에 볼 것이 LP 민트의 권한입니다. 소각으로 공급이 0이 되었더라도 LP 민트 권한이 살아 있으면, 그 권한을 가진 지갑이 새 LP를 찍어 풀에 넣을 수 있습니다." },
          { p: "왜 위험한가. 소각은 “지금 존재하는 지분을 아무도 못 쓴다”는 뜻이지, “앞으로 지분이 생기지 않는다”는 뜻이 아닙니다. 새 LP를 찍어 풀에 넣고, 그 LP를 자기 지갑에 두고, 다시 빼가면 됩니다. 소각된 LP와 살아 있는 민트 권한의 조합은 안전해 보이게 만든 풀입니다." },
          { p: "확인은 간단합니다. LP 민트 주소를 열고 민트 권한 항목을 봅니다. 주소가 있으면 살아 있는 것이고, 그 주소가 배포자나 팀 지갑인지 확인합니다. 없으면 새 LP를 만들 수 없습니다." },
          { warn: "“LP 소각 완료”라는 문구는 흔히 LP 공급에 대한 이야기이고, 민트 권한은 언급하지 않습니다. 두 가지를 같이 봐야 문장이 완성됩니다." }
        ]
      },
      {
        h2: "5분 온체인 확인 순서",
        blocks: [
          { ol: [
            "실제로 거래되는 풀을 찾습니다. 토큰 페이지의 첫 풀이 아니라, 거래량이 있는 풀입니다.",
            "LP 민트 주소를 확인하고 총공급을 읽습니다.",
            "소각 주소의 잔액과 비교합니다. 100%면 인출 불가, 일부면 나머지가 어디 있는지 찾습니다.",
            "락이라면 프로그램 주소, 해제 시각, 조기 해제 가능성을 읽습니다.",
            "LP 민트의 민트 권한을 확인합니다. 살아 있으면 소각은 반쪽짜리입니다.",
            "남은 위험을 적습니다. 유동성은 여러 공격 경로 중 하나일 뿐입니다."
          ] },
          { p: "AutoCat의 <a href=\"/#scanPanel\">스캔 패널</a>은 RugCheck 리포트에서 LP 락 비율과 권한 상태를 함께 보여줍니다. 배지는 요약이고, 원본은 LP 민트와 풀 계정입니다." }
        ]
      },
      {
        h2: "소각과 락이 보장하지 않는 것",
        blocks: [
          { p: "LP가 완전히 소각되어도, 민트 권한이 살아 있으면 공급을 찍어 팔 수 있습니다. 프리즈 권한이 살아 있으면 계정을 얼려 매도를 막을 수 있습니다. 인사이더가 물량을 들고 있으면 언제든 던질 수 있습니다. 유동성은 확인 항목 중 하나이고, 가장 싸게 확인되는 항목입니다." },
          { p: "또한 락은 시간이 지나면 사라집니다. 오늘 확인한 락이 다음 주에 만료되면, 오늘의 안전은 다음 주의 위험이 됩니다. 확인은 시점의 상태이고, 상태는 바뀝니다." },
          { p: "그리고 소각은 가격에 대해 아무 말도 하지 않습니다. 유동성이 묶여 있다는 것과 그 가격에 사는 사람이 있다는 것은 다른 문제입니다." },
          { warn: "이 글은 투자 권유가 아닙니다. 확인 결과는 남는 위험을 숫자로 바꿀 뿐이고, 그 숫자를 얼마로 감당할지는 본인의 결정입니다." }
        ]
      }
    ],
    howto: {
      name: "LP 소각과 락을 5분에 확인하는 순서",
      description: "거래되는 풀을 찾고, LP 공급과 소각 잔액을 비교하고, 락의 조건과 민트 권한까지 읽습니다.",
      totalTime: "PT5M",
      steps: [
        { name: "거래되는 풀을 찾습니다", text: "토큰에 풀이 여러 개면 거래량이 가장 큰 풀을 기준으로 삼습니다. 작은 풀의 LP만 소각된 경우가 흔합니다." },
        { name: "LP 민트의 총공급을 읽습니다", text: "풀 계정에서 LP 민트 주소를 확인하고, 그 민트의 총공급을 읽습니다. 이것이 풀의 전체 지분입니다." },
        { name: "소각 주소 잔액과 비교합니다", text: "소각 주소가 보유한 LP를 읽고 총공급과 비교합니다. 100%가 아니면 나머지 지분이 어느 지갑에 있는지 찾습니다." },
        { name: "락의 세 가지 조건을 읽습니다", text: "락 프로그램 주소, 해제 시각, 관리자의 조기 해제 가능성을 확인합니다. 날짜가 없는 락은 락이 아닌 것으로 취급합니다." },
        { name: "LP 민트 권한을 확인합니다", text: "민트 권한이 살아 있으면 새 LP를 찍어 풀을 다시 만들 수 있습니다. 권한 주소가 배포자 지갑인지 확인합니다." },
        { name: "남은 위험을 적습니다", text: "유동성 외에 민트 권한, 프리즈 권한, 인사이더 물량을 함께 적고, 그중 감당할 수 없는 것이 있으면 건너뜁니다." }
      ]
    },
    toolsHead: "무료로 확인하는 네 가지 화면",
    toolsIntro: "지갑도 가입도 없이, 같은 수치를 화면에서 확인할 수 있습니다.",
    tools: [
      ["RugCheck 패널", "LP 락 비율, 민트·프리즈 권한, 위험 플래그를 한 카드에 모읍니다.", "/#scanPanel"],
      ["풀 헬스 · 깊이", "풀의 깊이와 집중도를 보여주고, 큰 매도가 어디서 막히는지 계산합니다.", "/#poolHealthPanel"],
      ["번들 X-ray", "초기 지갑의 남은 물량을 계산해, 유동성과 별개의 매도 벽을 보여줍니다.", "/#bubblePanel"],
      ["매도 임팩트 시뮬레이터", "내 매도 규모가 풀에서 받을 평균 가격과 비용을 숫자로 보여줍니다.", "/#whale-cluster"]
    ],
    faq: [
      ["LP 소각과 락은 무엇이 다른가요?", "소각은 LP 토큰을 아무도 통제하지 않는 주소로 보내 되돌릴 수 없게 만든 것이고, 락은 프로그램이 보관하다가 정해진 날짜에 풀어주는 것입니다. 소각은 영구적이고 산수로 검증되며, 락은 만료일과 조기 해제 가능성, 프로그램 소유자에 따라 의미가 달라집니다. 락이 3일 뒤 끝난다면 그 3일만 유효한 제약입니다."],
      ["LP가 소각되면 유동성 회수는 불가능한가요?", "LP 공급이 100% 소각되었다면 그 풀에서는 인출할 수 없습니다. 다만 확인할 것이 남습니다. LP 민트 권한이 살아 있으면 새 LP를 찍어 풀을 다시 만들 수 있고, 소각된 것이 사람들이 실제로 거래하는 풀이 아닌 작은 풀일 수도 있습니다. 공급과 소각 잔액, 민트 권한을 함께 봐야 합니다."],
      ["락 배지가 있으면 안전한가요?", "배지는 락의 내용을 구분하지 않습니다. 해제일이 언제인지, 관리자가 조기 해제할 수 있는지, 프로그램이 불변인지에 따라 의미가 완전히 달라집니다. 날짜가 표시되지 않은 락은 확인할 수 없는 약속이므로, 락이 없는 것으로 취급하는 편이 안전합니다."],
      ["유동성이 안전하면 토큰도 안전한가요?", "아닙니다. 유동성은 여러 공격 경로 중 하나입니다. 민트 권한으로 공급을 찍거나, 프리즈 권한으로 매도를 막거나, 인사이더가 물량을 던지는 경로는 LP와 별개로 존재합니다. 유동성 확인은 가장 싸게 끝나는 항목이고, 그것으로 확인이 끝나지는 않습니다."]
    ]
  },

  /* ==================================================================
     3 · Spanish — slippage, price impact and MEV
     ================================================================== */
  {
    lang: "es",
    slug: "solana-slippage-mev-protection",
    utm: "es_guides_slippage_mev",
    title: "Slippage y MEV en Solana: cuánto cuesta tu orden",
    desc: "La fórmula del impacto de precio, un ejemplo con números reales de un pool de Solana y cómo el MEV y los bots sándwich se llevan una parte del trade. Todo con datos públicos.",
    keywords: "slippage Solana, impacto de precio, tolerancia de slippage, MEV Solana, bot sándwich, Jito tip, comisión prioridad Solana",
    eyebrow: "Guía 04 · Matemática de ejecución",
    h1: "Slippage y MEV en Solana: lo que cuesta tu orden antes de firmar",
    lede: "Casi todo el mundo mira el slippage en la pantalla de confirmación, cuando el número ya es el resultado. El impacto de precio es aritmética y se puede calcular antes de comprar: profundidad del pool dentro, tamaño dentro, coste fuera. Esta guía da la fórmula, un ejemplo trabajado y la tabla que conviene tener al lado del gráfico.",
    badges: ["Fórmula y ejemplo", "176 herramientas · gratis", "Datos públicos", "Sin billetera"],
    tldr: [
      "El impacto de precio se aproxima como <b>tamaño ÷ (tamaño + mitad del pool)</b>. Es una propiedad del pool, no del exchange: cuanto menos profundo, más caro cada dólar.",
      "La <b>tolerancia de slippage</b> no reduce el coste, solo decide si la orden se ejecuta o se revierte. Ponerla muy alta protege de las reversiones y regala valor al que te cruza.",
      "El <b>MEV</b> (sándwich y front-running) no aparece en la cotización: se lleva una parte del precio entre tu firma y tu confirmación. Menos tolerancia, rutas privadas y órdenes más pequeñas son la defensa real."
    ],
    quick: {
      head: "Si solo miras una cosa, mira la profundidad del pool",
      lines: [
        "<b>Impacto</b> es la diferencia entre el precio cotizado y el precio medio que consigue tu orden. Lo causa el pool, no el sitio donde operas.",
        "<b>La fórmula</b>: impacto ≈ tamaño ÷ (tamaño + mitad de la reserva del pool). Con $5.000 sobre un pool de $100.000 son unos 9%, no 0,5%.",
        "<b>La tolerancia</b> es un límite de aceptación, no un descuento. Si la pones alta, aceptas pagar hasta ese impacto; si la pones baja, la orden falla y vuelves a pagar comisión.",
        "<b>El MEV</b> es otra capa: bots que se colocan delante y detrás de tu orden. No se ve en el recibo, se ve en el precio medio que obtienes frente al que pediste."
      ]
    },
    sections: [
      {
        h2: "Impacto de precio y tolerancia no son lo mismo",
        blocks: [
          { p: "El impacto de precio es cuánto mueve tu propia orden el precio del pool. Es mecánico: el AMM sube el precio a medida que compras y lo baja a medida que vendes, siguiendo una curva. No depende de tu configuración y no se puede negociar." },
          { p: "La tolerancia de slippage es el límite que aceptas: si el precio medio final se aleja más de ese porcentaje de la cotización, la transacción se revierte. Es una decisión, no un coste. Pero tiene un precio escondido: cada reversión cuesta la comisión de red y, si usas una ruta con propina, también la propina." },
          { p: "Por eso hay dos errores simétricos. Tolerancia demasiado baja: la orden falla en el momento de más volatilidad, que es justo cuando querías entrar. Tolerancia demasiado alta: la orden se ejecuta a cualquier precio y el bot que te cruza se queda la diferencia." },
          { note: "La pregunta útil no es “¿qué tolerancia pongo?” sino “¿cuál es el impacto de mi tamaño en este pool?”. Si la respuesta es 9%, la tolerancia solo decide si pagas ese 9% o pierdes la comisión." }
        ]
      },
      {
        h2: "La fórmula, y un ejemplo trabajado",
        blocks: [
          { p: "Para un AMM de producto constante, el impacto se aproxima bien con una división: impacto ≈ tamaño ÷ (tamaño + mitad de la reserva del lado que entregas). La reserva que importa es la del token que pones, no el valor total del pool." },
          { table: {
            head: ["Tamaño de la orden", "Pool de $100.000", "Pool de $500.000", "Pool de $2.000.000"],
            rows: [
              ["$1.000", "≈ 2,0%", "≈ 0,4%", "≈ 0,1%"],
              ["$5.000", "≈ 9,1%", "≈ 2,0%", "≈ 0,5%"],
              ["$20.000", "≈ 28,6%", "≈ 7,4%", "≈ 2,0%"],
              ["$50.000", "≈ 50,0%", "≈ 16,7%", "≈ 4,8%"]
            ]
          } },
          { p: "El ejemplo que más duele es la venta. Comprar $5.000 en un pool de $100.000 cuesta cerca del 9% de impacto, pero vender esos $5.000 en el mismo pool cuesta otro 9% sobre un precio ya más bajo. Ida y vuelta se come cerca del 18% antes de que el precio se mueva a tu favor." },
          { p: "Lee la tabla al revés y se vuelve una herramienta de tamaño de posición: si sabes cuánto impacto estás dispuesto a pagar, la tabla te dice cuánto puedes mover. Un 2% de impacto en un pool de $100.000 son unos $1.000, no $5.000." },
          { fine: "Los números son aproximaciones de la fórmula de producto constante. Los pools reales tienen comisiones, concentración de liquidez y, en algunos casos, curvas distintas; el orden de magnitud se mantiene." }
        ]
      },
      {
        h2: "MEV: lo que pasa entre tu firma y tu confirmación",
        blocks: [
          { p: "Tu transacción no va directa al pool. Va a una cola, un validador la ordena y alguien la ejecuta. En ese hueco hay bots que leen las transacciones pendientes y reaccionan: compran antes que tú y venden después, o venden antes y recompran más abajo. Eso es el MEV, y el sándwich es su forma más conocida." },
          { p: "El sándwich necesita tres cosas: una orden grande y visible, un pool poco profundo y margen suficiente para que el bot gane más de lo que paga en comisiones. En un pool de $2 millones con una orden de $500, el bot no tiene nada que ganar. En un pool de $40.000 con una orden de $8.000, sí." },
          { ul: [
            "<b>Front-running</b> — el bot compra justo antes que tú, tu orden empuja el precio y él vende en la subida. Tu precio medio empeora.",
            "<b>Back-running</b> — el bot actúa después de tu orden, aprovechando el desequilibrio que dejas en el pool.",
            "<b>Sándwich</b> — las dos cosas a la vez, con tu orden en medio. No es un robo: es una operación legal que se cobra del impacto que tú ibas a generar de todos modos."
          ] },
          { p: "Solana añadió dos mecanismos que cambian el juego: las comisiones de prioridad y los bundles de Jito. La comisión de prioridad paga por entrar antes en la cola del líder; la propina de Jito paga por entrar en un bundle atómico y privado, ordenado por un motor de bloques." },
          { warn: "Una propina de Jito no protege por sí sola de un sándwich: protege de que tu transacción se pierda y de que un tercero la reordene sin tu permiso. Los bots también usan Jito." }
        ]
      },
      {
        h2: "Cómo se defiende uno, en orden de efecto",
        blocks: [
          { ol: [
            "Reduce el tamaño. Es la única palanca que ataca el impacto y el MEV a la vez, porque un pedido pequeño no le paga el sándwich a nadie.",
            "Divide la orden. Tres compras de $1.500 en un pool de $100.000 cuestan mucho menos que una de $4.500, aunque pagues tres comisiones.",
            "Mira la profundidad antes del gráfico. Si el pool tiene $30.000 y quieres poner $10.000, el problema no es la tendencia.",
            "Ajusta la tolerancia al pool, no a la emoción. Un 1% en un pool profundo es razonable; un 1% en un pool de $40.000 garantiza reversiones.",
            "Usa una ruta con protección de MEV cuando el tamaño lo justifique, y comprueba la propina: si la propina es mayor que el impacto que evitas, no estás ganando nada.",
            "Registra el precio medio real de tus últimas órdenes. Es el único número que dice si tu configuración está funcionando."
          ] },
          { p: "AutoCat calcula el impacto con la profundidad real del pool en la <a href=\"/#slippagePanel\">calculadora de slippage</a> y muestra el estado de MEV y prioridad en el <a href=\"/#mevPanel\">panel de MEV</a>, antes de que firmes nada." }
        ]
      },
      {
        h2: "Lo que estos números no te dicen",
        blocks: [
          { p: "No te dicen si el token va a subir. El impacto es el coste de entrar y salir, no una previsión. Un trade con 0,2% de impacto en un token que cae un 40% sigue siendo una pérdida del 40%." },
          { p: "No te dicen si el pool es honesto. Un pool puede tener mucha liquidez y un LP que se retira mañana; la profundidad de hoy no es una promesa para mañana." },
          { p: "Y no cubren todos los costes. Falta la comisión del pool, la comisión de red, la propina y, si el token es Token-2022, la comisión de transferencia que puede llevar incorporada." },
          { warn: "Esta guía es educativa y no es asesoramiento financiero. Todos los números son ejemplos para mostrar la mecánica; comprueba siempre el pool y el mint de tu operación concreta." }
        ]
      }
    ],
    howto: {
      name: "Calcular el coste de una orden en Solana en 5 minutos",
      description: "Profundidad del pool, tamaño de la orden, impacto y tolerancia, en ese orden, antes de firmar.",
      totalTime: "PT5M",
      steps: [
        { name: "Encuentra el pool que realmente opera", text: "No el primero de la lista: el que tiene el volumen. Un token puede tener tres pools y tú estar mirando el más pequeño." },
        { name: "Lee la reserva del lado que entregas", text: "Si compras con SOL, la reserva de SOL del pool es la que importa. No el valor total en dólares del pool." },
        { name: "Aplica la fórmula con tu tamaño", text: "Impacto ≈ tamaño ÷ (tamaño + mitad de la reserva). Hazlo con el tamaño que piensas poner, no con el que te gustaría poner." },
        { name: "Decide el tamaño por el impacto aceptable", text: "Si tu límite es 2%, la tabla te da el tamaño máximo para ese pool. Si tu idea necesita más, divide la orden o cambia de token." },
        { name: "Ajusta la tolerancia al pool", text: "Una tolerancia más alta que el impacto esperado evita reversiones; una más baja que la volatilidad del momento garantiza fallos. Elige con la profundidad delante." },
        { name: "Compara el precio medio real después", text: "Anota el precio medio que conseguiste frente al cotizado. Esa diferencia, repetida, es tu coste real de operar en ese pool." }
      ]
    },
    toolsHead: "Cuatro pantallas gratuitas para hacer la cuenta",
    toolsIntro: "Sin billetera y sin registro, con la profundidad real del pool que estás mirando.",
    tools: [
      ["Calculadora de slippage", "Impacto y precio medio para tu tamaño, sobre la profundidad real del pool.", "/#slippagePanel"],
      ["Panel de MEV y prioridad", "Comisiones de prioridad, propinas de Jito y señales de sándwich en el pool.", "/#mevPanel"],
      ["Escalera de profundidad", "Cuánto mueve cada tamaño de orden en el pool, en una tabla.", "/#poolHealthPanel"],
      ["Simulador de impacto de venta", "Lo que cuesta salir con tu posición, no solo entrar.", "/#whale-cluster"]
    ],
    faq: [
      ["¿Qué diferencia hay entre slippage e impacto de precio?", "El impacto es cuánto mueve tu orden el precio del pool: es mecánico y depende del tamaño frente a la profundidad. El slippage es la diferencia final entre el precio esperado y el precio medio conseguido, e incluye el impacto más las comisiones y lo que se lleven los bots de MEV. La tolerancia de slippage es solo el límite que aceptas antes de que la orden se revierta."],
      ["¿Qué tolerancia de slippage debo poner en Solana?", "Depende de la profundidad del pool y de la volatilidad del momento, no de una cifra fija. En un pool profundo, un 0,5% o 1% suele bastar. En un pool de $40.000, un 1% provoca reversiones constantes y hay que bajar el tamaño antes que subir la tolerancia. Una tolerancia alta no reduce el coste: solo decide si lo pagas."],
      ["¿Cómo me protejo de un sándwich?", "Con tamaño pequeño y órdenes divididas, porque un sándwich necesita que tu orden sea grande frente al pool para ser rentable. Después, con rutas que ordenan las transacciones de forma privada y con propinas ajustadas: si la propina supera el impacto que evitas, no estás ganando. La tolerancia baja ayuda, pero a costa de reversiones."],
      ["¿El MEV se lleva mi dinero aunque no haga nada malo?", "No es un robo, es una operación legal que se cobra del impacto que tu orden iba a generar. Si tu orden mueve mucho el precio de un pool poco profundo, alguien va a cobrar una parte de ese movimiento. La forma de que no te afecte es que tu orden sea pequeña frente al pool, o entrar por una ruta que no exponga la orden antes de ejecutarse."]
    ]
  },

  /* ==================================================================
     4 · German — reading the holder distribution
     ================================================================== */
  {
    lang: "de",
    slug: "read-solana-token-holder-distribution",
    utm: "de_guides_holder_distribution",
    title: "Token-Halterverteilung lesen: erst den Pool abziehen",
    desc: "Warum die Halterzahl in beide Richtungen täuscht, welche Konten nicht als Verkäufer zählen und wie aus einer Halterliste in vier Schritten ein Exit-Szenario wird. Kostenlos, ohne Wallet.",
    keywords: "Token Halterverteilung, Solana Holder Konzentration, Top 10 Wallet, Bundle erkennen, Float berechnen, Wallet Finanzierung",
    eyebrow: "Leitfaden 04 · Halteranalyse",
    h1: "Die Halterverteilung eines Solana-Tokens richtig lesen",
    lede: "Eine Halterliste beantwortet eine Frage, die niemand gestellt hat: wie viele Adressen es gibt. Die Frage, die zählt, lautet: Wer kann verkaufen, wie viel, und wie viel kann der Pool aufnehmen? Dieser Leitfaden zeigt, welche Konten man abzieht, wie man aus der Liste eine Verkaufsgröße macht und warum eine hohe Halterzahl das billigste Signal ist, das sich fälschen lässt.",
    badges: ["4 Schritte", "176 Tools · kostenlos", "Öffentliche Daten", "Keine Wallet"],
    tldr: [
      "Der Pool ist kein Halter. Sein Bestand ist Liquidität und wird nur über Trades verkauft; Börsen-Vaults sind Sammelkonten und Lock-Programme geben Tokens erst zum Termin frei.",
      "Die aussagekräftige Zahl ist der <b>Top-5-Anteil des freien Floats</b> nach Abzug von Pool, Börsen-Vaults, Locks und Burn-Adressen — nicht die Halterzahl.",
      "Viele Wallets können eine Hand sein. Gleicher Slot, gleicher Finanzierer, fast identische Beträge: dann zählt die Summe der Gruppe, nicht der größte Einzelhalter."
    ],
    quick: {
      head: "Wenn du nur eine Sache prüfst: ziehe den Pool ab, bevor du die Liste liest",
      lines: [
        "<b>Der Pool ist kein Halter.</b> Sein Bestand ist Liquidität und wird nur durch Trades verkauft, nicht durch eine Entscheidung.",
        "<b>Börsen-Vaults</b> sind gepoolte Kundengelder: echter Verkaufsdruck, aber keine einzelne Position.",
        "<b>Viele Wallets können eine Hand sein.</b> Lies die Finanzierungsspur, nicht die Adresszahl.",
        "<b>Mach aus der Verteilung eine Verkaufsgröße</b> und vergleiche sie mit der Pooltiefe. Das ist der ganze Sinn der Übung."
      ]
    },
    sections: [
      {
        h2: "Warum die Halterzahl in beide Richtungen täuscht",
        blocks: [
          { p: "Ein neuer Token mit mäßigem Pool zeigt oft zwei oder drei dominante Konten: den Pool und einen Börsen-Vault. Der Rest verteilt sich auf kleine Käufer. Wer Adressen zählt, sieht wenige Halter und schließt auf Konzentration — dabei ist der Float breit gestreut und die zwei großen Konten können nicht in einer Entscheidung verkauft werden." },
          { p: "Ein gebündelter Launch zeigt das Gegenteil: Hunderte Wallets, kein großer Halter, und eine Gruppe, die die Versorgung über zwanzig Adressen kontrolliert, die im selben Slot gekauft haben. Die Zahl sieht gesund aus, die Kontrolle ist total." },
          { p: "Die Zahl beantwortet, wie viele Adressen existieren. Die Fragen, die zählen, sind: Wer kann verkaufen, wie viel, und wie viel kann der Pool aufnehmen?" },
          { note: "Halterzahlen lassen sich für ein paar Transaktionsgebühren beliebig erzeugen. Sie sind das billigste Signal im Markt und deshalb das unzuverlässigste." }
        ]
      },
      {
        h2: "Die Ausnahmen — und warum jede einzelne zählt",
        blocks: [
          { p: "Bevor du eine Konzentration berechnest, müssen bestimmte Konten aus der Liste. Sie sind keine freien Verkäufer, und wenn man sie mitzählt, wird das Ergebnis in beide Richtungen falsch." },
          { table: {
            head: ["Konto", "Mitzählen?", "Warum"],
            rows: [
              ["AMM-Pool-Tokenkonto", "Nein", "Liquidität, wird nur über die Kurve des Pools verkauft"],
              ["Börsen-Depot-Vault", "Separat notieren", "Kundengelder, jederzeit verkaufbar, aber nicht von einer Person"],
              ["Lock- oder Vesting-Programm", "Mit Datum notieren", "Wird zum Freigabetermin verkaufbar"],
              ["Burn-Adresse", "Nein", "Kein Schlüssel existiert, Versorgung ist entnommen"],
              ["Alle anderen", "Ja", "Diese Wallets entscheiden über deinen Exit"]
            ]
          } },
          { p: "Ein Token, dessen Pool 40% der Versorgung hält, wirkt in der Rohliste extrem konzentriert — und kann einen Float haben, der über Hunderte Wallets verteilt ist. Ein Token, dessen größtes Wallet ein Börsen-Vault ist, sieht aus wie ein Wal und ist in Wahrheit eine Warteschlange von Auszahlungen." },
          { p: "Die Ausnahmen sind kein Schönrechnen. Sie sind der Unterschied zwischen einer Zahl, die etwas bedeutet, und einer, die nur groß aussieht." }
        ]
      },
      {
        h2: "Aus der Liste wird eine Exit-Schätzung",
        blocks: [
          { p: "Vier Rechnungen, alle aus öffentlichen Daten, ergeben zusammen eine brauchbare Antwort auf die Frage: Wenn ich hier kaufe, wer steht dann auf der anderen Seite meines Exits?" },
          { ol: [
            "<b>Top-5-Anteil des Floats.</b> Nach den Ausnahmen: Anteil der fünf größten verbleibenden Wallets. Das ist die Kennzahl, die man zwischen Tokens vergleichen kann.",
            "<b>Größtes freies Wallet × Preis.</b> Das ist ein potenzieller Verkauf in Dollar.",
            "<b>Vergleich mit der Pool-Reserve.</b> Ist dieser Verkauf ein großer Teil des Pools, kann ein Wallet den Preis materiell bewegen.",
            "<b>Zweites und drittes Wallet wiederholen.</b> Drei Wallets mit je 5% der Versorgung sind drei Exits, die hinter deinem warten."
          ] },
          { p: "Eine nützliche Zusammenfassung sind zwei Zahlen: Wie viele Wallets könnten einen Betrag verkaufen, der einem Zehntel des Pools entspricht — und sehen sie aus wie eine Hand? Beide Zahlen kommen aus öffentlichen Daten und beide sind in einer Minute zu haben." }
        ]
      },
      {
        h2: "Das Bundle hinter der Liste erkennen",
        blocks: [
          { p: "Eine Gruppe von Wallets, die im selben Slot gekauft hat, aus derselben Adresse finanziert wurde und fast identische Beträge hält, ist eine Position. Die Halterliste zeigt sie als viele Halter, die Cluster-Ansicht als eine Gruppe mit gemeinsamem Anteil." },
          { ul: [
            "<b>Käufe im selben Slot</b> — ein Dutzend Käufe im Launch-Slot, alle über der Mindestgröße.",
            "<b>Gemeinsamer Finanzierer</b> — der erste Gebührenzahler jedes Wallets führt auf eine Adresse zurück.",
            "<b>Gleiche Beutel</b> — Beträge innerhalb eines Prozents, Minuten auseinander gekauft.",
            "<b>Interne Transfers</b> — Tokens wandern nach dem Launch zwischen den Wallets: die Gruppe richtet sich neu aus."
          ] },
          { p: "Der gemeinsame Anteil ist die Zahl, die zählt, und er ist fast immer deutlich größer als der größte Einzelhalter. Bei einem gebündelten Launch hält die Gruppe oft ein Drittel des Floats über Wallets, die einzeln klein aussehen." },
          { p: "AutoCat zieht den Pool in der Halteransicht ab und zeigt die Insider-Netzwerke mit ihrem verbleibenden Anteil auf derselben Karte — die schnellste Version dieser Prüfung." }
        ]
      },
      {
        h2: "Was die Verteilung nicht sagt",
        blocks: [
          { p: "Sie sagt nicht, wann jemand verkauft. Ein konzentrierter Float kann monatelang liegen, ein verteilter kann auf einmal in Panik geraten. Konzentration ist Potenzial, nicht Absicht." },
          { p: "Sie sagt nicht, ob der Token gut ist. Eine breite Verteilung mit gebranntem LP und ohne Nachfrage ist ein gut gestreuter Token auf dem Weg nach unten." },
          { p: "Sie sagt auch nichts über die Autoritäten. Ein Token mit verteilten Haltern und lebender Mint-Autorität kann seine Versorgung verdoppeln, ohne dass sich an der Verteilung etwas ändert." },
          { warn: "Diese Analyse ist keine Anlageberatung. Sie macht aus einer Liste eine Zahl, und aus dieser Zahl eine Entscheidung über die Positionsgröße — nicht über die Richtung des Preises." }
        ]
      }
    ],
    howto: {
      name: "Halterverteilung in 5 Minuten in ein Exit-Szenario übersetzen",
      description: "Pool und Vaults markieren, Top-5 bereinigen, frühe Wallets lesen, größten Verkauf gegen die Pooltiefe stellen.",
      totalTime: "PT5M",
      steps: [
        { name: "Pool und Vaults identifizieren", text: "Öffne die Halterliste und markiere das Tokenkonto des Pools, Börsen-Vaults, Lock-Programme und Burn-Adressen. Diese Konten sind keine freien Verkäufer." },
        { name: "Bereinigte Top-5 berechnen", text: "Entferne Pool und Burns und berechne den Anteil der fünf größten verbleibenden Wallets. Das ist die vergleichbare Konzentrationszahl." },
        { name: "Frühe Wallets prüfen", text: "Lies bei den Launch-Wallets den ersten Gebührenzahler und die Kaufgröße. Gleicher Finanzierer und gleiche Beträge heißt: eine Hand, nicht zwanzig Menschen." },
        { name: "Größten freien Verkauf gegen den Pool stellen", text: "Rechne den größten freien Bestand in Dollar um und vergleiche ihn mit der Reserve des Pools. Ein großer Anteil bedeutet: ein Wallet kann den Preis bewegen." },
        { name: "Verkaufshistorie des größten Wallets lesen", text: "Hat dieses Wallet schon verkauft, und in welchen Stücken? Ein Wallet, das in Raten verkauft, ist ein laufender Exit; eines, das nie verkauft hat, ein wartender." },
        { name: "Positionsgröße daraus ableiten", text: "Schreibe auf, wie viel Verkaufsdruck über dir liegt und wie viel der Pool aufnehmen kann. Die Differenz ist der Grund, kleiner zu kaufen." }
      ]
    },
    toolsHead: "Vier kostenlose Ansichten für dieselbe Prüfung",
    toolsIntro: "Ohne Wallet und ohne Anmeldung, mit denselben öffentlichen Daten, die auch die großen Terminals lesen.",
    tools: [
      ["RugCheck-Panel", "Halter, LP-Status und Autoritäten in einer Karte, mit Pool bereits abgezogen.", "/#scanPanel"],
      ["Bundle-X-Ray", "Gruppiert frühe Käufer nach Slot und Finanzierer und rechnet den Restbestand aus.", "/#bubblePanel"],
      ["Cluster-Karte", "Zeigt Transfers und gemeinsame Finanzierer zwischen den Top-Wallets als Netz.", "/#whale-cluster"],
      ["Verkaufs-Radar", "Meldet, wenn eines der markierten Wallets zu verkaufen beginnt.", "/#whaleExitAlertPanel"]
    ],
    faq: [
      ["Wie viele Halter sollte ein Token haben?", "Die Zahl allein sagt wenig, weil sie sich in beide Richtungen täuschen lässt. Ein Token mit 400 Wallets kann von zwanzig davon kontrolliert werden, und ein Token mit 80 Wallets kann einen breit gestreuten Float haben. Aussagekräftiger ist der Anteil der fünf größten freien Wallets nach Abzug von Pool, Börsen-Vaults und Locks."],
      ["Warum zählt der Pool nicht als Halter?", "Weil sein Bestand Liquidität ist und nur über Trades verkauft wird, nicht durch eine Entscheidung. Würde man ihn mitzählen, sähe jedes Token mit tiefem Pool extrem konzentriert aus. Dasselbe gilt für Burn-Adressen und Lock-Programme: Sie sind keine Verkäufer, die morgen auf den Markt drücken."],
      ["Wie erkenne ich, ob viele Wallets eine Person sind?", "Drei Merkmale: Käufe im selben Slot, Finanzierung aus derselben Adresse und fast identische Beträge. Der erste Gebührenzahler jedes Wallets führt auf den Finanzierer zurück. Wenn zwei dieser drei Signale zusammenkommen, ist die Gruppe mit hoher Wahrscheinlichkeit eine Hand und ihr gemeinsamer Anteil die relevante Zahl."],
      ["Ist eine breite Verteilung ein gutes Zeichen?", "Nicht für sich allein. Eine breite Verteilung ohne Nachfrage und mit lebender Mint-Autorität ist ein sauber gestreuter Token auf dem Weg nach unten. Die Verteilung zeigt, wer verkaufen könnte, nicht ob jemand kaufen will. Prüfe sie zusammen mit Pooltiefe, Autoritäten und Handelsvolumen."]
    ]
  },

  /* ==================================================================
     5 · French — sniper bot detection at launch
     ================================================================== */
  {
    lang: "fr",
    slug: "solana-sniper-bot-detection",
    utm: "fr_guides_sniper_detection",
    title: "Repérer les bots sniper sur Solana : slot, frais, sorties",
    desc: "Un sniper achète dans les premiers slots d'un pool. Les quatre signaux gratuits — slot de lancement, frais hors norme, âge du wallet, rythme des ventes — et ce qu'ils prouvent, ou non.",
    keywords: "sniper bot Solana, détecter un sniper, slot de lancement, frais de priorité, Jito tip, bundle Solana, wallet financement",
    eyebrow: "Guide 04 · Analyse de lancement",
    h1: "Repérer les bots sniper sur Solana, sans outil payant",
    lede: "Un sniper est un logiciel qui achète dans les premiers slots de vie d'un pool. C'est normal, autorisé, et présent sur presque tous les lancements sans permission. Ce guide donne les quatre signaux qui le rendent visible — le slot, les frais, l'âge du wallet et la forme des ventes — et, pour chacun, ce qu'il prouve et ce qu'il ne prouve pas.",
    badges: ["4 signaux", "176 outils · gratuits", "Données publiques", "Sans wallet"],
    tldr: [
      "Un sniper achète dans les <b>premiers slots</b> du pool : plusieurs achats portant le même numéro de slot que la première transaction du pool ont été signés avant que le token soit négociable à la main.",
      "Le deuxième indice est le <b>prix payé pour arriver là</b> : des frais de priorité ou un pourboire Jito très au-dessus de la médiane du jour signifient que le wallet a payé pour gagner une course.",
      "Ce qui compte n'est pas le nombre de snipers, mais <b>la part d'offre qu'ils détiennent encore</b> au moment où vous entrez. Un sniper qui a vendu est un coût déjà payé ; un bundle qui n'a jamais vendu est une hypothèque."
    ],
    quick: {
      head: "Si vous ne regardez qu'une chose, regardez le slot et les frais",
      lines: [
        "<b>Un sniper</b> est un logiciel qui achète dans les premiers slots de vie d'un pool. C'est courant, autorisé, et présent sur presque tous les lancements.",
        "<b>Le slot de lancement</b> est l'indice principal. Des achats partageant le premier slot du pool ont été signés avant que le token soit négociable à la main.",
        "<b>Les frais</b> sont le second indice. Un acheteur qui paie une priorité ou un pourboire Jito très au-dessus de la moyenne a payé pour gagner une course, pas pour investir.",
        "<b>Le chiffre qui compte</b> n'est pas le nombre de snipers, mais la part d'offre qu'ils détiennent encore à votre prix d'entrée."
      ]
    },
    sections: [
      {
        h2: "Ce qui se passe vraiment dans le premier slot",
        blocks: [
          { p: "La première transaction d'un nouveau pool est un instant, pas une période. Solana produit un slot environ toutes les 400 millisecondes, et l'initialisation du pool et le premier échange peuvent tomber dans le même. Un sniper est un programme qui connaît déjà l'adresse du mint, a déjà une transaction signée, et la tire à l'instant où la liquidité existe." },
          { p: "Trois types de participants apparaissent dans cette fenêtre, et ils se comportent différemment ensuite." },
          { ul: [
            "<b>Les snipers</b> — achètent dans les un à trois premiers slots, prennent leurs gains dans la première vague d'achats organiques, et disparaissent. Ils allaient vendre de toute façon ; la question est aux dépens de qui.",
            "<b>Les bundleurs</b> — des wallets achetés comme une seule main coordonnée, souvent financés par une même source, et souvent encore détenteurs. La détection de bundle est un autre guide ; cette page parle du logiciel qui fait la course.",
            "<b>Les chercheurs de MEV</b> — ils n'achètent pas le token pour son histoire, ils se placent entre un gros ordre entrant et le pool pour prendre une part de l'impact. Leurs trades ressemblent à des snipes et sont une autre bête."
          ] },
          { note: "Une formule utile : un sniper est une taxe sur le lancement, un bundle est une hypothèque. La taxe se paie tôt et fait moins mal qu'on ne le croit. L'hypothèque, vous l'héritez quand vous achetez à la cinquième minute." }
        ]
      },
      {
        h2: "Signal 1 — des achats qui partagent le slot de lancement",
        blocks: [
          { p: "Ouvrez la liste des transactions du token et lisez les numéros de slot des premiers échanges. Si plusieurs achats portent le même slot que la première transaction du pool, ces wallets ont été préparés à l'avance. Il n'existe aucun flux humain qui produit quatre achats indépendants en 400 millisecondes." },
          { table: {
            head: ["Motif observé", "Ce que cela suggère", "Poids à lui donner"],
            rows: [
              ["3 à 10 achats dans le premier slot, petites tailles, tous vendus en 5 minutes", "Un bot sniper commercial", "Risque faible — déjà intégré au prix"],
              ["10+ achats dans les deux premiers slots, tailles similaires, aucune vente", "Un bundle organisé qui détient encore", "Élevé — traiter cette offre comme de l'initié"],
              ["Un achat énorme dans le premier slot, financé quelques minutes avant", "Un initié du projet qui achète sa propre courbe", "Élevé — vérifier l'historique du financeur"],
              ["Premiers achats 30 à 90 secondes après l'ouverture", "Des humains et des bots lents", "Bruit normal d'un lancement"]
            ]
          } },
          { p: "À noter : le nombre de wallets dans le slot, la taille de chacun, et la part d'offre qu'ils détiennent. Ce que cela prouve : coordination et connaissance préalable. Ce que cela ne prouve pas : qu'ils détiennent encore, ni que l'équipe du lancement est impliquée — un sniper peut être un inconnu qui surveille l'API du launchpad." },
          { fine: "Astuce d'explorateur : triez par slot et non par heure. Les horodatages sont arrondis et un slot chargé peut contenir des dizaines de transactions ; le numéro de slot est le seul ordre que Solana garantit." }
        ]
      },
      {
        h2: "Signal 2 — le prix payé pour arriver là",
        blocks: [
          { p: "Chaque transaction Solana porte des frais de priorité : unités de calcul multipliées par des micro-lamports par unité. Un échange normal un jour calme paie quelques milliers de lamports. Une transaction conçue pour atterrir dans le slot de lancement peut payer cent fois cela ; et si elle est passée par un bundle Jito, elle porte aussi un pourboire vers un compte de pourboire Jito, dans le même bundle atomique." },
          { p: "C'est le discriminant le plus propre entre un bot et un humain excité : un humain n'a aucun moyen de régler des frais aussi agressifs depuis un wallet mobile, et aucune raison de le faire. Lisez la ligne de frais des premières transactions et les transferts de pourboire, puis comparez avec les frais d'un échange normal ce jour-là." },
          { ul: [
            "<b>Frais très au-dessus de la médiane</b> — le wallet a payé pour être tôt. C'est du logiciel.",
            "<b>Un pourboire vers un compte Jito dans la même transaction</b> — le trade est arrivé en bundle : atomique, privé jusqu'à l'atterrissage, ordonné par un moteur de blocs et non par la file publique.",
            "<b>Frais normaux, slot précoce</b> — probablement un bot de launchpad qui écoute un websocket, pas un sniper de bundle. Moins cher pour lui, plus facile à suivre pour vous."
          ] },
          { p: "AutoCat lit les premiers échanges avec leurs frais et signale les wallets qui sont à la fois dans le slot de lancement et au-dessus des frais médians. Les deux signaux sont ainsi montrés ensemble plutôt que dans deux onglets à réconcilier. Le <a href=\"/#scanPanel\">panneau de scan</a> affiche aussi les drapeaux RugCheck du token, parce qu'un sniper encore détenteur compte bien davantage quand le mint peut aussi être gelé." }
        ]
      },
      {
        h2: "Signal 3 — l'âge du wallet, son financement et la forme du sac",
        blocks: [
          { p: "Les wallets de sniper sont des consommables. Ils sont créés peu avant le lancement, financés avec un petit montant rond de SOL, utilisés une ou deux fois, puis abandonnés. Un wallet dont tout l'historique est un dépôt, un achat de ce token et une vente est un outil, pas un investisseur." },
          { ol: [
            "<b>Premier payeur de frais.</b> D'où venait le SOL de la première transaction du wallet ? Un financeur commun à plusieurs wallets du slot de lancement fait la différence entre dix inconnus et un opérateur.",
            "<b>Âge au lancement.</b> Financé quelques minutes ou heures avant : conçu pour ce lancement. Financé des semaines avant avec un historique normal : une personne, ou un bot réutilisé qui travaille sur ce launchpad depuis un moment.",
            "<b>Taille du sac contre solde du wallet.</b> Un wallet qui dépense 92% de son solde en un achat est un logiciel exécutant une instruction fixe. Un wallet qui en dépense 5% se comporte comme une personne qui pourrait remettre au pot — ou paniquer."
          ] },
          { p: "Les vérifications qui exposent un bundle exposent aussi un réseau de snipers : un financeur, des dépôts identiques, des tailles d'achat identiques. La différence est dans la suite, c'est-à-dire dans le signal suivant." }
        ]
      },
      {
        h2: "Signal 4 — la forme des ventes, là où l'argent se joue",
        blocks: [
          { p: "Les snipers vendent selon une forme. La première vente arrive généralement une à deux minutes après le premier achat organique, calibrée pour prendre des gains sans casser le pool. Ensuite vient une échelle de ventes partielles à intervalles fixes ou à niveaux de prix fixes. Si vous placez les ventes des wallets du slot de lancement sur le graphique, elles se regroupent à des moments qui semblent aléatoires sur la ligne de prix et identiques dans la liste des transactions." },
          { ul: [
            "<b>La plupart ont vendu en 10 minutes</b> — manche de sniper standard. L'hypothèque est partie : le lancement est plus propre qu'il n'y paraît.",
            "<b>Une partie a vendu, une partie détient</b> — la part restante est le vrai sujet. C'est elle qui fixera le prix quand vous voudrez sortir.",
            "<b>Personne n'a vendu</b> — soit un bundle, soit des snipers qui jouent plus long. Dans les deux cas, vous entrez sous une offre qui n'a pas encore touché le marché."
          ] },
          { p: "Le chiffre à retenir est le même qu'au signal 1 : la part encore détenue. Un sniper qui a tout vendu a payé sa taxe et est sorti du jeu. Le wallet qui n'a jamais vendu est celui qui vous attend." }
        ]
      },
      {
        h2: "Ce que ces signaux ne prouvent pas",
        blocks: [
          { p: "Ils ne prouvent pas l'intention. Une équipe peut utiliser des achats coordonnés pour empêcher un sniper de prendre tout l'approvisionnement, et c'est une défense légitime. Un bundle n'est pas une fraude ; c'est une structure de détention." },
          { p: "Ils ne montrent pas les transactions échouées. Un bundle qui a raté, un sniper qui a perdu la course, un ordre annulé n'existent pas sur la chaîne. Un opérateur qui utilise un wallet intermédiaire neuf à chaque transaction est presque intraçable." },
          { p: "Ils ne décident pas de votre taille de position. La liste des wallets et leur part restante est la sortie du travail ; combien vous y mettez est une autre décision." },
          { warn: "Tous les achats précoces ne sont pas des bots, et tous les bots ne sont pas une menace. Les deux erreurs coûtent de l'argent : voir un rug dans le premier slot, et voir un lancement propre dans une première minute silencieuse." }
        ]
      }
    ],
    howto: {
      name: "Lire les premiers slots d'un lancement en 5 minutes",
      description: "Le slot d'abord, les frais ensuite, puis le financement des wallets, et enfin le rythme des ventes.",
      totalTime: "PT5M",
      steps: [
        { name: "Triez les transactions par slot", text: "Ouvrez la liste des transactions du token et triez par numéro de slot plutôt que par heure. Le slot est le seul ordre que Solana garantit." },
        { name: "Comptez les achats du premier slot", text: "Notez combien de wallets achètent dans le slot de la première transaction du pool, la taille de chaque achat et la part d'offre totale." },
        { name: "Lisez les frais de ces transactions", text: "Comparez la priorité et les pourboires Jito avec un échange normal du même jour. Des frais dix fois supérieurs indiquent un logiciel qui a payé pour gagner la course." },
        { name: "Suivez le financement des wallets", text: "Pour chaque wallet précoce, regardez qui a payé les premiers frais. Un financeur commun transforme plusieurs inconnus en un seul opérateur." },
        { name: "Regardez la forme des ventes", text: "Les ventes sont-elles regroupées dans les dix premières minutes, ou absentes ? Une part encore détenue est une offre qui pèsera sur votre sortie." },
        { name: "Écrivez la règle avant d'acheter", text: "Décidez la part d'initiés que vous acceptez, les wallets que vous suivrez, et la taille qui vous permet de supporter leur vente complète." }
      ]
    },
    toolsHead: "Quatre écrans gratuits pour le même travail",
    toolsIntro: "Sans wallet et sans inscription, avec les mêmes données publiques que les terminaux payants.",
    tools: [
      ["Panneau de scan", "Score RugCheck, autorités et drapeaux de risque du token, à côté des premiers échanges.", "/#scanPanel"],
      ["Bundle X-Ray", "Regroupe les acheteurs précoces par slot et par financeur et calcule leur part restante.", "/#bubblePanel"],
      ["Trace de financement", "Remonte à l'adresse qui a payé les premiers frais de chaque wallet.", "/#fundingPanel"],
      ["Activité des bots", "Mesure la part de volume automatisé et les schémas de vente répétés.", "/#botActivityPanel"]
    ],
    faq: [
      ["Comment savoir si un token a été snipé au lancement ?", "Triez les premières transactions par numéro de slot. Si plusieurs achats portent le même slot que la première transaction du pool, ils ont été signés à l'avance. Ajoutez les frais : un wallet qui paie une priorité ou un pourboire Jito très au-dessus de la médiane du jour a payé pour arriver tôt. Deux signaux ensemble suffisent à conclure à un bot."],
      ["Un sniper est-il illégal ou mauvais ?", "Ni l'un ni l'autre. Acheter juste après la création de la liquidité est une transaction ordinaire, autorisée par presque tous les launchpads. Ce qui pose problème, c'est d'obtenir l'adresse du mint à l'avance via une API privée ; c'est une question entre l'opérateur et la plateforme. Pour un acheteur, la légalité compte moins que l'exposition."],
      ["Que faire si les snipers détiennent encore une grosse part ?", "Il n'y a pas de bonne réponse unique, il y a un chiffre. Si la part restante est de 5% de l'offre et que le pool l'absorbe, c'est supportable ; si elle est de 20% et que le pool est mince, cette vente cassera le graphique. Le réflexe est de mettre cette quantité dans le simulateur d'impact avant d'acheter, pas de décider à l'instinct."],
      ["Un pourboire Jito protège-t-il d'un sniper ?", "Non. Un pourboire Jito protège votre transaction : elle arrive en bundle atomique et privé, et elle n'est pas réorganisée par un tiers. Les bots utilisent aussi Jito. La vraie protection contre un sniper est un pool profond, une taille d'ordre faible et un token dont la part d'initiés restante est déjà partie."]
    ]
  }

];

module.exports = { GUIDES_INTL3 };
