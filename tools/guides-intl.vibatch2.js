/* =====================================================================
   Vietnamese guide batch 3 — the three pages that take /vi/ from five to
   eight.

   The five Vietnamese pages already answer the questions a reader in
   Vietnam types first — rug pull, bundle wallets, LP burned or locked,
   mint authority and the signatures that empty a wallet. They are the
   front door. What the cluster did not answer is the rest of the same
   pre-buy decision, and each of the three pages here is the Vietnamese
   half of a topic that already lives in other markets:

     1. /vi/guides/solana-honeypot-check.html
        a token that buys fine and will not sell: the four Solana
        mechanisms behind it, the fields that show them, and the one
        test no field replaces
     2. /vi/guides/solana-token-check-before-buying.html
        the eight checks in the order that stops at the right step,
        from the mint address to a sell simulation and a tiny round trip
     3. /vi/guides/solana-sniper-bot-detection.html
        who was in the launch slot: slot, priority fee, wallet age and
        the sell pattern that says whether the supply above you is
        leaving or staying

   The three pages are the same eight topics the Hindi cluster carries
   (rug pull, bundle, honeypot, LP, mint authority, drainer, pre-buy and
   sniping), so /vi/ now closes at eight like /hi/, /id/ and /pt/.

   Same shape as the earlier Vietnamese batches: six or seven sections, a
   three-line TL;DR, a quick-answer card, a HowTo of five or six steps,
   four free-tool cards and four FAQ entries. Copy is written in
   Vietnamese, with the on-chain terms (mint authority, freeze authority,
   transfer hook, permanent delegate, LP, pool, slot) kept in English the
   way a Vietnamese trader reads a chart. Free public data only, no
   wallet, no profit promise, no holder count, and a closing section on
   what the check cannot prove.
   ===================================================================== */
"use strict";

const GUIDES_INTL_VI2 = [

  /* ==================================================================
     VI · 6 — honeypot: mua được, bán không được
     ================================================================== */
  {
    lang: "vi",
    slug: "solana-honeypot-check",
    date: "2026-12-10",
    title: "Token Solana có phải honeypot? Cách kiểm tra trước khi mua",
    desc: "Honeypot nhận lệnh mua và chặn lệnh bán. Bốn cơ chế trên Solana tạo ra nó, trường nào trên mint cho thấy từng cơ chế, và phép thử duy nhất chứng minh bạn bán được.",
    keywords: "honeypot solana, token không bán được, kiểm tra honeypot, freeze authority, transfer hook, transfer fee token 2022, permanent delegate, mô phỏng bán token solana",
    eyebrow: "Hướng dẫn 06 · Rủi ro ở đường ra",
    h1: "Cách kiểm tra một token Solana có phải honeypot",
    lede: "Honeypot là token nhận tiền của bạn rồi từ chối lệnh bán. Trên Solana không có đoạn mã ẩn nào để tìm: thứ chặn đường ra luôn là một quyền công khai, đọc được trước khi mua. Việc cần làm là biết đọc trường nào, rồi chạy một phép thử mà không trường nào thay thế được.",
    badges: ["4 cơ chế", "176 công cụ · miễn phí", "Dữ liệu công khai", "Không cần ví"],
    tldr: [
      "<b>Honeypot</b> là token mà lệnh mua vào thì qua còn lệnh bán ra thì hỏng, hoặc tốn gần hết giá trị. Biểu đồ vẫn sống vì phía mua không bị chặn.",
      "<b>Thứ chặn đường ra chỉ có bốn dạng</b>: freeze authority, transfer hook, transfer fee và permanent delegate của Token-2022 — cả bốn đều là trường công khai trên mint account.",
      "<b>Danh sách quyền chỉ nói cái gì có thể chặn.</b> Bằng chứng duy nhất là một lệnh bán: mô phỏng trước, rồi mua một lượng nhỏ và bán ngay — <a href=\"/#scanPanel\">kiểm tra miễn phí không cần ví tại đây</a>."
    ],
    quick: {
      head: "Nếu chỉ kiểm một thứ, hãy kiểm xem có bán được không",
      lines: [
        "<b>Freeze authority là cách chặn cổ điển</b>: quyền đó đóng băng token account của bạn, và lệnh chuyển đi không thực hiện được.",
        "<b>Token-2022 thêm ba cách nữa</b>: transfer hook từ chối lệnh chuyển, transfer fee gần bằng cả giá trị, và permanent delegate rút được số dư.",
        "<b>Mua được không chứng minh gì cả.</b> Bẫy nằm ở phía bán, không phải phía mua.",
        "<b>Bằng chứng duy nhất là một lệnh bán</b>: mô phỏng theo đúng cỡ vị thế, rồi làm một vòng mua-bán thật nhỏ."
      ]
    },
    sections: [
      {
        h2: "Honeypot trên Solana là gì",
        blocks: [
          { p: "Honeypot là token mà lệnh chuyển vào thành công còn lệnh chuyển ra thất bại, hoặc tốn một khoản phí lớn đến mức bán không còn ý nghĩa. Nhìn từ ngoài mọi thứ bình thường: lệnh mua vào, giá nhích lên, danh sách ví giữ tăng — cho đến khi có người thử rời đi." },
          { p: "Trên chuỗi khác, đây thường là một đoạn mã ẩn trong hợp đồng token. Chương trình token chuẩn của Solana không có nhánh như vậy, nên honeypot phải được dựng từ những quyền đã tồn tại trong mint account." },
          { note: "Đó là tin tốt: quyền đọc được trước khi mua và không cần tin vào bản audit nào. Đó cũng là lý do phép kiểm này là một danh sách ngắn, chứ không phải cuộc truy tìm một lỗ hổng thông minh." }
        ]
      },
      {
        h2: "Bốn cơ chế tạo ra một honeypot",
        blocks: [
          { p: "Mọi trường hợp đều rơi vào một trong bốn cơ chế sau, và cả bốn đều hiện trên mint account hoặc trên danh sách extension của Token-2022." },
          { table: {
            head: ["Cơ chế", "Cách chặn lệnh bán", "Đọc ở đâu"],
            rows: [
              ["Freeze authority", "Token account của bạn bị đóng băng và không gửi được", "Trường freeze authority trong mint account"],
              ["Transfer hook", "Một chương trình khác từ chối lệnh chuyển ra", "Danh sách extension, rồi program id của hook"],
              ["Transfer fee", "Lệnh bán bị trừ gần hết số tiền nhận được", "Danh sách extension và authority của phí"],
              ["Permanent delegate", "Delegate rút hoặc đốt số dư mà bạn không ký", "Danh sách extension Token-2022"]
            ]
          } },
          { p: "Có trường hợp thứ năm không phải cơ chế: pool quá mỏng đến mức lệnh bán không có giá. Kết quả giống nhau — bạn không hiện thực được giá trị — nhưng không có quyền nào sai trên mint và không phép đọc quyền nào bắt được nó. Vì vậy độ sâu pool nằm trong chính hướng dẫn này." }
        ]
      },
      {
        h2: "Đọc trường nào trên màn hình",
        blocks: [
          { p: "Bắt đầu ở mint account, trên Solscan hoặc Solana Explorer: dòng freeze authority trống hay còn một địa chỉ. Nếu mint là Token-2022, mở thêm danh sách extension trên cùng mint account." },
          { ul: [
            "<b>Freeze authority còn sống</b> — người giữ chìa khoá đóng băng được ví của bạn bất cứ lúc nào, kể cả sau khi bạn đã mua.",
            "<b>Transfer hook</b> — mỗi lần chuyển ra phải qua một chương trình. Nếu chương trình đó còn authority để update, luật chơi có thể đổi sau khi bạn đã vào.",
            "<b>Transfer fee</b> — mức phí tính trên mỗi lần chuyển. Vài phần trăm đã đủ làm hỏng lợi nhuận của một lệnh lướt sóng; mười phần trăm trở lên thì gần như khoá cửa.",
            "<b>Permanent delegate</b> — một địa chỉ chuyển hoặc đốt được token của bạn mà không cần chữ ký của bạn. Không có freeze cũng không cứu được."
          ] },
          { note: "Khi hai nguồn nói khác nhau, mint account thắng. Nhãn của launchpad và trang của dự án là lời khai; trường trong mint là trạng thái thật." }
        ]
      },
      {
        h2: "Thử đường ra: mô phỏng và một vòng mua-bán nhỏ",
        blocks: [
          { p: "Danh sách quyền cho biết cái gì có thể chặn. Chỉ một lệnh bán cho biết thực tế chặn bao nhiêu. Khoảng cách này quan trọng vì freeze authority có thể dùng chọn lọc và dùng muộn, hook có thể bật riêng cho một ví, và authority của phí có thể nâng mức sau khi bạn đã mua." },
          { ol: [
            "<b>Đọc quyền</b> — mint, freeze, rồi extension của Token-2022. Mỗi cơ chế còn sống là một dòng trong danh sách của bạn.",
            "<b>Đọc pool</b> — độ sâu và ai giữ LP. Một pool không có chiều sâu để bán cũng là chặn đường ra, chỉ khác là chặn bằng kinh tế.",
            "<b>Mô phỏng đúng cỡ vị thế</b> — chạy lệnh bán của cỡ bạn định nắm vào pool sâu nhất. Nếu giá thực hiện chỉ còn một phần nhỏ của giá niêm yết, đường ra đã mất.",
            "<b>Làm một vòng mua-bán nhỏ</b> — mua một lượng nhỏ rồi bán ngay. Nếu lệnh bán hỏng, đọc lỗi trên explorer trước khi làm bất cứ việc gì khác."
          ] },
          { fine: "Vòng mua-bán tốn hai lần phí và một chút slippage. Đó là bản audit rẻ nhất cho một token mà bạn không hiểu hết hợp đồng." }
        ]
      },
      {
        h2: "Đọc một lệnh bán bị hỏng",
        blocks: [
          { p: "Khi lệnh bán thất bại, thông báo lỗi nêu tên chương trình đã từ chối. Lỗi của token program trên một account bị đóng băng là freeze; lỗi tuỳ chỉnh từ một chương trình lạ thường là transfer hook; lỗi slippage thì không phải honeypot mà là giá đã đi qua giới hạn của bạn." },
          { ul: [
            "<b>Account frozen</b> — freeze authority đã tác động, hoặc token account bị đóng băng ngay từ lúc tạo bởi default account state của Token-2022.",
            "<b>Custom error từ chương trình không quen</b> — khả năng cao là transfer hook; mở program id trong danh sách extension và xem authority update của nó.",
            "<b>Fee exceeds amount</b> — transfer fee đang lấy đi phần lớn số tiền bán trước khi tới pool.",
            "<b>Slippage exceeded</b> — không phải honeypot: pool đã di chuyển trong lúc giao dịch chờ, và lệnh sẽ khớp ở giá xấu hơn."
          ] },
          { p: "Mỗi thông báo lỗi chỉ về đúng một trường, nên lỗi cũng là một cách đọc. Ghi lại trường đó thay vì thử lại nhiều lần." }
        ]
      },
      {
        h2: "Dấu hiệu đáng ngờ ngoài danh sách quyền",
        blocks: [
          { p: "Phần lớn honeypot lưu hành không dùng thủ thuật mới. Chúng dùng đúng những quyền được để mở, trong khi phần quảng bá nói về cộng đồng và biểu đồ." },
          { ul: [
            "<b>Freeze authority còn mở trên một token mới vài ngày</b>: không có lý do kỹ thuật nào để giữ quyền đó.",
            "<b>Transfer fee trên mười phần trăm</b>: lệnh bán mất phần lớn giá trị trước khi tới pool.",
            "<b>Transfer hook có chương trình update được</b>: luật có thể thay đổi sau khi bạn đã mua.",
            "<b>Permanent delegate trên mint</b>: số dư của bạn có thể bị chuyển đi mà không cần chữ ký."
          ] },
          { warn: "Một token mà đội ngũ quảng bá lệnh mua trong khi freeze authority còn mở thì không đáng được giả định thiện chí. Ý định có thể tốt; quyền thì không." }
        ]
      },
      {
        h2: "Một phép kiểm sạch không chứng minh được gì",
        blocks: [
          { p: "Nó không chứng minh lệnh bán ngày mai vẫn chạy. Authority của phí có thể nâng mức, chương trình hook có thể được update, và một ví cụ thể có thể bị đóng băng sau một khoảng thời gian. Thứ đáng đọc là danh sách quyền đang sống hôm nay, không phải lệnh bán thành công của một giờ trước." },
          { p: "Nó cũng không chứng minh token đáng nắm giữ. Một token đã thu hồi mọi quyền và có lệnh bán mô phỏng sạch vẫn có thể giảm giá trong lúc bạn đang giữ: honeypot chỉ là một kiểu hỏng trong nhiều kiểu." },
          { warn: "Nếu bạn chỉ muốn chắc một điều, hãy chắc rằng mình ra được với đúng cỡ đã định. Câu đó được trả lời bằng mô phỏng và một vòng mua-bán nhỏ, không phải bằng một điểm số." }
        ]
      }
    ],
    howto: {
      name: "Kiểm tra một token Solana có bán được không",
      description: "Năm bước, miễn phí tới bước cuối, theo đúng thứ tự bắt được nhiều bẫy nhất.",
      totalTime: "PT5M",
      supply: "Địa chỉ mint",
      steps: [
        { name: "Đọc mint account", text: "Mở mint trên explorer hoặc thẻ quét và tìm freeze authority. Nếu trường này còn một địa chỉ, lệnh bán có thể bị chặn bất cứ lúc nào và các bước sau chỉ còn là hình thức." },
        { name: "Liệt kê extension", text: "Với mint Token-2022, mở danh sách extension: transfer hook, transfer fee gần mức tối đa, permanent delegate và default account state. Mỗi cái là một đường ra bị khoá hoặc bị đánh thuế." },
        { name: "Đọc độ sâu pool", text: "So cỡ vị thế bạn định nắm với thanh khoản của pool sâu nhất. Một pool vài chục nghìn đô không hấp thụ được lệnh bán lớn, và đó là honeypot bằng kinh tế." },
        { name: "Mô phỏng lệnh bán", text: "Chạy đúng cỡ vị thế qua trình mô phỏng tác động giá. Nếu giá thực hiện chỉ còn một phần của giá niêm yết thì đường ra đã mất trước khi bạn vào." },
        { name: "Làm vòng mua-bán nhỏ", text: "Mua một lượng nhỏ rồi bán ngay lập tức. Nếu lệnh bán hỏng, mở giao dịch và đọc chương trình nào từ chối trước khi thêm bất cứ thứ gì." }
      ]
    },
    toolsHead: "Bốn màn hình miễn phí cho phép kiểm này",
    toolsIntro: "Quyền, extension và độ sâu pool đều là trường công khai; trình mô phỏng áp đúng đường cong của pool lên cỡ vị thế của bạn.",
    tools: [
      ["Thẻ quyền miễn phí", "Mint, freeze và update authority của đúng mint đó, trên một màn hình.", "/#scanPanel"],
      ["Danh sách extension", "Hook, phí và delegate của Token-2022 trên cùng thẻ.", "/#scanPanel"],
      ["Trình mô phỏng bán", "Cỡ vị thế của bạn thật sự khớp ở mức giá nào, trước khi mua.", "/#scanPanel"],
      ["Thuật ngữ honeypot", "Cơ chế và giới hạn của nó trong một trang.", "/glossary/honeypot.html"]
    ],
    faq: [
      ["Có thể phát hiện honeypot mà không cần mua không?", "Một phần. Những quyền chặn lệnh bán là công khai và trình mô phỏng tính được số tiền bạn nhận lại khi bán. Thứ không phát hiện được nếu không bán là cái chặn chỉ áp cho ví của bạn, hoặc chỉ bật sau một khoảng thời gian — nên một vòng mua-bán nhỏ vẫn là phép thử kết luận duy nhất."],
      ["Lệnh bán của tôi hỏng, có chắc là honeypot không?", "Không. Ba nguyên nhân thường gặp là account bị đóng băng, hook hoặc phí từ chối lệnh chuyển, và slippage khi pool di chuyển trong lúc giao dịch chờ. Giao dịch hỏng nêu rõ nguyên nhân nào; đọc nó trước khi thay đổi bất cứ thứ gì."],
      ["Mọi token Token-2022 đều chặn lệnh bán à?", "Không. Token-2022 là một chuẩn, và phần lớn mint dùng tính năng của nó cho mục đích hợp pháp: phí cho quỹ dự án, hook cho tuân thủ, delegate cho một chương trình. Câu hỏi không phải mint dùng chương trình nào, mà là extension nào đang có và ai giữ authority của chúng."],
      ["Freeze authority đã thu hồi nhưng pool mỏng thì sao?", "Bạn bán được, ở mức giá do độ sâu của pool quyết định. Một lệnh bán chỉ trả lại một phần nhỏ của giá niêm yết thì về mặt kinh tế giống hệt một cái chặn: token chuyển được, giá trị thì không. Vì vậy đọc độ sâu cùng lúc với quyền."]
    ]
  },

  /* ==================================================================
     VI · 7 — tám bước kiểm tra trước khi mua
     ================================================================== */
  {
    lang: "vi",
    slug: "solana-token-check-before-buying",
    date: "2026-12-10",
    title: "Kiểm tra token Solana trước khi mua: tám bước theo thứ tự",
    desc: "Tám bước một người mua Solana nên chạy trước khi bấm mua — địa chỉ mint, hai authority, extension Token-2022, LP và độ sâu pool, phân bổ nguồn cung và một lần thử bán, trên dữ liệu công khai miễn phí.",
    keywords: "kiểm tra token solana, cách kiểm tra token solana, token solana có an toàn không, kiểm tra hợp đồng token solana, rug check trước khi mua, thử bán token solana, kiểm tra token trước khi mua",
    eyebrow: "Hướng dẫn 07 · Thứ tự kiểm tra",
    h1: "Kiểm tra token Solana trước khi mua: tám bước theo thứ tự",
    lede: "Giữa lúc nhìn thấy một ticker và lúc bấm mua có khoảng một phút quyết định giao dịch kết thúc thế nào. Tám bước dưới đây xếp từ rẻ nhất đến đắt nhất, và mỗi bước chỉ trả lời một câu hỏi — để bạn dừng đúng chỗ thay vì dừng ở chỗ ồn ào nhất.",
    badges: ["8 bước", "176 công cụ · miễn phí", "Dữ liệu công khai", "Không cần ví"],
    tldr: [
      "<b>Địa chỉ mint</b> lấy từ pool nơi token thật sự giao dịch, không lấy từ bình luận hay nhóm chat: một ticker có thể bị dùng lại vô hạn.",
      "<b>Mint authority và freeze authority</b> là hai chữ ký có thể đổi nguồn cung hoặc khoá tài khoản của bạn; cả hai đọc trên mint account, không đọc trên nhãn của dự án.",
      "<b>Đường ra được kiểm cuối cùng</b>: mô phỏng lệnh bán theo cỡ vị thế, rồi một vòng mua-bán nhỏ — <a href=\"/#scanPanel\">bắt đầu phép kiểm miễn phí tại đây</a>."
    ],
    quick: {
      head: "Bắt đầu ở mint authority, kết thúc bằng một lần thử bán",
      lines: [
        "<b>Địa chỉ mint</b> đến từ pool nơi token đang giao dịch. Một ticker giống nhau có thể thuộc về hai token khác nhau, và token trong bình luận thường là token mới hơn, mỏng hơn.",
        "<b>Hai authority</b> là hai con đường trực tiếp nhất để đội dự án in thêm nguồn cung hoặc đóng băng tài khoản của bạn. Cả hai phải trống.",
        "<b>Thanh khoản</b> đọc ở pool sâu nhất: LP đã đốt hay đang khoá, và độ sâu đó so với cỡ vị thế bạn định nắm.",
        "<b>Đường ra</b> kiểm sau cùng — mô phỏng, rồi một vòng nhỏ. Biểu đồ không chứng minh bạn thoát được."
      ]
    },
    sections: [
      {
        h2: "Vì sao kiểm tra token không phải một điểm số",
        blocks: [
          { p: "Một điểm rủi ro trên màn hình trả lời đúng một câu: hợp đồng có in thêm được nguồn cung hay đóng băng được tài khoản không. Đó là phép kiểm hữu ích và là thứ mọi người chia sẻ nhiều nhất. Vấn đề là phần lớn người mua dừng ở đó." },
          { ul: [
            "<b>Về hợp đồng</b> — đội dự án có thêm được nguồn cung, đóng băng được tài khoản hay đặt được phí bán không. Điểm số đọc phần này.",
            "<b>Về thị trường</b> — pool sâu bao nhiêu, giá vào tốn gì, và lệnh bán trả lại bao nhiêu. Điểm số không đọc phần này.",
            "<b>Về quyền sở hữu</b> — ai giữ nguồn cung sau khi bỏ pool ra. Điểm số cũng không đọc phần này."
          ] },
          { note: "Một điểm số cao không sai. Nó trả lời một phần ba câu hỏi, và hai phần ba còn lại là nơi phần lớn khoản lỗ thật sự xảy ra." }
        ]
      },
      {
        h2: "Bước 1–3: địa chỉ mint, mint account và hai authority",
        blocks: [
          { p: "Bắt đầu từ địa chỉ, không bắt đầu từ cái tên. Mở pool nơi token giao dịch trên DexScreener hoặc GeckoTerminal rồi sao địa chỉ mint từ chính trang pool đó. Một địa chỉ lấy từ bình luận, nhóm chat hay kết quả tìm theo tên có thể thuộc về một token khác dùng cùng ticker." },
          { table: {
            head: ["Đọc gì", "Ở đâu", "Câu trả lời bạn muốn"],
            rows: [
              ["Địa chỉ mint", "Trang pool trên DexScreener hoặc GeckoTerminal", "Một địa chỉ, giống nhau ở mọi nơi"],
              ["Mint authority", "Mint account trên explorer hoặc thẻ RugCheck", "Trống (đã thu hồi), không phải một địa chỉ"],
              ["Freeze authority", "Cùng mint account đó", "Trống, trừ khi bạn chấp nhận tài khoản bị đóng băng"],
              ["Extension Token-2022", "Danh sách extension trên mint account", "Không có transfer hook, phí bất thường hay permanent delegate"]
            ]
          } },
          { p: "Nếu một trong hai authority còn sống, rủi ro còn lại là lớn và các bước sau ít quan trọng hơn: đội dự án vẫn in thêm được nguồn cung hoặc đóng băng tài khoản của bạn trước khi bạn bán. Trên mint Token-2022, danh sách extension mở thêm ba con đường chặn lệnh bán dù không có freeze authority nào." }
        ]
      },
      {
        h2: "Bước 4–5: thanh khoản và độ sâu pool",
        blocks: [
          { p: "Khi một token có nhiều pool, pool sâu nhất là mốc so sánh. Thường chỉ một pool nhỏ có LP đã đốt, trong khi giao dịch thật diễn ra ở pool khác mà thanh khoản vẫn nằm trong một ví riêng." },
          { ul: [
            "<b>Đốt</b> — token LP bị gửi tới một địa chỉ không có chìa khoá, nên pool không thể bị rút. Đây là trạng thái mạnh nhất.",
            "<b>Khoá</b> — một chương trình giữ LP tới một ngày cụ thể. Ngày đó, và việc admin có mở khoá sớm được hay không, là toàn bộ câu chuyện.",
            "<b>Ví riêng</b> — không có bảo đảm nào; toàn bộ nội dung pool có thể rời đi trong một giao dịch."
          ] },
          { p: "Đọc cả mint authority của chính token LP. Nếu nguồn cung LP bằng không nhưng authority đó còn sống, thanh khoản mới có thể được đúc thêm và cấu trúc pool thay đổi. Một lần đốt có thể đúc lại thì không phải là đốt." },
          { fine: "Độ sâu pool được so với vị thế của bạn, không so với giá. Một vị thế bằng năm phần trăm nguồn cung trong pool ba mươi nghìn đô gần như là toàn bộ phía bán; cùng lượng đó trong pool năm trăm nghìn đô thì được hấp thụ mà giá gần như không nhúc nhích." }
        ]
      },
      {
        h2: "Bước 6–7: phân bổ nguồn cung và nguồn tiền",
        blocks: [
          { p: "Số lượng ví giữ không phải thước đo an toàn. Một vị thế có thể chia ra nhiều ví, nên danh sách trông rộng trong khi nguồn cung nằm trong một nhóm. Thứ cần đọc là phần trăm của những ví lớn nhất sau khi bỏ địa chỉ pool ra, rồi tới phần nguồn cung nằm trong các ví mua ở slot mở bán." },
          { p: "Những ví được nạp từ cùng một nguồn, mua lượng gần giống nhau trong cùng một slot, là một bàn tay. Bản đồ cluster cho thấy điều này nhanh hơn một bảng, và phần trăm cộng lại thường lớn hơn nhiều so với ví lớn nhất bạn nhìn thấy." },
          { note: "Nếu hai địa chỉ giữ phần lớn nguồn cung và cả hai được nạp từ một nguồn, hãy hỏi chúng sẽ bán bao nhiêu, đừng hỏi danh sách có bao nhiêu ví." }
        ]
      },
      {
        h2: "Bước 8: mô phỏng lệnh bán, rồi một vòng nhỏ",
        blocks: [
          { p: "Phần tàn nhẫn nhất của một token hỏng không phải giá, mà là đường ra. Có những token mua vào không vướng gì và bán ra thì không được; lúc đó biểu đồ trên màn hình không còn liên quan." },
          { ol: [
            "Chạy mô phỏng lệnh bán theo đúng cỡ vị thế vào pool sâu nhất.",
            "Đọc khoảng cách giữa giá niêm yết và giá trung bình bạn thật sự nhận được.",
            "Nếu vẫn muốn vào, mua một lượng nhỏ rồi bán ngay. Đọc lỗi giao dịch nếu lệnh bán hỏng.",
            "Ghi lại các con số: chi phí vào, chi phí ra và chênh lệch. Đó là giá vé vào cửa, không phải một khoản lỗ."
          ] },
          { warn: "Một token có mô phỏng bán hỏng thì không đáng mua, biểu đồ có đẹp đến đâu. Câu trả lời nằm ở chỗ hỏng đó." }
        ]
      },
      {
        h2: "Cờ đỏ nằm ngoài tám bước",
        blocks: [
          { p: "Tám bước trên đọc bằng dữ liệu on-chain. Vài thứ ngoài chuỗi được dùng thường xuyên để làm một phép kiểm trông tốt hơn thực tế." },
          { ul: [
            "<b>Huy hiệu và tuyên bố audit không mở được</b>: nếu báo cáo audit không truy cập được, hãy coi như không có.",
            "<b>Gói quảng cáo trả tiền</b> trên trang theo dõi giá: đó là quảng cáo, không phải đánh giá.",
            "<b>Bình luận cộng đồng tiếp quản</b> trong khi phần lớn nguồn cung vẫn nằm trong cùng vài bàn tay.",
            "<b>Giá leo đều mà không có khối lượng</b> trong một pool mỏng: dễ vẽ và cũng dễ tháo.",
            "<b>Cùng một ticker, mỗi liên kết một địa chỉ khác</b>: luôn đối chiếu địa chỉ mint trước khi dán vào bất cứ đâu."
          ] },
          { fine: "Một thói quen tiết kiệm hơn mọi công cụ: dán địa chỉ mint, và đừng bao giờ tra token bằng tên." }
        ]
      },
      {
        h2: "Phép kiểm này không chứng minh được gì",
        blocks: [
          { p: "Authority trống và LP đã đốt không làm giá tăng. Phép kiểm gỡ những con đường trực tiếp để đội dự án lấy tiền của bạn; nhu cầu là câu chuyện khác." },
          { p: "Những lời hứa ngoài chuỗi cũng không nhìn thấy được: kế hoạch lên sàn, thoả thuận với market maker, ý định của một ví lớn. Không thứ nào được ghi on-chain và không công cụ nào đọc được." },
          { warn: "Một phép kiểm là tấm ảnh của một phút. Một authority có thể bị thu hồi tối nay và một lượng lớn nguồn cung bán ra sáng mai. Đọc lại trước khi tăng vị thế, không chỉ trước lần mua đầu tiên." }
        ]
      }
    ],
    howto: {
      name: "Phép kiểm năm phút trước khi mua một token Solana",
      description: "Từ địa chỉ mint tới mô phỏng lệnh bán, toàn bộ trên dữ liệu công khai miễn phí và không cần kết nối ví.",
      totalTime: "PT5M",
      supply: "Địa chỉ mint",
      steps: [
        { name: "Lấy địa chỉ mint từ pool", text: "Mở pool trên DexScreener hoặc GeckoTerminal và sao địa chỉ mint từ đó. Không lấy địa chỉ từ bình luận hay từ kết quả tìm theo tên." },
        { name: "Đọc hai authority trên mint", text: "Xác nhận mint authority và freeze authority đều trống. Nếu một trong hai còn sống, rủi ro còn lại là lớn và phần sau của phép kiểm ít quan trọng hơn." },
        { name: "Đọc extension Token-2022", text: "Nếu mint là Token-2022, mở danh sách extension: transfer hook, transfer fee, permanent delegate và default account state — mỗi cái đều chặn được một lệnh bán." },
        { name: "Tìm pool sâu nhất và trạng thái LP", text: "Dùng pool có thanh khoản lớn nhất. So nguồn cung của token LP với số dư ở địa chỉ đốt, hoặc đọc ngày mở khoá nếu LP nằm trong chương trình khoá." },
        { name: "Đọc mức tập trung và nguồn tiền", text: "Xem những ví lớn nhất sau khi bỏ pool ra, rồi tới phần nguồn cung của các ví mua ở slot mở bán. Nhóm các ví đó theo người trả phí đầu tiên của chúng." },
        { name: "Mô phỏng lệnh bán của chính bạn", text: "Chạy lệnh bán đúng cỡ vị thế vào pool đó và đọc giá trung bình cùng chi phí. Nếu phần khớp chỉ còn một phần nhỏ của giá niêm yết thì đường ra đã mất về mặt kinh tế." }
      ]
    },
    toolsHead: "Bốn màn hình miễn phí cho thứ tự này",
    toolsIntro: "Không ví, không đăng ký: AutoCat in đúng những trường công khai bạn sẽ đọc thủ công trên explorer, cộng thêm phần so sánh với báo cáo của các token khác.",
    tools: [
      ["Máy quét token", "Một mint dán vào: mint và freeze authority, trạng thái LP, mức tập trung và điểm hợp đồng trên một màn hình.", "/#scanPanel"],
      ["Bundle X-ray", "Nhóm các ví mua ở slot mở bán theo nguồn tiền và cộng phần nguồn cung chúng còn giữ.", "/#bubblePanel"],
      ["Trình mô phỏng bán", "Giá trung bình bạn nhận được nếu bán cỡ vị thế của mình vào pool đó ngay bây giờ.", "/#whale-cluster"],
      ["289 bản quét đã đọc", "Báo cáo thật của cả token lành và token hỏng, cùng một định dạng, để biết một con số bình thường trông thế nào.", "/scan/"]
    ],
    faq: [
      ["Có cần ví hay tài khoản để kiểm tra token trên AutoCat không?", "Không. Mọi phép kiểm đọc dữ liệu công khai và không hỏi ví, không hỏi chữ ký, không cần đăng ký. Bạn dán một địa chỉ mint, và không thứ gì có thể bị chuyển khỏi tài khoản vì không có kết nối nào tới đó."],
      ["Kiểm tra một token trước khi mua mất bao lâu?", "Tám bước trên thường mất khoảng năm phút khi pool và mint đơn giản. Phần chậm là mô phỏng lệnh bán và vòng mua-bán nhỏ, vì hai bước đó có giao dịch thật."],
      ["Điểm rủi ro cao có nghĩa token an toàn không?", "Không. Điểm số đọc hợp đồng — quyền và vài dấu hiệu rủi ro — chứ không đọc độ sâu pool, mức tập trung nguồn cung hay ý định của một ví lớn. Một token điểm cao trong pool mỏng vẫn có thể mất phần lớn giá trị sau một lệnh bán."],
      ["Vì sao lấy địa chỉ mint từ pool mà không lấy theo tên?", "Vì tên và ticker có thể bị dùng lại không giới hạn. Hai token khác nhau có thể chung một ticker, và token được dán trong bình luận thường là token mới hơn và mỏng hơn. Địa chỉ lấy từ trang pool bảo đảm bạn đang kiểm đúng token đang giao dịch."]
    ]
  },

  /* ==================================================================
     VI · 8 — sniper bot ở slot mở bán
     ================================================================== */
  {
    lang: "vi",
    slug: "solana-sniper-bot-detection",
    date: "2026-12-10",
    title: "Sniper bot trên Solana: cách nhận ra ở slot mở bán",
    desc: "Sniper bot mua ngay slot đầu của pool. Cách đọc slot, phí ưu tiên, tuổi ví và mẫu bán để biết ai vào trước, họ còn giữ bao nhiêu, và phép đọc này dừng ở đâu.",
    keywords: "sniper bot solana, phát hiện sniper, ví mua slot đầu, jito sniper bundle, kiểm tra token mới solana, phí ưu tiên solana, sniper là gì",
    eyebrow: "Hướng dẫn 08 · Pháp chứng lệnh mua",
    h1: "Cách nhận ra sniper bot trong một vụ mở bán Solana",
    lede: "Mỗi token Solana mới đều có một đám đông chờ ở slot đầu, và phần lớn trong đó là phần mềm. Điều đó không tự nó xấu: một sniper mua rồi rời đi trong chín mươi giây là chi phí bạn tính được, còn một sniper vẫn giữ nửa nguồn cung là bức tường phía trên giá vào của bạn. Việc cần làm là phân biệt hai trường hợp đó bằng dữ liệu công khai miễn phí, và biết chỗ bằng chứng dừng lại.",
    badges: ["4 tín hiệu", "176 công cụ · miễn phí", "Dữ liệu công khai", "Không cần ví"],
    tldr: [
      "<b>Sniper</b> là phần mềm mua trong những slot đầu của một pool. Nó bình thường, được phép, và có mặt ở gần như mọi vụ mở bán không cần xin phép.",
      "<b>Slot mở bán là dấu hiệu đầu tiên</b>, <b>phí ưu tiên là dấu hiệu thứ hai</b>: một lệnh trả phí cao hơn trung bình mạng chỉ để thắng cuộc đua, không phải để đầu tư.",
      "<b>Con số quyết định</b> không phải có bao nhiêu sniper đã mua, mà là chúng còn giữ bao nhiêu nguồn cung ở mức giá bạn vào — <a href=\"/#scanPanel\">đọc slot đầu miễn phí tại đây</a>."
    ],
    quick: {
      head: "Nếu chỉ kiểm một thứ, hãy kiểm slot và mức phí",
      lines: [
        "<b>Sniper là phần mềm mua trong những slot đầu</b> khi pool vừa có thanh khoản. Nó không phải bằng chứng của một vụ lừa đảo.",
        "<b>Slot là dấu hiệu rõ nhất.</b> Những lệnh mua chung slot với lệnh đầu tiên của pool được ký trước khi token có thể giao dịch bằng tay.",
        "<b>Phí là dấu hiệu thứ hai.</b> Một ví trả phí ưu tiên hoặc tip Jito cao hơn nhiều so với trung bình đã trả tiền để thắng một cuộc đua.",
        "<b>Đừng đếm sniper, hãy đo phần nguồn cung chúng còn giữ.</b> Nguồn cung đã bán là chi phí đã trả; nguồn cung còn giữ là người bán đang chờ."
      ]
    },
    sections: [
      {
        h2: "Slot đầu tiên thực sự có gì",
        blocks: [
          { p: "Giao dịch đầu tiên của một pool là một khoảnh khắc, không phải một khoảng thời gian. Solana tạo một slot khoảng bốn trăm mili giây, và việc khởi tạo pool cùng lệnh hoán đổi đầu tiên có thể nằm trong cùng một slot. Sniper là chương trình đã biết địa chỉ mint, đã có giao dịch được ký sẵn, và bắn ngay khi thanh khoản xuất hiện." },
          { p: "Ba kiểu người tham gia xuất hiện trong khoảng đó, và hành vi sau đó của họ khác nhau:" },
          { ul: [
            "<b>Sniper</b> — mua trong một đến ba slot đầu, chốt lời vào đợt mua thật đầu tiên, rồi biến mất. Họ luôn định bán; câu hỏi là bán vào chi phí của ai.",
            "<b>Bundle</b> — nhiều ví mua như một bàn tay phối hợp, thường được nạp từ một nguồn, và thường vẫn còn giữ. Bundle có hướng dẫn riêng; trang này nói về phần mềm chạy đua.",
            "<b>MEV searcher</b> — không mua token vì câu chuyện của nó mà chen giữa một lệnh lớn đang tới và pool để lấy một phần tác động giá. Lệnh của họ trông giống sniper nhưng là con vật khác."
          ] },
          { p: "Khác biệt thực tế giữa ba kiểu này là chuyện gì xảy ra với giá sau phút đầu. Lệnh bán của sniper là chi phí cố định: nguồn cung quay lại pool và vụ mở bán chạy tiếp. Một bundle không bao giờ bán là một khối treo vĩnh viễn. Một searcher chỉ thoáng qua nhưng sẽ ăn một phần của mọi lệnh mua lớn." },
          { note: "Một cách hình dung hữu ích: sniper là thuế của vụ mở bán, bundle là khoản vay thế chấp. Thuế trả sớm và đau ít hơn người ta tưởng; khoản vay là thứ bạn thừa hưởng khi mua ở phút thứ năm." }
        ]
      },
      {
        h2: "Tín hiệu 1 — những lệnh mua cùng slot mở bán",
        blocks: [
          { p: "Mở danh sách giao dịch của token và đọc số slot của những lệnh sớm nhất. Nếu nhiều lệnh mua mang cùng số slot với lệnh đầu tiên của pool, những ví đó đã được chuẩn bị từ trước. Không có quy trình thủ công nào tạo ra bốn lệnh mua độc lập trong bốn trăm mili giây." },
          { p: "Cần ghi lại: số ví trong slot mở bán, cỡ của từng lệnh, và tổng phần nguồn cung chúng giữ. Điều nó chứng minh: có phối hợp và có biết trước. Điều nó không chứng minh: những ví đó còn giữ hay đã bán, hay người phát hành có liên quan — một sniper có thể là người lạ theo dõi API của launchpad." },
          { table: {
            head: ["Mẫu", "Nó gợi ý điều gì", "Nên cân bao nhiêu"],
            rows: [
              ["3–10 lệnh mua chung slot đầu, cỡ nhỏ, đều bán trong 5 phút", "Một sniper bot thương mại", "Rủi ro thấp — đã nằm trong giá"],
              ["Trên 10 lệnh trong hai slot đầu, cỡ giống nhau, không ai bán", "Một bundle có tổ chức còn giữ token", "Cao — coi phần nguồn cung đó là nguồn cung nội bộ"],
              ["Một lệnh rất lớn ở slot đầu, được nạp tiền vài phút trước", "Người trong dự án mua chính đường cong của mình", "Cao — xem lịch sử của người nạp tiền"],
              ["Lệnh mua đầu tiên đến sau 30–90 giây", "Người mua thật và bot chậm", "Bình thường của một vụ mở bán"]
            ]
          } },
          { fine: "Mẹo trên explorer: sắp xếp theo slot chứ không theo thời gian. Dấu thời gian trên block explorer bị làm tròn và một slot bận có thể chứa hàng chục giao dịch; số slot là thứ tự duy nhất mà Solana bảo đảm." }
        ]
      },
      {
        h2: "Tín hiệu 2 — mức phí họ trả để đến đó",
        blocks: [
          { p: "Mỗi giao dịch Solana mang một phí ưu tiên: số compute unit nhân với micro-lamport cho mỗi unit. Một lệnh hoán đổi bình thường vào ngày yên ắng trả vài nghìn lamport. Một giao dịch được thiết kế để vào đúng slot mở bán có thể trả gấp trăm lần, và nếu đi qua Jito bundle thì còn mang một khoản tip chuyển tới tip account của Jito trong cùng bundle nguyên tử." },
          { p: "Đây là dấu hiệu sạch nhất để phân biệt bot với một người đang hào hứng, vì một người không đặt được mức phí hung hãn như vậy trên ví điện thoại, và cũng không có lý do để làm thế. Đọc dòng phí của những giao dịch sớm nhất và các khoản tip, rồi so với phí của một lệnh giao dịch bình thường cùng ngày." },
          { ul: [
            "<b>Phí cao hơn hẳn trung vị</b> — ví đã trả tiền để được sớm. Đó là phần mềm.",
            "<b>Một khoản tip tới tip account của Jito trong cùng giao dịch</b> — lệnh đến dưới dạng bundle: nguyên tử, riêng tư cho tới khi landed, và được block engine sắp thứ tự thay vì hàng đợi công khai.",
            "<b>Phí bình thường, slot sớm</b> — có thể chỉ là bot theo dõi websocket của launchpad, không phải bundle sniper. Rẻ hơn cho họ và dễ theo dõi hơn cho bạn."
          ] },
          { p: "AutoCat đọc những giao dịch sớm nhất kèm phí và đánh dấu những ví vừa landed ở slot mở bán vừa trả phí bất thường, nên hai tín hiệu hiện cùng lúc thay vì nằm ở hai tab phải tự đối chiếu. <a href=\"/#scanPanel\">Bảng quét</a> cũng cho thấy các cờ RugCheck của token ngay bên cạnh, vì một sniper còn giữ hàng đáng lo hơn rất nhiều khi mint còn bị đóng băng được." }
        ]
      },
      {
        h2: "Tín hiệu 3 — tuổi ví, nguồn tiền và hình dạng túi",
        blocks: [
          { p: "Ví sniper là đồ dùng một lần. Chúng được tạo trước vụ mở bán ít lâu, được nạp một lượng SOL tròn nhỏ, dùng một hai lần, rồi bị bỏ. Một ví mà toàn bộ lịch sử là một lần nạp, một lần mua token này và một lần bán là một công cụ, không phải một nhà đầu tư." },
          { p: "Ba điều đáng ghi lại về mỗi ví ở slot mở bán, và cả ba đều tra miễn phí:" },
          { ol: [
            "<b>Người trả phí đầu tiên.</b> SOL cho giao dịch đầu tiên của ví đến từ đâu? Một nguồn nạp chung giữa các ví ở slot mở bán là khác biệt giữa mười người lạ và một người vận hành.",
            "<b>Tuổi ví lúc mở bán.</b> Được nạp vài phút hay vài giờ trước: tạo ra đúng cho việc này. Được nạp vài tuần trước với lịch sử giao dịch bình thường: một người, hoặc một bot dùng lại đã làm launchpad này một thời gian.",
            "<b>Cỡ túi so với số dư ví.</b> Một ví tiêu chín mươi phần trăm số dư cho một lệnh mua là phần mềm chạy một lệnh cố định. Một ví tiêu năm phần trăm hành xử như một người có thể mua thêm — hoặc hoảng."
          ] },
          { p: "Cùng những phép đọc làm lộ một bundle cũng làm lộ một vòng sniper: một người nạp, những lần nạp giống hệt, những lệnh mua cùng cỡ. Khác biệt là điều chúng làm tiếp theo, và đó là tín hiệu sau." }
        ]
      },
      {
        h2: "Tín hiệu 4 — mẫu bán, nơi tiền thật sự nằm",
        blocks: [
          { p: "Sniper bán theo hình. Lệnh bán đầu thường đến trong một hai phút sau lệnh mua thật đầu tiên, cỡ vừa đủ chốt lời mà không làm sập pool. Sau đó là một thang bán từng phần theo khoảng thời gian cố định hoặc theo mức giá cố định. Nếu vẽ lệnh bán của các ví ở slot mở bán lên biểu đồ, chúng sẽ tụ lại ở những thời điểm trông ngẫu nhiên trên đường giá và giống hệt nhau trong danh sách giao dịch." },
          { table: {
            head: ["Mẫu bán", "Cách hiểu", "Ý nghĩa cho lệnh vào của bạn"],
            rows: [
              ["Phần lớn ví mở bán đã bán trong 10 phút", "Một vòng sniper tiêu chuẩn", "Khối treo đã hết; vụ mở bán sạch hơn vẻ ngoài"],
              ["Ví mở bán bán 20–40% và giữ phần còn lại", "Sniper có luận điểm, hoặc một bundle mềm", "Coi như có nguồn cung chủ động phía trên bạn"],
              ["Ví mở bán không bán gì trong giờ đầu", "Hoặc là bundle, hoặc đội dự án giữ hàng của mình", "Giảm cỡ, hoặc chờ một lần kiểm lại"],
              ["Ví mở bán mua thêm sau lần giảm đầu", "Họ đang điều hành token, không phải sniper", "Coi biểu đồ là thứ được quản lý"]
            ]
          } },
          { p: "Đây là tín hiệu làm thay đổi quyết định. Một vụ mở bán có thể bị sniper mua sáu mươi phần trăm mà vẫn giao dịch được, nếu sniper đã rời đi. Một vụ mở bán có tám phần trăm là bundle vẫn có thể là bẫy, vì tám phần trăm đó là người bán chưa rời và biết rõ ai giữ mint authority." },
          { note: "Một thói quen hữu ích: chụp lại danh sách ví ở slot mở bán lúc bạn vào, rồi xem lại khi bạn đang lãi. Nếu vẫn đúng những ví đó và bạn là thanh khoản cho họ thoát, biểu đồ giá sẽ không nói cho bạn biết." }
        ]
      },
      {
        h2: "Phép đọc này không cho biết điều gì",
        blocks: [
          { p: "Nó không cho biết ý định. Một sniper bot không phải bằng chứng của một vụ lừa đảo; phần lớn launchpad sẽ nói sniper là phần bình thường của việc khám phá giá, và vài đội còn snipe chính vụ mở bán của mình để người lạ không làm trước. Phép kiểm cho biết ai đã vào sớm và họ còn ở đó hay không." },
          { p: "Nó cũng không thấy những giao dịch chưa từng được gửi. Một bundle thất bại, một sniper bị trả giá cao hơn, một lệnh bị huỷ trước khi landed — không thứ nào nằm on-chain. Nó cũng không thấy một người vận hành kiên nhẫn, người mua qua một ví trung gian mới ở mỗi lệnh." },
          { p: "Cuối cùng, nó không định giá rủi ro thay bạn. Kết quả là một danh sách ví, cỡ hàng còn lại của họ và mức giá họ đã mua. Biến nó thành cỡ vị thế là một quyết định riêng, và những công cụ miễn phí trên trang này giúp bạn làm quyết định đó — nhưng không làm thay." },
          { warn: "Không phải mọi lệnh mua sớm là bot, và không phải bot nào cũng là mối đe doạ. Sai lầm tốn tiền theo cả hai hướng là coi một lệnh mua ở slot mở bán như bằng chứng của một vụ rug, hoặc coi một phút đầu yên ắng như bằng chứng của một vụ mở bán sạch." }
        ]
      }
    ],
    howto: {
      name: "Cách kiểm tra một vụ mở bán Solana có sniper bot trong năm phút",
      description: "Đọc slot đầu, mức phí, người nạp tiền và các lệnh bán, rồi quyết định phần nguồn cung phía trên bạn đang rời đi hay đang ở lại.",
      totalTime: "PT5M",
      supply: "Địa chỉ mint",
      steps: [
        { name: "Mở những giao dịch sớm nhất", text: "Sắp theo slot chứ không theo thời gian, rồi tìm slot mà lệnh đầu tiên của pool landed. Ghi lại mọi lệnh mua chung slot đó." },
        { name: "Đếm số ví ở slot mở bán", text: "Ghi bao nhiêu ví, mỗi ví mua bao nhiêu, và tổng phần nguồn cung chúng lấy. Mười ví giữ sáu phần trăm khác với mười ví giữ bốn mươi phần trăm." },
        { name: "Đọc phí trên những lệnh đó", text: "So phí ưu tiên và khoản tip Jito với một lệnh bình thường cùng ngày. Phí gấp mười lần trung vị là phần mềm đã trả tiền để thắng cuộc đua." },
        { name: "Truy người nạp tiền đầu tiên của từng ví", text: "Dùng truy vết nguồn tiền hoặc một explorer để xem ai trả phí đầu tiên. Một người nạp chung biến một đám đông thành một người vận hành." },
        { name: "Xem họ còn giữ gì", text: "So lượng đã mua với số dư hiện tại. Nguồn cung đã bán là chi phí đã trả; nguồn cung còn giữ là một người bán đang chờ." },
        { name: "Viết luật vào trước khi mua", text: "Ghi phần trăm nội bộ tối đa bạn chấp nhận, danh sách ví sẽ kiểm lại, và cỡ vị thế chịu được nếu tất cả số đó bán cùng lúc." }
      ]
    },
    toolsHead: "Đọc slot mở bán miễn phí",
    toolsIntro: "Bốn màn hình của AutoCat trả lời câu hỏi về sniper bằng dữ liệu công khai, không ví và không đăng ký.",
    tools: [
      ["Bundle X-ray", "Nhóm những người mua đầu theo slot và theo người nạp chung, rồi in phần nguồn cung còn lại của cả nhóm.", "/#bubblePanel"],
      ["Truy vết nguồn tiền", "Đi ngược từ người trả phí đầu tiên của mỗi ví về địa chỉ đã tạo ra nó.", "/#scanPanel"],
      ["Bản đồ cá voi và cluster", "Vẽ quan hệ giữa các ví lớn để một vòng ví hiện ra ngay trên màn hình.", "/#whale-cluster"],
      ["Cờ RugCheck", "Mint và freeze authority, trạng thái LP và mức tập trung, ngay bên cạnh dữ liệu mở bán.", "/#scanPanel"]
    ],
    faq: [
      ["Snipe trên Solana có vi phạm pháp luật hay quy định không?", "Không. Mua một token ngay khi thanh khoản xuất hiện là giao dịch bình thường và phần lớn launchpad cho phép. Thứ bị vài nền tảng cấm là dùng API riêng của họ để lấy địa chỉ mint trước, và đó là chuyện giữa người vận hành bot với launchpad. Về phía bạn, câu hỏi không phải hợp pháp hay không mà là rủi ro: bao nhiêu nguồn cung nằm trong phần mềm đã mua ở một phần nhỏ giá của bạn."],
      ["Làm sao phân biệt sniper với một người mua sớm bình thường?", "Ba thứ cùng lúc: slot, phí và lịch sử ví. Một người mua sớm bình thường ở slot sau, trả phí ưu tiên bình thường, và có một ví có quá khứ — token khác, lệnh khác, số dư có từ trước vụ mở bán. Một sniper ở đúng slot mở bán, trả quá cao để có mặt, và ví của họ chỉ có đúng một giao dịch này."],
      ["Có sniper bot nghĩa là token sẽ rug à?", "Không. Phần lớn sniper là người vận hành độc lập, không chạm vào mint và chỉ bán vào đợt mua đầu. Rủi ro rug nằm ở mint: freeze authority, mint authority, transfer hook hay permanent delegate trên Token-2022, và ai giữ đủ nguồn cung để rút pool. Sniper kể về vụ mở bán; mint kể về token."],
      ["Jito bundle là gì và vì sao nó quan trọng ở đây?", "Jito bundle là một nhóm giao dịch được thực thi nguyên tử và đúng thứ tự bởi block engine của Jito, kèm một khoản tip trả cho tip account của Jito. Với sniper, nó nghĩa là landed trước hàng đợi công khai. Với bạn, nó nghĩa là một lệnh ở slot mở bán có thể không có phí ưu tiên nổi bật, chỉ có một khoản tip trong cùng giao dịch — nên đọc cả dòng phí lẫn các khoản tip trước khi kết luận một lệnh là bình thường."]
    ]
  }
];

module.exports = { GUIDES_INTL_VI2 };
