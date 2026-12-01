const { createDeck } = require("./lib");
const QUIZ = require("./quizzes").grafana;

const d = createDeck({ title: "Grafana and Friends (LGTM and Beyond)", footer: "Grafana and Friends (LGTM and Beyond)", file: "grafana-and-friends-lgtm-and-beyond.pptx", time: "15:15 to 16:05" });
const { C, HEX, MX, CW, MONO, T, box, circle, badge, arrow, card, chip, plain, code, table, lineChart, bubble } = d;

const METRICS = C.accent4;
const LOGS = C.accent5;
const TRACES = C.accent3;
const bullets = (lines) => lines.map((l, j) => ({ text: l, options: { bullet: true, breakLine: j < lines.length - 1 } }));

const STEPS = ["20:05  Alert", "20:07  Dashboard", "20:10  Trace", "20:13  Logs", "20:20  Fixed"];
function stepper(s, current) {
	const w = 2.2;
	const g = (CW - 5 * w) / 4;
	STEPS.forEach((t, i) => {
		const on = i === current;
		const done = i < current;
		box(s, MX + i * (w + g), 1.55, w, 0.45, { text: t, fontSize: 13, fill: on ? C.text2 : done ? C.accent6 : C.background2, transparency: done ? 55 : 0, color: on ? C.background1 : done ? C.text1 : C.accent6, bold: on, radius: 0.22 });
	});
}

d.startSection("Opening");
d.titleSlide("Logs, metrics and traces working together, and how RED ties them to the business", "Last Session of the day. One sentence about yourself. Promise: you will see one real-looking incident solved in fifteen minutes with four open-source tools, and three numbers that any manager can ask for.\n\nRemind the room about the ten Challenge Questions at the end. Participants can follow along on their phones with the interactive HTML version, which has a RED simulator.");
{
	const s = d.slide("What we cover in 30 minutes", 1, "Four steps. The first and third are for everyone, including business attendees. The second and fourth show how the tools fit together.");
	const steps = [["Three signals", "Metrics, logs and traces in plain words."], ["Meet LGTM", "Loki, Grafana, Tempo and Mimir, and how they connect."], ["RED", "Rate, Errors, Duration: three numbers for every service."], ["One incident", "From alert to root cause at Kad Doi, then 2026 news."]];
	const w = 2.8075;
	steps.forEach(([t, b], i) => {
		const x = MX + i * (w + 0.3);
		box(s, x, 1.75, w, 3.7);
		circle(s, x + 0.3, 2.05, 0.75, i === 3 ? C.accent1 : C.text2, { text: String(i + 1), fontSize: 26 });
		T(s, t, x + 0.3, 3.05, w - 0.6, 0.8, { fontSize: 20, bold: true, color: C.text2 });
		T(s, b, x + 0.3, 3.9, w - 0.6, 1.3, { fontSize: 15 });
	});
	plain(s, "After the content: 10 Challenge Questions, then open Q&A.", { icon: "FaTrophy" });
}

d.startSection("Three signals");
{
	const s = d.slide("11.11, 20:05: checkout is spinning", 1, "Kad Doi is the fictional Chiang Mai shop from my earlier Sessions: coffee and crafts, sold online. In the last Session it moved to the cloud, so the 11.11 sale no longer crashes the site.\n\nBut now there is a new problem. The site is up, and checkout is slow. Read the customer messages aloud. Then the team's three questions: is it down, where, and why?");
	box(s, MX, 1.7, 5.3, 3.9);
	badge(s, "FaStore", MX + 0.3, 2.0, 0.8, C.text2);
	T(s, "Kad Doi", MX + 1.3, 2.0, 3.7, 0.8, { fontSize: 28, bold: true, color: C.text2, valign: "middle" });
	T(s, "A fictional online shop in Chiang Mai that sells hill-grown coffee and local crafts.", MX + 0.3, 3.05, 4.7, 0.85, { fontSize: 16 });
	[["FaCloud", "Runs in the cloud, and autoscaling works"], ["FaCubes", "Eight small services behind the website"], ["FaChartLine", "Sales are 20 times a normal evening"]].forEach(([ic, t], i) => {
		badge(s, ic, MX + 0.3, 4.0 + i * 0.5, 0.36, C.accent1);
		T(s, t, MX + 0.82, 4.0 + i * 0.5, 4.2, 0.36, { fontSize: 15, valign: "middle" });
	});
	bubble(s, "I pressed Pay three times. Nothing happens!", 6.5, 1.8, 5.2, 0.75, "user");
	bubble(s, "Is your site down?", 6.5, 2.8, 2.9, 0.75, "user");
	T(s, "Customers", 6.5, 3.62, 2, 0.3, { fontSize: 12, color: C.accent6 });
	bubble(s, "Is it down? Where is it slow? Why?", 8.0, 4.15, 4.73, 0.75, "bot");
	T(s, "The team on call", 10.73, 4.97, 2, 0.3, { fontSize: 12, color: C.accent6, align: "right" });
	plain(s, "Every minute of slow checkout during the sale is lost money. The team needs answers in minutes, not hours.");
}
{
	const s = d.slide("Monitoring says that; observability says why", 1.5, "Two words people mix up. Monitoring watches for problems you already know can happen and tells you when one does. Observability is being able to ask new questions about a system from the outside, for problems nobody predicted.\n\nThe car comparison works for everybody. The warning light is monitoring. The mechanic's diagnostic computer is observability.");
	[["FaBell", C.accent5, "Monitoring", "Is something wrong?", "The warning light on a car dashboard."], ["FaSearch", C.accent3, "Observability", "Why is it wrong, and where?", "The mechanic's diagnostic computer."]].forEach(([ic, tone, t, q, ex], i) => {
		const x = MX + i * (5.915 + 0.3);
		box(s, x, 1.7, 5.915, 3.9);
		badge(s, ic, x + 0.4, 2.05, 1.1, tone);
		T(s, t, x + 1.8, 2.05, 3.8, 1.1, { fontSize: 28, bold: true, color: C.text2, valign: "middle" });
		T(s, q, x + 0.4, 3.45, 5.1, 0.5, { fontSize: 22, bold: true, color: tone });
		T(s, "LIKE", x + 0.4, 4.2, 2, 0.28, { fontSize: 11, bold: true, color: C.accent6, charSpacing: 2 });
		T(s, ex, x + 0.4, 4.5, 5.1, 0.8, { fontSize: 17, italic: true });
	});
	plain(s, "You need both: the warning light to wake you up, and the diagnostic tool to fix the car.");
}
{
	const s = d.slide("Three signals, three questions", 2, "The three signals of observability. Each one answers a different question, and each has its own colour for the rest of this deck: blue for metrics, orange for logs, green for traces.\n\nMetrics are numbers measured over time: cheap to store, good for alerts. Logs are text written when something happens: rich in detail, large in volume. A trace follows one single request through every service it touches.\n\nThe hospital comparison: the vital-signs monitor, the doctor's notes, and the patient's route through the departments.");
	const w = (CW - 0.6) / 3;
	[["Metrics", METRICS, "How much? How fast?", "Numbers over time. Cheap to keep, good for alerts."], ["Logs", LOGS, "What happened?", "Text records of events. Rich detail, large volume."], ["Traces", TRACES, "Where did the time go?", "The journey of one request across services."]].forEach(([t, tone, q, b], i) => {
		const x = MX + i * (w + 0.3);
		box(s, x, 1.7, w, 3.9);
		box(s, x + 0.3, 1.95, w - 0.6, 1.25, { fill: C.background1, line: "E6D9E1" });
		if (i === 0) [0.3, 0.45, 0.4, 0.7, 0.95, 0.8, 0.5, 0.35, 0.4].forEach((h, k) => box(s, x + 0.5 + k * 0.32, 3.1 - h, 0.22, h, { fill: tone, radius: 0.02 }));
		if (i === 1) ["20:05:11 WARN  slow query", "20:05:12 ERROR timeout", "20:05:12 INFO  retrying"].forEach((l, k) => T(s, l, x + 0.45, 2.08 + k * 0.34, w - 0.9, 0.3, { fontSize: 12, fontFace: MONO, color: k === 1 ? C.accent1 : C.text1, bold: k === 1 }));
		if (i === 2) [[0, 2.6], [0.2, 0.5], [0.8, 1.7]].forEach(([o, len], k) => box(s, x + 0.5 + o, 2.12 + k * 0.34, len, 0.24, { fill: tone, transparency: k === 0 ? 55 : 0, radius: 0.02 }));
		T(s, t, x + 0.3, 3.4, w - 0.6, 0.45, { fontSize: 22, bold: true, color: C.text2 });
		T(s, q, x + 0.3, 3.88, w - 0.6, 0.4, { fontSize: 17, bold: true, color: tone });
		T(s, b, x + 0.3, 4.35, w - 0.6, 1.0, { fontSize: 15 });
	});
	plain(s, "In a hospital: the vital-signs monitor (metrics), the doctor's notes (logs), the patient's route through departments (traces).");
}

d.startSection("Meet LGTM");
{
	const s = d.slide("Meet the band: L, G, T, M", 2, "Four open-source projects from Grafana Labs. Three of them store one signal each, and Grafana is the screen in front of all three.\n\nLoki stores logs. It indexes only labels, such as the service name, and not every word, which is why it is cheap to run. Tempo stores traces. Mimir stores metrics for the long term and is compatible with Prometheus, so existing Prometheus setups can send data to it.\n\nVersions to know in December 2026: Grafana 13 (April 2026), Mimir 3.0 (November 2025), Tempo 3.0 (2026), and a new Kafka-based Loki architecture announced with Grafana 13.\n\nLGTM is also what engineers type when they approve a code change: looks good to me.");
	const items = [["L", "Loki", LOGS, "logs", "Stores logs. Indexes labels, not every word, so it stays cheap."], ["G", "Grafana", C.accent1, "the screen", "Dashboards, Explore and alerts on top of the other three."], ["T", "Tempo", TRACES, "traces", "Stores traces, and can turn them into metrics."], ["M", "Mimir", METRICS, "metrics", "Stores metrics for the long term. Speaks Prometheus."]];
	const w = 2.8075;
	items.forEach(([l, n, tone, sig, b], i) => {
		const x = MX + i * (w + 0.3);
		box(s, x, 1.7, w, 3.9);
		circle(s, x + 0.3, 1.95, 1.2, tone, { text: l, fontSize: 44 });
		T(s, n, x + 0.3, 3.3, w - 0.6, 0.45, { fontSize: 24, bold: true, color: C.text2 });
		chip(s, sig, x + 0.3, 3.85, 1.4, 0.36, tone, { fontSize: 13 });
		T(s, b, x + 0.3, 4.35, w - 0.6, 1.1, { fontSize: 15 });
	});
	plain(s, "LGTM also means \"looks good to me\", what engineers write when they approve a change. All four are open source.");
}
{
	const s = d.slide("How the four connect", 2, "The one architecture diagram of this Session. Follow it left to right.\n\nYour services are instrumented with OpenTelemetry, the open standard for producing signals. They send everything to Alloy, a collector. Alloy sorts the signals: logs to Loki, traces to Tempo, metrics to Mimir. All three stores keep their data in cheap object storage, the same S3, Blob Storage or Cloud Storage from the cloud Session. Grafana reads from all three and puts them on one screen, and sends alerts to the team.\n\nBusiness point: one screen instead of three tools means one place to look during an incident.");
	box(s, MX, 2.35, 2.3, 2.0, { fill: C.text2 });
	T(s, "Kad Doi services", MX + 0.1, 2.75, 2.1, 0.45, { fontSize: 17, bold: true, color: C.background1, align: "center", valign: "middle" });
	T(s, "instrumented with OpenTelemetry", MX + 0.15, 3.25, 2.0, 0.6, { fontSize: 13, color: C.accent2, align: "center" });
	arrow(s, 2.9, 3.35, 3.4, 3.35, { width: 2.5 });
	box(s, 3.4, 2.85, 1.7, 1.0);
	T(s, "Alloy", 3.4, 2.95, 1.7, 0.4, { fontSize: 17, bold: true, color: C.text2, align: "center", valign: "middle" });
	T(s, "collector", 3.4, 3.35, 1.7, 0.35, { fontSize: 13, color: C.accent6, align: "center" });
	[["Loki", "logs", LOGS, 1.75], ["Tempo", "traces", TRACES, 2.9], ["Mimir", "metrics", METRICS, 4.05]].forEach(([n, sig, tone, y]) => {
		arrow(s, 5.1, 3.35, 5.9, y + 0.45, { width: 2, color: tone });
		box(s, 5.9, y, 2.3, 0.9, { fill: tone });
		T(s, n, 6.0, y + 0.08, 2.1, 0.4, { fontSize: 17, bold: true, color: C.background1, align: "center", valign: "middle" });
		T(s, sig, 6.0, y + 0.47, 2.1, 0.32, { fontSize: 13, color: C.background1, align: "center" });
		arrow(s, 8.2, y + 0.45, 9.0, 3.35, { width: 2, color: tone });
	});
	box(s, 5.9, 5.1, 2.3, 0.5, { text: "object storage", fontSize: 13, bold: false, fill: C.background1, line: C.accent6, dash: "dash", color: C.accent6 });
	box(s, 9.0, 2.6, 1.8, 1.5, { fill: C.accent1 });
	T(s, "Grafana", 9.0, 2.85, 1.8, 0.45, { fontSize: 18, bold: true, color: C.background1, align: "center", valign: "middle" });
	T(s, "dashboards\nand alerts", 9.0, 3.3, 1.8, 0.6, { fontSize: 13, color: C.background1, align: "center" });
	arrow(s, 10.8, 3.35, 11.3, 3.35, { width: 2.5 });
	badge(s, "FaUsers", 11.5, 2.75, 1.0, C.text2);
	T(s, "the team", 11.2, 3.85, 1.6, 0.35, { fontSize: 14, bold: true, color: C.text2, align: "center" });
	plain(s, "Apps send signals, Alloy collects them, three stores keep them, and Grafana shows them on one screen.");
}

d.startSection("RED");
{
	const s = d.slide("RED: three numbers for every service", 2, "RED is a method from Tom Wilkie, one of the people behind these tools. For every service, measure three things.\n\nRate: how many requests per second. Errors: how many of those fail. Duration: how long they take.\n\nDuration is reported as a percentile, not an average. p95 of 300 milliseconds means 95 of every 100 customers waited less than that. Averages hide the unlucky customers. The HTML version has a simulator that shows this.\n\nThe example values at the bottom of each panel are Kad Doi's checkout on a normal evening, invented for this talk.\n\nBusiness point: these three numbers are a fair question to ask any engineering team.");
	const items = [["R", "Rate", METRICS, "Requests per second", "How busy are we?", "40 per second"], ["E", "Errors", C.accent1, "Requests that fail", "Are customers getting failures?", "0.1 %"], ["D", "Duration", LOGS, "How long a request takes", "Are customers waiting?", "p95: 300 ms"]];
	const w = (CW - 0.6) / 3;
	items.forEach(([l, n, tone, what, q, ex], i) => {
		const x = MX + i * (w + 0.3);
		box(s, x, 1.7, w, 3.9);
		T(s, l, x + 0.3, 1.7, 1.3, 1.5, { fontSize: 88, bold: true, color: tone, valign: "middle" });
		T(s, n, x + 1.55, 1.95, w - 1.8, 0.5, { fontSize: 26, bold: true, color: C.text2, valign: "middle" });
		T(s, what, x + 1.55, 2.45, w - 1.8, 0.4, { fontSize: 15, color: C.accent6 });
		T(s, q, x + 0.3, 3.4, w - 0.6, 0.75, { fontSize: 19, bold: true, color: C.text2 });
		T(s, "CHECKOUT, NORMAL EVENING", x + 0.3, 4.4, w - 0.6, 0.28, { fontSize: 11, bold: true, color: C.accent6, charSpacing: 2 });
		T(s, ex, x + 0.3, 4.7, w - 0.6, 0.5, { fontSize: 22, bold: true, color: tone });
	});
	plain(s, "At a coffee counter: orders per minute, wrong orders, and how long people wait. If those are fine, customers are fine.");
}
{
	const s = d.slide("RED, USE and the Four Golden Signals", 1.5, "Three well-known methods, and they are friends, not rivals.\n\nRED looks at services from the customer's side. USE, from Brendan Gregg, looks at resources such as CPU, memory and disk: utilisation, saturation, errors. The Four Golden Signals come from Google's Site Reliability Engineering book: latency, traffic, errors and saturation, which is RED plus saturation.\n\nPractical advice: RED on every service, USE on every machine.");
	table(s, ["Method", "Looks at", "Measures", "Answers"], [["RED", "Services and their requests", "Rate, Errors, Duration", "Is the customer's experience good?"], ["USE", "Resources: CPU, memory, disk", "Utilisation, Saturation, Errors", "Is a machine the bottleneck?"], ["Four Golden Signals", "Services", "Latency, Traffic, Errors, Saturation", "RED, plus how full the system is"]], MX, 1.65, [2.5, 3.1, 3.3, 3.23], { rowH: 0.62, fontSize: 15 });
	box(s, MX, 4.7, 5.4, 0.85, { text: "RED on every service", fill: METRICS, color: C.background1, fontSize: 18 });
	T(s, "+", 6.0, 4.7, 1.33, 0.85, { fontSize: 30, bold: true, color: C.text2, align: "center", valign: "middle" });
	box(s, 7.33, 4.7, 5.4, 0.85, { text: "USE on every machine", fill: C.accent6, color: C.background1, fontSize: 18 });
	plain(s, "RED is the customer's view, USE is the machine's view. Start with RED: it is what the business feels.");
}
{
	const s = d.slide("Where RED lives in LGTM", 2, "This slide answers the question in the Session description: yes, RED links directly into LGTM, in three ways.\n\nPath one: the application itself reports request counts and durations as metrics, and they go to Mimir.\n\nPath two needs no code change. Tempo has a component called the metrics-generator. It reads every trace passing through, counts requests and errors, measures durations, and writes those as metrics into Mimir. They are called span metrics. The first three queries on the right are PromQL over those span metrics, one each for R, E and D. The metric names are the ones Tempo produces by default.\n\nNew in Tempo 3.0 (2026): TraceQL metrics are generally available. You can ask for RED straight from the stored traces, without the metrics-generator. The last query counts checkout requests per second that way. Tempo 3.1 added arithmetic, so an error ratio fits in one query.");
	box(s, MX, 1.75, 1.9, 3.75, { fill: C.text2 });
	T(s, "Kad Doi services", MX + 0.1, 3.3, 1.7, 0.7, { fontSize: 16, bold: true, color: C.background1, align: "center", valign: "middle" });
	arrow(s, 2.5, 2.3, 4.6, 2.3, { width: 2.5, color: METRICS });
	T(s, "1  app metrics", 2.55, 1.9, 2.0, 0.32, { fontSize: 13, bold: true, color: METRICS, align: "center" });
	box(s, 4.6, 1.8, 1.9, 1.0, { fill: METRICS });
	T(s, "Mimir", 4.6, 1.9, 1.9, 0.42, { fontSize: 17, bold: true, color: C.background1, align: "center", valign: "middle" });
	T(s, "RED lives here", 4.6, 2.32, 1.9, 0.32, { fontSize: 13, color: C.background1, align: "center" });
	arrow(s, 2.5, 4.9, 4.6, 4.9, { width: 2.5, color: TRACES });
	T(s, "traces", 2.55, 4.5, 2.0, 0.32, { fontSize: 13, bold: true, color: TRACES, align: "center" });
	box(s, 4.6, 4.4, 1.9, 1.0, { fill: TRACES });
	T(s, "Tempo", 4.6, 4.5, 1.9, 0.42, { fontSize: 17, bold: true, color: C.background1, align: "center", valign: "middle" });
	T(s, "metrics-generator", 4.6, 4.92, 1.9, 0.32, { fontSize: 13, color: C.background1, align: "center" });
	arrow(s, 5.55, 4.4, 5.55, 2.8, { width: 2.5, color: TRACES });
	T(s, "2  span metrics,\nno code change", 3.45, 3.3, 2.0, 0.6, { fontSize: 13, bold: true, color: TRACES, align: "right" });
	T(s, "3  TraceQL\nmetrics", 5.7, 3.3, 1.2, 0.6, { fontSize: 13, bold: true, color: C.accent1 });
	code(s, 7.0, 1.65, 5.73, 3.95, [{ t: "# Rate", hl: true }, "sum(rate(traces_spanmetrics_calls_total", '  {service="checkout"}[5m]))', { t: "# Errors", hl: true }, "sum(rate(traces_spanmetrics_calls_total", '  {service="checkout",', '   status_code="STATUS_CODE_ERROR"}[5m]))', { t: "# Duration, p95", hl: true }, "histogram_quantile(0.95, sum by (le) (", "  rate(traces_spanmetrics_latency_bucket", '    {service="checkout"}[5m])))', { t: "# Rate, straight from traces (Tempo 3.0)", hl: true }, '{ resource.service.name = "checkout" } | rate()'], { fontSize: 12 });
	plain(s, "Tempo can count every request it traces, so you get RED for every service without changing application code.");
}
{
	const s = d.slide("Three links turn four tools into one", 1.5, "This is why the stack is more than four separate products. Three links connect the signals.\n\nExemplars: a metric data point can carry the ID of one example trace. In Grafana it appears as a small dot on the graph; click it and the trace opens in Tempo.\n\nTrace to logs: from any span in a trace, Grafana can open Loki filtered to that service, that time window and that trace ID. It also works in the other direction: a trace ID inside a log line becomes a clickable link.\n\nShared labels: metrics and logs carry the same labels, such as the service name, so you can jump from a graph to the logs of the same service.\n\nThe box on the right is the homework: none of this works unless every signal uses the same service name and every log line contains the trace ID.");
	box(s, MX, 1.8, 2.4, 1.0, { fill: METRICS });
	T(s, "Metrics", MX, 1.9, 2.4, 0.45, { fontSize: 18, bold: true, color: C.background1, align: "center", valign: "middle" });
	T(s, "Mimir", MX, 2.35, 2.4, 0.32, { fontSize: 13, color: C.background1, align: "center" });
	box(s, 5.3, 1.8, 2.4, 1.0, { fill: TRACES });
	T(s, "Traces", 5.3, 1.9, 2.4, 0.45, { fontSize: 18, bold: true, color: C.background1, align: "center", valign: "middle" });
	T(s, "Tempo", 5.3, 2.35, 2.4, 0.32, { fontSize: 13, color: C.background1, align: "center" });
	box(s, 2.95, 4.5, 2.4, 1.0, { fill: LOGS });
	T(s, "Logs", 2.95, 4.6, 2.4, 0.45, { fontSize: 18, bold: true, color: C.background1, align: "center", valign: "middle" });
	T(s, "Loki", 2.95, 5.05, 2.4, 0.32, { fontSize: 13, color: C.background1, align: "center" });
	arrow(s, 3.0, 2.3, 5.3, 2.3, { width: 2.5, color: C.text2 });
	T(s, "1  exemplars", 3.0, 1.9, 2.3, 0.32, { fontSize: 14, bold: true, color: C.text2, align: "center" });
	arrow(s, 6.3, 2.8, 4.75, 4.5, { width: 2.5, color: C.text2, both: true });
	T(s, "2  trace to logs,\nand back", 5.75, 3.4, 2.1, 0.6, { fontSize: 14, bold: true, color: C.text2 });
	arrow(s, 1.9, 2.8, 3.5, 4.5, { width: 2.5, color: C.text2, both: true });
	T(s, "3  shared\nlabels", 0.95, 3.4, 1.5, 0.6, { fontSize: 14, bold: true, color: C.text2, align: "right" });
	box(s, 8.3, 1.65, 4.43, 3.95, { fill: C.accent2, transparency: 62 });
	badge(s, "FaLink", 8.55, 1.9, 0.6, C.text2);
	T(s, "What makes the links work", 9.3, 1.9, 3.3, 0.6, { fontSize: 18, bold: true, color: C.text2, valign: "middle" });
	T(s, bullets(["The same service name on every signal", "The trace ID written into every log line", "Clocks that agree across servers"]), 8.55, 2.75, 3.95, 2.6, { fontSize: 16, paraSpaceAfter: 10 });
	plain(s, "One click takes you from a spike on a graph, to the exact slow request, to the log line that explains it.");
}

d.startSection("One incident");
{
	const s = d.slide("Step 1, 20:05: an alert on Duration", 1.5, "Now the incident, in five steps. The tracker at the top shows where we are.\n\n20:05. Grafana Alerting fires. The rule watches the D of RED for the checkout service: 95th-percentile duration above two seconds for five minutes. The alert goes to the on-call phone and the team chat.\n\nNote what the alert is about: something the customer feels. Not CPU.");
	stepper(s, 0);
	box(s, MX, 2.25, 6.6, 3.35, { fill: C.background1, line: C.accent1, lineWidth: 2 });
	chip(s, "FIRING", MX + 0.3, 2.5, 1.2, 0.4, C.accent1, { fontSize: 13 });
	T(s, "Checkout is slow", MX + 1.7, 2.5, 4.6, 0.4, { fontSize: 22, bold: true, color: C.text2, valign: "middle" });
	[["FaClock", "p95 duration is 2.8 s (limit 2 s) for 5 minutes"], ["FaCubes", "Service: checkout-api"], ["FaBell", "Sent to the on-call phone and the team chat"]].forEach(([ic, t], i) => {
		badge(s, ic, MX + 0.3, 3.15 + i * 0.52, 0.38, C.accent6);
		T(s, t, MX + 0.85, 3.15 + i * 0.52, 5.5, 0.38, { fontSize: 15, valign: "middle" });
	});
	code(s, MX + 0.3, 4.75, 6.0, 0.65, ["histogram_quantile(0.95, ...) > 2   for: 5m"], { fontSize: 13 });
	card(s, 7.5, 2.25, 5.23, 3.35, { icon: "FaLightbulb", tone: C.accent5, title: "Why alert on RED and not on CPU?", titleH: 0.4, body: "CPU at 90 % may be perfectly fine. A slow checkout never is.\n\nAlert on what the customer feels, then use the other signals to find the cause.", bodySize: 16 });
	plain(s, "The alert describes a customer problem in one sentence. Anyone on the team can understand it.");
}
{
	const s = d.slide("Step 2, 20:07: the RED dashboard", 1.5, "20:07. The engineer opens the RED dashboard for checkout. Three panels, all read from Mimir. The numbers are invented for this talk.\n\nRate jumped at 19:55 when the sale opened. That is expected: it is the sale. Errors and Duration started climbing at the same moment, and those are not expected.\n\nSo in ten seconds we know: the site is not down, traffic is as planned, and customers are waiting and failing. We do not yet know why.");
	stepper(s, 1);
	const labels = ["19:40", "19:45", "19:50", "19:55", "20:00", "20:05"];
	const w = (CW - 0.6) / 3;
	[["Rate: requests per second", [40, 42, 45, 600, 790, 800], HEX.accent4, 1000], ["Errors: % of requests", [0.1, 0.1, 0.1, 0.9, 3.5, 4.2], HEX.accent1, 5], ["Duration: p95 in seconds", [0.3, 0.3, 0.3, 1.4, 2.6, 2.8], HEX.accent5, 3]].forEach(([title, values, color, max], i) => {
		const x = MX + i * (w + 0.3);
		box(s, x, 2.2, w, 3.45, { fill: C.background1, line: "E6D9E1" });
		lineChart(s, x + 0.05, 2.25, w - 0.1, 3.35, { title, labels, max, series: [{ name: title, values, color }] });
	});
	plain(s, "Rate is high, but that is the sale we planned. Errors and Duration are the problem, and they started together.");
}
{
	const s = d.slide("Step 3, 20:10: one click to the trace", 1.5, "20:10. On the Duration panel there are small dots: exemplars. Each is one real request. The engineer clicks a slow one and Tempo opens its trace.\n\nRead the picture as a timeline, left to right. The top bar is the whole checkout request: 2.9 seconds. Below it are the calls it made. Cart: 40 milliseconds. Payment: 180 milliseconds. Inventory: 2.6 seconds, and inside it one database query takes 2.5 seconds.\n\nSo it is not payment, not the network, not the cloud. It is one query in one service.");
	stepper(s, 2);
	const x0 = 4.3;
	const scale = 8.0 / 2.9;
	[0, 1, 2].forEach((t) => {
		T(s, `${t} s`, x0 + t * scale - 0.3, 2.15, 0.6, 0.25, { fontSize: 11, color: C.accent6, align: "center" });
		arrow(s, x0 + t * scale, 2.42, x0 + t * scale, 5.25, { noHead: true, width: 0.75, color: "E6D9E1" });
	});
	[["checkout-api", "POST /checkout", 0, 2.9, "2.9 s", C.accent6, 0], ["cart-service", "get cart", 0.02, 0.04, "40 ms", TRACES, 1], ["payment-service", "authorise", 0.07, 0.18, "180 ms", TRACES, 1], ["inventory-service", "reserve stock", 0.26, 2.6, "2.6 s", C.accent5, 1], ["database", "SELECT stock ...", 0.3, 2.5, "2.5 s", C.accent1, 2]].forEach(([svc, op, start, len, label, tone, depth], i) => {
		const y = 2.5 + i * 0.56;
		T(s, svc, MX + depth * 0.25, y, 2.2, 0.38, { fontSize: 14, bold: true, color: C.text2, valign: "middle" });
		T(s, op, 2.75, y, 1.5, 0.38, { fontSize: 12, color: C.accent6, valign: "middle" });
		const bw = Math.max(len * scale, 0.1);
		box(s, x0 + start * scale, y + 0.02, bw, 0.34, { fill: tone, radius: 0.03 });
		if (bw > 1.5) T(s, label, x0 + start * scale + 0.12, y + 0.02, 1.2, 0.34, { fontSize: 13, bold: true, color: C.background1, valign: "middle" });
		else T(s, label, x0 + start * scale + bw + 0.1, y + 0.02, 1.2, 0.34, { fontSize: 13, bold: true, color: C.text2, valign: "middle" });
	});
	T(s, "trace_id 4bf92f35  ·  opened from an exemplar on the Duration panel", MX, 5.32, CW, 0.3, { fontSize: 12, fontFace: MONO, color: C.accent6 });
	plain(s, "Of 2.9 seconds, 2.5 are spent in one database query inside the inventory service. Everything else is fast.");
}
{
	const s = d.slide("Step 4, 20:13: from the trace to the logs", 1.5, "20:13. The trace says where. The logs say why. From the slow span the engineer clicks 'Logs for this span', and Grafana opens Loki already filtered: the inventory service, that time window, that trace ID. The first line is the LogQL query Grafana wrote for us.\n\nFour log lines. The second one is the answer: a full scan on the flash_sale_items table. That table was created last week for the sale and nobody added an index. Each stock check reads 480,000 rows to return one.\n\nNo server was logged into. Nothing was searched by hand.");
	stepper(s, 3);
	code(s, MX, 2.25, 7.6, 2.3, [{ t: '{service_name="inventory-service"} | trace_id="4bf92f35"', dim: true }, " ", "20:05:11 WARN  slow query 2512 ms: SELECT stock", { t: "20:05:11 WARN  plan: full scan on flash_sale_items", hl: true }, "20:05:11 INFO  rows examined 480000, returned 1", "20:05:12 ERROR lock wait timeout, request aborted"], { fontSize: 15 });
	card(s, MX, 4.7, 7.6, 0.9, { icon: "FaLink", side: true, tone: TRACES, title: "Trace to logs wrote that first line for us", titleSize: 16 });
	card(s, 8.5, 2.25, 4.23, 3.35, { icon: "FaSearch", tone: C.accent1, title: "Root cause", titleH: 0.35, body: "The new flash-sale table has no index. Every stock check reads 480,000 rows to return one.\n\nThe fix: add the missing index.", bodySize: 16 });
	plain(s, "The log line says what the graph and the trace could not: why the query is slow.");
}
{
	const s = d.slide("Step 5, 20:20: fix, then watch RED recover", 1.5, "20:20. The engineer adds the missing index. The same Duration panel that raised the alarm now confirms the fix: p95 falls from 2.9 seconds back to 0.3.\n\nFifteen minutes from alert to fix, and three clicks from graph to trace to log line.\n\nBusiness point: time to repair is a number the business can track. Ask what an hour of slow checkout on 11.11 costs, and compare it with fifteen minutes.");
	stepper(s, 4);
	box(s, MX, 2.2, 7.3, 3.45, { fill: C.background1, line: "E6D9E1" });
	lineChart(s, MX + 0.05, 2.25, 7.2, 3.35, { title: "Duration: p95 in seconds (index added at 20:20)", labels: ["19:50", "19:55", "20:00", "20:05", "20:10", "20:15", "20:20", "20:25", "20:30"], max: 3, series: [{ name: "p95", values: [0.3, 1.4, 2.6, 2.8, 2.9, 2.9, 0.6, 0.3, 0.3], color: HEX.accent5 }] });
	[["15 min", "from alert to fix"], ["3 clicks", "graph, trace, log line"], ["1 index", "was the whole fix"]].forEach(([n, l], i) => {
		const y = 2.2 + i * 1.18;
		box(s, 8.2, y, 4.53, 1.05);
		T(s, n, 8.45, y, 2.1, 1.05, { fontSize: 30, bold: true, color: C.accent1, valign: "middle" });
		T(s, l, 10.55, y, 2.05, 1.05, { fontSize: 15, valign: "middle" });
	});
	plain(s, "Time to repair is a business number. Linked signals turn hours of searching into minutes.");
}

d.startSection("And beyond");
{
	const s = d.slide("What changed in 2026", 1.5, "News for the band, checked on 1 December 2026.\n\nGrafana 13 launched at GrafanaCON in April 2026, with faster dashboards and Grafana Advisor, which runs health checks on your own Grafana. At the same event Grafana Labs showed a new Loki architecture that uses Kafka as its durability layer, built for much larger log volumes.\n\nTempo 3.0 made TraceQL metrics generally available, so RED can come straight from stored traces. Mimir 3.0 (November 2025) separated the read and write paths and made the new Mimir Query Engine the default.\n\nBeyla was donated to OpenTelemetry in 2025 as OpenTelemetry eBPF Instrumentation, OBI, which reached version 1.0 in 2026. Beyla is now Grafana's distribution of OBI.\n\nGrafana Assistant, an AI helper inside Grafana, has been generally available in Grafana Cloud since October 2025; since April 2026 it is in free public preview for self-managed Grafana.\n\nTie it to the tagline: Not Only AI. An assistant can only reason over the signals, labels and trace IDs you collected.");
	[
		["FaChartBar", C.accent1, "Grafana 13 (April 2026)", "Faster dashboards, plus Grafana Advisor to check the health of your setup."],
		["FaFileAlt", LOGS, "Loki: a new architecture", "Uses Kafka to keep incoming logs safe, built for much larger scale."],
		["FaProjectDiagram", TRACES, "Tempo 3.0", "TraceQL metrics are generally available: RED straight from stored traces."],
		["FaDatabase", METRICS, "Mimir 3.0 (November 2025)", "Separate read and write paths, and a new, faster query engine."],
		["FaCodeBranch", C.text2, "OBI 1.0", "Beyla was donated to OpenTelemetry as OBI, which reached version 1.0."],
		["FaRobot", C.accent5, "Grafana Assistant", "AI helper. Generally available in Grafana Cloud; free preview for self-managed."],
	].forEach(([ic, tone, t, b], i) => card(s, MX + (i % 2) * (5.915 + 0.3), 1.6 + Math.floor(i / 2) * 1.4, 5.915, 1.25, { icon: ic, side: true, tone, title: t, titleSize: 17, titleH: 0.32, body: b, bodySize: 15 }));
	plain(s, "Not only AI: an assistant is only as good as the signals, labels and trace IDs you give it.");
}
{
	const s = d.slide("And beyond: the rest of the family", 1.5, "The 'and Beyond' in the title. Six names you will meet next, one sentence each.\n\nOpenTelemetry is not a Grafana product. It is a vendor-neutral standard, and it is the reason your instrumentation is not locked to any one backend.\n\nPyroscope adds a fourth signal, profiles: which function is using the CPU or memory. k6 is for testing before the big day. Beyla instruments an application automatically from outside, using a Linux kernel feature called eBPF; its core now lives in OpenTelemetry as OBI. Grafana Cloud is the same stack run for you.");
	[
		["FaPlug", C.text2, "OpenTelemetry", "The open standard for producing all three signals. Works with any backend."],
		["FaStream", C.accent6, "Alloy", "The collector: receives signals and passes them to the right store."],
		["FaFire", C.accent1, "Pyroscope", "Profiles: which code burns the CPU. Often called the fourth signal."],
		["FaTachometerAlt", C.accent5, "k6", "Load testing. Rehearse 11.11 before it happens."],
		["FaTools", TRACES, "Beyla and OBI", "Automatic instrumentation using eBPF. Now part of OpenTelemetry as OBI."],
		["FaCloud", METRICS, "Grafana Cloud", "The same stack run for you as a managed service, with a free tier."],
	].forEach(([ic, tone, t, b], i) => card(s, MX + (i % 2) * (5.915 + 0.3), 1.6 + Math.floor(i / 2) * 1.4, 5.915, 1.25, { icon: ic, side: true, tone, title: t, titleSize: 17, titleH: 0.32, body: b, bodySize: 15 }));
	plain(s, "Start with the four letters. Add a family member only when you have the question it answers.");
}
{
	const s = d.slide("Try it this weekend", 1.5, "One command starts the whole stack on a laptop. The grafana/otel-lgtm image is made for learning and development, not for production. It bundles an OpenTelemetry collector, Prometheus, Loki, Tempo, Pyroscope and Grafana; Prometheus stands in for Mimir and behaves the same for our purposes.\n\nPort 3000 is Grafana. Ports 4317 and 4318 receive OpenTelemetry data.\n\nFor business attendees, the homework is one question to your team: what is our RED for checkout?");
	[["Run one container", "The whole stack on your laptop."], ["Send signals from one app", "Add OpenTelemetry to a service you know."], ["Build a RED dashboard", "Three panels: Rate, Errors, Duration."], ["Add one alert on Duration", "On what the customer feels."]].forEach(([t, b], i) => {
		const y = 1.65 + i * 1.0;
		circle(s, MX, y, 0.7, i === 0 ? C.accent1 : C.text2, { text: String(i + 1), fontSize: 22 });
		T(s, t, MX + 0.95, y - 0.02, 4.9, 0.38, { fontSize: 19, bold: true, color: C.text2 });
		T(s, b, MX + 0.95, y + 0.37, 4.9, 0.35, { fontSize: 15 });
	});
	code(s, 6.7, 1.65, 6.03, 2.3, [{ t: "# step 1", dim: true }, "docker run -p 3000:3000 \\", "  -p 4317:4317 -p 4318:4318 \\", { t: "  grafana/otel-lgtm", hl: true }, " ", { t: "# then open http://localhost:3000", dim: true }]);
	card(s, 6.7, 4.15, 6.03, 1.45, { icon: "FaStore", side: true, tone: C.accent3, title: "Not a developer?", titleH: 0.32, body: "Ask your team one question on Monday: what is our RED for checkout?", bodySize: 15 });
	plain(s, "One container, one app, three panels, one alert. That is a working observability setup.");
}
{
	const s = d.slide("Take this home", 1, "Three sentences to remember and three mistakes to avoid. This was the last Session, so thank the audience for staying. Then the final Challenge of the day.");
	[["Three signals, three questions", "Metrics: how much. Logs: what happened. Traces: where."], ["RED is the customer's view", "Rate, Errors, Duration for every service. Alert on these."], ["The links are the value", "Graph to trace to log line, in three clicks."]].forEach(([t, b], i) => {
		const y = 1.7 + i * 1.32;
		circle(s, MX, y, 0.8, C.text2, { text: String(i + 1), fontSize: 26 });
		T(s, t, MX + 1.05, y - 0.02, 6.3, 0.42, { fontSize: 21, bold: true, color: C.text2 });
		T(s, b, MX + 1.05, y + 0.42, 6.3, 0.6, { fontSize: 16 });
	});
	box(s, 8.3, 1.65, 4.43, 3.95, { fill: C.accent2, transparency: 62 });
	badge(s, "FaExclamationTriangle", 8.55, 1.9, 0.6, C.accent5);
	T(s, "Three mistakes to avoid", 9.3, 1.9, 3.3, 0.6, { fontSize: 18, bold: true, color: C.text2, valign: "middle" });
	T(s, bullets(["Alerting on CPU instead of customer pain", "Logs without a trace ID", "Dashboards that nobody looks at"]), 8.55, 2.75, 3.95, 2.6, { fontSize: 16, paraSpaceAfter: 10 });
	plain(s, "Kad Doi remembered its customers, survived the sale and fixed checkout in 15 minutes. Not only AI.");
}

d.startSection("Challenge");
d.divider("Challenge time", "10 questions  ·  about 10 minutes  ·  every answer was on a slide", "Explain the rules in 20 seconds: one question per slide, four choices, the answer follows immediately. Four easy, four medium, two scenarios. Participants with the HTML version can tap their answers and see their own score.\n\nIf the Session is running late, skip questions 5 to 8 and keep the two scenarios.");
d.quizzes(QUIZ);

d.startSection("Closing");
d.closing("Thank you", "Questions are welcome now, or find me at the closing.\nlinkedin.com/in/pitichampeethong", "Open Q&A, about 10 minutes. Likely questions: How is this different from Prometheus plus ELK? Does it work with my cloud provider's monitoring? Is Grafana Assistant worth it? How much does it cost to run? Do I need Kubernetes?\n\nNext: Redeem, Lucky Draw and Closing at 16:05.");

d.save();
