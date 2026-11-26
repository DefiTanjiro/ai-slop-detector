#!/usr/bin/env node
// ai-slop-detector scan: a static first pass over source and copy.
// Usage: node scan.mjs <file-or-folder> [...more] [--json] [--min L|M|H]
// It finds candidates, not verdicts. Read each hit in context before changing anything.
// Ignore a line with "scan:ignore" in it, a whole file with "scan:ignore-file",
// or a whole folder by placing an empty ".scan-ignore" file in it.

import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, extname, relative } from "node:path";

const CODE = new Set([".html", ".htm", ".css", ".scss", ".js", ".jsx", ".ts", ".tsx", ".vue", ".svelte", ".astro"]);
const COPY = new Set([".md", ".mdx", ".txt"]);
const MARKUP = new Set([".html", ".htm", ".jsx", ".tsx", ".vue", ".svelte", ".astro"]);
const SKIP_DIRS = new Set(["node_modules", ".git", "dist", "build", ".next", ".nuxt", "out", "coverage", ".taste-skill"]);
const RANK = { L: 1, M: 2, H: 3 };

// where: "code" = code files, "markup" = markup files, "copy" = every file
const RULES = [
  // Palette and surfaces
  { p: 9, s: "M", where: "code", re: /\b(from|via|to)-(purple|violet|indigo|fuchsia)-\d{2,3}\b|linear-gradient\([^)]*(#8b5cf6|#7c3aed|#6366f1|#a855f7|#6d28d9|purple|violet)/i, msg: "Purple or violet gradient" },
  { p: 21, s: "M", where: "code", re: /bg-clip-text|background-clip:\s*text/i, msg: "Gradient text" },
  { p: 105, s: "M", where: "code", re: /shadow-\[0_0_\d+px_rgba|drop-shadow-\[|box-shadow:[^;]*0\s+0\s+\d+px\s+rgba\((?!0,\s*0,\s*0)/i, msg: "Colored glow" },
  { p: 101, s: "M", where: "code", re: /#f4f1ea|#d97757/i, msg: "Cream or terracotta third-wave color" },
  { p: 11, s: "L", where: "code", re: /backdrop-blur|backdrop-filter:\s*blur/i, msg: "Blur: keep only for overlays above scrolling content" },
  // Type
  { p: 3, s: "M", where: "code", re: /uppercase[^"'`]*tracking-(wide|wider|widest|\[)|tracking-(wide|wider|widest|\[)[^"'`]*uppercase/i, msg: "Uppercase tracked label" },
  { p: 107, s: "L", where: "code", re: /\bfont-(black|extrabold)\b|font-weight:\s*(800|900)/i, msg: "Weight 800-900" },
  { p: 110, s: "M", where: "markup", re: /font-mono[^"'`]*(text-(xs|\[1[01]px\])|uppercase|tracking)|(text-xs|uppercase|tracking-\w+)[^"'`]*font-mono/i, msg: "Monospace used as a label voice" },
  { p: 108, s: "L", where: "code", re: /text-(xs|sm)[^"'`]*tracking-(tight|tighter)|tracking-(tight|tighter)[^"'`]*text-(xs|sm)/i, msg: "Negative tracking on small text" },
  // Components
  { p: 118, s: "H", where: "markup", re: /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u, msg: "Emoji or symbol glyph used in markup (see #118, #146)" },
  { p: 22, s: "M", where: "markup", re: /<(Sparkles?|WandSparkles)\b|\bSparkles?Icon\b/, msg: "Sparkle icon" },
  { p: 23, s: "M", where: "markup", re: /<(Wand2?|MagicWand)\b/, msg: "Magic wand icon" },
  { p: 24, s: "M", where: "markup", re: /<(Brain|BrainCircuit|BrainCog)\b/, msg: "Brain icon" },
  { p: 25, s: "M", where: "markup", re: /<Rocket\b/, msg: "Rocket icon" },
  { p: 112, s: "L", where: "markup", re: /→\s*<\/(a|button|Link)>|→\s*["'`]\s*\}?\s*<\/(a|button|Link)>/, msg: "Arrow appended to a link or button" },
  { p: 111, s: "L", where: "markup", re: />[^<]*\w\s·\s\w[^<]*</, msg: "Middle-dot meta string" },
  { p: 36, s: "M", where: "markup", re: /most popular/i, msg: "\"Most Popular\" label: real usage data behind it?" },
  // Motion and code
  { p: 131, s: "L", where: "code", re: /\btransition-all\b|transition:\s*all\b/, msg: "transition-all" },
  { p: 132, s: "M", where: "code", re: /\banimate-(pulse|ping)\b/, msg: "Looping pulse: is it live or loading?" },
  { p: 134, s: "L", where: "code", re: /\banimate-bounce\b|\bease-in\b(?!-out)/, msg: "Bounce or ease-in on UI" },
  { p: 133, s: "L", where: "code", re: /hover:(scale-|-translate-y-)/, msg: "Hover scale or lift" },
  { p: 30, s: "L", where: "code", re: /whileInView|data-aos=|ScrollReveal|\bfade-?up\b/, msg: "Scroll reveal: on every section?" },
  { p: null, s: "L", where: "code", re: /\b-?(?:m|p)[trblxy]?-\[(\d+)px\]|\b(?:gap(?:-[xy])?|space-[xy]|top|left|right|bottom|h|w)-\[(\d+)px\]/, msg: "Off-grid spacing value (tokens.md: 4px grid)", check: (m) => { const n = parseInt(m.match(/\[(\d+)px/)[1], 10); return n > 2 && n % 4 !== 0; } },
  // Interface copy
  { p: 124, s: "M", where: "copy", re: /welcome back,?\s/i, msg: "Greeting headline" },
  { p: 125, s: "L", where: "markup", re: />[^<>{}]*\w!{1,2}\s*</, msg: "Exclamation mark in UI text" },
  { p: 127, s: "L", where: "markup", re: /placeholder=["'][^"']*\.\.\.["']/i, msg: "Wordy placeholder ending in ..." },
  { p: 130, s: "M", where: "copy", re: /lorem ipsum|\$?123,456|\bjohn doe\b|\bjane doe\b|\[X\]/i, msg: "Fake-looking mock data" },
  { p: 39, s: "M", where: "markup", re: />\s*(Get started|Learn more|Start building today)\s*</i, msg: "Generic CTA label" },
  { p: 129, s: "M", where: "copy", re: /field notes|quietly trusted|on our desks/i, msg: "Performative section label" },
  { p: 26, s: "M", where: "copy", re: /\bAI[- ]powered\b/i, msg: "\"AI-powered\" label" },
  // Fabrication
  { p: 41, s: "H", where: "copy", re: /\b\d{1,3}(,\d{3})*\s*\+\s*(happy\s+)?(teams|users|customers|companies|developers|businesses|creators)\b|\b10x (faster|better|more)\b/i, msg: "Round stat: is it real and sourced?" },
  { p: 17, s: "H", where: "copy", re: /\b(trusted|loved|used) by (teams|thousands|leading|the world)/i, msg: "\"Trusted by\" claim: real customers with permission?" },
  { p: 78, s: "H", where: "copy", re: /\b(experts (say|agree|believe)|studies (show|suggest)|research (shows|suggests)|researchers (have )?found)\b/i, msg: "Unsourced authority" },
  // Writing
  { p: 51, s: "M", where: "copy", re: /\bnot just\b|\bit'?s not about\b|\bmore than just\b|\bdoesn'?t just\b/i, msg: "\"Not X, but Y\" inversion" },
  { p: 60, s: "M", where: "copy", re: /\bwhether you'?re an?\b/i, msg: "\"Whether you're a...\" opener" },
  { p: 63, s: "L", where: "copy", re: /here'?s the thing|the best part\?|the result\?|why does this matter\?|let'?s break it down|\bat its core\b/i, msg: "Stock transition" },
  { p: 69, s: "M", where: "copy", re: /in today'?s (digital|fast|ever|modern)|in an increasingly/i, msg: "Scene-setting opener" },
  { p: 71, s: "M", where: "copy", re: /\b(delve[sd]?|delving|underscores?|underscored|pivotal|intricate|intricacies|tapestry|realm|showcas(e|es|ed|ing)|garner(s|ed|ing)?|interplay|vibrant|meticulous(ly)?|groundbreaking|leverag(e|es|ed|ing)|synerg(y|ies)|transformative|paramount|multifaceted|myriad|cornerstone|empower(s|ed|ing)?|catalyst|nestled|bustling|renowned|invaluable|impactful|embark(s|ed|ing)?|unparalleled|ever-evolving)\b/i, msg: "Overused model word" },
  { p: 72, s: "M", where: "copy", re: /\b(unlock|unleash|elevate|revolutioni[sz]e|seamless(ly)?|robust|supercharge|effortless(ly)?|game[- ]chang(er|ing)|cutting[- ]edge|all[- ]in[- ]one)\b/i, msg: "Hype word" },
  { p: 77, s: "M", where: "copy", re: /,\s*(highlighting|underscoring|fostering|showcasing)\b/i, msg: "Fake-depth tail clause" },
  { p: 86, s: "M", where: "copy", re: /\b(lowkey|no cap|kinda|ngl)\b/i, msg: "Forced slang" },
  { p: 87, s: "H", where: "copy", re: /\bI used to think\b/i, msg: "Confession opener: is it true?" },
  { p: 88, s: "M", where: "copy", re: /\beveryone (is|'s) (doing|getting) .{1,30} wrong\b/i, msg: "Contrarian hook" },
  { p: 56, s: "L", where: "copy", re: /\b[A-Z][a-z]{2,12}\.\s+[A-Z][a-z]{2,12}\.\s+[A-Z][a-z]{2,12}\./, msg: "Triplet fragments" },
  // v3: craft and surface
  { p: 141, s: "M", where: "code", re: /\bborder-l-(2|4|8|\[\d+px\])[^"'`]*\brounded|\brounded[^"'`]*\bborder-l-(2|4|8|\[\d+px\])/, msg: "Side stripe on a rounded card" },
  { p: 142, s: "M", where: "code", re: /shadow-\[-?\d+px_-?\d+px_0(px)?_|box-shadow:\s*-?[1-9]\d*px\s+-?[1-9]\d*px\s+0(px)?\s/, msg: "Hard offset block shadow" },
  { p: 145, s: "M", where: "code", re: /\b(Impact|Arial Black)\b/, msg: "System display face" },
  { p: 152, s: "M", where: "code", re: /\b(MeshGradient|ShaderBackground|ShaderGradient|mesh-gradient)\b/, msg: "Shader or mesh-gradient background" },
  { p: 153, s: "M", where: "code", re: /feTurbulence|loose-sketch/, msg: "Grain or sketch-style SVG" },
  { p: null, ref: "quality-floor", s: "L", where: "code", re: /\bh-screen\b|\b100vh\b/, msg: "Use dvh instead of vh for full-height layouts" },
  // v3: data, AI interfaces
  { p: 156, s: "L", where: "copy", re: /\b1 (members|items|users|results|days|files|projects|messages|comments|seats)\b/, msg: "Broken plural" },
  { p: 159, s: "M", where: "markup", re: />\s*Thinking(\.\.\.|…)\s*</, msg: "Bare \"Thinking...\" state" },
  { p: 163, s: "H", where: "copy", re: /\d{1,3}\s?% (confident|confidence)|confidence:?\s*\d{1,3}\s?%/i, msg: "Invented confidence percentage?" },
  { p: 164, s: "L", where: "markup", re: />\s*(Tell me more|Explain further|Learn more about this)\s*</i, msg: "Generic follow-up chip" },
  { p: 168, s: "M", where: "markup", re: /<(Bot|BotIcon|BotMessageSquare|Robot|RobotIcon)\b/, msg: "Robot avatar for the AI" },
  // v3: writing mechanics
  { p: 169, s: "M", where: "copy", re: /\b(serves as|stands as|boasts)\b/i, msg: "Copula avoidance" },
  { p: 170, s: "M", where: "copy", re: /\bthe (decision|data|market|culture) (emerged|tells us|rewards|shifted)\b/i, msg: "False agency" },
  { p: 172, s: "M", where: "copy", re: /\bThe (best part|catch|kicker|twist|result|real magic|secret|truth|key)\s*:\s+[a-z]/, msg: "Colon reveal" },
  { p: 173, s: "M", where: "copy", re: /\b(what most people (miss|get wrong|don'?t realize)|here'?s what nobody tells you|the part (everyone|most people) (misses|skips))\b/i, msg: "Faux-insight setup" },
  { p: 174, s: "M", where: "copy", re: /\b(stands as a testament|a testament to|marks a pivotal|pivotal moment|plays a (vital|crucial|key|pivotal) role|solidif(y|ies) its position)\b/i, msg: "Importance puffery" },
  { p: 175, s: "M", where: "copy", re: /\b(this matters more than it sounds|the key (point|takeaway) is|as you can see|this distinction matters|it'?s important to (note|remember) that)\b/i, msg: "Interpretive metadiscourse" },
  { p: 176, s: "M", where: "copy", re: /\bNot an? [\w-]+\.\s+Not an? [\w-]+\./, msg: "Negative listing" },
  { p: 178, s: "H", where: "copy", re: /\b(I hope this helps|Certainly!|Of course!|let me know if you)/i, msg: "Chatbot artifact" },
  { p: 179, s: "H", where: "copy", re: /\b(as of my (last|knowledge)|based on (the )?available information|it is (widely )?believed that|while specific details are limited)\b/i, msg: "Cutoff disclaimer or gap-filling" },
  { p: 180, s: "M", where: "copy", re: /\b(great question|you'?re absolutely right)\b/i, msg: "Sycophancy" },
  { p: 181, s: "M", where: "copy", re: /\b(let'?s think (this through|step by step)|let me think)\b/i, msg: "Reasoning scaffolding" },
  { p: 183, s: "M", where: "copy", re: /\b(let'?s (dive|delve) in(to)?|let'?s explore|in this (article|post|guide),? (we|I)'?(ll| will)|without further ado)\b/i, msg: "Signposting" },
  { p: 184, s: "L", where: "copy", re: /\b(could potentially|might possibly|may potentially)\b/i, msg: "Hedge stack" },
  { p: 185, s: "L", where: "copy", re: /\b(in order to|due to the fact that|at this point in time|it'?s worth noting that)\b/i, msg: "Filler phrase" },
  { p: 190, s: "M", where: "copy", re: /\b(the future (looks|is) bright|exciting times ahead|the possibilities are endless)\b/i, msg: "Generic positive ending" },
];

// Tier-2 vocabulary: each word is fine alone; two or more distinct ones in a file is a pattern.
// Tiers adapted from aashaexo/soundshuman (MIT), itself drawing on brandonwise/humanizer.
const TIER2 = /\b(additionally|furthermore|moreover|notably|consequently|subsequently|accordingly|nonetheless|comprehensive|holistic(ally)?|paradigm|utiliz(e|es|ed|ing)|facilitat(e|es|ed|ing)|nuanced|encompass(es|ing)?|streamlin(e|es|ed|ing)|spearhead(s|ing)?|bolster(s|ing)?|poised|harness(es|ed|ing)?|reimagine[sd]?|proactive|endeavou?r|crucial|actionable)\b/gi;

const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const cv = (a) => { const m = mean(a); return m ? Math.sqrt(mean(a.map((x) => (x - m) ** 2))) / m : 0; };

// Shape of prose (#57, #58): generated text is metronomic and evenly chunked.
function proseShape(text) {
  const paras = [];
  let fenced = false, cur = [];
  for (const line of text.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) { fenced = !fenced; continue; }
    const t = line.trim();
    const prose = !fenced && t && !/^(#|[-*+]\s|\d+[.)]\s|\||>|<|!\[|---)/.test(t);
    if (prose) cur.push(t); else if (cur.length) { paras.push(cur.join(" ")); cur = []; }
  }
  if (cur.length) paras.push(cur.join(" "));
  const sentences = paras.flatMap((p) => p.split(/(?<=[.!?])["')\]]*\s+(?=[A-Z0-9"“‘(])/)).map((x) => x.split(/\s+/).filter(Boolean).length).filter((n) => n > 2);
  const paraWords = paras.map((p) => p.split(/\s+/).length).filter((n) => n > 12);
  return { sentences, paraWords };
}

function walk(target, out) {
  const st = statSync(target);
  if (st.isDirectory()) {
    if (existsSync(join(target, ".scan-ignore"))) return out;
    for (const name of readdirSync(target)) {
      if (SKIP_DIRS.has(name) || name.startsWith(".")) continue;
      walk(join(target, name), out);
    }
  } else {
    const ext = extname(target).toLowerCase();
    if (CODE.has(ext) || COPY.has(ext)) out.push(target);
  }
  return out;
}

function applies(rule, ext) {
  if (rule.where === "copy") return true;
  if (rule.where === "markup") return MARKUP.has(ext);
  return CODE.has(ext);
}

function scanFile(file) {
  const ext = extname(file).toLowerCase();
  const text = readFileSync(file, "utf8");
  if (text.includes("scan:ignore-file")) return [];
  const isCopy = COPY.has(ext);
  const hits = [];
  let fenced = false;
  let dashes = [];
  text.split("\n").forEach((raw, i) => {
    if (isCopy && /^\s*(```|~~~)/.test(raw)) { fenced = !fenced; return; }
    if (fenced || raw.includes("scan:ignore")) return;
    // In copy files, ignore inline code spans.
    const line = isCopy ? raw.replace(/`[^`]*`/g, "") : raw;
    for (const rule of RULES) {
      if (!applies(rule, ext)) continue;
      const m = line.match(rule.re);
      if (!m) continue;
      if (rule.check && !rule.check(m[0])) continue;
      hits.push({ file, line: i + 1, pattern: rule.p, ref: rule.ref, severity: rule.s, message: rule.msg, match: m[0].trim().slice(0, 60) });
    }
    if (line.includes("\u2014")) dashes.push(i + 1);
  });
  if (isCopy || MARKUP.has(ext)) {
    const found = new Set((text.match(TIER2) || []).map((w) => w.toLowerCase()));
    if (found.size >= 2) hits.push({ file, line: 1, pattern: 71, severity: "L", message: `Dense formal transitions: ${[...found].slice(0, 6).join(", ")}`, match: [...found][0] });
  }
  if (isCopy) {
    const { sentences, paraWords } = proseShape(text);
    if (sentences.length >= 10 && cv(sentences) < 0.3) hits.push({ file, line: 1, pattern: 58, severity: "L", message: `Metronomic rhythm: ${sentences.length} sentences, length variation ${cv(sentences).toFixed(2)} (human prose is usually above 0.4)`, match: "rhythm" });
    if (paraWords.length >= 5 && cv(paraWords) < 0.2) hits.push({ file, line: 1, pattern: 57, severity: "L", message: `Paragraphs all about the same length (${paraWords.length} paragraphs, variation ${cv(paraWords).toFixed(2)})`, match: "paragraphs" });
  }
  // #73: flag em dashes only when they are a habit, three or more per file.
  if (dashes.length >= 3) {
    hits.push({ file, line: dashes[0], pattern: 73, severity: "M", message: `${dashes.length} em dashes (lines ${dashes.slice(0, 8).join(", ")}${dashes.length > 8 ? ", ..." : ""})`, match: "\u2014" });
  }
  return hits;
}

const args = process.argv.slice(2);
const json = args.includes("--json");
const minIdx = args.indexOf("--min");
const min = minIdx >= 0 ? RANK[args[minIdx + 1]?.toUpperCase()] ?? 1 : 1;
const targets = args.filter((a, i) => !a.startsWith("--") && !(minIdx >= 0 && i === minIdx + 1));
if (targets.length === 0) {
  console.error("Usage: node scan.mjs <file-or-folder> [...] [--json] [--min L|M|H]");
  process.exit(2);
}

const files = targets.flatMap((t) => walk(t, []));
const hits = files.flatMap(scanFile).filter((h) => RANK[h.severity] >= min);

if (json) {
  console.log(JSON.stringify({ files: files.length, hits }, null, 2));
} else {
  const cwd = process.cwd();
  for (const h of hits) {
    const ref = h.pattern ? `#${h.pattern}` : h.ref || "tokens";
    console.log(`${relative(cwd, h.file)}:${h.line}  ${ref} ${h.severity}  ${h.message}  "${h.match}"`);
  }
  const count = (s) => hits.filter((h) => h.severity === s).length;
  const distinct = new Set(hits.map((h) => h.pattern).filter(Boolean)).size;
  console.log(`\n${files.length} files, ${hits.length} hits (H ${count("H")}, M ${count("M")}, L ${count("L")}), ${distinct} distinct patterns.`);
  console.log("These are candidates. Check each in context, then triage: heavy, light or none.");
}
process.exit(hits.some((h) => RANK[h.severity] >= 2) ? 1 : 0);
