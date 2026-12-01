// Builds the interactive HTML decks: a standalone file in the repo and a fragment for publishing.
const fs = require("fs");
const path = require("path");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const FA = require("react-icons/fa");
const QUIZ = require("./quizzes");

// Standalone pages go next to the .pptx files; publish/ holds a fragment for claude.ai artifacts
const OUT = path.resolve(__dirname, "..");
const REPO = path.resolve(__dirname, "../..");
const PUB = path.join(__dirname, "publish");
const H = path.join(__dirname, "html");
fs.mkdirSync(PUB, { recursive: true });

const DECKS = [
	{ id: "memory", file: "designing-db-for-ai-memory-layer", title: "Designing DB for AI Memory Layer", short: "AI Memory Layer", desc: "Interactive slides for the CNX Devs Day 2026 Session on MongoDB design patterns for AI memory." },
	{ id: "cloud", file: "cloud-solution-101", title: "Cloud Solution 101", short: "Cloud Solution 101", desc: "Interactive slides for the CNX Devs Day 2026 Session comparing AWS, Azure and Google Cloud." },
	{ id: "grafana", file: "grafana-and-friends-lgtm-and-beyond", title: "Grafana and Friends (LGTM and Beyond)", short: "Grafana and Friends", desc: "Interactive slides for the CNX Devs Day 2026 Session on Loki, Grafana, Tempo, Mimir and RED." },
];

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const dataUri = (p) => "data:image/png;base64," + fs.readFileSync(path.join(REPO, p)).toString("base64");
const IMG = { logo: dataUri("public/logo.png"), event: dataUri("public/events/cnx-devs-day-logo.png") };
const PARTNERS = `<div class="partners"><span class="label">Partners</span><img src="${dataUri("public/partners/sukjai-lab.png")}" alt="Sukjai Lab"><img src="${dataUri("public/partners/mongodb.png")}" alt="MongoDB"><img src="${dataUri("public/partners/pdkm.png")}" alt="PDKM"><img src="${dataUri("public/partners/igeargeek.png")}" alt="I Gear Geek"></div>`;
const icon = (name) => {
	if (!FA[name]) throw new Error("unknown icon " + name);
	return ReactDOMServer.renderToStaticMarkup(React.createElement(FA[name], { "aria-hidden": "true", focusable: "false" }));
};
const LEVEL = { Easy: "teal", Medium: "orange", Scenario: "berry" };

function challenge(quiz) {
	let s = `<section class="slide" data-section="Challenge" data-title="Challenge time"><div class="panel"><h1>Challenge time</h1><p class="sub gold">10 questions · tap your answer · the result shows straight away</p><p>Your answers stay in this browser only. Your score is in the top bar, and the last slide shows every answer.</p></div></section>`;
	quiz.forEach(([level, q, opts, , why], i) => {
		s += `<section class="slide quiz" data-q="${i}" data-title="Challenge ${i + 1}">
<div class="row between"><span class="kicker">Challenge question ${i + 1} of ${quiz.length}</span><span class="chip" style="--c:var(--${LEVEL[level]})">${level}</span></div>
<h2 class="q">${esc(q)}</h2>
<div class="opts">${opts.map((o, k) => `<button class="opt" type="button"><span class="L">${"ABCD"[k]}</span><span>${esc(o)}</span></button>`).join("")}</div>
<div class="verdict" hidden><span class="ic c-teal">${icon("FaCheck")}</span><p><strong class="verdict-h"></strong> The answer is ${"ABCD"[quiz[i][3]]}. ${esc(why)}</p></div>
</section>`;
	});
	s += `<section class="slide score" data-title="Your score"><h2>Your Challenge score</h2><div class="split" style="--cols: 1fr 1.6fr"><div class="card"><div class="big" id="score-big">0/10</div><p id="score-msg"></p><button class="btn" id="score-reset" type="button">Clear my answers</button></div><ol class="review" id="score-list"></ol></div></section>`;
	return s;
}

const css = fs.readFileSync(path.join(H, "engine.css"), "utf8");
const engine = fs.readFileSync(path.join(H, "engine.js"), "utf8");

for (const d of DECKS) {
	if (!fs.existsSync(path.join(H, d.id + ".html"))) continue;
	let slides = fs.readFileSync(path.join(H, d.id + ".html"), "utf8");
	slides = slides
		.replace("{{CHALLENGE}}", challenge(QUIZ[d.id]))
		.replace("{{PARTNERS}}", PARTNERS)
		.replace(/\{\{img:(\w+)\}\}/g, (_, k) => IMG[k])
		.replace(/<section class="slide/g, '<section class="slide gut')
		.replace(/\[\[(Fa\w+)\]\]/g, (_, n) => icon(n));
	const deckJs = fs.readFileSync(path.join(H, d.id + ".js"), "utf8");
	const json = JSON.stringify({ id: d.id, quiz: QUIZ[d.id] }).replace(/</g, "\\u003c");
	const head = `<title>${esc(d.title)}</title>
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="description" content="${esc(d.desc)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anuphan:wght@400;500;600;700&family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=JetBrains+Mono:wght@400;600&display=swap">
<style>${css}</style>`;
	const body = `<div class="app">
<header class="top gut"><img src="${IMG.logo}" alt="PyLanna"><span class="name">CNX Devs Day 2026 · ${esc(d.short)}</span><button class="btn score-chip" id="score" type="button">Challenge 0/10</button><button class="btn" id="toc-btn" type="button">${icon("FaListUl")}<span class="hide-sm">Contents</span></button></header>
<main class="stage">${slides}</main>
<nav class="nav gut" aria-label="Slides"><button class="btn" id="prev" type="button" aria-label="Previous slide">${icon("FaArrowLeft")}<span class="hide-sm">Back</span></button><div class="progress" aria-hidden="true"><i id="bar"></i></div><span class="count" id="count" aria-live="polite"></span><button class="btn primary" id="next" type="button" aria-label="Next slide"><span class="hide-sm">Next</span>${icon("FaArrowRight")}</button></nav>
</div>
<dialog class="toc" id="toc" aria-label="Contents"><div class="toc-head"><strong>Contents</strong><button class="btn" id="toc-close" type="button">Close</button></div><ol id="toc-list"></ol></dialog>
<div id="tip" role="tooltip" hidden></div>
<script>window.DECK = ${json};</script>
<script>${engine}</script>
<script>${deckJs}</script>`;
	const standalone = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
${head}
<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}</style>
</head>
<body>
${body}
</body>
</html>
`;
	fs.writeFileSync(path.join(OUT, d.file + ".html"), standalone);
	fs.writeFileSync(path.join(PUB, d.file + ".html"), head + "\n" + body + "\n");
	console.log(`${d.file}.html: ${(standalone.length / 1024).toFixed(0)} KB, ${(slides.match(/<section class="slide/g) || []).length} slides`);
}
