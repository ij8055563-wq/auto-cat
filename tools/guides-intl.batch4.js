/* =====================================================================
   Localized guide batch 4 — five new high-intent topics, one per market.

     1. /pt/guides/token-2022-freeze-authority-risks.html
        Token-2022 extensions and the freeze authority (Portuguese)
     2. /vi/guides/solana-lp-burn-vs-lock-check.html
        LP burned or locked, plus the live LP mint authority (Vietnamese)
     3. /tr/guides/solana-slippage-mev-protection.html
        Slippage, price impact and MEV (Turkish)
     4. /id/guides/read-solana-token-holder-distribution.html
        Reading the holder distribution (Indonesian)
     5. /zh/guides/solana-sniper-bot-detection.html
        Spotting sniper bots at launch (Simplified Chinese)

   Same shape as batch 3: every page carries a three-line TL;DR under the
   hero, a terminal CTA tagged with its own utm_source, the scanner link,
   a full JSON-LD graph and an hreflang set built only from the languages
   that really have the page. Two of the five topics (LP burn vs lock,
   sniper bots) now exist in two languages, so the builder writes a peer
   alternate for both sides automatically.

   Copy is written in the page's language. Free public data only, no
   wallet, no profit promise, no holder count, and a closing section on
   what the check cannot prove.
   ===================================================================== */
"use strict";

const GUIDES_INTL4 = [

  /* ==================================================================
     1 · Portuguese — Token-2022 freeze authority and extensions
     ================================================================== */
  {
    lang: "pt",
    slug: "token-2022-freeze-authority-risks",
    title: "Token-2022: autoridade de congelamento e extensões de risco",
    desc: "A autoridade de congelamento pode travar sua carteira e impedir a venda. As extensões do Token-2022 que cortam a saída, como ler o mint e o que elas não mostram.",
    keywords: "token-2022 autoridade de congelamento, extensões token-2022, transfer hook solana, taxa de transferência token, delegado permanente, conta congelada solana",
    eyebrow: "Guia 04 · Padrão de token",
    h1: "Token-2022: a autoridade de congelamento e as extensões que trancam a saída",
    lede: "O Token-2022 é o padrão novo de token da Solana e traz recursos que o SPL Token clássico não tinha. Alguns ajudam quem emite — taxas, hooks, metadados — e vários dão ao emissor poder direto sobre a sua carteira. Este guia mostra quais extensões aparecem no mint, o que cada uma permite fazer com o seu saldo e onde conferir tudo de graça, sem carteira.",
    badges: ["5 extensões de risco", "176 ferramentas · grátis", "Dados públicos", "Sem carteira"],
    tldr: [
      "<b>Autoridade de congelamento</b> permite ao emissor congelar qualquer conta e bloquear a venda do seu saldo. Ela aparece no próprio mint e vale conferir antes de comprar.",
      "<b>Delegado permanente, transfer hook e taxa de transferência</b> são extensões que também tiram dinheiro ou travam o envio, mesmo com a autoridade de congelamento revogada.",
      "<b>Confira no mint</b> no Explorer, ou abra o <a href=\"/#scanPanel\">painel de checagem do AutoCat</a> para ver as cinco extensões de uma vez, em dados públicos e sem conectar carteira."
    ],
    quick: {
      head: "Se olhar só uma coisa, olhe o estado da conta no mint",
      lines: [
        "<b>Token-2022</b> permite que o emissor configure o token para congelar contas, cobrar em cada transferência, redirecionar seus tokens ou já nascer com todas as contas congeladas.",
        "<b>A autoridade de congelamento</b> é o risco mais conhecido: quem a mantém pode congelar a sua conta no meio da queda, e você não consegue vender.",
        "<b>Mas ela não é o único risco.</b> O delegado permanente consegue mover o seu saldo sem você, e o transfer hook pode recusar o envio para o pool.",
        "<b>O teste final</b> é uma simulação de venda: se a transação falha no mint novo, nenhuma extensão listada como revogada muda esse resultado."
      ]
    },
    sections: [
      {
        h2: "O que muda no Token-2022",
        blocks: [
          { p: "O SPL Token clássico tinha duas autoridades: mint e freeze. O Token-2022 mantém as duas e acrescenta um sistema de extensões que fica gravado na própria conta do mint. Uma vez inicializada, a extensão não pode ser removida — só o comportamento que ela permite pode ser revogado, e nem sempre." },
          { p: "As extensões boas são conhecidas: metadados no próprio mint, taxas que financiam um tesouro, hooks que aplicam regras de conformidade. As perigosas para quem compra são cinco, e todas aparecem no mesmo lugar: a página do mint no Solscan, no Explorer ou no painel do AutoCat." },
          { ul: [
            "<b>Freeze authority</b> — congela contas individuais; sem ela revogada, seu saldo pode ficar intransferível.",
            "<b>Permanent delegate</b> — uma chave pode mover ou queimar o saldo de qualquer conta, para sempre.",
            "<b>Transfer hook</b> — um programa externo é chamado em cada transferência e pode recusar a sua.",
            "<b>Transfer fee</b> — um percentual sai do valor a cada envio, inclusive quando você vende.",
            "<b>Default account state</b> — contas novas já nascem congeladas e só o emissor as libera."
          ] },
          { note: "A mesma extensão pode ser legítima. Um token com taxa de 0,5% que financia o tesouro do projeto é diferente de um token com taxa de 20% que muda de valor sem aviso. O que muda a decisão é o número e quem pode alterá-lo, não a existência da extensão." }
        ]
      },
      {
        h2: "Extensão 1 — autoridade de congelamento",
        blocks: [
          { p: "Freeze é a extensão mais antiga e a mais fácil de conferir. Se o campo freeze authority do mint tem um endereço, aquela chave pode congelar qualquer conta do token. Congelar não tira o token do lugar: ele continua lá, com o saldo intacto, mas nenhuma transferência sai." },
          { p: "Na prática, isso significa que o emissor pode esperar você comprar, congelar a sua conta e continuar vendendo com as contas dele. Não há prazo, não há aviso e não existe recurso dentro da rede: só o emissor descongela." },
          { table: {
            head: ["Estado no mint", "O emissor ainda pode", "Leitura prática"],
            rows: [
              ["Freeze revogado (null)", "Nada sobre o seu saldo", "Ponto de partida mínimo"],
              ["Freeze ativo", "Congelar a sua conta e travar a venda", "Risco alto — trate como saída incerta"],
              ["Freeze + default frozen", "Liberar conta por conta, a dedo", "Só compra quem o emissor deixar"]
            ]
          } },
          { warn: "Revogar a autoridade de congelamento é definitivo e barato. Um projeto que diz ter revogado e ainda mostra um endereço no mint está, na melhor das hipóteses, atrasado — e na pior, mentindo. Confie no mint, não no anúncio." }
        ]
      },
      {
        h2: "Extensão 2 — delegado permanente",
        blocks: [
          { p: "O delegado permanente é o risco menos conhecido e o mais direto: é uma chave com permissão de transferir ou queimar o saldo de qualquer conta do token, sem prazo e sem a sua assinatura. Não é um approve temporário; é um poder gravado no mint." },
          { p: "Se o token tem delegado permanente, o emissor pode esvaziar a sua carteira a qualquer momento. Não é preciso congelar nada: ele simplesmente transfere o seu saldo para outra conta. Para quem compra, o efeito é o mesmo de uma autoridade de mint aberta, com uma diferença: ninguém está olhando para esse campo." },
          { ul: [
            "<b>Delegado permanente ativo</b> — o emissor pode mover o seu saldo, sempre.",
            "<b>Sem delegado</b> — a sua chave é a única que assina a saída do seu saldo.",
            "<b>Delegado em token com taxa</b> — a combinação permite cobrar e retirar; leia as duas extensões juntas."
          ] },
          { p: "Para conferir, abra o mint e procure a extensão permanent delegate. Se houver um endereço, o poder existe hoje. Ao contrário da autoridade de congelamento, essa extensão normalmente não pode ser revogada depois de inicializada — o que faz dela um sinal de decisão, não um detalhe." }
        ]
      },
      {
        h2: "Extensão 3 — transfer hook e taxa de transferência",
        blocks: [
          { p: "O transfer hook chama um programa a cada transferência. Esse programa decide se a transferência passa, para onde pode ir e o que registra. Em um token de conformidade, ele bloqueia endereços sancionados. Em um honeypot, ele libera a compra e recusa a venda para o pool." },
          { p: "A taxa de transferência é mais simples de entender e mais fácil de ver no extrato: um percentual do valor sai a cada envio. O detalhe que engana é a autoridade da taxa — quem a controla pode mudar o percentual depois que você comprou." },
          { ol: [
            "Abra o mint e anote se existe transfer hook e qual programa ele chama.",
            "Veja a taxa configurada e se a autoridade da taxa ainda está ativa.",
            "Leia o máximo permitido: alguns tokens começam em 0% e sobem até o teto depois do lançamento.",
            "Simule uma venda do valor que você pretende usar e leia a taxa que saiu de fato.",
            "Se a simulação falhar ou a taxa mudar entre duas leituras, trate como saída bloqueada."
          ] },
          { warn: "Uma taxa de 5% anunciada não é o problema. O problema é a autoridade que permite subir para 20% no dia em que o pool estiver cheio. Sempre leia quem pode alterar, não só o valor de hoje." }
        ]
      },
      {
        h2: "Extensão 4 — estado padrão de conta e token não transferível",
        blocks: [
          { p: "Default account state faz as contas novas nascerem congeladas. O emissor libera uma por uma. No lançamento, isso serve para vender em lotes organizados; depois, vira uma fila em que o emissor escolhe quem sai primeiro." },
          { p: "Non-transferable é o extremo: o token simplesmente não pode ser transferido, nem por você. Existe para pontos, recibos e ingressos. Aplicado a um memecoin, significa que o gráfico pode se mover enquanto a sua posição não sai da carteira — e não há extensão a revogar." },
          { p: "As duas extensões aparecem no mint, mas quase nunca no anúncio. Vale a leitura porque são as únicas que tornam a saída impossível por desenho, e não por decisão do emissor no meio do caminho." },
          { note: "Se o token é não transferível, nenhuma simulação de venda passa: a rede recusa a instrução. É o caso mais limpo de diagnosticar e o mais raro de aparecer em token vendido como investimento." }
        ]
      },
      {
        h2: "O que o mint não mostra",
        blocks: [
          { p: "As cinco extensões acima são o mapa do que o emissor pode fazer com o seu saldo. Elas não dizem nada sobre o preço, sobre o pool ou sobre o que o projeto prometeu no Telegram. Um mint limpo pode ser um projeto vazio; um mint com taxa pode ser um projeto que vive dela." },
          { p: "Também não existe histórico de intenção. A autoridade de congelamento pode ficar revogada por meses e ser reativada? Não — a revogação é definitiva. Mas a autoridade da taxa pode mudar hoje, e o delegado permanente pode agir em qualquer bloco. Você lê o estado do mint no momento em que abre a página, e esse estado pode mudar na próxima transação." },
          { warn: "Este guia não decide por você. Ele mostra o que o token permite ao emissor fazer; o tamanho da posição e o momento de sair continuam sendo decisão de quem assina a transação." }
        ]
      }
    ],
    howto: {
      name: "Ler as extensões do Token-2022 em cinco minutos",
      description: "Do mint às cinco extensões, terminando em uma simulação de venda que prova se a saída existe.",
      totalTime: "PT5M",
      steps: [
        { name: "Confirme que o token é Token-2022", text: "No Explorer, o programa dono do mint aparece como Token-2022. Se for o SPL Token clássico, as extensões abaixo não existem e bastam as duas autoridades." },
        { name: "Leia as duas autoridades", text: "Mint e freeze. Qualquer uma ainda preenchida é poder ativo do emissor, independentemente do que o site do projeto diz." },
        { name: "Procure as três extensões de saída", text: "Permanent delegate, transfer hook e transfer fee. Anote o endereço de cada uma e se ainda pode agir." },
        { name: "Veja o estado padrão da conta", text: "Default account state congelado significa que contas novas só funcionam com liberação manual do emissor." },
        { name: "Simule a venda, não a compra", text: "Monte a venda do valor que você usaria. Se a instrução falha por hook, taxa ou congelamento, a saída não existe na prática." },
        { name: "Anote o risco restante e defina o tamanho", text: "Escreva o que continua possível e escolha uma posição que você aceitaria perder inteira, sem contar com uma saída que o mint não garante." }
      ]
    },
    toolsHead: "Quatro telas gratuitas para conferir",
    toolsIntro: "Sem carteira, sem cadastro, com dado público e a fonte de cada número.",
    tools: [
      ["Painel RugCheck", "Autoridades de mint e congelamento, estado do LP e concentração em uma tela só.", "/#scanPanel"],
      ["Verificador de contrato", "Lê o mint e mostra se o endereço tem o formato de um token de verdade e qual programa o controla.", "/#scanPanel"],
      ["Simulador de impacto", "Calcula o que a sua venda recebe de fato depois da taxa e do impacto no pool.", "/#whale-cluster"],
      ["Mapa de clusters", "Mostra se os maiores saldos vêm do mesmo financiador, o que muda a leitura de qualquer extensão.", "/#whale-cluster"]
    ],
    faq: [
      ["O que a autoridade de congelamento permite fazer?", "Ela permite congelar qualquer conta do token. A conta continua existindo, com o saldo, mas nenhuma transferência sai dela. Quem tem a chave escolhe o momento: pode esperar você comprar e congelar depois. A revogação é definitiva e gratuita, então um mint que ainda mostra um endereço nesse campo está dizendo algo sobre o emissor." ],
      ["Token-2022 é mais perigoso que o SPL Token clássico?", "Não por ser Token-2022, mas pelas extensões ligadas nele. Um Token-2022 sem extensões de risco é equivalente ao clássico. O que assusta é a combinação: congelamento, delegado permanente, hook e taxa podem existir no mesmo mint, e cada uma fecha uma porta diferente na saída." ],
      ["Como sei se o token tem delegado permanente?", "Abra o endereço do mint no Solscan, no Explorer ou no painel do AutoCat e procure a extensão permanent delegate. Se houver um endereço, o poder existe. Essa extensão não costuma poder ser revogada depois de inicializada, então trate o campo como uma decisão de compra, não como um detalhe técnico." ],
      ["A taxa de transferência aparece quando eu vendo?", "Aparece em qualquer transferência, inclusive na venda, e sai do valor recebido. O ponto crítico é a autoridade da taxa: se ela ainda pode agir, o percentual de hoje pode não ser o de amanhã. Confira o valor atual, o máximo permitido e quem pode alterá-los antes de definir o tamanho da posição." ]
    ],
    utm: "pt_guides_token2022"
  },

  /* ==================================================================
     2 · Vietnamese — LP burned or locked, plus the LP mint authority
     ================================================================== */
  {
    lang: "vi",
    slug: "solana-lp-burn-vs-lock-check",
    title: "Đốt hay khóa LP: kiểm tra thanh khoản Solana thế nào",
    desc: "Đốt LP là vĩnh viễn, khóa LP chỉ là lời hứa có ngày hết hạn. Cách đọc nguồn cung LP, quyền mint của LP và ngày mở khóa bằng dữ liệu công khai miễn phí.",
    keywords: "đốt lp solana, khóa lp, kiểm tra thanh khoản solana, lp burn, lp lock, quyền mint lp, rug pull thanh khoản",
    eyebrow: "Hướng dẫn 03 · Kiểm tra thanh khoản",
    h1: "Đốt LP hay khóa LP: cách kiểm tra thanh khoản trên Solana",
    lede: "Rất nhiều người kiểm tra LP bằng cách nhìn một cái nhãn trên trang của dự án. Nhãn đó không nằm trên chuỗi. Bài này chỉ ra ba thứ thật sự nằm trên chuỗi — nguồn cung LP, địa chỉ đốt và ngày mở khóa — và cách đọc chúng trong vài phút, không cần ví và không cần trả phí.",
    badges: ["3 phép kiểm tra", "176 công cụ · miễn phí", "Dữ liệu công khai", "Không cần ví"],
    tldr: [
      "<b>Đốt LP</b> là gửi token LP tới địa chỉ không ai có chìa khóa: không thể lấy lại, kể cả người tạo pool.",
      "<b>Khóa LP</b> là giao LP cho một chương trình giữ hộ và trả lại đúng ngày. Giá trị của nó nằm ở ngày mở khóa, không phải ở chữ lock.",
      "<b>Kiểm tra bằng số</b>: so nguồn cung LP với số dư ở địa chỉ đốt, rồi đọc quyền mint của chính LP — hai bước này có trong <a href=\"/#scanPanel\">bảng kiểm tra miễn phí của AutoCat</a>."
    ],
    quick: {
      head: "Nếu chỉ xem một thứ, hãy xem nguồn cung LP còn lại",
      lines: [
        "<b>Thanh khoản</b> là thứ giữ cho lệnh bán của bạn chạy được. Rút nó đi là cách rug pull nhanh nhất và rẻ nhất.",
        "<b>Đốt</b> là vĩnh viễn và chứng minh được bằng số dư ở địa chỉ đốt. <b>Khóa</b> chỉ chứng minh được tới ngày mở khóa.",
        "<b>Kiểm tra quyền mint của LP</b>: nếu còn mở, người tạo pool có thể đúc thêm LP và làm loãng phần đang khóa.",
        "<b>Và luôn kiểm tra pool đang giao dịch</b>, không phải pool nhỏ nhất — nhiều dự án đốt LP của pool phụ rồi quảng cáo bằng nhãn đó."
      ]
    },
    sections: [
      {
        h2: "Đốt và khóa không phải một chuyện",
        blocks: [
          { p: "Trong một pool AMM, LP là chứng chỉ gửi tiền: ai giữ LP thì rút được phần thanh khoản tương ứng. Vì vậy câu hỏi an toàn không phải là dự án có bao nhiêu thanh khoản, mà là ai đang giữ LP và người đó có thể rút lúc nào." },
          { p: "Đốt là gửi LP tới một địa chỉ mà không ai có khóa riêng. Về mặt toán học, phần thanh khoản đó không thể rút được nữa. Khóa là giao LP cho một chương trình giữ hộ, kèm cam kết trả lại sau một khoảng thời gian. Hai thứ này khác nhau ở đúng một điểm: một cái không có ngày, một cái có ngày." },
          { note: "Một tấm ảnh chụp màn hình về số LP đã đốt không có giá trị gì. Nguồn cung LP và địa chỉ đốt là dữ liệu công khai, nên hãy đọc trực tiếp thay vì tin ảnh." }
        ]
      },
      {
        h2: "Kiểm tra đốt LP bằng số",
        blocks: [
          { p: "Bước một là tìm đúng địa chỉ LP của pool đang giao dịch. Trên Solana, mỗi pool có một mint LP riêng. Nếu token có ba pool, hãy lấy pool có khối lượng lớn nhất — đó là nơi lệnh của bạn sẽ khớp." },
          { p: "Bước hai là mở mint LP và xem tổng nguồn cung. Bước ba là mở địa chỉ chính thức của chương trình đốt (incinerator) và xem số dư của mint LP đó. Nếu số dư ở địa chỉ đốt bằng đúng tổng nguồn cung, toàn bộ LP đã bị đốt." },
          { ol: [
            "Mở token trên Explorer, tìm pool có khối lượng lớn nhất.",
            "Sao chép địa chỉ mint LP của pool đó, không phải địa chỉ mint token.",
            "Đọc tổng nguồn cung của mint LP.",
            "Mở địa chỉ đốt của chương trình và tìm số dư theo mint LP vừa lấy.",
            "So hai con số. Chênh lệch còn lại chính là phần ai đó vẫn rút được."
          ] },
          { p: "Con số thường bị bỏ qua là <b>quyền mint của LP</b>. Nếu nguồn cung LP đã về 0 nhưng quyền mint vẫn mở, người giữ quyền có thể đúc LP mới và bán phần thanh khoản mới đó. LP đốt mà quyền mint còn sống là kiểu pool được dựng để trông sạch." },
          { warn: "Nếu số dư tại địa chỉ đốt nhỏ hơn tổng nguồn cung, phần còn lại đang nằm ở một ví hoặc một chương trình khác. Đó chính là phần có thể rút, dù trang dự án nói gì." }
        ]
      },
      {
        h2: "Khóa LP: đọc ngày mở khóa, không đọc chữ lock",
        blocks: [
          { p: "Khi LP được khóa, chương trình giữ hộ nắm token và có một ngày mở khóa ghi trong tài khoản. Điều cần đọc là ngày đó và điều kiện rút sớm. Một khóa ba năm có nghĩa khác hoàn toàn với một khóa mười ngày, dù cả hai đều được gọi là lock." },
          { table: {
            head: ["Trạng thái LP", "Ai rút được", "Ý nghĩa với người mua"],
            rows: [
              ["Đốt toàn bộ", "Không ai", "Rủi ro rút thanh khoản đã đóng"],
              ["Khóa tới ngày X", "Chương trình, đúng ngày X", "Rủi ro dời sang ngày X"],
              ["Khóa nhưng rút sớm được", "Người giữ khóa", "Không khác gì nằm trong ví"],
              ["Nằm trong ví đội dự án", "Đội dự án, bất cứ lúc nào", "Rủi ro cao nhất"]
            ]
          } },
          { p: "Cũng cần xem ai là người tạo khóa. Một chương trình khóa do chính đội dự án viết có thể có hàm rút sớm mà chỉ họ biết. Chương trình đã được kiểm toán và dùng chung cho nhiều dự án thì đáng tin hơn một hợp đồng riêng." },
          { p: "Với khóa có ngày, hãy ghi ngày đó vào kế hoạch của bạn. Nếu ngày mở khóa nằm trong thời gian bạn định giữ token, thì trên thực tế bạn đang mua một token có thời hạn." }
        ]
      },
      {
        h2: "Ba cái bẫy hay gặp",
        blocks: [
          { p: "Bẫy thứ nhất là nhiều pool. Dự án đốt LP của pool nhỏ, để pool chính vẫn do đội giữ, rồi quảng cáo bằng ảnh chụp của pool nhỏ. Kiểm tra theo khối lượng giao dịch là cách duy nhất để không bị dắt." },
          { p: "Bẫy thứ hai là thanh khoản ảo. Một pool có thể có TVL lớn nhờ giá token được đẩy lên, nhưng độ sâu thật rất mỏng: bán một lượng nhỏ đã làm giá sập. Đây là lý do phải chạy mô phỏng tác động bán, không chỉ nhìn TVL." },
          { ul: [
            "<b>Pool phụ được đốt</b> — nhãn đúng nhưng không liên quan tới nơi bạn giao dịch.",
            "<b>Quyền mint LP còn mở</b> — đốt hôm nay, in thêm LP ngày mai.",
            "<b>Khóa bằng hợp đồng riêng</b> — ngày mở khóa đẹp nhưng có hàm rút sớm.",
            "<b>TVL cao, độ sâu thấp</b> — con số trên trang không phải giá bạn nhận được."
          ] },
          { note: "Mỗi bẫy trong bốn cái trên đều để lại dấu vết trên chuỗi. Không cái nào cần trả tiền để kiểm tra; tất cả đều cần đọc đúng địa chỉ và đúng con số." }
        ]
      },
      {
        h2: "Đốt LP chứng minh được gì và không chứng minh được gì",
        blocks: [
          { p: "Đốt LP đóng lại đúng một con đường: rút thanh khoản. Nó không ngăn được đội dự án đúc thêm token nếu quyền mint còn mở, không ngăn được ví lớn xả hàng, và không ngăn được giá giảm vì lý do bình thường." },
          { p: "Nó cũng không nói gì về hợp đồng ngoài chuỗi: chia token cho cố vấn, cam kết không bán trong ba tháng, kế hoạch lên sàn. Những thứ đó không nằm trên chuỗi và không có cách nào kiểm chứng bằng Explorer." },
          { p: "Điều nó cho bạn là một mức phơi nhiễm rõ ràng hơn: biết chắc rằng không ai rút được pool, bạn chỉ còn phải lo phần còn lại — nguồn cung, người giữ lớn và lối ra của chính mình." },
          { warn: "Bài này không khuyên mua hay bán. Nó chỉ nói rằng một nhãn LP không phải bằng chứng, còn nguồn cung và địa chỉ đốt thì có." }
        ]
      }
    ],
    howto: {
      name: "Kiểm tra LP trong năm phút",
      description: "Từ pool đang giao dịch tới phần LP còn có thể rút, bằng dữ liệu công khai.",
      totalTime: "PT5M",
      steps: [
        { name: "Chọn đúng pool", text: "Mở token trên Explorer và lấy pool có khối lượng lớn nhất. Pool nhỏ thường được đốt LP để làm nhãn quảng cáo." },
        { name: "Lấy địa chỉ mint LP", text: "Mỗi pool có mint LP riêng. Sao chép mint của pool vừa chọn, không phải mint của token." },
        { name: "Đọc tổng nguồn cung LP", text: "Ghi lại tổng nguồn cung của mint LP. Đây là mẫu số cho mọi phép so sánh tiếp theo." },
        { name: "So với số dư ở địa chỉ đốt", text: "Số dư của mint LP tại địa chỉ đốt bằng đúng tổng nguồn cung nghĩa là đã đốt toàn bộ." },
        { name: "Kiểm quyền mint của LP", text: "Nếu quyền mint còn mở, LP có thể được in thêm và phần đang đốt không còn ý nghĩa." },
        { name: "Kiểm khóa nếu có", text: "Đọc ngày mở khóa và khả năng rút sớm, rồi đặt ngày đó vào kế hoạch giữ token của bạn." }
      ]
    },
    toolsHead: "Bốn màn hình miễn phí để kiểm",
    toolsIntro: "Cùng dữ liệu công khai, không ví, không đăng ký, mỗi con số đều ghi nguồn.",
    tools: [
      ["Bảng RugCheck", "Trạng thái LP, quyền mint và mức tập trung trên một màn hình.", "/#scanPanel"],
      ["Kiểm tra LP", "So nguồn cung LP với địa chỉ đốt và chỉ ra phần còn có thể rút.", "/#scanPanel"],
      ["Mô phỏng tác động bán", "Cho biết giá nhận được thật sự khi bán đúng khối lượng bạn định dùng.", "/#whale-cluster"],
      ["Bản đồ cluster", "Gộp các ví lớn theo nguồn tiền để biết ai đang nắm phần lớn nguồn cung.", "/#whale-cluster"]
    ],
    faq: [
      ["Đốt LP có nghĩa là token an toàn?", "Không. Đốt LP chỉ đóng đường rút thanh khoản. Nếu quyền mint của token còn mở, đội dự án vẫn in thêm và bán vào pool; nếu ví lớn còn hàng, họ vẫn xả được. LP là một mục trong danh sách kiểm tra, và là mục dễ kiểm nhất." ],
      ["Khóa LP khác đốt LP ở đâu?", "Khóa là giao LP cho một chương trình giữ hộ, trả lại đúng ngày ghi trong tài khoản. Đốt là gửi tới địa chỉ không ai mở được. Khóa có ngày hết hạn, nên giá trị của nó nằm ở ngày đó và ở việc có rút sớm được hay không." ],
      ["Làm sao biết LP đã đốt thật?", "So tổng nguồn cung của mint LP với số dư của chính mint đó tại địa chỉ đốt. Nếu hai số bằng nhau, toàn bộ LP đã bị đốt. Nếu số dư nhỏ hơn, phần chênh lệch vẫn nằm ở một ví hoặc một chương trình có thể rút." ],
      ["Vì sao phải kiểm quyền mint của LP?", "Vì LP cũng là một token có quyền mint. Nếu quyền đó còn mở, người giữ có thể đúc thêm LP và bán phần thanh khoản mới, làm loãng phần đang khóa hoặc đã đốt. Đây là chi tiết rất hay bị bỏ qua khi chỉ nhìn nhãn burn." ]
    ],
    utm: "vi_guides_lp_burn_lock"
  },

  /* ==================================================================
     3 · Turkish — slippage, price impact and MEV
     ================================================================== */
  {
    lang: "tr",
    slug: "solana-slippage-mev-protection",
    title: "Slippage ve MEV: işlem imzalamadan önceki gerçek maliyet",
    desc: "Fiyat etkisi formülü, havuz derinliğine göre gerçek bir örnek ve sandviç botlarının aldığı pay. Ücretsiz açık veriyle, imzalamadan önce hesaplama.",
    keywords: "solana slippage, fiyat etkisi hesaplama, mev solana, sandviç saldırısı, jito ipucu, öncelik ücreti, amm fiyat etkisi",
    eyebrow: "Rehber 04 · İşlem matematiği",
    h1: "Slippage ve MEV: imzalamadan önce ödediğiniz maliyet",
    lede: "Bir emrin maliyeti, ekranda gördüğünüz fiyattan ibaret değil. Havuzun derinliği, tolerans ayarı ve sıraya giren botlar aynı işlemden farklı miktarda token almanıza yol açar. Bu rehber üçünü ayrı ayrı hesaplamayı ve hangi kısmının sizin kontrolünüzde olduğunu gösterir.",
    badges: ["3 maliyet kalemi", "176 araç · ücretsiz", "Açık veri", "Cüzdansız"],
    tldr: [
      "<b>Slippage toleransı</b> bir ayardır, maliyet değil. Gerçek maliyet havuzun derinliğinden gelen fiyat etkisidir.",
      "<b>Fiyat etkisi</b> havuz büyüklüğüne göre hesaplanır: aynı emir sığ havuzda yüzde birkaç, derin havuzda ondalık düzeyinde kaybeder.",
      "<b>MEV</b> araya giren botların payıdır. Toleransı daraltmak, özel RPC kullanmak ve emri bölmek bu payı küçültür — <a href=\"/#scanPanel\">havuz verisini ücretsiz kontrol edin</a>."
    ],
    quick: {
      head: "Tek bir şeye bakacaksanız, havuz derinliğine bakın",
      lines: [
        "<b>Slippage</b> iki farklı şey için kullanılıyor: kabul ettiğiniz sapma sınırı ve havuzdan kaynaklanan gerçek fiyat kayması. Karıştırıldığında hesap tutmuyor.",
        "<b>Fiyat etkisi</b> emrin havuzdaki payıyla büyür. Havuzun yüzde birini satıyorsanız kayıp, on binde birini satmaktan kat kat fazladır.",
        "<b>MEV ve sandviç</b> sizin emrinizin önüne ve arkasına işlem koyar. Kayıp, tolerans ayarınızın izin verdiği kadar büyür.",
        "<b>Ölçülebilir kısım</b> fiyat etkisidir; simülatörle önceden hesaplanır. MEV kısmı olasılıktır, ölçülmez — sadece küçültülür."
      ]
    },
    sections: [
      {
        h2: "İki farklı slippage",
        blocks: [
          { p: "Cüzdanlarda gördüğünüz slippage yüzdesi, işlemin başarısız olmadan kabul edeceği sapma sınırıdır. Yüzde 1 yazarsanız, fiyat binde birden fazla kayarsa işlem geri döner. Yani bu bir maliyet değil, bir güvenlik sınırıdır." },
          { p: "Gerçek maliyet iki kalemden gelir: emrinizin havuzdaki fiyatı ne kadar kaydırdığı (fiyat etkisi) ve sizinle aynı blokta işlem yapan botların araya girip pay alması (MEV). Birincisi matematik, ikincisi sıraya girme yarışıdır." },
          { ul: [
            "<b>Fiyat etkisi</b> — emrin büyüklüğü / havuz derinliği oranıyla büyür; sizin kontrolünüzde.",
            "<b>Tolerans</b> — kabul ettiğiniz en kötü fiyat; ayarlanabilir, maliyeti değiştirmez ama MEV payını belirler.",
            "<b>Öncelik ücreti ve Jito ipucu</b> — işlemin sıraya girmesi için ödenen tutar; hız ile maliyet arasında tercih."
          ] },
          { note: "Toleransı yükseltmek işlemin geçme olasılığını artırır, çünkü botların payına daha fazla alan bırakır. Toleransı sıfıra indirmek ise işlemi sürekli geri döndürür. Doğru ayar, havuz derinliğine göre hesaplanır." }
        ]
      },
      {
        h2: "Fiyat etkisini formülle hesaplamak",
        blocks: [
          { p: "Sabit çarpım havuzunda (x·y=k) bir alım, fiyatı satın alınan miktarla doğru orantılı olmayan biçimde kaydırır. Pratikte kullanılan yaklaşık formül: fiyat etkisi ≈ emir büyüklüğü / (havuz derinliği + emir büyüklüğü). Havuzun yüzde birini alırsanız kayıp yaklaşık yüzde bir; yarısını alırsanız yaklaşık yüzde elli." },
          { table: {
            head: ["Emir / havuz derinliği", "Yaklaşık fiyat etkisi", "Ortalama alış fiyatı"],
            rows: [
              ["0,1%", "≈ 0,1%", "Neredeyse ekrandaki fiyat"],
              ["1%", "≈ 1%", "Fiyatın ~%1 üstünde"],
              ["5%", "≈ 5,3%", "Fiyatın ~%5 üstünde"],
              ["20%", "≈ 25%", "Fiyatın ~%25 üstünde"],
              ["50%", "≈ 100%", "Fiyatın iki katı"]
            ]
          } },
          { p: "Tablodaki asimetri önemli: satarken aynı oranlar aleyhinize çalışır. Havuzun yüzde yirmisini satmak, ekrandaki fiyatın yaklaşık yüzde yirmi altında ortalama almak demektir. Bu yüzden çıkış planı, girişten önce yapılmalı." },
          { p: "AutoCat'in etki simülatörü bu hesabı havuzun gerçek rezervleriyle yapar ve slippage ayarınızı da hesaba katar. Aynı sayıyı kendiniz de kontrol edebilirsiniz: rezervleri okuyup yukarıdaki oranı uygulamak yeterli." }
        ]
      },
      {
        h2: "MEV ve sandviç: pay nereden çıkıyor",
        blocks: [
          { p: "Bir sandviç botu, sizin alım emrinizi görüp önünüze alım, arkasına satış koyar. Fiyatı sizin emrinizle yükseltir, size daha yüksek fiyattan aldırır, sonra satıp farkı alır. Sizin işleminiz geçer; sadece daha pahalıya alırsınız." },
          { p: "İki koşul gerekir: emrin görünür olması ve toleransınızın yeterince geniş olması. Açık mempool üzerinden giden işlem görünür; tolerans yüzde beşse bot yüzde beşe kadar pay alabilir. Tolerans yüzde 0,5 ise pay da o kadar küçülür." },
          { ol: [
            "Toleransı havuz derinliğine göre hesaplayın, alışkanlıkla yüzde beş bırakmayın.",
            "Emri tek parça yerine birkaç parçaya bölün; her parça ayrı bir sandviç hedefi olur ama toplam etki küçülür.",
            "Özel RPC veya korumalı işlem hattı kullanın; emir herkese açık sıraya girmeden iletilir.",
            "Jito ipucu ile işlemi doğrudan blok liderine iletin; ipucu maliyeti, sandviç kaybıyla karşılaştırılabilir.",
            "Aynı emri iki farklı anda deneyip gerçekleşen ortalama fiyatı karşılaştırın."
          ] },
          { warn: "Toleransı yüzde 20 yapıp işlemin geçmesini beklemek, botlara yüzde 20'ye kadar pay vermek demektir. İşlemin geçmesi, iyi bir fiyattan geçtiği anlamına gelmez." }
        ]
      },
      {
        h2: "Öncelik ücreti ve Jito ipucu: hız mı, maliyet mi",
        blocks: [
          { p: "Solana'da işlem ücreti iki parçadan oluşur: temel ücret ve öncelik ücreti. Öncelik ücreti, işlemin kuyrukta öne geçmesi için ödenir. Yüksek tutar, hızlı onay demek; aynı zamanda işlem başına sabit maliyet demek." },
          { p: "Jito, işlemleri blok liderine doğrudan ileten bir yol sunar ve bunun için ipucu ödenir. İpucu, sandviç riskini azaltır çünkü emir herkese açık sırada beklemez. Ancak bu bir garanti değil: yalnızca olasılığı düşürür." },
          { table: {
            head: ["Yol", "Ödediğiniz", "Azaltığı risk"],
            rows: [
              ["Normal işlem + düşük öncelik", "Temel ücret", "Hiçbiri; onay gecikebilir"],
              ["Normal işlem + yüksek öncelik", "Temel + yüksek öncelik", "Onay gecikmesi"],
              ["Jito ipucu", "Temel + ipucu", "Sandviç olasılığı"],
              ["Özel RPC + Jito", "Abonelik + ipucu", "Görünürlük ve sandviç"]
            ]
          } },
          { p: "Küçük emirlerde yüksek öncelik ücreti, işlemin kendisinden pahalıya gelebilir. Emir büyüklüğünü ücretle karşılaştırmadan ayar yapmayın; yüzde birin altındaki emirlerde maliyet kalemi ücretin kendisi olur." }
        ]
      },
      {
        h2: "Hesaplayamadığınız kısım",
        blocks: [
          { p: "Fiyat etkisini önceden hesaplayabilirsiniz, çünkü havuzun rezervleri açık. MEV'i hesaplayamazsınız, çünkü rakip botların davranışı o blokta belirlenir. Yapabileceğiniz tek şey olasılığı ve üst sınırı küçültmek." },
          { p: "Bir de pool değişimi var: siz emri hazırlarken başka biri büyük bir satış yaparsa, rezervler değişir ve hesap eski sayılarla kalır. Bu yüzden simülasyonu işlemi imzalamadan hemen önce çalıştırmak gerekir." },
          { note: "Toplam maliyet = fiyat etkisi + öncelik ücreti ve ipucu + MEV payı. İlk ikisi kesin, üçüncüsü üst sınırı toleransınız olan bir aralık. Karar verirken üçünü ayrı ayrı yazın; tek bir yüzdeye indirmek hatayı gizler." },
          { warn: "Bu rehber yatırım tavsiyesi değildir. Ne almanız ne satmanız gerektiğini söylemez; yalnızca imzaladığınız işlemin maliyetini görünür hale getirir." }
        ]
      }
    ],
    howto: {
      name: "İşlem maliyetini beş adımda hesaplamak",
      description: "Havuz derinliğinden toleransa, toleranstan sandviç payına; hepsi ücretsiz açık veriyle.",
      totalTime: "PT5M",
      steps: [
        { name: "Havuz rezervlerini okuyun", text: "İşlem yapacağınız havuzun iki taraftaki rezervini açık veriden okuyun. Fiyat etkisi bu iki sayıya bağlıdır." },
        { name: "Emrin oranını hesaplayın", text: "Emir büyüklüğünü havuz derinliğine bölün. Oran yüzde biri geçiyorsa maliyet hızla büyümeye başlar." },
        { name: "Fiyat etkisini yazın", text: "Yaklaşık formülle kaybı hesaplayın ve ortalama alış fiyatını not edin. Bu, kesin olarak bilinen tek kalemdir." },
        { name: "Toleransı buna göre ayarlayın", text: "Toleransı fiyat etkisinin biraz üstünde tutun. Yüzde beş gibi alışkanlık değerleri, botlara gereksiz alan bırakır." },
        { name: "İpucu maliyetini ekleyin", text: "Öncelik ücreti veya Jito ipucunu emir büyüklüğüyle karşılaştırın. Küçük emirlerde ücret, kaybın kendisinden büyük olabilir." }
      ]
    },
    toolsHead: "Dört ücretsiz ekran",
    toolsIntro: "Aynı açık veri, cüzdansız ve kayıtsız; her sayının kaynağı yazılı.",
    tools: [
      ["Etki simülatörü", "Emrin havuzdaki ortalama fiyatını ve toplam kaybı hesaplar.", "/#whale-cluster"],
      ["Havuz tarayıcı", "Pool rezervlerini ve derinliği gösterir; sığ havuzu kalın havuzdan ayırır.", "/#scanPanel"],
      ["Öncelik ücreti rehberi", "Aynı gün için önerilen ücret aralığını ve maliyet karşılığını gösterir.", "/guides/solana-priority-fee-and-jito-tip.html"],
      ["Durum noktası (stop) hesaplayıcı", "Çıkış fiyatını, vergi ve fiyat etkisi dahil net sonuçla birlikte hesaplar.", "/#scanPanel"]
    ],
    faq: [
      ["Slippage ile fiyat etkisi aynı şey mi?", "Değil. Slippage, cüzdanda ayarladığınız sapma sınırıdır ve maliyeti doğrudan belirlemez. Fiyat etkisi, emrinizin havuzdaki payından doğan gerçek kaymadır ve havuz derinliğine göre hesaplanır. İkisini karıştırmak, maliyeti olduğundan küçük görmenin en yaygın yoludur." ],
      ["Toleransı kaç yapmalıyım?", "Fiyat etkisi neyse onun biraz üstünde. Havuzun yüzde birini alıyorsanız yüzde 1,5 makul; yüzde onunu alıyorsanız tolerans değil, emri bölmek gerekir. Sabit yüzde beş ayarı, işlemin geçmesini sağlar ama botlara yüzde beşe kadar pay verir." ],
      ["Sandviç saldırısından tamamen korunmak mümkün mü?", "Tamamen değil. Özel RPC veya Jito ipucu emri herkese açık sıradan çıkarır ve olasılığı ciddi biçimde düşürür, ama sıfırlamaz. Ölçülebilir olan kısım fiyat etkisidir; MEV tarafında en iyi yapabildiğiniz üst sınırı küçültmektir." ],
      ["Küçük emirlerde öncelik ücreti mantıklı mı?", "Emir büyüklüğüne bağlı. Yüzde birin altındaki emirlerde öncelik ücreti ve ipucu, fiyat etkisinden büyük bir kalem haline gelir; o zaman ücreti düşürmek daha çok kazandırır. Büyük emirlerde ise birkaç saniyelik gecikme, fiyat kayması olarak geri döner." ]
    ],
    utm: "tr_guides_slippage_mev"
  },

  /* ==================================================================
     4 · Indonesian — reading the holder distribution
     ================================================================== */
  {
    lang: "id",
    slug: "read-solana-token-holder-distribution",
    title: "Membaca distribusi holder token Solana dengan benar",
    desc: "Jumlah holder bisa menipu ke dua arah. Empat langkah membaca daftar holder: akun yang bukan penjual, konsentrasi top-10, asal dana, dan skenario exit.",
    keywords: "distribusi holder solana, jumlah holder, konsentrasi token, top holder solana, wallet bundle, skenario exit token",
    eyebrow: "Panduan 03 · Analisis kepemilikan",
    h1: "Distribusi holder token Solana: cara membacanya",
    lede: "Daftar holder terlihat seperti jawaban atas pertanyaan sederhana: siapa yang punya token ini. Kenyataannya daftar itu penuh akun yang tidak akan pernah menjual — pool, mint, program, alamat burn — dan beberapa akun yang bisa menjual semuanya sekaligus. Panduan ini menunjukkan cara memisahkan keduanya dan mengubahnya menjadi satu angka yang berguna: berapa banyak pasokan yang bisa keluar bersamaan.",
    badges: ["4 langkah", "176 alat · gratis", "Data publik", "Tanpa wallet"],
    tldr: [
      "<b>Jumlah holder</b> mudah dibuat: membuat wallet di Solana gratis, jadi angka besar tidak berarti kepemilikan tersebar.",
      "<b>Yang benar-benar dibaca</b> adalah konsentrasi: berapa persen pasokan dipegang 10 wallet teratas setelah akun pool, mint dan burn dikeluarkan.",
      "<b>Lalu ubah ke rupiah</b>: jalankan simulasi jual dengan jumlah pasokan itu dan lihat seberapa dalam harga turun — <a href=\"/#scanPanel\">cek gratis tanpa wallet</a>."
    ],
    quick: {
      head: "Kalau hanya melihat satu hal, lihat pasokan yang bisa dijual",
      lines: [
        "<b>Jumlah holder</b> bukan ukuran keamanan. Satu wallet bisa memegang 30% pasokan sementara token punya ribuan holder.",
        "<b>Buang dulu</b> akun yang tidak bisa menjual: pool, mint, program, alamat burn dan treasury proyek.",
        "<b>Yang tersisa</b> adalah pasokan yang benar-benar bisa keluar. Itu angka yang menentukan harga saat mereka menjual.",
        "<b>Terakhir</b> ubah persentase menjadi dampak harga lewat simulasi jual, bukan dengan perasaan."
      ]
    },
    sections: [
      {
        h2: "Kenapa jumlah holder menipu",
        blocks: [
          { p: "Membuat wallet di Solana tidak memerlukan biaya berarti. Siapa pun bisa membuat dua puluh wallet dalam satu menit dan membagi pasokan ke sana. Angka holder naik, konsentrasi tidak berubah sama sekali — hanya terlihat lebih tersebar di daftar." },
          { p: "Sebaliknya, token dengan lima ratus holder bisa sangat terkonsentrasi: satu wallet memegang sepertiga pasokan, dan wallet itu milik deployer. Dua token dengan jumlah holder yang sama bisa punya risiko yang sama sekali berbeda." },
          { note: "Pertanyaan yang berguna bukan berapa banyak orang punya token ini, tetapi berapa banyak pasokan yang bisa dijual pada harga tertentu. Daftar holder hanyalah bahan mentah untuk menjawab itu." }
        ]
      },
      {
        h2: "Akun yang tidak akan pernah menjual",
        blocks: [
          { p: "Langkah pertama selalu sama: keluarkan akun yang secara teknis tidak bisa menjual. Kalau tidak, angka konsentrasi Anda akan salah besar — dan biasanya terlalu optimistis, karena pool terlihat seperti holder raksasa." },
          { table: {
            head: ["Jenis akun", "Kenapa bukan penjual", "Perlakuan"],
            rows: [
              ["Pool AMM", "Menahan dua sisi likuiditas", "Keluarkan dari konsentrasi"],
              ["Mint account", "Menyimpan pasokan yang belum beredar", "Keluarkan, tapi catat pasokan belum beredar"],
              ["Program / vault", "Dikendalikan program, bukan orang", "Keluarkan, kecuali bisa ditarik siapa pun"],
              ["Alamat burn", "Tidak ada kuncinya", "Keluarkan sepenuhnya"],
              ["Treasury proyek", "Bisa dijual, hanya bukan hari ini", "Masukkan sebagai risiko, bukan likuiditas"]
            ]
          } },
          { p: "Perhatikan bahwa pool harus dikeluarkan dua kali: sebagai holder ia terlihat besar, tetapi pasokan di dalamnya bukan pasokan yang akan dijual ke pasar — pool justru pihak yang membeli saat ada yang menjual. Kesalahan ini membuat banyak orang menyimpulkan token aman padahal tidak." },
          { p: "Setelah lima jenis akun itu dibuang, Anda dapat angka yang lebih jujur: berapa persen pasokan beredar yang dipegang wallet yang bisa menekan tombol jual kapan saja." }
        ]
      },
      {
        h2: "Konsentrasi: 10 wallet teratas dan klaster di baliknya",
        blocks: [
          { p: "Angka pertama yang layak dicatat adalah total 10 wallet teratas setelah pembersihan. Di atas 25% pasokan beredar, keputusan harga ada di tangan mereka; di bawah 10%, pasokan cukup tersebar untuk menyerap penjualan normal." },
          { p: "Angka itu masih bisa menipu karena satu orang bisa memakai banyak wallet. Di sinilah pelacakan asal dana masuk: wallet yang dibiayai dari alamat yang sama, membeli di slot yang sama, atau menerima jumlah yang identik sebaiknya dihitung sebagai satu pihak." },
          { ul: [
            "<b>Pengisi dana pertama</b> — sinyal terkuat; wallet yang dibuat oleh pembayar yang sama adalah satu tangan.",
            "<b>Slot pembelian</b> — pembeli di slot pembuatan pool bukan orang yang datang belakangan.",
            "<b>Jumlah yang sama</b> — pembelian bulat dan mirip dalam satu menit memperkuat dugaan bundle.",
            "<b>Pola transfer</b> — wallet yang saling mengirim sebelum menjual biasanya satu kelompok."
          ] },
          { p: "Peta klaster AutoCat menggabungkan sinyal-sinyal ini menjadi satu gambar. Gambar bisa berlebihan — wallet exchange dan bridge akan menghubungkan ribuan wallet tak bertautan — jadi bacalah jenis garisnya, bukan jumlah garisnya." }
        ]
      },
      {
        h2: "Dari persentase ke skenario exit",
        blocks: [
          { p: "Persentase tidak punya arti sampai diubah menjadi harga. Simulasi dampak jual menjawab pertanyaan yang tepat: kalau kelompok ini menjual seluruh pasokannya dalam satu order, berapa harga rata-rata yang mereka terima dan berapa yang tersisa untuk Anda." },
          { p: "Contoh sederhana: pasokan beredar 1 miliar token, harga 0,001, pool bernilai 100 ribu dolar. Satu wallet memegang 8% pasokan, setara 80 ribu dolar. Menjual seluruhnya ke pool 100 ribu dolar akan memindahkan sebagian besar nilai pool ke wallet itu dan meninggalkan harga jauh di bawah." },
          { p: "Karena itu, angka 8% bukan angka kecil. Yang menentukan adalah perbandingan antara pasokan yang bisa dijual dan kedalaman pool. Pada pool tipis, 3% sudah cukup untuk mematahkan grafik." },
          { warn: "Hitung juga pasokan yang masih terkunci. Token dengan 40% pasokan terkunci selama enam bulan terlihat aman hari ini, tetapi kalender itu tetap berjalan. Tuliskan tanggalnya; distribusi berubah tanpa ada yang membeli atau menjual." }
        ]
      },
      {
        h2: "Yang tidak terlihat dari daftar holder",
        blocks: [
          { p: "Daftar holder hanya melihat wallet on-chain. Pasokan yang disimpan di exchange muncul sebagai wallet besar milik bursa, bukan milik satu orang, dan tidak bisa dipisahkan menjadi nasabah. Kesepakatan OTC, pinjaman token dan janji tidak menjual juga tidak terlihat." },
          { p: "Ada juga pasokan yang berpindah ke wallet baru tepat sebelum Anda memeriksa. Wallet baru tanpa riwayat bisa berarti pembeli baru yang sah, atau pemecahan pasokan agar tidak terlihat. Yang membedakan adalah asal dananya, bukan usia walletnya." },
          { p: "Terakhir, daftar ini adalah foto satu blok. Deployer bisa memindahkan pasokan ke pool likuiditas besok, atau sekelompok wallet bisa menjual bersamaan. Yang Anda baca adalah keadaan saat halaman dibuka, bukan janji tentang besok." },
          { note: "Gunakan daftar holder untuk menaksir paparan, bukan untuk menyimpulkan niat. Niat tidak ada di chain, dan tidak ada alat yang bisa membacanya." }
        ]
      }
    ],
    howto: {
      name: "Membaca distribusi holder dalam lima menit",
      description: "Dari daftar mentah ke satu angka: pasokan beredar yang bisa keluar bersamaan.",
      totalTime: "PT5M",
      steps: [
        { name: "Buka daftar holder", text: "Buka mint di Explorer atau panel AutoCat dan urutkan wallet berdasarkan saldo, bukan berdasarkan jumlah holder." },
        { name: "Keluarkan akun non-penjual", text: "Buang pool, mint account, program, vault dan alamat burn. Catat pasokan yang masih terkunci atau belum beredar." },
        { name: "Jumlahkan 10 wallet teratas", text: "Hitung persentase pasokan beredar yang dipegang 10 wallet teratas setelah pembersihan tadi." },
        { name: "Gabungkan wallet satu tangan", text: "Periksa asal dana dan slot pembelian. Wallet dengan pengisi dana sama dihitung sebagai satu pihak." },
        { name: "Jalankan simulasi jual", text: "Masukkan pasokan kelompok itu ke simulator dan baca penurunan harga. Angka itulah risiko yang sebenarnya." }
      ]
    },
    toolsHead: "Empat layar gratis",
    toolsIntro: "Data publik yang sama, tanpa wallet dan tanpa pendaftaran.",
    tools: [
      ["Peta klaster", "Menggabungkan wallet besar menurut asal dana dan slot agar satu kelompok terlihat.", "/#whale-cluster"],
      ["Panel RugCheck", "Konsentrasi, status LP dan otoritas mint dalam satu tampilan.", "/#scanPanel"],
      ["Rontgen bundle", "Memisahkan pembeli slot pertama dan menghitung sisa pasokan mereka.", "/#bubblePanel"],
      ["Simulasi dampak jual", "Menghitung harga rata-rata dan biaya dari order jual sebesar pasokan kelompok.", "/#whale-cluster"]
    ],
    faq: [
      ["Apakah banyak holder berarti token aman?", "Tidak. Membuat wallet di Solana gratis, jadi jumlah holder adalah angka paling mudah dibuat. Yang perlu dilihat adalah total 10 wallet teratas setelah pool dan akun program dikeluarkan, ditambah waktu mereka membeli. Seribu wallet yang dibiayai satu sumber tetap satu pihak." ],
      ["Kenapa pool harus dikeluarkan dari daftar holder?", "Karena pool bukan pihak yang menjual ke pasar; pool justru membeli saat ada yang menjual. Saldo pool yang besar membuat konsentrasi terlihat aman padahal pasokan yang benar-benar bisa dijual dipegang sedikit wallet. Keluarkan pool, mint account, program, vault dan alamat burn lebih dulu." ],
      ["Bagaimana menggabungkan wallet yang sebenarnya satu orang?", "Lihat tiga hal: siapa yang membayar biaya pembuatan wallet pertama, di slot mana wallet itu membeli, dan berapa jumlah yang dibeli. Wallet dengan pembayar sama dan pembelian di slot yang sama hampir pasti satu pihak, walaupun saldonya berbeda-beda." ],
      ["Persentase berapa yang dianggap berbahaya?", "Tidak ada angka tunggal, karena bergantung pada kedalaman pool. Pada pool tipis, 3% pasokan sudah cukup untuk menjatuhkan harga; pada pool dalam, 10% mungkin masih terserap. Karena itu persentase harus selalu diubah menjadi dampak harga lewat simulasi jual." ]
    ],
    utm: "id_guides_holder_distribution"
  },

  /* ==================================================================
     5 · Chinese (Simplified) — spotting sniper bots at launch
     ================================================================== */
  {
    lang: "zh",
    slug: "solana-sniper-bot-detection",
    title: "识别 Solana 狙击机器人：开盘时的四个免费信号",
    desc: "狙击机器人在流动性刚创建的头几个区块买入。用免费公开数据看四个信号：买入的区块、异常的优先费、钱包年龄、卖出节奏，以及它们证明不了什么。",
    keywords: "solana 狙击机器人, sniper bot 识别, 开盘 snipe, 优先费异常, 钱包年龄, jito 小费, 新币 抢跑",
    eyebrow: "指南 04 · 开盘分析",
    h1: "Solana 狙击机器人怎么识别：开盘时的四个信号",
    lede: "每个新池子开盘时都有一批人比其他人快几秒。有的是自动化工具，有的是团队自己。对后来买入的人来说，重要的不是有没有机器人，而是这批仓位还有多少没卖。这篇指南把四个免费信号排成一个顺序，并说明每个信号能证明什么、不能证明什么。",
    badges: ["4 个信号", "176 个工具 · 免费", "公开数据", "无需钱包"],
    tldr: [
      "<b>狙击</b>指在池子刚创建的几个区块内买入。链上能看到的不是“机器人”这个身份，而是买得太早、太快、太一致的行为。",
      "<b>四个免费信号</b>：买入所在 slot、优先费和 Jito 小费是否异常、钱包年龄与资金来源、卖出节奏。",
      "<b>关键在最后一步</b>：把这一批钱包现在还剩多少仓位放进卖出模拟，看价格会掉多少 — <a href=\"/#scanPanel\">免费检查，不连钱包</a>。"
    ],
    quick: {
      head: "只看一件事的话，看这批钱包现在还拿着多少",
      lines: [
        "<b>狙击不等于骗局。</b>开盘抢跑是常见做法，很多发行平台本身就在做。问题是这批仓位什么时候、以什么价格卖出。",
        "<b>最强信号是 slot。</b>在池子创建的那个 slot 买入的钱包，不是后来者，而是提前准备好的。",
        "<b>第二是费用。</b>为了抢到前几个位置付出几十倍优先费的钱包，行为模式和普通买家不同。",
        "<b>决定性的</b>是剩余仓位：已全部卖出的狙击只是历史，还持有 15% 的狙击是一堵墙。"
      ]
    },
    sections: [
      {
        h2: "开盘那一刻发生了什么",
        blocks: [
          { p: "池子创建和注入流动性往往在同一个区块完成。谁在这个区块里排到了前面，谁就用最低的价格拿到了最早的仓位。Solana 的出块时间很短，几个 slot 就是几秒，但价格差别可以是几十个百分点。" },
          { p: "做这件事的通常是脚本：提前知道 mint 地址，提前签好交易，池子一出现就发送。也有团队自己做的“合法 bundle”，目的是防止外部机器人把额度抢光。两者在链上的样子几乎一样，区别在于是谁的钱包、之后怎么处理。" },
          { note: "所以问题不是“有没有狙击”，而是“这批仓位是谁的、还剩多少”。这一句决定了后面四个信号怎么读。" }
        ]
      },
      {
        h2: "信号一：买入发生在哪个 slot",
        blocks: [
          { p: "打开 mint 在浏览器里的交易列表，按 slot 排序。池子创建的那个 slot 里有多少笔买入，就是最直接的证据：这个数字不会是巧合，因为在同一个 slot 内的交易几乎是同时执行的。" },
          { p: "十几笔买入挤在创池 slot 里，通常意味着一笔 bundle 交易，或者一个预先排好的队列。分布在之后几十个 slot 里的买入，则更像正常抢跑的人群。" },
          { p: "记下这些钱包的地址，下一步要用。同时也记下第二个 slot 到第十个 slot 里的买入：这些是快但不是最早的那一批，卖出压力通常也集中在这里。" }
        ]
      },
      {
        h2: "信号二：优先费和 Jito 小费",
        blocks: [
          { p: "在 Solana 上，交易要进块就要付优先费。普通转账的优先费很低，而为了在开盘瞬间抢到位置，机器人会付几十倍甚至上百倍的费用。这个数字在交易的费用明细里是公开的。" },
          { p: "Jito 小费是另一条线索：通过 Jito 提交的交易会把小费直接给区块领导者，绕开公开队列。如果一个钱包在开盘 slot 里付了明显高于市场的小费，它大概率不是手动点击买入的用户。" },
          { table: {
            head: ["费用特征", "可能的身份", "对后来者的含义"],
            rows: [
              ["优先费接近市场均价", "普通用户或钱包内置兑换", "不构成信号"],
              ["优先费高出数十倍", "抢跑脚本或专业交易者", "仓位可能很快卖出"],
              ["Jito 小费异常高", "有准备的自动化交易", "同一批人可能还会继续抢下一个盘"],
              ["费用为零但仍在首 slot", "团队自己的交易", "看是谁的钱包再说"]
            ]
          } },
          { warn: "费用高不等于要卖。有些做市商和团队钱包也会付高费用来确保拿到额度。费用只是说明“这不是随手买的”，不能单独作为结论。" }
        ]
      },
      {
        h2: "信号三：钱包年龄与资金来源",
        blocks: [
          { p: "开盘前几分钟才创建、开盘后立刻买入的钱包，是典型的狙击钱包。但“新钱包”本身不是罪证：真正的买家也可能刚刚注册。能区分的是资金来源 —— 谁付了创建钱包的第一笔费用。" },
          { p: "如果二十个首 slot 钱包的第一笔费用都来自同一个地址，那它们是一双手，而不是二十个人。反过来，如果每个钱包都由不同的交易所或不同的入金地址提供资金，就更像一群各自行动的买家。" },
          { ul: [
            "<b>同一出资方</b> — 最强关联；即使买入时间不同，也应算作一方。",
            "<b>首笔费用来自交易所</b> — 关联很弱，交易所为上万人付过费用。",
            "<b>钱包之间互相转账</b> — 说明有联系，但可能是场外交易或服务付款。",
            "<b>钱包创建时间集中在同一分钟</b> — 配合出资方一起看才有意义。"
          ] },
          { p: "AutoCat 的资金追踪会把这条线画出来：从付款地址到被创建的钱包。看的是线的两端，不是线的数量。" }
        ]
      },
      {
        h2: "信号四：卖出节奏与剩余仓位",
        blocks: [
          { p: "狙击钱包的行为模式通常很一致：在价格第一次冲高时卖出一部分，之后按固定间隔继续卖，或者在成交量放大的时候一次性清仓。你可以在交易列表里看到这些卖出的时间戳。" },
          { p: "比节奏更重要的是剩余仓位。一个在开盘买入 25%、现在已经全部卖出的狙击，对今天的价格没有影响；一个还握着 12% 的狙击，才是压在头上的供应。把这一批钱包的余额加起来，才是应该关心的数字。" },
          { p: "然后把这个数字换成钱：用这批仓位的数量跑一次卖出模拟，看价格会下跌多少。这一步把“12%”从一个抽象百分比变成“我的浮盈会被吃掉多少”。" },
          { note: "如果这批钱包已经卖完，剩下的问题就只有团队钱包和锁仓解锁。如果还没卖，先算清楚再决定仓位大小。" }
        ]
      },
      {
        h2: "这四个信号证明不了什么",
        blocks: [
          { p: "它们证明不了意图。开盘抢跑在多数平台上是被允许的，团队自己做 bundle 也有正当理由。四个信号告诉你的是一批仓位的存在和大小，不是这批人的计划。" },
          { p: "它们也看不到链外的事：群里的承诺、锁仓协议之外的约定、下个月要上的交易所。这些都不在链上，也没有工具能读出来。" },
          { p: "还有一个时间问题：你读到的是一张照片。狙击钱包可以在你看完页面的下一分钟开始卖出，新的机器人也可以在你买入之后才出现。判断必须建立在“如果有这么多供应同时卖出会怎样”上，而不是“他们现在还没卖”。" },
          { warn: "这篇指南不构成投资建议。它只把链上能看到的仓位和成本摆出来，买卖与否仍由签名的人决定。" }
        ]
      }
    ],
    howto: {
      name: "五分钟内找出开盘狙击",
      description: "从 slot 到资金源，再到剩余仓位和卖出模拟，全程只用免费公开数据。",
      totalTime: "PT5M",
      steps: [
        { name: "按 slot 排序交易", text: "打开 mint 的交易列表，按 slot 排序，数出池子创建那个 slot 里的买入笔数。" },
        { name: "记下首 slot 钱包", text: "把首 slot 和随后几个 slot 的买入钱包分开记录，前一批是狙击嫌疑，后一批是普通抢跑。" },
        { name: "看费用明细", text: "比较这些钱包的优先费和 Jito 小费与市场均价，明显偏高的标记为自动化交易。" },
        { name: "追第一笔出资", text: "看每个钱包的第一笔费用由谁支付。同一出资方的钱包合并成一方，不要按钱包数量计算。" },
        { name: "加总剩余仓位", text: "把这一批钱包现在的余额相加，得到占总供应的比例。这才是会同时进入市场的量。" },
        { name: "跑卖出模拟", text: "用这个数量对池子跑一次卖出模拟，读出价格跌幅和平均成交价，再决定这次进场的仓位大小。" }
      ]
    },
    toolsHead: "四个免费屏幕",
    toolsIntro: "同一份公开数据，不连钱包，不用注册，每个数字都标注来源。",
    tools: [
      ["Bundle 透视", "把首 slot 的买入按出资方和 slot 分组，并显示这一组还持有多少。", "/#bubblePanel"],
      ["资金追踪", "从第一笔费用的付款地址追到被创建的钱包，让一个集群变成有名字的一方。", "/#scanPanel"],
      ["集群地图", "画出大钱包之间的资金往来，一圈关联一眼可见。", "/#whale-cluster"],
      ["卖出影响模拟", "计算这一批仓位一次性卖出时的平均成交价和价格跌幅。", "/#whale-cluster"]
    ],
    faq: [
      ["怎么判断一个 Solana 代币被狙击了？", "按 slot 看交易。池子创建的那个 slot 里如果有十几笔买入，基本可以确定是预先准备好的交易，而不是陆续到达的买家。再看这些钱包的优先费、第一笔出资来源和现在的余额，就能知道这批仓位的规模；规模才是对价格有影响的部分。" ],
      ["开盘狙击是违规的吗？", "通常不是。在流动性出现的瞬间买入是常见的市场行为，很多发行平台默认允许。真正的问题在于部分平台的非公开接口让某些人提前拿到 mint 地址。对买家来说，重点不是合不合法，而是这批仓位会不会在你之后卖出。" ],
      ["钱包很新就一定是机器人吗？", "不一定。新钱包可能只是刚开户的买家。要看的是资金来源：如果首 slot 的二十个钱包都由同一个地址支付创建费用，那它们是一双手；如果资金来源各不相同，更可能是一群独立买家。" ],
      ["优先费很高代表什么？", "代表这笔交易不是随手点的。为了在开盘瞬间进块，脚本会付远高于市场的优先费或 Jito 小费。但做市商和团队钱包也会这么做，所以高费用只能作为辅助信号，必须和 slot、资金来源、剩余仓位一起看。" ]
    ],
    utm: "zh_guides_sniper_detection"
  }

];

module.exports = { GUIDES_INTL4 };
