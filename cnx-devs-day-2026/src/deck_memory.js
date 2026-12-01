const { createDeck } = require("./lib");
const QUIZ = require("./quizzes").memory;

const d = createDeck({ title: "Designing DB for AI Memory Layer", footer: "Designing DB for AI Memory Layer", file: "designing-db-for-ai-memory-layer.pptx", time: "10:35 to 11:25" });
const { C, MX, CW, MONO, T, box, circle, badge, arrow, card, chip, plain, code, table, bubble } = d;

d.startSection("Opening");
d.titleSlide("How to give a chatbot a memory, using MongoDB design patterns", "Welcome everyone. Introduce yourself in one sentence. Promise: by the end, everyone in the room, technical or not, can explain why a chatbot forgets and how a database fixes it.\n\nRemind the room that ten Challenge Questions come at the end, and every answer is on a slide. Participants can follow along on their phones with the interactive HTML version.");

{
	const s = d.slide("What we cover in 30 minutes", 1, "Walk the four steps quickly. Tell business attendees that steps 1 and 2 are for them; tell developers that step 3 has real documents and queries.");
	const steps = [
		["Why AI forgets", "An LLM is stateless. Memory is a database problem."],
		["Four kinds of memory", "Short-term, episodic, semantic and procedural."],
		["Seven design patterns", "MongoDB patterns matched to each kind of memory."],
		["One full design", "Kad Doi's memory layer, and what changed in 2026."],
	];
	const w = 2.8075;
	steps.forEach(([t, b], i) => {
		const x = MX + i * (w + 0.3);
		box(s, x, 1.75, w, 3.7);
		circle(s, x + 0.3, 2.05, 0.75, i === 2 ? C.accent1 : C.text2, { text: String(i + 1), fontSize: 26 });
		T(s, t, x + 0.3, 3.05, w - 0.6, 0.8, { fontSize: 20, bold: true, color: C.text2 });
		T(s, b, x + 0.3, 3.9, w - 0.6, 1.3, { fontSize: 15 });
	});
	plain(s, "After the content: 10 Challenge Questions, then open Q&A.", { icon: "FaTrophy" });
}

d.startSection("Why AI forgets");
{
	const s = d.slide("Meet Kad Doi, our shop for today", 1.5, "Kad Doi is fictional. It appears in all three of my Sessions today, so people who join later can still follow.\n\nRead the chat on the right aloud. Ask the room: who has had this experience with a chatbot? Hands up.");
	box(s, MX, 1.7, 5.3, 3.9);
	badge(s, "FaStore", MX + 0.3, 2.0, 0.8, C.text2);
	T(s, "Kad Doi", MX + 1.3, 2.0, 3.7, 0.8, { fontSize: 28, bold: true, color: C.text2, valign: "middle" });
	T(s, "A fictional online shop in Chiang Mai that sells hill-grown coffee and local crafts.", MX + 0.3, 3.05, 4.7, 0.85, { fontSize: 16 });
	[["FaRobot", "Support chatbot called Nong Doi"], ["FaUsers", "Many returning customers"], ["FaClock", "Small team, nobody on the night shift"]].forEach(([ic, t], i) => {
		badge(s, ic, MX + 0.3, 4.0 + i * 0.5, 0.36, C.accent1);
		T(s, t, MX + 0.82, 4.0 + i * 0.5, 4.2, 0.36, { fontSize: 15, valign: "middle" });
	});
	bubble(s, "Hi! Same as last time, please.", 6.5, 1.8, 4.3, 0.75, "user");
	bubble(s, "Sorry, I do not know you yet. What would you like to order?", 7.6, 2.85, 5.13, 1.0, "bot");
	bubble(s, "...I have ordered from you 12 times.", 6.5, 4.15, 4.6, 0.75, "user");
	T(s, "Customer", 6.5, 5.0, 2, 0.3, { fontSize: 12, color: C.accent6 });
	T(s, "Nong Doi", 10.73, 3.92, 2, 0.3, { fontSize: 12, color: C.accent6, align: "right" });
	plain(s, "Every chat starts from zero. Customers repeat themselves, and the shop looks like it does not care.");
}
{
	const s = d.slide("An LLM has no memory of its own", 1.5, "Key idea of the whole Session. The model is a function: text in, text out. It keeps nothing between calls.\n\nWhat feels like memory in ChatGPT-style apps is the application re-sending earlier text. That re-sent text has to come from somewhere: a database.");
	box(s, MX, 2.0, 2.0, 0.95, { text: "Customer message", fontSize: 15 });
	box(s, 3.1, 2.0, 2.3, 0.95, { text: "Prompt\n(context window)", fontSize: 15 });
	box(s, 5.9, 2.0, 2.2, 0.95, { text: "LLM\n(stateless)", fill: C.text2, color: C.background1, fontSize: 15 });
	arrow(s, 2.6, 2.475, 3.1, 2.475);
	arrow(s, 5.4, 2.475, 5.9, 2.475);
	box(s, 2.3, 4.05, 5.8, 1.3, { fill: C.accent2, transparency: 55 });
	badge(s, "FaDatabase", 2.55, 4.4, 0.6, C.text2);
	T(s, "Memory layer (a database)", 3.35, 4.25, 4.6, 0.4, { fontSize: 18, bold: true, color: C.text2 });
	T(s, "profile  ·  conversation  ·  long-term memories", 3.35, 4.7, 4.6, 0.4, { fontSize: 14 });
	arrow(s, 4.25, 4.05, 4.25, 2.95, { color: C.accent3, width: 2.5 });
	T(s, "1. read", 3.3, 3.3, 0.85, 0.35, { fontSize: 15, bold: true, color: C.accent3, align: "right" });
	arrow(s, 7.0, 2.95, 7.0, 4.05, { color: C.accent5, width: 2.5 });
	T(s, "2. write", 7.15, 3.3, 1.0, 0.35, { fontSize: 15, bold: true, color: C.accent5 });
	card(s, 8.6, 1.7, 4.13, 3.9, { icon: "FaUser", tone: C.text2, title: "A brilliant new hire with no memory", titleH: 0.7, body: "Every morning they forget everything. Only the notebook on their desk helps.\n\nThe LLM is the new hire, the prompt is the desk, and the memory layer is the notebook." });
	plain(s, "The model only knows what is in the prompt. Anything it should remember must be stored, then put back in.");
}
{
	const s = d.slide("Why the business should care", 1.5, "This slide is for the business people in the room. Three reasons in plain language. No numbers here on purpose: the size of each benefit depends on the shop.\n\nPDPA is Thailand's Personal Data Protection Act. Memory is personal data, so deletion must be possible.");
	const items = [
		["FaUsers", C.accent1, "Customers feel known", "No repeating addresses, sizes or past problems. Returning customers buy again."],
		["FaCoins", C.accent5, "Lower AI bills", "Send only the memory that matters, not the whole history. Fewer tokens per answer."],
		["FaShieldAlt", C.accent3, "Control and trust", "You decide what is kept and for how long, and you can delete it on request (PDPA)."],
	];
	const w = (CW - 0.6) / 3;
	items.forEach(([ic, tone, t, b], i) => {
		const x = MX + i * (w + 0.3);
		box(s, x, 1.75, w, 3.8);
		badge(s, ic, x + 0.35, 2.1, 1.0, tone);
		T(s, t, x + 0.35, 3.35, w - 0.7, 0.45, { fontSize: 22, bold: true, color: C.text2 });
		T(s, b, x + 0.35, 3.95, w - 0.7, 1.4, { fontSize: 16 });
	});
	plain(s, "Memory decides whether the chatbot feels like a regular's favourite shop or like a call centre.");
}

d.startSection("Kinds of memory");
{
	const s = d.slide("Four kinds of memory", 1.5, "These four names come from how psychologists describe human memory, and the AI field borrowed them.\n\nGo left to right. For each: say the human version first, then the Kad Doi example. Short-term is the only one that lives for minutes; the other three are long-term.\n\nIn the HTML version participants can play a sorting game on this slide.");
	const items = [
		["FaComments", C.accent4, "Short-term", "What we are talking about right now.", "The last few messages of this chat."],
		["FaHistory", C.accent5, "Episodic", "What happened before.", "\"The grinder arrived broken in March.\""],
		["FaBook", C.accent3, "Semantic", "Facts I know about you.", "Prefers dark roast. Allergic to nuts."],
		["FaCogs", C.accent1, "Procedural", "How to do things.", "The refund steps. The shop's tone of voice."],
	];
	const w = 2.8075;
	items.forEach(([ic, tone, t, human, ex], i) => {
		const x = MX + i * (w + 0.3);
		box(s, x, 1.7, w, 3.95);
		badge(s, ic, x + 0.3, 1.95, 0.75, tone);
		T(s, t, x + 0.3, 2.9, w - 0.6, 0.45, { fontSize: 22, bold: true, color: C.text2 });
		T(s, human, x + 0.3, 3.4, w - 0.6, 0.7, { fontSize: 16 });
		T(s, "AT KAD DOI", x + 0.3, 4.2, w - 0.6, 0.28, { fontSize: 11, bold: true, color: C.accent6, charSpacing: 2 });
		T(s, ex, x + 0.3, 4.5, w - 0.6, 0.95, { fontSize: 15, italic: true });
	});
	plain(s, "People have the same four: what you are doing now, what happened, what you know, and how you do your job.");
}
{
	const s = d.slide("The memory loop runs on every message", 1.5, "Every single customer message goes through this loop. So the database is hit before the answer and after the answer.\n\nThe read is on the critical path: the customer is watching the typing dots. The write can happen after the answer is sent.");
	const xs = [0.6, 2.65, 4.7, 6.75];
	const labels = ["1\nRetrieve memory", "2\nBuild the prompt", "3\nLLM answers", "4\nWrite memory"];
	const fills = [C.accent3, C.background2, C.background2, C.accent5];
	labels.forEach((l, i) => {
		box(s, xs[i], 2.0, 1.7, 1.15, { text: l, fontSize: 15, fill: fills[i], color: i === 0 || i === 3 ? C.background1 : C.text2 });
		if (i < 3) arrow(s, xs[i] + 1.7, 2.575, xs[i + 1], 2.575);
	});
	arrow(s, 7.6, 3.15, 7.6, 3.85, { noHead: true });
	arrow(s, 7.6, 3.85, 1.45, 3.85, { noHead: true });
	arrow(s, 1.45, 3.85, 1.45, 3.15);
	T(s, "next message", 3.3, 3.92, 2.5, 0.3, { fontSize: 13, color: C.accent6, align: "center" });
	chip(s, "READ: the customer is waiting", MX, 4.65, 3.5, 0.45, C.accent3, { fontSize: 14 });
	chip(s, "WRITE: can run in the background", 4.95, 4.65, 3.5, 0.45, C.accent5, { fontSize: 14 });
	box(s, 8.9, 1.7, 3.83, 3.9);
	T(s, "2", 9.2, 1.75, 3.2, 1.5, { fontSize: 88, bold: true, color: C.accent1 });
	T(s, "database trips per message", 9.2, 3.3, 3.2, 0.75, { fontSize: 20, bold: true, color: C.text2 });
	T(s, "One read before the answer, one write after it.", 9.2, 4.15, 3.2, 0.9, { fontSize: 16 });
	plain(s, "Design for the read. It happens on every message, while the customer waits.");
}

d.startSection("Design patterns");
{
	const s = d.slide("One rule: store together what you read together", 1.5, "This is the core MongoDB modelling rule, and it is the reason a document database suits memory.\n\nLeft: the habit many of us learned first. Five tables, joined on every message. Right: one document, one read. Neither is wrong in general; for the read path of a chatbot the right side is faster and simpler.");
	box(s, MX, 1.65, 5.8, 3.95);
	T(s, "Relational habit", MX + 0.3, 1.8, 4, 0.4, { fontSize: 18, bold: true, color: C.text2 });
	const tb = [["customers", 2.6, 3.2], ["addresses", 0.9, 2.4], ["preferences", 4.3, 2.4], ["orders", 0.9, 4.1], ["order_items", 4.3, 4.1]];
	tb.slice(1).forEach(([, x, y]) => arrow(s, 3.5, 3.5, x + 0.9, y + 0.3, { noHead: true, width: 1.5 }));
	tb.forEach(([n, x, y], i) => box(s, x, y, 1.8, 0.6, { text: n, fontSize: 14, fill: i === 0 ? C.text2 : C.background1, color: i === 0 ? C.background1 : C.text2, line: i === 0 ? null : "CDBFC8" }));
	T(s, "5 lookups and joins per message", MX + 0.3, 5.05, 5.2, 0.35, { fontSize: 15, bold: true, color: C.accent1, align: "center" });
	box(s, 6.93, 1.65, 5.8, 3.95);
	T(s, "Document model", 7.23, 1.8, 4, 0.4, { fontSize: 18, bold: true, color: C.text2 });
	box(s, 7.9, 2.35, 3.86, 2.55, { fill: C.background1, line: C.accent3, lineWidth: 2 });
	T(s, "customer", 8.1, 2.42, 3, 0.32, { fontSize: 14, bold: true, color: C.accent3 });
	["name", "preferences { }", "addresses [ ]", "recent_orders [ ]"].forEach((f, i) => box(s, 8.1, 2.8 + i * 0.5, 3.46, 0.4, { text: f, fontSize: 13, bold: false, fill: C.accent3, transparency: 82, color: C.text1, align: "left", radius: 0.05 }));
	T(s, "1 read", 7.23, 5.05, 5.2, 0.35, { fontSize: 15, bold: true, color: C.accent3, align: "center" });
	plain(s, "Like one customer folder on your desk, instead of forms scattered across five filing cabinets.");
}
{
	const s = d.slide("Each kind of memory has a matching pattern", 1.5, "This table is the map for the next eight slides. Do not read every row. Point out that the left column is in business language and the right column is the pattern name developers can search for.\n\nAll pattern names except the first are from MongoDB's 'Building with Patterns' series.");
	table(
		s,
		["What the bot must remember", "Kind of memory", "Pattern"],
		[
			["This conversation", "Short-term", "Bucket + TTL"],
			["Who the customer is", "Semantic", "Embedded Document + Subset"],
			["Summaries and counters", "Semantic", "Computed"],
			["Facts learned over time", "Semantic, episodic", "Vector Embedding + Vector Search"],
			["Past orders", "Episodic", "Extended Reference"],
			["Rules, and a shape that keeps changing", "Procedural, all", "Schema Versioning + Archive"],
		],
		MX,
		1.65,
		[4.6, 2.93, 4.6],
		{ rowH: 0.56, fontSize: 16 },
	);
	plain(s, "You do not need all seven on day one. Start with the profile and the conversation; add the rest when it hurts.");
}
{
	const s = d.slide("Pattern 1: Embedded Document", 1.5, "First pattern, and the simplest. Preferences and addresses live inside the customer document.\n\nFor students: in SQL this would be three tables. Here it is one document, read in one go.\n\nThe warning matters: embedding works for small, bounded lists. A list that grows forever (all orders, all messages) must not be embedded. That leads to the next pattern.");
	code(s, MX, 1.65, 6.1, 3.95, [{ t: "// customers", dim: true }, "{", '  _id: "cust_1042",', '  name: "Mali",', { t: "  preferences: {", hl: true }, { t: '    roast: "dark",', hl: true }, { t: '    grind: "whole bean",', hl: true }, { t: '    allergies: ["nuts"]', hl: true }, { t: "  },", hl: true }, "  addresses: [", '    { label: "home", district: "Nimman" }', "  ]", "}"]);
	[
		["FaLayerGroup", C.accent1, "What it is", "Details are kept inside the customer document, not in separate tables."],
		["FaCheck", C.accent3, "Use it when", "The details are few, belong to one customer, and are read together."],
		["FaExclamationTriangle", C.accent5, "Watch out", "Lists that grow forever. One document has a 16 MB limit."],
	].forEach(([ic, tone, t, b], i) => card(s, 7.0, 1.65 + i * 1.35, 5.73, 1.2, { icon: ic, side: true, tone, title: t, body: b, titleSize: 17, titleH: 0.32, bodySize: 15 }));
	plain(s, "One read gives the bot the whole customer. No joins while the customer waits.");
}
{
	const s = d.slide("Pattern 2: Subset", 1.5, "The Subset pattern splits a document into the small part you need all the time and the large part you rarely need.\n\nThe bot almost always needs only the latest orders. So the customer document carries the last five, and the complete history lives in its own collection.\n\nTrade-off to mention for mid-level developers: the last five are duplicated, so the write must update both places.");
	box(s, MX, 1.65, 3.5, 3.95);
	chip(s, "Before", MX + 0.25, 1.85, 1.1, 0.36, C.accent6);
	T(s, "customers", MX + 0.25, 2.35, 3, 0.35, { fontSize: 15, bold: true, color: C.text2, fontFace: MONO });
	box(s, MX + 0.25, 2.75, 3.0, 0.4, { text: "name, preferences", fontSize: 13, bold: false, fill: C.background1, color: C.text1, line: "CDBFC8", radius: 0.05 });
	box(s, MX + 0.25, 3.25, 3.0, 1.55, { text: "orders: [\n2,000 orders\n]", fontSize: 15, fill: C.accent1, color: C.background1, radius: 0.05 });
	T(s, "Every read drags 2,000 orders along", MX + 0.25, 4.92, 3.0, 0.55, { fontSize: 13, color: C.accent1, bold: true });
	arrow(s, 4.25, 3.6, 4.95, 3.6, { width: 3, color: C.text2 });
	box(s, 5.1, 1.65, 7.63, 2.35);
	chip(s, "After: hot and small", 5.35, 1.82, 2.3, 0.36, C.accent3);
	T(s, "customers", 7.85, 1.82, 3, 0.36, { fontSize: 15, bold: true, color: C.text2, fontFace: MONO, valign: "middle" });
	code(s, 5.35, 2.3, 7.13, 1.55, [{ t: "recent_orders: [", hl: true }, '  { id: "o_9917", date: "2026-11-02",', '    item: "Doi Chang dark 500 g" },', { t: "  // ...only the last 5", dim: true }, "]"], { fontSize: 13 });
	box(s, 5.1, 4.2, 7.63, 1.4);
	chip(s, "After: complete and cold", 5.35, 4.37, 2.6, 0.36, C.accent4);
	T(s, "orders", 8.15, 4.37, 3, 0.36, { fontSize: 15, bold: true, color: C.text2, fontFace: MONO, valign: "middle" });
	T(s, "All 2,000 orders. Read only when the customer asks about an old one.", 5.35, 4.88, 7.1, 0.55, { fontSize: 15 });
	plain(s, "Like a wallet and a filing cabinet: carry the few cards you use daily, keep the rest in the cabinet.");
}
{
	const s = d.slide("Pattern 3: Bucket, plus TTL to forget", 1.5, "Bucket groups many small items into one document. Here: one document per conversation instead of one per message.\n\nThe second snippet is a TTL index: MongoDB deletes the document automatically 86,400 seconds (24 hours) after last_active_at. That is how short-term memory forgets.\n\nFor mid-level developers: cap the bucket, for example 50 messages per document, so a very long chat cannot grow without limit.");
	box(s, MX, 1.65, 5.3, 1.85);
	badge(s, "FaTimes", MX + 0.25, 1.85, 0.45, C.accent1);
	T(s, "One document per message", MX + 0.85, 1.85, 4.2, 0.45, { fontSize: 17, bold: true, color: C.text2, valign: "middle" });
	for (let i = 0; i < 14; i++) box(s, MX + 0.25 + i * 0.34, 2.5, 0.26, 0.26, { fill: C.accent6, transparency: 40, radius: 0.03 });
	T(s, "Millions of tiny documents", MX + 0.25, 2.95, 4.8, 0.35, { fontSize: 14, color: C.accent6 });
	box(s, MX, 3.75, 5.3, 1.85);
	badge(s, "FaCheck", MX + 0.25, 3.95, 0.45, C.accent3);
	T(s, "One document per conversation", MX + 0.85, 3.95, 4.2, 0.45, { fontSize: 17, bold: true, color: C.text2, valign: "middle" });
	for (let i = 0; i < 3; i++) box(s, MX + 0.25 + i * 1.6, 4.6, 1.45, 0.26, { fill: C.accent3, radius: 0.03 });
	T(s, "Few documents, each read in one go", MX + 0.25, 5.05, 4.8, 0.35, { fontSize: 14, color: C.accent6 });
	code(s, 6.2, 1.65, 6.53, 3.95, [{ t: "// conversations", dim: true }, "{", '  session_id: "s_77f2",', '  customer_id: "cust_1042",', '  last_active_at: ISODate("2026-12-12"),', { t: "  messages: [", hl: true }, { t: '    { role: "user", text: "Same as last time" },', hl: true }, { t: '    { role: "bot",  text: "Dark roast 500 g?" }', hl: true }, { t: "  ]", hl: true }, "}", " ", { t: "// forget after 24 hours", dim: true }, "db.conversations.createIndex(", "  { last_active_at: 1 },", { t: "  { expireAfterSeconds: 86400 })", hl: true }], { fontSize: 13 });
	plain(s, "One notebook page per conversation, not one sticky note per sentence. The page is thrown away after 24 hours.");
}
{
	const s = d.slide("Pattern 4: Computed (pre-compute)", 1.5, "Computed means: do the calculation when data changes, store the result, and read the stored result.\n\nFor AI memory there are two kinds of computed value. Numbers, such as order count. And text, such as a rolling summary of old conversations written by the LLM itself. The summary keeps the prompt small.\n\nTrade-off: the value can be slightly out of date between updates. For a summary that is fine.");
	card(s, MX, 1.65, 5.5, 1.85, { icon: "FaTimes", side: true, tone: C.accent1, title: "Compute when reading", titleH: 0.6, body: "Scan 12 orders and 40 chats on every message. Slow, and it costs tokens." });
	card(s, MX, 3.75, 5.5, 1.85, { icon: "FaCheck", side: true, tone: C.accent3, title: "Compute when writing", titleH: 0.6, body: "Update the numbers and the summary once, after an order or a chat. Reads stay tiny." });
	code(s, 6.4, 1.65, 6.33, 3.95, [{ t: "// inside the customer document", dim: true }, { t: "stats: {", hl: true }, "  order_count: 12,", "  lifetime_spend_thb: 8640,", '  favourite: "Doi Chang dark 500 g"', "},", { t: "summary:", hl: true }, '  "Regular. Buys dark roast monthly.', '   One broken grinder in March."']);
	plain(s, "Like the running total on a receipt: add it up once when something changes, not every time someone asks.");
}
{
	const s = d.slide("Vector Embedding is not Embedded Document", 2, "Two terms that sound alike and mean different things. Say this clearly because one Challenge Question depends on it.\n\nEmbedded Document is about where data is stored. Vector Embedding is about meaning: an embedding model turns text into a long list of numbers, usually hundreds or thousands of them.\n\nThe map on the right is a simplification to two dimensions. Phrases with similar meaning land close together.\n\nNews for 2026: Automated Embedding became generally available on MongoDB Atlas in August 2026, using the Voyage 4 models. Atlas creates and updates the embeddings for you, so the application no longer calls an embedding model itself. It is in public preview for self-managed Community Edition. Checked on 1 December 2026.");
	card(s, MX, 1.65, 5.9, 1.2, { icon: "FaLayerGroup", side: true, tone: C.accent1, title: "Embedded Document", titleH: 0.32, body: "Where data lives: inside another document." });
	card(s, 6.83, 1.65, 5.9, 1.2, { icon: "FaVectorSquare", side: true, tone: C.accent3, title: "Vector Embedding", titleH: 0.32, body: "What text means: a list of numbers." });
	box(s, MX, 3.3, 1.9, 0.75, { text: '"dark roast"', fontSize: 15, bold: false, fill: C.background1, line: "CDBFC8", color: C.text1 });
	arrow(s, 2.5, 3.675, 2.95, 3.675);
	box(s, 2.95, 3.3, 2.1, 0.75, { text: "embedding model", fontSize: 15, fill: C.text2, color: C.background1 });
	arrow(s, 5.05, 3.675, 5.5, 3.675);
	T(s, "[0.12, -0.48,\n 0.91, ...]", 5.6, 3.3, 1.5, 0.75, { fontSize: 13, fontFace: MONO, color: C.accent3, bold: true, valign: "middle" });
	T(s, [{ text: "The same model turns every memory, and every new question, into numbers.", options: { breakLine: true } }, { text: "New in 2026: Atlas can do this step for you (Automated Embedding).", options: { bold: true, color: C.accent3 } }], MX, 4.3, 6.3, 1.3, { fontSize: 16, paraSpaceAfter: 6 });
	box(s, 7.3, 3.1, 5.43, 2.5);
	T(s, "MEANING MAP", 7.5, 3.2, 3, 0.28, { fontSize: 11, bold: true, color: C.accent6, charSpacing: 2 });
	[[8.0, 3.85, "dark roast", C.accent3], [8.45, 4.3, "strong coffee", C.accent3], [7.75, 4.75, "espresso beans", C.accent3], [10.9, 3.6, "gift basket", C.accent5], [11.2, 4.1, "bamboo cup", C.accent5], [10.5, 4.85, "refund", C.accent1], [10.85, 5.2, "broken grinder", C.accent1]].forEach(([x, y, l, c]) => {
		circle(s, x, y, 0.18, c);
		T(s, l, x + 0.26, y - 0.06, 1.7, 0.3, { fontSize: 13 });
	});
	plain(s, "Similar meaning gives nearby numbers, so the bot finds \"dark roast\" when the customer asks for strong coffee.");
}
{
	const s = d.slide("Pattern 5: Vector Search for long-term memory", 2, "Each long-term memory is its own small document with the text and its embedding. $vectorSearch is the aggregation stage that finds the closest memories by meaning.\n\nPoint at the highlighted line. The filter restricts the search to this customer. Without it, the nearest memory could belong to somebody else: a privacy incident. The filter field must be declared in the vector index.\n\nnumCandidates is how many neighbours are considered; limit is how many come back. Three to five memories is usually enough for a prompt.\n\nMongoDB Vector Search is no longer Atlas-only: it is also offered for self-managed Community and Enterprise Edition. Check the status for your version before you promise it.\n\nOptional: combine with keyword search (hybrid search) when exact words such as product codes matter.");
	code(s, MX, 1.65, 6.6, 3.95, ["db.memories.aggregate([", "  { $vectorSearch: {", '      index: "memory_index",', '      path: "embedding",', '      queryVector: embed("same as last time"),', { t: '      filter: { customer_id: "cust_1042" },', hl: true }, "      numCandidates: 100,", "      limit: 3", "  } }", "])"]);
	T(s, "Top 3 memories returned", 7.5, 1.65, 5.2, 0.4, { fontSize: 18, bold: true, color: C.text2 });
	["Prefers Doi Chang dark roast, 500 g", "Ships to the home address in Nimman", "Grinder arrived broken in March"].forEach((m, i) => {
		box(s, 7.5, 2.15 + i * 0.68, 5.23, 0.56, { fill: C.background2 });
		circle(s, 7.62, 2.23 + i * 0.68, 0.4, C.accent3, { text: String(i + 1), fontSize: 14 });
		T(s, m, 8.2, 2.15 + i * 0.68, 4.4, 0.56, { fontSize: 15, valign: "middle" });
	});
	card(s, 7.5, 4.3, 5.23, 1.3, { icon: "FaExclamationTriangle", side: true, tone: C.accent5, fill: C.accent2, transparency: 62, title: "Always filter by customer", titleH: 0.32, body: "Without it, the bot can answer with someone else's memory." });
	plain(s, "Search by meaning, but only inside this customer's own memories.");
}
{
	const s = d.slide("Pattern 6: Extended Reference", 1.5, "An episodic memory often refers to an order. Instead of joining to the orders collection on every read, copy the two or three fields the bot needs into the memory itself.\n\nRule of thumb for mid-level developers: copy fields that rarely change, such as the date and the item name. Do not copy fields that change often, such as delivery status; read those from the order when needed.");
	box(s, MX, 1.65, 4.3, 3.95);
	T(s, "orders", MX + 0.25, 1.8, 2, 0.35, { fontSize: 15, bold: true, color: C.text2, fontFace: MONO });
	T(s, "the full record", MX + 1.4, 1.8, 2.6, 0.35, { fontSize: 14, color: C.accent6 });
	["id", "date", "item"].forEach((f, i) => box(s, MX + 0.25, 2.3 + i * 0.5, 3.8, 0.4, { text: f, fontSize: 14, fill: C.accent3, color: C.background1, align: "left", radius: 0.05 }));
	["status", "payment", "courier"].forEach((f, i) => box(s, MX + 0.25, 3.8 + i * 0.5, 3.8, 0.4, { text: f, fontSize: 14, bold: false, fill: C.background1, color: C.accent6, line: "CDBFC8", align: "left", radius: 0.05 }));
	T(s, "...and 30 more fields", MX + 0.25, 5.27, 3.8, 0.3, { fontSize: 12, color: C.accent6 });
	arrow(s, 5.0, 3.1, 5.9, 3.1, { width: 3, color: C.accent3 });
	T(s, "copy 3\nfields", 4.95, 3.25, 1.0, 0.6, { fontSize: 13, bold: true, color: C.accent3, align: "center" });
	code(s, 6.0, 1.65, 6.73, 3.95, [{ t: "// memories", dim: true }, "{", '  customer_id: "cust_1042",', '  kind: "episodic",', '  text: "Grinder arrived broken",', { t: "  order: {", hl: true }, { t: '    id: "o_8831",', hl: true }, { t: '    date: "2026-03-14",', hl: true }, { t: '    item: "Hand grinder"', hl: true }, { t: "  }", hl: true }, "}"]);
	plain(s, "Write the order number and date on the sticky note itself, so nobody has to open the order file to understand it.");
}
{
	const s = d.slide("Pattern 7: Schema Versioning, and forgetting", 1.5, "Two ideas for living with memory over years.\n\nLeft: your memory document will change shape as you learn what works. A schema_version field lets old and new documents live side by side, and the application handles both. No big-bang migration, no downtime.\n\nRight: forgetting is a feature. Three levels: expire automatically, archive to cheaper storage, and delete on request. The last one is a legal requirement under PDPA.");
	code(s, MX, 1.65, 5.9, 3.95, [{ t: "// written last year", dim: true }, { t: "{ schema_version: 1,", hl: true }, '  text: "Likes dark roast" }', " ", { t: "// written today", dim: true }, { t: "{ schema_version: 2,", hl: true }, '  text: "Likes dark roast",', '  kind: "semantic",', "  importance: 0.8 }"]);
	T(s, "Forgetting on purpose", 6.8, 1.65, 5.9, 0.4, { fontSize: 18, bold: true, color: C.text2 });
	[
		["FaClock", C.accent4, "Expire", "A TTL index removes short-term memory by itself."],
		["FaArchive", C.accent5, "Archive", "Move old memories to cheaper storage."],
		["FaTrashAlt", C.accent1, "Delete", "Remove a customer's memories on request (PDPA)."],
	].forEach(([ic, tone, t, b], i) => card(s, 6.8, 2.15 + i * 1.18, 5.93, 1.05, { icon: ic, side: true, tone, title: t, titleSize: 17, titleH: 0.3, body: b, bodySize: 15 }));
	plain(s, "Your memory design will change. Label every document with its version so old and new can live side by side.");
}

d.startSection("Putting it together");
{
	const s = d.slide("Kad Doi's memory layer: three collections", 1.5, "Everything from the last eight slides, on one page. Three collections, and each pattern has a home.\n\nPer message the bot does three small reads. All the heavier work (summaries, embeddings, new memories) happens after the answer has been sent.");
	box(s, 5.17, 1.6, 3.0, 0.7, { text: "Nong Doi (chatbot)", fill: C.text2, color: C.background1, fontSize: 16 });
	const w = (CW - 0.6) / 3;
	[
		["customers", "Who the customer is", "1 read", ["Embedded Document", "Subset", "Computed"], C.accent1],
		["conversations", "What we are saying now", "1 read", ["Bucket", "TTL"], C.accent4],
		["memories", "What we learned over time", "1 vector search", ["Vector Search", "Extended Reference", "Schema Versioning"], C.accent3],
	].forEach(([name, what, cost, pats, tone], i) => {
		const x = MX + i * (w + 0.3);
		arrow(s, 6.67, 2.3, x + w / 2, 2.95, { width: 2 });
		box(s, x, 2.95, w, 2.65);
		T(s, name, x + 0.25, 3.1, 1.9, 0.4, { fontSize: 16, valign: "middle", bold: true, color: C.text2, fontFace: MONO });
		chip(s, cost, x + w - 1.65, 3.12, 1.4, 0.36, C.text2, { fontSize: 11 });
		T(s, what, x + 0.25, 3.55, w - 0.5, 0.35, { fontSize: 15 });
		pats.forEach((p, j) => chip(s, p, x + 0.25, 4.05 + j * 0.47, 2.3, 0.37, tone, { fontSize: 13 }));
	});
	plain(s, "Three small, fast lookups per message. Everything else is done after the answer is sent.");
}
{
	const s = d.slide("2026: build your memory, or rent it", 1.5, "News from 2025 and 2026: all three big clouds now sell managed memory for AI agents. AWS has Amazon Bedrock AgentCore Memory, including episodic memory. Microsoft Foundry Agent Service has built-in memory. Google renamed Vertex AI Memory Bank to Agent Platform Memory Bank in April 2026. Names checked on 1 December 2026.\n\nStay neutral. Managed memory is a quick way to start a prototype. Your own database wins when memory must sit next to business data such as orders, when you need full control of what is kept and deleted, or when you run on more than one cloud. Today's patterns apply either way, because someone still decides what is worth remembering.");
	T(s, "RENT: MANAGED AGENT MEMORY", MX, 1.6, 6.6, 0.3, { fontSize: 12, bold: true, color: C.accent6, charSpacing: 2 });
	[
		["AWS", C.accent5, "Amazon Bedrock AgentCore Memory", "Short-term and long-term memory for agents, including episodic memory."],
		["Microsoft", C.accent4, "Microsoft Foundry Agent Service", "Memory built into Foundry agents."],
		["Google", C.accent3, "Agent Platform Memory Bank", "Formerly Vertex AI Memory Bank. Learns facts and preferences per user."],
	].forEach(([p, tone, name, b], i) => {
		const y = 2.0 + i * 1.22;
		box(s, MX, y, 6.6, 1.12);
		chip(s, p, MX + 0.25, y + 0.2, 1.3, 0.36, tone, { fontSize: 12 });
		T(s, name, MX + 1.75, y + 0.18, 4.65, 0.4, { fontSize: 17, bold: true, color: C.text2, valign: "middle" });
		T(s, b, MX + 1.75, y + 0.56, 4.65, 0.5, { fontSize: 14 });
	});
	box(s, 7.5, 1.6, 5.23, 4.0, { fill: C.text2 });
	T(s, "BUILD: YOUR OWN DATABASE", 7.8, 1.85, 4.6, 0.3, { fontSize: 12, bold: true, color: C.accent2, charSpacing: 2 });
	T(
		s,
		[
			{ text: "Memory sits next to orders and customers, so one query sees both", options: { bullet: true, breakLine: true } },
			{ text: "Today's seven patterns, under your control", options: { bullet: true, breakLine: true } },
			{ text: "You decide what is kept and deleted (PDPA)", options: { bullet: true, breakLine: true } },
			{ text: "Runs on any cloud, or on your own servers", options: { bullet: true } },
		],
		7.8,
		2.3,
		4.65,
		3.1,
		{ fontSize: 16, color: C.background1, paraSpaceAfter: 10 },
	);
	plain(s, "Renting is quicker to start. Building gives you control. Many teams use both.");
}
{
	const s = d.slide("One message, end to end", 1.5, "Close the loop with the opening example. Same customer message as slide 3, but now with a memory layer.\n\nWalk the five steps, then read the answer aloud. Point out where each phrase came from: the usual order from recent orders, the address from the profile, the grinder from an episodic memory.");
	bubble(s, "Same as last time, please.", MX, 1.6, 4.2, 0.65, "user");
	const steps = [["Read profile", "customers", C.accent1], ["Read this chat", "conversations", C.accent4], ["Search memories", "memories", C.accent3], ["LLM answers", "prompt + memory", C.text2], ["Write back", "in the background", C.accent5]];
	const w = 2.15;
	steps.forEach(([t, sub, tone], i) => {
		const x = MX + i * (w + 0.345);
		box(s, x, 2.6, w, 1.2, { fill: tone });
		T(s, `${i + 1}. ${t}`, x + 0.1, 2.72, w - 0.2, 0.5, { fontSize: 16, bold: true, color: C.background1, align: "center", valign: "middle" });
		T(s, sub, x + 0.1, 3.2, w - 0.2, 0.4, { fontSize: 13, color: C.background1, align: "center", valign: "middle", fontFace: i < 3 ? MONO : undefined });
		if (i < 4) arrow(s, x + w, 3.2, x + w + 0.345, 3.2, { width: 2 });
	});
	bubble(s, "Your usual Doi Chang dark roast, 500 g, to your home in Nimman? And is the replacement grinder working well?", 5.4, 4.2, 7.33, 1.25, "bot");
	T(s, "Each part of the answer comes from a different memory:", MX, 4.2, 4.5, 0.6, { fontSize: 14, color: C.accent6 });
	chip(s, "recent orders", MX, 4.9, 1.45, 0.36, C.accent1, { fontSize: 12 });
	chip(s, "profile", MX + 1.55, 4.9, 1.0, 0.36, C.accent1, { fontSize: 12 });
	chip(s, "episodic memory", MX + 2.65, 4.9, 1.7, 0.36, C.accent3, { fontSize: 12 });
	plain(s, "The customer never sees the memory layer. They just feel remembered.");
}
{
	const s = d.slide("Take this home", 0.5, "Three sentences to remember, and three mistakes I see most often. Then straight into the Challenge.");
	[["The model forgets", "Memory is your database design, not a feature of the LLM."], ["Store together what you read together", "Design for the read that happens on every message."], ["Match the pattern to the memory", "And plan how to forget, from the first day."]].forEach(([t, b], i) => {
		const y = 1.7 + i * 1.32;
		circle(s, MX, y, 0.8, C.text2, { text: String(i + 1), fontSize: 26 });
		T(s, t, MX + 1.05, y - 0.02, 6.3, 0.42, { fontSize: 21, bold: true, color: C.text2 });
		T(s, b, MX + 1.05, y + 0.42, 6.3, 0.6, { fontSize: 16 });
	});
	box(s, 8.3, 1.65, 4.43, 3.95, { fill: C.accent2, transparency: 62 });
	badge(s, "FaExclamationTriangle", 8.55, 1.9, 0.6, C.accent5);
	T(s, "Three mistakes to avoid", 9.3, 1.9, 3.3, 0.6, { fontSize: 18, bold: true, color: C.text2, valign: "middle" });
	T(s, [{ text: "Lists that grow without limit inside one document", options: { bullet: true, breakLine: true } }, { text: "Vector search with no customer filter", options: { bullet: true, breakLine: true } }, { text: "Keeping every memory forever", options: { bullet: true } }], 8.55, 2.75, 3.95, 2.6, { fontSize: 16, paraSpaceAfter: 10 });
	plain(s, "Start small: one profile document and one conversation document already make a chatbot feel different.");
}

d.startSection("Challenge");
d.divider("Challenge time", "10 questions  ·  about 10 minutes  ·  every answer was on a slide", "Explain the rules in 20 seconds: one question per slide, four choices, the answer follows immediately. Four easy, four medium, two scenarios. Participants with the HTML version can tap their answers and see their own score.\n\nIf the Session is running late, skip questions 5 to 8 and keep the two scenarios.");
d.quizzes(QUIZ);

d.startSection("Closing");
d.closing("Thank you", "Questions are welcome now, or find me at the break.\nlinkedin.com/in/pitichampeethong", "Open Q&A, about 10 minutes. Likely questions: Which embedding model? How much does vector search cost? Should I use my cloud's managed agent memory instead? Can I do this with a relational database? How do I stop the bot remembering something sensitive?\n\nNext Session: vLLM at 11:30.");

d.save();
