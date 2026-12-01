const { createDeck } = require("./lib");
const QUIZ = require("./quizzes").cloud;

const d = createDeck({ title: "Cloud Solution 101", footer: "Cloud Solution 101", file: "cloud-solution-101.pptx", time: "14:15 to 15:05" });
const { C, HEX, MX, CW, T, box, circle, icon, badge, arrow, card, chip, plain, table, lineChart } = d;

const AWS = C.accent5;
const AZ = C.accent4;
const GCP = C.accent3;
const PROV = [["AWS", AWS], ["Azure", AZ], ["Google Cloud", GCP]];
const provHead = [C.text2, AWS, AZ, GCP];
const bullets = (lines) => lines.map((l, j) => ({ text: l, options: { bullet: true, breakLine: j < lines.length - 1 } }));

d.startSection("Opening");
d.titleSlide("What the cloud is, what it changes, and how AWS, Azure and Google Cloud compare", "Welcome back after lunch. One sentence about yourself. Promise: no prior cloud knowledge needed, and by the end everyone can read a cloud architecture diagram and translate service names between the three big providers.\n\nRemind the room about the ten Challenge Questions at the end. Participants can follow along on their phones with the interactive HTML version.");
{
	const s = d.slide("What we cover in 30 minutes", 1, "Four steps. Steps 1 and 4 matter most to business attendees; steps 2 and 3 are where students and developers get the service names.");
	const steps = [["What cloud is", "Renting computers instead of buying them."], ["The building blocks", "Six blocks, what each provider calls them, and 2026 news."], ["Three business cases", "A flash sale, the office server and an AI chatbot."], ["How to choose", "Picking a provider, and when cloud is the wrong answer."]];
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

d.startSection("What cloud is");
{
	const s = d.slide("Kad Doi has a server in the back room", 1, "Kad Doi is the fictional Chiang Mai shop from this morning's Session: hill-grown coffee and local crafts, sold online. If you were not here this morning, that is all you need to know.\n\nToday its whole business runs on one machine. Ask the room: whose company has a server like this? Hands up.");
	box(s, MX, 1.7, 5.3, 3.9);
	badge(s, "FaStore", MX + 0.3, 2.0, 0.8, C.text2);
	T(s, "Kad Doi", MX + 1.3, 2.0, 3.7, 0.8, { fontSize: 28, bold: true, color: C.text2, valign: "middle" });
	T(s, "A fictional online shop in Chiang Mai that sells hill-grown coffee and local crafts.", MX + 0.3, 3.05, 4.7, 0.85, { fontSize: 16 });
	[["FaServer", "One server, bought in 2021"], ["FaChartLine", "11.11 brings 20 times the normal visitors"], ["FaClock", "Last year the site was down for 2 hours"]].forEach(([ic, t], i) => {
		badge(s, ic, MX + 0.3, 4.0 + i * 0.5, 0.36, C.accent1);
		T(s, t, MX + 0.82, 4.0 + i * 0.5, 4.2, 0.36, { fontSize: 15, valign: "middle" });
	});
	box(s, 8.35, 2.75, 2.3, 1.8, { fill: C.text2 });
	icon(s, "FaServer", 9.1, 3.0, 0.8);
	T(s, "the back room", 8.35, 3.95, 2.3, 0.4, { fontSize: 15, bold: true, color: C.background1, align: "center" });
	[["Power cut", 6.4, 1.8], ["Disk failure", 10.13, 1.8], ["Too small on 11.11", 6.4, 4.95], ["Nobody on call at night", 10.13, 4.95]].forEach(([t, x, y]) => chip(s, t, x, y, 2.6, 0.5, C.accent1, { fontSize: 14 }));
	arrow(s, 7.7, 2.3, 8.5, 2.75, { color: C.accent1 });
	arrow(s, 11.3, 2.3, 10.5, 2.75, { color: C.accent1 });
	arrow(s, 7.7, 4.95, 8.5, 4.55, { color: C.accent1 });
	arrow(s, 11.3, 4.95, 10.5, 4.55, { color: C.accent1 });
	plain(s, "The shop is growing faster than the box in the back room.");
}
{
	const s = d.slide("Cloud is computing as a utility", 1.5, "The electricity comparison works for every audience. A hundred years ago factories ran their own generators. Today nobody does.\n\nDefinition to say aloud: cloud computing is computers, storage and software rented over the internet and paid for by use.");
	[["FaCogs", C.accent6, "Your own generator", ["Buy it before you need it", "Fuel it and repair it yourself", "Sized for the worst day of the year"]], ["FaPlug", C.accent3, "The power grid", ["Plug in when you need it", "Someone else runs the plant", "Pay for what you used this month"]]].forEach(([ic, tone, t, lines], i) => {
		const x = MX + i * (5.915 + 0.3);
		box(s, x, 1.7, 5.915, 2.75);
		badge(s, ic, x + 0.35, 2.0, 0.9, tone);
		T(s, t, x + 1.5, 2.0, 4.1, 0.9, { fontSize: 24, bold: true, color: C.text2, valign: "middle" });
		T(s, bullets(lines), x + 0.35, 3.1, 5.2, 1.25, { fontSize: 16, paraSpaceAfter: 5 });
	});
	box(s, MX, 4.7, CW, 0.9, { fill: C.text2 });
	T(s, [{ text: "Cloud computing  ", options: { bold: true, color: C.accent2 } }, { text: "=  computers, storage and software rented over the internet, paid for by use.", options: { color: C.background1 } }], MX + 0.35, 4.7, CW - 0.7, 0.9, { fontSize: 18, valign: "middle" });
	plain(s, "You do not own a power plant to switch on a light. Cloud does the same for computers.");
}
{
	const s = d.slide("Buy or rent: what changes for the business", 1.5, "This is the slide for business owners and finance people. Five rows, left versus right.\n\nCapEx is capital expense: a big purchase you own. OpEx is operating expense: a bill you pay as you go. One of the Challenge Questions asks about these two words.");
	table(s, ["", "Buy your own (on-premises)", "Rent from the cloud"], [["Money", "One large payment up front (CapEx)", "A monthly bill that follows use (OpEx)"], ["Time to start", "Weeks: order, deliver, install", "Minutes"], ["Capacity", "Sized for the busiest day, idle the rest", "Grows and shrinks with demand"], ["Hardware care", "Your own team", "The provider"], ["If you guess wrong", "You are stuck with the purchase", "You stop paying when you stop using"]], MX, 1.65, [2.53, 4.8, 4.8], { rowH: 0.64, fontSize: 16, headFills: [C.text2, C.accent6, C.accent3] });
	plain(s, "Cloud turns a big purchase into a monthly bill that follows how much you use.");
}
{
	const s = d.slide("Who manages what: IaaS, PaaS, SaaS", 2, "The classic diagram. Read it column by column, left to right: each step to the right hands more layers to the provider.\n\nIaaS, Infrastructure as a Service: you rent the machine and manage everything on it. PaaS, Platform as a Service: you bring only your application and data. SaaS, Software as a Service: you just use the finished product.\n\nServerless, which you will hear about, sits with PaaS: you bring code, the provider runs it.");
	const cols = ["On-premises", "IaaS", "PaaS", "SaaS"];
	const rows = ["Application", "Data", "Runtime", "Operating system", "Servers and storage", "Network"];
	const mine = [6, 4, 2, 0];
	const ex = ["Your own server room", "A virtual machine", "A managed app platform", "Gmail, Microsoft 365"];
	const x0 = 2.95;
	const cw = 2.35;
	const gap = 0.13;
	cols.forEach((c, j) => {
		const x = x0 + j * (cw + gap);
		box(s, x, 1.6, cw, 0.5, { text: c, fill: C.text2, color: C.background1, fontSize: 16, radius: 0.05 });
		rows.forEach((r, i) => {
			const you = i < mine[j];
			box(s, x, 2.2 + i * 0.49, cw, 0.42, { text: you ? "You" : "Provider", fontSize: 13, fill: you ? C.accent1 : C.accent3, transparency: you ? 0 : 78, color: you ? C.background1 : C.text1, bold: you, radius: 0.04 });
		});
		T(s, ex[j], x, 5.17, cw, 0.4, { fontSize: 13, italic: true, color: C.accent6, align: "center", valign: "middle" });
	});
	rows.forEach((r, i) => T(s, r, MX, 2.2 + i * 0.49, 2.2, 0.42, { fontSize: 15, bold: true, color: C.text2, valign: "middle" }));
	T(s, "Example", MX, 5.17, 2.2, 0.4, { fontSize: 13, italic: true, color: C.accent6, valign: "middle" });
	plain(s, "Like pizza: make it at home, buy it frozen, order delivery, or eat at the restaurant. Further right, less cooking.");
}

d.startSection("Building blocks");
{
	const s = d.slide("The three big providers", 1.5, "The three largest public cloud providers. Stay neutral: each of them can run almost any workload.\n\nThailand facts, checked on 1 December 2026: AWS opened its Asia Pacific (Thailand) region in January 2025. Google Cloud opened its Bangkok region in January 2026. Microsoft announced a Thailand South region, and in March 2026 committed more than US$1 billion for cloud and AI in Thailand for 2026 to 2028, but the region has not opened yet, so Azure customers here mostly use Singapore. Re-check before the event.\n\nA region is a group of data centres in one area. Closer usually means faster for your customers.");
	const items = [
		["AWS", "Amazon Web Services", AWS, ["The first big public cloud, since 2006", "The widest catalogue of services", "Thailand region open since January 2025"]],
		["Azure", "Microsoft", AZ, ["Fits companies that run on Microsoft 365 and Windows", "Strong at mixing cloud with your own servers", "Thailand South announced, not open yet"]],
		["Google Cloud", "Google", GCP, ["Built on Google's own data and AI systems", "Kubernetes was born here", "Bangkok region open since January 2026"]],
	];
	const w = (CW - 0.6) / 3;
	items.forEach(([n, by, tone, lines], i) => {
		const x = MX + i * (w + 0.3);
		box(s, x, 1.7, w, 3.9);
		box(s, x + 0.3, 1.95, w - 0.6, 0.75, { text: n, fill: tone, color: C.background1, fontSize: 22 });
		T(s, by, x + 0.3, 2.8, w - 0.6, 0.3, { fontSize: 13, color: C.accent6 });
		T(s, bullets(lines), x + 0.3, 3.2, w - 0.6, 2.25, { fontSize: 15, paraSpaceAfter: 8 });
	});
	plain(s, "All three can run Kad Doi. They differ in details, in price, and in what your team already knows.");
}
{
	const s = d.slide("Every cloud solution uses the same six blocks", 1.5, "Before the service names, the six ideas. Whatever a company builds in the cloud, it is assembled from these.\n\nGo through them in one sentence each. The next two slides give each block its name at each provider.");
	const items = [["FaMicrochip", C.accent1, "Compute", "Runs your code"], ["FaHdd", C.accent5, "Storage", "Keeps files and backups"], ["FaDatabase", C.accent3, "Database", "Keeps structured data"], ["FaNetworkWired", C.accent4, "Network", "Connects users to your app"], ["FaLock", C.text2, "Security", "Decides who may do what"], ["FaBrain", C.accent1, "AI and data", "Models and analytics, ready to call"]];
	const w = (CW - 0.6) / 3;
	items.forEach(([ic, tone, t, b], i) => {
		const x = MX + (i % 3) * (w + 0.3);
		const y = 1.7 + Math.floor(i / 3) * 2.0;
		box(s, x, y, w, 1.85);
		badge(s, ic, x + 0.3, y + 0.42, 1.0, tone);
		T(s, t, x + 1.55, y + 0.42, w - 1.8, 0.5, { fontSize: 20, bold: true, color: C.text2, valign: "middle" });
		T(s, b, x + 1.55, y + 0.95, w - 1.8, 0.6, { fontSize: 15 });
	});
	plain(s, "Like Lego: the bricks have a different name at each provider, but the shapes are the same.");
}
{
	const s = d.slide("Same block, three names: compute and network", 1.5, "The Rosetta stone, part one. Do not read every cell. Pick two rows and read across: virtual machine, then function.\n\nFor students: if you learn Lambda on AWS, you already understand Azure Functions and Cloud Run functions.\n\nNames checked on 1 December 2026. Google renamed Cloud Functions to Cloud Run functions in 2024.");
	table(s, ["What you need", "AWS", "Azure", "Google Cloud"], [["A virtual machine", "EC2", "Virtual Machines", "Compute Engine"], ["Managed Kubernetes", "EKS", "AKS", "GKE"], ["Run a container, no servers", "ECS on Fargate", "Container Apps", "Cloud Run"], ["Run a function on an event", "Lambda", "Functions", "Cloud Run functions"], ["Load balancer", "Elastic Load Balancing", "Application Gateway", "Cloud Load Balancing"], ["Content delivery network", "CloudFront", "Front Door", "Cloud CDN"], ["Identity and access", "IAM", "Microsoft Entra ID", "Cloud IAM"]], MX, 1.6, [3.13, 2.6, 2.8, 3.6], { rowH: 0.5, fontSize: 15, headFills: provHead });
	plain(s, "Learn the block once and you can find it at any provider. The name changes; the idea does not.");
}
{
	const s = d.slide("Same block, three names: data and AI", 1.5, "Part two: storage, databases and AI.\n\nTwo of these names are new. Azure AI Foundry became Microsoft Foundry in January 2026. Google's Vertex AI became the Gemini Enterprise Agent Platform in April 2026; many people still say Vertex AI.\n\nMongoDB Atlas, used in this morning's Session, runs on all three providers, as do many other third-party databases.");
	table(s, ["What you need", "AWS", "Azure", "Google Cloud"], [["Object storage for files", "S3", "Blob Storage", "Cloud Storage"], ["Relational database", "RDS, Aurora", "Azure SQL Database", "Cloud SQL, AlloyDB"], ["Document database", "DynamoDB", "Cosmos DB", "Firestore"], ["In-memory cache", "ElastiCache", "Azure Managed Redis", "Memorystore"], ["Data warehouse", "Redshift", "Microsoft Fabric", "BigQuery"], ["Generative AI platform", "Bedrock", "Microsoft Foundry", "Gemini Enterprise Agent Platform"], ["Monitoring", "CloudWatch", "Azure Monitor", "Cloud Monitoring"]], MX, 1.6, [3.13, 2.6, 2.8, 3.6], { rowH: 0.5, fontSize: 15, headFills: provHead });
	plain(s, "Product names change often: two on this slide were renamed recently. Check the provider's site before you quote one.");
}
{
	const s = d.slide("What changed in 2026", 1.5, "Three headlines from this year.\n\nThailand: AWS opened its Asia Pacific (Thailand) region in January 2025 and Google Cloud its Bangkok region in January 2026. Microsoft announced Thailand South and in March 2026 committed more than US$1 billion for 2026 to 2028, but the region has not opened as of 1 December 2026.\n\nNew names: Azure AI Foundry became Microsoft Foundry in January 2026. Vertex AI became the Gemini Enterprise Agent Platform at Google Cloud Next in April 2026, and Vertex AI Agent Engine is now Agent Runtime.\n\nAgents: each cloud now runs AI agents as a managed service. AWS re:Invent 2026 (30 November to 4 December) focused on agents: check the keynote announcements before 12 December and update this slide if a name changed.");
	const items = [
		["FaMapMarkerAlt", C.accent3, "Cloud regions in Thailand", [["AWS", "open since January 2025"], ["Google Cloud", "open since January 2026"], ["Azure", "announced, with a US$1 billion+ plan for 2026 to 2028"]]],
		["FaTag", C.accent4, "New names to learn", [["Microsoft", "Azure AI Foundry is now Microsoft Foundry"], ["Google", "Vertex AI is now Gemini Enterprise Agent Platform"]]],
		["FaRobot", C.accent1, "AI agents on every cloud", [["AWS", "Bedrock AgentCore"], ["Microsoft", "Foundry Agent Service"], ["Google", "Agent Runtime"]]],
	];
	const w = (CW - 0.6) / 3;
	items.forEach(([ic, tone, t, lines], i) => {
		const x = MX + i * (w + 0.3);
		box(s, x, 1.7, w, 3.9);
		badge(s, ic, x + 0.3, 1.95, 0.75, tone);
		T(s, t, x + 0.3, 2.85, w - 0.6, 0.45, { fontSize: 18, bold: true, color: C.text2 });
		T(s, lines.flatMap(([k, v], j) => [{ text: k + ": ", options: { bold: true } }, { text: v, options: { breakLine: j < lines.length - 1 } }]), x + 0.3, 3.4, w - 0.6, 2.0, { fontSize: 15, paraSpaceAfter: 8 });
	});
	plain(s, "The six blocks stay the same. Names and AI services change fastest, so check before you quote.");
}

d.startSection("Three business cases");
{
	const s = d.slide("Use case 1: the 11.11 flash sale", 2, "First business case. The chart is illustrative: a normal evening is 1.\n\nThe wine line is visitors. The grey line is the back-room server: fine all year, and far too small for three hours. The green line is cloud capacity with autoscaling: it follows the crowd up and back down.\n\nA year has 8,760 hours. Buying for the peak means paying for capacity that is idle for 8,757 of them.");
	lineChart(s, MX, 1.6, 7.2, 4.1, { title: "Traffic on 11.11 (a normal evening = 1, illustrative)", labels: ["18:00", "19:00", "20:00", "21:00", "22:00", "23:00", "24:00"], max: 24, series: [{ name: "Visitors", values: [1, 2, 14, 20, 16, 6, 1.5], color: HEX.accent1 }, { name: "One fixed server", values: [4, 4, 4, 4, 4, 4, 4], color: HEX.accent6 }, { name: "Cloud with autoscaling", values: [2, 3, 16, 22, 18, 8, 3], color: HEX.accent3 }] });
	[["FaExclamationTriangle", C.accent1, "The problem", "20 times the visitors, for three hours a year."], ["FaServer", C.accent6, "Buy for the peak", "Servers sit idle for the other 8,757 hours."], ["FaChartLine", C.accent3, "Rent for the peak", "Capacity follows the crowd up, then back down."]].forEach(([ic, tone, t, b], i) => card(s, 8.1, 1.65 + i * 1.35, 4.63, 1.22, { icon: ic, side: true, tone, title: t, titleSize: 17, titleH: 0.32, body: b, bodySize: 15 }));
	plain(s, "Like hiring extra staff for Songkran week instead of employing them all year.");
}
{
	const s = d.slide("The flash sale design on each cloud", 1.5, "The same five-block design, drawn once, with the service names of each provider underneath.\n\nWalk the request left to right. Images come from a CDN near the customer. The load balancer spreads visitors across copies of the app. Autoscaling adds copies when it gets busy. The database holds orders and stock, and the cache keeps the hottest data in memory so the database is not asked the same question a thousand times.\n\nPoint for business attendees: the design does not change with the provider.");
	box(s, MX, 1.65, 1.6, 1.2, { text: "Customers", fill: C.text2, color: C.background1, fontSize: 15 });
	const nodes = [["CDN", "serves images from nearby"], ["Load balancer", "spreads the visitors"], ["App", "adds copies when busy"], ["Database", "keeps orders and stock"], ["Cache", "keeps hot data in memory"]];
	const names = [["CloudFront", "Elastic Load Balancing", "ECS on Fargate", "Aurora", "ElastiCache"], ["Front Door", "Application Gateway", "Container Apps", "Azure SQL Database", "Managed Redis"], ["Cloud CDN", "Cloud Load Balancing", "Cloud Run", "Cloud SQL", "Memorystore"]];
	const w = 1.8;
	const g = 0.3;
	nodes.forEach(([t, sub], j) => {
		const x = 2.5 + j * (w + g);
		arrow(s, x - g, 2.25, x, 2.25, { width: 2 });
		box(s, x, 1.65, w, 1.2);
		T(s, t, x + 0.08, 1.78, w - 0.16, 0.4, { fontSize: 16, bold: true, color: C.text2, align: "center", valign: "middle" });
		T(s, sub, x + 0.08, 2.18, w - 0.16, 0.55, { fontSize: 12, color: C.accent6, align: "center" });
	});
	PROV.forEach(([p, tone], i) => {
		const y = 3.25 + i * 0.78;
		box(s, MX, y, 1.6, 0.62, { text: p, fill: tone, color: C.background1, fontSize: 15 });
		names[i].forEach((n, j) => box(s, 2.5 + j * (w + g), y, w, 0.62, { text: n, fontSize: 13, bold: false, fill: tone, transparency: 82, color: C.text1 }));
	});
	plain(s, "All three providers offer every block. The design is the same; only the names differ.");
}
{
	const s = d.slide("Use case 2: replace the office server", 2, "Second business case, and the most common first step for a small company.\n\nLeft: what can go wrong with the one machine that holds the accounts. Right: the three cloud services that replace it, at each provider.\n\nThe 3-2-1 rule is old and still right: three copies, on two kinds of storage, one of them somewhere else.\n\nTwo terms for mid-level developers. RPO, recovery point objective: how much recent work you can afford to lose. RTO, recovery time objective: how long you can afford to be closed.");
	box(s, MX, 1.65, 4.5, 3.95);
	T(s, "Today: one machine holds everything", MX + 0.3, 1.82, 3.9, 0.7, { fontSize: 18, bold: true, color: C.text2 });
	[["FaFire", "Fire or flood in the office"], ["FaLock", "Ransomware locks every file"], ["FaHdd", "The disk simply fails"], ["FaUser", "Only one person knows how it works"]].forEach(([ic, t], i) => {
		badge(s, ic, MX + 0.3, 2.7 + i * 0.68, 0.5, C.accent1);
		T(s, t, MX + 1.0, 2.7 + i * 0.68, 3.3, 0.5, { fontSize: 15, valign: "middle" });
	});
	table(s, ["In the cloud", "AWS", "Azure", "Google Cloud"], [["Shared files", "FSx, EFS", "Azure Files", "Filestore"], ["Backup", "AWS Backup", "Azure Backup", "Backup and DR Service"], ["Cheap archive", "S3 Glacier", "Blob Archive tier", "Archive storage class"]], 5.4, 1.65, [1.75, 1.6, 1.75, 2.23], { rowH: 0.56, fontSize: 14, headFills: provHead });
	T(s, "THE 3-2-1 BACKUP RULE", 5.4, 4.1, 5, 0.28, { fontSize: 11, bold: true, color: C.accent6, charSpacing: 2 });
	[["3", "copies of your data"], ["2", "kinds of storage"], ["1", "copy in another place"]].forEach(([n, t], i) => {
		const x = 5.4 + i * 2.48;
		circle(s, x, 4.5, 0.9, C.text2, { text: n, fontSize: 30 });
		T(s, t, x + 1.02, 4.5, 1.35, 0.9, { fontSize: 14, valign: "middle" });
	});
	plain(s, "Two questions for the owner: how much work can we afford to lose, and how long can we afford to be closed?");
}
{
	const s = d.slide("Cost: what you stop paying, what you start paying", 1.5, "An honest slide. Cloud is not automatically cheaper.\n\nLeft: costs that disappear. Right: costs that appear, and the last two surprise people. Egress is the fee for data leaving the cloud. And a test server that somebody forgot keeps billing every hour.\n\nThe three habits at the bottom prevent most surprise bills. The practice of managing cloud spend is called FinOps.");
	[["You stop paying for", C.accent3, "FaCheck", ["New hardware every four or five years", "Power, cooling and floor space", "Emergency repairs", "Spare capacity kept for the busiest day"]], ["You start paying for", C.accent5, "FaCoins", ["A monthly bill that follows use", "Data leaving the cloud (egress)", "Things left running by mistake", "The skills to manage it well"]]].forEach(([t, tone, ic, lines], i) => {
		const x = MX + i * (5.915 + 0.3);
		box(s, x, 1.65, 5.915, 2.95);
		badge(s, ic, x + 0.3, 1.87, 0.6, tone);
		T(s, t, x + 1.1, 1.87, 4.5, 0.6, { fontSize: 20, bold: true, color: C.text2, valign: "middle" });
		T(s, bullets(lines), x + 0.3, 2.7, 5.3, 1.75, { fontSize: 16, paraSpaceAfter: 5 });
	});
	T(s, "THREE HABITS", MX, 4.87, 1.6, 0.5, { fontSize: 11, bold: true, color: C.accent6, charSpacing: 2, valign: "middle" });
	["Turn off what you do not use", "Set a budget alert on day one", "Check sizes every quarter"].forEach((t, i) => chip(s, t, 2.3 + i * 3.52, 4.87, 3.38, 0.5, C.text2, { fontSize: 14 }));
	plain(s, "Cloud is not automatically cheaper. It is cheaper when you pay only for what you use, and you read the bill.");
}
{
	const s = d.slide("Use case 3: an AI customer-service chatbot", 1.5, "Third business case, and the link to this morning's Session on AI memory.\n\nThe chat app is small code that runs only when a message arrives, so a function service fits. It calls three things: a generative AI platform that hosts the language model, the shop's own documents in object storage, and a memory database.\n\nWhy cloud suits this: no GPUs to buy, no model to train. You pay per use, measured in tokens, which are pieces of words.\n\nIn 2026 each cloud also sells managed agent memory: Bedrock AgentCore Memory, Foundry Agent Service memory and Agent Platform Memory Bank. The memory database row shows that some products are the same on every provider.");
	box(s, MX, 1.65, 1.6, 1.2, { text: "Customer", fill: C.text2, color: C.background1, fontSize: 15 });
	const nodes = [["Chat app", "small code, runs per message"], ["Generative AI", "the language model, rented"], ["Knowledge files", "product pages and policies"], ["Memory database", "what the bot remembers"]];
	const names = [["Lambda", "Bedrock", "S3"], ["Functions", "Microsoft Foundry", "Blob Storage"], ["Cloud Run functions", "Gemini Enterprise Agent Platform", "Cloud Storage"]];
	const w = 2.3;
	const g = 0.33;
	nodes.forEach(([t, sub], j) => {
		const x = 2.5 + j * (w + g);
		box(s, x, 1.65, w, 1.2, j === 0 ? { fill: C.accent2, transparency: 55 } : {});
		T(s, t, x + 0.08, 1.78, w - 0.16, 0.4, { fontSize: 16, bold: true, color: C.text2, align: "center", valign: "middle" });
		T(s, sub, x + 0.08, 2.18, w - 0.16, 0.55, { fontSize: 12, color: C.accent6, align: "center" });
	});
	arrow(s, 2.2, 2.25, 2.5, 2.25, { width: 2 });
	arrow(s, 4.8, 2.25, 5.13, 2.25, { width: 2 });
	T(s, "the chat app calls all three", 5.13, 2.9, 7.56, 0.3, { fontSize: 12, italic: true, color: C.accent6, align: "center" });
	PROV.forEach(([p, tone], i) => {
		const y = 3.3 + i * 0.76;
		box(s, MX, y, 1.6, 0.62, { text: p, fill: tone, color: C.background1, fontSize: 15 });
		names[i].forEach((n, j) => box(s, 2.5 + j * (w + g), y, w, 0.62, { text: n, fontSize: 13, bold: false, fill: tone, transparency: 82, color: C.text1 }));
	});
	box(s, 2.5 + 3 * (w + g), 3.3, w, 2.14, { text: "For example MongoDB Atlas: the same product on all three", fontSize: 13, bold: false, fill: C.background2, color: C.text1 });
	plain(s, "No GPUs to buy and no model to train. You rent the model by use and keep your own data beside it.");
}

d.startSection("Choosing well");
{
	const s = d.slide("Security is a shared job", 1.5, "Every provider publishes a shared responsibility model. The short version is on the slide.\n\nThe provider protects the buildings, the hardware and the service itself. You protect what you put in it and who may reach it.\n\nThe three mistakes on the right are all on the customer's side, and all three are common. Multi-factor login is the cheapest fix in IT.");
	box(s, MX, 1.65, 7.4, 1.9, { fill: C.accent1 });
	T(s, "You: security IN the cloud", MX + 0.3, 1.8, 6.8, 0.4, { fontSize: 19, bold: true, color: C.background1 });
	["Your data", "Who has access", "Passwords and keys", "Public or private settings"].forEach((t, i) => box(s, MX + 0.3 + (i % 2) * 3.45, 2.35 + Math.floor(i / 2) * 0.55, 3.3, 0.45, { text: t, fontSize: 14, fill: C.background1, color: C.text2, radius: 0.05 }));
	box(s, MX, 3.7, 7.4, 1.9, { fill: C.accent3 });
	T(s, "Provider: security OF the cloud", MX + 0.3, 3.85, 6.8, 0.4, { fontSize: 19, bold: true, color: C.background1 });
	["Buildings and power", "Hardware", "Network", "The service software"].forEach((t, i) => box(s, MX + 0.3 + (i % 2) * 3.45, 4.4 + Math.floor(i / 2) * 0.55, 3.3, 0.45, { text: t, fontSize: 14, fill: C.background1, color: C.text2, radius: 0.05 }));
	box(s, 8.3, 1.65, 4.43, 3.95, { fill: C.accent2, transparency: 62 });
	badge(s, "FaExclamationTriangle", 8.55, 1.9, 0.6, C.accent5);
	T(s, "Typical customer-side mistakes", 9.3, 1.9, 3.3, 0.6, { fontSize: 17, bold: true, color: C.text2, valign: "middle" });
	T(s, bullets(["A storage bucket left open to the public", "An access key pasted into public code", "No multi-factor login for administrators"]), 8.55, 2.75, 3.95, 2.6, { fontSize: 16, paraSpaceAfter: 10 });
	plain(s, "The provider locks the building. You still have to lock your own door.");
}
{
	const s = d.slide("How to choose a provider", 2, "Six questions, in rough order of importance. Notice that 'which is technically best' is not on the list.\n\nRegion facts as of 1 December 2026: AWS and Google Cloud both operate regions in Thailand; Microsoft has announced one. If personal data must stay in Thailand, or under PDPA you want it to, that matters.\n\nFor students: all three give free credits to students and to startups. Ask.");
	const items = [["FaUsers", C.accent1, "What your team already knows", "Skills cost more than servers. Start where your people are strong."], ["FaHandshake", C.accent4, "What you already pay for", "Microsoft 365 points to Azure; Google Workspace points to Google Cloud."], ["FaMapMarkerAlt", C.accent3, "Where your customers and data are", "AWS and Google Cloud run regions in Thailand; Azure's is announced."], ["FaCubes", C.accent5, "The one service you really need", "One database, AI model or tool can settle the question."], ["FaCoins", C.text2, "Price, credits and support", "Compare your real workload. Ask about startup and student credits."], ["FaSyncAlt", C.accent6, "How hard it is to leave", "Containers and open-source databases keep the door open."]];
	items.forEach(([ic, tone, t, b], i) => card(s, MX + (i % 2) * (5.915 + 0.3), 1.6 + Math.floor(i / 2) * 1.4, 5.915, 1.25, { icon: ic, side: true, tone, title: t, titleSize: 17, titleH: 0.32, body: b, bodySize: 15 }));
	plain(s, "There is no best cloud, only the best fit for your team, your customers and your budget.");
}
{
	const s = d.slide("When cloud is the wrong answer", 1.5, "A balanced view earns trust, especially with mid-level engineers. Four situations where cloud disappoints.\n\nLift and shift means moving an old system to the cloud without changing it. It keeps all the old costs and adds new ones.");
	const items = [["FaTachometerAlt", C.accent4, "Steady, heavy load", "A machine that runs flat out all year can be cheaper to own."], ["FaCoins", C.accent5, "Nobody reads the bill", "Forgotten test servers and data transfer fees add up quietly."], ["FaPlug", C.accent3, "Must work offline", "A factory line or a shop till may need a local machine too."], ["FaBoxOpen", C.accent1, "Moved without change", "An old system moved as it is often costs more, not less."]];
	const w = 2.8075;
	items.forEach(([ic, tone, t, b], i) => {
		const x = MX + i * (w + 0.3);
		box(s, x, 1.7, w, 3.9);
		badge(s, ic, x + 0.3, 1.98, 0.85, tone);
		T(s, t, x + 0.3, 3.05, w - 0.6, 0.75, { fontSize: 19, bold: true, color: C.text2 });
		T(s, b, x + 0.3, 3.85, w - 0.6, 1.5, { fontSize: 15 });
	});
	plain(s, "Good engineers ask \"what problem are we solving?\" before \"which cloud?\"");
}
{
	const s = d.slide("Where to start on Monday", 1, "One concrete next step for each group in the room.\n\nThe three foundation exams are AWS Certified Cloud Practitioner, Microsoft Azure Fundamentals (AZ-900) and Google Cloud Digital Leader. They test exactly the vocabulary from this Session.");
	const items = [["FaGraduationCap", C.accent4, "Students and first jobbers", "Open a free-tier account and deploy one small web app. Then try a foundation exam: AWS Cloud Practitioner, Azure AZ-900 or Google Cloud Digital Leader."], ["FaRocket", C.accent1, "Mid-level developers", "Put one real service into containers. Add autoscaling and a budget alert. Write down what it costs each month."], ["FaStore", C.accent3, "Business owners", "Start with backup: lowest risk, highest value. Then ask your team how much work you can lose and how long you can be closed."]];
	const w = (CW - 0.6) / 3;
	items.forEach(([ic, tone, t, b], i) => {
		const x = MX + i * (w + 0.3);
		box(s, x, 1.7, w, 3.9);
		badge(s, ic, x + 0.3, 1.95, 0.85, tone);
		T(s, t, x + 0.3, 3.0, w - 0.6, 0.45, { fontSize: 20, bold: true, color: C.text2 });
		T(s, b, x + 0.3, 3.55, w - 0.6, 1.9, { fontSize: 15 });
	});
	plain(s, "A small first step, a real workload, and a look at the bill after one month.");
}
{
	const s = d.slide("Take this home", 0.5, "Three sentences to remember and three mistakes to avoid. Then the Challenge.");
	[["Cloud is renting, not buying", "A big purchase becomes a monthly bill that follows use."], ["Same six blocks, three sets of names", "Learn the block. The provider's name for it is a lookup."], ["Pick the fit, not the brand", "Skills, customer location and budget decide."]].forEach(([t, b], i) => {
		const y = 1.7 + i * 1.32;
		circle(s, MX, y, 0.8, C.text2, { text: String(i + 1), fontSize: 26 });
		T(s, t, MX + 1.05, y - 0.02, 6.3, 0.42, { fontSize: 21, bold: true, color: C.text2 });
		T(s, b, MX + 1.05, y + 0.42, 6.3, 0.6, { fontSize: 16 });
	});
	box(s, 8.3, 1.65, 4.43, 3.95, { fill: C.accent2, transparency: 62 });
	badge(s, "FaExclamationTriangle", 8.55, 1.9, 0.6, C.accent5);
	T(s, "Three mistakes to avoid", 9.3, 1.9, 3.3, 0.6, { fontSize: 18, bold: true, color: C.text2, valign: "middle" });
	T(s, bullets(["Leaving things running that nobody uses", "A public bucket or a leaked key", "Moving everything at once"]), 8.55, 2.75, 3.95, 2.6, { fontSize: 16, paraSpaceAfter: 10 });
	plain(s, "Kad Doi's next problem: the sale is running in the cloud, and checkout is slow. That is the next Session.");
}

d.startSection("Challenge");
d.divider("Challenge time", "10 questions  ·  about 10 minutes  ·  every answer was on a slide", "Explain the rules in 20 seconds: one question per slide, four choices, the answer follows immediately. Four easy, four medium, two scenarios. Participants with the HTML version can tap their answers and see their own score.\n\nIf the Session is running late, skip questions 5 to 8 and keep the two scenarios.");
d.quizzes(QUIZ);

d.startSection("Closing");
d.closing("Thank you", "Questions are welcome now, or find me at the break.\nlinkedin.com/in/pitichampeethong", "Open Q&A, about 10 minutes. Likely questions: Which cloud should a student learn first? Is cloud safe for customer data under PDPA? When will Azure open in Thailand? How much does it cost to start? What about local Thai providers?\n\nNext: afternoon tea at 15:05, then Grafana and Friends at 15:15.");

d.save();
