/* =====================================================================
   Spanish and French batch — the four pages each that take /es/ and /fr/
   from four guides to eight.

   Both clusters opened with the four questions a reader in Madrid, Mexico
   City, Paris or Dakar searches first: rug pull, bundle wallets, honeypot
   and one local deep dive (slippage and MEV in Spanish, sniper bots in
   French). The four pages this file writes are the second search:

     1. solana-token-check-before-buying — the eight-step order before a buy
     2. what-is-mint-authority         — the field, its three states, and
                                          what a revocation does not fix
     3. solana-lp-burn-vs-lock-check   — burned versus locked, in five minutes
     4. solana-wallet-drainer-signatures — the four requests that empty a
                                          wallet and the first ten minutes

   Every topic already lives in another market, so each page here is the
   Spanish or French half of an hreflang pair rather than an invention of
   this batch.

   Same shape as the German and Japanese batches: six or seven sections, a
   three-line TL;DR, a four-line quick card, a HowTo of six steps, four
   free-tool cards and five FAQ entries. The copy is written in each
   language rather than machine-translated — the informal "tú" the Spanish
   cluster already uses, the "vous" of the French pages — with on-chain
   terms kept where a trader reads them that way (mint authority, LP,
   slippage, approve, setAuthority). Free public data only, no wallet, no
   profit promise, no holder count, and a closing section on what each check
   cannot prove. Every article links /dev/ and /scan/ in its own body.
   ===================================================================== */
"use strict";

const GUIDES_INTL_ESFR = [

  /* ==================================================================
     ES · 5 — La comprobación antes de comprar
     ================================================================== */
  {
    lang: "es",
    slug: "solana-token-check-before-buying",
    date: "2026-12-10",
    title: "Comprobar un token de Solana antes de comprar: 8 pasos",
    desc: "El orden antes de comprar: la dirección del mint desde el pool, las dos autoridades, las extensiones de Token-2022, el pool más profundo, el reparto y la simulación de venta.",
    keywords: "comprobar token solana, revisar token antes de comprar, autoridad de mint, autoridad de freeze, lp quemada, profundidad del pool, simular venta, datos públicos, sin cartera",
    eyebrow: "Guía 05 · El orden antes de comprar",
    h1: "Comprobar un token de Solana antes de comprar: los ocho pasos",
    lede: "Entre el ticker y el botón de compra hay un minuto, y ese minuto decide. Las ocho comprobaciones de abajo van del paso más barato al más caro y cada una responde a una sola pregunta, para que pares en el sitio correcto y no en el que grita más.",
    badges: ["8 pasos", "176 herramientas · gratis", "Datos públicos", "Sin cartera"],
    tldr: [
      "<b>Revisar un token no es un certificado.</b> Son ocho lecturas distintas —dirección del mint, las dos autoridades, liquidez, reparto y salida— y ninguna sustituye a otra.",
      "<b>El orden importa.</b> Lee primero el mint y las autoridades: si una sigue viva, todo lo que venga después pesa menos.",
      "<b>La última prueba es pequeña:</b> compra poco y vende enseguida. Si la venta falla, esa es la respuesta — <a href=\"/#scanPanel\">comprobación gratuita sin cartera aquí</a>."
    ],
    quick: {
      head: "Empieza por la autoridad de mint y termina con la simulación de venta",
      lines: [
        "<b>La dirección del mint</b> se copia del pool donde el token se negocia de verdad, nunca de un comentario o de un grupo: el mismo ticker existe en varios tokens.",
        "<b>La autoridad de mint y la de freeze</b> son dos firmas que pueden crear suministro nuevo o congelar tu cuenta; las dos están escritas en la cuenta del mint.",
        "<b>La liquidez</b> se lee en el pool más profundo: si la LP está quemada o bloqueada y si la profundidad alcanza para tu tamaño.",
        "<b>La salida</b> va al final: simula tu tamaño y, si entras, haz un ida y vuelta diminuto. El gráfico no demuestra que puedas salir."
      ]
    },
    sections: [
      {
        h2: "Por qué revisar un token no es mirar una nota",
        blocks: [
          { p: "Todos los escáneres devuelven una nota de riesgo, y esa nota responde a una sola pregunta: si el contrato tiene una puerta abierta para crear suministro o para congelar tu cuenta. Es una comprobación necesaria y la más compartida de todas. El problema es que mucha gente se detiene ahí y trata la nota como un certificado." },
          { ul: [
            "<b>Sobre el contrato</b> — si el equipo puede imprimir suministro, congelar cuentas o cobrar una comisión al vender. Eso es lo que lee la nota.",
            "<b>Sobre el mercado</b> — qué profundo es el pool, cuánto cuesta entrar y qué queda al salir. Eso no lo lee.",
            "<b>Sobre la propiedad</b> — quién conservó el suministro que sobró después del pool y cuándo compró esa dirección. Tampoco lo lee."
          ] },
          { note: "Una nota alta no es un error. Responde a un tercio de la pregunta, y los otros dos tercios están exactamente donde suele ocurrir la pérdida: un pool fino y suministro en pocas manos." }
        ]
      },
      {
        h2: "Pasos 1 a 3: la dirección y las dos autoridades",
        blocks: [
          { p: "Empieza por la dirección, no por el nombre. Abre en DexScreener o GeckoTerminal el pool donde el token se negocia de verdad y copia el mint desde ahí. Una dirección que llega por un comentario, por un grupo de Telegram o por una búsqueda de nombre puede pertenecer a otro token con el mismo ticker." },
          { table: {
            head: ["Lo que lees", "Dónde", "Qué miras"],
            rows: [
              ["Dirección del mint", "La página del pool en DexScreener o GeckoTerminal", "que sea la misma dirección en todas partes"],
              ["Autoridad de mint", "La cuenta del mint en el explorador o el panel RugCheck", "vacía (revocada) o con una dirección"],
              ["Autoridad de freeze", "La misma cuenta del mint", "vacía — si no, cuenta con una cuenta congelada"],
              ["Extensiones de Token-2022", "La lista de extensiones del mint", "transfer hook, comisión de transferencia, delegado permanente"]
            ]
          } },
          { p: "Si alguna de las dos autoridades sigue viva, el riesgo que queda es grande y los pasos siguientes pesan menos: el equipo puede imprimir suministro antes de que vendas o congelar tu cuenta en mitad de la caída. En un mint de Token-2022 la lista de extensiones añade tres caminos más que bloquean la venta incluso sin autoridad de freeze." },
          { p: "Lo que hace la autoridad de mint por sí sola y lo que no arregla revocarla está en la <a href=\"/es/guides/what-is-mint-authority.html\">guía de la autoridad de mint</a>." }
        ]
      },
      {
        h2: "Pasos 4 y 5: liquidez y profundidad del pool",
        blocks: [
          { p: "Si hay varios pools, cuenta el más profundo. Es habitual que la LP esté quemada solo en el pool pequeño mientras el volumen real corre en el pool cuya liquidez está en una cartera privada." },
          { ul: [
            "<b>Quemada (burn)</b> — los tokens LP se enviaron a una dirección cuyas claves no tiene nadie, así que el pool ya no se puede retirar. Es la promesa más fuerte que existe.",
            "<b>Bloqueada (lock)</b> — un programa guarda la LP y la devuelve en una fecha. Esa fecha y la posibilidad de abrirla antes son toda la historia.",
            "<b>Cartera privada</b> — ninguna garantía: el pool puede desaparecer en una sola transacción."
          ] },
          { p: "Lee también la autoridad de mint del propio token LP. Si el suministro de LP se quemó hasta cero pero la autoridad sigue abierta, se puede imprimir LP nuevo y recomponer el pool. Una quema que se puede volver a imprimir no es una quema. El procedimiento está en <a href=\"/es/guides/solana-lp-burn-vs-lock-check.html\">LP quemada o bloqueada</a>." },
          { fine: "Compara la profundidad del pool con tu posición, no con el precio. Una cartera con el cinco por ciento del suministro y un pool de treinta mil dólares son una venta enorme; la misma cantidad en un pool de quinientos mil se absorbe sin susto." }
        ]
      },
      {
        h2: "Pasos 6 y 7: reparto del suministro y origen de los fondos",
        blocks: [
          { p: "Contar carteras no mide seguridad. La misma posición puede estar repartida en docenas de direcciones, con lo que la lista parece ancha mientras el suministro sigue en una mano. Resta las direcciones del pool, mira la cuota de las carteras mayores y después lo que queda en las que compraron en el primer slot." },
          { p: "Las carteras financiadas desde la misma fuente, que compraron importes parecidos y entraron en el mismo slot, son una sola mano. El mapa de clústeres lo enseña más rápido que la tabla, y la suma suele ser bastante mayor que el mayor tenedor visible." },
          { ul: [
            "<b>La suma de las carteras mayores</b> por encima de un cuarto del suministro significa que quien pulse vender fija el precio.",
            "<b>El mismo origen de fondos</b> agrupa carteras en una mano; el método está en la <a href=\"/es/guides/solana-bundle-wallet-check.html\">guía de carteras bundle</a>.",
            "<b>El saldo del creador</b> es la señal más honesta: si aún tiene los tokens, aún no ha vendido."
          ] },
          { note: "Si dos direcciones tienen una cuota grande y las dos se financiaron desde la misma fuente, no preguntes cuántas carteras hay en la lista: pregunta cuánto van a vender esas dos." }
        ]
      },
      {
        h2: "Paso 8: simulación de venta y un ida y vuelta pequeño",
        blocks: [
          { p: "El golpe más duro de un token problemático no es el precio, es la salida. Hay tokens que se compran sin esfuerzo y no se venden. Ahí el precio del gráfico no significa nada." },
          { ol: [
            "Lanza la simulación de venta con el tamaño de tu posición en el pool más profundo.",
            "Compara el resultado con el precio. Si la diferencia es enorme, la salida ya no existe.",
            "Si aun así quieres entrar, compra un importe pequeño y véndelo en el acto; si la venta falla, lee el error antes de aumentar nada.",
            "Apunta el resultado: coste de entrar, coste de salir y la diferencia. Ese es el precio de tu entrada, no la pérdida."
          ] },
          { warn: "Un token cuya simulación de venta falla antes de comprar no se compra, por bueno que parezca el gráfico. El fallo es la respuesta." }
        ]
      },
      {
        h2: "Cinco señales fuera de los ocho pasos",
        blocks: [
          { p: "Los ocho pasos leen la cadena. Fuera de ella hay señales que hacen que la revisión parezca mejor de lo que es." },
          { ul: [
            "<b>El sello «renounced» y una auditoría</b> — un informe cuyo enlace no abre no existe; trátalo como marketing.",
            "<b>El empujón pagado en una web de precios</b> — eso es publicidad, no una valoración.",
            "<b>El relato del «traspaso a la comunidad»</b> en el chat, mientras la misma mano antigua conserva el suministro grande.",
            "<b>Una subida limpia sin volumen en un pool fino</b> — esa se dibuja fácil y se borra fácil.",
            "<b>El mismo ticker en enlaces distintos</b> — comprueba la dirección del mint antes de pegar nada."
          ] },
          { fine: "Una costumbre que ahorra más dinero que cualquier herramienta: pegar la dirección del mint y no buscar nunca el token por su nombre." }
        ]
      },
      {
        h2: "Lo que esta revisión no demuestra",
        blocks: [
          { p: "Incluso con las autoridades revocadas y la LP quemada no hay ninguna promesa de que el precio suba. La revisión solo estrecha los caminos por los que el equipo puede quitarte dinero directamente; la demanda es otra cosa." },
          { p: "Las promesas fuera de la cadena tampoco aparecen: un plan de cotización, un acuerdo con un creador de mercado, la intención de una cartera grande. Nada de eso está on-chain y ninguna herramienta lee intenciones." },
          { warn: "La revisión es una foto de un minuto. La autoridad puede abandonarse esta noche y el suministro grande venderse mañana por la mañana. Vuelve a leer antes de aumentar la posición, no solo antes de la primera compra." }
        ]
      }
    ],
    howto: {
      name: "La comprobación de cinco minutos antes de comprar",
      description: "De la dirección del mint a la simulación de venta, todo con datos públicos gratuitos y sin conectar cartera.",
      totalTime: "PT5M",
      supply: "La dirección del mint",
      steps: [
        { name: "Copia el mint desde el pool", text: "Abre el pool en DexScreener o GeckoTerminal y copia el mint desde ahí. No uses una dirección de un comentario, de un grupo o de una búsqueda por nombre." },
        { name: "Lee las dos autoridades del mint", text: "Comprueba si la autoridad de mint y la de freeze están vacías. Si una sigue viva, el riesgo que queda es grande y el resto de la revisión pesa menos." },
        { name: "Enumera las extensiones de Token-2022", text: "Si el mint es Token-2022, abre la lista de extensiones: transfer hook, comisión de transferencia, delegado permanente y el estado por defecto de las cuentas pueden bloquear la venta." },
        { name: "Encuentra el pool más profundo y el estado de la LP", text: "Toma el pool con más liquidez. Compara el suministro de LP con el saldo de la dirección de quema o, si está bloqueada, lee la fecha del bloqueo." },
        { name: "Lee el reparto y el origen de los fondos", text: "Resta el pool al suministro, mira la cuota de las carteras mayores y después lo que se compró en el primer slot. Agrupa las carteras por la dirección que pagó la primera comisión." },
        { name: "Simula tu venta", text: "Lanza la venta de tu tamaño en el pool más profundo y lee la media y los costes. Si la cifra está muy por debajo del precio, la salida ya no existe." }
      ]
    },
    toolsHead: "Cuatro pantallas gratuitas para este orden",
    toolsIntro: "Sin cartera y sin registro, AutoCat pone en una pantalla los mismos datos públicos que lees a mano en el explorador.",
    tools: [
      ["Escáner de tokens", "Pega el mint: autoridad de mint y de freeze, estado de la LP, concentración de tenedores y nota del contrato en una pantalla.", "/#scanPanel"],
      ["Radiografía de bundle", "Agrupa a los compradores del primer slot por origen de fondos y suma lo que aún conservan.", "/#bubblePanel"],
      ["Calculadora de slippage", "Antes de firmar, mira qué parte de tu orden se irá en impacto de precio y comisiones.", "/dev/slippage-calculator.html"],
      ["289 escaneos leídos", "Ejemplos reales de informes buenos y malos, para que reconozcas cómo es una cifra normal.", "/scan/"]
    ],
    faq: [
      ["¿Hace falta conectar una cartera para revisar un token?", "No. Todas las comprobaciones de arriba leen datos públicos y no piden cartera, firma ni registro. Pegas la dirección del mint y en tu cuenta no se puede mover nada, porque no se crea ninguna conexión con ella."],
      ["¿Cuánto tarda la revisión completa?", "Con un pool sencillo y un mint normal, los ocho pasos suelen caber en cinco minutos. El tiempo se va en la simulación de venta y en el ida y vuelta pequeño, porque esas dos necesitan transacciones reales."],
      ["¿Una nota de riesgo alta significa que el token es seguro?", "No. La nota lee el contrato —autoridades y algunas señales de riesgo— y no la profundidad del pool, la concentración del suministro ni la intención de la posición grande. Un token con nota alta en un pool fino puede perder mucho valor con una sola venta."],
      ["¿Por qué tomar la dirección del pool y no la del nombre?", "Porque el nombre y el ticker se pueden reutilizar sin límite. Dos tokens distintos pueden llevar el mismo ticker, y lo que circula en comentarios suele ser el más nuevo y el más fino. La dirección de la página del pool garantiza que estás viendo el token que se negocia de verdad."],
      ["¿Qué hago si la simulación de venta falla?", "Lee primero el error. Si viene de un transfer hook o de una comisión de transferencia de Token-2022, la salida está cerrada por diseño; si es slippage, el precio se movió y no es un honeypot. En los dos casos: no compres para averiguarlo."]
    ]
  },

  /* ==================================================================
     ES · 6 — Qué es la autoridad de mint
     ================================================================== */
  {
    lang: "es",
    slug: "what-is-mint-authority",
    date: "2026-12-10",
    title: "Qué es la autoridad de mint y por qué se lee primero",
    desc: "La autoridad de mint es la dirección que puede crear suministro nuevo de un token de Solana. Dónde está el campo, tres estados que se confunden en pantalla y qué no arregla revocarla.",
    keywords: "autoridad de mint, mint authority que es, comprobar mint authority, revocar autoridad, autoridad de freeze, suministro token solana, revisar token solana",
    eyebrow: "Guía 06 · El primer campo",
    h1: "Qué es la autoridad de mint y por qué se lee antes que nada",
    lede: "La autoridad de mint es una única dirección con el derecho de crear suministro nuevo de un token. Mientras exista, lo que tienes hoy puede cambiar mañana sin que haya habido una sola venta en el mercado. Por eso este campo se lee antes del gráfico, antes de la liquidez y antes del número de tenedores.",
    badges: ["1 campo", "176 herramientas · gratis", "Datos públicos", "Sin cartera"],
    tldr: [
      "<b>La autoridad de mint</b> es la dirección que firma la instrucción de acuñar (mintTo). Si está vacía, el suministro es fijo; si tiene una dirección, puede crecer en cualquier momento.",
      "<b>El estado está en la cuenta del mint</b>, no en el sello de un launchpad ni en la web del proyecto.",
      "<b>Revocar cierra un camino</b>: la cartera grande, la LP sin bloqueo, la autoridad de freeze y las extensiones de Token-2022 siguen como estaban — <a href=\"/#scanPanel\">comprobación gratuita sin cartera aquí</a>."
    ],
    quick: {
      head: "Un campo de la cuenta del mint que responde a varias preguntas",
      lines: [
        "<b>Vacío</b> significa que nadie puede acuñar más; el suministro que existe hoy es el suministro para siempre.",
        "<b>Con una dirección</b> significa que quien tenga esa clave puede aumentar el suministro cuando quiera, incluso con la LP quemada.",
        "<b>No es una promesa de precio</b>: el suministro se puede vender, el pool sigue fino y la demanda no cambia sola.",
        "<b>Lee también el mint de la LP</b>, porque la misma autoridad sobre un token LP cambia la composición y la liquidez del pool."
      ]
    },
    sections: [
      {
        h2: "Definición: una dirección, un permiso",
        blocks: [
          { p: "Todo token SPL tiene una cuenta de mint. En ella están tres cosas importantes: el suministro en circulación, los decimales y dos direcciones opcionales —la autoridad de mint y la autoridad de freeze—. La autoridad de mint es la única dirección que puede firmar la instrucción mintTo, es decir, crear suministro nuevo." },
          { p: "Si ese campo está vacío, ninguna clave puede aumentar el suministro. El suministro está cerrado: lo que circula hoy es el total para siempre, salvo que alguien queme tokens por voluntad propia." },
          { note: "No lo confundas con el propietario de la cuenta del mint. El owner del mint es el programa de tokens SPL, no el equipo. Quien decide si el suministro crece es la autoridad de mint, no el owner de la cuenta." }
        ]
      },
      {
        h2: "Por qué es el primer número que lees",
        blocks: [
          { p: "Crear suministro nuevo es diluir tu parte. En un token de mil millones de unidades, acuñar otros cien millones baja el valor de cada punto porcentual que tienes alrededor de un nueve por ciento, sin que el precio se mueva. Eso es aritmética, no una opinión." },
          { p: "El camino es directo: acuñar, vender en el pool, hundir el precio. Para eso nadie necesita un permiso, el contrato no hay que modificarlo y quien compró no puede impedirlo. Mientras esta autoridad viva, por eso, las demás comprobaciones pesan menos." },
          { warn: "«La LP está quemada» no es una respuesta a la pregunta de la autoridad de mint. La LP cierra la liquidez; la autoridad de mint cambia el suministro. Dos caminos distintos que terminan en la misma pérdida." }
        ]
      },
      {
        h2: "Cómo leer el campo en el explorador",
        blocks: [
          { p: "Pega la dirección del mint en Solscan o en el explorador de Solana y abre la sección del mint. Hay dos líneas que buscar: Mint Authority y Freeze Authority. Muchos exploradores muestran el valor vacío como un guion, «null» o «disabled»." },
          { table: {
            head: ["Qué pone ahí", "Qué significa", "Qué haces ahora"],
            rows: [
              ["Autoridad vacía o null", "nadie puede acuñar", "sigue con liquidez y reparto"],
              ["Una dirección de cartera", "una clave puede aumentar el suministro en cualquier momento", "no trates el suministro como fijo; reduce o sal"],
              ["Un programa o una PDA", "acuñar sí, pero según las reglas del programa", "lee el programa, no solo el nombre"],
              ["La autoridad de freeze sigue viva", "tu cuenta se puede congelar al vender", "riesgo propio, a menudo el peor"]
            ]
          } },
          { p: "Un segundo lugar para contrastar es el historial del mint. Si el suministro subió después del lanzamiento y antes de la revocación, alguien acuñó — y lo interesante es a dónde fueron esos tokens." }
        ]
      },
      {
        h2: "Tres estados que se confunden en pantalla",
        blocks: [
          { p: "En la práctica casi todos los errores de lectura vienen de uno de estos tres casos, y los tres aparecen en webs de proyectos y en vídeos de lanzamiento como si fueran lo mismo." },
          { ul: [
            "<b>El sello «renounced» del launchpad</b> — habla de la autoridad del launchpad sobre el token que creó, no necesariamente de tu mint. El documento es la cuenta del mint.",
            "<b>La autoridad es un programa</b> — una dirección de programa o una PDA también puede acuñar. Puede ser un contrato de emisión honesto, pero el poder existe y depende del código.",
            "<b>Mint revocado junto a una autoridad de freeze viva</b> — el suministro es fijo y tu cuenta se puede congelar igual. Una lectura correcta no cubre la otra."
          ] },
          { note: "Cuando dos fuentes se contradicen, gana la cuenta del mint. Un sello, una web y un post son afirmaciones; el campo del mint es el estado." }
        ]
      },
      {
        h2: "Lo que revocar no resuelve",
        blocks: [
          { p: "Revocar la autoridad de mint es una mejora real y aun así es solo un campo. El token puede seguir yendo contra ti por otros cinco caminos, y esos se leen aparte." },
          { ul: [
            "<b>Autoridad de freeze</b> — congela tu cuenta y no puedes vender. Se olvida a menudo junto al mint revocado.",
            "<b>Delegado permanente (Token-2022)</b> — un apoderado puede transferir o quemar los tokens de cualquier tenedor. Nunca necesita tu firma.",
            "<b>Transfer hook y comisión de transferencia</b> — un programa puede rechazar transferencias salientes o quedarse con parte de la venta como comisión.",
            "<b>Suministro en una mano</b> — un mint revocado con el ochenta por ciento en una dirección sigue siendo un token cuyo precio lo hace esa dirección.",
            "<b>LP sin bloqueo</b> — un pool que su dueño puede retirar es una salida que se cierra en cualquier momento."
          ] },
          { p: "La revocación responde entonces a una sola pregunta: si todavía puede aparecer suministro nuevo. Todo lo demás sigue abierto y se lee en orden en la <a href=\"/es/guides/solana-token-check-before-buying.html\">guía de comprobación antes de comprar</a>." }
        ]
      },
      {
        h2: "Lo que esta lectura no demuestra",
        blocks: [
          { p: "Un mint revocado no dice que el token valga algo. Solo dice que el suministro ya no puede crecer. La demanda, el equipo, el producto y el mercado son otras preguntas, y ninguna está en ese campo." },
          { p: "Tampoco dice nada sobre la intención. Un equipo puede renunciar a la autoridad voluntariamente y seguir después con un token nuevo del mismo nombre. La dirección sigue siendo la única identidad." },
          { warn: "Vuelve a leer el campo antes de aumentar la posición. Un estado de esta mañana es una foto; el mint puede verse distinto entre dos bloques si una autoridad se transfiere." }
        ]
      }
    ],
    howto: {
      name: "Leer la autoridad de mint en tres minutos",
      description: "Abrir la dirección del mint en el explorador, comprobar los dos campos de autoridad y situar bien el estado — gratis, sin cartera.",
      totalTime: "PT3M",
      supply: "La dirección del mint",
      steps: [
        { name: "Copia el mint desde el pool", text: "Toma la dirección de la página del pool en DexScreener o GeckoTerminal, para leer de verdad el token que se negocia y no un homónimo." },
        { name: "Abre la cuenta del mint en el explorador", text: "Solscan o el explorador de Solana, pega la dirección y abre la sección del mint. Ahí están el suministro, los decimales y los dos campos de autoridad." },
        { name: "Lee la autoridad de mint", text: "Vacío, null o un guion significa que nadie puede acuñar. Si pone una dirección de cartera, quien tenga esa clave puede aumentar el suministro en cualquier momento." },
        { name: "Comprueba la autoridad de freeze aparte", text: "Un campo vacío significa que nadie puede congelar tu cuenta. Si está ocupado, la venta se puede bloquear en cualquier momento, con independencia de la autoridad de mint." },
        { name: "Mira el historial del suministro", text: "Si el suministro subió tras el lanzamiento, alguien acuñó. Sigue a dónde fueron esos tokens antes de leer la revocación como tranquilidad." },
        { name: "Con Token-2022, revisa las extensiones", text: "El delegado permanente, el transfer hook y la comisión de transferencia pueden cerrar o gravar la venta aunque las dos autoridades estén vacías." }
      ]
    },
    toolsHead: "Cuatro pantallas gratuitas para este campo",
    toolsIntro: "AutoCat lee la misma cuenta del mint y muestra las dos autoridades, las extensiones y el estado de la LP en una pantalla.",
    tools: [
      ["Ficha de autoridades", "Autoridad de mint y de freeze del mint que pegues, con las extensiones de Token-2022 en el mismo panel.", "/#scanPanel"],
      ["Nota de riesgo", "Un valor de 0 a 100 con una frase de motivo que nombra primero las autoridades.", "/#scanPanel"],
      ["Estado de la LP", "Si la LP está quemada o bloqueada y quién tiene la autoridad de mint del token LP.", "/#whale-cluster"],
      ["Dev: convertidor de lamports", "Para leer el suministro y el alquiler de la cuenta sin equivocarte de unidad.", "/dev/lamports-rent.html"]
    ],
    faq: [
      ["¿Qué significa que la autoridad de mint esté vacía?", "Que ninguna dirección puede crear suministro nuevo: el suministro en circulación hoy es el total para siempre, salvo los tokens que alguien queme por su cuenta. Es una buena noticia para la dilución y todavía no dice nada sobre el valor del token."],
      ["¿Puede volver la autoridad de mint después de revocarla?", "No. Un campo revocado queda vacío y no se puede volver a llenar; ese es el sentido de la revocación. Lo que sí puede volver es un token nuevo con el mismo nombre y ticker en otra dirección de mint, y por eso la dirección es la única identidad."],
      ["¿Por qué no basta un mint revocado como señal de seguridad?", "Porque quedan cuatro caminos: una autoridad de freeze viva, un delegado permanente de Token-2022, un transfer hook o una comisión de transferencia, y el suministro en una mano. Cualquiera de ellos puede dañarte al salir o en el precio sin que aparezca suministro nuevo."],
      ["¿Dónde leo la autoridad si el explorador dice algo distinto que la web del proyecto?", "La cuenta del mint en el explorador es el documento. Una web, un sello o un post son afirmaciones sobre el estado de ayer. Si no coinciden, vale el campo del mint, y conviene volver a leerlo justo antes de decidir."],
      ["¿Cuál es la diferencia entre autoridad de mint y autoridad de freeze?", "La autoridad de mint crea suministro nuevo y diluye tu parte. La autoridad de freeze congela tu cuenta de tokens e impide vender. La primera pregunta afecta al valor, la segunda a la salida, y los dos campos están en la misma cuenta del mint."]
    ]
  },

  /* ==================================================================
     ES · 7 — LP quemada o bloqueada
     ================================================================== */
  {
    lang: "es",
    slug: "solana-lp-burn-vs-lock-check",
    date: "2026-12-10",
    title: "LP quemada o bloqueada: cómo comprobar la liquidez",
    desc: "Quemada es suministro enviado a una dirección sin claves; bloqueada es una promesa con fecha. Cómo leer el suministro de LP, la dirección de quema, la autoridad del LP y el plazo en cinco minutos.",
    keywords: "lp quemada, lp bloqueada, comprobar lp lock, liquidez solana, profundidad del pool, lp mint authority, rug pull, comprobar token solana",
    eyebrow: "Guía 07 · Liquidez",
    h1: "LP quemada o bloqueada: cómo comprobar la liquidez de un pool",
    lede: "La LP es la llave del pool. Quien la tiene puede retirar la liquidez y terminar con el mercado en una sola transacción. Que esté quemada o solo bloqueada es la diferencia entre una promesa sin vuelta atrás y una promesa con fecha de caducidad, y esa diferencia se confunde mucho en pantalla.",
    badges: ["1 pool", "176 herramientas · gratis", "Datos públicos", "Sin cartera"],
    tldr: [
      "<b>Quemada</b> significa que los tokens LP están en una dirección cuyas claves no tiene nadie: el pool ya no se puede retirar, y es la promesa más fuerte del mercado.",
      "<b>Bloqueada</b> significa que un programa guarda la LP hasta una fecha. Esa fecha, la cantidad y la posibilidad de abrirla antes son toda la historia.",
      "<b>Comprueba además la autoridad de mint del token LP</b>, porque un suministro quemado con la autoridad abierta se puede volver a imprimir — <a href=\"/#scanPanel\">comprobación gratuita sin cartera aquí</a>."
    ],
    quick: {
      head: "Primero el pool más profundo, después el estado de la LP y después la autoridad del LP",
      lines: [
        "<b>Cuenta el pool más profundo</b>, no el que tiene la LP más bonita: el volumen y la liquidez suelen estar en un pool distinto del promocionado.",
        "<b>Compara el suministro de LP con el saldo de la dirección de quema</b>, en vez de creer una insignia de la web del proyecto.",
        "<b>Si está bloqueada, lee la fecha y la cantidad</b>: un bloqueo sobre el diez por ciento de la LP no es un bloqueo del pool.",
        "<b>La autoridad de mint del token LP</b> decide si una quema de hoy se puede volver a imprimir mañana."
      ]
    },
    sections: [
      {
        h2: "Qué es la LP en realidad",
        blocks: [
          { p: "En un pool AMM alguien deposita los dos lados de un par —por ejemplo token y SOL— y a cambio recibe tokens LP. Esos tokens LP son el derecho sobre el pool. Quien los tiene puede canjearlos y retirar los dos lados otra vez; eso es exactamente un liquidity pull." },
          { p: "Por eso la pregunta no es si existe un pool, sino quién tiene el derecho sobre él y con qué condiciones. Un pool con un millón de dólares de profundidad cuya LP está en una cartera privada es un pool que puede desaparecer en cualquier momento." },
          { note: "Un rug pull por liquidez no necesita una sola venta. Basta con canjear la LP, y el gráfico cae a cero mientras el suministro del token no cambia." }
        ]
      },
      {
        h2: "Quemada, bloqueada, privada: los tres estados",
        blocks: [
          { p: "En Solana hay tres estados, y dos de ellos se venden con frecuencia como «seguro» aunque solo uno lo sea." },
          { table: {
            head: ["Estado", "Qué pasa técnicamente", "Qué promete de verdad"],
            rows: [
              ["Quemada", "tokens LP enviados a una dirección sin claves", "el pool ya no se puede retirar"],
              ["Bloqueada", "tokens LP en un programa con fecha de liberación", "sin retiradas hasta esa fecha, si la cantidad y el programa son ciertos"],
              ["Cartera privada", "tokens LP en una dirección con claves", "nada: el pool puede desaparecer en una transacción"],
              ["Parcialmente quemada", "solo una parte de la LP fue a la dirección de quema", "el resto sigue retirable; el pool está protegido a medias"]
            ]
          } },
          { p: "«Parcialmente quemada» es el caso más frecuente que se pasa por alto. La web del proyecto enseña cien por cien porque calcula el porcentaje sobre su propio saldo, mientras hay una segunda posición en una cartera. Calcula siempre contra el suministro total de la LP, no contra lo que el equipo llama «nuestra LP»." }
        ]
      },
      {
        h2: "Los cinco minutos: dónde lees cada cosa",
        blocks: [
          { p: "No necesitas cuenta ni cartera. Cuatro direcciones y una fecha bastan." },
          { ol: [
            "Abre el pool en DexScreener o GeckoTerminal y quédate con el de mayor liquidez, no con el de más volumen de hoy.",
            "Abre la dirección del mint de la LP en el explorador: ahí está el suministro total de los tokens LP.",
            "Lee la autoridad de mint del token LP. Vacía significa que la cantidad de LP no puede crecer; ocupada significa que se puede imprimir LP nuevo y recomponer el pool.",
            "Abre los mayores tenedores de LP. Una dirección sin claves (la dirección de quema del programa) es quema; un programa de bloqueo con fecha es bloqueo; una cartera es privada.",
            "Compara la parte de la dirección de quema con el suministro total de la LP. Solo esa comparación te dice cuánto del pool está protegido de verdad."
          ] },
          { warn: "Una LP bloqueada cuyo programa de bloqueo tiene una autoridad de actualización es una promesa con puerta trasera. Mira quién puede modificar el programa antes de leer el bloqueo como un estado." }
        ]
      },
      {
        h2: "La insignia que habla de otro pool",
        blocks: [
          { p: "Es habitual que la LP quemada pertenezca a un pool pequeño mientras el mercado corre en un segundo pool que el mismo equipo abrió después. La insignia entonces no es falsa: responde a otra pregunta." },
          { ul: [
            "<b>Comprueba el par</b>: el pool promocionado puede ser token/SOL y la negociación correr en token/USDC.",
            "<b>Comprueba la edad</b>: un pool de hace tres días suele ser el promocionado y el más antiguo lleva el volumen.",
            "<b>Comprueba la profundidad</b>: un pool de veinte mil dólares no puede absorber una venta de tu tamaño, mires como mires la LP.",
            "<b>Comprueba la autoridad de cada pool</b>: cada pool tiene su propio token LP con su propia autoridad de mint."
          ] },
          { fine: "Un orden que ahorra tiempo: primero el pool más profundo, después el estado de su LP y después el resto. Todo lo demás son notas al pie." }
        ]
      },
      {
        h2: "Lo que una LP quemada no demuestra",
        blocks: [
          { p: "Una LP quemada cierra un camino —la retirada de liquidez— y ningún otro. El token puede seguir con autoridad de freeze, con transfer hook o con comisión de transferencia, y el suministro puede estar en una mano." },
          { p: "Tampoco dice nada sobre el precio. Un pool que no se puede retirar puede caer un noventa por ciento igual si una cartera grande vende. La protección es de la liquidez, no del valor." },
          { warn: "Y es un estado de ahora. En un par Token-2022 un transfer hook puede encarecer la venta más tarde sin que la LP cambie. La LP es un campo dentro de una revisión, no la revisión." }
        ]
      }
    ],
    howto: {
      name: "Comprobar la liquidez en cinco minutos",
      description: "Del pool más profundo al suministro de LP, la dirección de quema y la autoridad del LP — todo con datos públicos.",
      totalTime: "PT5M",
      supply: "La dirección del mint del token",
      steps: [
        { name: "Encuentra el pool más profundo", text: "Abre el token en DexScreener o GeckoTerminal y toma el pool con más liquidez. Varios pools son normales; el más profundo es el que lleva el mercado." },
        { name: "Abre la dirección del mint de la LP", text: "Cada pool tiene su propio token LP. Ábrelo en el explorador y lee el suministro total; contra esa cifra vas a calcular después cada parte." },
        { name: "Lee la autoridad de mint de la LP", text: "Si está vacía, la cantidad de LP no puede crecer. Si está ocupada, se puede acuñar LP nuevo y recomponer el pool, aunque el antiguo esté quemado." },
        { name: "Revisa los mayores tenedores de LP", text: "Una dirección sin claves es quema, un programa de bloqueo con fecha es bloqueo, una cartera es privada. Si hay bloqueo, lee fecha y cantidad." },
        { name: "Calcula la parte contra el suministro total", text: "Compara el saldo de la dirección de quema con el suministro total de LP. Sesenta por ciento quemado significa que el cuarenta por ciento del pool sigue retirable." },
        { name: "Pon la profundidad frente a tu tamaño", text: "Mira qué parte de la profundidad mueve tu venta. Por encima del cinco por ciento, la venta misma mueve el precio, con independencia de la LP." }
      ]
    },
    toolsHead: "Cuatro pantallas gratuitas para la liquidez",
    toolsIntro: "Las mismas direcciones que buscas en el explorador están en un panel de AutoCat, sin cartera y sin cuenta.",
    tools: [
      ["Panel de LP", "Suministro de LP, dirección de quema, fecha de bloqueo y la autoridad de mint del LP en una vista.", "/#scanPanel"],
      ["Escalera de profundidad", "Cuánto mueve tu venta en este pool, en porcentaje y en dólares.", "/#whale-cluster"],
      ["Comparador de pools", "Todos los pools de un mint con profundidad y volumen, para que leas el correcto.", "/scan/"],
      ["Dev: calculadora de FDV", "Para poner la liquidez en proporción al suministro y a la valoración, no solo en dólares.", "/dev/fdv-calculator.html"]
    ],
    faq: [
      ["¿Una LP bloqueada es tan buena como una quemada?", "No. Quemada es un estado sin vuelta atrás; bloqueada es una promesa con fecha y condiciones. En un bloqueo cuentan la fecha de liberación, la cantidad bloqueada frente al suministro total de la LP y si el propio programa de bloqueo se puede modificar."],
      ["¿Cómo sé que una LP está realmente quemada?", "Por el saldo de la dirección de quema frente al suministro total del token LP. Si la mayor parte del suministro de LP está en una dirección cuyas claves no tiene nadie, el pool no se puede retirar. Una insignia en la web del proyecto es una afirmación, no un estado."],
      ["¿Por qué importa la autoridad de mint del token LP?", "Porque un suministro quemado con la autoridad abierta se puede volver a imprimir. Entonces aparece LP nuevo, el pool se recompone y la vieja dirección de quema ya no dice nada de la liquidez de hoy. Solo el suministro y la autoridad juntos dan una imagen."],
      ["¿Se puede retirar la LP después si está bloqueada?", "Hasta la fecha de liberación, solo si el programa de bloqueo lo permite o si una autoridad de actualización cambia las reglas. Por eso, con un bloqueo, no se lee solo la fecha: también quién puede cambiar el programa y cuánto de la LP está bloqueado de verdad."],
      ["¿Qué significa una liquidez muy fina con la LP quemada?", "Que la salida está abierta pero es cara. El pool no se puede retirar, pero tu venta mueve mucho el precio: en un pool de veinte mil dólares, una posición de cinco mil pierde al salir una gran parte de su valor en slippage, no en un rug pull."]
    ]
  },

  /* ==================================================================
     ES · 8 — Las firmas que vacían una cartera
     ================================================================== */
  {
    lang: "es",
    slug: "solana-wallet-drainer-signatures",
    date: "2026-12-10",
    title: "Estafas cripto: las firmas que vacían tu cartera",
    desc: "Un drainer no necesita tu frase semilla: basta una firma. Los cuatro tipos de petición que vacían una cartera de Solana, los cinco caminos por los que llegan y los primeros diez minutos.",
    keywords: "estafa cripto, wallet drainer, estafa solana, fraude criptomoneda, phishing cartera, approve token, setauthority, frase semilla, seguridad cartera",
    eyebrow: "Guía 08 · Seguridad de la cartera",
    h1: "Estafas cripto: las firmas que vacían una cartera de Solana",
    lede: "Un drainer no te pide la frase semilla. Construye una transacción que parece inofensiva y la firmas tú. En Solana la firma es toda la frontera de seguridad: lo que firmas puede pasar, y lo que no firmas no puede pasar.",
    badges: ["4 peticiones", "176 herramientas · gratis", "Datos públicos", "Sin cartera"],
    tldr: [
      "<b>Un drainer no necesita la semilla.</b> Basta una firma sobre una transacción cuyas instrucciones no has leído.",
      "<b>Cuatro tipos</b> cubren casi todo: aprobación (approve), cambio de autoridad (setAuthority), cierre de cuenta (closeAccount) y una transferencia por el total.",
      "<b>Los primeros diez minutos</b> deciden: revocar las aprobaciones, mover los tokens a una cartera nueva y regenerar la semilla en un dispositivo limpio — <a href=\"/#scanPanel\">comprobación gratuita sin cartera aquí</a>."
    ],
    quick: {
      head: "Lo que permite una firma es la única pregunta que cuenta",
      lines: [
        "<b>Lee las instrucciones, no el titular.</b> Una web puede llamarse «airdrop» y pedir una aprobación sobre todo tu saldo.",
        "<b>Una aprobación permanece</b> hasta que la revocas: un approve por el importe completo es una llave en una mano ajena.",
        "<b>Un cambio de autoridad es definitivo</b>: quien toma la propiedad de una cuenta de tokens no vuelve a necesitar tu firma.",
        "<b>Un chat de «soporte» que pide tu frase semilla es siempre un fraude</b> — sin excepción, en cualquier proveedor, en cualquier caso."
      ]
    },
    sections: [
      {
        h2: "Por qué un drainer funciona sin frase semilla",
        blocks: [
          { p: "En Solana una transacción es una lista de instrucciones, y la firma de la cartera confirma todas a la vez. La cartera te enseña un texto derivado de la transacción, pero no te enseña la intención, y ante un programa desconocido muchas veces solo dice «programa desconocido»." },
          { p: "Eso es justo lo que aprovecha un drainer: no tiene que convencerte para que escribas la frase semilla. Solo tiene que hacer que confirmes una transacción en la que una instrucción le da acceso más tarde. Después, el acceso es permanente y tú no tienes que hacer nada más; ahí está lo que mucha gente subestima." },
          { note: "Por eso «yo nunca escribí mi frase semilla» no es un certificado de inocencia. La pregunta es qué transacciones firmaste." }
        ]
      },
      {
        h2: "Los cuatro tipos de petición que vacían una cartera",
        blocks: [
          { p: "Casi todos los casos que se cuentan como «me hackearon la cartera» encajan en una de estas cuatro categorías. Los nombres son los de los programas de Solana, para que los reconozcas en la cartera." },
          { table: {
            head: ["Petición", "Qué permite", "Por qué es peligrosa"],
            rows: [
              ["approve (aprobación)", "dejar que un delegado mueva tokens hasta un importe", "permanece hasta que la revocas; a menudo sobre todo el saldo"],
              ["setAuthority", "transferir la propiedad de una cuenta de tokens o de un mint", "después, el nuevo dueño ya no necesita tu firma"],
              ["closeAccount", "cerrar una cuenta de tokens y devolver el alquiler", "el alquiler va a una dirección ajena y el saldo debe salir antes"],
              ["Transferencia por el total", "enviar todos los tokens de la cuenta a otra dirección", "parece un intercambio, pero es un pago al atacante"]
            ]
          } },
          { p: "A eso se suman dos variantes que se han hecho más frecuentes: una llamada de «compresión» que reasigna cuentas, y una firma sobre una transacción preparada con durable nonce que se envía días después. Las dos parecen más técnicas en la cartera de lo que son." },
          { warn: "Una cartera que muestra «programa desconocido» y «simulación fallida» a la vez no es un aviso que se cierre con un clic. Ese es exactamente el momento en el que el fraude funciona." }
        ]
      },
      {
        h2: "Los cinco caminos por los que llegan estas peticiones",
        blocks: [
          { p: "El ataque casi nunca empieza en la cartera. Empieza donde hay un enlace que se puede pulsar y una sensación de prisa." },
          { ul: [
            "<b>Webs de airdrop falsas</b> — «conecta para reclamar», y la transacción es una aprobación sobre tu saldo.",
            "<b>Mensajes directos y «soporte»</b> — Telegram, X o Discord, siempre con una captura y siempre con urgencia.",
            "<b>Bots de trading y de MEV falsos</b> que piden una firma para «arrancar»; el bot nunca funciona y la cartera queda vacía.",
            "<b>Cuentas y grupos secuestrados</b> — un nombre conocido publica un enlace porque la cuenta fue tomada.",
            "<b>Ofertas falsas de empleo y de tareas</b> — «prueba nuestra app», «acuña este pase», y el mint lleva la instrucción dentro."
          ] },
          { fine: "Un patrón que casi siempre acierta: cuanto más prisa y menos explicación, más probable es una firma que no entiendes." }
        ]
      },
      {
        h2: "Leer una transacción antes de firmar",
        blocks: [
          { p: "No hace falta saber leer un programa para notar si una petición encaja con lo que estás haciendo. Cuatro preguntas bastan en la práctica." },
          { ol: [
            "¿Qué debería conseguir esta firma? Un reclamo, un intercambio o un inicio de sesión; si la respuesta es «no lo sé», no firmes.",
            "¿La transacción contiene approve, setAuthority o closeAccount? Esas tres no pertenecen a ninguna acción de airdrop ni de inicio de sesión.",
            "¿Es un token que no conoces y se pide una aprobación por un importe ilimitado? Eso es siempre un no.",
            "¿La cartera enseña una simulación que falla o cuyo resultado no encaja con el texto de la página? Entonces el texto es marketing y la transacción es lo que de verdad ocurre."
          ] },
          { note: "Una buena costumbre: una cartera aparte con un importe pequeño para airdrops, pruebas y apps ajenas. Así una firma equivocada es una pérdida pequeña y no un acontecimiento." }
        ]
      },
      {
        h2: "Los primeros diez minutos después de una firma equivocada",
        blocks: [
          { p: "Si has confirmado una transacción que no entiendes, la velocidad cuenta más que el análisis. Cuatro pasos, en este orden, antes de buscar una explicación en cualquier sitio." },
          { ol: [
            "Revoca todas las aprobaciones de tus cuentas de tokens: en Solana es un revoke por cada token, no solo por el de la transacción.",
            "Mueve lo que quede a una cartera nueva con una frase semilla nueva, creada en un dispositivo limpio.",
            "Comprueba la autoridad de tus cuentas de tokens: si la propiedad se transfirió, solo te sirve la cartera nueva.",
            "Guarda las pruebas —la firma de la transacción, la URL de la página, el historial del chat— antes de denunciar o de preguntar en un foro."
          ] },
          { warn: "No generes la semilla nueva en el mismo dispositivo donde abriste el enlace. Si la página tuvo acceso al portapapeles o a una extensión, la cartera nueva queda igual de expuesta." }
        ]
      },
      {
        h2: "Lo que una cartera limpia no demuestra",
        blocks: [
          { p: "No tener ninguna aprobación abierta es bueno y no significa que tu cartera sea segura. El siguiente enlace puede traer una petición nueva, y la cartera te seguirá enseñando solo lo que el programa dice de sí mismo." },
          { p: "Revisar que los tokens no sean una estafa tampoco te protege de una firma. El token puede ser técnicamente impecable mientras la web que lo promociona construye otra transacción distinta de la que anuncia." },
          { warn: "Y cuidado con la «ayuda» después de la pérdida: la segunda ola son personas que ofrecen recuperar el dinero y piden una comisión o una firma más. Un servicio de reembolso que necesita una firma es el mismo fraude con un segundo paso." }
        ]
      }
    ],
    howto: {
      name: "Revisar una firma antes de darla",
      description: "Cuatro preguntas y dos comprobaciones para saber si una transacción encaja con lo que la página afirma, sin conectar ninguna cartera a AutoCat.",
      totalTime: "PT4M",
      supply: "La transacción o el enlace",
      steps: [
        { name: "Formula la intención en una frase", text: "Escribe qué debería conseguir la firma: reclamar, intercambiar, entrar. Si la respuesta no encaja o no la sabes, rechazas." },
        { name: "Busca approve, setAuthority y closeAccount", text: "Esas tres instrucciones no pertenecen a ninguna acción de airdrop ni de inicio de sesión. Si aparecen en la transacción, la petición no es un premio, es un acceso." },
        { name: "Lee el importe de una aprobación", text: "Una aprobación por todo el saldo es una llave en mano ajena. Si no hay importe o pone ilimitado, rechazas sin excepción." },
        { name: "Lee la simulación de la cartera", text: "Si la cartera enseña una simulación fallida o un resultado inesperado, el texto de la página es marketing. La transacción es lo que ocurre." },
        { name: "Usa una segunda cartera para apps ajenas", text: "Una cartera aparte con poco dinero para airdrops, pruebas y apps desconocidas convierte una firma equivocada en una pérdida pequeña en lugar de un acontecimiento." },
        { name: "Actúa en cuanto firmes mal", text: "Revocar aprobaciones, mover el resto a una cartera nueva en un dispositivo limpio, comprobar las autoridades de las cuentas de tokens y guardar las pruebas, en ese orden." }
      ]
    },
    toolsHead: "Cuatro pantallas gratuitas para la seguridad de la cartera",
    toolsIntro: "AutoCat lee datos públicos: si un token lleva autoridad de freeze o de mint, quiénes son los mayores tenedores y qué ha hecho una dirección en el pasado.",
    tools: [
      ["Radiografía de cartera", "Pega una dirección: saldos, cuentas de tokens y si una autoridad de freeze puede cerrar tu salida.", "/#scanPanel"],
      ["Ficha de autoridades", "Autoridad de mint, de freeze y extensiones de Token-2022 de un token, antes de firmarlo en una app ajena.", "/#scanPanel"],
      ["Clúster de tenedores", "Enseña qué direcciones se financiaron desde la misma fuente, útil para reconocer un clúster de atacantes.", "/#bubblePanel"],
      ["Dev: decodificador Base64", "Para leer el mensaje de una transacción o un payload sin adivinar la codificación.", "/dev/base64-url.html"]
    ],
    faq: [
      ["¿Puede un drainer vaciar mi cartera sin la frase semilla?", "Sí. En Solana una firma confirma todas las instrucciones de una transacción, y una de ellas puede ser una aprobación, un cambio de autoridad o una transferencia por el total. Después el atacante no vuelve a necesitar tu frase semilla, porque el acceso ya se concedió en la transacción."],
      ["¿Cómo reconozco una web fraudulenta antes de conectar?", "Por cuatro cosas: prisa y urgencia, un enlace que llega por mensaje directo en lugar de una búsqueda propia, una petición de firma para algo que no necesita firma y un aviso de la cartera sobre un programa desconocido. Que falte una no lo hace seguro, pero las cuatro juntas son un no claro."],
      ["¿Qué hago si ya he firmado?", "Primero revoca todas las aprobaciones de tus cuentas de tokens, mueve el resto a una cartera nueva creada en un dispositivo limpio, comprueba las autoridades de tus cuentas de tokens y guarda la firma de la transacción como prueba. No esperes una respuesta del soporte de la web."],
      ["¿Una aprobación es siempre peligrosa?", "No, una aprobación es una herramienta normal de los routers de DEX y de algunas apps. Lo peligroso es el importe y la duración: una aprobación por todo el saldo que permanece hasta que la revocas es una llave en mano ajena. Por eso revocar después de cada intercambio es una buena costumbre."],
      ["¿Por qué me piden la frase semilla si un drainer no la necesita?", "Porque la segunda ola es más barata. Quien ya ha montado un fraude prueba primero la frase semilla y después la firma. Un soporte de un proveedor real nunca pregunta por la frase semilla, ni por la clave privada, ni por un código de la cartera: esa es la regla más estable de todo el sector."]
    ]
  },

  /* ==================================================================
     FR · 5 — La vérification avant l'achat
     ================================================================== */
  {
    lang: "fr",
    slug: "solana-token-check-before-buying",
    date: "2026-12-10",
    title: "Vérifier un token Solana avant d'acheter : 8 étapes",
    desc: "L'ordre avant l'achat : l'adresse du mint depuis le pool, les deux autorités, les extensions Token-2022, le pool le plus profond, la répartition et la simulation de vente.",
    keywords: "vérifier token solana, contrôle avant achat, autorité de mint, autorité de freeze, lp brûlé, profondeur du pool, simuler la vente, données publiques, sans portefeuille",
    eyebrow: "Guide 05 · L'ordre avant l'achat",
    h1: "Vérifier un token Solana avant d'acheter : les huit étapes",
    lede: "Entre le ticker et le bouton d'achat, il y a une minute, et c'est elle qui décide. Les huit contrôles ci-dessous vont du moins coûteux au plus coûteux et chacun répond à une seule question : vous vous arrêterez donc au bon endroit, pas au plus bruyant.",
    badges: ["8 étapes", "176 outils · gratuits", "Données publiques", "Sans portefeuille"],
    tldr: [
      "<b>Vérifier un token n'est pas un certificat.</b> Ce sont huit lectures séparées — adresse du mint, les deux autorités, liquidité, répartition et sortie — et aucune ne remplace l'autre.",
      "<b>L'ordre compte.</b> Lisez d'abord le mint et les autorités : si l'une reste ouverte, tout ce qui suit pèse moins.",
      "<b>La dernière preuve est petite :</b> achetez peu et revendez aussitôt. Si la vente échoue, c'est la réponse — <a href=\"/#scanPanel\">contrôle gratuit sans portefeuille ici</a>."
    ],
    quick: {
      head: "Commencer par l'autorité de mint, finir par la simulation de vente",
      lines: [
        "<b>L'adresse du mint</b> se copie depuis le pool où le token se négocie vraiment, jamais depuis un commentaire ou un groupe : le même ticker existe sur plusieurs tokens.",
        "<b>L'autorité de mint et celle de freeze</b> sont deux signatures qui peuvent créer de la nouvelle offre ou geler votre compte ; les deux sont écrites dans le compte du mint.",
        "<b>La liquidité</b> se lit dans le pool le plus profond : LP brûlé ou verrouillé, et profondeur suffisante pour votre taille.",
        "<b>La sortie</b> vient en dernier : simulez votre taille et, si vous entrez, faites un aller-retour minuscule. Le graphique ne prouve pas que vous pourrez sortir."
      ]
    },
    sections: [
      {
        h2: "Pourquoi un contrôle n'est pas une note",
        blocks: [
          { p: "Tous les scanners renvoient une note de risque, et cette note répond à une seule question : le contrat a-t-il une porte ouverte pour créer de l'offre ou geler votre compte. C'est un contrôle nécessaire et le plus partagé de tous. Le problème, c'est que beaucoup s'arrêtent là et traitent la note comme un certificat." },
          { ul: [
            "<b>Sur le contrat</b> — l'équipe peut-elle imprimer de l'offre, geler des comptes ou prendre une commission à la vente. C'est ce que lit la note.",
            "<b>Sur le marché</b> — quelle est la profondeur du pool, combien coûte l'entrée, que reste-t-il à la sortie. La note ne le lit pas.",
            "<b>Sur la propriété</b> — qui a gardé l'offre restée après le pool, et quand cette adresse a acheté. La note ne le lit pas non plus."
          ] },
          { note: "Une note élevée n'est pas une erreur. Elle répond à un tiers de la question, et les deux autres tiers se trouvent exactement là où la perte arrive : un pool mince et de l'offre dans peu de mains." }
        ]
      },
      {
        h2: "Étapes 1 à 3 : l'adresse et les deux autorités",
        blocks: [
          { p: "Commencez par l'adresse, pas par le nom. Ouvrez sur DexScreener ou GeckoTerminal le pool où le token se négocie vraiment et copiez le mint depuis là. Une adresse arrivée par un commentaire, par un groupe Telegram ou par une recherche de nom peut appartenir à un autre token avec le même ticker." },
          { table: {
            head: ["Ce que vous lisez", "Où", "Ce que vous regardez"],
            rows: [
              ["Adresse du mint", "La page du pool sur DexScreener ou GeckoTerminal", "que l'adresse soit la même partout"],
              ["Autorité de mint", "Le compte du mint dans l'explorateur ou le panneau RugCheck", "vide (révoquée) ou une adresse"],
              ["Autorité de freeze", "Le même compte du mint", "vide — sinon, comptez sur un compte gelé"],
              ["Extensions Token-2022", "La liste des extensions du mint", "transfer hook, frais de transfert, délégué permanent"]
            ]
          } },
          { p: "Si l'une des deux autorités reste ouverte, le risque restant est grand et les étapes suivantes pèsent moins : l'équipe peut imprimer de l'offre avant votre vente ou geler votre compte en pleine chute. Sur un mint Token-2022, la liste des extensions ajoute trois chemins de plus qui bloquent la vente même sans autorité de freeze." },
          { p: "Ce que fait l'autorité de mint à elle seule, et ce que sa révocation ne règle pas, est traité à part dans le <a href=\"/fr/guides/what-is-mint-authority.html\">guide de l'autorité de mint</a>." }
        ]
      },
      {
        h2: "Étapes 4 et 5 : liquidité et profondeur du pool",
        blocks: [
          { p: "S'il y a plusieurs pools, c'est le plus profond qui compte. Il est courant que la LP ne soit brûlée que dans le petit pool, tandis que le volume réel passe par le pool dont la liquidité dort dans un portefeuille privé." },
          { ul: [
            "<b>Brûlé</b> — les tokens LP sont partis vers une adresse dont personne n'a les clés, le pool ne peut donc plus être retiré. C'est la promesse la plus forte qui existe.",
            "<b>Verrouillé</b> — un programme garde la LP et la rend à une date. Cette date et la possibilité d'ouvrir plus tôt sont toute l'histoire.",
            "<b>Portefeuille privé</b> — aucune garantie : le pool peut disparaître en une transaction."
          ] },
          { p: "Lisez aussi l'autorité de mint du token LP lui-même. Si l'offre de LP a été brûlée jusqu'à zéro mais que l'autorité reste ouverte, on peut imprimer de la LP neuve et recomposer le pool. Un brûlage qui peut être réimprimé n'est pas un brûlage. La marche à suivre est dans <a href=\"/fr/guides/solana-lp-burn-vs-lock-check.html\">LP brûlé ou verrouillé</a>." },
          { fine: "Comparez la profondeur du pool à votre position, pas au prix. Un portefeuille qui détient cinq pour cent de l'offre et un pool de trente mille dollars, c'est une vente énorme ; la même quantité dans un pool de cinq cent mille passe sans frayeur." }
        ]
      },
      {
        h2: "Étapes 6 et 7 : répartition de l'offre et origine des fonds",
        blocks: [
          { p: "Compter des portefeuilles ne mesure pas la sécurité. La même position peut être répartie sur des dizaines d'adresses : la liste paraît large tandis que l'offre reste dans une main. Retirez les adresses du pool, regardez la part des plus gros portefeuilles, puis ce qui reste chez ceux qui ont acheté au premier slot." },
          { p: "Des portefeuilles financés depuis la même source, qui ont acheté des montants proches et sont entrés au même slot, sont une seule main. La carte des clusters le montre plus vite que le tableau, et la somme est presque toujours plus grande que le plus gros détenteur visible." },
          { ul: [
            "<b>La somme des plus gros portefeuilles</b> au-delà d'un quart de l'offre signifie que celui qui appuie sur vendre fixe le prix.",
            "<b>La même origine de fonds</b> regroupe les portefeuilles en une seule main ; la méthode est dans le <a href=\"/fr/guides/solana-bundle-wallet-check.html\">guide des portefeuilles bundle</a>.",
            "<b>Le solde du créateur</b> est le signal le plus honnête : s'il a encore les tokens, il n'a pas encore vendu."
          ] },
          { note: "Si deux adresses détiennent une part importante et que les deux ont été financées depuis la même source, ne demandez pas combien de portefeuilles figurent sur la liste : demandez combien ces deux-là vont vendre." }
        ]
      },
      {
        h2: "Étape 8 : simulation de vente et aller-retour minuscule",
        blocks: [
          { p: "Le coup le plus dur d'un token problématique n'est pas le prix, c'est la sortie. Il existe des tokens qu'on achète sans effort et qu'on ne vend pas. Là, le prix du graphique ne veut rien dire." },
          { ol: [
            "Lancez la simulation de vente à la taille de votre position dans le pool le plus profond.",
            "Comparez le résultat au prix. Si l'écart est énorme, la sortie n'existe déjà plus.",
            "Si vous voulez entrer quand même, achetez un petit montant et revendez-le aussitôt ; si la vente échoue, lisez l'erreur avant d'ajouter quoi que ce soit.",
            "Notez le résultat : coût d'entrée, coût de sortie et la différence. C'est le prix de votre ticket, pas la perte."
          ] },
          { warn: "Un token dont la simulation de vente échoue avant l'achat ne s'achète pas, aussi beau que paraisse le graphique. L'échec est la réponse." }
        ]
      },
      {
        h2: "Cinq signaux hors des huit étapes",
        blocks: [
          { p: "Les huit étapes lisent la chaîne. En dehors, il y a des signaux qui font paraître le contrôle meilleur qu'il n'est." },
          { ul: [
            "<b>Le sceau « renounced » et un audit</b> — un rapport dont le lien ne s'ouvre pas n'existe pas ; traitez-le comme du marketing.",
            "<b>Le coup de pouce payé sur un site de prix</b> — c'est de la publicité, pas une note.",
            "<b>Le discours du « rachat par la communauté »</b> dans le chat, alors que la même vieille main garde la grosse offre.",
            "<b>Une hausse propre sans volume dans un pool mince</b> — celle-là se dessine vite et s'efface aussi vite.",
            "<b>Le même ticker sur des liens différents</b> — vérifiez l'adresse du mint avant de coller quoi que ce soit."
          ] },
          { fine: "Une habitude qui économise plus d'argent que n'importe quel outil : coller l'adresse du mint et ne jamais chercher un token par son nom." }
        ]
      },
      {
        h2: "Ce que ce contrôle ne prouve pas",
        blocks: [
          { p: "Même avec les autorités révoquées et la LP brûlée, rien ne promet que le prix montera. Le contrôle ne fait que réduire les chemins par lesquels l'équipe peut vous prendre de l'argent directement ; la demande est autre chose." },
          { p: "Les promesses hors chaîne n'apparaissent pas non plus : un projet de cotation, un accord avec un teneur de marché, l'intention d'un gros portefeuille. Rien de tout cela n'est on-chain, et aucun outil ne lit les intentions." },
          { warn: "Le contrôle est une photo d'une minute. L'autorité peut être abandonnée ce soir et la grosse offre vendue demain matin. Relisez avant d'augmenter la position, pas seulement avant le premier achat." }
        ]
      }
    ],
    howto: {
      name: "Le contrôle de cinq minutes avant d'acheter",
      description: "De l'adresse du mint à la simulation de vente, uniquement avec des données publiques gratuites et sans connecter de portefeuille.",
      totalTime: "PT5M",
      supply: "L'adresse du mint",
      steps: [
        { name: "Copiez le mint depuis le pool", text: "Ouvrez le pool sur DexScreener ou GeckoTerminal et copiez le mint depuis là. N'utilisez pas une adresse prise dans un commentaire, un groupe ou une recherche par nom." },
        { name: "Lisez les deux autorités du mint", text: "Vérifiez si l'autorité de mint et celle de freeze sont vides. Si l'une reste ouverte, le risque restant est grand et le reste du contrôle pèse moins." },
        { name: "Listez les extensions Token-2022", text: "Si le mint est Token-2022, ouvrez la liste des extensions : transfer hook, frais de transfert, délégué permanent et l'état par défaut des comptes peuvent bloquer la vente." },
        { name: "Trouvez le pool le plus profond et l'état de la LP", text: "Prenez le pool qui a le plus de liquidité. Comparez l'offre de LP au solde de l'adresse de brûlage ou, si c'est verrouillé, lisez la date du verrou." },
        { name: "Lisez la répartition et l'origine des fonds", text: "Retirez le pool de l'offre, regardez la part des plus gros portefeuilles puis ce qui a été acheté au premier slot. Regroupez les portefeuilles par l'adresse qui a payé la première commission." },
        { name: "Simulez votre vente", text: "Lancez la vente de votre taille dans le pool le plus profond et lisez la moyenne et les coûts. Si le chiffre est très en dessous du prix, la sortie n'existe plus." }
      ]
    },
    toolsHead: "Quatre écrans gratuits pour cet ordre",
    toolsIntro: "Sans portefeuille et sans inscription, AutoCat met sur un écran les mêmes données publiques que vous lisez à la main dans l'explorateur.",
    tools: [
      ["Scanner de tokens", "Collez le mint : autorité de mint et de freeze, état de la LP, concentration des détenteurs et note du contrat sur un écran.", "/#scanPanel"],
      ["Radiographie de bundle", "Regroupe les acheteurs du premier slot par origine des fonds et additionne ce qu'ils détiennent encore.", "/#bubblePanel"],
      ["Calcul de slippage", "Avant de signer, voyez la part de votre ordre qui partira en impact de prix et en commissions.", "/dev/slippage-calculator.html"],
      ["289 scans lus", "Des exemples réels de bons et de mauvais rapports, pour reconnaître à quoi ressemble un chiffre normal.", "/scan/"]
    ],
    faq: [
      ["Faut-il connecter un portefeuille pour vérifier un token ?", "Non. Tous les contrôles ci-dessus lisent des données publiques et ne demandent ni portefeuille, ni signature, ni inscription. Vous collez l'adresse du mint et rien ne peut bouger sur votre compte, puisqu'aucune connexion vers lui n'est créée."],
      ["Combien de temps prend le contrôle complet ?", "Avec un pool simple et un mint ordinaire, les huit étapes tiennent généralement en cinq minutes. Le temps se passe dans la simulation de vente et dans l'aller-retour minuscule, parce que ces deux-là demandent de vraies transactions."],
      ["Une note de risque élevée signifie-t-elle que le token est sûr ?", "Non. La note lit le contrat — autorités et quelques signaux de risque — et non la profondeur du pool, la concentration de l'offre ou l'intention de la grosse position. Un token bien noté dans un pool mince peut perdre beaucoup de valeur sur une seule vente."],
      ["Pourquoi prendre l'adresse depuis le pool et non depuis le nom ?", "Parce que le nom et le ticker se réutilisent sans limite. Deux tokens différents peuvent porter le même ticker, et ce qui circule en commentaire est souvent le plus récent et le plus mince. L'adresse de la page du pool garantit que vous regardez le token qui se négocie vraiment."],
      ["Que faire si la simulation de vente échoue ?", "Lisez d'abord l'erreur. Si elle vient d'un transfer hook ou de frais de transfert Token-2022, la sortie est fermée par construction ; si c'est du slippage, le prix a bougé et ce n'est pas un honeypot. Dans les deux cas : n'achetez pas pour le savoir."]
    ]
  },

  /* ==================================================================
     FR · 6 — Ce qu'est l'autorité de mint
     ================================================================== */
  {
    lang: "fr",
    slug: "what-is-mint-authority",
    date: "2026-12-10",
    title: "Autorité de mint : qui peut créer de nouveaux tokens",
    desc: "L'autorité de mint est l'adresse qui peut créer de la nouvelle offre d'un token Solana. Où lire le champ, trois états qu'on confond à l'écran et ce qu'une révocation ne règle pas.",
    keywords: "autorité de mint, mint authority c'est quoi, vérifier mint authority, révoquer, autorité de freeze, offre token solana, vérifier token solana",
    eyebrow: "Guide 06 · Le premier champ",
    h1: "Ce qu'est l'autorité de mint, et pourquoi elle vient avant tout",
    lede: "L'autorité de mint est une seule adresse qui a le droit de créer de la nouvelle offre d'un token. Tant qu'elle existe, ce que vous détenez aujourd'hui peut changer demain sans qu'une seule vente ait eu lieu sur le marché. C'est pourquoi ce champ se lit avant le graphique, avant la liquidité et avant le nombre de détenteurs.",
    badges: ["1 champ", "176 outils · gratuits", "Données publiques", "Sans portefeuille"],
    tldr: [
      "<b>L'autorité de mint</b> est l'adresse qui signe l'instruction de frappe (mintTo). Vide, l'offre est figée ; renseignée, elle peut grandir à tout moment.",
      "<b>L'état est dans le compte du mint</b>, pas dans le sceau d'un launchpad ni sur le site du projet.",
      "<b>Révoquer ferme un chemin</b> : le gros portefeuille, la LP non verrouillée, l'autorité de freeze et les extensions Token-2022 restent tels quels — <a href=\"/#scanPanel\">contrôle gratuit sans portefeuille ici</a>."
    ],
    quick: {
      head: "Un champ du compte du mint qui répond à plusieurs questions",
      lines: [
        "<b>Vide</b> signifie que personne ne peut plus frapper ; l'offre qui existe aujourd'hui est l'offre pour toujours.",
        "<b>Renseignée</b> signifie que qui détient cette clé peut augmenter l'offre quand il veut, même avec la LP brûlée.",
        "<b>Ce n'est pas une promesse de prix</b> : l'offre peut être vendue, le pool reste mince et la demande ne change pas d'elle-même.",
        "<b>Lisez aussi le mint de la LP</b>, car la même autorité sur un token LP change la composition et la liquidité du pool."
      ]
    },
    sections: [
      {
        h2: "Définition : une adresse, un droit",
        blocks: [
          { p: "Chaque token SPL a un compte de mint. On y trouve trois choses importantes : l'offre en circulation, les décimales et deux adresses facultatives — l'autorité de mint et l'autorité de freeze. L'autorité de mint est la seule adresse qui peut signer l'instruction mintTo, donc créer de la nouvelle offre." },
          { p: "Si ce champ est vide, aucune clé ne peut augmenter l'offre. L'offre est fermée : ce qui circule aujourd'hui est le total pour toujours, sauf si quelqu'un brûle des tokens de son propre chef." },
          { note: "Ne confondez pas cela avec le propriétaire du compte de mint. Le owner du mint est le programme de tokens SPL, pas l'équipe. Celui qui décide si l'offre augmente, c'est l'autorité de mint, pas le owner du compte." }
        ]
      },
      {
        h2: "Pourquoi c'est le premier chiffre que vous lisez",
        blocks: [
          { p: "Créer de la nouvelle offre, c'est diluer votre part. Sur un token d'un milliard d'unités, frapper cent millions de plus fait baisser d'environ neuf pour cent la valeur de chaque point de pourcentage que vous détenez, sans que le prix bouge. C'est de l'arithmétique, pas une opinion." },
          { p: "Le chemin est direct : frapper, vendre dans le pool, faire chuter le prix. Personne n'a besoin d'une autorisation, le contrat n'a pas à être modifié et celui qui a acheté ne peut pas l'empêcher. Tant que cette autorité vit, les autres contrôles pèsent donc moins." },
          { warn: "« La LP est brûlée » n'est pas une réponse à la question de l'autorité de mint. La LP ferme la liquidité ; l'autorité de mint change l'offre. Deux chemins différents qui finissent dans la même perte." }
        ]
      },
      {
        h2: "Comment lire le champ dans l'explorateur",
        blocks: [
          { p: "Collez l'adresse du mint sur Solscan ou dans l'explorateur Solana et ouvrez la section du mint. Deux lignes sont à chercher : Mint Authority et Freeze Authority. Beaucoup d'explorateurs affichent la valeur vide par un tiret, « null » ou « disabled »." },
          { table: {
            head: ["Ce qui est écrit", "Ce que cela signifie", "Ce que vous faites"],
            rows: [
              ["Autorité vide ou null", "personne ne peut frapper", "passez à la liquidité et à la répartition"],
              ["Une adresse de portefeuille", "une clé peut augmenter l'offre à tout moment", "ne traitez pas l'offre comme figée ; réduisez ou sortez"],
              ["Un programme ou une PDA", "frapper oui, mais selon les règles du programme", "lisez le programme, pas seulement son nom"],
              ["L'autorité de freeze reste active", "votre compte peut être gelé à la vente", "risque à part, souvent le pire"]
            ]
          } },
          { p: "Un second endroit pour recouper : l'historique du mint. Si l'offre a augmenté après le lancement et avant la révocation, quelqu'un a frappé — et ce qui compte, c'est où ces tokens sont partis." }
        ]
      },
      {
        h2: "Trois états qu'on confond à l'écran",
        blocks: [
          { p: "En pratique, presque toutes les erreurs de lecture viennent de l'un de ces trois cas, et les trois apparaissent sur des sites de projet et dans des vidéos de lancement comme s'ils étaient la même chose." },
          { ul: [
            "<b>Le sceau « renounced » du launchpad</b> — il parle de l'autorité du launchpad sur le token qu'il a créé, pas forcément de votre mint. Le document, c'est le compte du mint.",
            "<b>L'autorité est un programme</b> — une adresse de programme ou une PDA peut aussi frapper. Cela peut être un contrat d'émission honnête, mais le pouvoir existe et il dépend du code.",
            "<b>Mint révoqué avec une autorité de freeze active</b> — l'offre est figée et votre compte peut quand même être gelé. Une lecture juste ne couvre pas l'autre."
          ] },
          { note: "Quand deux sources se contredisent, c'est le compte du mint qui gagne. Un sceau, un site et un post sont des affirmations ; le champ du mint est l'état." }
        ]
      },
      {
        h2: "Ce qu'une révocation ne règle pas",
        blocks: [
          { p: "Révoquer l'autorité de mint est une vraie amélioration et ce n'est pourtant qu'un champ. Le token peut ensuite encore aller contre vous par cinq autres chemins, et ceux-là se lisent séparément." },
          { ul: [
            "<b>Autorité de freeze</b> — elle gèle votre compte et vous ne pouvez pas vendre. On l'oublie souvent à côté du mint révoqué.",
            "<b>Délégué permanent (Token-2022)</b> — un mandataire peut transférer ou brûler les tokens de n'importe quel détenteur. Il n'a jamais besoin de votre signature.",
            "<b>Transfer hook et frais de transfert</b> — un programme peut refuser les transferts sortants ou prendre une partie de la vente en commission.",
            "<b>Offre dans une main</b> — un mint révoqué avec quatre-vingts pour cent chez une adresse reste un token dont cette adresse fait le prix.",
            "<b>LP non verrouillée</b> — un pool que son propriétaire peut retirer est une sortie qui se ferme à tout moment."
          ] },
          { p: "La révocation répond donc à une seule question : de la nouvelle offre peut-elle encore apparaître. Tout le reste reste ouvert et se lit dans l'ordre dans le <a href=\"/fr/guides/solana-token-check-before-buying.html\">guide du contrôle avant achat</a>." }
        ]
      },
      {
        h2: "Ce que cette lecture ne prouve pas",
        blocks: [
          { p: "Un mint révoqué ne dit pas que le token vaut quelque chose. Il dit seulement que l'offre ne peut plus augmenter. La demande, l'équipe, le produit et le marché sont d'autres questions, et aucune n'est dans ce champ." },
          { p: "Il ne dit rien non plus de l'intention. Une équipe peut abandonner l'autorité volontairement et continuer ensuite avec un nouveau token du même nom. L'adresse reste la seule identité." },
          { warn: "Relisez le champ avant d'augmenter la position. Un état de ce matin est une photo ; le mint peut sembler différent entre deux blocs si une autorité est transférée." }
        ]
      }
    ],
    howto: {
      name: "Lire l'autorité de mint en trois minutes",
      description: "Ouvrir l'adresse du mint dans l'explorateur, vérifier les deux champs d'autorité et bien situer l'état — gratuit, sans portefeuille.",
      totalTime: "PT3M",
      supply: "L'adresse du mint",
      steps: [
        { name: "Copiez le mint depuis le pool", text: "Prenez l'adresse sur la page du pool dans DexScreener ou GeckoTerminal, pour lire vraiment le token qui se négocie et non un homonyme." },
        { name: "Ouvrez le compte du mint dans l'explorateur", text: "Solscan ou l'explorateur Solana, collez l'adresse et ouvrez la section du mint. On y trouve l'offre, les décimales et les deux champs d'autorité." },
        { name: "Lisez l'autorité de mint", text: "Vide, null ou un tiret signifie que personne ne peut frapper. S'il y a une adresse de portefeuille, qui détient cette clé peut augmenter l'offre à tout moment." },
        { name: "Vérifiez l'autorité de freeze à part", text: "Un champ vide signifie que personne ne peut geler votre compte. S'il est renseigné, la vente peut être bloquée à tout moment, indépendamment de l'autorité de mint." },
        { name: "Regardez l'historique de l'offre", text: "Si l'offre a augmenté après le lancement, quelqu'un a frappé. Suivez où ces tokens sont allés avant de lire la révocation comme une tranquillité." },
        { name: "Sur Token-2022, vérifiez les extensions", text: "Le délégué permanent, le transfer hook et les frais de transfert peuvent fermer ou taxer la vente même quand les deux autorités sont vides." }
      ]
    },
    toolsHead: "Quatre écrans gratuits pour ce champ",
    toolsIntro: "AutoCat lit le même compte de mint et affiche les deux autorités, les extensions et l'état de la LP sur un seul écran.",
    tools: [
      ["Fiche des autorités", "Autorité de mint et de freeze du mint collé, avec les extensions Token-2022 dans le même panneau.", "/#scanPanel"],
      ["Note de risque", "Une valeur de 0 à 100 avec une phrase de motif qui nomme d'abord les autorités.", "/#scanPanel"],
      ["État de la LP", "Si la LP est brûlée ou verrouillée et qui détient l'autorité de mint du token LP.", "/#whale-cluster"],
      ["Dev : convertisseur de lamports", "Pour lire l'offre et le loyer du compte sans se tromper d'unité.", "/dev/lamports-rent.html"]
    ],
    faq: [
      ["Que signifie une autorité de mint vide ?", "Qu'aucune adresse ne peut créer de nouvelle offre : l'offre en circulation aujourd'hui est le total pour toujours, sauf les tokens que quelqu'un brûle de lui-même. C'est une bonne nouvelle pour la dilution et cela ne dit encore rien de la valeur du token."],
      ["L'autorité de mint peut-elle revenir après révocation ?", "Non. Un champ révoqué est vide et ne peut pas être rempli à nouveau : c'est le sens même de la révocation. Ce qui peut revenir, c'est un nouveau token avec le même nom et le même ticker sur une autre adresse de mint, et c'est pourquoi l'adresse est la seule identité."],
      ["Pourquoi un mint révoqué ne suffit-il pas comme signe de sécurité ?", "Parce que quatre chemins restent ouverts : une autorité de freeze active, un délégué permanent Token-2022, un transfer hook ou des frais de transfert, et l'offre dans une main. Chacun peut vous nuire à la sortie ou sur le prix sans qu'aucune offre nouvelle n'apparaisse."],
      ["Où lire l'autorité si l'explorateur dit autre chose que le site du projet ?", "Le compte du mint dans l'explorateur est le document. Un site, un sceau ou un post sont des affirmations sur l'état d'hier. S'ils divergent, c'est le champ du mint qui vaut, et il vaut mieux le relire juste avant de décider."],
      ["Quelle différence entre autorité de mint et autorité de freeze ?", "L'autorité de mint crée de la nouvelle offre et dilue votre part. L'autorité de freeze gèle votre compte de tokens et empêche la vente. La première question touche la valeur, la seconde la sortie, et les deux champs sont dans le même compte de mint."]
    ]
  },

  /* ==================================================================
     FR · 7 — LP brûlé ou verrouillé
     ================================================================== */
  {
    lang: "fr",
    slug: "solana-lp-burn-vs-lock-check",
    date: "2026-12-10",
    title: "LP brûlé ou verrouillé : vérifier la liquidité d'un pool",
    desc: "Brûlé, c'est de l'offre envoyée à une adresse sans clés ; verrouillé, une promesse avec date. Lire l'offre de LP, l'adresse de brûlage, l'autorité du LP et l'échéance en cinq minutes.",
    keywords: "lp brûlé, lp verrouillé, vérifier lp lock, liquidité solana, profondeur du pool, autorité de mint lp, rug pull, vérifier token solana",
    eyebrow: "Guide 07 · Liquidité",
    h1: "LP brûlé ou verrouillé : comment vérifier la liquidité d'un pool",
    lede: "La LP est la clé du pool. Qui la détient peut retirer la liquidité et arrêter le marché en une seule transaction. Qu'elle soit brûlée ou seulement verrouillée, c'est la différence entre une promesse sans retour et une promesse avec date de péremption — et cette différence se confond beaucoup à l'écran.",
    badges: ["1 pool", "176 outils · gratuits", "Données publiques", "Sans portefeuille"],
    tldr: [
      "<b>Brûlé</b> signifie que les tokens LP sont sur une adresse dont personne n'a les clés : le pool ne peut plus être retiré, et c'est la promesse la plus forte du marché.",
      "<b>Verrouillé</b> signifie qu'un programme garde la LP jusqu'à une date. Cette date, la quantité et la possibilité d'ouvrir plus tôt sont toute l'histoire.",
      "<b>Vérifiez aussi l'autorité de mint du token LP</b>, car une offre brûlée avec l'autorité ouverte peut être réimprimée — <a href=\"/#scanPanel\">contrôle gratuit sans portefeuille ici</a>."
    ],
    quick: {
      head: "D'abord le pool le plus profond, puis l'état de la LP, puis l'autorité du LP",
      lines: [
        "<b>C'est le pool le plus profond qui compte</b>, pas celui dont la LP est la plus belle : le volume et la liquidité sont souvent dans un autre pool que celui qui est mis en avant.",
        "<b>Comparez l'offre de LP au solde de l'adresse de brûlage</b>, au lieu de croire un badge sur le site du projet.",
        "<b>Si c'est verrouillé, lisez la date et la quantité</b> : un verrou sur dix pour cent de la LP n'est pas un verrou du pool.",
        "<b>L'autorité de mint du token LP</b> décide si un brûlage d'aujourd'hui peut être réimprimé demain."
      ]
    },
    sections: [
      {
        h2: "Ce qu'est la LP au fond",
        blocks: [
          { p: "Dans un pool AMM, quelqu'un dépose les deux côtés d'une paire — par exemple token et SOL — et reçoit en échange des tokens LP. Ces tokens LP sont le droit sur le pool. Qui les détient peut les échanger et retirer les deux côtés à nouveau ; c'est exactement un liquidity pull." },
          { p: "La question n'est donc pas de savoir si un pool existe, mais qui détient le droit dessus et à quelles conditions. Un pool d'un million de dollars de profondeur dont la LP dort dans un portefeuille privé est un pool qui peut disparaître à tout moment." },
          { note: "Un rug pull par la liquidité n'a pas besoin d'une seule vente. Il suffit d'échanger la LP, et le graphique tombe à zéro alors que l'offre du token n'a pas bougé." }
        ]
      },
      {
        h2: "Brûlé, verrouillé, privé : les trois états",
        blocks: [
          { p: "Sur Solana il y a trois états, et deux d'entre eux sont régulièrement vendus comme « sûrs » alors qu'un seul l'est." },
          { table: {
            head: ["État", "Ce qui se passe techniquement", "Ce que cela promet vraiment"],
            rows: [
              ["Brûlé", "tokens LP envoyés à une adresse sans clés", "le pool ne peut plus être retiré"],
              ["Verrouillé", "tokens LP dans un programme avec date de libération", "aucun retrait avant cette date, si la quantité et le programme sont justes"],
              ["Portefeuille privé", "tokens LP sur une adresse avec clés", "rien : le pool peut disparaître en une transaction"],
              ["Partiellement brûlé", "une partie seulement de la LP est partie au brûlage", "le reste reste retirable ; le pool n'est protégé qu'à moitié"]
            ]
          } },
          { p: "« Partiellement brûlé » est le cas le plus fréquent qu'on laisse passer. Le site du projet affiche cent pour cent parce qu'il calcule sur son propre solde, alors qu'une seconde position dort dans un portefeuille. Calculez toujours par rapport à l'offre totale de la LP, pas par rapport à ce que l'équipe appelle « notre LP »." }
        ]
      },
      {
        h2: "Les cinq minutes : où lire quoi",
        blocks: [
          { p: "Vous n'avez besoin ni de compte ni de portefeuille. Quatre adresses et une date suffisent." },
          { ol: [
            "Ouvrez le pool sur DexScreener ou GeckoTerminal et gardez celui qui a le plus de liquidité, pas celui qui a le plus de volume aujourd'hui.",
            "Ouvrez l'adresse du mint de la LP dans l'explorateur : l'offre totale des tokens LP y figure.",
            "Lisez l'autorité de mint du token LP. Vide, la quantité de LP ne peut pas croître ; renseignée, de la LP neuve peut être frappée et le pool recomposé.",
            "Ouvrez les plus gros détenteurs de LP. Une adresse sans clés (l'adresse de brûlage du programme) est un brûlage ; un programme de verrou avec date est un verrou ; un portefeuille est privé.",
            "Comparez la part de l'adresse de brûlage à l'offre totale de la LP. Seule cette comparaison dit quelle part du pool est réellement protégée."
          ] },
          { warn: "Une LP verrouillée dont le programme de verrou a une autorité de mise à jour est une promesse avec une porte de service. Regardez qui peut modifier le programme avant de lire le verrou comme un état." }
        ]
      },
      {
        h2: "Le badge qui parle d'un autre pool",
        blocks: [
          { p: "Il est courant que la LP brûlée appartienne à un petit pool tandis que le marché passe par un second pool que la même équipe a ouvert plus tard. Le badge n'est alors pas faux : il répond à une autre question." },
          { ul: [
            "<b>Vérifiez la paire</b> : le pool mis en avant peut être token/SOL, la négociation se faisant en token/USDC.",
            "<b>Vérifiez l'âge</b> : un pool de trois jours est souvent celui mis en avant, et le plus ancien porte le volume.",
            "<b>Vérifiez la profondeur</b> : un pool de vingt mille dollars ne peut pas absorber une vente de votre taille, quel que soit l'état de la LP.",
            "<b>Vérifiez l'autorité pool par pool</b> : chaque pool a son propre token LP avec sa propre autorité de mint."
          ] },
          { fine: "Un ordre qui fait gagner du temps : d'abord le pool le plus profond, puis l'état de sa LP, puis le reste. Tout le reste est une note de bas de page." }
        ]
      },
      {
        h2: "Ce qu'une LP brûlée ne prouve pas",
        blocks: [
          { p: "Une LP brûlée ferme un chemin — le retrait de liquidité — et aucun autre. Le token peut encore porter une autorité de freeze, un transfer hook ou des frais de transfert, et l'offre peut être dans une main." },
          { p: "Elle ne dit rien non plus du prix. Un pool qu'on ne peut pas retirer peut quand même perdre quatre-vingt-dix pour cent si un gros portefeuille vend. La protection porte sur la liquidité, pas sur la valeur." },
          { warn: "Et c'est un état d'aujourd'hui. Sur une paire Token-2022, un transfer hook peut renchérir la vente plus tard sans que la LP change. La LP est un champ dans un contrôle, pas le contrôle." }
        ]
      }
    ],
    howto: {
      name: "Vérifier la liquidité en cinq minutes",
      description: "Du pool le plus profond à l'offre de LP, l'adresse de brûlage et l'autorité du LP — uniquement avec des données publiques.",
      totalTime: "PT5M",
      supply: "L'adresse du mint du token",
      steps: [
        { name: "Trouvez le pool le plus profond", text: "Ouvrez le token sur DexScreener ou GeckoTerminal et prenez le pool qui a le plus de liquidité. Plusieurs pools sont normaux ; le plus profond porte le marché." },
        { name: "Ouvrez l'adresse du mint de la LP", text: "Chaque pool a son propre token LP. Ouvrez-le dans l'explorateur et lisez l'offre totale ; c'est par rapport à ce chiffre que vous calculerez ensuite chaque part." },
        { name: "Lisez l'autorité de mint de la LP", text: "Si elle est vide, la quantité de LP ne peut pas croître. Si elle est renseignée, de la LP neuve peut être frappée et le pool recomposé, même si l'ancienne est brûlée." },
        { name: "Regardez les plus gros détenteurs de LP", text: "Une adresse sans clés est un brûlage, un programme de verrou avec date est un verrou, un portefeuille est privé. S'il y a verrou, lisez la date et la quantité." },
        { name: "Calculez la part sur l'offre totale", text: "Comparez le solde de l'adresse de brûlage à l'offre totale de la LP. Soixante pour cent brûlés signifient que quarante pour cent du pool restent retirables." },
        { name: "Mettez la profondeur face à votre taille", text: "Regardez quelle part de la profondeur votre vente déplace. Au-delà de cinq pour cent, la vente elle-même fait le prix, indépendamment de la LP." }
      ]
    },
    toolsHead: "Quatre écrans gratuits pour la liquidité",
    toolsIntro: "Les mêmes adresses que vous cherchez dans l'explorateur sont dans un panneau AutoCat, sans portefeuille et sans compte.",
    tools: [
      ["Panneau LP", "Offre de LP, adresse de brûlage, date de verrou et autorité de mint de la LP en une vue.", "/#scanPanel"],
      ["Échelle de profondeur", "Combien votre vente déplace dans ce pool, en pourcentage et en dollars.", "/#whale-cluster"],
      ["Comparateur de pools", "Tous les pools d'un mint avec profondeur et volume, pour lire le bon.", "/scan/"],
      ["Dev : calculateur de FDV", "Pour rapporter la liquidité à l'offre et à la valorisation, pas seulement en dollars.", "/dev/fdv-calculator.html"]
    ],
    faq: [
      ["Une LP verrouillée vaut-elle une LP brûlée ?", "Non. Brûlé est un état sans retour ; verrouillé est une promesse avec date et conditions. Sur un verrou comptent la date de libération, la quantité verrouillée par rapport à l'offre totale de la LP et la possibilité de modifier le programme de verrou lui-même."],
      ["Comment savoir qu'une LP est vraiment brûlée ?", "Par le solde de l'adresse de brûlage rapporté à l'offre totale du token LP. Si la majeure partie de l'offre de LP est sur une adresse dont personne n'a les clés, le pool ne peut pas être retiré. Un badge sur le site du projet est une affirmation, pas un état."],
      ["Pourquoi l'autorité de mint du token LP est-elle importante ?", "Parce qu'une offre brûlée avec une autorité ouverte peut être réimprimée. De la LP neuve apparaît alors, le pool est recomposé et l'ancienne adresse de brûlage ne dit plus rien de la liquidité actuelle. C'est l'offre et l'autorité ensemble qui donnent une image."],
      ["La LP peut-elle être retirée après coup si elle est verrouillée ?", "Avant la date de libération, seulement si le programme de verrou l'autorise ou si une autorité de mise à jour change les règles. C'est pourquoi, sur un verrou, on ne lit pas que la date : on regarde aussi qui peut modifier le programme et quelle part de la LP est réellement verrouillée."],
      ["Que signifie une liquidité très mince avec une LP brûlée ?", "Que la sortie est ouverte mais chère. Le pool ne peut pas être retiré, mais votre vente déplace fortement le prix : sur un pool de vingt mille dollars, une position de cinq mille perd à la sortie une grande partie de sa valeur en slippage, pas dans un rug pull."]
    ]
  },

  /* ==================================================================
     FR · 8 — Les signatures qui vident un portefeuille
     ================================================================== */
  {
    lang: "fr",
    slug: "solana-wallet-drainer-signatures",
    date: "2026-12-10",
    title: "Arnaques crypto : les signatures qui vident un portefeuille",
    desc: "Un drainer n'a pas besoin de votre phrase de récupération : une signature suffit. Les quatre types de demandes qui vident un portefeuille Solana, les cinq chemins et les dix premières minutes.",
    keywords: "arnaque crypto, wallet drainer, arnaque solana, fraude cryptomonnaie, phishing portefeuille, approve token, setauthority, phrase de récupération, sécurité portefeuille",
    eyebrow: "Guide 08 · Sécurité du portefeuille",
    h1: "Arnaques crypto : les signatures qui vident un portefeuille Solana",
    lede: "Un drainer ne demande pas votre phrase de récupération. Il construit une transaction qui paraît inoffensive et c'est vous qui la signez. Sur Solana, la signature est toute la frontière de sécurité : ce que vous signez peut arriver, et ce que vous ne signez pas ne peut pas arriver.",
    badges: ["4 demandes", "176 outils · gratuits", "Données publiques", "Sans portefeuille"],
    tldr: [
      "<b>Un drainer n'a pas besoin de la phrase de récupération.</b> Une signature sur une transaction dont vous n'avez pas lu les instructions suffit.",
      "<b>Quatre types</b> couvrent presque tout : approbation (approve), changement d'autorité (setAuthority), fermeture de compte (closeAccount) et un transfert du montant total.",
      "<b>Les dix premières minutes</b> décident : révoquer les approbations, déplacer les tokens vers un nouveau portefeuille, régénérer la phrase sur un appareil propre — <a href=\"/#scanPanel\">contrôle gratuit sans portefeuille ici</a>."
    ],
    quick: {
      head: "Ce qu'une signature autorise est la seule question qui compte",
      lines: [
        "<b>Lisez les instructions, pas le titre.</b> Un site peut s'appeler « airdrop » et demander une approbation sur tout votre solde.",
        "<b>Une approbation reste en place</b> jusqu'à ce que vous la révoquiez : un approve sur le montant total est une clé dans une main étrangère.",
        "<b>Un changement d'autorité est définitif</b> : celui qui prend la propriété d'un compte de tokens n'aura plus jamais besoin de votre signature.",
        "<b>Un chat de « support » qui demande votre phrase de récupération est toujours une arnaque</b> — sans exception, chez tout fournisseur, dans tous les cas."
      ]
    },
    sections: [
      {
        h2: "Pourquoi un drainer fonctionne sans phrase de récupération",
        blocks: [
          { p: "Sur Solana, une transaction est une liste d'instructions, et la signature du portefeuille les confirme toutes à la fois. Le portefeuille vous montre un texte dérivé de la transaction, mais pas l'intention, et face à un programme inconnu il n'affiche souvent que « programme inconnu »." },
          { p: "C'est exactement ce qu'exploite un drainer : il n'a pas à vous convaincre de taper votre phrase de récupération. Il lui suffit de vous faire confirmer une transaction dont une instruction lui donne un accès plus tard. Ensuite l'accès est permanent et vous n'avez plus rien à faire ; c'est ce que beaucoup sous-estiment." },
          { note: "« Je n'ai jamais saisi ma phrase de récupération » n'est donc pas un certificat d'innocence. La question, c'est quelles transactions vous avez signées." }
        ]
      },
      {
        h2: "Les quatre types de demandes qui vident un portefeuille",
        blocks: [
          { p: "Presque tous les cas racontés comme « on m'a piraté mon portefeuille » entrent dans l'une de ces quatre catégories. Les noms sont ceux des programmes Solana, pour que vous les reconnaissiez dans le portefeuille." },
          { table: {
            head: ["Demande", "Ce qu'elle permet", "Pourquoi elle est dangereuse"],
            rows: [
              ["approve (approbation)", "laisser un délégué déplacer des tokens jusqu'à un montant", "reste en place jusqu'à révocation ; souvent sur tout le solde"],
              ["setAuthority", "transférer la propriété d'un compte de tokens ou d'un mint", "ensuite, le nouveau propriétaire n'a plus besoin de votre signature"],
              ["closeAccount", "fermer un compte de tokens et rendre le loyer", "le loyer part vers une adresse étrangère et le solde doit sortir avant"],
              ["Transfert du montant total", "envoyer tous les tokens du compte vers une autre adresse", "cela ressemble à un échange, mais c'est un paiement à l'attaquant"]
            ]
          } },
          { p: "S'y ajoutent deux variantes devenues plus fréquentes : un appel de « compression » qui réaffecte des comptes, et une signature sur une transaction préparée avec un durable nonce, envoyée des jours plus tard. Les deux paraissent plus techniques dans le portefeuille qu'elles ne le sont." },
          { warn: "Un portefeuille qui affiche « programme inconnu » et « simulation échouée » en même temps n'est pas un avertissement qu'on ferme d'un clic. C'est précisément le moment où l'arnaque fonctionne." }
        ]
      },
      {
        h2: "Les cinq chemins par lesquels ces demandes arrivent",
        blocks: [
          { p: "L'attaque commence rarement dans le portefeuille. Elle commence là où un lien se clique et où naît une sensation d'urgence." },
          { ul: [
            "<b>Sites d'airdrop falsifiés</b> — « connectez pour réclamer », et la transaction est une approbation sur votre solde.",
            "<b>Messages privés et « support »</b> — Telegram, X ou Discord, toujours avec une capture et toujours dans l'urgence.",
            "<b>Faux bots de trading et de MEV</b> qui demandent une signature pour « démarrer » ; le bot ne tourne jamais et le portefeuille est vide.",
            "<b>Comptes et groupes détournés</b> — un nom connu publie un lien parce que le compte a été pris.",
            "<b>Fausses offres d'emploi et de tâches</b> — « teste notre app », « frappe ce pass », et le mint contient l'instruction."
          ] },
          { fine: "Un schéma qui tombe presque toujours juste : plus il y a d'urgence et moins il y a d'explication, plus la signature est probablement incompréhensible." }
        ]
      },
      {
        h2: "Lire une transaction avant de signer",
        blocks: [
          { p: "Pas besoin de savoir lire un programme pour voir si une demande correspond à ce que vous êtes en train de faire. Quatre questions suffisent en pratique." },
          { ol: [
            "Que devrait accomplir cette signature ? Réclamer, échanger, se connecter ; si la réponse est « je ne sais pas », ne signez pas.",
            "La transaction contient-elle approve, setAuthority ou closeAccount ? Ces trois-là n'appartiennent à aucune action d'airdrop ni de connexion.",
            "Est-ce un token que vous ne connaissez pas, avec une approbation sur un montant illimité ? C'est toujours non.",
            "Le portefeuille montre-t-il une simulation qui échoue ou dont le résultat ne correspond pas au texte du site ? Alors le texte est du marketing et la transaction est ce qui se passe."
          ] },
          { note: "Une bonne habitude : un portefeuille séparé avec un petit montant pour les airdrops, les tests et les apps étrangères. Une signature erronée devient alors une petite perte et non un événement." }
        ]
      },
      {
        h2: "Les dix premières minutes après une mauvaise signature",
        blocks: [
          { p: "Si vous avez confirmé une transaction que vous ne comprenez pas, la vitesse compte plus que l'analyse. Quatre étapes, dans cet ordre, avant de chercher une explication où que ce soit." },
          { ol: [
            "Révoquez toutes les approbations de vos comptes de tokens : sur Solana c'est un revoke par token, pas seulement pour celui de la transaction.",
            "Déplacez ce qui reste vers un nouveau portefeuille avec une nouvelle phrase de récupération, créée sur un appareil propre.",
            "Vérifiez l'autorité de vos comptes de tokens : si la propriété a été transférée, seul le nouveau portefeuille peut encore vous servir.",
            "Conservez les preuves — la signature de la transaction, l'URL du site, l'historique du chat — avant de porter plainte ou de demander sur un forum."
          ] },
          { warn: "Ne générez pas la nouvelle phrase de récupération sur l'appareil où vous avez ouvert le lien. Si le site a eu accès au presse-papiers ou à une extension, le nouveau portefeuille est exposé de la même façon." }
        ]
      },
      {
        h2: "Ce qu'un portefeuille propre ne prouve pas",
        blocks: [
          { p: "N'avoir aucune approbation ouverte est une bonne chose et ne signifie pas que votre portefeuille est sûr. Le lien suivant peut apporter une nouvelle demande, et le portefeuille continuera de vous montrer seulement ce que le programme dit de lui-même." },
          { p: "Vérifier que les tokens ne sont pas une arnaque ne vous protège pas non plus d'une signature. Le token peut être techniquement irréprochable pendant que le site qui le promeut construit une autre transaction que celle qu'il annonce." },
          { warn: "Et méfiez-vous de l'« aide » après la perte : la seconde vague, ce sont des gens qui proposent de récupérer l'argent et demandent une commission ou une signature de plus. Un service de remboursement qui a besoin d'une signature est la même arnaque en deux temps." }
        ]
      }
    ],
    howto: {
      name: "Vérifier une signature avant de la donner",
      description: "Quatre questions et deux contrôles pour savoir si une transaction correspond à ce que le site affirme, sans connecter de portefeuille à AutoCat.",
      totalTime: "PT4M",
      supply: "La transaction ou le lien",
      steps: [
        { name: "Formulez l'intention en une phrase", text: "Écrivez ce que la signature devrait accomplir : réclamer, échanger, se connecter. Si la réponse ne colle pas ou si vous ne la connaissez pas, vous refusez." },
        { name: "Cherchez approve, setAuthority et closeAccount", text: "Ces trois instructions n'appartiennent à aucune action d'airdrop ni de connexion. Si elles apparaissent dans la transaction, la demande n'est pas une récompense, c'est un accès." },
        { name: "Lisez le montant d'une approbation", text: "Une approbation sur tout le solde est une clé dans une main étrangère. S'il n'y a pas de montant ou s'il est illimité, vous refusez sans exception." },
        { name: "Lisez la simulation du portefeuille", text: "Si le portefeuille montre une simulation échouée ou un résultat inattendu, le texte du site est du marketing. La transaction est ce qui arrive." },
        { name: "Utilisez un second portefeuille pour les apps étrangères", text: "Un portefeuille séparé avec peu d'argent pour les airdrops, les tests et les apps inconnues transforme une signature erronée en petite perte plutôt qu'en événement." },
        { name: "Agissez dès que vous avez mal signé", text: "Révoquer les approbations, déplacer le reste vers un nouveau portefeuille sur un appareil propre, vérifier les autorités des comptes de tokens et conserver les preuves, dans cet ordre." }
      ]
    },
    toolsHead: "Quatre écrans gratuits pour la sécurité du portefeuille",
    toolsIntro: "AutoCat lit des données publiques : si un token porte une autorité de freeze ou de mint, qui sont les plus gros détenteurs et ce qu'une adresse a fait par le passé.",
    tools: [
      ["Radiographie de portefeuille", "Collez une adresse : soldes, comptes de tokens et si une autorité de freeze peut fermer votre sortie.", "/#scanPanel"],
      ["Fiche des autorités", "Autorité de mint, de freeze et extensions Token-2022 d'un token, avant de le signer dans une app étrangère.", "/#scanPanel"],
      ["Cluster de détenteurs", "Montre quelles adresses ont été financées depuis la même source, utile pour repérer un cluster d'attaquants.", "/#bubblePanel"],
      ["Dev : décodeur Base64", "Pour lire le message d'une transaction ou un payload sans deviner l'encodage.", "/dev/base64-url.html"]
    ],
    faq: [
      ["Un drainer peut-il vider mon portefeuille sans la phrase de récupération ?", "Oui. Sur Solana une signature confirme toutes les instructions d'une transaction, et l'une d'elles peut être une approbation, un changement d'autorité ou un transfert du montant total. Ensuite l'attaquant n'a plus besoin de votre phrase de récupération, parce que l'accès a déjà été accordé dans la transaction."],
      ["Comment reconnaître un site frauduleux avant de connecter ?", "À quatre choses : l'urgence, un lien reçu en message privé plutôt que trouvé par votre propre recherche, une demande de signature pour quelque chose qui n'en a pas besoin, et un avertissement du portefeuille sur un programme inconnu. Qu'il en manque une ne rend pas le site sûr, mais les quatre ensemble sont un non clair."],
      ["Que faire si j'ai déjà signé ?", "D'abord révoquer toutes les approbations de vos comptes de tokens, déplacer le reste vers un nouveau portefeuille créé sur un appareil propre, vérifier les autorités de vos comptes de tokens et conserver la signature de la transaction comme preuve. N'attendez pas une réponse du support du site."],
      ["Une approbation est-elle toujours dangereuse ?", "Non, une approbation est un outil normal des routeurs de DEX et de certaines apps. Ce qui est dangereux, c'est le montant et la durée : une approbation sur tout le solde qui reste jusqu'à révocation est une clé dans une main étrangère. C'est pourquoi révoquer après chaque échange est une bonne habitude."],
      ["Pourquoi me demande-t-on la phrase de récupération si un drainer n'en a pas besoin ?", "Parce que la seconde vague coûte moins cher. Qui a déjà monté une arnaque essaie d'abord la phrase de récupération, puis la signature. Un support d'un fournisseur réel ne demande jamais la phrase de récupération, ni la clé privée, ni un code du portefeuille : c'est la règle la plus stable de tout le secteur."]
    ]
  }

];

module.exports = { GUIDES_INTL_ESFR };
