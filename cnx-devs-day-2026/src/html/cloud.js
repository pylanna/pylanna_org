(() => {
	const { $, lineChart } = window.Deck;
	const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

	// Flash sale: fixed server size against 11.11 demand (illustrative, a normal evening = 1)
	const labels = ["18:00", "19:00", "20:00", "21:00", "22:00", "23:00", "24:00"];
	const visitors = [1, 2, 14, 20, 16, 6, 1.5];
	const autoscale = [2, 3, 16, 22, 18, 8, 3];
	const size = $("#size");
	function sale() {
		const s = +size.value;
		$("#size-n").textContent = s;
		const down = visitors.filter((v) => v > s).length;
		const idle = Math.round((1 - 1.006 / s) * 100);
		$("#down").textContent = down;
		$("#idle").textContent = idle + " %";
		$("#st-down").className = "stat " + (down ? "bad" : "ok");
		$("#st-idle").className = "stat " + (idle > 60 ? "bad" : "ok");
		lineChart($("#sale-chart"), {
			title: "Traffic on 11.11",
			labels,
			max: 24,
			yfmt: (v) => v + "×",
			series: [
				{ values: autoscale, color: css("--teal"), width: 2.5, noDots: true, dash: true },
				{ values: labels.map(() => s), color: css("--gray"), noDots: true },
				{ values: visitors, color: css("--berry") },
			],
			marks: visitors.map((v, i) => ({ i, v })).filter((m) => m.v > s).map((m) => ({ ...m, color: css("--bad") })),
		});
	}
	size.addEventListener("input", sale);
	sale();
	matchMedia("(prefers-color-scheme: dark)").addEventListener("change", sale);

	// 3-2-1 backup rule
	const boxes = ["#r3", "#r2", "#r1"].map((id) => $(id));
	function rule() {
		const n = boxes.filter((b) => b.checked).length;
		const out = $("#r-out");
		out.textContent = n === 3 ? "Passes 3-2-1. A fire, a failed disk or ransomware will not take everything." : n === 0 ? "Tick what your backup does today." : `${n} of 3. One bad day could still take your data: add the missing ${3 - n === 1 ? "step" : "steps"}.`;
		out.className = "small " + (n === 3 ? "t-teal" : n ? "t-bad" : "muted");
	}
	boxes.forEach((b) => b.addEventListener("change", rule));
	rule();
})();
