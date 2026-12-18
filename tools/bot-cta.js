#!/usr/bin/env node
/* =====================================================================
   The Telegram bot CTA that every language door carries.

   Until 2026-12-18 the twelve language roots (/ko/ … /tl/) and the ten
   localized guide hubs (/ko/guides/ … /fr/guides/) were the only rooms in
   the tree with no door to @autocat_sol_ai_bot: a reader who arrived in
   Korean, Japanese, Chinese, Spanish, French, German, Portuguese,
   Vietnamese, Indonesian, Turkish, Hindi or Filipino could read ten
   guides about the check and still had no one-tap way to run it. The
   English hub had carried the block since /guides/ was rebuilt, so the
   gap was a missing translation, not a missing design.

   The block is the same `.tgb` component the English hub uses (legal.css),
   so nothing new is styled: a bold lead line, one sentence of body, and
   two anchors — open the bot, add it to a group. Open carries
   ?start=web_lang, the payload the localized guides already send and the bot
   already counts for "the language pages" (2026-12-18, 1218r: the 118
   language doors no longer share /easy/'s ?start=easy and pollute E01),
   so no new deep-link contract is introduced.

   Copy lives here, one block per language, because two of the pages that
   print it are hand-written and the other twelve are built: a second
   typing of the same sentence would drift, so the hubs are checked against
   this file (tests/lang-hub-bot-cta.test.js) rather than trusted.

   Used by: build-lang-roots.js (the twelve roots), and written into the
   ten hand-written hubs by the same function.
   ===================================================================== */
"use strict";

const BOT_URL = "https://t.me/autocat_sol_ai_bot?start=web_lang";
const GROUP_URL = "https://t.me/autocat_sol_ai_bot?startgroup=true";

const BOT_CTA = {
  ko: {
    label: "텔레그램 봇에서 열기",
    title: "🤖 이 가이드들이 설명하는 확인, 한 번의 탭으로.",
    body: "봇에 솔라나 주소를 붙여넣으면 약 3초 만에 시장 패널과 RugCheck 요약을 보여줍니다. 명령 30개, 무료, 지갑도 가입도 필요 없습니다.",
    open: "AutoCat 봇 열기 ↗",
    group: "➕ 그룹에 추가 ↗"
  },
  ja: {
    label: "Telegram ボットで開く",
    title: "🤖 これらのガイドで説明している確認を、ワンタップで。",
    body: "ボットに Solana のアドレスを貼り付けると、約3秒でマーケットパネルと RugCheck の要約が出ます。コマンド30個、無料、ウォレットも登録も不要です。",
    open: "AutoCat ボットを開く ↗",
    group: "➕ グループに追加 ↗"
  },
  zh: {
    label: "在 Telegram 机器人中打开",
    title: "🤖 指南里讲的检查，一次点击就能做。",
    body: "把任意 Solana 地址发给机器人，约 3 秒后返回行情面板和 RugCheck 摘要。30 个命令，免费，不需要钱包，也不用注册。",
    open: "打开 AutoCat 机器人 ↗",
    group: "➕ 添加到群组 ↗"
  },
  es: {
    label: "Abrir en el bot de Telegram",
    title: "🤖 La comprobación que explican estas guías, en un toque.",
    body: "Pega cualquier dirección de Solana en el bot y devuelve el panel de mercado y el resumen de RugCheck en unos tres segundos: 30 comandos, gratis, sin monedero y sin registro.",
    open: "Abrir el bot de AutoCat ↗",
    group: "➕ Añadir a un grupo ↗"
  },
  fr: {
    label: "Ouvrir dans le bot Telegram",
    title: "🤖 La vérification décrite dans ces guides, en un geste.",
    body: "Collez une adresse Solana dans le bot : il renvoie le panneau de marché et le résumé RugCheck en trois secondes environ — 30 commandes, gratuit, sans portefeuille et sans inscription.",
    open: "Ouvrir le bot AutoCat ↗",
    group: "➕ Ajouter à un groupe ↗"
  },
  de: {
    label: "Im Telegram-Bot öffnen",
    title: "🤖 Die Prüfung aus diesen Anleitungen, mit einem Tipp.",
    body: "Eine Solana-Adresse in den Bot einfügen – nach etwa drei Sekunden kommen Marktpanel und RugCheck-Zusammenfassung zurück: 30 Befehle, kostenlos, ohne Wallet und ohne Anmeldung.",
    open: "AutoCat-Bot öffnen ↗",
    group: "➕ Zu einer Gruppe hinzufügen ↗"
  },
  pt: {
    label: "Abrir no bot do Telegram",
    title: "🤖 A checagem que estes guias explicam, em um toque.",
    body: "Cole qualquer endereço Solana no bot e ele devolve o painel de mercado e o resumo do RugCheck em cerca de três segundos: 30 comandos, grátis, sem carteira e sem cadastro.",
    open: "Abrir o bot da AutoCat ↗",
    group: "➕ Adicionar a um grupo ↗"
  },
  vi: {
    label: "Mở trong bot Telegram",
    title: "🤖 Việc kiểm tra mà các bài này hướng dẫn, chỉ một lần chạm.",
    body: "Dán địa chỉ Solana vào bot, khoảng ba giây sau sẽ có bảng thị trường và tóm tắt RugCheck: 30 lệnh, miễn phí, không cần ví và không cần đăng ký.",
    open: "Mở bot AutoCat ↗",
    group: "➕ Thêm vào nhóm ↗"
  },
  id: {
    label: "Buka di bot Telegram",
    title: "🤖 Pemeriksaan yang dijelaskan panduan ini, sekali ketuk.",
    body: "Tempel alamat Solana apa pun ke bot, dan sekitar tiga detik kemudian tampil panel pasar serta ringkasan RugCheck: 30 perintah, gratis, tanpa wallet dan tanpa pendaftaran.",
    open: "Buka bot AutoCat ↗",
    group: "➕ Tambahkan ke grup ↗"
  },
  tr: {
    label: "Telegram botunda aç",
    title: "🤖 Bu rehberlerin anlattığı kontrol, tek dokunuşla.",
    body: "Solana adresini bota yapıştırın; yaklaşık üç saniye içinde piyasa paneli ve RugCheck özeti gelir: 30 komut, ücretsiz, cüzdan ve kayıt yok.",
    open: "AutoCat botunu aç ↗",
    group: "➕ Gruba ekle ↗"
  },
  hi: {
    label: "Telegram बॉट में खोलें",
    title: "🤖 इन गाइडों में बताई जाँच, एक टैप में।",
    body: "बॉट में कोई भी Solana पता पेस्ट करें, लगभग तीन सेकंड में मार्केट पैनल और RugCheck सारांश मिल जाता है — 30 कमांड, मुफ़्त, वॉलेट या साइन-अप की ज़रूरत नहीं।",
    open: "AutoCat बॉट खोलें ↗",
    group: "➕ ग्रुप में जोड़ें ↗"
  },
  tl: {
    label: "Buksan sa Telegram bot",
    title: "🤖 Ang pagsusuring itinuturo ng mga gabay na ito, isang tap lang.",
    body: "I-paste ang kahit anong Solana address sa bot at sa loob ng tatlong segundo may market panel at RugCheck summary na: 30 command, libre, walang wallet at walang sign-up.",
    open: "Buksan ang AutoCat bot ↗",
    group: "➕ Idagdag sa group ↗"
  }
};

/* Four spaces are the indent every page that prints this block keeps it at
   (the roots put it inside <main class="wrap">, the hubs inside <div
   class="wrap">), so the same string drops into both without re-indenting. */
function botCta(langCode) {
  const c = BOT_CTA[langCode];
  if (!c) throw new Error("no bot CTA copy for language " + langCode);
  return [
    '    <!-- ======================= TELEGRAM BOT CTA ======================= -->',
    '    <section class="tgb" aria-label="' + c.label + '">',
    '      <p><b>' + c.title + '</b> ' + c.body + '</p>',
    '      <div class="tgb-row">',
    '        <a class="tgb-go" href="' + BOT_URL + '" target="_blank" rel="noopener noreferrer">' + c.open + '</a>',
    '        <a class="tgb-grp" href="' + GROUP_URL + '" target="_blank" rel="noopener noreferrer">' + c.group + '</a>',
    '      </div>',
    '    </section>'
  ].join("\n");
}

module.exports = { BOT_CTA, botCta, BOT_URL, GROUP_URL };
