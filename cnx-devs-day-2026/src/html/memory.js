(() => {
	const { $ } = window.Deck;

	// Subset: document size against the 16 MB limit
	const range = $("#orders-range");
	const LIMIT_KB = 16 * 1024;
	const fmt = (kb) => (kb >= 1024 ? (kb / 1024).toFixed(1) + " MB" : (kb < 10 ? kb.toFixed(1) : Math.round(kb).toLocaleString("en-US")) + " KB");
	function subset() {
		const n = +range.value;
		const before = 2 + n * 0.3;
		const after = 2 + Math.min(n, 5) * 0.3;
		$("#orders-n").textContent = n.toLocaleString("en-US");
		$("#size-before").textContent = fmt(before);
		$("#size-after").textContent = fmt(after);
		$("#bar-before").style.width = Math.min(100, (before / LIMIT_KB) * 100) + "%";
		$("#bar-after").style.width = Math.max(0.6, (after / LIMIT_KB) * 100) + "%";
		const msg = $("#subset-msg");
		if (before > LIMIT_KB) {
			msg.textContent = "Over the 16 MB limit: MongoDB refuses to save this document. With Subset it stays tiny.";
			msg.className = "small t-bad";
		} else {
			msg.textContent = `Every message reads ${fmt(before)} with everything embedded, or ${fmt(after)} with Subset.`;
			msg.className = "small";
		}
	}
	range.addEventListener("input", subset);
	subset();

	// Meaning map: a two-dimensional picture of embeddings (illustrative positions)
	const pts = [
		["dark roast", 70, 70, "teal"],
		["strong coffee", 120, 112, "teal"],
		["espresso beans", 52, 160, "teal"],
		["Doi Chang 500 g", 150, 48, "teal"],
		["gift basket", 330, 52, "orange"],
		["bamboo cup", 382, 98, "orange"],
		["present for mum", 300, 120, "orange"],
		["refund", 300, 205, "berry"],
		["broken grinder", 345, 248, "berry"],
		["late delivery", 250, 252, "berry"],
	];
	const queries = [
		["I want something strong", 30, 110],
		["A gift for my mother", 260, 85],
		["My grinder does not work", 318, 228],
	];
	const box = $("#mm-svg");
	const out = $("#mm-out");
	function draw(q) {
		let s = '<svg viewBox="0 0 480 290" role="img" aria-label="Meaning map">';
		let near = [];
		if (q) {
			near = pts.map((p) => [p, Math.hypot(p[1] - q[1], p[2] - q[2])]).sort((a, b) => a[1] - b[1]).slice(0, 3);
			near.forEach(([p]) => (s += `<line x1="${q[1]}" y1="${q[2]}" x2="${p[1]}" y2="${p[2]}" style="stroke:var(--gold)" stroke-width="2.5" stroke-dasharray="5 4"/>`));
		}
		pts.forEach(([t, x, y, c]) => {
			const hit = near.some(([p]) => p[0] === t);
			s += `<circle cx="${x}" cy="${y}" r="${hit ? 9 : 7}" style="fill:var(--${c})"/><text class="lbl" x="${x + 13}" y="${y + 4}"${hit ? ' font-weight="700"' : ""}>${t}</text>`;
		});
		if (q) s += `<rect x="${q[1] - 9}" y="${q[2] - 9}" width="18" height="18" rx="3" transform="rotate(45 ${q[1]} ${q[2]})" style="fill:var(--wine);stroke:var(--gold)" stroke-width="2"/>`;
		box.innerHTML = s + "</svg>";
		if (q) out.textContent = `Closest memories to "${q[0]}": ${near.map(([p]) => p[0]).join(", ")}.`;
	}
	const qbox = $("#mm-q");
	queries.forEach((q) => {
		const b = document.createElement("button");
		b.type = "button";
		b.className = "tab";
		b.textContent = `"${q[0]}"`;
		b.addEventListener("click", () => {
			qbox.querySelectorAll("button").forEach((x) => x.setAttribute("aria-selected", x === b));
			draw(q);
		});
		qbox.append(b);
	});
	qbox.firstChild.click();
})();
