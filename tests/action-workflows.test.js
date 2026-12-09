#!/usr/bin/env node
/* =====================================================================
   /action.html — the three copy-paste workflows of playbook item 134.

   What happened on 2026-12-10: the traffic playbook asked for three more
   workflows on the Action landing page, because a visitor who installs the
   action is a permanent backlink and a CI user, and one example only shows
   one reason to install. The page now carries, after the ten-line starter:

     1 · a PR gate          fail-on-mint-authority: "true", an allowlist, a cap
     2 · a nightly watch    a cron, five written-down mints, no diff to find
     3 · a /scan comment    issue_comment, the comment body as `tokens`, gh reply

   A copy block that does not work is worse than no block: the reader blames
   the action when their YAML is wrong. So this test holds the three blocks
   to the action that actually ships:

     1. There are exactly three recipe blocks, each announced by its own
        `.cmd-k` file label, and each between 10 and 22 lines of YAML.
     2. Every `with:` key in a block is an input the action defines in
        action/action.yml, and every `steps.<id>.outputs.<name>` read is an
        output it defines — no invented knobs.
     3. Each block names the real action (`ij8055563-wq/auto-cat/action`) at
        the released tag `@action-v1`, and every `uses:` of another action is
        a versioned reference (no @main, no bare branch).
     4. The three triggers are pull_request, schedule and issue_comment; the
        nightly watch writes its five mints down instead of scanning a diff;
        the comment recipe replies with `gh`, and only it asks for a write.
     5. Nothing else on the page moved: the ten-line starter block, its copy
        button, the robots meta (index,follow since 2026-12-10) and the TOC
        all still hold.

   Run:  node tests/action-workflows.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const PAGE = path.join(ROOT, "action.html");
const ACTION = path.join(ROOT, "action", "action.yml");

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 400))); }
}

const html = fs.readFileSync(PAGE, "utf8");
const actionYml = fs.readFileSync(ACTION, "utf8");

/* ---------- the inputs and outputs the action really has ---------- */
const inputBlock = actionYml.slice(actionYml.indexOf("inputs:"), actionYml.indexOf("outputs:"));
const outputBlock = actionYml.slice(actionYml.indexOf("outputs:"), actionYml.indexOf("runs:"));
const INPUTS = Array.from(inputBlock.matchAll(/^  ([a-z][a-z0-9-]*):$/gm)).map(m => m[1]);
const OUTPUTS = Array.from(outputBlock.matchAll(/^  ([a-z][a-z0-9-]*):$/gm)).map(m => m[1]);
ok("the action defines its six inputs", INPUTS.length === 6, INPUTS);
ok("the action defines its four outputs", OUTPUTS.length === 4, OUTPUTS);
ok("tokens, allowlist, max-tokens and scan-changes are real inputs",
  ["tokens", "allowlist", "max-tokens", "scan-changes"].every(i => INPUTS.indexOf(i) !== -1), INPUTS);

/* ---------- 1. three recipe blocks, each with a file label ---------- */
/* Each recipe is a .cmd block: a .cmd-k label, a <pre><code> and a copy button. */
const cmdBlocks = Array.from(html.matchAll(/<span class="cmd-k">([^<]*)<\/span>[\s\S]*?<pre><code>([\s\S]*?)<\/code><\/pre>/g))
  .map(m => ({ label: m[1], code: m[2].replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">") }));

const RECIPES = cmdBlocks.filter(b => /\.github\/workflows\/[a-z-]+\.yml/.test(b.label));
ok("the page carries exactly four workflow blocks (starter + three recipes)", RECIPES.length === 4, RECIPES.map(b => b.label));

const later = RECIPES.slice(1);
ok("three recipe blocks follow the starter", later.length === 3, later.length);
later.forEach(b => {
  const lines = b.code.split("\n").filter(l => l.trim() !== "");
  ok(b.label.slice(0, 34) + "… is 10-22 lines of YAML", lines.length >= 10 && lines.length <= 22, lines.length);
  ok(b.label.slice(0, 34) + "… states its own line count honestly",
    (b.label.match(/(\d+) lines/) || [])[1] === String(lines.length),
    { said: (b.label.match(/(\d+) lines/) || [])[1], real: lines.length });
  ok(b.label.slice(0, 34) + "… names the file it goes in", /\.github\/workflows\/[a-z-]+\.yml/.test(b.label));
  ok(b.label.slice(0, 34) + "… has no tab characters", b.code.indexOf("\t") === -1);
  ok(b.label.slice(0, 34) + "… has no smart quote or NBSP", !/[\u2018\u2019\u201c\u201d\u00a0]/.test(b.code));
});

/* ---------- 2. only real inputs and outputs ---------- */
later.forEach(b => {
  const name = b.label.slice(0, 22);
  /* `with:` keys, both block style (indented key: value) and flow ({a: 1, b: 2}) */
  const withKeys = [];
  const withLines = b.code.split("\n");
  const flow = Array.from(b.code.matchAll(/with: \{([^}]*)\}/g)).forEach(m => {
    Array.from(m[1].matchAll(/([a-z][a-z0-9-]*):/g)).forEach(k => withKeys.push(k[1]));
  });
  withLines.forEach((line, i) => {
    if (/^\s+with:\s*$/.test(line)) {
      for (let j = i + 1; j < withLines.length; j += 1) {
        const m = withLines[j].match(/^\s{10,}([a-z][a-z0-9-]*):/);
        if (!m) break;
        withKeys.push(m[1]);
      }
    }
  });
  ok(name + "… passes at least one input", withKeys.length > 0, withKeys);
  const unknown = withKeys.filter(k => INPUTS.indexOf(k) === -1);
  ok(name + "… every input it passes exists in action.yml", unknown.length === 0, unknown);

  const reads = Array.from(b.code.matchAll(/steps\.[a-z-]+\.outputs\.([a-z-]+)/g)).map(m => m[1]);
  const badReads = reads.filter(o => OUTPUTS.indexOf(o) === -1);
  ok(name + "… every output it reads exists in action.yml", badReads.length === 0, badReads);
});

/* ---------- 3. the real action, at a fixed tag ---------- */
const uses = later.flatMap(b => Array.from(b.code.matchAll(/uses: (\S+)/g)).map(m => m[1]));
ok("every recipe uses the AutoCat action",
  uses.filter(u => u.indexOf("auto-cat") !== -1).length === 3, uses);
ok("every AutoCat action reference points at the action folder",
  uses.filter(u => u.indexOf("auto-cat") !== -1).every(u => u === "ij8055563-wq/auto-cat/action@action-v1"), uses);
ok("no recipe uses a floating ref",
  uses.every(u => /@(action-v\d+|v\d+(\.\d+){0,2})$/.test(u)), uses);
ok("actions/checkout, where used, is pinned to a major version",
  uses.filter(u => u.indexOf("actions/checkout@") === 0).every(u => /@v\d+$/.test(u)), uses);

/* ---------- 4. the three jobs are the three the playbook asked for ---------- */
const [gate, night, comment] = later.map(b => b.code);

ok("the gate runs on a pull request", /^on: pull_request$/m.test(gate), gate.split("\n")[1]);
ok("the gate fails the build on an active mint authority", /fail-on-mint-authority: "true"/.test(gate));
ok("the gate allowlists USDC's real mint",
  gate.indexOf("allowlist: EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v") !== -1);
ok("the gate reads the diff, so it checks out the repository", /actions\/checkout@v\d+/.test(gate));

ok("the watch runs on a cron schedule", /schedule:/.test(night) && /cron: "[0-9*\/ ,-]+"/.test(night), night.split("\n")[2]);
ok("the watch can also be started by hand", /workflow_dispatch:/.test(night));
const nightTokens = night.slice(night.indexOf("tokens:"));
const mints = Array.from(nightTokens.matchAll(/\b[1-9A-HJ-NP-Za-km-z]{32,44}\b/g)).map(m => m[0]);
ok("the watch writes down five mints", mints.length === 5, mints);
ok("the five are distinct", new Set(mints).size === 5, mints);
ok("the watch scans no diff, because a schedule has none", /scan-changes: "false"/.test(night));

ok("the comment job listens to issue_comment", /^on: issue_comment$/m.test(comment), comment.split("\n")[1]);
ok("the comment job only answers /scan", /startsWith\(github\.event\.comment\.body, '\/scan '\)/.test(comment));
ok("the comment body is handed to the action as `tokens`",
  /tokens: "\$\{\{ github\.event\.comment\.body \}\}"/.test(comment));
ok("the reply comes from gh", /gh issue comment "\$N"/.test(comment));
ok("the reply interpolates a shell default, not a GitHub expression, for an empty output",
  /\$\{MINTING:-none\}/.test(comment), /MINTING:\$\{?/.exec(comment));

const writePerms = later.map(b => (/issues: write/.test(b.code) || /pull-requests: write/.test(b.code)));
ok("only the comment recipe asks for a write permission", writePerms[0] === false && writePerms[1] === false && writePerms[2] === true, writePerms);
ok("no recipe asks for contents: write", later.every(b => !/contents: write/.test(b.code)));

/* ---------- 5. nothing else on the page moved ---------- */
ok("the ten-line starter is still the first workflow block",
  /name: Solana token check/.test(RECIPES[0].code) && RECIPES[0].code.split("\n").filter(l => l.trim()).length === 10,
  RECIPES[0].code.split("\n").filter(l => l.trim()).length);
const copyButtons = (html.match(/<button type="button" class="copy" data-copy/g) || []).length;
ok("the starter still ships its copy button, and the three recipes have one each", copyButtons === 8, copyButtons);
ok("the recipes sit between the workflow and the real-run section",
  html.indexOf('id="recipes"') > html.indexOf('id="workflow"') && html.indexOf('id="recipes"') < html.indexOf('id="run"'));
ok("the table of contents points at the recipes",
  html.indexOf('<a href="#recipes">Three more workflows</a>') !== -1);
ok("the page is index,follow since 2026-12-10, so its canonical can be pointed at from outside",
  /<meta name="robots" content="index,follow,max-image-preview:large">/.test(html));
ok("the page still loads no third-party script", !/<script[^>]+src="https?:\/\//.test(html));
ok("the page still states it is not financial advice", /Not financial advice/.test(html));

if (failures) {
  console.error("\n" + failures + " action workflow check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll action workflow checks passed (three recipes, real inputs, real tag, one write permission).");
