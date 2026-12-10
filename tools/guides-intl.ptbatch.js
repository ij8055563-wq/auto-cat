/* =====================================================================
   Brazilian Portuguese guide batch 2 — the four pages that take /pt/ from
   four to eight.

   The first Portuguese batch answered the four questions a Brazilian
   reader searches first — rug pull, bundle wallets, honeypot and the
   Token-2022 authorities. Those four are the front door. A reader who has
   opened the mint account, or who has been told "a LP foi queimada", needs
   the four pages this file writes, each the Portuguese half of a topic
   that already exists in another market:

     1. /pt/guides/solana-token-check-before-buying.html
        the eight-step pre-buy order, the one page to start from
     2. /pt/guides/what-is-mint-authority.html
        what the mint authority is, where it is read, the three states
        that get confused on screen, and what revoking it does not fix
     3. /pt/guides/solana-lp-burn-vs-lock-check.html
        burned versus locked LP, the five-minute on-chain check, and the
        live LP mint authority a badge hides
     4. /pt/guides/solana-wallet-drainer-signatures.html
        the four request types that empty a wallet, the routes they
        arrive by, and the first ten minutes after a bad signature

   Same shape as the earlier batches: six or seven sections, a three-line
   TL;DR, a quick-answer card, a HowTo of six steps, four free-tool cards
   and four FAQ entries. Copy is written in Brazilian Portuguese — grátis,
   taxa, celular, registrar — with the on-chain terms (mint authority,
   freeze authority, LP, transfer hook, slippage) kept in English the way
   a Brazilian trader reads a chart. Free public data only, no wallet, no
   profit promise, no holder count, and a closing section on what the
   check cannot prove.
   ===================================================================== */
"use strict";

const GUIDES_INTL_PT = [

  /* ==================================================================
     PT · 5 — checar antes de comprar (the pre-buy order)
     ================================================================== */
  {
    lang: "pt",
    slug: "solana-token-check-before-buying",
    date: "2026-12-10",
    title: "Checar um token Solana antes de comprar: 8 passos",
    desc: "A ordem de checagem de um token Solana antes da compra: endereço do mint, as duas autoridades, extensões do Token-2022, LP do pool mais fundo, concentração e simulação de venda.",
    keywords: "checar token solana antes de comprar, verificar token solana, token check solana, autoridade de mint, lp queimada, simulação de venda solana, dados públicos",
    eyebrow: "Guia 05 · A ordem antes de comprar",
    h1: "Como checar um token Solana antes de comprar: 8 passos",
    lede: "Entre ver o ticker e apertar o botão de compra existe um minuto, e é ele que decide. As oito checagens abaixo estão na ordem do mais barato para o mais caro, e cada uma responde a uma pergunta só — para você parar no lugar certo, não no lugar mais barulhento.",
    badges: ["8 passos", "176 ferramentas · grátis", "Dados públicos", "Sem carteira"],
    tldr: [
      "<b>Checar um token não é tirar uma nota.</b> São oito leituras separadas — endereço do mint, as duas autoridades, liquidez, distribuição e saída — e nenhuma substitui a outra.",
      "<b>A ordem importa.</b> Leia o mint e as autoridades primeiro, porque se uma delas estiver viva o resto dos números vale menos.",
      "<b>A última prova é pequena:</b> compre pouco e venda logo em seguida. Se a venda falhar, a resposta é essa — <a href=\"/#scanPanel\">checagem grátis sem carteira aqui</a>."
    ],
    quick: {
      head: "Comece pela autoridade de mint, termine na simulação de venda",
      lines: [
        "<b>Endereço do mint</b> saia do pool onde o token realmente negocia, nunca de um comentário ou de uma mensagem de grupo: o mesmo ticker existe em vários tokens.",
        "<b>Mint authority e freeze authority</b> são duas assinaturas que podem criar oferta ou congelar a sua conta; as duas se leem no mint account.",
        "<b>A liquidez</b> se olha no pool mais fundo: se o LP está queimado ou travado, e se esse pool tem profundidade para o seu tamanho.",
        "<b>A saída</b> se confere por último: simule a venda do seu tamanho e, se ainda quiser entrar, faça um ida e volta pequeno. O gráfico não prova que você sai."
      ]
    },
    sections: [
      {
        h2: "Por que a checagem de um token não é um score",
        blocks: [
          { p: "Todo scanner devolve um score de risco que responde a uma pergunta só: o contrato tem algum caminho aberto para criar oferta nova ou para congelar a sua conta. É uma checagem necessária, e também a mais compartilhada de todas. O problema é que muita gente para ali e trata o score como se fosse um atestado." },
          { ul: [
            "<b>Sobre o contrato</b> — se o time consegue imprimir oferta, congelar contas ou cobrar taxa na venda. O score lê isso.",
            "<b>Sobre o mercado</b> — quão fundo é o pool, quanto custa entrar e quanto sobra na hora de sair. O score não lê isso.",
            "<b>Sobre a propriedade</b> — quem ficou com a oferta que sobrou depois do pool e quando essa pessoa comprou. O score também não lê isso."
          ] },
          { note: "Score alto não está errado. Ele responde um terço da pergunta, e os outros dois terços ficam exatamente onde o prejuízo costuma acontecer: pool raso e oferta na mão de poucos." }
        ]
      },
      {
        h2: "Passos 1 a 3: o endereço do mint e as duas autoridades",
        blocks: [
          { p: "Comece pelo endereço, não pelo nome. Abra no DexScreener ou no GeckoTerminal o pool em que o token realmente negocia e copie o mint de lá. Um endereço que veio de comentário, de mensagem de grupo ou de uma busca por nome pode ser de outro token com o mesmo ticker." },
          { table: {
            head: ["O que ler", "Onde", "O que procurar"],
            rows: [
              ["Endereço do mint", "Página do pool no DexScreener ou GeckoTerminal", "o mesmo endereço em todos os lugares"],
              ["Mint authority", "Mint account no Explorer ou painel do RugCheck", "vazio (revogada) ou um endereço"],
              ["Freeze authority", "O mesmo mint account", "vazio — caso contrário, conte com a conta congelada"],
              ["Extensões do Token-2022", "Lista de extensões do mint", "transfer hook, transfer fee, permanent delegate"]
            ]
          } },
          { p: "Se uma dessas autoridades ainda estiver viva, o risco que sobra é grande e os passos seguintes perdem peso: o time pode imprimir oferta antes de você vender ou congelar a sua conta no meio da queda. Num mint Token-2022 a lista de extensões acrescenta mais três caminhos que travam a venda mesmo sem nenhuma freeze authority." },
          { p: "O que a mint authority faz sozinha e o que revogar não muda está explicado à parte no <a href=\"/pt/guides/what-is-mint-authority.html\">guia da mint authority</a>." }
        ]
      },
      {
        h2: "Passos 4 e 5: liquidez e profundidade do pool",
        blocks: [
          { p: "Se houver vários pools, o mais fundo é o que vale. É comum encontrar o LP queimado só no pool pequeno, enquanto o volume real acontece naquele cuja liquidez está numa carteira privada." },
          { ul: [
            "<b>Queimada (burn)</b> — os tokens de LP foram enviados a um endereço cuja chave ninguém tem, então o pool não pode mais ser retirado. É a promessa mais forte que existe.",
            "<b>Travada (lock)</b> — um programa segura o LP e devolve numa data. A data, e a possibilidade de liberar antes, são a história inteira.",
            "<b>Carteira privada</b> — nenhuma garantia: o pool pode desaparecer numa transação."
          ] },
          { p: "Leia também a mint authority do próprio token de LP. Se a oferta do LP está queimada e zerada, mas a autoridade continua viva, dá para imprimir LP novo e refazer a composição do pool. Um burn que pode ser emitido de novo não é um burn. O passo a passo da diferença está em <a href=\"/pt/guides/solana-lp-burn-vs-lock-check.html\">LP queimada ou travada</a>." },
          { fine: "Compare a profundidade do pool com a sua posição, não com o preço. Uma carteira com 5% da oferta e um pool de trinta mil dólares é uma venda grande; a mesma quantidade num pool de quinhentos mil dólares é absorvida sem susto." }
        ]
      },
      {
        h2: "Passos 6 e 7: distribuição da oferta e origem dos fundos",
        blocks: [
          { p: "Contar carteiras não mede segurança. Uma mesma posição pode estar dividida em dezenas de endereços, o que faz a lista parecer larga enquanto a oferta continua numa mão só. Tire os endereços do pool e olhe a fatia das maiores carteiras, depois o que sobrou com quem comprou no primeiro slot." },
          { p: "Carteiras que receberam fundos da mesma origem, compraram valores parecidos e entraram no mesmo slot são uma mão. O mapa de cluster mostra isso mais rápido que a tabela, e a soma delas costuma ser bem maior que o maior holder visível." },
          { ul: [
            "<b>A soma das maiores carteiras</b> passando de um quarto da oferta significa que quem apertar o botão de venda define o preço.",
            "<b>A mesma origem de fundos</b> agrupa carteiras numa só mão; o método está no <a href=\"/pt/guides/solana-bundle-wallet-check.html\">guia de carteiras bundle</a>.",
            "<b>O saldo do criador</b> é o sinal mais honesto: se ele ainda tem os tokens, ainda não vendeu."
          ] },
          { note: "Se dois endereços seguram uma fatia grande e os dois receberam da mesma fonte, pergunte quanto eles vão vender — não quantas carteiras aparecem na lista." }
        ]
      },
      {
        h2: "Passo 8: a simulação de venda e o ida e volta",
        blocks: [
          { p: "O golpe mais duro de um token problemático não é o preço, é a saída. Existem tokens que se compram sem dificuldade e não se vendem. Ali o preço do gráfico não significa nada." },
          { ol: [
            "Rode a simulação de venda do tamanho da sua posição no pool mais fundo.",
            "Compare a cotação com a média que a simulação devolve. Se a diferença for enorme, a saída já não existe.",
            "Se ainda quiser entrar, compre um valor pequeno e venda em seguida; se a venda falhar, leia o erro antes de acrescentar qualquer coisa.",
            "Anote o resultado: custo de entrada, custo de saída e a diferença entre os dois. Esse é o preço do seu bilhete, não o prejuízo."
          ] },
          { warn: "Um token cuja simulação de venda já falha antes da compra não se compra, por melhor que o gráfico esteja. A falha é a resposta." }
        ]
      },
      {
        h2: "Cinco sinais que ficam fora dos oito passos",
        blocks: [
          { p: "Os oito passos acima leem a blockchain. Fora dela existem sinais que fazem a checagem parecer melhor do que é." },
          { ul: [
            "<b>Selo de 'renunciado' e auditoria</b> — um relatório cujo link não abre não existe; trate como marketing.",
            "<b>Impulso pago em site de preço</b> — aquilo é anúncio, não avaliação.",
            "<b>Conversa de 'community takeover'</b> no chat enquanto a mesma mão antiga segura a oferta grande.",
            "<b>Alta limpa sem volume num pool raso</b> — é fácil desenhar, e é fácil desfazer.",
            "<b>O mesmo ticker em links diferentes</b> — confira o endereço do mint antes de colar qualquer coisa."
          ] },
          { fine: "Um hábito que economiza mais dinheiro que qualquer ferramenta: cole o endereço do mint e nunca procure o token pelo nome." }
        ]
      },
      {
        h2: "O que essa checagem não prova",
        blocks: [
          { p: "Com as autoridades revogadas e o LP queimado, ainda não existe garantia de que o preço vai subir. A checagem só reduz os caminhos pelos quais o time pode tirar o seu dinheiro diretamente; demanda é outra coisa." },
          { p: "Promessas fora da blockchain também não aparecem: plano de listagem, acordo com formador de mercado, a intenção de uma carteira grande. Nada disso está registrado on-chain e nenhuma ferramenta lê intenção." },
          { warn: "A checagem é uma foto de um minuto. A autoridade pode ser abandonada hoje à noite e a oferta grande vendida amanhã cedo. Releia antes de aumentar a posição, não só antes da primeira compra." }
        ]
      }
    ],
    howto: {
      name: "A checagem de cinco minutos antes de comprar",
      description: "Do endereço do mint à simulação de venda, tudo com dados públicos grátis e sem conectar carteira.",
      totalTime: "PT5M",
      supply: "O endereço do mint",
      steps: [
        { name: "Copie o endereço do mint no pool", text: "Abra o pool no DexScreener ou no GeckoTerminal e copie o mint de lá. Não use um endereço vindo de comentário, de grupo ou de busca por nome." },
        { name: "Leia as duas autoridades do mint", text: "Veja se a mint authority e a freeze authority estão vazias. Se uma delas estiver viva, o risco que sobra é grande e o resto da checagem pesa menos." },
        { name: "Liste as extensões do Token-2022", text: "Se o mint for Token-2022, abra a lista de extensões: transfer hook, transfer fee, permanent delegate e o estado padrão das contas podem travar a venda." },
        { name: "Encontre o pool mais fundo e o estado do LP", text: "Pegue o pool com mais liquidez. Compare a oferta do LP com o saldo do endereço de queima, ou leia a data do lock se estiver travado." },
        { name: "Leia a concentração e a origem dos fundos", text: "Tire o pool da conta e olhe a fatia das maiores carteiras, depois o que sobrou com quem comprou no primeiro slot. Agrupe as carteiras pelo endereço que pagou a primeira taxa." },
        { name: "Simule a sua venda", text: "Rode a venda do tamanho da sua posição no pool mais fundo e leia a média e o custo. Se o número ficar muito abaixo da cotação, a saída já não existe." }
      ]
    },
    toolsHead: "Quatro telas grátis para esta ordem",
    toolsIntro: "Sem carteira e sem cadastro, o AutoCat mostra numa tela os mesmos dados públicos que você leria à mão no Explorer.",
    tools: [
      ["Scanner de token", "Cole um mint: autoridades de mint e freeze, estado do LP, concentração de holders e score do contrato numa tela só.", "/#scanPanel"],
      ["Raio-X de bundle", "Agrupa os compradores do primeiro slot pela origem dos fundos e soma o que eles ainda não venderam.", "/#bubblePanel"],
      ["Simulador de impacto de venda", "A média que a sua posição receberia agora naquele pool e o custo da operação.", "/#whale-cluster"],
      ["289 scans já lidos", "Exemplos reais de relatórios bons e ruins, para você reconhecer como é um número normal.", "/scan/"]
    ],
    faq: [
      ["Preciso conectar uma carteira para checar um token?", "Não. Todas as checagens acima leem dados públicos e não pedem carteira, assinatura ou cadastro. Você cola o endereço do mint e nada pode se mover na sua conta, porque nenhuma conexão com ela é criada."],
      ["Quanto tempo leva a checagem completa?", "Com um pool e um mint simples, os oito passos costumam caber em cinco minutos. O tempo maior fica na simulação de venda e no ida e volta pequeno, porque esses dois envolvem transações de verdade."],
      ["Score de risco alto quer dizer que o token é seguro?", "Não. O score lê o contrato — autoridades e alguns sinais de risco — e não a profundidade do pool, a concentração da oferta nem a intenção de quem segura a posição grande. Um token com score alto num pool raso pode perder boa parte do valor numa venda só."],
      ["Por que pegar o endereço no pool e não pelo nome do token?", "Porque nome e ticker podem ser repetidos sem limite. Dois tokens diferentes podem usar o mesmo ticker, e o que circula em comentário costuma ser o mais novo e o mais raso. O endereço da página do pool garante que você está olhando o token que realmente negocia."],
      ["O que fazer se a simulação de venda falhar?", "Leia o erro antes de qualquer outra coisa. Se a falha vier de um transfer hook ou de uma taxa de transferência do Token-2022, a saída está bloqueada por desenho; se for de slippage, é o preço que se moveu, não um honeypot. Nos dois casos, não compre para descobrir."]
    ]
  },

  /* ==================================================================
     PT · 6 — o que é a mint authority
     ================================================================== */
  {
    lang: "pt",
    slug: "what-is-mint-authority",
    date: "2026-12-10",
    title: "O que é mint authority na Solana? A permissão de imprimir",
    desc: "Mint authority é o endereço que pode criar nova oferta de um token Solana. Onde ler o campo, três estados que se confundem na tela e o que revogar não resolve.",
    keywords: "mint authority solana, o que é mint authority, autoridade de mint, revogar mint authority, freeze authority, oferta do token solana, token check",
    eyebrow: "Guia 06 · O primeiro campo",
    h1: "O que é a mint authority, e por que ela vem antes de tudo",
    lede: "A mint authority é um único endereço com o direito de criar oferta nova de um token. Enquanto ele existir, o que você tem hoje pode mudar amanhã sem nenhuma venda no mercado. Por isso esse campo é lido antes do gráfico, da liquidez ou da contagem de carteiras.",
    badges: ["1 campo", "176 ferramentas · grátis", "Dados públicos", "Sem carteira"],
    tldr: [
      "<b>A mint authority</b> é o endereço que assina a instrução de criar oferta (mintTo). Vazia, a oferta é fixa; preenchida, ela pode crescer a qualquer momento.",
      "<b>O estado se lê no mint account</b>, não no selo de uma launchpad nem no site do projeto.",
      "<b>Revogar fecha um caminho só</b>: carteira grande, LP sem lock, freeze authority e extensões do Token-2022 continuam como estavam — <a href=\"/#scanPanel\">checagem grátis sem carteira aqui</a>."
    ],
    quick: {
      head: "Um campo do mint account que responde a várias perguntas",
      lines: [
        "<b>Vazio</b> quer dizer que ninguém pode imprimir mais; a oferta que existe hoje é a oferta para sempre.",
        "<b>Preenchido</b> quer dizer que quem tem aquela chave pode aumentar a oferta quando quiser, mesmo com o LP queimado.",
        "<b>Nenhuma garantia de preço</b>: a oferta pode ser vendida, o pool pode continuar raso e a demanda não muda sozinha.",
        "<b>Olhe também o mint do LP</b>, porque a mesma autoridade num token de LP muda a composição e a liquidez do pool."
      ]
    },
    sections: [
      {
        h2: "Definição: um endereço, uma permissão",
        blocks: [
          { p: "Todo token SPL tem um mint account. Nele ficam três coisas importantes: a oferta em circulação, o número de casas decimais e dois endereços opcionais — a mint authority e a freeze authority. A mint authority é o único endereço que pode assinar a instrução mintTo, ou seja, criar oferta nova." },
          { p: "Se esse campo está vazio, nenhuma chave consegue aumentar a oferta. A oferta fica fechada: o que circula hoje é a oferta total para sempre — a não ser que alguém queime tokens por conta própria." },
          { note: "Não confunda isso com o dono do mint account. O owner do mint é o programa SPL Token, não o time. Quem decide se a oferta cresce é a mint authority, não o owner do account." }
        ]
      },
      {
        h2: "Por que esse é o primeiro número a ler",
        blocks: [
          { p: "Criar oferta nova significa diluir a sua parte. Num token com um bilhão de unidades, imprimir mais cem milhões reduz o valor de cada ponto percentual que você tem em cerca de nove por cento, sem que o preço se mexa. É aritmética, não opinião." },
          { p: "O caminho é direto: imprimir, vender no pool, derrubar o preço. Não precisa de permissão de ninguém, não precisa mudar o contrato e quem comprou não pode impedir. Por isso, enquanto essa autoridade estiver viva, as outras checagens valem menos." },
          { warn: "\"A LP foi queimada\" não é resposta para a pergunta da mint authority. O LP fecha a liquidez; a mint authority muda a oferta. São dois caminhos diferentes que terminam no mesmo prejuízo." }
        ]
      },
      {
        h2: "Como ler no explorer",
        blocks: [
          { p: "Cole o endereço do mint no Solscan ou no Solana Explorer e abra a parte do mint. São duas linhas para procurar: Mint Authority e Freeze Authority. Muitos explorers mostram o valor vazio como travessão, \"null\" ou \"disabled\"." },
          { table: {
            head: ["O que aparece", "O que significa", "O que fazer agora"],
            rows: [
              ["Autoridade vazia ou null", "ninguém pode imprimir", "siga para liquidez e distribuição"],
              ["Um endereço de carteira", "uma chave pode aumentar a oferta quando quiser", "não trate a oferta como fixa; reduza o tamanho ou saia"],
              ["Um programa ou PDA", "pode imprimir, mas pelas regras do programa", "leia o programa, não só o nome"],
              ["Freeze authority viva", "a sua conta pode ser congelada na venda", "risco separado e muitas vezes pior"]
            ]
          } },
          { p: "Um segundo lugar para conferir é o histórico do mint. Se a oferta subiu depois do lançamento e antes da revogação, alguém já imprimiu — e o que importa é para onde foram esses tokens." }
        ]
      },
      {
        h2: "Três estados que se confundem na tela",
        blocks: [
          { p: "Na prática, quase todo erro de leitura vem de um destes três casos, e os três aparecem em página de projeto e em vídeo de lançamento como se fossem a mesma coisa." },
          { ul: [
            "<b>O selo \"renunciado\" da launchpad</b> — fala da autoridade da launchpad sobre o token que ela criou, não necessariamente do seu mint. O documento é o mint account.",
            "<b>A autoridade que é um programa</b> — um endereço de programa ou um PDA também pode imprimir. Isso pode ser um contrato honesto de emissão, mas o poder existe e depende do código.",
            "<b>Mint revogado ao lado de freeze viva</b> — a oferta está fixa e a sua conta ainda pode ser congelada. Uma leitura certa não cobre a outra."
          ] },
          { note: "Quando duas fontes discordarem, o mint account vence. Selo, site e post são declarações; o campo no mint é o estado." }
        ]
      },
      {
        h2: "Como revogar, e o que não muda",
        blocks: [
          { p: "Revogar é uma instrução SetAuthority com o tipo mintTokens e a nova autoridade vazia, assinada pela chave que hoje detém o direito. Depois disso não existe instrução para devolver o campo: a revogação é permanente, e é essa permanência que faz a checagem valer." },
          { p: "O que revogar não faz: não devolve a oferta já impressa, não impede que uma carteira grande venda, não cria lock de LP, não remove extensões do Token-2022 e não congela nada. Cada um desses é outro campo, com outra leitura." },
          { ul: [
            "<b>Freeze authority</b> — segue separada; revogar uma não revoga a outra.",
            "<b>Permanent delegate e transfer hook</b> — em Token-2022 continuam valendo com a mint authority vazia.",
            "<b>Oferta já emitida</b> — fica onde está; o que muda é que ninguém imprime mais."
          ] }
        ]
      },
      {
        h2: "O que o campo vazio não prova",
        blocks: [
          { p: "Com a mint authority revogada, a oferta é fixa — e só. Um token com oferta fixa, pool de vinte mil dólares e três carteiras com metade da oferta continua sendo um lugar caro para entrar." },
          { p: "Também não se vê intenção: um projeto pode manter a autoridade para emissões, tesouraria ou ponte e ser honesto; outro pode revogar e vender a posição antiga no dia seguinte. O campo mede poder, não caráter." },
          { warn: "Leia o campo, depois leia o resto. A mint authority é a primeira pergunta porque a resposta é binária e barata, não porque ela encerra o assunto." }
        ]
      }
    ],
    howto: {
      name: "Conferir a mint authority de um token",
      description: "Quatro leituras em dados públicos grátis; a última pega o que o campo sozinho não mostra.",
      totalTime: "PT3M",
      supply: "O endereço do mint",
      steps: [
        { name: "Leia o campo", text: "Abra o relatório do RugCheck para o mint, ou o cartão de scan do AutoCat, e ache a mint authority. Ou é um endereço, ou está vazia — vazia quer dizer revogada." },
        { name: "Identifique quem detém", text: "Se houver endereço, abra no Solscan: carteira é uma chave só, uma multisig aparece como conta de programa, e a autoridade de uma launchpad se reconhece pelo program id." },
        { name: "Compare a oferta no tempo", text: "Abra o histórico do mint e procure instruções de impressão. Oferta que subiu depois do lançamento e antes da revogação significa que já houve impressão — veja quem recebeu." },
        { name: "Verifique o programa do token", text: "Se o mint for Token-2022, liste as extensões: permanent delegate, transfer hook, transfer fee e non-transferable acrescentam poderes que a revogação não remove." },
        { name: "Confira a freeze authority", text: "A linha ao lado decide se a sua conta pode ser congelada. Revogar a mint não revoga a freeze: as duas precisam estar vazias para a conta estar livre." }
      ]
    },
    toolsHead: "Quatro telas grátis para este campo",
    toolsIntro: "Tudo em dados públicos, sem carteira e sem cadastro — o mesmo que você leria no explorer, reunido numa tela.",
    tools: [
      ["Painel RugCheck", "Autoridade de mint e de freeze, estado do LP e concentração num cartão só, a partir do mint colado.", "/#scanPanel"],
      ["Lista de extensões Token-2022", "As extensões do mint e o que cada uma permite fazer com o seu saldo.", "/#scanPanel"],
      ["Histórico de oferta", "Quando a oferta mudou, quanto e para qual conta foram os tokens impressos.", "/scan/"],
      ["289 scans lidos", "Exemplos reais de mints revogados, vivos e Token-2022 para comparar com o seu.", "/scan/"]
    ],
    faq: [
      ["Uma mint authority revogada pode ser restaurada?", "Não. Revogar deixa o campo da autoridade vazio, e o programa de token não tem instrução que o preencha de novo. É essa permanência que dá valor à checagem, e é por isso que um projeto sério anuncia a transação de revogação em vez de pedir que você confie num selo."],
      ["O que acontece se o time imprimir tokens novos?", "A oferta total aumenta e os tokens novos caem numa conta escolhida pela autoridade. Se forem vendidos no pool, o preço cai e todo mundo que já estava dentro é diluído na mesma transação. Ninguém é avisado e ninguém vota; o primeiro sinal costuma ser o gráfico."],
      ["Mint authority aberta é sempre golpe?", "Não. Alguns tokens mantêm a autoridade para emissões, tesouraria ou pontes, e parte deles é conduzida com honestidade. Mas o poder é assimétrico: quem detém pode diluir você sem aviso, e a intenção não é visível. Trate como uma permissão que se desconta do seu tamanho, não como prova de fraude."],
      ["Como checar a mint authority de graça?", "Cole o mint no relatório público do RugCheck ou no terminal do AutoCat e leia a linha da mint authority; os dois leem o mint account direto. Para confirmar por conta própria, abra o mint no Solscan ou no Explorer, onde o campo aparece no resumo da conta. Leva segundos e não pede carteira nem cadastro."]
    ]
  },

  /* ==================================================================
     PT · 7 — LP queimada ou travada
     ================================================================== */
  {
    lang: "pt",
    slug: "solana-lp-burn-vs-lock-check",
    date: "2026-12-10",
    title: "LP queimada ou travada? Como checar a liquidez na Solana",
    desc: "Queimada é oferta enviada ao incinerador; travada é uma promessa com data. Como ler a oferta do LP, quem a segura, a autoridade do mint do LP e o prazo do lock.",
    keywords: "lp queimada ou travada, checar liquidez solana, lp burn vs lock, incinerador solana, lock de lp, autoridade do mint lp, pool solana",
    eyebrow: "Guia 07 · Liquidez",
    h1: "LP queimada ou travada: como checar a liquidez de um pool",
    lede: "Muita gente confere a liquidez olhando um selo na página do projeto. Esse selo não está on-chain. Este guia mostra as três coisas que estão de verdade — a oferta do LP, o endereço que a segura e a data do desbloqueio — e como ler tudo em poucos minutos, sem carteira e sem pagar nada.",
    badges: ["3 leituras", "176 ferramentas · grátis", "Dados públicos", "Sem carteira"],
    tldr: [
      "<b>Queimada</b> é enviar o token de LP a um endereço cuja chave ninguém tem: ninguém recupera, nem quem criou o pool.",
      "<b>Travada</b> é entregar o LP a um programa que devolve numa data. O valor da promessa está na data, não na palavra lock.",
      "<b>Confira com números</b>: compare a oferta do LP com o saldo do endereço de queima e leia a mint authority do próprio LP — as duas leituras estão na <a href=\"/#scanPanel\">checagem grátis do AutoCat</a>."
    ],
    quick: {
      head: "Se olhar só uma coisa, olhe quanto de LP ainda existe",
      lines: [
        "<b>A liquidez</b> é o que faz a sua venda acontecer. Tirar essa liquidez é o rug pull mais rápido e mais barato que existe.",
        "<b>Queimada é permanente</b> e se prova com o saldo no endereço de queima. <b>Travada</b> só se prova até a data do desbloqueio.",
        "<b>Leia a mint authority do LP</b>: se estiver aberta, dá para imprimir LP novo e diluir o que está travado.",
        "<b>Olhe o pool que negocia</b>, não o menor. Muitos projetos queimam o LP de um pool secundário e anunciam com selo."
      ]
    },
    sections: [
      {
        h2: "Queimada e travada não são a mesma promessa",
        blocks: [
          { p: "Num pool AMM, o LP é um recibo de depósito: quem tem o LP pode retirar a parte correspondente da liquidez. Por isso a pergunta de segurança não é quanta liquidez o projeto tem, e sim quem segura o LP e quando essa pessoa pode retirar." },
          { p: "Queimar é enviar o LP a um endereço sem chave privada conhecida. Em termos práticos, aquela fração da liquidez não pode mais ser retirada por ninguém. Travar é entregar o LP a um programa com a promessa de devolver depois de um prazo. A diferença é exatamente esta: uma não tem data, a outra tem." },
          { note: "Um print de tela com o valor de LP queimado não vale nada. Oferta do LP e saldo do endereço de queima são dados públicos, então leia direto em vez de acreditar na imagem." }
        ]
      },
      {
        h2: "O token de LP, em um parágrafo",
        blocks: [
          { p: "Cada pool de uma AMM na Solana tem um mint de LP próprio, com oferta e contas como qualquer token. A oferta total desse mint representa 100% da liquidez do pool: uma parte fica no endereço de queima, uma parte pode estar num cofre de lock e o resto fica em carteiras." },
          { p: "Duas consequências práticas. Primeiro, o número que importa é a comparação entre a oferta e o saldo de cada conta, não um percentual arredondado no site. Segundo, o mint de LP também tem autoridades — e uma mint authority viva nesse mint reabre o caminho que a queima parecia ter fechado." }
        ]
      },
      {
        h2: "Queimada: para sempre, e fácil de provar",
        blocks: [
          { p: "O endereço de queima usado na Solana é público e conhecido, e não tem chave privada conhecida. O teste é aritmético: abra o mint do LP, leia a oferta total e compare com o saldo desse mint no endereço de queima." },
          { ul: [
            "<b>Saldo igual à oferta</b> — 100% do LP foi queimado; o pool não pode ser retirado.",
            "<b>Saldo parcial</b> — a parte que ficou em carteira ainda pode sair, e é essa parte que decide o risco.",
            "<b>Saldo zero</b> — nada foi queimado, mesmo que o site diga o contrário."
          ] },
          { p: "Queima parcial é comum e não é fraude por si só: o criador pode ter deixado uma fração para ajustes. O problema é anunciar o pool como queimado sem dizer quanto ficou de fora." }
        ]
      },
      {
        h2: "Travada: uma promessa com data",
        blocks: [
          { p: "No lock, o LP fica num cofre de um programa que devolve os tokens numa data combinada. A força da promessa depende inteiramente do programa: quem pode liberar antes, se a data é imutável e se o programa pode ser atualizado por um administrador." },
          { table: {
            head: ["O que ler no lock", "Por que importa"],
            rows: [
              ["A data de desbloqueio", "uma data dentro do seu período de posição é um risco agendado"],
              ["Quem pode liberar antes", "uma chave de admin transforma o lock em carteira com marketing"],
              ["O programa pode ser atualizado?", "atualização muda as regras depois que você entrou"],
              ["O cofre tem a oferta toda?", "lock parcial deixa a mesma fração de fora que a queima parcial"]
            ]
          } },
          { p: "Um lock de um programa auditado, sem admin e com data distante é quase tão forte quanto uma queima. Uma carteira com promessa pública não é." }
        ]
      },
      {
        h2: "A checagem on-chain, passo a passo",
        blocks: [
          { ol: [
            "Abra o token no DexScreener ou no GeckoTerminal e identifique o pool com volume, não o primeiro da lista.",
            "Na página do pool, copie o endereço do mint de LP — não o endereço do mint do token.",
            "Abra o mint de LP e leia a oferta total, em número, não em porcentagem.",
            "Veja o saldo desse mint no endereço de queima, no cofre de lock e nas carteiras. Os três devem somar a oferta.",
            "Leia as autoridades do mint de LP: mint e freeze. Mint authority viva significa que dá para imprimir LP novo.",
            "Se estiver travado, leia a data e as condições de liberação antecipada dentro do programa.",
            "Confirme que esse pool é o que concentra a liquidez do token: LP queimado num pool lateral é detalhe técnico."
          ] },
          { fine: "Se o pool for de liquidez concentrada, as posições aparecem como NFTs em vez de um token de LP. Nesse caso não existe oferta de LP para comparar, e a leitura é outra: quem é dono das posições e por quanto tempo." }
        ]
      },
      {
        h2: "As armadilhas que o selo não mostra",
        blocks: [
          { ul: [
            "<b>Mint authority do LP viva</b> — a oferta queimada pode ser reemitida; o burn deixa de significar algo.",
            "<b>Queima no pool errado</b> — o selo é verdadeiro e a liquidez real continua numa carteira.",
            "<b>Lock com admin</b> — a data existe no contrato e a chave pode antecipar.",
            "<b>Queima seguida de novo pool</b> — o time cria outro pool, move o volume e deixa o antigo como vitrine.",
            "<b>Freeze authority do LP</b> — quem detém pode congelar a conta do cofre e travar a devolução."
          ] },
          { warn: "LP queimado não deixa o token seguro. A mint authority do token pode continuar imprimindo e uma carteira grande pode vender dentro do pool queimado. A queima fecha um caminho — o mais barato de fechar e o mais fácil de conferir." }
        ]
      },
      {
        h2: "O que a checagem de LP prova e não prova",
        blocks: [
          { p: "Prova uma coisa: aquela fração de liquidez não pode ser retirada por quem a queimou. Não prova que o preço se sustenta, que existe demanda nem que os grandes holders vão ficar." },
          { p: "E o estado muda. Um lock vence, um pool novo é criado, uma autoridade é usada. A foto de hoje não descreve o mês que vem." },
          { fine: "Se quiser fechar o ciclo, siga para o <a href=\"/pt/guides/solana-token-check-before-buying.html\">roteiro de oito passos antes da compra</a> e para a <a href=\"/pt/guides/what-is-mint-authority.html\">leitura da mint authority do token</a>." }
        ]
      }
    ],
    howto: {
      name: "Verificar o LP de um pool em cinco minutos",
      description: "Achar o pool que negocia, ler a oferta do LP, onde ela está e quais autoridades continuam vivas.",
      totalTime: "PT5M",
      supply: "O endereço do pool",
      steps: [
        { name: "Escolha o pool que negocia", text: "Use o pool com volume, não o primeiro da lista. Anote o endereço e a liquidez em dólares." },
        { name: "Leia a oferta do mint de LP", text: "Abra a conta do pool, ache o mint de LP e anote a oferta total em número, não em porcentagem." },
        { name: "Veja onde a oferta está", text: "Confira o saldo no endereço de queima, no cofre de lock e nas carteiras. Os três devem somar a oferta total." },
        { name: "Leia as autoridades do mint de LP", text: "Mint authority e freeze authority. Uma mint authority viva significa que dá para criar LP novo, independentemente do que foi queimado." },
        { name: "Leia os termos do lock", text: "Se estiver travado, leia a data de desbloqueio e se um administrador pode liberar antes. Uma data dentro do seu período de posição é risco agendado." },
        { name: "Confirme a fatia de liquidez do pool", text: "Verifique se esse pool concentra a maior parte da liquidez do token. LP queimado num pool lateral é detalhe técnico, não garantia." }
      ]
    },
    toolsHead: "Quatro telas grátis para a liquidez",
    toolsIntro: "Os mesmos números que você leria à mão, sem carteira e sem cadastro, com o endereço do pool em mãos.",
    tools: [
      ["Scanner de token", "Estado do LP, profundidade do pool e autoridades no mesmo cartão em que aparecem as do token.", "/#scanPanel"],
      ["Escada de profundidade", "Quanto a sua venda receberia em cada faixa do pool e onde o preço começa a ceder.", "/#whale-cluster"],
      ["Simulador de impacto de venda", "A média real da sua posição naquele pool, com o custo da operação.", "/#whale-cluster"],
      ["289 scans lidos", "Pools queimados, travados e parcialmente queimados já lidos, para comparar com o seu.", "/scan/"]
    ],
    faq: [
      ["Um LP travado é tão bom quanto um LP queimado?", "Normalmente não, e sempre menos certo. Queimado quer dizer que os tokens sumiram e ninguém pode retirar o pool. Travado quer dizer que outra pessoa os segura sob as regras de um programa, então a força da garantia depende do programa: quem pode liberar, se a liberação pode ser antecipada e o que acontece se o programa for atualizado. Um lock com data imutável de um programa auditado chega perto de uma queima; uma carteira com promessa pública não."],
      ["Onde encontro o mint de LP de um pool na Solana?", "Abra a conta do pool num explorer. O estado do pool de uma AMM inclui o endereço do mint de LP, e o explorer marca o token de LP na página do pool. A partir dali dá para ler a oferta total, as contas que a seguram e as autoridades do mint. Se não houver mint de LP nenhum, o pool pode ser de liquidez concentrada, com posições em NFT, que exige outra checagem."],
      ["Dá para levar um rug pull com o LP queimado?", "Sim, pelo mint em vez do pool. Se a mint authority estiver viva, dá para imprimir oferta e vender dentro do pool queimado; se a freeze authority estiver viva num token Token-2022, dá para congelar holders; se uma carteira tem um quarto da oferta, ela vende quando quiser. Queimar o LP elimina um dos vários caminhos de tomar a liquidez, e é o mais barato de conferir, não o único que importa."],
      ["Que porcentagem de LP dá para considerar travada?", "Leia o número em vez de arredondar. Se a oferta do LP está queimada e existe uma fração pequena em carteira, essa fração ainda pode retirar a liquidez correspondente. O que decide o risco é a soma da parte em carteira e da parte em lock com data próxima, comparada com a profundidade do pool — não o selo que diz 97%."]
    ]
  },

  /* ==================================================================
     PT · 8 — drenador de carteira
     ================================================================== */
  {
    lang: "pt",
    slug: "solana-wallet-drainer-signatures",
    date: "2026-12-10",
    title: "Drenador de carteira na Solana: as assinaturas que esvaziam",
    desc: "Um drenador não precisa da sua seed: uma assinatura basta. Os quatro tipos de pedido que esvaziam uma carteira Solana, como ler cada um e o que fazer nos primeiros minutos.",
    keywords: "drenador de carteira solana, wallet drainer, assinatura suspeita solana, revogar aprovação solana, carteira esvaziada, phishing cripto, set authority",
    eyebrow: "Guia 08 · Segurança da carteira",
    h1: "Drenador de carteira na Solana: as assinaturas que esvaziam",
    lede: "Um drenador não precisa da sua frase de recuperação e não precisa invadir nada. Ele precisa de uma assinatura sua, dada acreditando que era outra coisa. Este guia mostra os quatro pedidos que esvaziam uma carteira, as rotas pelas quais eles chegam e o que fazer nos primeiros dez minutos depois de um erro.",
    badges: ["4 pedidos", "176 ferramentas · grátis", "Dados públicos", "Sem carteira"],
    tldr: [
      "<b>O dreno inteiro cabe numa assinatura.</b> Ler a transação antes de aprovar é a defesa completa — não existe segunda camada depois.",
      "<b>Quatro pedidos</b> esvaziam uma carteira: aprovação, transferência, fechamento de conta e troca de autoridade. Um token Token-2022 pode juntar um quinto, o delegado permanente.",
      "<b>Se você assinou</b>: revogue aprovações, mova o que sobrou para uma carteira nova e confira se houve troca de autoridade — <a href=\"/#scanPanel\">checagem grátis sem carteira aqui</a>."
    ],
    quick: {
      head: "O que esvazia uma carteira não é um hack, é um consentimento",
      lines: [
        "<b>Aprovação (approve)</b> dá a outra chave o direito de gastar os seus tokens. É o pedido mais comum e o que mais passa despercebido.",
        "<b>Transferência</b> move o saldo na hora. Um dreno pode parecer uma operação normal quando a interface esconde o valor.",
        "<b>Fechar conta e trocar autoridade</b> são pedidos que quase nunca são legítimos para quem só quer comprar ou resgatar algo.",
        "<b>Rejeitar não custa nada</b>: sem assinatura não existe transação, e a carteira fica intacta."
      ]
    },
    sections: [
      {
        h2: "Como o dreno acontece de verdade",
        blocks: [
          { p: "A imagem do hacker invadindo um servidor não descreve o que acontece na Solana. Ali, uma transação só faz o que ela manda, e ela só existe depois que você assina. O dreno é uma transação montada para parecer outra coisa: um resgate de airdrop, uma verificação de carteira, uma reivindicação de token." },
          { p: "Por isso a defesa é sempre a mesma: ler o que a carteira mostra antes de aprovar. Quando a carteira exibe o programa, a instrução e o valor, essa leitura é suficiente para recusar. Quando a carteira mostra só um resumo genérico, o pedido já é suspeito." },
          { note: "Nenhum site honesto pede a sua frase de recuperação. Um pedido de seed não é um dreno sofisticado: é a versão mais grosseira do mesmo roubo, e deve ser fechada na hora." }
        ]
      },
      {
        h2: "Os quatro tipos de pedido",
        blocks: [
          { p: "Todo dreno que vale a pena conhecer é uma combinação de poucas instruções padrão. Elas existem para uso legítimo, e é isso que as torna eficazes." },
          { table: {
            head: ["Pedido", "O que faz", "O que ler antes de assinar"],
            rows: [
              ["Approve (delegate)", "autoriza outra chave a gastar os seus tokens", "o endereço do delegate e se o valor é ilimitado"],
              ["Transfer", "move SOL ou tokens agora", "o destino e o valor exato"],
              ["Close account", "fecha a conta e manda o saldo para outro endereço", "quem recebe o saldo de fechamento"],
              ["Set authority", "troca o dono do mint ou da conta", "se o novo dono é um endereço que você não conhece"],
              ["Permanent delegate (Token-2022)", "dá a uma chave o poder de mover o saldo para sempre", "se o mint tem essa extensão antes de você entrar"]
            ]
          } },
          { p: "Uma transação pode encadear várias dessas instruções: uma aprovação, uma transferência e um fechamento no mesmo pedido. É por isso que o hábito certo é ler a lista inteira, e não memorizar nomes perigosos." },
          { warn: "Aprovação com valor ilimitado é o vetor mais silencioso. Depois de assinada, a outra parte pode esperar semanas e gastar quando quiser, sem novo pedido e sem nova confirmação sua." }
        ]
      },
      {
        h2: "As cinco rotas pelas quais o drenador chega",
        blocks: [
          { ul: [
            "<b>Airdrop falso</b> — uma página diz que você recebeu tokens e pede uma assinatura para 'reivindicar'.",
            "<b>Link no chat</b> — Discord, Telegram e X com link encurtado que abre uma página clonada de um projeto real.",
            "<b>Mint falso</b> — um site de lançamento que imita o original e cobra uma aprovação antes de 'liberar' a compra.",
            "<b>Ferramenta de 'verificação' de carteira</b> — o pedido de conexão vem acompanhado de uma assinatura que não é só leitura.",
            "<b>Anúncio pago</b> — o primeiro resultado de uma busca por nome de projeto costuma ser uma cópia paga."
          ] },
          { p: "Nenhuma dessas rotas precisa de um erro técnico. Todas dependem de pressa: quanto mais o site parece urgente, mais devagar vale ler." }
        ]
      },
      {
        h2: "Como ler o pedido na carteira",
        blocks: [
          { ol: [
            "Abra os detalhes da transação, não o resumo. O resumo é texto do site; os detalhes vêm da carteira.",
            "Veja o programa chamado: se for o programa de token, leia a instrução exata; se for um programa desconhecido, pare.",
            "Procure o endereço do delegate, do destino e do novo dono. Se algum for desconhecido, não assine para 'testar'.",
            "Confira se existe mais de uma instrução na mesma transação. Um pedido simples que virou três pedidos não é simples.",
            "Se não conseguir ler, recuse. Recusar não perde nada: a transação não existe até a assinatura."
          ] },
          { fine: "Vale ter uma carteira separada para testar sites novos. A que guarda valor não precisa conhecer o site da moda — a separação custa uma taxa e resolve a maior parte do problema." }
        ]
      },
      {
        h2: "Se você assinou: os primeiros dez minutos",
        blocks: [
          { ol: [
            "Revogue todas as aprovações, começando pelos tokens que ainda têm valor. Dá para fazer isso na própria carteira ou lendo as contas de token direto.",
            "Mova o SOL e os tokens que sobraram para uma carteira cuja chave nunca foi exposta. Faça isso antes de investigar: o atacante pode estar esperando o próximo depósito.",
            "Procure uma instrução SetAuthority em qualquer mint que seja seu. Se houve, o mint não é mais seu e revogar não desfaz.",
            "Pare de usar o endereço para aprovar e conectar coisas. Trate-o como comprometido mesmo depois de limpar as aprovações.",
            "Não pague por 'recuperação'. Não existe estorno na Solana, e quem oferece recuperação está mirando o que sobrou."
          ] },
          { warn: "A velocidade vale mais que a investigação. Cada minuto gasto tentando entender o que aconteceu é um minuto em que a aprovação continua viva." }
        ]
      },
      {
        h2: "O que essa checagem não salva",
        blocks: [
          { p: "Uma assinatura dada não pode ser desfeita. Se a transação já foi confirmada, o saldo foi e não volta: transações na Solana são finais, sem estorno e sem processo de recuperação." },
          { p: "E ler a transação não protege contra um mint ruim. Um token com transfer hook, com taxa alta ou com freeze authority continua existindo depois de você passar pela carteira; para isso, o caminho é a <a href=\"/pt/guides/solana-token-check-before-buying.html\">checagem antes da compra</a>." },
          { fine: "Duas rotinas resolvem quase todo o risco: ler cada pedido antes de assinar, e manter uma carteira só para valor e outra só para experimentar. Nenhuma das duas pede ferramenta paga." }
        ]
      }
    ],
    howto: {
      name: "Auditar a carteira depois de uma assinatura suspeita",
      description: "Quatro passos nos primeiros minutos, na ordem do que ainda pode ser salvo.",
      totalTime: "PT6M",
      supply: "O endereço da carteira",
      steps: [
        { name: "Revogue as aprovações abertas", text: "Abra a tela de aprovações da carteira ou leia as contas de token direto. Revogue cada delegate, começando pelos tokens que ainda têm valor." },
        { name: "Mova o que sobrou", text: "Envie SOL e os tokens restantes para uma carteira cuja chave nunca foi exposta. Faça isso antes de investigar; o atacante pode estar esperando o próximo depósito." },
        { name: "Procure troca de autoridade", text: "Procure uma instrução SetAuthority em qualquer mint que seja seu. Se aconteceu, o mint já não é seu e uma revogação não reverte." },
        { name: "Pare de reutilizar o endereço", text: "Trate o endereço como comprometido para aprovações e conexões futuras, mesmo depois de limpar tudo o que aparecia aberto." },
        { name: "Registre o que aconteceu", text: "Anote o programa chamado, a instrução e o endereço de destino. Isso serve para reconhecer a mesma armadilha no próximo link que chegar." }
      ]
    },
    toolsHead: "Quatro telas grátis para conferir antes de assinar",
    toolsIntro: "Leitura de dados públicos, sem carteira conectada e sem cadastro — o que a transação faz fica visível antes do clique.",
    tools: [
      ["Scanner de token", "Extensões do Token-2022, inclusive permanent delegate e transfer hook, que sobrevivem a qualquer aprovação revogada.", "/#scanPanel"],
      ["Checagem antes da compra", "A ordem de oito passos para não entrar num mint que já nasceu travado.", "/#scanPanel"],
      ["289 scans lidos", "Casos reais de tokens com hook, taxa e congelamento, para reconhecer o padrão.", "/scan/"],
      ["Guia de rug pull", "Os cinco caminhos do rug pull e o que cada um deixa de rastro on-chain.", "/pt/guides/solana-rugpull-check.html"]
    ],
    faq: [
      ["Um drenador consegue pegar a minha frase de recuperação?", "Não precisa. Uma aprovação ou uma transferência já esvazia a carteira, e nenhuma das duas pede a chave. Sites que pedem a frase de recuperação praticam uma versão mais grosseira do mesmo roubo e devem ser fechados imediatamente, sem digitar nada."],
      ["O que acontece se eu recusar a assinatura?", "Nada. Nenhuma transação existe antes da sua assinatura, e um pedido recusado deixa a carteira intacta. Todo o risco está na assinatura que você envia, e é por isso que ler o pedido antes de aprovar é a defesa inteira."],
      ["Consigo recuperar o dinheiro depois de um dreno?", "Não. As transações na Solana são finais e não existe estorno nem processo de recuperação. Quem entrar em contato depois oferecendo recuperar os fundos está aplicando um segundo golpe, mirando a mesma carteira ou uma taxa adiantada."],
      ["Aprovações são o único caminho do dreno?", "Não. Transferência, fechamento de conta, troca de autoridade e uma conta de token maliciosa também existem, e uma única transação pode encadear várias. Por isso o hábito é ler as instruções, em vez de decorar o nome de uma instrução perigosa."],
      ["Como revogar uma aprovação na Solana?", "Na maioria das carteiras existe uma tela de aprovações ou de conexões com a lista de delegates por token, e cada linha tem a opção de revogar. Se a carteira não mostrar, dá para ler as contas de token e revogar pelo programa de token. O custo é uma taxa pequena por revogação, e vale começar pelos tokens que ainda têm valor."]
    ]
  }

];

module.exports = { GUIDES_INTL_PT };
