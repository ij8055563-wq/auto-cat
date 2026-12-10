/* =====================================================================
   Vietnamese guide batch 2 — the two pages that take /vi/ from three to
   five.

   The first Vietnamese batch answered the three questions a reader in
   Vietnam types first — rug pull, bundle wallets and LP burned or locked.
   Those three are the front door. The two pages this file writes are the
   next questions the same reader asks, each the Vietnamese half of a
   topic that already exists in other markets:

     1. /vi/guides/what-is-mint-authority.html
        what the mint authority is, where it is read, the three states
        that get confused on screen, and what revoking it does not fix
     2. /vi/guides/solana-wallet-drainer-signatures.html
        the four request types that empty a wallet, the routes they
        arrive by, and the ten minutes after a bad signature

   Same shape as the earlier batches: six sections, a three-line TL;DR, a
   quick-answer card, a HowTo of five steps, four free-tool cards and four
   FAQ entries. Copy is written in Vietnamese, with the on-chain terms
   (mint authority, freeze authority, LP, transfer hook, permanent
   delegate) kept in English the way a Vietnamese trader reads a chart.
   Free public data only, no wallet, no profit promise, no holder count,
   and a closing section on what the check cannot prove.
   ===================================================================== */
"use strict";

const GUIDES_INTL_VI = [

  /* ==================================================================
     VI · 4 — mint authority là gì
     ================================================================== */
  {
    lang: "vi",
    slug: "what-is-mint-authority",
    date: "2026-12-10",
    title: "Mint authority trên Solana là gì? Quyền đúc thêm token",
    desc: "Mint authority là địa chỉ có quyền tạo thêm nguồn cung của một token Solana. Đọc trường này ở đâu, ba trạng thái dễ nhầm trên màn hình và thu hồi quyền không giải quyết được gì.",
    keywords: "mint authority là gì, mint authority solana, quyền đúc token, thu hồi mint authority, freeze authority, kiểm tra token solana, nguồn cung token",
    eyebrow: "Hướng dẫn 04 · Trường đầu tiên",
    h1: "Mint authority là gì và vì sao phải đọc trường này trước",
    lede: "Mint authority là một địa chỉ duy nhất có quyền tạo thêm nguồn cung của một token. Chừng nào địa chỉ đó còn tồn tại, số token bạn đang giữ có thể thay đổi vào ngày mai mà không cần một lệnh bán nào trên thị trường. Vì vậy trường này được đọc trước biểu đồ, trước thanh khoản và trước số lượng ví.",
    badges: ["1 trường", "176 công cụ · miễn phí", "Dữ liệu công khai", "Không cần ví"],
    tldr: [
      "<b>Mint authority</b> là địa chỉ ký được lệnh mintTo, tức là tạo thêm nguồn cung. Trống nghĩa là nguồn cung cố định; có địa chỉ nghĩa là nó có thể tăng bất cứ lúc nào.",
      "<b>Trạng thái này đọc trong mint account</b>, không phải trên nhãn của launchpad hay trên trang của dự án.",
      "<b>Thu hồi quyền chỉ đóng một đường</b>: ví lớn, LP không khóa, freeze authority và các extension của Token-2022 vẫn như cũ — <a href=\"/#scanPanel\">kiểm tra miễn phí không cần ví tại đây</a>."
    ],
    quick: {
      head: "Một trường trong mint account trả lời nhiều câu hỏi",
      lines: [
        "<b>Trống</b> nghĩa là không ai đúc thêm được; nguồn cung đang lưu hành là toàn bộ nguồn cung mãi mãi.",
        "<b>Có địa chỉ</b> nghĩa là người giữ chìa khóa đó có thể tăng nguồn cung bất cứ lúc nào, kể cả khi LP đã đốt.",
        "<b>Không bảo đảm giá</b>: nguồn cung có thể bị bán ra, pool có thể vẫn mỏng, và cầu không tự thay đổi.",
        "<b>Xem cả mint của LP</b>, vì cùng quyền đó trên token LP có thể đổi cấu trúc pool và thanh khoản."
      ]
    },
    sections: [
      {
        h2: "Định nghĩa: một địa chỉ, một quyền",
        blocks: [
          { p: "Mỗi token SPL có một mint account. Trong đó có ba thứ quan trọng: nguồn cung đang lưu hành, số chữ số thập phân, và hai địa chỉ tùy chọn — mint authority và freeze authority. Mint authority là địa chỉ duy nhất ký được lệnh mintTo, nghĩa là tạo thêm nguồn cung." },
          { p: "Nếu trường này trống, không chìa khóa nào tăng được nguồn cung. Nguồn cung bị đóng lại: số đang lưu hành hôm nay là toàn bộ nguồn cung mãi mãi — trừ khi có người tự đốt token của mình." },
          { note: "Đừng nhầm trường này với chủ sở hữu của mint account. Owner của mint là chương trình SPL Token, không phải đội dự án. Thứ quyết định nguồn cung có tăng hay không là mint authority, không phải owner của account." }
        ]
      },
      {
        h2: "Vì sao đây là con số đầu tiên phải đọc",
        blocks: [
          { p: "Đúc thêm nguồn cung nghĩa là pha loãng phần của bạn. Với token có một tỷ đơn vị, in thêm một trăm triệu sẽ làm mỗi phần trăm bạn đang giữ mất khoảng chín phần trăm giá trị, mà giá chưa cần nhúc nhích. Đó là số học, không phải ý kiến." },
          { p: "Con đường rất thẳng: in thêm, bán vào pool, đẩy giá xuống. Không cần ai cho phép, không cần sửa hợp đồng, và người đã mua không chặn được. Vì vậy khi quyền này còn sống, các bước kiểm tra khác nhẹ đi rất nhiều." },
          { warn: "\"LP đã đốt\" không phải câu trả lời cho câu hỏi về mint authority. LP đóng thanh khoản; mint authority thay đổi nguồn cung. Hai con đường khác nhau nhưng dẫn tới cùng một khoản lỗ." }
        ]
      },
      {
        h2: "Đọc trường này trên explorer",
        blocks: [
          { p: "Dán địa chỉ mint vào Solscan hoặc Solana Explorer rồi mở phần mint. Chỉ cần tìm hai dòng: Mint Authority và Freeze Authority. Nhiều explorer hiển thị giá trị trống bằng dấu gạch, \"null\" hoặc \"disabled\"." },
          { table: {
            head: ["Màn hình hiện gì", "Nghĩa là gì", "Nên làm gì tiếp"],
            rows: [
              ["Quyền trống hoặc null", "không ai đúc thêm được", "đi tiếp sang thanh khoản và phân bổ"],
              ["Một địa chỉ ví", "một chìa khóa tăng nguồn cung bất cứ lúc nào", "đừng coi nguồn cung là cố định; giảm vị thế hoặc bỏ qua"],
              ["Một chương trình hoặc PDA", "có thể đúc, nhưng theo luật của chương trình", "đọc chương trình, đừng chỉ nhìn tên"],
              ["Freeze authority còn sống", "tài khoản của bạn có thể bị đóng băng khi bán", "rủi ro riêng, thường nặng hơn"]
            ]
          } },
          { p: "Nơi thứ hai nên xem là lịch sử của mint. Nếu nguồn cung tăng sau khi mở bán và trước khi thu hồi quyền, ai đó đã in thêm — và điều quan trọng là số token đó đi đâu." }
        ]
      },
      {
        h2: "Ba trạng thái dễ nhầm trên màn hình",
        blocks: [
          { p: "Trên thực tế, gần như mọi lỗi đọc đều đến từ ba trường hợp này, và cả ba thường được trình bày trên trang dự án như cùng một chuyện." },
          { ul: [
            "<b>Nhãn \"đã từ bỏ quyền\" của launchpad</b> — nói về quyền của launchpad trên token nó tạo, không nhất thiết là mint của bạn. Tài liệu gốc là mint account.",
            "<b>Quyền nằm ở một chương trình</b> — địa chỉ chương trình hoặc PDA cũng đúc được. Đó có thể là hợp đồng phát hành minh bạch, nhưng quyền vẫn tồn tại và phụ thuộc vào mã nguồn.",
            "<b>Mint đã thu hồi nhưng freeze còn sống</b> — nguồn cung cố định mà tài khoản vẫn có thể bị đóng băng. Một phép đọc đúng không thay cho phép còn lại."
          ] },
          { note: "Khi hai nguồn nói khác nhau, mint account thắng. Nhãn, trang web và bài đăng là lời khai; trường trong mint là trạng thái thật." }
        ]
      },
      {
        h2: "Thu hồi thế nào và điều gì không thay đổi",
        blocks: [
          { p: "Thu hồi là lệnh SetAuthority với loại mintTokens và địa chỉ mới để trống, ký bởi chìa khóa đang giữ quyền. Sau đó không có lệnh nào đặt lại trường này: thu hồi là vĩnh viễn, và chính sự vĩnh viễn đó làm phép kiểm tra có giá trị." },
          { p: "Thu hồi không trả lại nguồn cung đã in, không chặn một ví lớn bán ra, không tạo khóa LP, không gỡ extension của Token-2022 và không đóng băng được gì. Mỗi thứ đó là một trường khác, với một phép đọc khác." },
          { ul: [
            "<b>Freeze authority</b> — vẫn tách riêng; thu hồi một quyền không thu hồi quyền kia.",
            "<b>Permanent delegate và transfer hook</b> — trên Token-2022 vẫn còn hiệu lực dù mint authority đã trống.",
            "<b>Nguồn cung đã in</b> — vẫn nằm nguyên chỗ cũ; điều thay đổi là không ai in thêm được nữa."
          ] }
        ]
      },
      {
        h2: "Trường trống không chứng minh điều gì",
        blocks: [
          { p: "Khi mint authority đã thu hồi, nguồn cung là cố định — chỉ vậy. Một token có nguồn cung cố định, pool hai mươi nghìn đô và ba ví giữ nửa nguồn cung vẫn là chỗ đắt để bước vào." },
          { p: "Ý định cũng không đọc được: một dự án có thể giữ quyền để phát hành, làm quỹ hoặc làm cầu nối và vẫn minh bạch; một dự án khác thu hồi xong rồi bán vị thế cũ ngay hôm sau. Trường này đo quyền, không đo tư cách." },
          { warn: "Đọc trường này trước, rồi đọc phần còn lại. Mint authority là câu hỏi đầu tiên vì câu trả lời chỉ có hai lựa chọn và rẻ để kiểm, không phải vì nó kết thúc câu chuyện." }
        ]
      }
    ],
    howto: {
      name: "Kiểm tra mint authority của một token",
      description: "Bốn phép đọc bằng dữ liệu công khai miễn phí; phép cuối bắt được thứ mà một trường không cho thấy.",
      totalTime: "PT3M",
      supply: "Địa chỉ mint",
      steps: [
        { name: "Đọc trường quyền", text: "Mở báo cáo RugCheck cho mint, hoặc thẻ quét của AutoCat, và tìm mint authority. Hoặc là một địa chỉ, hoặc trống — trống nghĩa là đã thu hồi." },
        { name: "Xác định ai đang giữ", text: "Nếu có địa chỉ, mở trên Solscan: ví thường là một chìa khóa, multisig hiện ra như account của chương trình, còn quyền của launchpad nhận ra qua program id." },
        { name: "So nguồn cung theo thời gian", text: "Mở lịch sử của mint và tìm lệnh đúc. Nguồn cung tăng sau khi mở bán và trước khi thu hồi nghĩa là đã có lần in thêm — xem ai nhận số token đó." },
        { name: "Xem chương trình của token", text: "Nếu mint thuộc Token-2022, liệt kê extension: permanent delegate, transfer hook, transfer fee và non-transferable thêm những quyền mà thu hồi không gỡ được." },
        { name: "Kiểm tra freeze authority", text: "Dòng bên cạnh quyết định tài khoản của bạn có bị đóng băng được hay không. Thu hồi mint không thu hồi freeze: cả hai phải trống thì tài khoản mới tự do." }
      ]
    },
    toolsHead: "Bốn màn hình miễn phí cho trường này",
    toolsIntro: "Toàn bộ bằng dữ liệu công khai, không ví và không đăng ký — đúng những gì bạn sẽ đọc thủ công trên explorer, gom vào một màn hình.",
    tools: [
      ["Bảng RugCheck", "Quyền mint và freeze, trạng thái LP và mức tập trung trên một thẻ, chỉ cần dán mint.", "/#scanPanel"],
      ["Danh sách extension Token-2022", "Các extension của mint và điều mỗi extension cho phép làm với số dư của bạn.", "/#scanPanel"],
      ["Lịch sử nguồn cung", "Nguồn cung đổi lúc nào, bao nhiêu và token được đúc vào tài khoản nào.", "/scan/"],
      ["289 bản quét đã đọc", "Ví dụ thật về mint đã thu hồi, mint còn quyền và mint Token-2022 để so với token của bạn.", "/scan/"]
    ],
    faq: [
      ["Mint authority đã thu hồi có thể khôi phục được không?", "Không. Thu hồi để trường quyền trống, và chương trình token không có lệnh nào đặt lại giá trị đó. Chính tính vĩnh viễn này làm phép kiểm tra có ý nghĩa, và cũng là lý do một dự án nghiêm túc công bố giao dịch thu hồi thay vì yêu cầu bạn tin vào một nhãn."],
      ["Nếu đội dự án đúc thêm token thì chuyện gì xảy ra?", "Tổng nguồn cung tăng và token mới rơi vào tài khoản do bên có quyền chọn. Nếu số đó được bán vào pool, giá giảm và mọi người đang giữ bị pha loãng ngay trong cùng giao dịch. Không ai được thông báo và không ai được bỏ phiếu; tín hiệu đầu tiên thường là biểu đồ."],
      ["Mint authority còn mở có luôn là scam không?", "Không. Một số token giữ quyền để phát hành thêm, làm quỹ dự án hoặc làm cầu nối, và một phần trong đó vận hành minh bạch. Nhưng quyền này rất bất đối xứng: bên giữ có thể pha loãng bạn mà không báo trước, còn ý định thì không nhìn thấy. Hãy coi đó là một quyền phải trừ vào kích thước vị thế, không phải bằng chứng gian lận."],
      ["Làm sao kiểm tra mint authority miễn phí?", "Dán mint vào báo cáo công khai của RugCheck hoặc vào terminal AutoCat rồi đọc dòng mint authority; cả hai đọc thẳng mint account. Để tự xác minh, mở mint trên Solscan hoặc Solana Explorer, nơi trường này nằm trong phần tóm tắt tài khoản. Chỉ mất vài giây, không cần ví và không cần đăng ký."]
    ]
  },

  /* ==================================================================
     VI · 5 — chữ ký của drainer
     ================================================================== */
  {
    lang: "vi",
    slug: "solana-wallet-drainer-signatures",
    date: "2026-12-10",
    title: "Ví Solana bị rút sạch: bốn loại chữ ký cần đọc",
    desc: "Drainer không cần seed của bạn, chỉ cần một chữ ký. Bốn loại yêu cầu làm sạch ví Solana, cách đọc từng loại và mười phút đầu tiên sau khi đã ký nhầm.",
    keywords: "ví solana bị rút, wallet drainer, chữ ký đáng ngờ solana, thu hồi approve, ví bị hack solana, lừa đảo airdrop, set authority",
    eyebrow: "Hướng dẫn 05 · An toàn ví",
    h1: "Ví Solana bị rút sạch: bốn loại chữ ký cần đọc",
    lede: "Một drainer không cần cụm từ khôi phục của bạn và không cần xâm nhập gì cả. Nó chỉ cần một chữ ký của bạn, đưa ra khi bạn tưởng đó là việc khác. Bài này chỉ ra bốn yêu cầu làm sạch một chiếc ví, những con đường chúng đi tới, và mười phút đầu tiên sau khi đã lỡ ký.",
    badges: ["4 loại yêu cầu", "176 công cụ · miễn phí", "Dữ liệu công khai", "Không cần ví"],
    tldr: [
      "<b>Cả vụ rút ví gói trong một chữ ký.</b> Đọc giao dịch trước khi duyệt là toàn bộ phòng thủ — không có lớp thứ hai phía sau.",
      "<b>Bốn yêu cầu</b> làm sạch ví: approve, transfer, close account và set authority. Token Token-2022 có thể thêm loại thứ năm là permanent delegate.",
      "<b>Nếu đã ký</b>: thu hồi approve, chuyển phần còn lại sang ví mới và kiểm tra xem quyền có bị đổi — <a href=\"/#scanPanel\">kiểm tra miễn phí không cần ví tại đây</a>."
    ],
    quick: {
      head: "Thứ rút sạch ví không phải một vụ hack, mà là một lần đồng ý",
      lines: [
        "<b>Approve</b> cho chìa khóa khác quyền tiêu token của bạn. Đây là yêu cầu phổ biến nhất và cũng dễ bị bỏ qua nhất.",
        "<b>Transfer</b> chuyển số dư ngay lập tức. Một vụ rút có thể trông như giao dịch bình thường khi giao diện che số tiền.",
        "<b>Close account và set authority</b> gần như không bao giờ hợp lý với người chỉ muốn mua hoặc nhận thứ gì đó.",
        "<b>Từ chối không mất gì</b>: không có chữ ký thì không có giao dịch, và ví vẫn nguyên."
      ]
    },
    sections: [
      {
        h2: "Vụ rút thật ra diễn ra thế nào",
        blocks: [
          { p: "Hình ảnh hacker đột nhập máy chủ không mô tả điều xảy ra trên Solana. Ở đây, một giao dịch chỉ làm đúng những gì nó ghi, và nó chỉ tồn tại sau khi bạn ký. Vụ rút là một giao dịch được dựng lên để trông giống việc khác: nhận airdrop, xác minh ví, nhận token thưởng." },
          { p: "Vì vậy phòng thủ luôn giống nhau: đọc những gì ví hiển thị trước khi duyệt. Khi ví hiện chương trình, lệnh và số tiền, đọc là đủ để từ chối. Khi ví chỉ hiện một dòng tóm tắt chung chung, bản thân yêu cầu đó đã đáng ngờ." },
          { note: "Không trang web tử tế nào hỏi cụm từ khôi phục của bạn. Yêu cầu seed không phải một vụ rút tinh vi: đó là phiên bản thô nhất của cùng một vụ trộm, và cần đóng ngay." }
        ]
      },
      {
        h2: "Bốn loại yêu cầu",
        blocks: [
          { p: "Mọi vụ rút đáng biết đều là tổ hợp của vài lệnh chuẩn. Chúng tồn tại để dùng hợp pháp, và chính điều đó làm chúng hiệu quả." },
          { table: {
            head: ["Yêu cầu", "Làm gì", "Đọc gì trước khi ký"],
            rows: [
              ["Approve (delegate)", "cho chìa khóa khác quyền tiêu token của bạn", "địa chỉ delegate và mức có phải vô hạn không"],
              ["Transfer", "chuyển SOL hoặc token ngay", "địa chỉ nhận và số tiền chính xác"],
              ["Close account", "đóng tài khoản và chuyển số dư sang nơi khác", "ai nhận số dư khi đóng"],
              ["Set authority", "đổi chủ của mint hoặc của tài khoản", "chủ mới có phải địa chỉ bạn không biết"],
              ["Permanent delegate (Token-2022)", "cho một chìa khóa quyền chuyển số dư mãi mãi", "mint có extension này trước khi bạn vào"]
            ]
          } },
          { p: "Một giao dịch có thể xếp nhiều lệnh: một approve, một transfer và một close ngay trong cùng yêu cầu. Đó là lý do thói quen đúng là đọc cả danh sách, không phải học thuộc tên những lệnh nguy hiểm." },
          { warn: "Approve với mức vô hạn là đường rút im lặng nhất. Sau khi ký, bên kia có thể chờ hàng tuần rồi tiêu bất cứ lúc nào, không cần yêu cầu mới và không cần bạn xác nhận lại." }
        ]
      },
      {
        h2: "Năm con đường drainer đi tới",
        blocks: [
          { ul: [
            "<b>Airdrop giả</b> — trang nói bạn vừa nhận token và đòi một chữ ký để \"nhận\", trong khi lệnh thật là approve.",
            "<b>Link trong chat</b> — Discord, Telegram và X với link rút gọn mở ra trang sao chép của dự án thật.",
            "<b>Mint giả</b> — trang mở bán bắt chước bản gốc và đòi approve trước khi \"mở khóa\" việc mua.",
            "<b>Trang \"xác minh ví\"</b> — yêu cầu kết nối đi kèm một chữ ký không phải chỉ đọc.",
            "<b>Quảng cáo trả tiền</b> — kết quả đầu tiên khi tìm tên dự án thường là bản sao có trả phí."
          ] },
          { p: "Không con đường nào cần bạn mắc lỗi kỹ thuật. Tất cả đều dựa vào sự vội: trang càng tỏ ra gấp, càng nên đọc chậm." }
        ]
      },
      {
        h2: "Đọc yêu cầu ngay trong ví",
        blocks: [
          { ol: [
            "Mở phần chi tiết giao dịch, không mở phần tóm tắt. Tóm tắt là chữ của trang web; chi tiết là của ví.",
            "Xem chương trình được gọi: nếu là chương trình token, đọc đúng lệnh; nếu là chương trình lạ, dừng lại.",
            "Tìm địa chỉ delegate, địa chỉ nhận và chủ mới. Nếu có địa chỉ bạn không biết, đừng ký để \"thử\".",
            "Xem có nhiều hơn một lệnh trong cùng giao dịch không. Một yêu cầu đơn giản bỗng thành ba yêu cầu thì không còn đơn giản.",
            "Nếu không đọc được, từ chối. Từ chối không mất gì: giao dịch không tồn tại cho tới khi có chữ ký."
          ] },
          { fine: "Nên có một ví riêng để thử trang mới. Ví giữ tiền không cần biết trang đang thịnh hành — tách ra chỉ tốn một khoản phí và giải quyết phần lớn vấn đề." }
        ]
      },
      {
        h2: "Nếu đã ký: mười phút đầu tiên",
        blocks: [
          { ol: [
            "Thu hồi mọi approve, bắt đầu từ token còn giá trị. Có thể làm trong phần quyền của ví hoặc đọc thẳng các token account.",
            "Chuyển SOL và token còn lại sang một ví mà chìa khóa chưa từng lộ. Làm việc này trước khi tìm hiểu: kẻ tấn công có thể đang chờ lần nạp tiếp theo.",
            "Tìm lệnh SetAuthority trên bất kỳ mint nào bạn sở hữu. Nếu có, mint không còn là của bạn và thu hồi không đảo ngược được.",
            "Ngừng dùng địa chỉ đó để approve và kết nối. Coi nó như đã bị lộ, kể cả sau khi đã dọn hết.",
            "Đừng trả tiền cho dịch vụ \"lấy lại tiền\". Solana không có hoàn tiền, và người đề nghị lấy lại đang nhắm vào phần còn lại."
          ] },
          { warn: "Tốc độ quan trọng hơn việc tìm hiểu. Mỗi phút dành để hiểu chuyện gì đã xảy ra là một phút approve vẫn còn sống." }
        ]
      },
      {
        h2: "Phép kiểm tra này không cứu được gì",
        blocks: [
          { p: "Một chữ ký đã gửi thì không rút lại được. Nếu giao dịch đã xác nhận, số tiền đã đi và không quay lại: giao dịch trên Solana là chung thân, không hoàn tiền, không có quy trình phục hồi." },
          { p: "Đọc giao dịch cũng không bảo vệ khỏi một mint xấu. Token có transfer hook, phí cao hoặc freeze authority vẫn tồn tại sau khi bạn đã qua cửa ví; với loại đó, đường đúng là <a href=\"/vi/guides/solana-token-check-before-buying.html\">kiểm tra trước khi mua</a>." },
          { fine: "Hai thói quen giải quyết gần hết rủi ro: đọc từng yêu cầu trước khi ký, và giữ một ví cho tiền, một ví để thử. Không cái nào cần công cụ trả phí." }
        ]
      }
    ],
    howto: {
      name: "Rà lại ví sau một chữ ký đáng ngờ",
      description: "Bốn bước trong những phút đầu, theo thứ tự những gì còn cứu được.",
      totalTime: "PT6M",
      supply: "Địa chỉ ví",
      steps: [
        { name: "Thu hồi các approve đang mở", text: "Mở phần quyền của ví hoặc đọc thẳng các token account. Thu hồi từng delegate, bắt đầu từ token còn giá trị." },
        { name: "Chuyển phần còn lại", text: "Gửi SOL và token còn lại sang ví có chìa khóa chưa từng lộ. Làm trước khi tìm hiểu, vì kẻ tấn công có thể đang chờ lần nạp sau." },
        { name: "Tìm thay đổi quyền", text: "Tìm lệnh SetAuthority trên mint bạn sở hữu. Nếu đã xảy ra, mint không còn là của bạn và thu hồi không đảo ngược được." },
        { name: "Ngừng dùng lại địa chỉ", text: "Coi địa chỉ đó là đã bị lộ cho mọi approve và kết nối sau này, kể cả khi đã dọn sạch những gì từng mở." },
        { name: "Ghi lại chuyện đã xảy ra", text: "Ghi chương trình bị gọi, lệnh và địa chỉ nhận. Đây là thứ giúp nhận ra cùng một cái bẫy ở link tiếp theo." }
      ]
    },
    toolsHead: "Bốn màn hình miễn phí để xem trước khi ký",
    toolsIntro: "Đọc dữ liệu công khai, không kết nối ví và không đăng ký — để thấy giao dịch làm gì trước khi bấm.",
    tools: [
      ["Quét token", "Các extension Token-2022, gồm permanent delegate và transfer hook, những thứ vẫn còn sau khi đã thu hồi approve.", "/#scanPanel"],
      ["Kiểm tra trước khi mua", "Thứ tự tám bước để không bước vào một mint đã khóa sẵn từ đầu.", "/#scanPanel"],
      ["289 bản quét đã đọc", "Ca thật về token có hook, phí và đóng băng, để nhận ra mẫu hình.", "/scan/"],
      ["Hướng dẫn rug pull", "Năm con đường của rug pull và dấu vết mỗi đường để lại trên chuỗi.", "/vi/guides/solana-rugpull-check.html"]
    ],
    faq: [
      ["Drainer có lấy được cụm từ khôi phục của tôi không?", "Không cần. Một approve hoặc một transfer là đủ làm sạch ví, và cả hai đều không hỏi chìa khóa. Những trang đòi cụm từ khôi phục đang chạy phiên bản thô hơn của cùng vụ trộm và phải đóng ngay, không nhập gì cả."],
      ["Nếu tôi từ chối ký thì sao?", "Không có gì xảy ra. Không giao dịch nào tồn tại trước chữ ký của bạn, và một yêu cầu bị từ chối để ví nguyên vẹn. Toàn bộ rủi ro nằm ở chữ ký bạn gửi, và đó là lý do đọc yêu cầu trước khi duyệt chính là toàn bộ phòng thủ."],
      ["Bị rút rồi có lấy lại được tiền không?", "Không. Giao dịch trên Solana là chung thân, không có hoàn tiền hay quy trình phục hồi. Ai liên hệ sau đó đề nghị lấy lại tiền là đang chạy vụ lừa thứ hai, nhắm vào chính chiếc ví đó hoặc vào một khoản phí trả trước."],
      ["Approve có phải con đường duy nhất để bị rút?", "Không. Transfer, close account, set authority và một token account bị dựng đều tồn tại, và một giao dịch có thể xếp nhiều lệnh. Vì vậy thói quen là đọc các lệnh, thay vì học thuộc tên một lệnh nguy hiểm."],
      ["Thu hồi approve trên Solana làm thế nào?", "Phần lớn ví có mục quyền hoặc kết nối, liệt kê delegate theo từng token, mỗi dòng có nút thu hồi. Nếu ví không hiện, có thể đọc các token account và thu hồi qua chương trình token. Mỗi lần thu hồi tốn một khoản phí nhỏ, và nên bắt đầu từ token còn giá trị."]
    ]
  }

];

module.exports = { GUIDES_INTL_VI };
