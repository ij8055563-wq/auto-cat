/* =====================================================================
   German guide batch 2 — the four pages that take /de/ from four to eight.

   The first German batch answered the four questions a German reader
   searches first: rug pull, bundle wallets, honeypot and the holder
   distribution. Those four are the front door. The four pages this file
   writes are the next questions a reader asks once a mint is open on the
   screen — and they are the queries a German-language search actually
   runs, which is why the AdSense RPM in this market makes them worth
   writing properly:

     1. /de/guides/solana-token-check-before-buying.html
        "Solana Token prüfen" — the eight-step order before a buy
     2. /de/guides/what-is-mint-authority.html
        "Mint Authority" — what the field allows, where it is read, what
        a revocation does not fix
     3. /de/guides/solana-lp-burn-vs-lock-check.html
        "LP verbrannt oder gesperrt" — the five-minute liquidity check
     4. /de/guides/solana-wallet-drainer-signatures.html
        "Krypto-Scam erkennen" — the four request types that empty a
        wallet, the routes they arrive by, and the first ten minutes

   Each topic already lives in another market, so every page here is the
   German half of an hreflang pair rather than a German-only invention.

   Same shape as the earlier batches: six or seven sections, a three-line
   TL;DR, a quick-answer card with four lines, a HowTo of six steps, four
   free-tool cards and five FAQ entries. Copy is written in German with
   the informal "du" the rest of the German cluster uses, and the on-chain
   terms (mint authority, freeze authority, LP, transfer hook, slippage)
   stay in English the way a German trader reads them. Free public data
   only, no wallet, no profit promise, no holder count, and a closing
   section on what the check cannot prove.
   ===================================================================== */
"use strict";

const GUIDES_INTL_DE = [

  /* ==================================================================
     DE · 5 — Token vor dem Kauf prüfen (the pre-buy order)
     ================================================================== */
  {
    lang: "de",
    slug: "solana-token-check-before-buying",
    date: "2026-12-10",
    title: "Solana-Token vor dem Kauf prüfen: die 8 Schritte",
    desc: "Die Reihenfolge vor dem Kauf: Mint-Adresse aus dem Pool, beide Authorities, Token-2022-Erweiterungen, der tiefste Pool, Verteilung und Herkunft der Mittel, dann die Verkaufssimulation.",
    keywords: "solana token prüfen, token vor dem kauf prüfen, mint authority, freeze authority, lp verbrannt, pool tiefe, verkauf simulieren, öffentliche daten, ohne wallet",
    eyebrow: "Leitfaden 05 · Die Reihenfolge vor dem Kauf",
    h1: "Solana-Token vor dem Kauf prüfen: die acht Schritte",
    lede: "Zwischen dem Ticker und dem Kaufknopf liegt eine Minute, und die entscheidet. Die acht Prüfungen unten stehen in der Reihenfolge vom billigsten zum teuersten Schritt, und jede beantwortet genau eine Frage — damit du an der richtigen Stelle aufhörst, nicht an der lautesten.",
    badges: ["8 Schritte", "176 Tools · kostenlos", "Öffentliche Daten", "Keine Wallet"],
    tldr: [
      "<b>Eine Token-Prüfung ist kein Zeugnis.</b> Es sind acht getrennte Lesungen — Mint-Adresse, beide Authorities, Liquidität, Verteilung und Ausstieg — und keine ersetzt die andere.",
      "<b>Die Reihenfolge zählt.</b> Lies Mint und Authorities zuerst, denn steht eine davon offen, wiegen alle weiteren Zahlen weniger.",
      "<b>Der letzte Beweis ist klein:</b> wenig kaufen und sofort wieder verkaufen. Scheitert der Verkauf, ist das die Antwort — <a href=\"/#scanPanel\">kostenlose Prüfung ohne Wallet hier</a>."
    ],
    quick: {
      head: "Mit der Mint-Authority anfangen, mit der Verkaufssimulation aufhören",
      lines: [
        "<b>Mint-Adresse</b> aus dem Pool nehmen, in dem der Token wirklich handelt, nie aus einem Kommentar oder einer Gruppe: denselben Ticker gibt es auf mehreren Token.",
        "<b>Mint- und Freeze-Authority</b> sind zwei Unterschriften, die neues Angebot schaffen oder dein Konto einfrieren können; beide stehen im Mint-Konto.",
        "<b>Die Liquidität</b> liest du im tiefsten Pool: ob die LP verbrannt oder gesperrt ist und ob die Tiefe für deine Größe reicht.",
        "<b>Der Ausstieg</b> kommt zuletzt: simuliere deine Größe und mache bei einem Einstieg einen winzigen Hin-und-Zurück-Test. Der Chart beweist nicht, dass du rauskommst."
      ]
    },
    sections: [
      {
        h2: "Warum eine Token-Prüfung kein Score ist",
        blocks: [
          { p: "Jeder Scanner liefert einen Risiko-Score, und der beantwortet genau eine Frage: Hat der Vertrag einen offenen Weg, neues Angebot zu schaffen oder dein Konto einzufrieren. Das ist eine notwendige Prüfung und die am meisten geteilte von allen. Das Problem ist, dass viele dort aufhören und den Score wie ein Attest behandeln." },
          { ul: [
            "<b>Über den Vertrag</b> — ob das Team Angebot drucken, Konten einfrieren oder beim Verkauf eine Gebühr nehmen kann. Das liest der Score.",
            "<b>Über den Markt</b> — wie tief der Pool ist, was der Einstieg kostet und was beim Ausstieg übrig bleibt. Das liest der Score nicht.",
            "<b>Über die Eigentümerschaft</b> — wer das Angebot behalten hat, das nach dem Pool übrig war, und wann diese Adresse gekauft hat. Das liest der Score ebenfalls nicht."
          ] },
          { note: "Ein hoher Score ist nicht falsch. Er beantwortet ein Drittel der Frage, und die anderen zwei Drittel liegen genau dort, wo der Verlust meist passiert: ein flacher Pool und Angebot in wenigen Händen." }
        ]
      },
      {
        h2: "Schritte 1 bis 3: Mint-Adresse und die beiden Authorities",
        blocks: [
          { p: "Fang mit der Adresse an, nicht mit dem Namen. Öffne bei DexScreener oder GeckoTerminal den Pool, in dem der Token wirklich handelt, und kopiere den Mint von dort. Eine Adresse aus einem Kommentar, aus einer Telegram-Gruppe oder aus einer Namenssuche kann zu einem anderen Token mit demselben Ticker gehören." },
          { table: {
            head: ["Was du liest", "Wo", "Worauf du achtest"],
            rows: [
              ["Mint-Adresse", "Pool-Seite bei DexScreener oder GeckoTerminal", "überall dieselbe Adresse"],
              ["Mint-Authority", "Mint-Konto im Explorer oder RugCheck-Panel", "leer (widerrufen) oder eine Adresse"],
              ["Freeze-Authority", "Dasselbe Mint-Konto", "leer — sonst rechne mit einem eingefrorenen Konto"],
              ["Token-2022-Erweiterungen", "Erweiterungsliste des Mints", "Transfer Hook, Transfer Fee, Permanent Delegate"]
            ]
          } },
          { p: "Steht eine dieser Authorities noch offen, ist das Restrisiko groß und die folgenden Schritte wiegen weniger: Das Team kann Angebot drucken, bevor du verkaufst, oder dein Konto mitten im Absturz einfrieren. Bei einem Token-2022-Mint kommen über die Erweiterungsliste noch drei Wege dazu, die einen Verkauf auch ohne Freeze-Authority blockieren." },
          { p: "Was die Mint-Authority allein bewirkt und was ein Widerruf nicht ändert, steht getrennt im <a href=\"/de/guides/what-is-mint-authority.html\">Leitfaden zur Mint-Authority</a>." }
        ]
      },
      {
        h2: "Schritte 4 und 5: Liquidität und Pooltiefe",
        blocks: [
          { p: "Gibt es mehrere Pools, zählt der tiefste. Es ist üblich, dass die LP nur im kleinen Pool verbrannt ist, während das echte Volumen in dem Pool läuft, dessen Liquidität in einer privaten Wallet liegt." },
          { ul: [
            "<b>Verbrannt (Burn)</b> — die LP-Token gingen an eine Adresse, deren Schlüssel niemand hat, also kann der Pool nicht mehr abgezogen werden. Das ist das stärkste Versprechen, das es gibt.",
            "<b>Gesperrt (Lock)</b> — ein Programm hält die LP und gibt sie zu einem Datum zurück. Das Datum und die Möglichkeit, früher zu öffnen, sind die ganze Geschichte.",
            "<b>Private Wallet</b> — keine Zusage: Der Pool kann in einer Transaktion verschwinden."
          ] },
          { p: "Lies auch die Mint-Authority des LP-Tokens selbst. Ist das LP-Angebot verbrannt und auf null, die Authority aber noch offen, lässt sich neues LP drucken und der Pool neu zusammensetzen. Ein Burn, der erneut geprägt werden kann, ist kein Burn. Den Weg dorthin zeigt <a href=\"/de/guides/solana-lp-burn-vs-lock-check.html\">LP verbrannt oder gesperrt</a>." },
          { fine: "Vergleiche die Pooltiefe mit deiner Position, nicht mit dem Kurs. Eine Wallet mit fünf Prozent des Angebots und ein Pool von dreißigtausend Dollar sind ein großer Verkauf; dieselbe Menge in einem Pool von fünfhunderttausend Dollar wird ohne Schrecken aufgenommen." }
        ]
      },
      {
        h2: "Schritte 6 und 7: Verteilung des Angebots und Herkunft der Mittel",
        blocks: [
          { p: "Wallets zu zählen misst keine Sicherheit. Dieselbe Position kann auf Dutzende Adressen verteilt sein, wodurch die Liste breit wirkt, während das Angebot in einer Hand bleibt. Zieh die Pool-Adressen ab, schau auf den Anteil der größten Wallets und danach darauf, was bei denen übrig ist, die im ersten Slot gekauft haben." },
          { p: "Wallets, die aus derselben Quelle finanziert wurden, ähnliche Beträge gekauft haben und im selben Slot eingestiegen sind, sind eine Hand. Die Cluster-Karte zeigt das schneller als die Tabelle, und die Summe ist meist deutlich größer als der größte sichtbare Halter." },
          { ul: [
            "<b>Die Summe der größten Wallets</b> über einem Viertel des Angebots heißt: Wer den Verkaufsknopf drückt, setzt den Preis.",
            "<b>Dieselbe Herkunft der Mittel</b> gruppiert Wallets zu einer Hand; die Methode steht im <a href=\"/de/guides/solana-bundle-wallet-check.html\">Leitfaden zu Bundle-Wallets</a>.",
            "<b>Der Stand des Erstellers</b> ist das ehrlichste Signal: Hat er die Token noch, hat er noch nicht verkauft."
          ] },
          { note: "Halten zwei Adressen einen großen Anteil und wurden beide aus derselben Quelle finanziert, frag nicht, wie viele Wallets in der Liste stehen — frag, wie viel diese beiden verkaufen werden." }
        ]
      },
      {
        h2: "Schritt 8: Verkaufssimulation und Hin-und-Zurück",
        blocks: [
          { p: "Der härteste Schlag eines problematischen Tokens ist nicht der Kurs, sondern der Ausstieg. Es gibt Token, die man ohne Mühe kauft und nicht verkauft. Dort bedeutet der Kurs im Chart nichts." },
          { ol: [
            "Lass die Verkaufssimulation in der Größe deiner Position im tiefsten Pool laufen.",
            "Vergleiche das Ergebnis mit dem Kurs. Ist der Unterschied gewaltig, existiert der Ausstieg schon nicht mehr.",
            "Wenn du trotzdem einsteigen willst: kleinen Betrag kaufen und sofort verkaufen; scheitert der Verkauf, lies den Fehler, bevor du irgendetwas erhöhst.",
            "Notiere das Ergebnis: Einstiegskosten, Ausstiegskosten und die Differenz. Das ist der Preis deines Tickets, nicht der Verlust."
          ] },
          { warn: "Ein Token, dessen Verkaufssimulation schon vor dem Kauf scheitert, wird nicht gekauft, so gut der Chart auch aussieht. Der Fehlschlag ist die Antwort." }
        ]
      },
      {
        h2: "Fünf Signale außerhalb der acht Schritte",
        blocks: [
          { p: "Die acht Schritte lesen die Blockchain. Außerhalb von ihr gibt es Signale, die die Prüfung besser aussehen lassen, als sie ist." },
          { ul: [
            "<b>Das Siegel „renounced\" und ein Audit</b> — ein Bericht, dessen Link nicht öffnet, existiert nicht; behandle ihn als Marketing.",
            "<b>Bezahlter Schub auf einer Kursseite</b> — das ist Anzeige, keine Bewertung.",
            "<b>Gerede vom „Community Takeover\" im Chat</b>, während dieselbe alte Hand das große Angebot hält.",
            "<b>Sauberer Anstieg ohne Volumen in einem flachen Pool</b> — der ist leicht gezeichnet und leicht wieder gelöscht.",
            "<b>Derselbe Ticker in verschiedenen Links</b> — prüfe die Mint-Adresse, bevor du irgendetwas einfügst."
          ] },
          { fine: "Eine Angewohnheit, die mehr Geld spart als jedes Tool: die Mint-Adresse einfügen und den Token niemals über den Namen suchen." }
        ]
      },
      {
        h2: "Was diese Prüfung nicht beweist",
        blocks: [
          { p: "Auch mit widerrufenen Authorities und verbranntem LP gibt es keine Zusage, dass der Kurs steigt. Die Prüfung verkleinert nur die Wege, auf denen das Team dir direkt Geld nehmen kann; Nachfrage ist etwas anderes." },
          { p: "Zusagen außerhalb der Blockchain erscheinen ebenfalls nicht: ein Listing-Plan, eine Absprache mit einem Market Maker, die Absicht einer großen Wallet. Nichts davon steht on-chain, und kein Tool liest Absicht." },
          { warn: "Die Prüfung ist ein Foto von einer Minute. Die Authority kann heute Abend aufgegeben und das große Angebot morgen früh verkauft werden. Lies erneut, bevor du die Position erhöhst — nicht nur vor dem ersten Kauf." }
        ]
      }
    ],
    howto: {
      name: "Die Fünf-Minuten-Prüfung vor dem Kauf",
      description: "Von der Mint-Adresse bis zur Verkaufssimulation, alles mit kostenlosen öffentlichen Daten und ohne Wallet-Verbindung.",
      totalTime: "PT5M",
      supply: "Die Mint-Adresse",
      steps: [
        { name: "Mint-Adresse im Pool kopieren", text: "Öffne den Pool bei DexScreener oder GeckoTerminal und kopiere den Mint von dort. Nutze keine Adresse aus einem Kommentar, einer Gruppe oder einer Namenssuche." },
        { name: "Beide Authorities des Mints lesen", text: "Prüfe, ob Mint- und Freeze-Authority leer sind. Steht eine davon offen, ist das Restrisiko groß und der Rest der Prüfung wiegt weniger." },
        { name: "Erweiterungen des Token-2022 auflisten", text: "Ist der Mint Token-2022, öffne die Erweiterungsliste: Transfer Hook, Transfer Fee, Permanent Delegate und der Standardzustand der Konten können den Verkauf blockieren." },
        { name: "Tiefsten Pool und LP-Status finden", text: "Nimm den Pool mit der meisten Liquidität. Vergleiche das LP-Angebot mit dem Stand der Burn-Adresse oder lies das Datum der Sperre, wenn gesperrt ist." },
        { name: "Verteilung und Herkunft der Mittel lesen", text: "Zieh den Pool vom Angebot ab, schau auf den Anteil der größten Wallets und danach auf das, was im ersten Slot gekauft wurde. Gruppiere die Wallets nach der Adresse, die die erste Gebühr gezahlt hat." },
        { name: "Deinen Verkauf simulieren", text: "Lass den Verkauf deiner Größe im tiefsten Pool laufen und lies Durchschnitt und Kosten. Liegt die Zahl weit unter dem Kurs, existiert der Ausstieg nicht mehr." }
      ]
    },
    toolsHead: "Vier kostenlose Bildschirme für diese Reihenfolge",
    toolsIntro: "Ohne Wallet und ohne Anmeldung zeigt AutoCat auf einem Bildschirm dieselben öffentlichen Daten, die du im Explorer von Hand liest.",
    tools: [
      ["Token-Scanner", "Mint einfügen: Mint- und Freeze-Authority, LP-Status, Halterkonzentration und Vertrags-Score auf einem Bildschirm.", "/#scanPanel"],
      ["Bundle-Röntgen", "Gruppiert die Käufer des ersten Slots nach Herkunft der Mittel und summiert, was sie noch halten.", "/#bubblePanel"],
      ["Verkaufs-Impact", "Der Durchschnitt, den deine Position gerade in diesem Pool bekäme, samt den Kosten der Transaktion.", "/#whale-cluster"],
      ["289 gelesene Scans", "Echte Beispiele guter und schlechter Berichte, damit du erkennst, wie ein normaler Wert aussieht.", "/scan/"]
    ],
    faq: [
      ["Muss ich eine Wallet verbinden, um einen Token zu prüfen?", "Nein. Alle Prüfungen oben lesen öffentliche Daten und verlangen weder Wallet noch Signatur oder Anmeldung. Du fügst die Mint-Adresse ein, und in deinem Konto kann sich nichts bewegen, weil keine Verbindung dorthin entsteht."],
      ["Wie lange dauert die vollständige Prüfung?", "Mit einem einfachen Pool und einem Mint passen die acht Schritte meist in fünf Minuten. Die meiste Zeit liegen bei der Verkaufssimulation und beim kleinen Hin-und-Zurück-Test, weil diese beiden echte Transaktionen brauchen."],
      ["Heißt ein hoher Risiko-Score, dass der Token sicher ist?", "Nein. Der Score liest den Vertrag — Authorities und einige Risikosignale — und nicht die Tiefe des Pools, die Konzentration des Angebots oder die Absicht der großen Position. Ein Token mit hohem Score in einem flachen Pool kann bei einem einzigen Verkauf viel Wert verlieren."],
      ["Warum die Adresse aus dem Pool nehmen und nicht über den Namen des Tokens?", "Weil Name und Ticker unbegrenzt wiederverwendet werden können. Zwei verschiedene Token können denselben Ticker tragen, und was in Kommentaren kreist, ist meist der neuere und flachere. Die Adresse von der Pool-Seite garantiert, dass du den Token siehst, der wirklich handelt."],
      ["Was tun, wenn die Verkaufssimulation scheitert?", "Lies zuerst den Fehler. Kommt er von einem Transfer Hook oder einer Transfergebühr des Token-2022, ist der Ausstieg konstruktiv gesperrt; ist es Slippage, hat sich der Kurs bewegt und es ist kein Honeypot. In beiden Fällen: nicht kaufen, um es herauszufinden."]
    ]
  },

  /* ==================================================================
     DE · 6 — Was die Mint-Authority ist
     ================================================================== */
  {
    lang: "de",
    slug: "what-is-mint-authority",
    date: "2026-12-10",
    title: "Mint Authority: wer neue Token prägen kann",
    desc: "Die Mint-Authority ist die Adresse, die neues Angebot eines Solana-Tokens erzeugen darf. Wo das Feld steht, drei Zustände, die auf dem Bildschirm verwechselt werden, und was ein Widerruf nicht löst.",
    keywords: "mint authority, was ist mint authority, mint authority prüfen, widerrufen, freeze authority, token angebot solana, solana token prüfen",
    eyebrow: "Leitfaden 06 · Das erste Feld",
    h1: "Was die Mint-Authority ist, und warum sie vor allem anderen kommt",
    lede: "Die Mint-Authority ist eine einzige Adresse mit dem Recht, neues Angebot eines Tokens zu erzeugen. Solange sie existiert, kann sich das, was du heute hältst, morgen ändern, ohne dass irgendwo ein Verkauf im Markt war. Deshalb wird dieses Feld vor dem Chart, vor der Liquidität und vor der Halterzahl gelesen.",
    badges: ["1 Feld", "176 Tools · kostenlos", "Öffentliche Daten", "Keine Wallet"],
    tldr: [
      "<b>Die Mint-Authority</b> ist die Adresse, die die Anweisung zum Prägen (mintTo) unterschreibt. Ist sie leer, ist das Angebot fest; ist sie gesetzt, kann es jederzeit wachsen.",
      "<b>Der Zustand steht im Mint-Konto</b>, nicht auf dem Siegel eines Launchpads und nicht auf der Projektseite.",
      "<b>Ein Widerruf schließt einen Weg</b>: große Wallet, LP ohne Sperre, Freeze-Authority und Token-2022-Erweiterungen bleiben, wie sie waren — <a href=\"/#scanPanel\">kostenlose Prüfung ohne Wallet hier</a>."
    ],
    quick: {
      head: "Ein Feld des Mint-Kontos, das mehrere Fragen beantwortet",
      lines: [
        "<b>Leer</b> heißt, niemand kann mehr prägen; das Angebot, das heute existiert, ist das Angebot für immer.",
        "<b>Gesetzt</b> heißt, wer diesen Schlüssel hat, kann das Angebot erhöhen, wann er will — auch bei verbranntem LP.",
        "<b>Keine Kurszusage</b>: Das Angebot kann verkauft werden, der Pool bleibt flach und die Nachfrage ändert sich nicht von selbst.",
        "<b>Lies auch den Mint des LP</b>, denn dieselbe Authority auf einem LP-Token verändert Zusammensetzung und Liquidität des Pools."
      ]
    },
    sections: [
      {
        h2: "Definition: eine Adresse, eine Berechtigung",
        blocks: [
          { p: "Jeder SPL-Token hat ein Mint-Konto. Darin stehen drei wichtige Dinge: das Umlaufangebot, die Zahl der Nachkommastellen und zwei optionale Adressen — die Mint-Authority und die Freeze-Authority. Die Mint-Authority ist die einzige Adresse, die die Anweisung mintTo unterschreiben kann, also neues Angebot erzeugen." },
          { p: "Ist dieses Feld leer, kann kein Schlüssel das Angebot erhöhen. Das Angebot ist geschlossen: Was heute zirkuliert, ist für immer das Gesamtangebot — es sei denn, jemand verbrennt Token aus eigenem Antrieb." },
          { note: "Verwechsle das nicht mit dem Eigentümer des Mint-Kontos. Der Owner des Mints ist das SPL-Token-Programm, nicht das Team. Wer entscheidet, ob das Angebot wächst, ist die Mint-Authority, nicht der Owner des Kontos." }
        ]
      },
      {
        h2: "Warum das die erste Zahl ist, die du liest",
        blocks: [
          { p: "Neues Angebot zu schaffen heißt, deinen Anteil zu verwässern. Bei einem Token mit einer Milliarde Einheiten senkt das Prägen weiterer hundert Millionen den Wert jedes Prozentpunkts, den du hältst, um rund neun Prozent, ohne dass sich der Kurs bewegt. Das ist Arithmetik, keine Meinung." },
          { p: "Der Weg ist direkt: prägen, im Pool verkaufen, den Kurs drücken. Dafür braucht niemand eine Erlaubnis, der Vertrag muss nicht geändert werden, und wer gekauft hat, kann es nicht verhindern. Solange diese Authority lebt, wiegen deshalb die anderen Prüfungen weniger." },
          { warn: "„Die LP ist verbrannt\" ist keine Antwort auf die Frage nach der Mint-Authority. Die LP schließt die Liquidität; die Mint-Authority ändert das Angebot. Zwei verschiedene Wege, die im selben Verlust enden." }
        ]
      },
      {
        h2: "So liest du das Feld im Explorer",
        blocks: [
          { p: "Füge die Mint-Adresse bei Solscan oder im Solana Explorer ein und öffne den Mint-Bereich. Zwei Zeilen sind zu suchen: Mint Authority und Freeze Authority. Viele Explorer zeigen den leeren Wert als Gedankenstrich, „null\" oder „disabled\"." },
          { table: {
            head: ["Was steht da", "Was es bedeutet", "Was jetzt zu tun ist"],
            rows: [
              ["Authority leer oder null", "niemand kann prägen", "weiter zu Liquidität und Verteilung"],
              ["Eine Wallet-Adresse", "ein Schlüssel kann das Angebot jederzeit erhöhen", "das Angebot nicht als fest behandeln; kleiner werden oder raus"],
              ["Ein Programm oder eine PDA", "prägen ja, aber nach den Regeln des Programms", "das Programm lesen, nicht nur den Namen"],
              ["Freeze-Authority lebt", "dein Konto kann beim Verkauf eingefroren werden", "eigenes Risiko, oft das schlimmere"]
            ]
          } },
          { p: "Ein zweiter Ort zum Gegenlesen ist die Historie des Mints. Ist das Angebot nach dem Launch und vor dem Widerruf gestiegen, hat jemand geprägt — und interessant ist, wohin diese Token geflossen sind." }
        ]
      },
      {
        h2: "Drei Zustände, die auf dem Bildschirm verwechselt werden",
        blocks: [
          { p: "In der Praxis kommt fast jeder Lesefehler aus einem dieser drei Fälle, und alle drei erscheinen auf Projektseiten und in Launch-Videos, als wären sie dasselbe." },
          { ul: [
            "<b>Das „renounced\"-Siegel des Launchpads</b> — es spricht von der Authority des Launchpads über den Token, den es erzeugt hat, nicht zwingend von deinem Mint. Das Dokument ist das Mint-Konto.",
            "<b>Die Authority ist ein Programm</b> — eine Programm-Adresse oder eine PDA kann ebenfalls prägen. Das kann ein ehrlicher Ausgabevertrag sein, aber die Macht existiert und hängt am Code.",
            "<b>Mint widerrufen neben lebender Freeze-Authority</b> — das Angebot ist fest und dein Konto kann trotzdem eingefroren werden. Eine richtige Lesung deckt die andere nicht ab."
          ] },
          { note: "Wenn zwei Quellen sich widersprechen, gewinnt das Mint-Konto. Siegel, Website und Post sind Aussagen; das Feld im Mint ist der Zustand." }
        ]
      },
      {
        h2: "Was ein Widerruf nicht löst",
        blocks: [
          { p: "Der Widerruf der Mint-Authority ist eine echte Verbesserung und trotzdem nur ein Feld. Der Token kann danach immer noch auf fünf anderen Wegen gegen dich laufen, und die liest man getrennt." },
          { ul: [
            "<b>Freeze-Authority</b> — sie friert dein Konto ein, und du kannst nicht verkaufen. Sie wird oft neben dem widerrufenen Mint vergessen.",
            "<b>Permanent Delegate (Token-2022)</b> — ein Dauerbevollmächtigter kann die Token jedes Halters übertragen oder verbrennen. Er braucht deine Unterschrift nie.",
            "<b>Transfer Hook und Transfer Fee</b> — ein Programm kann ausgehende Transfers ablehnen oder einen Teil des Verkaufs als Gebühr nehmen.",
            "<b>Angebot in einer Hand</b> — ein widerrufener Mint mit achtzig Prozent bei einer Adresse ist weiterhin ein Token, dessen Kurs diese eine Adresse macht.",
            "<b>LP ohne Sperre</b> — ein Pool, den der Eigentümer abziehen kann, ist ein Ausstieg, der jederzeit schließt."
          ] },
          { p: "Der Widerruf beantwortet also genau eine Frage: Kann noch neues Angebot entstehen. Alles andere bleibt offen und wird im <a href=\"/de/guides/solana-token-check-before-buying.html\">Leitfaden zur Prüfung vor dem Kauf</a> in der richtigen Reihenfolge gelesen." }
        ]
      },
      {
        h2: "Was diese Lesung nicht beweist",
        blocks: [
          { p: "Ein widerrufener Mint sagt nicht, dass der Token etwas wert ist. Er sagt nur, dass das Angebot nicht mehr wachsen kann. Nachfrage, Team, Produkt und Markt sind andere Fragen, und keine davon steht in diesem Feld." },
          { p: "Sie sagt auch nichts über die Absicht. Ein Team kann die Authority freiwillig aufgeben und später über ein neues Token mit gleichem Namen weiterarbeiten. Die Adresse bleibt die einzige Identität." },
          { warn: "Lies das Feld erneut, bevor du die Position erhöhst. Ein Zustand von heute Morgen ist ein Foto; der Mint kann zwischen zwei Blocks anders aussehen, wenn eine Authority übertragen wird." }
        ]
      }
    ],
    howto: {
      name: "Die Mint-Authority in drei Minuten lesen",
      description: "Mint-Adresse im Explorer öffnen, beide Authority-Felder prüfen und den Zustand richtig einordnen — kostenlos, ohne Wallet.",
      totalTime: "PT3M",
      supply: "Die Mint-Adresse",
      steps: [
        { name: "Mint-Adresse aus dem Pool kopieren", text: "Nimm die Adresse von der Pool-Seite bei DexScreener oder GeckoTerminal, damit du wirklich den handelnden Token liest und nicht einen Namensvetter." },
        { name: "Mint-Konto im Explorer öffnen", text: "Solscan oder Solana Explorer, Adresse einfügen, Mint-Bereich öffnen. Dort stehen Umlaufangebot, Nachkommastellen und die beiden Authority-Felder." },
        { name: "Mint Authority ablesen", text: "Leer, null oder ein Gedankenstrich heißt: niemand kann prägen. Steht eine Wallet-Adresse, kann der Inhaber dieses Schlüssels das Angebot jederzeit erhöhen." },
        { name: "Freeze Authority getrennt prüfen", text: "Ein leeres Feld heißt, niemand kann dein Konto einfrieren. Ist es gesetzt, ist der Verkauf jederzeit blockierbar, unabhängig von der Mint-Authority." },
        { name: "Die Historie des Angebots ansehen", text: "Steigt das Angebot nach dem Launch, wurde geprägt. Verfolge, wohin diese Token gingen, bevor du den Widerruf als beruhigend liest." },
        { name: "Bei Token-2022 die Erweiterungen prüfen", text: "Permanent Delegate, Transfer Hook und Transfer Fee können den Verkauf sperren oder besteuern, auch wenn beide Authorities leer sind." }
      ]
    },
    toolsHead: "Vier kostenlose Bildschirme für dieses Feld",
    toolsIntro: "AutoCat liest dasselbe Mint-Konto und zeigt beide Authorities, die Erweiterungen und den LP-Status auf einem Bildschirm.",
    tools: [
      ["Authority-Karte", "Mint- und Freeze-Authority des eingefügten Mints, mit Token-2022-Erweiterungen im selben Panel.", "/#scanPanel"],
      ["Risiko-Score", "Ein Wert von 0 bis 100 mit einem Satz Begründung, der die Authorities zuerst nennt.", "/#scanPanel"],
      ["LP-Status", "Ob die LP verbrannt oder gesperrt ist und wer die Mint-Authority des LP-Tokens hält.", "/#whale-cluster"],
      ["Glossar: Mint Authority", "Die Definition, die drei Zustände und die Grenzen auf einer Seite, zum Nachschlagen.", "/glossary/mint-authority.html"]
    ],
    faq: [
      ["Was bedeutet es, wenn die Mint-Authority leer ist?", "Dann kann keine Adresse mehr neues Angebot erzeugen: Das heute zirkulierende Angebot ist das Gesamtangebot für immer, abgesehen von Token, die jemand selbst verbrennt. Das ist eine gute Nachricht für die Verwässerung und noch keine Aussage über den Wert des Tokens."],
      ["Kann die Mint-Authority nach dem Widerruf zurückkommen?", "Nein, ein widerrufenes Feld ist leer und lässt sich nicht erneut setzen — das ist der Sinn des Widerrufs. Was zurückkommen kann, ist ein neuer Token mit demselben Namen und Ticker auf einer anderen Mint-Adresse, deshalb ist die Adresse die einzige Identität."],
      ["Warum reicht ein widerrufener Mint nicht als Sicherheitszeichen?", "Weil vier weitere Wege offen bleiben: eine lebende Freeze-Authority, ein Permanent Delegate im Token-2022, ein Transfer Hook oder eine Transfergebühr, und ein Angebot in einer Hand. Jeder davon kann dir beim Ausstieg oder beim Kurs schaden, ohne dass neues Angebot entsteht."],
      ["Wo lese ich die Authority, wenn der Explorer etwas anderes zeigt als die Projektseite?", "Das Mint-Konto im Explorer ist das Dokument. Eine Projektseite, ein Siegel oder ein Post ist eine Aussage über den Zustand von gestern. Wenn beide abweichen, gilt das Feld im Mint, und du liest es am besten erneut direkt vor der Entscheidung."],
      ["Was ist der Unterschied zwischen Mint-Authority und Freeze-Authority?", "Die Mint-Authority erzeugt neues Angebot und verwässert deinen Anteil. Die Freeze-Authority friert dein Token-Konto ein und verhindert den Verkauf. Die erste Frage betrifft den Wert, die zweite den Ausstieg, und beide Felder stehen im selben Mint-Konto."]
    ]
  },

  /* ==================================================================
     DE · 7 — LP verbrannt oder gesperrt
     ================================================================== */
  {
    lang: "de",
    slug: "solana-lp-burn-vs-lock-check",
    date: "2026-12-10",
    title: "LP verbrannt oder gesperrt? Liquidität prüfen",
    desc: "Verbrannt ist Angebot an eine Adresse ohne Schlüssel, gesperrt ist ein Versprechen mit Datum. Wie du LP-Angebot, Burn-Adresse, die Mint-Authority des LP und das Sperrdatum in fünf Minuten liest.",
    keywords: "lp verbrannt, lp gesperrt, lp lock prüfen, liquidität solana, pool tiefe, lp mint authority, rug pull, solana token prüfen",
    eyebrow: "Leitfaden 07 · Liquidität",
    h1: "LP verbrannt oder gesperrt: wie du die Liquidität eines Pools prüfst",
    lede: "Die LP ist der Schlüssel zum Pool. Wer sie hält, kann die Liquidität abziehen und den Handel in einer Transaktion beenden. Ob sie verbrannt oder nur gesperrt ist, ist der Unterschied zwischen einem Versprechen ohne Rückweg und einem Versprechen mit Ablaufdatum — und der Unterschied wird auf dem Bildschirm oft verwechselt.",
    badges: ["1 Pool", "176 Tools · kostenlos", "Öffentliche Daten", "Keine Wallet"],
    tldr: [
      "<b>Verbrannt</b> heißt: Die LP-Token liegen auf einer Adresse, deren Schlüssel niemand hat. Der Pool lässt sich nicht mehr abziehen, und das ist die stärkste Zusage im Markt.",
      "<b>Gesperrt</b> heißt: Ein Programm hält die LP bis zu einem Datum. Das Datum, die Höhe und die Möglichkeit, früher zu öffnen, sind die ganze Geschichte.",
      "<b>Prüfe zusätzlich die Mint-Authority des LP-Tokens</b>, denn verbranntes Angebot mit offener Authority lässt sich neu prägen — <a href=\"/#scanPanel\">kostenlose Prüfung ohne Wallet hier</a>."
    ],
    quick: {
      head: "Erst der tiefste Pool, dann der Zustand der LP, dann die Authority des LP",
      lines: [
        "<b>Der tiefste Pool zählt</b>, nicht der, dessen LP am besten aussieht: Volumen und Liquidität liegen oft in einem anderen Pool als dem beworbenen.",
        "<b>Vergleiche das LP-Angebot mit dem Stand der Burn-Adresse</b>, statt einem Badge auf der Projektseite zu glauben.",
        "<b>Bei einer Sperre liest du das Datum und die Höhe</b>: Eine Sperre über zehn Prozent der LP ist keine Sperre des Pools.",
        "<b>Die Mint-Authority des LP-Tokens</b> entscheidet, ob ein „Burn\" morgen neu geprägt werden kann."
      ]
    },
    sections: [
      {
        h2: "Was die LP überhaupt ist",
        blocks: [
          { p: "In einem AMM-Pool legt jemand zwei Seiten eines Paares ein — etwa Token und SOL — und bekommt dafür LP-Token. Diese LP-Token sind der Anspruch auf den Pool. Wer sie hält, kann sie einlösen und beide Seiten wieder herausnehmen; genau das ist ein Liquidity Pull." },
          { p: "Deshalb ist die Frage nicht, ob ein Pool existiert, sondern wer den Anspruch auf ihn hält und unter welchen Bedingungen. Ein Pool mit einer Million Dollar Tiefe, dessen LP in einer privaten Wallet liegt, ist ein Pool, der jederzeit verschwinden kann." },
          { note: "Ein Rug Pull über die Liquidität braucht keinen einzigen Verkauf. Es genügt, die LP einzulösen, und der Chart fällt auf null, während das Angebot des Tokens unverändert bleibt." }
        ]
      },
      {
        h2: "Verbrannt, gesperrt, privat: die drei Zustände",
        blocks: [
          { p: "Auf Solana gibt es drei Zustände, und zwei davon werden regelmäßig als „sicher\" verkauft, obwohl nur einer es ist." },
          { table: {
            head: ["Zustand", "Was technisch passiert", "Was es wirklich zusagt"],
            rows: [
              ["Verbrannt", "LP-Token an eine Adresse ohne Schlüssel gesendet", "Der Pool kann nicht mehr abgezogen werden"],
              ["Gesperrt", "LP-Token liegen in einem Programm mit Freigabedatum", "Bis zum Datum keine Abhebung — wenn Höhe und Programm stimmen"],
              ["Private Wallet", "LP-Token liegen bei einer Adresse mit Schlüssel", "Nichts: der Pool kann in einer Transaktion weg sein"],
              ["Teilweise verbrannt", "nur ein Teil der LP ging an die Burn-Adresse", "Der Rest bleibt abziehbar; der Pool ist nur halb geschützt"]
            ]
          } },
          { p: "„Teilweise verbrannt\" ist der häufigste Fall, der übersehen wird. Die Projektseite zeigt 100 Prozent, weil sie den verbrannten Anteil am eigenen Bestand rechnet, während ein zweiter Bestand in einer Wallet liegt. Rechne immer gegen das Gesamtangebot der LP, nicht gegen das, was das Team als „unsere LP\" bezeichnet." }
        ]
      },
      {
        h2: "Die fünf Minuten: wo du was liest",
        blocks: [
          { p: "Du brauchst dafür kein Konto und keine Wallet. Vier Adressen und ein Datum reichen." },
          { ol: [
            "Öffne den Pool auf DexScreener oder GeckoTerminal und suche den Pool mit der größten Liquidität, nicht den mit dem meisten Volumen von heute.",
            "Öffne die LP-Mint-Adresse im Explorer. Dort steht das Gesamtangebot der LP-Token.",
            "Lies die Mint-Authority des LP-Tokens: Ist sie leer, kann die LP-Menge nicht wachsen; ist sie gesetzt, kann neues LP entstehen und der Pool neu zusammengesetzt werden.",
            "Öffne die größten LP-Halter. Eine Adresse ohne Schlüssel (die Burn-Adresse des Programms) heißt verbrannt; ein Lock-Programm mit Datum heißt gesperrt; eine Wallet heißt privat.",
            "Vergleiche den Anteil der Burn-Adresse mit dem Gesamtangebot der LP. Erst dieser Vergleich sagt dir, wie viel des Pools wirklich geschützt ist."
          ] },
          { warn: "Eine gesperrte LP, deren Sperrprogramm eine Upgrade-Authority hat, ist eine Zusage mit einem Hintertürchen. Prüfe, wer das Programm ändern kann, bevor du die Sperre als Zustand liest." }
        ]
      },
      {
        h2: "Der Badge, der einen anderen Pool meint",
        blocks: [
          { p: "Es ist üblich, dass die verbrannte LP zu einem kleinen Pool gehört, während der Handel in einem zweiten Pool läuft, den dasselbe Team später eröffnet hat. Der Badge ist dann nicht falsch, er beantwortet nur eine andere Frage." },
          { ul: [
            "<b>Prüfe das Paar</b>: Der beworbene Pool kann Token/SOL sein, der Handel läuft in Token/USDC.",
            "<b>Prüfe das Alter</b>: Ein Pool von vor drei Tagen ist oft der beworbene, der ältere trägt das Volumen.",
            "<b>Prüfe die Tiefe</b>: Ein Pool mit zwanzigtausend Dollar Tiefe kann keinen Verkauf deiner Größe aufnehmen, egal wie die LP aussieht.",
            "<b>Prüfe die Authority je Pool</b>: Jeder Pool hat sein eigenes LP-Token mit eigener Mint-Authority."
          ] },
          { fine: "Eine gute Reihenfolge, die Zeit spart: erst der tiefste Pool, dann dessen LP-Zustand, dann der Rest. Alles andere sind Fußnoten." }
        ]
      },
      {
        h2: "Was eine verbrannte LP nicht beweist",
        blocks: [
          { p: "Eine verbrannte LP schließt einen Weg — den Abzug der Liquidität — und keinen zweiten. Der Token kann weiterhin eine Freeze-Authority, einen Transfer Hook oder eine Transfergebühr tragen, und das Angebot kann in einer Hand liegen." },
          { p: "Sie sagt auch nichts über den Kurs. Ein Pool, der nicht abgezogen werden kann, kann trotzdem um neunzig Prozent fallen, wenn eine große Wallet verkauft. Der Schutz gilt der Liquidität, nicht dem Wert." },
          { warn: "Und sie ist ein Zustand von jetzt. Bei einem Token-2022-Paar kann ein Transfer Hook den Verkauf später teurer machen, ohne dass sich an der LP etwas ändert. Die LP ist ein Feld in einer Prüfung, nicht die Prüfung." }
        ]
      }
    ],
    howto: {
      name: "Liquidität in fünf Minuten prüfen",
      description: "Vom tiefsten Pool über das LP-Angebot bis zur Burn-Adresse und zur Mint-Authority des LP — alles mit öffentlichen Daten.",
      totalTime: "PT5M",
      supply: "Die Mint-Adresse des Tokens",
      steps: [
        { name: "Den tiefsten Pool finden", text: "Öffne den Token bei DexScreener oder GeckoTerminal und nimm den Pool mit der größten Liquidität. Mehrere Pools sind normal; der tiefste trägt den Handel." },
        { name: "Die LP-Mint-Adresse öffnen", text: "Jeder Pool hat ein eigenes LP-Token. Öffne es im Explorer und lies das Gesamtangebot; gegen diese Zahl rechnest du später jeden Anteil." },
        { name: "Die Mint-Authority des LP lesen", text: "Ist sie leer, kann die LP-Menge nicht wachsen. Ist sie gesetzt, kann neues LP geprägt und der Pool neu zusammengesetzt werden, selbst wenn das alte verbrannt ist." },
        { name: "Die größten LP-Halter prüfen", text: "Eine Adresse ohne Schlüssel heißt verbrannt, ein Lock-Programm mit Datum heißt gesperrt, eine Wallet heißt privat. Bei einer Sperre liest du Datum und Höhe." },
        { name: "Anteil gegen Gesamtangebot rechnen", text: "Vergleiche den Bestand der Burn-Adresse mit dem Gesamtangebot der LP. Sechzig Prozent verbrannt heißt: vierzig Prozent des Pools bleiben abziehbar." },
        { name: "Die Tiefe gegen deine Größe stellen", text: "Prüfe, welchen Anteil dein Verkauf an der Tiefe ausmacht. Über fünf Prozent wird der Verkauf selbst zum Kursbeweger, unabhängig von der LP." }
      ]
    },
    toolsHead: "Vier kostenlose Bildschirme für die Liquidität",
    toolsIntro: "Dieselben Adressen, die du im Explorer suchst, stehen bei AutoCat in einem Panel — ohne Wallet, ohne Konto.",
    tools: [
      ["LP-Panel", "LP-Angebot, Burn-Adresse, Sperrdatum und die Mint-Authority des LP in einer Ansicht.", "/#scanPanel"],
      ["Tiefen-Leiter", "Wie viel dein Verkauf in diesem Pool bewegt, in Prozent und in Dollar.", "/#whale-cluster"],
      ["Pool-Vergleich", "Alle Pools eines Mints mit Tiefe und Volumen, damit du den richtigen liest.", "/scan/"],
      ["Glossar: LP Lock", "Verbrannt, gesperrt und privat, mit den Feldern zum Nachlesen.", "/glossary/lp-lock.html"]
    ],
    faq: [
      ["Ist eine gesperrte LP genauso gut wie eine verbrannte?", "Nein. Verbrannt ist ein Zustand ohne Rückweg, gesperrt ist eine Zusage mit Datum und Bedingungen. Bei einer Sperre zählen das Freigabedatum, die gesperrte Höhe gegen das Gesamtangebot der LP und die Frage, ob das Sperrprogramm selbst änderbar ist."],
      ["Woran erkenne ich, dass eine LP wirklich verbrannt ist?", "Am Bestand der Burn-Adresse gegen das Gesamtangebot des LP-Tokens. Liegt der größte Teil des LP-Angebots auf einer Adresse, deren Schlüssel niemand hat, ist der Pool nicht abziehbar. Ein Badge auf der Projektseite ist dagegen eine Aussage, kein Zustand."],
      ["Warum ist die Mint-Authority des LP-Tokens wichtig?", "Weil verbranntes Angebot mit offener Authority neu geprägt werden kann. Dann entsteht neues LP, der Pool wird neu zusammengesetzt, und die alte Burn-Adresse sagt nichts mehr über die heutige Liquidität aus. Erst Angebot plus Authority zusammen ergeben ein Bild."],
      ["Kann die LP nachträglich abgezogen werden, wenn sie gesperrt ist?", "Bis zum Freigabedatum nur, wenn das Sperrprogramm es erlaubt oder eine Upgrade-Authority die Regeln ändert. Deshalb liest man bei einer Sperre nicht nur das Datum, sondern auch, wer das Programm ändern kann und wie viel der LP tatsächlich gesperrt ist."],
      ["Was bedeutet eine sehr flache Liquidität bei verbranntem LP?", "Dass der Ausstieg offen, aber teuer ist. Der Pool kann nicht abgezogen werden, doch dein Verkauf bewegt den Kurs stark: Bei einem Pool von zwanzigtausend Dollar verliert eine Position von fünftausend Dollar beim Ausstieg einen großen Teil ihres Werts an Slippage, nicht an einen Rug Pull."]
    ]
  },

  /* ==================================================================
     DE · 8 — Krypto-Scam erkennen: die Signaturen
     ================================================================== */
  {
    lang: "de",
    slug: "solana-wallet-drainer-signatures",
    date: "2026-12-10",
    title: "Krypto-Scam erkennen: Signaturen, die die Wallet leeren",
    desc: "Ein Drainer braucht keine Seed Phrase, eine Unterschrift reicht. Die vier Anfrage-Typen, die eine Solana-Wallet leeren, die fünf Wege, auf denen sie ankommen, und die ersten zehn Minuten danach.",
    keywords: "krypto scam erkennen, wallet drainer, solana scam, betrug kryptowährung, phishing wallet, token approval, setauthority, seed phrase, wallet sicherheit",
    eyebrow: "Leitfaden 08 · Wallet-Sicherheit",
    h1: "Krypto-Scam erkennen: die Signaturen, die eine Wallet leeren",
    lede: "Ein Drainer fragt nicht nach deiner Seed Phrase. Er baut eine Transaktion, die harmlos aussieht, und du unterschreibst sie. Auf Solana ist die Unterschrift die ganze Sicherheitsgrenze: Was du signierst, darf passieren, und was du nicht signierst, kann nicht passieren.",
    badges: ["4 Anfragen", "176 Tools · kostenlos", "Öffentliche Daten", "Keine Wallet"],
    tldr: [
      "<b>Ein Drainer braucht keinen Seed.</b> Eine Unterschrift auf einer Transaktion reicht, deren Anweisungen du nicht gelesen hast.",
      "<b>Vier Typen</b> decken fast alles ab: Bevollmächtigung (approve), Autoritätswechsel (setAuthority), Kontoschließung (closeAccount) und ein Transfer in voller Höhe.",
      "<b>Die ersten zehn Minuten</b> entscheiden: Bevollmächtigungen widerrufen, Token in ein neues Wallet bewegen, Seed auf einem sauberen Gerät neu erzeugen — <a href=\"/#scanPanel\">kostenlose Prüfung ohne Wallet hier</a>."
    ],
    quick: {
      head: "Was eine Signatur erlaubt, ist die einzige Frage, die zählt",
      lines: [
        "<b>Lies die Anweisungen, nicht den Titel.</b> Eine Seite kann „Airdrop\" heißen und eine Bevollmächtigung über deinen gesamten Bestand verlangen.",
        "<b>Eine Bevollmächtigung bleibt bestehen</b>, bis du sie widerrufst: Ein approve über die volle Höhe ist ein Schlüssel, der in einer fremden Hand liegt.",
        "<b>Ein Autoritätswechsel ist endgültig</b>: Wer das Eigentum an einem Token-Konto übernimmt, braucht deine Unterschrift nie wieder.",
        "<b>Ein „Support\"-Chat, der nach deiner Seed Phrase fragt, ist immer ein Betrug</b> — ohne Ausnahme, bei jedem Anbieter, in jedem Fall."
      ]
    },
    sections: [
      {
        h2: "Warum ein Drainer ohne Seed Phrase funktioniert",
        blocks: [
          { p: "Bei Solana ist eine Transaktion eine Liste von Anweisungen, und die Unterschrift der Wallet bestätigt alle auf einmal. Die Wallet zeigt dir einen Text, der aus der Transaktion abgeleitet ist — aber sie zeigt nicht die Absicht, und bei einem unbekannten Programm zeigt sie oft nur „unbekanntes Programm\"." },
          { p: "Genau das nutzt ein Drainer: Er muss dich nicht überzeugen, deine Seed Phrase einzugeben. Er muss dich nur dazu bringen, eine Transaktion zu bestätigen, deren eine Anweisung ihm später Zugriff gibt. Danach ist der Zugriff dauerhaft, und du musst nichts weiter tun — das ist der Punkt, den viele unterschätzen." },
          { note: "Deshalb ist „ich habe meine Seed Phrase nie eingegeben\" keine Entwarnung. Die Frage ist, welche Transaktionen du unterschrieben hast." }
        ]
      },
      {
        h2: "Die vier Anfrage-Typen, die eine Wallet leeren",
        blocks: [
          { p: "Fast jeder Fall, der als „Wallet gehackt\" gemeldet wird, passt in eine dieser vier Kategorien. Die Namen sind die der Solana-Programme, damit du sie in der Wallet wiedererkennst." },
          { table: {
            head: ["Anfrage", "Was sie erlaubt", "Warum sie gefährlich ist"],
            rows: [
              ["approve (Bevollmächtigung)", "Einem Delegate erlauben, Token bis zu einer Höhe zu bewegen", "Bleibt bestehen, bis du widerrufst; oft über den gesamten Bestand"],
              ["setAuthority", "Eigentum an einem Token-Konto oder einer Mint übertragen", "Danach braucht der neue Inhaber deine Unterschrift nicht mehr"],
              ["closeAccount", "Ein Token-Konto schließen und die Miete auszahlen", "Die Miete geht an eine fremde Adresse, der Bestand muss vorher weg sein"],
              ["Transfer in voller Höhe", "Alle Token des Kontos an eine andere Adresse senden", "Sieht wie ein Tausch aus, ist aber eine Auszahlung an den Angreifer"]
            ]
          } },
          { p: "Dazu kommen zwei Varianten, die in den letzten Monaten häufiger wurden: ein „Komprimierungs\"-Aufruf, der Konten neu zuordnet, und eine Unterschrift über eine vorbereitete Transaktion mit durable nonce, die erst Tage später eingereicht wird. Beide sehen in der Wallet technischer aus als sie sind." },
          { warn: "Eine Wallet, die „unbekanntes Programm\" und „Simulation fehlgeschlagen\" gleichzeitig anzeigt, ist keine Warnung, die man wegklickt. Das ist der Moment, in dem der Betrug funktioniert." }
        ]
      },
      {
        h2: "Die fünf Wege, auf denen diese Anfragen ankommen",
        blocks: [
          { p: "Der Angriff beginnt selten in der Wallet. Er beginnt dort, wo ein Link klickbar ist und ein Zeitdruck erzeugt wird." },
          { ul: [
            "<b>Gefälschte Airdrop-Seiten</b> — „verbinde, um zu claimen\", und die Transaktion ist eine Bevollmächtigung über deinen Bestand.",
            "<b>Direktnachrichten und „Support\"</b> — Telegram, X oder Discord, immer mit einem Screenshot und immer mit Eile.",
            "<b>Gefälschte Trading- und MEV-Bots</b>, die eine Unterschrift zum „Starten\" verlangen; der Bot läuft nie, die Wallet ist leer.",
            "<b>Gekaperte Konten und Gruppen</b> — ein bekannter Name postet einen Link, weil das Konto übernommen wurde.",
            "<b>Gefälschte Stellen- und Task-Angebote</b> — „teste unsere App\", „mint diesen Pass\", und der Mint enthält die Anweisung."
          ] },
          { fine: "Ein Muster, das fast immer stimmt: Je mehr Eile und je weniger Erklärung, desto wahrscheinlicher eine Signatur, die du nicht verstehst." }
        ]
      },
      {
        h2: "Eine Transaktion lesen, bevor du unterschreibst",
        blocks: [
          { p: "Du musst kein Programm lesen können, um zu erkennen, ob eine Anfrage zu dem passt, was du gerade tust. Vier Fragen reichen in der Praxis." },
          { ol: [
            "Was soll diese Unterschrift bewirken? Ein Claim, ein Tausch oder eine Anmeldung — wenn die Antwort „weiß nicht\" ist, unterschreib nicht.",
            "Enthält die Transaktion approve, setAuthority oder closeAccount? Diese drei gehören zu keiner Airdrop- oder Anmeldehandlung.",
            "Geht es um ein Token, das du nicht kennst, und wird eine Bevollmächtigung über eine unbegrenzte Höhe verlangt? Das ist immer eine Ablehnung.",
            "Zeigt die Wallet eine Simulation, die fehlschlägt oder deren Ergebnis nicht zum Text der Seite passt? Dann ist der Text Marketing und die Transaktion das Wahre."
          ] },
          { note: "Eine gute Angewohnheit: für Airdrops, Tests und fremde Apps ein separates Wallet mit einem kleinen Betrag. Dann ist eine falsche Unterschrift ein kleiner Verlust und kein Ereignis." }
        ]
      },
      {
        h2: "Die ersten zehn Minuten nach einer falschen Signatur",
        blocks: [
          { p: "Wenn du eine Transaktion bestätigt hast, die du nicht verstehst, zählt Tempo mehr als Analyse. Vier Schritte, in dieser Reihenfolge, bevor du irgendwo eine Erklärung suchst." },
          { ol: [
            "Widerrufe alle Bevollmächtigungen deiner Token-Konten — bei Solana heißt das revoke für jedes Token, nicht nur für das eine aus der Transaktion.",
            "Bewege, was noch da ist, in ein neues Wallet mit neuer Seed Phrase, das du auf einem sauberen Gerät erzeugst.",
            "Prüfe die Autorität deiner Token-Konten: Wurde das Eigentum übertragen, hilft nur noch das neue Wallet.",
            "Sichere Beweise — Transaktionssignatur, Seiten-URL, Chatverlauf — bevor du Anzeige erstattest oder in einem Forum fragst."
          ] },
          { warn: "Erzeuge die neue Seed Phrase nicht auf demselben Gerät, auf dem du den Link geöffnet hast. Wenn die Seite Zugriff auf die Zwischenablage oder eine Erweiterung hatte, ist das neue Wallet sonst genauso exponiert." }
        ]
      },
      {
        h2: "Was eine saubere Wallet nicht beweist",
        blocks: [
          { p: "Keine offene Bevollmächtigung zu haben ist gut und heißt nicht, dass dein Wallet sicher ist. Der nächste Link kann eine neue Anfrage bringen, und die Wallet zeigt dir weiterhin nur, was das Programm über sich sagt." },
          { p: "Auch eine Prüfung der Token auf Betrug schützt dich nicht vor einer Signatur. Der Token kann technisch einwandfrei sein, während die Seite, die ihn bewirbt, eine andere Transaktion baut, als sie behauptet." },
          { warn: "Und Vorsicht bei „Hilfe\" nach dem Verlust: Die zweite Welle sind Menschen, die anbieten, das Geld zurückzuholen, und dafür eine Gebühr oder eine weitere Unterschrift verlangen. Ein Erstattungsdienst, der eine Signatur braucht, ist derselbe Betrug mit einem zweiten Schritt." }
        ]
      }
    ],
    howto: {
      name: "Eine Signatur prüfen, bevor du sie gibst",
      description: "Vier Fragen und zwei Kontrollen, mit denen du erkennst, ob eine Transaktion zu dem passt, was die Seite behauptet — ohne Wallet-Verbindung zu AutoCat.",
      totalTime: "PT4M",
      supply: "Die Transaktion oder der Link",
      steps: [
        { name: "Die Absicht in einem Satz formulieren", text: "Schreib auf, was die Unterschrift bewirken soll: claimen, tauschen, anmelden. Passt die Antwort nicht oder weißt du sie nicht, lehnst du ab." },
        { name: "Nach approve, setAuthority und closeAccount suchen", text: "Diese drei Anweisungen gehören zu keiner Airdrop- oder Anmeldehandlung. Erscheinen sie in der Transaktion, ist die Anfrage keine Belohnung, sondern ein Zugriff." },
        { name: "Die Höhe einer Bevollmächtigung lesen", text: "Eine Bevollmächtigung über den gesamten Bestand ist ein Schlüssel in fremder Hand. Gibt es keine Höhe oder steht dort unbegrenzt, lehnst du ab, ohne Ausnahme." },
        { name: "Die Simulation der Wallet lesen", text: "Zeigt die Wallet einen fehlgeschlagenen oder unerwarteten Simulationsausgang, ist der Text der Seite Marketing. Die Transaktion ist das, was passiert." },
        { name: "Für fremde Apps ein zweites Wallet nutzen", text: "Ein separates Wallet mit kleinem Betrag für Airdrops, Tests und fremde Apps macht aus einer falschen Unterschrift einen kleinen Verlust statt eines Ereignisses." },
        { name: "Nach einer falschen Signatur sofort handeln", text: "Bevollmächtigungen widerrufen, Rest in ein neues Wallet auf sauberem Gerät, Autoritäten der Token-Konten prüfen, Beweise sichern — in dieser Reihenfolge." }
      ]
    },
    toolsHead: "Vier kostenlose Bildschirme für Wallet-Sicherheit",
    toolsIntro: "AutoCat liest öffentliche Daten: ob ein Token eine Freeze- oder Mint-Authority trägt, wer die größten Halter sind und was eine Adresse in der Vergangenheit getan hat.",
    tools: [
      ["Wallet-Röntgen", "Adresse einfügen: Bestände, Token-Konten und die Frage, ob eine Freeze-Authority deinen Ausstieg blockieren kann.", "/#scanPanel"],
      ["Authority-Karte", "Mint-, Freeze- und Token-2022-Erweiterungen eines Tokens, bevor du ihn in einer fremden App unterschreibst.", "/#scanPanel"],
      ["Halter-Cluster", "Zeigt, welche Adressen aus derselben Quelle finanziert wurden — nützlich, um einen Angreifer-Cluster zu erkennen.", "/#bubblePanel"],
      ["Glossar: Blind Signing", "Was eine Unterschrift ohne Lesen bedeutet und warum sie in jeder Wallet-Anfrage die eigentliche Grenze ist.", "/glossary/blind-signing.html"]
    ],
    faq: [
      ["Kann ein Drainer meine Wallet ohne Seed Phrase leeren?", "Ja. Auf Solana bestätigt eine Unterschrift alle Anweisungen einer Transaktion, und eine davon kann eine Bevollmächtigung, ein Autoritätswechsel oder ein Transfer in voller Höhe sein. Danach braucht der Angreifer deine Seed Phrase nie wieder, weil der Zugriff in der Transaktion bereits erteilt wurde."],
      ["Wie erkenne ich eine Betrugsseite vor dem Verbinden?", "An vier Dingen: Eile und Zeitdruck, ein Link aus einer Direktnachricht statt aus einer eigenen Suche, eine Anfrage nach einer Unterschrift für etwas, das keine Unterschrift braucht, und eine Wallet-Warnung über ein unbekanntes Programm. Fehlt eine davon, ist es nicht automatisch sicher, aber alle vier zusammen sind ein sicheres Nein."],
      ["Was mache ich, wenn ich schon unterschrieben habe?", "Widerrufe zuerst alle Bevollmächtigungen deiner Token-Konten, bewege den Rest in ein neues Wallet, das du auf einem sauberen Gerät erzeugst, prüfe die Autoritäten deiner Token-Konten und sichere die Transaktionssignatur als Beweis. Warte nicht auf eine Antwort vom Support der Seite."],
      ["Ist eine Bevollmächtigung immer gefährlich?", "Nein, eine Bevollmächtigung ist ein normales Werkzeug für DEX-Router und manche Apps. Gefährlich ist die Höhe und die Dauer: Eine Bevollmächtigung über den gesamten Bestand, die bestehen bleibt, bis du sie widerrufst, ist ein Schlüssel in fremder Hand. Deshalb ist Revoke nach jedem Umtausch eine gute Angewohnheit."],
      ["Warum wird nach einer Seed Phrase gefragt, wenn ein Drainer sie nicht braucht?", "Weil die zweite Welle billiger ist. Wer schon einmal Betrug gebaut hat, versucht zuerst die Seed Phrase, dann die Unterschrift. Ein Support-Mitarbeiter eines echten Anbieters fragt nie nach der Seed Phrase, nie nach dem privaten Schlüssel und nie nach einem Code aus der Wallet — das ist die stabilste Regel im ganzen Bereich."]
    ]
  }

];

module.exports = { GUIDES_INTL_DE };
