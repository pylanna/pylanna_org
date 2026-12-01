(() => {
	const { $, $$, lineChart, reduced } = window.Deck;
	const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
	const redraws = [];

	// Incident tracker on the five step slides
	const STEPS = [["20:05", "Alert"], ["20:07", "Dashboard"], ["20:10", "Trace"], ["20:13", "Logs"], ["20:20", "Fixed"]];
	$$(".incident").forEach((box) => {
		const now = +box.dataset.now;
		STEPS.forEach(([time, t], i) => {
			const b = document.createElement("button");
			b.type = "button";
			b.innerHTML = `<span class="hide-sm">${time} </span>${t}`;
			b.dataset.goto = "g-s" + (i + 1);
			b.className = i === now ? "now" : i < now ? "done" : "";
			if (i === now) b.setAttribute("aria-current", "step");
			box.append(b);
		});
	});

	// RED simulator (illustrative)
	const v = $("#sim-v");
	const k = $("#sim-k");
	function sim() {
		const visitors = +v.value;
		const slow = +k.value;
		const p95 = 0.3 + slow * 0.026 + Math.max(0, (visitors - 600) / 400) * 0.3;
		const err = 0.1 + Math.max(0, p95 - 1) * 1.8;
		$("#sim-v-n").textContent = visitors;
		$("#sim-k-n").textContent = slow === 0 ? "none" : slow < 40 ? "a little" : slow < 75 ? "a lot" : "severe";
		$("#v-r").textContent = visitors + "/s";
		$("#v-e").textContent = err.toFixed(1) + " %";
		$("#v-d").textContent = p95.toFixed(1) + " s";
		$("#s-e").className = "stat " + (err >= 1 ? "bad" : "ok");
		$("#s-d").className = "stat " + (p95 > 2 ? "bad" : p95 > 1 ? "" : "ok");
		const a = $("#alert");
		if (p95 > 2) {
			a.className = "alert firing";
			a.textContent = `FIRING: Checkout is slow. p95 is ${p95.toFixed(1)} s, above the 2 s limit.`;
		} else {
			a.className = "alert okay";
			a.textContent = "No alert. Customers are getting fast answers.";
		}
		$("#sim-note").textContent = visitors >= 600 && slow === 0 ? "Twenty times the traffic and still healthy: autoscaling is doing its job. Rate went up, nothing else did." : slow > 0 ? "Slowness raises Duration first, then Errors follow as requests time out." : "A quiet evening: all three numbers are calm.";
	}
	[v, k].forEach((r) => r.addEventListener("input", sim));
	$$("[data-preset]").forEach((b) =>
		b.addEventListener("click", () => {
			const [pv, pk] = b.dataset.preset.split(",");
			v.value = pv;
			k.value = pk;
			sim();
		}),
	);
	sim();

	// p95 against the average: 20 customers
	const base = [0.22, 0.25, 0.27, 0.24, 0.3, 0.26, 0.29, 0.31, 0.23, 0.28, 0.33, 0.26, 0.3, 0.35, 0.27, 0.32, 0.29, 0.36, 0.34, 0.38];
	const slowR = $("#slow");
	function p95() {
		const n = +slowR.value;
		const waits = base.map((w, i) => (i >= 20 - n ? 3.0 : w));
		const avg = waits.reduce((a, b) => a + b, 0) / 20;
		const p = [...waits].sort((a, b) => a - b)[18];
		$("#slow-n").textContent = n;
		$("#avg").textContent = avg.toFixed(2) + " s";
		$("#p95").textContent = p.toFixed(2) + " s";
		$("#s-p95").className = "stat " + (p > 1 ? "bad" : "ok");
		$("#p95-msg").textContent = n === 0 ? "Everyone is fast. Average and p95 agree." : n === 1 ? "One slow customer in 20 is exactly the top 5 %, so p95 just misses it. p99 would catch it." : `The average says ${avg.toFixed(1)} s, which sounds fine. p95 says ${p.toFixed(1)} s: ${n} of 20 customers waited that long.`;
		const W = 480;
		const H = 220;
		const L = 36;
		const T = 10;
		const B = 22;
		const ph = H - T - B;
		const bw = (W - L - 10) / 20;
		const y = (s) => T + ph - (s / 3.2) * ph;
		let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Wait time of 20 customers">`;
		[0, 1, 2, 3].forEach((t) => (s += `<line class="grid" x1="${L}" x2="${W - 10}" y1="${y(t)}" y2="${y(t)}"/><text x="${L - 6}" y="${y(t) + 4}" text-anchor="end">${t} s</text>`));
		waits.forEach((w, i) => (s += `<rect x="${L + i * bw + 2}" y="${y(w)}" width="${bw - 4}" height="${y(0) - y(w)}" rx="2" style="fill:${w > 1 ? css("--bad") : css("--teal")}"/>`));
		s += `<line x1="${L}" x2="${W - 10}" y1="${y(avg)}" y2="${y(avg)}" style="stroke:${css("--blue")}" stroke-width="2.5" stroke-dasharray="7 5"/><text class="lbl" x="${L + 4}" y="${y(avg) - 6}">average</text>`;
		s += `<line x1="${L}" x2="${W - 10}" y1="${y(p)}" y2="${y(p)}" style="stroke:${css("--orange")}" stroke-width="2.5"/><text class="lbl" x="${W - 14}" y="${y(p) - 6}" text-anchor="end">p95</text>`;
		$("#p95-chart").innerHTML = s + `<text x="${L}" y="${H - 6}">customer 1</text><text x="${W - 10}" y="${H - 6}" text-anchor="end">customer 20</text></svg>`;
	}
	slowR.addEventListener("input", p95);
	redraws.push(p95);
	p95();

	// Step 2: RED dashboard
	const labels = ["19:40", "19:45", "19:50", "19:55", "20:00", "20:05"];
	function dash() {
		lineChart($("#d-r"), { title: "Rate", labels, max: 1000, w: 360, h: 210, yfmt: (x) => x, series: [{ values: [40, 42, 45, 600, 790, 800], color: css("--blue") }] });
		lineChart($("#d-e"), { title: "Errors", labels, max: 5, w: 360, h: 210, yfmt: (x) => x + "%", series: [{ values: [0.1, 0.1, 0.1, 0.9, 3.5, 4.2], color: css("--berry") }] });
		lineChart($("#d-d"), { title: "Duration", labels, max: 3, w: 360, h: 210, yfmt: (x) => x + "s", series: [{ values: [0.3, 0.3, 0.3, 1.4, 2.6, 2.8], color: css("--orange") }], marks: [{ i: 5, v: 2.8, color: css("--fg") }] });
	}
	redraws.push(dash);
	dash();

	// Step 3: trace waterfall
	const spans = [
		["checkout-api", "POST /checkout", 0, 2.9, "gray", "The whole request the customer waited for."],
		["cart-service", "get cart", 0.02, 0.04, "teal", "Fast. Reading the cart from the cache."],
		["payment-service", "authorise", 0.07, 0.18, "teal", "Normal for a card payment. Not the problem."],
		["inventory-service", "reserve stock", 0.26, 2.6, "orange", "Most of the time is spent here. Look inside it."],
		["database", "SELECT stock ...", 0.3, 2.5, "berry", "One query takes 2.5 seconds. This is the cause. Next: its logs."],
	];
	const wf = $("#wf");
	const detail = $("#span-detail");
	const fmt = (s) => (s < 1 ? Math.round(s * 1000) + " ms" : s.toFixed(1) + " s");
	function pick(i) {
		const [svc, op, , len, , msg] = spans[i];
		$$(".span", wf).forEach((b, j) => b.setAttribute("aria-pressed", j === i));
		detail.innerHTML = "";
		const h = document.createElement("h3");
		h.textContent = `${svc} · ${op} · ${fmt(len)}`;
		const p = document.createElement("p");
		p.textContent = msg;
		detail.append(h, p);
	}
	spans.forEach(([svc, op, start, len, c], i) => {
		const name = document.createElement("div");
		name.className = "svc";
		name.style.paddingLeft = (i === 0 ? 0 : i === 4 ? 1.6 : 0.8) + "rem";
		name.innerHTML = `${svc}<small>${op}</small>`;
		const lane = document.createElement("div");
		lane.className = "lane";
		const b = document.createElement("button");
		b.type = "button";
		b.className = "span";
		b.style.setProperty("--c", css("--" + c));
		b.style.left = (start / 2.9) * 100 + "%";
		b.style.width = (len / 2.9) * 100 + "%";
		const big = len / 2.9 > 0.25;
		b.innerHTML = big ? fmt(len) : `<span class="out">${fmt(len)}</span>`;
		b.setAttribute("aria-label", `${svc}, ${op}, ${fmt(len)}`);
		b.addEventListener("click", () => pick(i));
		lane.append(b);
		wf.append(name, lane);
	});
	pick(4);

	// Step 5: replay the fix
	const fixLabels = ["19:50", "19:55", "20:00", "20:05", "20:10", "20:15", "20:20", "20:25", "20:30"];
	const fixVals = [0.3, 1.4, 2.6, 2.8, 2.9, 2.9, 0.6, 0.3, 0.3];
	let shown = fixVals.length;
	let timer = null;
	function fix() {
		lineChart($("#fix-chart"), { title: "Duration p95", labels: fixLabels, max: 3, yfmt: (x) => x + "s", bands: [{ from: 3, to: 6, color: css("--bad") }], series: [{ values: fixVals.map((x, i) => (i < shown ? x : null)), color: css("--orange") }] });
	}
	$("#replay").addEventListener("click", () => {
		clearInterval(timer);
		if (reduced) {
			shown = fixVals.length;
			return fix();
		}
		shown = 1;
		fix();
		timer = setInterval(() => {
			shown++;
			fix();
			if (shown >= fixVals.length) clearInterval(timer);
		}, 450);
	});
	redraws.push(fix);
	fix();

	matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => redraws.forEach((f) => f()));
})();
