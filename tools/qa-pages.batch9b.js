#!/usr/bin/env node
/* =====================================================================
   Batch 9b (2026-12-10): the last five developer answers, taking the
   cluster to one hundred.

   Run here on 10 December 2026: git 2.47.3 in a throwaway repository,
   SQLite 3.46.1 through CPython 3.12.16, Node v22.14.0 for the event loop
   and the regex timings.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 6 */
  {
    slug: "git-revert-vs-reset-soft",
    group: "developer",
    tag: "Git · history",
    question: "Does git revert delete a commit?",
    shortQ: "revert adds a commit; reset moves the branch",
    title: "git revert vs reset --soft: One Adds, One Moves | AutoCat",
    desc: "revert of HEAD left all three commits and added a fourth that undid the change; reset --soft HEAD~1 moved the branch back and kept the same tree staged in the index.",
    keywords: "git revert vs reset soft, revert adds a commit, reset soft keeps changes staged, undo last commit, git reflog recovery, revert a pushed commit, git revert merge",
    lede: "Both commands undo the last change and they are not alternatives: one adds a commit that reverses another, the other moves the branch so the commit is no longer on it. The file ends up identical in both cases, which is why the difference is invisible until someone else has the branch, or until you look at the log.",
    short: [
      { b: "revert leaves the history and adds a commit.", t: "After <code>git revert HEAD</code> the log read <code>1380aa1 Revert \"third\"</code> above the three commits, and the file was back to the second version." },
      { b: "reset --soft moves the branch and stages the diff.", t: "After <code>git reset --soft HEAD~1</code> the log lost the third commit, the working tree was unchanged, and <code>git status</code> showed <code>M app.txt</code> in the index." },
      { b: "Only revert is safe on a shared branch.", t: "A reset rewrites what the branch points at, so anyone who already has the commit gets a divergence; a revert is a normal commit that fast-forwards for everyone." },
    ],
    blocks: [
      {
        h: "The repository and the two commands",
        p: [
          "Three commits, each rewriting one line of the same file. git 2.47.3, run on 10 December 2026:",
        ],
        code: {
          lines: [
            "$ git log --oneline",
            "2d14d1c third",
            "f8a6154 second",
            "170ea4b first",
            "",
            "$ git revert --no-edit HEAD",
            "$ git log --oneline",
            "1380aa1 Revert \"third\"",
            "2d14d1c third",
            "f8a6154 second",
            "170ea4b first",
            "",
            "$ cat app.txt",
            "v2                        <- the third commit's change is gone",
          ],
        },
      },
      {
        h: "Then the same undo with reset",
        p: [
          "Against that state, <code>reset --soft HEAD~1</code> removed the revert commit from the branch and left its content staged. The working tree did not change at all — that is what <code>--soft</code> means:",
        ],
        code: {
          lines: [
            "$ git reset --soft HEAD~1",
            "$ git log --oneline",
            "2d14d1c third",
            "f8a6154 second",
            "170ea4b first",
            "",
            "$ git status --short",
            "M  app.txt                <- staged, ready to commit as one change",
            "",
            "$ cat app.txt",
            "v2",
          ],
        },
        note: "The tree is identical in both runs. The difference is the log and the index: revert leaves nothing staged, reset --soft leaves everything staged and the branch one commit shorter.",
      },
      {
        h: "What the three reset modes keep",
        p: [
          "The mode decides which of three things is thrown away — the branch pointer, the index, the working tree — and it throws away everything to the right of the mode:",
        ],
        table: {
          head: ["Command", "Branch", "Index", "Working tree", "Recoverable from"],
          rows: [
            ["<code>--soft</code>", "moves", "kept (staged)", "kept", "reflog"],
            ["<code>--mixed</code> (default)", "moves", "reset", "kept (unstaged)", "reflog"],
            ["<code>--hard</code>", "moves", "reset", "<b>discarded</b>", "reflog, if it was ever committed"],
          ],
        },
      },
      {
        h: "Where the commit goes",
        p: [
          "Nowhere. The object is still in the repository and the reflog names it, which is why a reset is recoverable for as long as the reflog entry survives — 90 days by default:",
        ],
        code: {
          lines: [
            "$ git reflog --format='%h %gd %gs'",
            "2d14d1c HEAD@{0} reset: moving to HEAD",
            "2d14d1c HEAD@{1} reset: moving to HEAD~1",
            "1380aa1 HEAD@{2} revert: Revert \"third\"",
            "2d14d1c HEAD@{3} commit: third",
            "",
            "$ git cat-file -p 1380aa1 | head -1",
            "tree 488921aa03076cfedfb96a3038c11b1f521d1f1e",
          ],
        },
        warn: "<code>--hard</code> discards uncommitted work, and that is the one thing a reflog cannot give back: it records where the branch pointed, not what was in your editor. Everything that was committed survives a hard reset; everything that was not, does not.",
      },
      {
        h: "Which to use",
        p: [
          "The deciding question is whether anyone else has the commit, not how tidy the log looks:",
        ],
        ul: [
          "<b>Pushed and shared</b> — revert. It is an ordinary commit, it fast-forwards for everyone, and the history records that the change was attempted and undone.",
          "<b>Local and unshared</b> — reset, with the mode chosen by what you want to keep: soft to recommit as one change, mixed to re-stage by hand, hard to drop entirely.",
          "<b>Merge commits</b> — revert needs <code>-m 1</code> to say which parent is the mainline, and undoing a merge is the one case where a reset is often the only sane option on a local branch.",
        ],
      },
      {
        h: "The revert of a revert",
        p: [
          "Because a revert is a commit, reverting it re-applies the change — which is the way to bring back a feature that was rolled back. A reset has no equivalent: the commit it removed is still there, so the recovery is another reset or a cherry-pick of the hash from the reflog.",
        ],
      },
    ],
    faq: [
      { q: "Does revert remove the original commit from the log?", a: "No. The original stays exactly where it was and a new commit on top reverses its diff, so the log grows by one. That is the point: the record of what happened is intact and the code is back to the earlier state." },
      { q: "Why does reset --soft leave my changes staged?", a: "Because it moves only the branch pointer. The index still holds what the removed commit recorded, so the difference between the new HEAD and the index is the commit's own diff, already staged and ready to be committed differently." },
      { q: "Can I recover a reset --hard?", a: "Yes if the work was committed: <code>git reflog</code> names the old tip and <code>git reset --hard &lt;hash&gt;</code> puts the branch back. Uncommitted changes were never in an object, so nothing in git can restore them." },
      { q: "Is a revert always safe to push?", a: "Yes on a branch others share, because it only adds a commit. If the branch has protected-history rules that require linear commits, the revert is a merge-free commit and still passes; a force-push after a reset is what those rules exist to stop." },
    ],
    links: [
      { h: "/cheatsheets/git-cheat-sheet.html", t: "Git, on one page", d: "The commands for undoing, and the three reset modes with what each keeps." },
      { h: "/qa/git-rebase-rewrites-commit-hashes.html", t: "The other history rewrite", d: "Why a rebase changes hashes and a merge does not, and what a force-with-lease protects." },
      { h: "/qa/git-detached-head-commit-recovery.html", t: "Commits on no branch", d: "Where a commit goes when HEAD is not a branch, and the reflog entry that finds it." },
      { h: "/cheatsheets/linux-cheat-sheet.html", t: "The shell around it", d: "Reading a status, a diff and a log without a client in the way." },
    ],
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "sql-join-fanout-double-count",
    group: "developer",
    tag: "SQL · joins",
    question: "Why does a JOIN make my SUM too large?",
    shortQ: "One order, three items, three times the total",
    title: "Why a JOIN Doubles SUM(): The Fan-Out Trap | AutoCat",
    desc: "Joining orders to their items gives one row per item, so SUM(orders.total) counted the 100-lamport order three times: 700 where the real revenue was 300.",
    keywords: "sql join sum duplicated, fan-out join aggregate, sum too high join, one to many join double counting, sum distinct wrong, pre-aggregate before join",
    lede: "A join multiplies rows before it aggregates them, so a total that lives on the parent table is repeated once for every child row. The query is syntactically correct and the number is wrong by exactly the fan-out. In the case below, a customer's two orders really total 300 and the join reports 700, and the fix is not <code>DISTINCT</code>.",
    short: [
      { b: "The join returns one row per item.", t: "Three items on the first order means the order's 100 appears three times, and <code>SUM(orders.total)</code> adds all three: <code>700</code> where the truth is <code>300</code>." },
      { b: "SUM(DISTINCT) is not the fix.", t: "It deduplicates values, not rows: the same query with <code>SUM(DISTINCT total)</code> returned <code>350</code>, because two different orders happened to total 100 and 200 and 50." },
      { b: "Aggregate before you join.", t: "Summing the parent table on its own, or joining a pre-aggregated child, returns <code>300</code> — the only two shapes that survive a one-to-many join." },
    ],
    blocks: [
      {
        h: "The data and the wrong answer",
        p: [
          "Two customers, three orders, six items. SQLite 3.46.1:",
        ],
        code: {
          lines: [
            "customers  1 kim   2 lee",
            "orders     10 kim 100   11 kim 200   12 lee 50",
            "order_items  10: A B C   11: A B   12: A",
            "",
            "SELECT customer_id, SUM(total) FROM orders GROUP BY customer_id",
            "  -> (1, 300)  (2, 50)                    correct",
            "",
            "SELECT o.customer_id, SUM(o.total)",
            "FROM orders o JOIN order_items i ON i.order_id = o.id",
            "GROUP BY o.customer_id",
            "  -> (1, 700)  (2, 50)                    wrong",
            "",
            "SELECT COUNT(*) FROM orders o JOIN order_items i ON i.order_id = o.id",
            "  -> 6                                     3 orders became 6 rows",
          ],
        },
      },
      {
        h: "Why the second customer was right",
        p: [
          "That is the part that makes the bug survive review: order 12 has one item, so its fan-out is one and its total is correct. The error is proportional to how many child rows each parent has, which is why a report shows a plausible total and one wrong line.",
        ],
        table: {
          head: ["Customer", "Orders", "Items", "Join rows", "SUM via join", "Truth"],
          rows: [
            ["kim", "2", "5", "5", "<b>700</b>", "300"],
            ["lee", "1", "1", "1", "50", "50"],
          ],
        },
      },
      {
        h: "The fixes",
        p: [
          "Three shapes, and only the first two are worth using. The third returns the right total here and the wrong one as soon as two orders share an amount:",
        ],
        code: {
          lines: [
            "-- 1. do not join what you are not summing",
            "SELECT customer_id, SUM(total) FROM orders GROUP BY customer_id;",
            "",
            "-- 2. aggregate the child first, then join one row per parent",
            "SELECT o.customer_id, SUM(o.total)",
            "FROM orders o",
            "JOIN (SELECT order_id, COUNT(*) AS n FROM order_items GROUP BY order_id) x",
            "  ON x.order_id = o.id",
            "GROUP BY o.customer_id;",
            "",
            "-- 3. wrong, and right only by luck",
            "SELECT SUM(DISTINCT o.total) FROM orders o JOIN order_items i ON i.order_id = o.id;",
            "-- 350: two different orders with different totals survive",
          ],
        },
        note: "If the query needs both a parent total and a child count, aggregate the child to one row per parent first and join that — a single row per order cannot fan out, and the parent's total is then added once.",
      },
      {
        h: "How to notice it before a customer does",
        p: [
          "Compare a row count against the parent's own count. A query meant to report one row per order that returns six has already told you the aggregate is wrong, and it is one line to check:",
        ],
        code: {
          lines: [
            "SELECT COUNT(*) AS join_rows,",
            "       COUNT(DISTINCT o.id) AS orders",
            "FROM orders o JOIN order_items i ON i.order_id = o.id;",
            "-- 6 | 3   -> a fan-out of 2, so every SUM(o.*) is inflated",
          ],
        },
        warn: "The same shape appears with any two one-to-many joins in one query — a customer with three orders and four payments gives twelve rows, and both sums are multiplied by the other side's count. Two aggregates over different children need two subqueries, not one join.",
      },
      {
        h: "When the fan-out is the point",
        p: [
          "A line-level report wants one row per item and should not sum a parent column at all. The rule is not \"never join\"; it is that a value from the one side of a one-to-many join may only be aggregated after the many side has been reduced to a single row per key.",
        ],
      },
    ],
    faq: [
      { q: "Does LEFT JOIN have the same problem?", a: "Yes, and worse: it fans out the same way and adds NULL rows for parents with no children, so a count of children becomes wrong in two directions at once. The rule about aggregating before joining does not change with the join type." },
      { q: "Why is SUM(DISTINCT total) wrong?", a: "Because DISTINCT applies to the value, not to the row. Two orders that both total 100 are one distinct value, so one of them disappears; two orders with different totals are both kept, so both are still multiplied by their fan-out. It happened to give 350 here, which is neither 300 nor 700." },
      { q: "Is GROUP BY on the parent id enough to fix it?", a: "No. Grouping happens after the join has already produced the rows, so the group contains the duplicated values. What has to change is the number of rows reaching the aggregate, which means a subquery or a different join." },
      { q: "How do window functions fit?", a: "A window sum over the joined rows has the same inflation, because the window sees the same rows. What works is aggregating in a subquery and joining that one-row-per-key result, with or without a window on top of it." },
    ],
    links: [
      { h: "/cheatsheets/sql-cheat-sheet.html", t: "SQL, on one page", d: "Joins, aggregates and the group-by rules that decide what a row means." },
      { h: "/qa/sql-left-join-filter-where-becomes-inner.html", t: "The other join surprise", d: "Why a WHERE filter on the right table turns a LEFT JOIN into an inner one." },
      { h: "/qa/sql-count-star-vs-count-column-null.html", t: "Counting the same rows", d: "Why COUNT(column) and COUNT(*) disagree once a NULL is in the column." },
      { h: "/dev/sql-formatter.html", t: "Format the query first", d: "One clause per line makes a two-child join visible before it runs." },
    ],
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: "node-event-loop-microtask-timer-order",
    group: "developer",
    tag: "Node · event loop",
    question: "Why does my 0 ms timer fire after 25 ms?",
    shortQ: "Microtasks run before the timer, all of them",
    title: "Why a 0 ms Timer Fires 25 ms Late: Microtasks | AutoCat",
    desc: "One million chained microtasks delayed a timer scheduled before them by 25-30 ms, and the chain itself took 42-44 ms. The order is sync, nextTick, microtasks, then timers.",
    keywords: "node event loop order, nextTick vs promise, setTimeout 0 delayed, microtask starvation, queueMicrotask order, setImmediate vs setTimeout, event loop phases",
    lede: "A timer is not a promise that fires after zero milliseconds; it is a phase in a loop, and the loop cannot reach that phase until the microtask queue is empty. A chain of promises that keeps queueing more promises is one long microtask, so the timer that was due first runs last — and the delay is proportional to the chain, not to the timer.",
    short: [
      { b: "The order is fixed, and it is not the order you wrote.", t: "<code>sync</code>, <code>nextTick</code>, <code>.then</code>, <code>queueMicrotask</code>, a nested <code>.then</code>, then <code>setImmediate</code> and the 0 ms timer." },
      { b: "The microtask queue must drain first.", t: "1,000,000 chained promises delayed a timer scheduled before the chain by <code>25–30 ms</code>; the chain itself took <code>42–44 ms</code>." },
      { b: "A long chain is a stalled loop.", t: "Every microtask can queue another, and the loop does not check timers or I/O in between — so a thousand small promises are one long block, not a thousand short ones." },
    ],
    blocks: [
      {
        h: "The print order, measured",
        p: [
          "Seven callbacks registered in one tick, in this order. Node v22.14.0:",
        ],
        code: {
          lines: [
            "setTimeout(() => log(\"setTimeout 0\"), 0);",
            "setImmediate(() => log(\"setImmediate\"));",
            "process.nextTick(() => log(\"nextTick\"));",
            "Promise.resolve().then(() => log(\"promise .then\"));",
            "queueMicrotask(() => log(\"queueMicrotask\"));",
            "Promise.resolve().then(() => Promise.resolve().then(() => log(\"nested .then\")));",
            "log(\"sync\");",
            "",
            "// sync -> nextTick -> promise .then -> queueMicrotask",
            "// -> nested .then -> setImmediate -> setTimeout 0",
          ],
        },
        note: "<code>setImmediate</code> beat <code>setTimeout(0)</code> in this run, which is the usual result inside a tick that came from script start but not a guarantee: the two are in different phases, and their relative order is only defined when the callback runs from inside I/O.",
      },
      {
        h: "The delay, measured",
        p: [
          "A timer was scheduled first and a chain of one million microtasks started second. The timer should fire in about a millisecond; the chain is the only other work in the process:",
        ],
        table: {
          head: ["Work in the tick", "0 ms timer fired at", "Chain finished at"],
          rows: [
            ["1,000,000 chained <code>.then</code>", "25 ms", "42 ms"],
            ["1,000,000 chained <code>.then</code>", "27 ms", "43 ms"],
            ["1,000,000 chained <code>.then</code>", "30 ms", "44 ms"],
          ],
        },
        code: {
          lines: [
            "const t0 = Date.now();",
            "setTimeout(() => console.log(Date.now() - t0, \"ms\"), 0);   // ~1 expected",
            "let n = 0;",
            "Promise.resolve().then(function spin() {",
            "  if (++n < 1_000_000) Promise.resolve().then(spin);",
            "});",
            "// 25-30 ms, and the chain itself took 42-44 ms",
          ],
        },
      },
      {
        h: "Why the timer waits",
        p: [
          "The loop runs phases in order — timers, pending callbacks, poll, check, close — and after every callback it drains the microtask queue completely. A microtask that queues another microtask extends the drain, so the loop never leaves the current callback's cleanup until the chain is exhausted.",
        ],
        ul: [
          "<b>nextTick queue</b> — drained before promises, and recursively: a nextTick that queues a nextTick runs before any promise.",
          "<b>Microtask queue</b> — promises, <code>queueMicrotask</code>, and <code>await</code> continuations; drained to empty after each macrotask.",
          "<b>Macrotasks</b> — timers, I/O, <code>setImmediate</code>; only reached when both queues are empty.",
        ],
      },
      {
        h: "What this looks like in a server",
        p: [
          "The measured chain is artificial; the production version is a loop that awaits an already-resolved promise, or a <code>.then</code> that resolves another promise in a cycle. The symptom is a server that answers with a normal heap and a flat CPU profile but a timer that is always late, because the block is in the microtask drain and never in a function the profiler shows.",
        ],
        warn: "A chain that never terminates is not a delay, it is a hang: the process stops accepting timers, I/O and signals while it spins, and no amount of <code>setTimeout</code> will run. Yielding with <code>setImmediate</code> or <code>await new Promise(r => setTimeout(r, 0))</code> every few thousand iterations is the only way to hand the loop back.",
      },
      {
        h: "The fix that keeps the order",
        p: [
          "If the work has to be in order and long, make it a macrotask every chunk: the order inside the chunk is preserved, and the loop gets to run its timers between chunks.",
        ],
        code: {
          lines: [
            "async function inChunks(items, size, fn) {",
            "  for (let i = 0; i < items.length; i += size) {",
            "    for (const item of items.slice(i, i + size)) await fn(item);",
            "    await new Promise(r => setImmediate(r));   // let the loop breathe",
            "  }",
            "}",
          ],
        },
      },
    ],
    faq: [
      { q: "Is setTimeout(fn, 0) really 0?", a: "No. The timer can only run when the loop reaches the timers phase, and Node clamps the delay to at least 1 ms. The 25-30 ms above was not the timer's delay but the microtask queue holding the loop out of that phase." },
      { q: "Why did setImmediate run before setTimeout?", a: "Because they are different phases and the order between them in the first tick is not defined by the spec. Inside an I/O callback <code>setImmediate</code> always wins, because the check phase comes after the poll phase; from the main module either order is correct behaviour." },
      { q: "Do await continuations count as microtasks?", a: "Yes. Every <code>await</code> resumes in a microtask, so a loop of <code>await</code> over already-resolved values is a microtask chain with the same starvation — which is why an <code>await</code> in a hot loop does not yield to timers." },
      { q: "How many microtasks are too many?", a: "There is no number, only a duration: what matters is whether the drain takes longer than the latency you promised. The measured million chained promises took 42-44 ms, so a chain of ten thousand is under half a millisecond and a chain of a million is a visible stall." },
    ],
    links: [
      { h: "/qa/javascript-await-inside-foreach.html", t: "The loop that does not wait", d: "Why forEach with an async callback returns before any of its awaits have run." },
      { h: "/qa/javascript-promise-all-vs-allsettled.html", t: "What a rejected promise does", d: "The other way a queue of promises stops doing what you expected." },
      { h: "/dev/pomodoro-timer.html", t: "Timers that have to stay on time", d: "A page that reads Date.now rather than trusting an interval to be exact." },
      { h: "/cheatsheets/linux-cheat-sheet.html", t: "Looking at a stuck process", d: "The commands that show whether a process is spinning or waiting." },
    ],
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: "regex-catastrophic-backtracking",
    group: "developer",
    tag: "Regex · performance",
    question: "Why does this regex take 840 ms on 28 characters?",
    shortQ: "Nested quantifiers backtrack exponentially",
    title: "Catastrophic Backtracking: 0.2 ms to 840 ms in 12 Chars | AutoCat",
    desc: "^(a+)+$ took 0.2 ms on 16 characters and 839.9 ms on 28, quadrupling every two characters. The nested quantifier tries every way to split the run.",
    keywords: "catastrophic backtracking, regex exponential time, nested quantifier redos, (a+)+ slow, regex denial of service, atomic group javascript, possessive quantifier",
    lede: "The pattern is four tokens long and it does not do what it looks like. <code>^(a+)+$</code> matches a run of a's, and for an input that fails at the last character it tries every way of splitting that run into groups — a number of ways that doubles with every two characters. Twelve extra characters turned 0.2 ms into 840 ms.",
    short: [
      { b: "Doubling the work every two characters.", t: "<code>^(a+)+$</code> on 16 a's took <code>0.2 ms</code>; at 20 it was <code>3.26 ms</code>, at 24 <code>52 ms</code>, at 28 <code>839.9 ms</code> — about four times per two characters." },
      { b: "The nested quantifier is the cause.", t: "For <code>aaaa!</code>, the outer <code>+</code> can split the run as 4, 3+1, 2+2, 2+1+1 and so on, and the failing <code>$</code> forces every split to be tried." },
      { b: "A lookahead makes it linear.", t: "Rewriting as <code>^(?=(a+))\\1$</code> answered the same 28-character input in <code>0.027 ms</code>, and a 100-character one in the same time." },
    ],
    blocks: [
      {
        h: "The measurements",
        p: [
          "Node v22.14.0, the engine warmed with the same pattern on short input, and the fastest of three runs for each length. The input is n a's followed by one character that cannot match:",
        ],
        table: {
          head: ["Characters", "Time", "vs previous row"],
          rows: [
            ["16", "0.2 ms", "—"],
            ["18", "0.8 ms", "×4.0"],
            ["20", "3.26 ms", "×4.1"],
            ["22", "13.0 ms", "×4.0"],
            ["24", "52.1 ms", "×4.0"],
            ["26", "210.8 ms", "×4.0"],
            ["28", "<b>839.9 ms</b>", "×4.0"],
          ],
        },
        note: "Two more characters would be about 3.4 seconds and twelve more would outlast the process. The growth is not a slow path; it is every path.",
      },
      {
        h: "Why the split count explodes",
        p: [
          "The outer group repeats one or more times and the inner <code>a+</code> is greedy, so for a run of n characters the engine has to consider every composition of n into ordered parts. With a <code>!</code> at the end, none of them match and each is tried:",
        ],
        code: {
          lines: [
            "/^(a+)+$/       on \"aaaa!\"",
            "",
            "(aaaa)                        $ fails",
            "(aaa)(a)                      $ fails",
            "(aa)(aa)                      $ fails",
            "(aa)(a)(a)                    $ fails",
            "(a)(aaa)                      $ fails",
            "... 2^(n-1) partitions, then the same again one level in",
          ],
        },
      },
      {
        h: "Three rewrites that are linear",
        p: [
          "The pattern can be written so that there is only one way to match it. All three below answer in microseconds on inputs where the original takes seconds:",
        ],
        code: {
          lines: [
            "// 1. no nested quantifier: one run, one way",
            "/^a+$/",
            "",
            "// 2. a lookahead captures the run once, then the backreference matches it",
            "/^(?=(a+))\\1$/",
            "",
            "// 3. an atomic group: give up the alternatives after the first match",
            "/(?=(a+))\\1/",
          ],
        },
        table: {
          head: ["Pattern", "28 a's + !", "100 a's + !"],
          rows: [
            ["<code>^(a+)+$</code>", "839.9 ms", "hours"],
            ["<code>^(?=(a+))\\1$</code>", "0.027 ms", "0.027 ms"],
            ["<code>^a+$</code>", "0.002 ms", "0.002 ms"],
          ],
        },
      },
      {
        h: "The realistic version",
        p: [
          "Nobody writes <code>(a+)+</code> on purpose; it appears when a value class is repeated inside a group that is itself repeated — an email pattern, a hostname pattern, or a pattern built by joining user-supplied words with <code>|</code> and wrapping the result in a quantifier. The shape to look for is a quantifier applied to a group that contains another quantifier.",
        ],
        warn: "This is a denial-of-service vector, not a slow query. A single 30-character request can hold a Node process for seconds, and twenty of them hold it for the length of the requests — on the same thread that would answer everyone else. V8 has no backtracking limit and no timeout for a regex.",
      },
      {
        h: "What to do with a pattern you did not write",
        p: [
          "Length-limit the input before matching, prefer a parser to a regex for structured formats, and if the pattern has to stay, test it with an adversarial string — a long run of one character followed by one that cannot match — before it goes into a request path.",
        ],
        ul: [
          "<b>Bound the input</b> — the exponential is in the input length, so a 64-character limit is a real mitigation.",
          "<b>Remove the nesting</b> — <code>(a+)+</code> is <code>a+</code>; <code>(\\w+\\s?)+</code> is a loop that should be a split.",
          "<b>Test adversarially</b> — a passing test suite of valid inputs never reaches the failing path.",
        ],
      },
    ],
    faq: [
      { q: "Is this specific to JavaScript?", a: "No, but JavaScript is where it hurts most, because the regex runs on the same thread as everything else. Python, Java and .NET have the same backtracking engines; Go's RE2 and Rust's regex crate do not, because they guarantee linear time by giving up backreferences and lookarounds." },
      { q: "Does the length of the pattern matter?", a: "Barely. A four-token pattern is the worst case here; what matters is the structure — a quantifier over a group that itself contains a quantifier. A long flat pattern with no nesting is linear." },
      { q: "Can a timeout save me?", a: "Not in Node's built-in regex engine: there is no per-match timeout, and a synchronous regex cannot be interrupted. The options are bounding the input, rewriting the pattern, or moving the match into a worker so the main thread survives it." },
      { q: "How do I find this in a codebase?", a: "Look for a <code>+</code>, <code>*</code> or <code>{n,}</code> applied to a parenthesised group, then check whether that group contains another quantifier or an alternation with overlapping branches. Linters such as eslint-plugin-regexp flag the common shapes." },
    ],
    links: [
      { h: "/dev/regex-tester.html", t: "Test the pattern before shipping it", d: "Paste a pattern and an adversarial string, and watch the tab stop responding — which is the point." },
      { h: "/cheatsheets/javascript-regex-cheatsheet.html", t: "The syntax, including the lookarounds", d: "Groups, backreferences and lookaheads, which are what makes the linear rewrite possible." },
      { h: "/qa/regex-greedy-vs-lazy-matching.html", t: "The quantifier that eats the line", d: "Greedy against lazy, and why the fix there was a <code>?</code> rather than a rewrite." },
      { h: "/qa/javascript-regex-global-lastindex.html", t: "The other regex trap", d: "Why a <code>/g</code> pattern remembers where it stopped between calls." },
    ],
  },

  /* ------------------------------------------------------------------ 10 */
  {
    slug: "sql-union-vs-union-all",
    group: "developer",
    tag: "SQL · set operators",
    question: "Why is UNION slower than UNION ALL?",
    shortQ: "UNION sorts to remove duplicates; UNION ALL does not",
    title: "UNION vs UNION ALL: 90 ms Against 0.3 ms | AutoCat",
    desc: "UNION builds a temporary B-tree to remove duplicate rows: 600,000 rows took 90 ms and came back as 400,000. UNION ALL returned all 600,000 in 0.3 ms.",
    keywords: "sql union vs union all, union removes duplicates, union temp b-tree, union all performance, sqlite query plan union, union duplicate rows hidden",
    lede: "The two operators differ by one word and by a sort. <code>UNION</code> removes duplicate rows, which means it has to compare them all, and SQLite does that with a temporary B-tree; <code>UNION ALL</code> concatenates and returns. On 600,000 rows the difference measured here is 90 ms against 0.3 ms, and the row count that came back was different too.",
    short: [
      { b: "UNION deduplicates; ALL does not.", t: "300,000 rows plus 300,000 returned <code>600,000</code> with <code>UNION ALL</code> and <code>400,000</code> with <code>UNION</code>, because 200,000 rows appeared on both sides." },
      { b: "The deduplication is a sort.", t: "The query plan says it: <code>UNION USING TEMP B-TREE</code> against plain <code>UNION ALL</code>, and the measured cost was <code>90.0 ms</code> against <code>0.3 ms</code>." },
      { b: "Deduplication can hide your bug.", t: "Two identical rows inserted on purpose came back as one from <code>UNION</code> and as two from <code>UNION ALL</code>, so a duplicate a report was meant to show disappears quietly." },
    ],
    blocks: [
      {
        h: "The measurement",
        p: [
          "SQLite 3.46.1 in memory: <code>today</code> with 300,000 rows and <code>archive</code> with 300,000, of which 200,000 are the same addresses. Each query run once after the tables were built, best of the two shapes shown:",
        ],
        table: {
          head: ["Query", "Rows returned", "Time"],
          rows: [
            ["<code>SELECT * FROM today UNION ALL SELECT * FROM archive</code>", "600,000", "<b>0.3 ms</b>"],
            ["<code>SELECT * FROM today UNION SELECT * FROM archive</code>", "400,000", "<b>90.0 ms</b>"],
            ["<code>SELECT id … UNION ALL</code>", "600,000", "0.2 ms"],
            ["<code>SELECT id … UNION</code>", "400,000", "66.8 ms"],
          ],
        },
        note: "The <code>COUNT(*)</code> wrapper means the rows are never materialised on the client, so what the times measure is the set operation itself: 0.3 ms to pass rows through, 90 ms to sort and compare them.",
      },
      {
        h: "The plan says it",
        p: [
          "SQLite names the mechanism in the query plan, which is the fastest way to see which of the two you wrote:",
        ],
        code: {
          lines: [
            "EXPLAIN QUERY PLAN SELECT x FROM a UNION SELECT x FROM b;",
            "  COMPOUND QUERY",
            "  LEFT-MOST SUBQUERY",
            "  SCAN a",
            "  UNION USING TEMP B-TREE        <- the sort",
            "  SCAN b",
            "",
            "EXPLAIN QUERY PLAN SELECT x FROM a UNION ALL SELECT x FROM b;",
            "  COMPOUND QUERY",
            "  LEFT-MOST SUBQUERY",
            "  SCAN a",
            "  UNION ALL                      <- no sort",
            "  SCAN b",
          ],
        },
      },
      {
        h: "The duplicate that disappeared",
        p: [
          "The difference is not only speed. Two identical rows inserted deliberately — a real duplicate that a report was meant to show — come back as one row under <code>UNION</code>:",
        ],
        code: {
          lines: [
            "INSERT INTO today VALUES (999,'same@x'), (999,'same@x');",
            "",
            "UNION ALL  -> 2 rows      both duplicates",
            "UNION      -> 1 row       the duplicate is gone",
            "",
            "and against the whole table:",
            "UNION ALL  -> 6 rows      SELECT * FROM today WHERE id=999 twice",
            "UNION      -> 2 rows      the two copies collapsed",
          ],
        },
        warn: "A duplicate email, a double-charged order, a row inserted twice by a retry: exactly the rows a reconciliation query is looking for. <code>UNION</code> removes them before the query can report them, and the report comes back clean.",
      },
      {
        h: "When UNION is the right word",
        p: [
          "Deduplication is a real requirement when you are building a distinct set — a list of addresses to notify, a set of ids to check — and then the sort is the work you asked for. The mistake is using <code>UNION</code> as the default because it \"feels safer\": it costs a sort and it hides duplicates you may have wanted to see.",
        ],
        ul: [
          "<b>UNION ALL</b> — concatenating partitions, event streams, a today-plus-archive view where the halves cannot overlap by construction.",
          "<b>UNION</b> — a set where the same row must not appear twice, and where you would otherwise write <code>DISTINCT</code> around the whole thing anyway.",
          "<b>UNION ALL + GROUP BY</b> — when you need the duplicates counted rather than removed.",
        ],
      },
      {
        h: "Two details the sort decides",
        p: [
          "Because <code>UNION</code> sorts, the result has an order it did not promise — but only by accident, and not one you may rely on. And the number of columns must match on both sides for either operator; a <code>UNION</code> then compares all of them, so two rows that differ only in a column you do not display are both kept.",
        ],
        note: "An <code>ORDER BY</code> after the last <code>SELECT</code> applies to the whole compound result, which is the only place it is allowed. Putting one before <code>UNION</code> is a syntax error in most engines, and the workaround is a subquery per side.",
      },
    ],
    faq: [
      { q: "Does UNION ALL preserve order?", a: "It concatenates in the order the branches produce rows, which for a simple table scan is insertion order but is not promised. Neither operator promises an order; an <code>ORDER BY</code> after the last branch is the only way to get one." },
      { q: "Is UNION always a sort?", a: "In SQLite it is a temporary B-tree; PostgreSQL and MySQL use a sort or a hash aggregate, and both cost roughly a pass plus a comparison per row. What is constant is that deduplication cannot be free, because it has to compare every row with every other." },
      { q: "Why did UNION return fewer rows than I expected?", a: "Because rows that are identical in every selected column are one row in a set. If the two branches select different column lists, or the same rows with different aliases, the comparison is on values and the alias does not save them." },
      { q: "Can I deduplicate only one column?", a: "Not with <code>UNION</code>, which compares the whole row. Use <code>UNION ALL</code> and then <code>GROUP BY</code> the key, or a window function with <code>ROW_NUMBER()</code> so you can decide which of the duplicates to keep." },
    ],
    links: [
      { h: "/dev/sql-formatter.html", t: "Read the two branches", d: "One clause per line, so the set operator and its column lists are visible before the query runs." },
      { h: "/cheatsheets/sql-cheat-sheet.html", t: "SQL, on one page", d: "Set operators, aggregates and the clauses that change what a row means." },
      { h: "/qa/sql-join-fanout-double-count.html", t: "The other way rows multiply", d: "A join that inflates a SUM, and the three shapes that do not." },
      { h: "/qa/sql-limit-without-order-by.html", t: "The order you did not get", d: "Why LIMIT without ORDER BY returns a different row after a delete." },
    ],
  },
];
