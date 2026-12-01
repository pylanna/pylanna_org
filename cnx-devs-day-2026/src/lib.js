// Shared theme, layouts and drawing helpers for the CNX Devs Day 2026 decks.
const path = require("path");
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const FA = require("react-icons/fa");

const fs = require("fs");
const JSZip = require("jszip");
// This folder is <repo>/cnx-devs-day-2026/src: decks are written one level up, logos come from <repo>/public
const OUT = path.resolve(__dirname, "..");
const REPO = path.resolve(__dirname, "../..");

const THEME = {
	name: "PyLanna CNX Devs Day",
	headFontFace: "Calibri",
	bodyFontFace: "Calibri",
	colors: {
		dk1: "1F1420",
		lt1: "FFFFFF",
		dk2: "571838",
		lt2: "FBF4F9",
		accent1: "A3336E",
		accent2: "E9C059",
		accent3: "1F8A70",
		accent4: "2F6DB5",
		accent5: "DD8F23",
		accent6: "6B6470",
		hlink: "A3336E",
		folHlink: "72294E",
	},
};
const HEX = THEME.colors;
const W = 13.333;
const MX = 0.6;
const CW = W - 2 * MX;
const MONO = "Courier New";

// pptxgenjs writes Office's stock palette into the theme. Replace it with ours so scheme colours
// resolve to PyLanna colours, and mend two things PowerPoint would otherwise offer to repair.
async function applyTheme(file, theme) {
	const zip = await JSZip.loadAsync(fs.readFileSync(file));
	const part = "ppt/theme/theme1.xml";
	const slots = ["dk1", "lt1", "dk2", "lt2", "accent1", "accent2", "accent3", "accent4", "accent5", "accent6", "hlink", "folHlink"];
	const scheme = `<a:clrScheme name="${theme.name}">` + slots.map((k) => `<a:${k}><a:srgbClr val="${theme.colors[k]}"/></a:${k}>`).join("") + "</a:clrScheme>";
	const xml = (await zip.file(part).async("string")).replace(/<a:clrScheme\b[\s\S]*?<\/a:clrScheme>/, () => scheme).replace(/(<a:(?:theme|fontScheme)\b[^>]*?\bname=")[^"]*"/g, (_, head) => `${head}${theme.name}"`);
	zip.file(part, xml);
	for (const name of Object.keys(zip.files)) {
		if (!name.endsWith(".xml")) continue;
		const x = await zip.file(name).async("string");
		if (/<a:srgbClr val="(?![0-9A-Fa-f]{6}")/.test(x)) throw new Error(`${name}: a scheme colour was passed to a hex-only option`);
		if (x.includes('<c:crossesAt val="autoZero"/>')) zip.file(name, x.replaceAll('<c:crossesAt val="autoZero"/>', '<c:crosses val="autoZero"/>'));
	}
	for (const name of Object.keys(zip.files)) if (zip.files[name].dir) delete zip.files[name];
	fs.writeFileSync(file, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
}

function createDeck({ title, footer, file, time }) {
	const pres = new pptxgen();
	pres.layout = "LAYOUT_WIDE";
	pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
	pres.title = title;
	pres.author = "Piti Champeethong";
	pres.company = "PyLanna";
	pres.subject = "CNX Devs Day 2026";
	const C = pres.SchemeColor;
	const S = pres.ShapeType;
	const warnings = [];
	const pendingIcons = [];
	let section = null;
	let clock = 0;
	let slideNo = 0;

	const footerObjects = [
		{ image: { path: path.join(REPO, "public/logo.png"), x: MX, y: 6.92, w: 0.36, h: 0.36 } },
		{ text: { text: `CNX Devs Day 2026  ·  ${footer}`, options: { x: 1.08, y: 6.92, w: 8, h: 0.36, fontSize: 11, color: C.accent6, valign: "middle", margin: 0 } } },
	];
	const slideNumber = { x: 11.93, y: 6.92, w: 0.8, h: 0.36, fontSize: 11, color: C.accent6, align: "right" };
	const ph = (name, type, x, y, w, h, o) => ({ placeholder: { options: Object.assign({ name, type, x, y, w, h, align: "left", margin: 0 }, o), text: "" } });

	pres.defineSlideMaster({
		title: "TITLE",
		background: { color: HEX.dk2 },
		objects: [
			{ rect: { x: 0.7, y: 0.7, w: 6.3, h: 1.5, fill: { color: "FDFCF5" } } },
			{ image: { path: path.join(REPO, "public/events/cnx-devs-day-logo.png"), x: 0.9, y: 0.86, w: 2.95, h: 1.174 } },
			{ text: { text: "Devs Day 2026", options: { x: 3.95, y: 0.86, w: 2.95, h: 1.174, fontSize: 26, bold: true, color: C.text2, valign: "middle", margin: 0 } } },
			{ text: { text: "NoAI === Not Only AI", options: { x: 0.7, y: 6.55, w: 6, h: 0.4, fontSize: 16, fontFace: MONO, color: C.accent2, valign: "middle", margin: 0 } } },
			{ text: { text: "Sat 12 Dec 2026  ·  CMU STeP, Chiang Mai", options: { x: 6.63, y: 6.55, w: 6, h: 0.4, fontSize: 16, color: C.background1, align: "right", valign: "middle", margin: 0 } } },
			ph("title", "title", 0.7, 2.75, 11.93, 1.75, { fontSize: 46, bold: true, color: C.background1, valign: "bottom" }),
			ph("body", "body", 0.7, 4.7, 11.93, 1.3, { fontSize: 20, color: C.accent2, valign: "top" }),
		],
	});
	pres.defineSlideMaster({
		title: "SECTION",
		background: { color: HEX.dk2 },
		objects: [ph("title", "title", 0.7, 2.3, 11.93, 1.3, { fontSize: 48, bold: true, color: C.background1, valign: "bottom" }), ph("body", "body", 0.7, 3.85, 11.93, 1.6, { fontSize: 22, color: C.accent2, valign: "top" })],
	});
	pres.defineSlideMaster({
		title: "CONTENT",
		background: { color: HEX.lt1 },
		objects: [...footerObjects, ph("title", "title", MX, 0.42, CW, 0.95, { fontSize: 34, bold: true, color: C.text2, valign: "middle" })],
		slideNumber,
	});
	pres.defineSlideMaster({
		title: "QUIZ",
		background: { color: HEX.lt2 },
		objects: [...footerObjects, ph("title", "title", MX, 0.5, 8, 0.5, { fontSize: 18, bold: true, color: C.accent1, valign: "middle" }), ph("body", "body", MX, 1.1, CW, 1.6, { fontSize: 28, bold: true, color: C.text2, valign: "top" })],
		slideNumber,
	});
	const P = path.join(REPO, "public/partners");
	pres.defineSlideMaster({
		title: "CLOSING",
		background: { color: HEX.dk2 },
		objects: [
			ph("title", "title", 0.7, 0.9, 11.93, 1.2, { fontSize: 48, bold: true, color: C.background1, valign: "bottom" }),
			ph("body", "body", 0.7, 2.3, 11.93, 1.9, { fontSize: 22, color: C.accent2, valign: "top" }),
			{ rect: { x: 0.7, y: 4.75, w: 11.93, h: 1.95, fill: { color: "FFFFFF" } } },
			{ text: { text: "PARTNERS", options: { x: 1.0, y: 4.9, w: 3, h: 0.3, fontSize: 12, bold: true, color: C.accent6, charSpacing: 3, margin: 0 } } },
			{ image: { path: path.join(P, "sukjai-lab.png"), x: 1.3, y: 5.3, w: 1.42, h: 1.15 } },
			{ image: { path: path.join(P, "mongodb.png"), x: 4.2, y: 5.25, w: 0.583, h: 1.25 } },
			{ image: { path: path.join(P, "pdkm.png"), x: 6.2, y: 5.52, w: 2.6, h: 0.709 } },
			{ image: { path: path.join(P, "igeargeek.png"), x: 9.6, y: 5.56, w: 2.6, h: 0.634 } },
		],
	});

	function flat(text) {
		if (typeof text === "string") return text.split("\n");
		const paras = [""];
		for (const r of text) {
			const parts = String(r.text).split("\n");
			paras[paras.length - 1] += parts[0];
			for (const p of parts.slice(1)) paras.push(p);
			if (r.options && r.options.breakLine) paras.push("");
		}
		return paras;
	}
	function check(text, w, h, fs, mono, where) {
		const f = mono ? 0.6 : 0.5;
		let lines = 0;
		for (const p of flat(text)) lines += Math.max(1, Math.ceil((p.length * fs * f) / 72 / w));
		const need = (lines * fs * 1.2) / 72;
		if (need > h + 0.03) warnings.push(`slide ${slideNo} ${where}: needs ${need.toFixed(2)}in, has ${h.toFixed(2)}in :: ${flat(text).join(" / ").slice(0, 60)}`);
	}

	function T(s, text, x, y, w, h, o = {}) {
		const opts = Object.assign({ x, y, w, h, isTextBox: true, margin: 0, fontSize: 16, color: C.text1, valign: "top", align: "left" }, o);
		check(text, w, h, opts.fontSize, opts.fontFace === MONO, "text");
		s.addText(text, opts);
	}
	function box(s, x, y, w, h, o = {}) {
		const shape = { x, y, w, h, fill: { color: o.fill || C.background2, transparency: o.transparency || 0 }, rectRadius: o.radius == null ? 0.1 : o.radius };
		if (o.line) shape.line = { color: o.line, width: o.lineWidth || 1.25, dashType: o.dash || "solid" };
		if (o.text == null) return s.addShape(S.roundRect, shape);
		check(o.text, w - (o.align === "left" ? 0.3 : 0.12), h, o.fontSize || 16, false, "box");
		s.addText(o.text, Object.assign(shape, { shape: S.roundRect, isTextBox: true, margin: o.align === "left" ? 10 : 4, fontSize: o.fontSize || 16, bold: o.bold !== false, color: o.color || C.text2, align: o.align || "center", valign: o.valign || "middle" }));
	}
	function circle(s, x, y, d, fill, o = {}) {
		const shape = { x, y, w: d, h: d, fill: { color: fill } };
		if (o.text == null) return s.addShape(S.ellipse, shape);
		s.addText(o.text, Object.assign(shape, { shape: S.ellipse, isTextBox: true, margin: 0, fontSize: o.fontSize || 18, bold: true, color: o.color || C.background1, align: "center", valign: "middle" }));
	}
	function icon(s, name, x, y, size, color = "FFFFFF") {
		if (!FA[name]) throw new Error("unknown icon " + name);
		pendingIcons.push({ s, name, x, y, size, color });
	}
	function badge(s, name, x, y, d, fill) {
		circle(s, x, y, d, fill || C.accent1);
		icon(s, name, x + d * 0.24, y + d * 0.24, d * 0.52);
	}
	function arrow(s, x1, y1, x2, y2, o = {}) {
		s.addShape(S.line, {
			x: Math.min(x1, x2),
			y: Math.min(y1, y2),
			w: Math.abs(x2 - x1),
			h: Math.abs(y2 - y1),
			flipH: x2 < x1,
			flipV: y2 < y1,
			line: { color: o.color || C.accent6, width: o.width || 2, endArrowType: o.noHead ? "none" : "triangle", beginArrowType: o.both ? "triangle" : "none", dashType: o.dash || "solid" },
		});
	}
	function card(s, x, y, w, h, o = {}) {
		box(s, x, y, w, h, { fill: o.fill || C.background2, transparency: o.transparency, line: o.line });
		const pad = 0.25;
		let ty = y + pad;
		let tx = x + pad;
		let tw = w - 2 * pad;
		const tone = o.tone || C.accent1;
		if (o.icon && o.side) {
			badge(s, o.icon, x + pad, y + pad, 0.6, tone);
			tx += 0.8;
			tw -= 0.8;
		} else if (o.icon) {
			badge(s, o.icon, x + pad, y + pad, 0.6, tone);
			ty += 0.75;
		}
		const tfs = o.titleSize || 18;
		const th = o.titleH || (tfs * 1.25) / 72 + 0.05;
		if (o.title) T(s, o.title, tx, ty, tw, th, { fontSize: tfs, bold: true, color: o.titleColor || C.text2, valign: o.icon && o.side ? "middle" : "top", h: o.icon && o.side && !o.body ? 0.6 : th });
		if (o.body) {
			const by = o.icon && o.side ? Math.max(ty + th + 0.05, y + pad) : ty + th + 0.08;
			T(s, o.body, tx, by, tw, y + h - pad - by, { fontSize: o.bodySize || 15, color: o.bodyColor || C.text1, paraSpaceAfter: 4 });
		}
	}
	function chip(s, text, x, y, w, h, fill, o = {}) {
		box(s, x, y, w, h, { fill: fill || C.accent1, text, color: o.color || C.background1, fontSize: o.fontSize || 13, radius: h / 2, transparency: o.transparency });
	}
	function plain(s, text, o = {}) {
		const y = o.y || 5.85;
		const h = o.h || 0.8;
		box(s, MX, y, CW, h, { fill: C.accent2, transparency: 62 });
		badge(s, o.icon || "FaLightbulb", MX + 0.2, y + (h - 0.5) / 2, 0.5, C.text2);
		T(s, text, MX + 0.9, y + 0.06, CW - 1.1, h - 0.12, { fontSize: 16, color: C.text1, valign: "middle" });
	}
	function code(s, x, y, w, h, lines, o = {}) {
		s.addShape(S.roundRect, { x, y, w, h, fill: { color: C.text1 }, rectRadius: 0.08 });
		const texts = lines.map((ln) => (typeof ln === "string" ? ln : ln.t));
		const longest = Math.max(...texts.map((t) => t.length));
		let fs = o.fontSize;
		if (!fs) {
			fs = 13;
			for (const c of [17, 16, 15, 14]) {
				if ((longest * c * 0.6) / 72 <= w - 0.5 && (lines.length * c * 1.2) / 72 <= h - 0.4) {
					fs = c;
					break;
				}
			}
		}
		if ((longest * fs * 0.6) / 72 > w - 0.44) warnings.push(`slide ${slideNo} code line too wide (${longest} chars at ${fs}pt)`);
		if ((lines.length * fs * 1.2) / 72 > h - 0.3) warnings.push(`slide ${slideNo} code block too tall (${lines.length} lines at ${fs}pt)`);
		const runs = lines.map((ln, i) => {
			const hl = typeof ln === "object" && ln.hl;
			const dim = typeof ln === "object" && ln.dim;
			const txt = texts[i].replace(/^ +/, (m) => " ".repeat(m.length)) || " ";
			return { text: txt, options: { color: hl ? C.accent2 : dim ? "B9AEBB" : C.background1, bold: !!hl, breakLine: i < lines.length - 1 } };
		});
		s.addText(runs, { x: x + 0.22, y: y + 0.16, w: w - 0.44, h: h - 0.32, fontFace: MONO, fontSize: fs, valign: "top", margin: 0, isTextBox: true });
	}
	function lineChart(s, x, y, w, h, o) {
		s.addChart(
			pres.ChartType.line,
			o.series.map((se) => ({ name: se.name, labels: o.labels, values: se.values })),
			{
				x,
				y,
				w,
				h,
				chartColors: o.series.map((se) => se.color),
				showTitle: true,
				title: o.title,
				titleFontSize: 14,
				titleColor: HEX.dk2,
				titleFontFace: "+mn-lt",
				catAxisLabelFontSize: 11,
				valAxisLabelFontSize: 11,
				catAxisLabelColor: HEX.accent6,
				valAxisLabelColor: HEX.accent6,
				catAxisLabelFontFace: "+mn-lt",
				valAxisLabelFontFace: "+mn-lt",
				valGridLine: { color: "E6D9E1", size: 0.75 },
				catGridLine: { style: "none" },
				lineSize: 3,
				lineDataSymbolSize: 7,
				showLegend: o.series.length > 1,
				legendPos: "b",
				legendFontSize: 12,
				legendFontFace: "+mn-lt",
				legendColor: HEX.dk1,
				valAxisMinVal: 0,
				valAxisMaxVal: o.max,
			},
		);
	}
	function table(s, head, rows, x, y, colW, o = {}) {
		const fs = o.fontSize || 15;
		const hdr = head.map((t, i) => ({ text: t, options: { bold: true, color: C.background1, fill: { color: (o.headFills && o.headFills[i]) || C.text2 }, fontSize: fs, align: "left" } }));
		const body = rows.map((r, ri) => r.map((t, ci) => ({ text: t, options: { fontSize: fs, bold: ci === 0, color: ci === 0 ? C.text2 : C.text1, fill: { color: ri % 2 === 0 ? C.background2 : C.background1 }, align: "left" } })));
		s.addTable([hdr, ...body], { x, y, w: colW.reduce((a, b) => a + b, 0), colW, rowH: o.rowH || 0.5, border: { type: "solid", pt: 0.75, color: "E6D9E1" }, valign: "middle", margin: [0.04, 0.12, 0.04, 0.12] });
	}
	function bubble(s, text, x, y, w, h, who) {
		const bot = who === "bot";
		box(s, x, y, w, h, { fill: bot ? C.text2 : C.background2, text, color: bot ? C.background1 : C.text1, bold: false, align: "left", fontSize: 16, radius: 0.18, line: bot ? null : "E6D9E1" });
	}

	function startSection(name) {
		section = name;
		pres.addSection({ title: name });
	}
	function mins(n) {
		const m = Math.floor(n);
		const sec = Math.round((n - m) * 60);
		return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
	}
	function note(s, minutes, text) {
		const from = clock;
		clock += minutes;
		s.addNotes(`[${minutes} min  ·  ${mins(from)} to ${mins(clock)}]\n\n${text}`);
	}
	function titleSlide(subtitle, notes) {
		slideNo++;
		const s = pres.addSlide({ masterName: "TITLE", sectionTitle: section });
		s.addText(title, { placeholder: "title" });
		s.addText([{ text: subtitle, options: { breakLine: true, color: C.background1 } }, { text: `Piti Champeethong (Fyi)  ·  Senior Consulting Engineer, MongoDB  ·  ${time}`, options: {} }], { placeholder: "body" });
		note(s, 0.5, notes);
		return s;
	}
	function slide(titleText, minutes, notes) {
		slideNo++;
		if (titleText.length > 50) warnings.push(`slide ${slideNo} title long (${titleText.length}): ${titleText}`);
		const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: section });
		s.addText(titleText, { placeholder: "title" });
		note(s, minutes, notes);
		return s;
	}
	function divider(titleText, body, notes) {
		slideNo++;
		const s = pres.addSlide({ masterName: "SECTION", sectionTitle: section });
		s.addText(titleText, { placeholder: "title" });
		s.addText(body, { placeholder: "body" });
		s.addNotes(notes);
		return s;
	}
	function closing(titleText, body, notes) {
		slideNo++;
		const s = pres.addSlide({ masterName: "CLOSING", sectionTitle: section });
		s.addText(titleText, { placeholder: "title" });
		s.addText(body, { placeholder: "body" });
		s.addNotes(notes);
		return s;
	}

	let qn = 0;
	function quiz(level, question, options, correct, why) {
		qn++;
		if (question.length > 165) warnings.push(`Q${qn} question long (${question.length})`);
		options.forEach((o) => o.length > 72 && warnings.push(`Q${qn} option long (${o.length}): ${o}`));
		if (why.length > 200) warnings.push(`Q${qn} why long (${why.length})`);
		const letters = ["A", "B", "C", "D"];
		const tone = { Easy: C.accent3, Medium: C.accent5, Scenario: C.accent1 }[level];
		for (const reveal of [false, true]) {
			slideNo++;
			const s = pres.addSlide({ masterName: "QUIZ", sectionTitle: section });
			s.addText(`CHALLENGE QUESTION ${qn} OF 10${reveal ? "  ·  ANSWER" : ""}`, { placeholder: "title" });
			s.addText(question, { placeholder: "body" });
			chip(s, level, 11.33, 0.52, 1.4, 0.42, tone, { fontSize: 14 });
			options.forEach((opt, i) => {
				const x = MX + (i % 2) * (5.95 + 0.23);
				const y = 2.95 + Math.floor(i / 2) * 1.37;
				const right = reveal && i === correct;
				const dim = reveal && i !== correct;
				box(s, x, y, 5.95, 1.15, { fill: right ? C.accent3 : C.background1, line: right ? null : "E6D9E1" });
				circle(s, x + 0.25, y + 0.275, 0.6, right ? C.background1 : dim ? "CFC6CC" : C.text2, { text: letters[i], color: right ? C.accent3 : C.background1, fontSize: 20 });
				T(s, opt, x + 1.05, y + 0.1, 4.7, 0.95, { fontSize: 18, bold: right, color: right ? C.background1 : dim ? C.accent6 : C.text1, valign: "middle" });
			});
			if (reveal) {
				box(s, MX, 5.72, CW, 0.95, { fill: C.accent2, transparency: 62 });
				badge(s, "FaCheck", MX + 0.2, 5.945, 0.5, C.accent3);
				T(s, [{ text: `${letters[correct]}.  `, options: { bold: true } }, { text: why, options: {} }], MX + 0.9, 5.78, CW - 1.1, 0.83, { fontSize: 16, valign: "middle" });
				s.addNotes(`Answer: ${letters[correct]}. ${why}\n\nGive the room a moment to react, then move on. About 30 seconds.`);
			} else {
				s.addNotes(`Read the question aloud once, then the four choices. Allow about 30 seconds to answer before revealing.\n\nAnswer (do not say yet): ${letters[correct]}.`);
			}
		}
	}
	function quizzes(list) {
		list.forEach((q) => quiz(...q));
	}

	async function save() {
		const cache = {};
		for (const p of pendingIcons) {
			const key = p.name + p.color;
			if (!cache[key]) {
				const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(FA[p.name], { color: "#" + p.color, size: 256 }));
				const buf = await sharp(Buffer.from(svg)).resize(256, 256, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
				cache[key] = "image/png;base64," + buf.toString("base64");
			}
			p.s.addImage({ data: cache[key], x: p.x, y: p.y, w: p.size, h: p.size });
		}
		const out = path.join(OUT, file);
		await pres.writeFile({ fileName: out });
		await applyTheme(out, THEME);
		console.log(`${file}: ${slideNo} slides, content ${mins(clock)} min`);
		if (warnings.length) console.log("WARNINGS:\n  " + warnings.join("\n  "));
	}

	return { pres, C, S, HEX, W, MX, CW, MONO, T, box, circle, icon, badge, arrow, card, chip, plain, code, table, lineChart, bubble, startSection, titleSlide, slide, divider, closing, quiz, quizzes, save };
}

module.exports = { createDeck, THEME };
