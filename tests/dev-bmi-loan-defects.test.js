#!/usr/bin/env node
/* =====================================================================
   Two /dev/ calculators that answered a reader with a contradiction,
   2026-12-12. Both came out of the unattended channel's static pass over
   the served HTML, and each is fixed in the page and pinned here:

     dev/bmi-calorie-calculator.html   the healthy weight range was measured
                                       to BMI 24.9 while the category was
                                       judged on the raw value under 25, so
                                       170 cm and 72.0 kg read "Healthy
                                       weight" and, two lines below, "Lose
                                       0.0 kg to reach BMI 24.9" at once.
                                       Every band is now read on the BMI the
                                       card prints (one decimal) and the range
                                       is built inward from the same edges, so
                                       the index, the category and the range
                                       line cannot disagree.

                                       Its energy equation had one branch —
                                       `sex === 'female'` — so 'other' or an
                                       empty choice was answered with the male
                                       +5. A sex the equation has no form for
                                       returns null now, the page keeps the
                                       BMI it can still compute and says which
                                       choice the energy numbers wait for.

                                       And a row whose arithmetic fell under
                                       the 1,200 / 1,500 kcal floor was only
                                       tagged "under the floor" while still
                                       printing 407 or 682 kcal in the
                                       Calories column. The row now shows the
                                       floor as the number to eat to, with the
                                       arithmetic beside it and the floor
                                       warning naming both.

     dev/loan-calculator.html          the extra monthly payment passed
                                       validation and then vanished on an
                                       equal-principal schedule: the principal
                                       slice was the fixed P ÷ n whatever the
                                       extra said, and the field was hidden on
                                       that tab as well. The extra is now added
                                       to that month's principal, the savings
                                       note covers both methods, and the field
                                       stays on screen.

   Each engine is cut out of the served file and run in a plain VM, with a
   stub DOM for the two pages' own UI, the way dev-tools-defects and
   dev-tool-edge-cases do it. 0 browser runs, 0 network, 0 dependencies.

   Run:  node tests/dev-bmi-loan-defects.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 300))); }
}
function near(a, b, tol) {
  return typeof a === "number" && isFinite(a) && Math.abs(a - b) <= (tol === undefined ? 1e-6 : tol);
}
function read(file) { return fs.readFileSync(path.join(ROOT, file), "utf8"); }

/* ---------- the harness ---------- */
function node() {
  return {
    value: "", textContent: "", innerHTML: "", disabled: false, placeholder: "",
    checked: false, hidden: false, className: "", style: {},
    classList: { toggle() {}, add() {}, remove() {} },
    addEventListener() {}, getAttribute() { return null; }, setAttribute() {},
    appendChild() {}, removeChild() {}, querySelector() { return null; }
  };
}

/* Every inline script of a page, in order. A <script src> or a JSON-LD block is
   not JavaScript and is skipped. */
function scripts(file) {
  const h = read(file);
  const out = [];
  const re = /<script([^>]*)>([\s\S]*?)<\/script>/g;
  let m;
  while ((m = re.exec(h))) {
    const attrs = m[1] || "";
    if (/\bsrc\s*=/.test(attrs)) continue;
    if (/type\s*=\s*["'](?!text\/javascript|module)/.test(attrs)) continue;
    out.push(m[2]);
  }
  return out;
}

/* The page as a browser would open it, with the form already carrying `seed`.
   The page's own boot block runs, so the first paint is the page load a reader
   gets, not a scripted afterthought. */
function open(file, seed) {
  const nodes = Object.create(null);
  Object.keys(seed || {}).forEach(k => {
    nodes[k] = node();
    const v = seed[k];
    if (v && typeof v === "object") Object.assign(nodes[k], v);
    else nodes[k].value = v;
  });
  const document = {
    readyState: "complete",
    getElementById(id) { if (!nodes[id]) nodes[id] = node(); return nodes[id]; },
    querySelectorAll() { return []; },
    querySelector() { return node(); },
    createElement() { return node(); },
    addEventListener() {},
    body: { appendChild() {}, removeChild() {} },
    head: { appendChild() {} }
  };
  const win = {
    document, navigator: {}, addEventListener() {}, setTimeout, clearTimeout,
    location: { href: "https://autocatsol.com/" }
  };
  const sandbox = {
    window: win, document, navigator: {}, console, Math, JSON, Object, Date,
    URL, URLSearchParams, setTimeout, clearTimeout
  };
  vm.createContext(sandbox);
  const thrown = [];
  scripts(file).forEach(b => {
    try { vm.runInContext(b, sandbox, { filename: file }); }
    catch (e) { thrown.push(e.message); }
  });
  return { win, nodes, thrown, sandbox };
}

function engineOf(file, name) {
  const page = open(file);
  const E = page.win[name] || page.sandbox[name];
  if (!E) throw new Error(file + " does not export " + name + " (thrown: " + page.thrown.join(" | ") + ")");
  return E;
}

/* ================================================================== 1 */
console.log("\n== bmi: one verdict at the top of the healthy band ==");
const BMI_FILE = "dev/bmi-calorie-calculator.html";
const B = engineOf(BMI_FILE, "BmiEngine");
const bmiHtml = read(BMI_FILE);

ok("the engine still exports its whole surface",
  ["bmi", "category", "healthyRange", "distanceToRange", "bmr", "goalsFor", "floorFor", "sexForm"]
    .every(k => typeof B[k] === "function"), Object.keys(B));

/* the exact case the pass reported: 170 cm, 72.0 kg */
const caseBmi = B.bmi(72, 170);
const caseCat = B.category(caseBmi);
const caseDist = B.distanceToRange(72, 170);
ok("170 cm and 72.0 kg still reads BMI 24.9", caseBmi.toFixed(1) === "24.9", caseBmi);
ok("and that is Healthy weight", caseCat && caseCat.key === "normal", caseCat);
ok("and the page no longer asks for 0.0 kg of weight to come off", caseDist.direction === "keep", caseDist);
ok("the old 24.9 range top is gone from the file", bmiHtml.indexOf("24.9 * m * m") === -1);
ok("the old \"to reach BMI 24.9\" sentence is gone too", bmiHtml.indexOf("to reach BMI ' +") === -1);

/* the invariant, swept: the card's category and its range line answer the same
   question for every weight a reader could type */
{
  const disagree = [];
  let points = 0;
  for (let cm = 140; cm <= 210; cm++) {
    for (let w = 400; w <= 1600; w += 5) {
      const kg = w / 10;
      const bmi = B.bmi(kg, cm);
      const cat = B.category(bmi);
      const dist = B.distanceToRange(kg, cm);
      points++;
      const inside = dist.direction === "keep";
      const healthy = cat.key === "normal";
      if (inside !== healthy && disagree.length < 8) {
        disagree.push({ cm, kg, bmi: +bmi.toFixed(4), shown: bmi.toFixed(1), cat: cat.key, advice: dist.direction });
      }
    }
  }
  ok("category and range advice agree at all " + points + " weight/height points", disagree.length === 0, disagree);
}

/* the printed range: its own edges are inside the band, one step beyond is not */
{
  const bad = [];
  for (let cm = 150; cm <= 200; cm++) {
    const r = B.healthyRange(cm);
    const atMin = B.category(B.bmi(r.min, cm));
    const atMax = B.category(B.bmi(r.max, cm));
    const overMax = B.category(B.bmi(r.max + 0.1, cm));
    const underMin = B.category(B.bmi(r.min - 0.1, cm));
    const dMin = B.distanceToRange(r.min, cm);
    const dMax = B.distanceToRange(r.max, cm);
    if (atMin.key !== "normal") bad.push(["min is not healthy", cm, r.min, atMin.key]);
    if (atMax.key !== "normal") bad.push(["max is not healthy", cm, r.max, atMax.key]);
    if (overMax.key === "normal") bad.push(["max + 0.1 is still healthy", cm, r.max]);
    if (underMin.key === "normal") bad.push(["min - 0.1 is still healthy", cm, r.min]);
    if (dMin.direction !== "keep" || dMax.direction !== "keep") bad.push(["edge weight is not 'inside'", cm, dMin.direction, dMax.direction]);
    if (!(r.max > r.min)) bad.push(["empty range", cm, r.min, r.max]);
  }
  ok("every printed range is healthy at both ends and leaves the band one step outside", bad.length === 0, bad.slice(0, 6));
}

ok("175 cm prints the range the prose quotes",
  B.healthyRange(175).min === 56.6 && B.healthyRange(175).max === 76.4, B.healthyRange(175));
ok("and the prose quotes the same two numbers",
  bmiHtml.indexOf("56.6 kg to 76.4 kg") !== -1 && bmiHtml.indexOf("56.7 kg to 76.3 kg") === -1);

/* the card itself, through the page's own UI */
{
  const page = open(BMI_FILE, {
    heightCm: "170", weightKg: "72", age: "30", activity: "moderate",
    unitMetric: { checked: true }, sexMale: { checked: true }
  });
  const n = page.nodes;
  const r = page.win.bmiCalculator && page.win.bmiCalculator.results();
  ok("the page's own UI boots on a load", !!page.win.bmiCalculator, page.thrown);
  ok("the card prints BMI 24.9", n.bmiValue.textContent === "24.9", n.bmiValue.textContent);
  ok("the card prints Healthy weight", n.bmiCategory.textContent === "Healthy weight", n.bmiCategory.textContent);
  ok("the range line prints 53.4–72.1 kg", n.bmiRange.textContent === "53.4–72.1 kg", n.bmiRange.textContent);
  ok("the distance line says already inside", /^Already inside the healthy range/.test(n.bmiDelta.textContent), n.bmiDelta.textContent);
  ok("nothing on the card says \"Lose 0.0\"", n.bmiDelta.textContent.indexOf("Lose 0.0") === -1, n.bmiDelta.textContent);
  ok("the status line agrees with the category", /^BMI 24\.9 · /.test(n.statusText.textContent), n.statusText.textContent);
  ok("the result is a healthy-weight result", r && r.category.key === "normal" && r.distance.direction === "keep", r && r.distance);
}

/* a weight a hair over the edge: overweight, and a sentence that is not 0.0 */
{
  const page = open(BMI_FILE, {
    heightCm: "170", weightKg: "72.11", age: "30", activity: "moderate",
    unitMetric: { checked: true }, sexMale: { checked: true }
  });
  const n = page.nodes;
  ok("72.11 kg reads Overweight", n.bmiCategory.textContent === "Overweight", n.bmiCategory.textContent);
  ok("and names the step in words, not as 0.0 kg",
    n.bmiDelta.textContent.indexOf("less than 0.1 kg") !== -1, n.bmiDelta.textContent);
  ok("and still points at the printed top of the range",
    n.bmiDelta.textContent.indexOf("to reach 72.1 kg") !== -1, n.bmiDelta.textContent);
}
{
  const page = open(BMI_FILE, {
    heightCm: "170", weightKg: "83", age: "30", activity: "moderate",
    unitMetric: { checked: true }, sexMale: { checked: true }
  });
  ok("a genuinely overweight reader still gets a loss figure",
    /^Lose 10\.9 kg to reach 72\.1 kg/.test(page.nodes.bmiDelta.textContent), page.nodes.bmiDelta.textContent);
}
{
  const page = open(BMI_FILE, {
    heightCm: "170", weightKg: "50", age: "30", activity: "moderate",
    unitMetric: { checked: true }, sexMale: { checked: true }
  });
  ok("a weight under the band gets a gain figure to the printed bottom",
    /^Gain 3\.4 kg to reach 53\.4 kg/.test(page.nodes.bmiDelta.textContent), page.nodes.bmiDelta.textContent);
}

/* ================================================================== 2-0 */
/* 2026-12-18: the age input and the band now say the same thing. The field
   takes 14 and up and the card prints the adult cut-offs, so the line under
   the band names that for a reader under 20 instead of leaving the prose to
   claim the page was not built for them. */
console.log("\n== bmi: the age input, the adult band and the prose agree ==");
ok("the age field still accepts 14 and up", /id="age"[^>]*\bmin="14"/.test(bmiHtml));
ok("the page no longer says it is not built for anyone under 20",
  bmiHtml.indexOf("not built for anyone under 20") === -1, "still present");
ok("nor that it is not built for children or teenagers",
  bmiHtml.indexOf("not built for children or teenagers") === -1, "still present");
ok("the disclaimer names the band and the calorie rows as adult figures",
  /They are also adult figures/.test(bmiHtml));
{
  const out = open(BMI_FILE, {
    heightCm: "170", weightKg: "60", age: "17", activity: "moderate",
    unitMetric: { checked: true }, sexMale: { checked: true }
  });
  const n = out.nodes;
  ok("a 17-year-old still gets the BMI", n.bmiValue.textContent === "20.8", n.bmiValue.textContent);
  ok("and the line under it says the band is the adult one, read on a growth chart",
    /^Adult range /.test(n.bmiCategoryNote.textContent) && /growth chart/.test(n.bmiCategoryNote.textContent),
    n.bmiCategoryNote.textContent);
}
{
  const adult = open(BMI_FILE, {
    heightCm: "170", weightKg: "60", age: "30", activity: "moderate",
    unitMetric: { checked: true }, sexMale: { checked: true }
  });
  ok("an adult's line keeps the band and no growth-chart caveat",
    /^Adult range /.test(adult.nodes.bmiCategoryNote.textContent)
    && adult.nodes.bmiCategoryNote.textContent.indexOf("growth chart") === -1,
    adult.nodes.bmiCategoryNote.textContent);
}

/* ================================================================== 2 */
console.log("\n== bmi: the equation's two forms, and no third ==");
ok("the male form is +5", near(B.bmr("male", 70, 175, 30), 1648.75), B.bmr("male", 70, 175, 30));
ok("the female form is −161", near(B.bmr("female", 70, 175, 30), 1482.75), B.bmr("female", 70, 175, 30));
["other", "", "Other", "MALE", "woman", null, undefined, 0].forEach(s => {
  ok("bmr(" + JSON.stringify(s) + ") returns null, not the male formula", B.bmr(s, 70, 175, 30) === null, B.bmr(s, 70, 175, 30));
});
ok("the floor for a woman is 1,200", B.floorFor("female") === 1200, B.floorFor("female"));
ok("the floor for a man is 1,500", B.floorFor("male") === 1500, B.floorFor("male"));
ok("an unknown sex has no floor to name", B.floorFor("other") === null && B.floorFor("") === null);
ok("the page says the equation has two forms",
  /male form/.test(bmiHtml) && /female form/.test(bmiHtml));
{
  const page = open(BMI_FILE, {
    heightCm: "170", weightKg: "72", age: "30", activity: "moderate", unitMetric: { checked: true }
  });
  const n = page.nodes;
  ok("with neither chosen the BMR is blank", n.bmrValue.textContent === "—", n.bmrValue.textContent);
  ok("and TDEE is blank", n.tdeeValue.textContent === "—", n.tdeeValue.textContent);
  ok("and no calorie row is printed", n.calBody.innerHTML === "", n.calBody.innerHTML);
  ok("the page asks for the choice by name", /Choose Male or Female/.test(n.statusText.textContent), n.statusText.textContent);
  ok("BMI is still computed, because it needs no sex", n.bmiValue.textContent === "24.9", n.bmiValue.textContent);
  ok("the card still reads Healthy weight", n.bmiCategory.textContent === "Healthy weight", n.bmiCategory.textContent);
}

/* ================================================================== 3 */
console.log("\n== bmi: under the floor, the table shows the floor ==");
{
  const rows = B.goalsFor(1672, 1500);
  ok("six rows", rows.length === 6, rows.length);
  ok("every loss row offers at least the floor",
    rows.filter(r => r.rate < 0).every(r => Math.round(r.shown) >= 1500), rows.map(r => r.shown));
  ok("exactly the losses the arithmetic puts under the floor are marked",
    rows.every(r => r.floored === (r.rate < 0 && r.kcal < 1500)), rows.map(r => [r.key, r.kcal, r.floored]));
  ok("the fastest loss row keeps its own arithmetic", rows[0].kcal < 1000 && rows[0].floored, rows[0]);
  ok("maintenance is untouched", rows[3].shown === 1672 && !rows[3].floored, rows[3]);
  ok("gaining is untouched", !rows[4].floored && !rows[5].floored);
}
{
  const lying = [];
  for (let tdee = 1000; tdee <= 5000; tdee += 25) {
    [1200, 1500].forEach(floor => {
      B.goalsFor(tdee, floor).forEach(r => {
        if (r.rate < 0 && Math.round(r.shown) < floor) lying.push([tdee, floor, r.key, r.shown]);
        if (r.floored && r.shown !== floor) lying.push([tdee, floor, r.key, "floored but not the floor", r.shown]);
        if (r.rate >= 0 && r.floored) lying.push([tdee, floor, r.key, "a non-loss row was floored"]);
      });
      /* maintenance is the reader's own TDEE, floor or no floor */
      const m = B.goalsFor(tdee, floor).find(r => r.rate === 0);
      if (m.shown !== tdee) lying.push([tdee, floor, "maintain moved", m.shown]);
    });
  }
  ok("no loss target below the floor is ever offered, in a 161-×-2 sweep of TDEE", lying.length === 0, lying.slice(0, 4));
}
{
  /* the two figures the pass reported: 407 and 682 kcal offered as targets */
  const a = B.goalsFor(1232, 1200)[0];
  const b = B.goalsFor(1507, 1500)[0];
  ok("a 1,232 kcal TDEE puts the fastest loss row at 407", Math.round(a.kcal) === 407, a.kcal);
  ok("and that row offers 1,200 instead", Math.round(a.shown) === 1200 && a.floored, a.shown);
  ok("a 1,507 kcal TDEE puts it at 682", Math.round(b.kcal) === 682, b.kcal);
  ok("and that row offers 1,500 instead", Math.round(b.shown) === 1500 && b.floored, b.shown);
}
{
  /* a body so small its TDEE sits under the floor: maintenance stays TDEE */
  const tiny = B.goalsFor(900, 1200);
  ok("maintenance is not clamped, even under the floor", tiny[3].shown === 900 && !tiny[3].floored, tiny[3]);
  ok("the loss rows still show the floor", tiny[0].floored && tiny[0].shown === 1200, tiny[0]);
}
{
  const page = open(BMI_FILE, {
    heightCm: "155", weightKg: "45", age: "25", activity: "sedentary",
    unitMetric: { checked: true }, sexFemale: { checked: true }
  });
  const n = page.nodes;
  ok("a 45 kg, 155 cm woman on the fastest loss rate gets a visible warning on load",
    n.calWarning.hidden === false, n.calWarning.hidden);
  ok("the warning names the arithmetic and the floor",
    n.calWarning.textContent.indexOf("534") !== -1 && n.calWarning.textContent.indexOf("1,200") !== -1,
    n.calWarning.textContent);
  ok("the table puts the floor in the Calories column",
    n.calBody.innerHTML.indexOf("1,200 kcal") !== -1, n.calBody.innerHTML.slice(0, 220));
  ok("and prints the arithmetic it replaced",
    n.calBody.innerHTML.indexOf("the rate works out at 534") !== -1, n.calBody.innerHTML.slice(0, 220));
  ok("and the row is not left as a bare \"under the floor\" tag",
    n.calBody.innerHTML.indexOf("under the floor") === -1 && n.calBody.innerHTML.indexOf("floored") !== -1);
  const summary = page.win.bmiCalculator.summary();
  ok("the copied summary carries the floor and the arithmetic too",
    /Lose 0\.75 kg\/wk: 1,?200 kcal/.test(summary) && /works out at 534/.test(summary), summary);
}
{
  const page = open(BMI_FILE, {
    heightCm: "175", weightKg: "70", age: "30", activity: "moderate",
    unitMetric: { checked: true }, sexMale: { checked: true }
  });
  ok("a reader whose targets clear the floor sees no warning", page.nodes.calWarning.hidden === true);
  ok("and the prose says the table never offers a loss target under the floor",
    /never offers a loss target under that floor/.test(bmiHtml));
}

/* ================================================================== 4 */
console.log("\n== loan: the extra payment reaches an equal-principal schedule ==");
const LOAN_FILE = "dev/loan-calculator.html";
const L = engineOf(LOAN_FILE, "LoanEngine");
const loanHtml = read(LOAN_FILE);
const BASE = { principal: 250000, annualPct: 6.5, months: 360 };

ok("the engine still exports its surface",
  ["schedule", "yearly", "csv", "paymentFor", "termToMonths"].filter(k => typeof L[k] !== "function").length === 0,
  Object.keys(L));

const plain = L.schedule(Object.assign({ method: "equal-principal", extra: 0 }, BASE));
ok("equal principal without an extra is still 360 payments", plain.ok && plain.months === 360, plain.months);
ok("and still costs 244,428.64 in interest", near(plain.totalInterest, 244428.64, 0.01), plain.totalInterest);
ok("and still starts at 2,048.61", near(plain.firstPayment, 2048.61, 0.01), plain.firstPayment);

const withExtra = L.schedule(Object.assign({ method: "equal-principal", extra: 200 }, BASE));
ok("with 200 a month the equal-principal loan closes early", withExtra.ok && withExtra.months < 360, withExtra.months);
ok("the schedule is 280 payments", withExtra.months === 280, withExtra.months);
ok("the first payment carries the extra", near(withExtra.firstPayment, 2248.61, 0.01), withExtra.firstPayment);
ok("the extra is reported back", withExtra.extra === 200, withExtra.extra);
ok("no interest is charged on principal that was repaid early",
  near(withExtra.totalInterest, 189925.52, 0.01), withExtra.totalInterest);
ok("the principal column still adds up to the amount borrowed",
  near(withExtra.rows.reduce((a, r) => a + r.principal, 0), 250000, 0.01),
  withExtra.rows.reduce((a, r) => a + r.principal, 0));
ok("the last payment clears the balance", withExtra.rows[withExtra.rows.length - 1].balance === 0);
ok("every month but the last takes 694.44 + 200 off the balance",
  withExtra.rows.slice(0, -1).every(r => r.principal === 894.44),
  withExtra.rows.slice(0, 2).map(r => r.principal));
ok("the savings note is measured against the same loan without it",
  withExtra.baseline && withExtra.baseline.months === 360 && withExtra.savedMonths === 80, withExtra.baseline);
ok("and names the interest saved", near(withExtra.savedInterest, 54503.12, 0.01), withExtra.savedInterest);

{
  const bad = [];
  let previousMonths = Infinity;
  let previousInterest = Infinity;
  [1, 10, 50, 100, 200, 500, 1000].forEach(extra => {
    const r = L.schedule(Object.assign({ method: "equal-principal", extra: extra }, BASE));
    if (!r.ok) { bad.push([extra, "not ok", r.reason]); return; }
    if (!(r.months < previousMonths)) bad.push([extra, "months did not fall", r.months, previousMonths]);
    if (!(r.totalInterest < previousInterest)) bad.push([extra, "interest did not fall", r.totalInterest]);
    if (!near(r.rows.reduce((a, x) => a + x.principal, 0), 250000, 0.01)) bad.push([extra, "principal sum", r.rows.reduce((a, x) => a + x.principal, 0)]);
    previousMonths = r.months;
    previousInterest = r.totalInterest;
  });
  ok("every extra shortens an equal-principal loan and costs less interest", bad.length === 0, bad);
}
{
  const huge = L.schedule(Object.assign({ method: "equal-principal", extra: 300000 }, BASE));
  ok("an extra larger than the balance closes it in one payment", huge.ok && huge.months === 1, huge.months);
  ok("and pays exactly principal plus one month's interest",
    near(huge.totalPaid, 251354.17, 0.01), huge.totalPaid);
  const zeroRate = L.schedule({ principal: 1200, annualPct: 0, months: 12, method: "equal-principal", extra: 50 });
  ok("a 0% equal-principal loan with an extra closes in 8 months with no interest",
    zeroRate.ok && zeroRate.months === 8 && zeroRate.totalInterest === 0, [zeroRate.months, zeroRate.totalInterest]);
}
{
  const fixed = L.schedule(Object.assign({ method: "equal-payment", extra: 200 }, BASE));
  ok("the fixed-payment case is unchanged: 265 payments", fixed.ok && fixed.months === 265, fixed.months);
  ok("and still saves 97,618.44", near(fixed.savedInterest, 97618.44, 0.01), fixed.savedInterest);
  ok("an extra that is not a number is still refused",
    L.schedule({ principal: 250000, annualPct: 6.5, months: 360, method: "equal-principal", extra: "abc" }).ok === false);
  ok("a negative extra is still refused",
    L.schedule({ principal: 250000, annualPct: 6.5, months: 360, method: "equal-principal", extra: -5 }).ok === false);
}

/* the page's own UI: the field stays, and the tab uses it */
{
  const page = open(LOAN_FILE, {
    amount: "250000", rate: "6.5", term: "30", termUnit: "years", extra: "200", symbol: "$",
    viewYearly: { checked: true }
  });
  const calc = page.win.loanCalculator;
  ok("the loan UI boots on a load", !!calc, page.thrown);
  ok("the fixed-payment default still uses the extra", calc.results().months === 265, calc.results().months);
  calc.setMethod("equal-principal");
  const r = calc.results();
  ok("switching to equal principal keeps the extra", r && r.extra === 200, r && r.extra);
  ok("and the schedule is the shortened one", r && r.months === 280, r && r.months);
  ok("the note under the split bar reports it",
    /clears the loan in 280 months instead of 360/.test(page.nodes.extraNote.textContent), page.nodes.extraNote.textContent);
  ok("the extra field stays on screen on that tab", page.nodes.extraWrap.style.display !== "none", page.nodes.extraWrap.style.display);
  ok("the CSV exports the shortened schedule",
    calc.csv().split("\n").filter(l => /^\d+,/.test(l)).length === 280,
    calc.csv().split("\n").filter(l => /^\d+,/.test(l)).length);
  ok("the summary names the extra", /Extra \$200\.00\/month saves/.test(calc.summary()), calc.summary());
}
ok("the served file no longer gates the extra on the method",
  loanHtml.indexOf("state.method === 'equal-payment' && el.extra") === -1 &&
  loanHtml.indexOf("el.extraWrap.style.display = state.method === 'equal-payment'") === -1,
  (loanHtml.match(/equal-payment' \? '' : 'none'/g) || []).length);

/* ================================================================== 5 */
console.log("\n== the pages, the docs and the suite ==");
[BMI_FILE, LOAN_FILE].forEach(f => {
  const broken = [];
  scripts(f).forEach((b, i) => {
    try { new vm.Script(b, { filename: f + " block " + i }); }
    catch (e) { broken.push(i + ": " + e.message); }
  });
  ok(f + ": every inline script parses", broken.length === 0, broken);
  const own = scripts(f).join("\n");
  ok(f + ": still no request of its own",
    ["fetch(", "XMLHttpRequest", "sendBeacon", "new WebSocket", "EventSource"].every(t => own.indexOf(t) === -1));
  /* 2026-12-18: two same-origin files joined every /dev/ page —
     /assets/js/pin-recent.js, the "My toolbox" strip (a tool you open is
     remembered and can be starred, no account), and /assets/js/ac-visit.js,
     the one-a-day anonymous visit count the home page has sent since 12-09
     (no address, no cookie, no identifier). Still no third party beyond the
     AdSense tag, no CDN, no stylesheet, and the tool works with both
     blocked. */
  ok(f + ": still one self-contained file",
    Array.from(read(f).matchAll(/<script[^>]+src="([^"]+)"/gi)).map(m => m[1])
      .every(u => u.indexOf("pagead2.googlesyndication.com") !== -1 || u === "/assets/js/pin-recent.js" || u === "/assets/js/ac-visit.js"));
});

const readme = read("README.md");
ok("README names this guard", /dev-bmi-loan-defects/.test(readme));
const testFiles = fs.readdirSync(path.join(ROOT, "tests")).filter(f => /\.test\.js$/.test(f));
/* 105 since 2026-12-17: guides-batch9 (the five audit guides), then
   llms-full (the four-part plain-text copy of the site, pinned byte for
   byte by its own builder), on top of the 103 that came with guides-308
   (the /guides.html -> /guides/ rule), sitemap-lastmod (every row dated by
   its own file's last commit) and noindex-headers (the three repository
   files stay out of search results). */
ok("the suite is 108 files", testFiles.length === 108, testFiles.length);
  ok("the README counts agree with the tree", /all 108 files, 119 tests/.test(readme) && /\*\*108 test files, 119 tests\.\*\*/.test(readme));

if (failures) {
  console.error("\n" + failures + " bmi/loan check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll bmi/loan checks passed (band read on the printed BMI, two sex forms, the floor in the Calories column, the extra on an equal-principal schedule).");
