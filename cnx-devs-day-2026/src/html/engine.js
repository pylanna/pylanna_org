(() => {
	const D = window.DECK;
	const $ = (s, r = document) => r.querySelector(s);
	const $$ = (s, r = document) => [...r.querySelectorAll(s)];
	const store = {
		get(k) {
			try {
				return JSON.parse(localStorage.getItem(k));
			} catch (e) {
				return null;
			}
		},
		set(k, v) {
			try {
				localStorage.setItem(k, JSON.stringify(v));
			} catch (e) {}
		},
	};
	const reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

	// ---------- slides and navigation ----------
	const slides = $$(".slide");
	const stage = $(".stage");
	let sec = "";
	slides.forEach((s) => {
		if (s.dataset.section) sec = s.dataset.section;
		else s.dataset.section = sec;
	});
	let cur = 0;
	function go(i, opts = {}) {
		i = Math.max(0, Math.min(slides.length - 1, i));
		slides.forEach((s, k) => (s.hidden = k !== i));
		cur = i;
		stage.scrollTop = 0;
		hideTip();
		$("#count").textContent = `${cur + 1} / ${slides.length}`;
		$("#bar").style.width = (cur / (slides.length - 1)) * 100 + "%";
		$("#prev").disabled = cur === 0;
		$("#next").disabled = cur === slides.length - 1;
		const h = "#slide-" + (cur + 1);
		if (!opts.fromHash && location.hash !== h) {
			try {
				history.replaceState(null, "", h);
			} catch (e) {
				location.hash = h;
			}
		}
		document.dispatchEvent(new CustomEvent("deck:slide", { detail: slides[cur] }));
	}
	const indexOf = (id) => slides.findIndex((s) => s.id === id);
	function fromHash() {
		const m = /^#slide-(\d+)$/.exec(location.hash);
		return m ? +m[1] - 1 : null;
	}
	window.addEventListener("hashchange", () => {
		const i = fromHash();
		if (i !== null && i !== cur) go(i, { fromHash: true });
	});
	$("#prev").addEventListener("click", () => go(cur - 1));
	$("#next").addEventListener("click", () => go(cur + 1));
	document.addEventListener("keydown", (e) => {
		if (e.altKey || e.ctrlKey || e.metaKey) return;
		if (e.target.closest("input, textarea, select, [contenteditable]") || $("dialog[open]")) return;
		if (e.key === "ArrowRight" || e.key === "PageDown" || (e.key === " " && !e.target.closest("button"))) {
			e.preventDefault();
			go(cur + 1);
		} else if (e.key === "ArrowLeft" || e.key === "PageUp") {
			e.preventDefault();
			go(cur - 1);
		} else if (e.key === "Home") go(0);
		else if (e.key === "End") go(slides.length - 1);
		else if (e.key === "Escape") hideTip();
	});
	let sx = null;
	let sy = 0;
	stage.addEventListener(
		"touchstart",
		(e) => {
			if (e.touches.length !== 1 || e.target.closest("input, .noswipe, .tscroll, pre")) {
				sx = null;
				return;
			}
			sx = e.touches[0].clientX;
			sy = e.touches[0].clientY;
		},
		{ passive: true },
	);
	stage.addEventListener(
		"touchend",
		(e) => {
			if (sx === null) return;
			const t = e.changedTouches[0];
			const dx = t.clientX - sx;
			const dy = t.clientY - sy;
			sx = null;
			if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6) go(cur + (dx < 0 ? 1 : -1));
		},
		{ passive: true },
	);
	stage.addEventListener("scroll", () => hideTip(), { passive: true });
	document.addEventListener("click", (e) => {
		const g = e.target.closest("[data-goto]");
		if (g) {
			const i = indexOf(g.dataset.goto);
			if (i >= 0) go(i);
		}
	});

	// ---------- contents ----------
	const toc = $("#toc");
	const list = $("#toc-list");
	let last = null;
	slides.forEach((s, i) => {
		if (s.dataset.section !== last) {
			last = s.dataset.section;
			const h = document.createElement("li");
			h.className = "toc-sec";
			h.textContent = last;
			list.append(h);
		}
		const li = document.createElement("li");
		const b = document.createElement("button");
		b.type = "button";
		const n = document.createElement("span");
		n.className = "n";
		n.textContent = i + 1;
		const t = document.createElement("span");
		t.textContent = s.dataset.title || ($("h2", s) || {}).textContent || "Slide";
		b.append(n, t);
		b.addEventListener("click", () => {
			toc.close();
			go(i);
		});
		li.append(b);
		list.append(li);
	});
	$("#toc-btn").addEventListener("click", () => {
		$$("button", list).forEach((b, i) => b.setAttribute("aria-current", i === cur));
		toc.showModal();
		const c = $('button[aria-current="true"]', list);
		if (c) c.scrollIntoView({ block: "center" });
	});
	$("#toc-close").addEventListener("click", () => toc.close());
	toc.addEventListener("click", (e) => {
		if (e.target === toc) toc.close();
	});

	// ---------- glossary tips ----------
	const tip = $("#tip");
	let tipFor = null;
	function hideTip() {
		tip.hidden = true;
		tipFor = null;
	}
	function showTip(el) {
		tip.textContent = el.dataset.def;
		tip.hidden = false;
		const r = el.getBoundingClientRect();
		const tw = tip.offsetWidth;
		const th = tip.offsetHeight;
		const x = Math.min(Math.max(8, r.left + r.width / 2 - tw / 2), innerWidth - tw - 8);
		let y = r.bottom + 8;
		if (y + th > innerHeight - 8) y = r.top - th - 8;
		tip.style.left = x + "px";
		tip.style.top = Math.max(8, y) + "px";
		tipFor = el;
	}
	$$(".term").forEach((t) => {
		t.tabIndex = 0;
		t.setAttribute("role", "button");
		t.setAttribute("aria-label", t.textContent + ": " + t.dataset.def);
		t.addEventListener("focus", () => showTip(t));
		t.addEventListener("blur", () => tipFor === t && hideTip());
	});
	document.addEventListener("click", (e) => {
		const t = e.target.closest(".term");
		if (t) {
			if (tipFor === t && !tip.hidden) hideTip();
			else showTip(t);
		} else if (!e.target.closest("#tip")) hideTip();
	});

	// ---------- tabs ----------
	$$("[data-tabs]").forEach((box) => {
		const tabs = $$("[data-tab]", box);
		const panels = $$("[data-panel]", box);
		const set = (k) => {
			tabs.forEach((t) => t.setAttribute("aria-selected", t.dataset.tab === k));
			panels.forEach((p) => (p.hidden = p.dataset.panel !== k));
			box.dataset.active = k;
			box.dispatchEvent(new CustomEvent("deck:tab", { detail: k }));
		};
		tabs.forEach((t) => {
			t.type = "button";
			t.setAttribute("role", "tab");
			t.addEventListener("click", () => set(t.dataset.tab));
		});
		set(box.dataset.default || tabs[0].dataset.tab);
	});

	// ---------- step-through ----------
	$$("[data-steps]").forEach((box) => {
		const items = $$("[data-step]", box);
		const caps = $$("[data-cap]", box);
		const n = Math.max(...items.map((i) => +i.dataset.step));
		const ctrl = document.createElement("div");
		ctrl.className = "step-ctrl";
		const mk = (txt, cls) => {
			const b = document.createElement("button");
			b.type = "button";
			b.className = "btn " + (cls || "");
			b.textContent = txt;
			return b;
		};
		const start = mk("", "primary");
		const back = mk("Back");
		const next = mk("Next step");
		const status = document.createElement("span");
		status.className = "small muted";
		status.setAttribute("aria-live", "polite");
		ctrl.append(start, back, next, status);
		const slot = $("[data-step-ctrl]", box);
		if (slot) slot.append(ctrl);
		else box.append(ctrl);
		let s = 0;
		function render() {
			box.classList.toggle("playing", s > 0);
			items.forEach((i) => {
				const k = +i.dataset.step;
				i.classList.toggle("on", s === 0 || k <= s);
				i.classList.toggle("now", k === s);
			});
			caps.forEach((c) => (c.hidden = +c.dataset.cap !== s));
			start.textContent = s === 0 ? "▶ Walk through" : "↺ Show all";
			back.hidden = next.hidden = s === 0;
			back.disabled = s <= 1;
			next.disabled = s >= n;
			status.textContent = s ? `Step ${s} of ${n}` : "";
		}
		start.addEventListener("click", () => {
			s = s === 0 ? 1 : 0;
			render();
		});
		next.addEventListener("click", () => {
			if (s < n) s++;
			render();
		});
		back.addEventListener("click", () => {
			if (s > 1) s--;
			render();
		});
		render();
	});

	// ---------- toggles ----------
	$$("[data-toggle]").forEach((box) => {
		const b = $(".switch", box);
		b.type = "button";
		const set = (v) => {
			box.dataset.on = v;
			b.setAttribute("aria-pressed", v);
		};
		b.addEventListener("click", () => set(box.dataset.on !== "true"));
		set(box.dataset.on === "true");
	});

	// ---------- sorting games ----------
	$$("[data-classify]").forEach((ul) => {
		const opts = ul.dataset.classify.split("|");
		const items = $$("li", ul);
		let right = 0;
		let done = 0;
		const score = document.createElement("span");
		score.className = "small muted";
		score.setAttribute("aria-live", "polite");
		const reset = document.createElement("button");
		reset.type = "button";
		reset.className = "btn";
		reset.textContent = "Try again";
		const upd = () => (score.textContent = `${right} of ${items.length} right${done === items.length ? " · all done" : ""}`);
		items.forEach((li) => {
			const q = document.createElement("div");
			q.className = "cls-q";
			q.innerHTML = li.innerHTML;
			li.textContent = "";
			const row = document.createElement("div");
			row.className = "cls-opts";
			const fb = document.createElement("div");
			fb.className = "small";
			fb.hidden = true;
			opts.forEach((o) => {
				const b = document.createElement("button");
				b.type = "button";
				b.className = "cls-b";
				b.textContent = o;
				b.addEventListener("click", () => {
					if (li.dataset.done) return;
					li.dataset.done = "1";
					done++;
					const ok = o === li.dataset.answer;
					if (ok) right++;
					li.classList.add(ok ? "right" : "wrong");
					b.classList.add("picked");
					$$("button", row).forEach((x) => {
						x.disabled = true;
						if (x.textContent === li.dataset.answer) x.classList.add("ans");
					});
					fb.hidden = false;
					fb.textContent = (ok ? "Right. " : `Not quite: ${li.dataset.answer}. `) + (li.dataset.why || "");
					upd();
				});
				row.append(b);
			});
			li.append(q, row, fb);
		});
		reset.addEventListener("click", () => {
			items.forEach((li) => {
				delete li.dataset.done;
				li.classList.remove("right", "wrong");
				$$("button", li).forEach((x) => {
					x.disabled = false;
					x.classList.remove("picked", "ans");
				});
				li.lastChild.hidden = true;
			});
			right = done = 0;
			upd();
		});
		const foot = document.createElement("div");
		foot.className = "row";
		foot.append(score, reset);
		ul.after(foot);
		upd();
	});

	// ---------- copy buttons ----------
	$$("[data-copy]").forEach((b) => {
		const label = b.textContent;
		b.addEventListener("click", async () => {
			const src = $(b.dataset.copy);
			try {
				await navigator.clipboard.writeText(src.innerText);
				b.textContent = "Copied";
			} catch (e) {
				const r = document.createRange();
				r.selectNodeContents(src);
				const sel = getSelection();
				sel.removeAllRanges();
				sel.addRange(r);
				b.textContent = "Selected: press Ctrl+C";
			}
			setTimeout(() => (b.textContent = label), 2500);
		});
	});

	// ---------- table filters ----------
	$$("[data-filter]").forEach((inp) => {
		const t = $(inp.dataset.filter);
		const rows = $$("tbody tr", t);
		const empty = inp.dataset.empty ? $(inp.dataset.empty) : null;
		const run = () => {
			const q = inp.value.trim().toLowerCase();
			let n = 0;
			rows.forEach((r) => {
				const hit = !q || r.textContent.toLowerCase().includes(q);
				r.hidden = !hit;
				r.classList.toggle("match", !!q && hit);
				if (hit) n++;
			});
			if (empty) empty.hidden = n > 0;
		};
		inp.addEventListener("input", run);
	});
	$$("[data-fill]").forEach((b) =>
		b.addEventListener("click", () => {
			const inp = $(b.dataset.fill);
			inp.value = b.dataset.value != null ? b.dataset.value : b.textContent;
			inp.dispatchEvent(new Event("input"));
		}),
	);

	// ---------- line charts (SVG) ----------
	function lineChart(el, o) {
		const W = o.w || 480;
		const H = o.h || 230;
		const L = 42;
		const R = 14;
		const T = 14;
		const B = 28;
		const pw = W - L - R;
		const ph = H - T - B;
		const n = o.labels.length;
		const x = (i) => L + (i * pw) / (n - 1);
		const y = (v) => T + ph - (Math.min(v, o.max) / o.max) * ph;
		const fmt = o.yfmt || ((v) => +v.toFixed(2));
		let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.title || "chart"}">`;
		for (let k = 0; k <= 4; k++) {
			const v = (o.max * k) / 4;
			s += `<line class="grid" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${fmt(v)}</text>`;
		}
		const every = n > 9 ? 2 : 1;
		o.labels.forEach((lb, i) => {
			if (i % every === 0) s += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${lb}</text>`;
		});
		(o.bands || []).forEach((b) => {
			s += `<rect x="${x(b.from)}" y="${T}" width="${x(b.to) - x(b.from)}" height="${ph}" style="fill:${b.color};opacity:.13"/>`;
		});
		o.series.forEach((se) => {
			const vals = se.values;
			const pts = vals.map((v, i) => (v == null ? null : `${x(i)},${y(v)}`)).filter(Boolean).join(" ");
			s += `<polyline points="${pts}" fill="none" style="stroke:${se.color}" stroke-width="${se.width || 3}" stroke-linejoin="round" stroke-linecap="round"${se.dash ? ' stroke-dasharray="7 6"' : ""}/>`;
			if (!se.noDots) vals.forEach((v, i) => v != null && (s += `<circle cx="${x(i)}" cy="${y(v)}" r="3.6" style="fill:${se.color}"/>`));
		});
		(o.marks || []).forEach((m) => {
			s += `<circle cx="${x(m.i)}" cy="${y(m.v)}" r="7" fill="none" style="stroke:${m.color}" stroke-width="2.5"/>`;
		});
		el.innerHTML = s + "</svg>";
	}

	// ---------- Challenge ----------
	const key = "cnx26-" + D.id + "-answers";
	let answers = store.get(key) || {};
	const quizSlides = $$(".slide.quiz");
	function paint(s) {
		const qi = +s.dataset.q;
		const q = D.quiz[qi];
		const a = answers[qi];
		const done = a != null;
		s.classList.toggle("answered", done);
		$$(".opt", s).forEach((b, oi) => {
			b.classList.toggle("correct", done && oi === q[3]);
			b.classList.toggle("chosen", done && oi === a);
			b.classList.toggle("wrong", done && oi === a && a !== q[3]);
			b.setAttribute("aria-pressed", done && oi === a);
		});
		$(".verdict", s).hidden = !done;
		if (done) $(".verdict-h", s).textContent = a === q[3] ? "Correct!" : "Not this time.";
	}
	function score() {
		const n = D.quiz.length;
		const keys = Object.keys(answers);
		const right = keys.filter((k) => D.quiz[k][3] === answers[k]).length;
		$("#score").textContent = `Challenge ${right}/${n}`;
		const big = $("#score-big");
		if (!big) return;
		big.textContent = `${right}/${n}`;
		$("#score-msg").textContent = keys.length < n ? `You have answered ${keys.length} of ${n}. Tap a question below to finish it.` : right >= 8 ? "Excellent. You could teach this Session." : right >= 5 ? "Good work. Review the ones marked in red." : "A good start. The slides are still here to revisit.";
		const ul = $("#score-list");
		ul.textContent = "";
		D.quiz.forEach((q, i) => {
			const li = document.createElement("li");
			const b = document.createElement("button");
			b.type = "button";
			const m = document.createElement("span");
			const a = answers[i];
			m.className = "mark" + (a == null ? "" : a === q[3] ? " ok" : " bad");
			m.textContent = a == null ? i + 1 : a === q[3] ? "✓" : "✗";
			const t = document.createElement("span");
			t.textContent = q[1];
			b.append(m, t);
			b.addEventListener("click", () => go(slides.indexOf(quizSlides[i])));
			li.append(b);
			ul.append(li);
		});
	}
	quizSlides.forEach((s) => {
		const qi = +s.dataset.q;
		$$(".opt", s).forEach((b, oi) =>
			b.addEventListener("click", () => {
				if (answers[qi] != null) return;
				answers[qi] = oi;
				store.set(key, answers);
				paint(s);
				score();
			}),
		);
		paint(s);
	});
	const reset = $("#score-reset");
	if (reset)
		reset.addEventListener("click", () => {
			answers = {};
			store.set(key, answers);
			quizSlides.forEach(paint);
			score();
		});
	$("#score").addEventListener("click", () => {
		const firstOpen = quizSlides.find((s) => answers[s.dataset.q] == null);
		go(slides.indexOf(firstOpen || $(".slide.score")));
	});
	score();

	window.Deck = { go, $, $$, store, lineChart, reduced };
	const start = fromHash();
	go(start === null ? 0 : start, { fromHash: true });
})();
