/*! Kashida Slider – frontend (vanilla JS, no dependencies) */
(function () {
	'use strict';

	var FX = ['fade', 'slide', 'zoom_in', 'zoom_out', 'push', 'wipe'];
	var V = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] };
	var EASE = 'cubic-bezier(.4,0,.2,1)';
	var EASES = { soft: 'cubic-bezier(.16,1,.3,1)', linear: 'linear', bounce: 'cubic-bezier(.34,1.45,.64,1)' };

	/* Restarts the time indicator, or clears it when autoplay is waiting. */
	function showProgress(root, ms) {
		if (!/\bks-progress-/.test(root.className)) { return; }
		root.classList.remove('is-playing');
		if (!ms) { return; }
		root.style.setProperty('--ks-interval', ms + 'ms');
		void root.offsetWidth;
		root.classList.add('is-playing');
	}

	/* Calls step(0..1) with a soft stop; returns a function that cancels it. */
	function tween(ms, step, done) {
		var id = 0, t0 = null;
		function frame(t) {
			if (t0 === null) { t0 = t; }
			var v = Math.min(1, (t - t0) / Math.max(1, ms));
			step(1 - Math.pow(1 - v, 3));
			if (v < 1) { id = requestAnimationFrame(frame); } else if (done) { done(); }
		}
		id = requestAnimationFrame(frame);
		return function () { cancelAnimationFrame(id); };
	}

	/*
	 * Horizontal dragging for touch and, when allowed, the mouse. Vertical movement is left to the page.
	 * h: start(), move(dx), end(dx, speed), cancel(). on: listener helper bound to the component's lifetime.
	 */
	function draggable(root, area, types, on, h) {
		var id = null, x = 0, y = 0, dx = 0, active = false, last = [], moved = false;
		function stop(cancelled) {
			if (id === null) { return; }
			var was = active, a = last[0], b = last[last.length - 1];
			id = null; active = false;
			root.classList.remove('is-dragging');
			if (!was) { return; }
			moved = true;
			setTimeout(function () { moved = false; }, 60);
			if (cancelled) { h.cancel(); } else { h.end(dx, a && b && b.t > a.t && performance.now() - b.t < 80 ? (b.x - a.x) / (b.t - a.t) : 0); }
		}
		on(area, 'pointerdown', function (e) {
			if (id !== null || !e.isPrimary || e.button > 0 || types.indexOf(e.pointerType) < 0 || e.target.closest('button,input,select,textarea')) { return; }
			id = e.pointerId; x = e.clientX; y = e.clientY; dx = 0; last = [];
		});
		on(window, 'pointermove', function (e) {
			if (e.pointerId !== id) { return; }
			dx = e.clientX - x;
			var dy = e.clientY - y;
			if (!active) {
				if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { id = null; return; }
				if (Math.abs(dx) < 8) { return; }
				active = true;
				root.classList.add('is-dragging');
				h.start();
			}
			last.push({ x: e.clientX, t: performance.now() });
			if (last.length > 5) { last.shift(); }
			h.move(dx);
		});
		on(window, 'pointerup', function (e) { if (e.pointerId === id) { stop(false); } });
		on(window, 'pointercancel', function (e) { if (e.pointerId === id) { stop(true); } });
		/* Browsers start their own drag on links and images. */
		on(area, 'dragstart', function (e) { if (id !== null) { e.preventDefault(); } });
		on(area, 'selectstart', function (e) { if (active) { e.preventDefault(); } });
		/* Releasing after a drag must not open a link. */
		area.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
	}

	/* Keyboard focus pauses autoplay. A mouse click also focuses a button, but must not stop it; neither must the play button itself. */
	function keyboardFocus(e) {
		var t = e.target;
		return !!(t.matches && t.matches(':focus-visible') && !t.classList.contains('ks-pause'));
	}

	function Slider(root) {
		var self = this;
		var o = {};
		try { o = JSON.parse(root.getAttribute('data-ks') || '{}'); } catch (e) { o = {}; }
		var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

		self.root = root;
		self.o = o;
		self.rtl = !!o.rtl;
		self.slides = [].slice.call(root.querySelectorAll('.ks-slide'));
		self.n = self.slides.length;
		self.i = Math.max(0, Math.min(self.n - 1, o.start || 0));
		self.reduce = reduce;
		/* Reduced-motion users still need functional navigation; keep transitions very short instead of disabling them. */
		var dur = parseInt(o.duration, 10);
		dur = isNaN(dur) ? 600 : Math.max(0, Math.min(3000, dur)); /* 0 = change instantly */
		self.dur = reduce ? Math.min(150, dur) : dur;
		self.fx = FX.indexOf(o.transition) > -1 ? o.transition : 'fade';
		self.dir = V[o.direction] ? o.direction : 'left';
		self.demoTimers = [];
		self.timer = null;
		self.leaveTimer = null;
		/* Reduced motion must not be treated as an explicit user pause; this previously prevented autoplay from starting. */
		self.hold = { hover: false, focus: false, hidden: false, off: false, user: false, drag: false };
		self.playing = !!o.autoplay && self.n > 1;
		self.ac = new AbortController();
		self.prevBtn = root.querySelector('.ks-prev');
		self.nextBtn = root.querySelector('.ks-next');
		self.dots = [].slice.call(root.querySelectorAll('.ks-dot'));
		self.pauseBtn = root.querySelector('.ks-pause');
		self.track = root.querySelector('.ks-track');

		self.slides.forEach(function (s, k) { self.setState(s, k === self.i); });
		self.hydrate(self.i);
		if (single(self)) { self.update(); return; }

		var sig = { signal: self.ac.signal };
		var on = function (t, ev, fn, opt) { t.addEventListener(ev, fn, opt ? { signal: self.ac.signal, passive: true } : sig); };

		if (self.prevBtn) { on(self.prevBtn, 'click', function () { self.prev(); }); }
		if (self.nextBtn) { on(self.nextBtn, 'click', function () { self.next(); }); }
		self.dots.forEach(function (d) {
			var k = parseInt(d.getAttribute('data-i'), 10);
			on(d, 'click', function () { self.go(k); });
			on(d, 'pointerenter', function () { self.hydrate(k); });
			on(d, 'focus', function () { self.hydrate(k); });
		});
		if (self.pauseBtn) {
			on(self.pauseBtn, 'click', function () {
				self.hold.user = !self.hold.user;
				self.schedule();
				self.update();
			});
		}
		if (o.pauseHover) {
			on(root, 'mouseenter', function () { self.hold.hover = true; self.schedule(); });
			on(root, 'mouseleave', function () { self.hold.hover = false; self.schedule(); });
		}
		on(root, 'focusin', function (e) { self.hold.focus = keyboardFocus(e); self.schedule(); });
		on(root, 'focusout', function (e) {
			if (!e.relatedTarget || !root.contains(e.relatedTarget)) { self.hold.focus = false; self.schedule(); }
		});
		on(root, 'keydown', function (e) {
			if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) { return; }
			/* In RTL the "next" side is the left side, so the arrow keys swap. */
			var fwd = self.rtl ? 'ArrowLeft' : 'ArrowRight', back = self.rtl ? 'ArrowRight' : 'ArrowLeft';
			if (e.key === back) { e.preventDefault(); self.prev(); }
			else if (e.key === fwd) { e.preventDefault(); self.next(); }
			else if (e.key === 'Home') { e.preventDefault(); self.go(0); }
			else if (e.key === 'End') { e.preventDefault(); self.go(self.n - 1); }
		});

		if (o.drag) { root.classList.add('ks-drag'); }
		draggable(root, self.track, o.drag ? ['touch', 'pen', 'mouse'] : ['touch', 'pen'], on, {
			start: function () { self.finish(); self.hold.drag = true; self.schedule(); },
			move: function (dx) { self.scrub(dx); },
			end: function (dx, speed) {
				var p = self.pull, forward = dx < 0 ? -1 : 1;
				self.release(!!p && (p.part > 0.3 || (Math.abs(dx) > 30 && speed * forward > 0.3)));
			},
			cancel: function () { self.release(false); }
		});

		on(document, 'visibilitychange', function () { self.hold.hidden = document.hidden; self.schedule(); });
		if ('IntersectionObserver' in window) {
			self.io = new IntersectionObserver(function (en) {
				self.hold.off = !en[0].isIntersecting;
				self.schedule();
			});
			self.io.observe(root);
		}
		self.update();
		self.schedule();
		/* Neighbouring images wait for the page itself to finish loading. */
		if (document.readyState === 'complete') { self.hydrateNear(); }
		else { on(window, 'load', function () { self.hydrateNear(); }); }
	}

	function single(s) {
		if (s.n > 1) { return false; }
		s.root.classList.add('ks-single');
		return true;
	}

	var P = Slider.prototype;

	P.setState = function (s, active) {
		s.classList.toggle('is-active', active);
		s.setAttribute('aria-hidden', active ? 'false' : 'true');
		if ('inert' in s) { s.inert = !active; }
	};

	/* Loads a slide's background image on demand (see data-ks-bg in the markup). */
	P.hydrate = function (k) {
		var s = this.slides[k];
		if (!s) { return; }
		[['data-ks-bg', '--ks-bg'], ['data-ks-bg-m', '--ks-bg-m']].forEach(function (a) {
			var u = s.getAttribute(a[0]);
			if (!u) { return; }
			s.style.setProperty(a[1], 'url("' + u.replace(/\\/g, '%5C').replace(/"/g, '%22') + '")');
			s.removeAttribute(a[0]);
		});
	};
	P.hydrateNear = function () {
		this.hydrate((this.i + 1) % this.n);
		this.hydrate((this.i - 1 + this.n) % this.n);
	};

	/* Ends any running transition immediately and clears every inline animation style. */
	P.finish = function () {
		clearTimeout(this.leaveTimer);
		this.dropPull();
		this.slides.forEach(function (s) {
			s.classList.remove('is-leaving');
			s.style.transform = '';
			s.style.opacity = '';
			s.style.clipPath = '';
			s.style.transition = '';
			s.style.zIndex = '';
		});
		this.root.classList.remove('is-animating');
	};

	/* Start and end styles of a transition. dir: +1 forward / -1 backward; dn: direction name. */
	P.frames = function (fx, dir, dn) {
		var v = V[dn] || V.left;
		var sx = -v[0] * dir * 100, sy = -v[1] * dir * 100;
		var ox = -v[0] * dir, oy = -v[1] * dir;
		var tr = function (x, y) { return 'translate3d(' + x + '%,' + y + '%,0)'; };
		var from = {}, to = {}, out = {};
		/* The incoming slide is opaque and sits on top, so the outgoing one stays fully visible beneath it (no dark flash). */
		if (fx === 'fade') {
			from.opacity = '0'; to.opacity = '1';
		} else if (fx === 'slide' || fx === 'push') {
			from.transform = tr(sx, sy); to.transform = tr(0, 0); out.transform = tr(-sx, -sy);
			if (fx === 'push') { out.opacity = '.55'; }
		} else if (fx === 'zoom_in') {
			from.opacity = '0'; from.transform = 'scale(.92)'; to.opacity = '1'; to.transform = 'scale(1)';
		} else if (fx === 'zoom_out') {
			from.opacity = '0'; from.transform = 'scale(1.08)'; to.opacity = '1'; to.transform = 'scale(1)';
		} else if (fx === 'wipe') {
			from.clipPath = ox > 0 ? 'inset(0 0 0 100%)' : ox < 0 ? 'inset(0 100% 0 0)' : oy > 0 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)';
			to.clipPath = 'inset(0 0 0 0)';
		}
		return { from: from, to: to, out: out };
	};

	/* Sets the incoming slide's start state (no transition) and returns a function that starts the animation. */
	P.prepare = function (fx, dir, cur, nxt, d, dn) {
		var f = this.frames(fx, dir, dn), name = this.o.easing;
		/* Moving past the end would uncover the background of a sliding transition, so the bounce is kept for zooming. */
		if (name === 'bounce' && fx.indexOf('zoom') !== 0) { name = 'soft'; }
		var ease = EASES[name] || (fx === 'slide' ? 'ease' : EASE);
		var t = 'transform ' + d + 'ms ' + ease + ',opacity ' + d + 'ms ' + ease + ',clip-path ' + d + 'ms ' + ease;
		var apply = function (el, o) { for (var k in o) { if (Object.prototype.hasOwnProperty.call(o, k)) { el.style[k] = o[k]; } } };
		/* Explicit stacking is essential: the incoming slide must animate above the outgoing slide. */
		nxt.style.zIndex = '3';
		cur.style.zIndex = '2';
		nxt.style.transition = 'none';
		apply(nxt, f.from);
		return function () {
			nxt.style.transition = t;
			cur.style.transition = t;
			apply(nxt, f.to);
			apply(cur, f.out);
		};
	};

	/* ---------- dragging: the transition itself follows the finger ---------- */

	P.dropPull = function () {
		var p = this.pull;
		this.pull = null;
		if (!p) { return; }
		if (p.stop) { p.stop(); }
		p.anims.forEach(function (a) { a.cancel(); });
		p.nxt.classList.remove('is-dragged-in');
	};
	P.scrub = function (dx) {
		var dir = (dx < 0) !== this.rtl ? 1 : -1, p = this.pull;
		if (p && p.dir !== dir) { this.finish(); p = null; }
		if (!p) {
			var to = this.i + dir;
			if (to >= this.n || to < 0) {
				if (!this.o.loop) { return; }
				to = (to + this.n) % this.n;
			}
			this.hydrate(to);
			var cur = this.slides[this.i], nxt = this.slides[to], f = this.frames(this.fx, dir, this.rtl ? 'right' : 'left');
			nxt.classList.add('is-leaving', 'is-dragged-in');
			nxt.style.zIndex = '3'; cur.style.zIndex = '2';
			nxt.style.transition = cur.style.transition = 'none';
			var opt = { duration: 1000, fill: 'both' };
			p = this.pull = { dir: dir, to: to, cur: cur, nxt: nxt, part: 0, anims: [nxt.animate([f.from, f.to], opt)] };
			if (f.out.transform) { p.anims.push(cur.animate([{ transform: 'none', opacity: 1 }, { transform: f.out.transform, opacity: f.out.opacity || 1 }], opt)); }
			p.anims.forEach(function (a) { a.pause(); });
			p.set = function (v) { p.part = v; p.anims.forEach(function (a) { a.currentTime = v * 1000; }); };
		}
		p.set(Math.min(1, Math.abs(dx) / Math.max(1, this.track.clientWidth)));
	};
	P.release = function (commit) {
		var self = this, p = this.pull;
		this.hold.drag = false;
		if (!p) { this.schedule(); return; }
		var from = p.part, end = commit ? 1 : 0;
		var done = function () {
			if (commit) {
				self.setState(p.cur, false);
				self.setState(p.nxt, true);
				self.i = p.to;
			}
			self.finish();
			self.update();
			self.schedule();
			self.hydrateNear();
		};
		if (this.reduce || !this.dur) { done(); return; }
		p.stop = tween(Math.max(160, Math.min(600, this.dur) * Math.abs(end - from)), function (v) { p.set(from + (end - from) * v); }, done);
	};

	/* ov (optional) overrides effect/direction/duration; used only by the editor's animation preview. */
	P.go = function (to, dir, ov) {
		var n = this.n;
		if (n < 2 || isNaN(to)) { return; }
		if (to >= n || to < 0) {
			if (!this.o.loop) { return; }
			to = (to + n) % n;
		}
		if (to === this.i) { return; }
		this.finish();
		this.hydrate(to);
		dir = dir || (to > this.i ? 1 : -1);
		var fx = ov && FX.indexOf(ov.fx) > -1 ? ov.fx : this.fx;
		var dn = ov && V[ov.direction] ? ov.direction : this.dir;
		/* RTL sites: horizontal directions are mirrored so "next" travels toward the reading direction. */
		if (this.rtl && (dn === 'left' || dn === 'right')) { dn = dn === 'left' ? 'right' : 'left'; }
		var requestedDuration = ov && ov.dur >= 0 ? Math.min(3000, ov.dur) : this.dur;
		var d = this.reduce ? Math.min(150, requestedDuration) : requestedDuration;
		var cur = this.slides[this.i], nxt = this.slides[to], self = this, play = null;
		if (d > 0) { play = this.prepare(fx, dir, cur, nxt, d, dn); }
		cur.classList.add('is-leaving');
		this.setState(cur, false);
		this.setState(nxt, true);
		this.i = to;
		if (d > 0) { this.root.classList.add('is-animating'); }
		if (play) {
			/* Force the start state to commit before applying the destination styles. */
			void nxt.offsetWidth;
			requestAnimationFrame(function () { requestAnimationFrame(play); });
		}
		this.leaveTimer = setTimeout(function () { self.finish(); }, d + 60);
		this.update();
		this.schedule();
		this.hydrateNear();
	};

	/* Editor preview: start -> next -> back to start with the given effect; ends where it began. */
	P.demo = function (ov, cb) {
		var self = this, start = this.i;
		if (this.n < 2 || this.demoing) { if (cb) { cb(false); } return false; }
		this.demoing = true;
		var d = this.reduce ? 150 : Math.min(3000, Math.max(150, ov.dur || this.dur));
		this.go((start + 1) % this.n, 1, ov);
		this.demoTimers.push(setTimeout(function () {
			self.go(start, -1, ov);
			self.demoTimers.push(setTimeout(function () { self.demoing = false; if (cb) { cb(true); } }, d + 150));
		}, d + 600));
		return true;
	};

	P.next = function () { this.go(this.i + 1, 1); };
	P.prev = function () { this.go(this.i - 1, -1); };

	P.canPlay = function () {
		var h = this.hold;
		return this.playing && !h.hover && !h.focus && !h.drag && !h.hidden && !h.off && !h.user && (this.o.loop || this.i < this.n - 1);
	};

	P.schedule = function () {
		var self = this;
		clearTimeout(this.timer);
		this.timer = null;
		if (this.track) { this.track.setAttribute('aria-live', this.canPlay() ? 'off' : 'polite'); }
		var wait = Math.max(1500, this.o.interval || 5000), play = this.canPlay();
		showProgress(this.root, play ? wait : 0);
		if (!play) { return; }
		this.timer = setTimeout(function () { self.next(); }, wait);
	};

	P.update = function () {
		var self = this;
		this.dots.forEach(function (d, k) {
			if (k === self.i) { d.setAttribute('aria-current', 'true'); } else { d.removeAttribute('aria-current'); }
		});
		if (!this.o.loop) {
			if (this.prevBtn) { this.prevBtn.disabled = this.i === 0; }
			if (this.nextBtn) { this.nextBtn.disabled = this.i === this.n - 1; }
		}
		if (this.pauseBtn) {
			var paused = this.hold.user, t = this.o.i18n || {};
			this.pauseBtn.classList.toggle('is-paused', paused);
			this.root.classList.toggle('is-paused', paused);
			this.pauseBtn.setAttribute('aria-label', paused ? (t.play || 'Start autoplay') : (t.pause || 'Pause autoplay'));
		}
	};

	P.destroy = function () {
		clearTimeout(this.timer);
		clearTimeout(this.leaveTimer);
		this.dropPull();
		this.demoTimers.forEach(clearTimeout);
		this.ac.abort();
		if (this.io) { this.io.disconnect(); }
		this.root.removeAttribute('data-ks-init');
		delete this.root.__ks;
	};

	function init(scope) {
		[].forEach.call((scope || document).querySelectorAll('.ks-slider:not([data-ks-init])'), function (el) {
			el.setAttribute('data-ks-init', '1');
			el.__ks = new Slider(el);
		});
	}

	function initCarousels(scope) {
		[].forEach.call((scope || document).querySelectorAll('.ks-carousel:not([data-ks-carousel-init])'), function (root) {
			var track = root.querySelector('.ks-carousel-track');
			if (!track) { return; }
			root.setAttribute('data-ks-carousel-init', '1');
			var prev = root.querySelector('.ks-carousel-prev');
			var next = root.querySelector('.ks-carousel-next');
			var dots = [].slice.call(root.querySelectorAll('.ks-carousel-dot'));
			var items = [].slice.call(track.querySelectorAll('.ks-carousel-item'));
			var rtl = root.getAttribute('dir') === 'rtl';
			var timer = null, hovered = false, focused = false, paused = false, destroyed = false;
			var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
			var ac = new AbortController();
			var on = function (node, event, fn, options) { if (node) { node.addEventListener(event, fn, Object.assign({}, options || {}, { signal: ac.signal })); } };
			var activeIndex = 0;

			var centered = root.classList.contains('ks-carousel-centered');
			var pause = root.querySelector('.ks-pause');

			var loop = root.getAttribute('data-loop') === '1';
			var step = Math.max(1, Math.min(items.length, parseInt(root.getAttribute('data-move'), 10) || 1));
			/* With looping, copies of the cards on both sides let the carousel keep moving in one direction without rewinding. */
			var all = items, base = 0, pos = 0, lastWidth = 0;
			var duration = Math.max(0, parseInt(root.getAttribute('data-duration'), 10) || 0), stopMove = null, dragging = false;
			function halt() { if (stopMove) { stopMove(); stopMove = null; } }

			function addCopies() {
				var css = window.getComputedStyle(root), most = 1, n = items.length, before = document.createDocumentFragment(), after = document.createDocumentFragment();
				['d', 't', 'm'].forEach(function (k) { most = Math.max(most, parseInt(css.getPropertyValue('--ks-cv-' + k), 10) || 1); });
				var k = step + most;
				var copy = function (i) {
					var c = items[((i % n) + n) % n].cloneNode(true);
					c.classList.add('ks-copy');
					c.setAttribute('aria-hidden', 'true');
					[].forEach.call(c.querySelectorAll('a,button'), function (a) { a.setAttribute('tabindex', '-1'); });
					return c;
				};
				for (var i = 0; i < k; i++) { before.appendChild(copy(i - k)); after.appendChild(copy(i)); }
				track.insertBefore(before, track.firstChild);
				track.appendChild(after);
				all = [].slice.call(track.querySelectorAll('.ks-carousel-item'));
				base = pos = k;
			}

			/* Measured from the layout itself, so it always agrees with the CSS breakpoints. */
			function visibleCount() {
				var w = items.length ? items[0].getBoundingClientRect().width : 0;
				if (!w) { return 1; }
				var gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
				return Math.max(1, Math.round((track.clientWidth + gap) / (w + gap)));
			}
			/* Nothing to scroll: all cards already fit. */
			function isStatic() { return items.length < 2 || (!centered && items.length <= visibleCount()); }
			function maxStart() {
				if (isStatic()) { return 0; }
				return items.length - (loop || centered ? 1 : visibleCount());
			}
			/* Distance from a card to its resting position (start edge, or centre in the centred layout). */
			function offset(item) {
				var t = track.getBoundingClientRect(), r = item.getBoundingClientRect();
				if (centered) { return (r.left + r.width / 2) - (t.left + t.width / 2); }
				return rtl ? r.right - t.right : r.left - t.left;
			}
			function measuredPos() {
				var nearest = 0, distance = Infinity;
				all.forEach(function (item, i) {
					var d = Math.abs(offset(item));
					if (d < distance) { distance = d; nearest = i; }
				});
				return nearest;
			}
			function jump(delta) {
				if (Math.abs(delta) < 1) { return; }
				/* Snapping would move a carousel that is still scrolling; it is restored when scrolling settles. */
				track.style.scrollSnapType = 'none';
				track.scrollBy({ left: delta, top: 0, behavior: 'instant' });
			}
			/* Moves from a copy to the identical original card; nothing changes on screen. */
			function normalise() {
				var n = items.length;
				if (!base || isStatic()) { return; }
				halt();
				var width = offset(all[base + n]) - offset(all[base]);
				if (!width) { return; }
				while (pos < base) { pos += n; jump(width); }
				while (pos >= base + n) { pos -= n; jump(-width); }
			}
			/* Arrows are centred on the images, not on the whole card. */
			function placeNav() {
				if (!prev) { return; }
				var r = ((items[0] && items[0].querySelector('.ks-carousel-media')) || track).getBoundingClientRect();
				if (r.height) { root.style.setProperty('--ks-nav-y', Math.round(r.top - root.getBoundingClientRect().top - root.clientTop + r.height / 2) + 'px'); }
			}
			function updateDots() {
				var max = maxStart();
				root.classList.toggle('ks-static', isStatic());
				activeIndex = Math.max(0, Math.min(max, activeIndex));
				dots.forEach(function (dot, i) {
					var usable = i <= max;
					dot.hidden = !usable;
					if (!usable) { dot.removeAttribute('aria-current'); return; }
					if (i === activeIndex) { dot.setAttribute('aria-current', 'true'); }
					else { dot.removeAttribute('aria-current'); }
				});
				if (prev) { prev.disabled = !loop && activeIndex <= 0; }
				if (next) { next.disabled = !loop && activeIndex >= max; }
			}
			/* Scroll the carousel track only. scrollIntoView() can move the whole page,
			 * especially inside RTL layouts or nested page-builder containers. */
			function scrollToPos(p) {
				halt();
				pos = p;
				activeIndex = (((p - base) % items.length) + items.length) % items.length;
				updateDots();
				var delta = offset(all[p]);
				if (Math.abs(delta) < 1) { return; }
				if (duration && !reduce) {
					var from = track.scrollLeft;
					track.style.scrollSnapType = 'none';
					stopMove = tween(duration, function (v) { track.scrollTo({ left: from + delta * v, top: 0, behavior: 'instant' }); }, function () { stopMove = null; });
					return;
				}
				track.scrollBy({ left: delta, top: 0, behavior: reduce ? 'instant' : 'smooth' });
			}
			function goTo(index) {
				if (isStatic()) { return; }
				normalise();
				scrollToPos(base + Math.max(0, Math.min(maxStart(), index)));
			}
			function move(dir) {
				if (isStatic()) { return; }
				if (loop) { normalise(); scrollToPos(pos + dir * step); }
				else { goTo(activeIndex + dir * step); }
			}
			/* First display, resizing, or a hidden tab becoming visible: put the current card back in place. */
			function realign() {
				var w = track.clientWidth;
				if (!w || w === lastWidth) { return; }
				lastWidth = w;
				updateDots(); placeNav();
				if (!isStatic()) { pos = base + activeIndex; jump(offset(all[pos])); }
				schedule();
			}

			function schedule() {
				clearTimeout(timer); timer = null;
				showProgress(root, 0);
				if (destroyed || root.getAttribute('data-autoplay') !== '1' || hovered || focused || dragging || paused || document.hidden || maxStart() === 0) { return; }
				/* Without looping, autoplay stops at the last card. */
				if (root.getAttribute('data-loop') !== '1' && activeIndex >= maxStart()) { return; }
				var wait = Math.max(1500, parseInt(root.getAttribute('data-interval'), 10) || 5000);
				showProgress(root, wait);
				timer = setTimeout(function () {
					if (destroyed) { return; }
					move(1);
					schedule();
				}, wait);
			}
			if (prev) { on(prev, 'click', function (e) { e.preventDefault(); move(-1); schedule(); }); }
			if (next) { on(next, 'click', function (e) { e.preventDefault(); move(1); schedule(); }); }
			dots.forEach(function (dot) { on(dot, 'click', function (e) { e.preventDefault(); goTo(parseInt(dot.getAttribute('data-index'), 10) || 0); schedule(); }); });
			if (pause) {
				on(pause, 'click', function () {
					paused = !paused;
					pause.classList.toggle('is-paused', paused);
					pause.setAttribute('aria-label', pause.getAttribute(paused ? 'data-play' : 'data-pause'));
					schedule();
				});
			}
			if (root.getAttribute('data-pause-hover') === '1') {
				on(root, 'mouseenter', function () { hovered = true; schedule(); });
				on(root, 'mouseleave', function () { hovered = false; schedule(); });
			}
			on(root, 'focusin', function (e) { focused = keyboardFocus(e); schedule(); });
			on(root, 'focusout', function (e) { if (!e.relatedTarget || !root.contains(e.relatedTarget)) { focused = false; schedule(); } });
			on(document, 'visibilitychange', schedule);
			var scrollSync = null;
			on(track, 'scroll', function () {
				clearTimeout(scrollSync);
				scrollSync = setTimeout(function () {
					/* Only sync after scrolling settles; do not overwrite a requested target mid-animation. */
					if (isStatic() || dragging || stopMove) { return; }
					pos = measuredPos();
					normalise();
					activeIndex = Math.max(0, Math.min(maxStart(), pos - base));
					updateDots();
					track.style.scrollSnapType = '';
					if (!timer) { schedule(); }
				}, 120);
			}, { passive: true });
			/* Touch uses the browser's own scrolling; the mouse gets the same gesture here. */
			on(track, 'pointerdown', function (e) { if (e.pointerType !== 'mouse') { halt(); } }, { passive: true });
			on(track, 'wheel', halt, { passive: true });
			if (root.getAttribute('data-drag') === '1') {
				root.classList.add('ks-drag');
				var lastX = 0, startPos = 0;
				draggable(root, track, ['mouse'], on, {
					start: function () { halt(); lastX = 0; dragging = true; pos = measuredPos(); startPos = pos; schedule(); },
					move: function (dx) {
						if (isStatic()) { return; }
						var before = pos = measuredPos();
						normalise();
						startPos += pos - before;
						jump(lastX - dx);
						lastX = dx;
					},
					end: function (dx) {
						dragging = false;
						if (isStatic()) { return; }
						pos = measuredPos();
						var target = pos;
						if (target === startPos && Math.abs(dx) > 30) { target += (dx < 0) !== rtl ? 1 : -1; }
						if (!loop) { target = Math.max(0, Math.min(maxStart(), target)); }
						scrollToPos(Math.max(0, Math.min(all.length - 1, target)));
						schedule();
					},
					cancel: function () { dragging = false; scrollToPos(pos); schedule(); }
				});
			}
			var ro = null;
			if ('ResizeObserver' in window) { ro = new ResizeObserver(realign); ro.observe(track); }
			else { on(window, 'resize', realign); }
			on(window, 'load', placeNav);
			root.__ksCarousel = { destroy: function () { destroyed = true; halt(); clearTimeout(timer); clearTimeout(scrollSync); ac.abort(); if (ro) { ro.disconnect(); } root.removeAttribute('data-ks-carousel-init'); delete root.__ksCarousel; } };
			if (loop && items.length > 1 && (centered || !root.classList.contains('ks-static'))) { addCopies(); }
			updateDots(); placeNav(); realign(); schedule();
		});
	}

	/* Continuous logo strip. Until this runs, or when reduced motion is requested, CSS shows the logos as static centred rows. */
	function initMarquees(scope) {
		[].forEach.call((scope || document).querySelectorAll('.ks-logos-marquee:not([data-ks-marquee-init])'), function (root) {
			var view = root.querySelector('.ks-logos-view'), list = root.querySelector('.ks-logos-list'), btn = root.querySelector('.ks-pause');
			if (!view || !list || !list.animate || !('ResizeObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
			root.setAttribute('data-ks-marquee-init', '1');
			var rtl = root.getAttribute('dir') === 'rtl', speed = Math.max(5, parseInt(root.getAttribute('data-speed'), 10) || 40);
			var hold = { hover: false, focus: false, user: false, off: false }, anim = null, width = 0, shown = 0;
			var mover = document.createElement('div');
			mover.className = 'ks-logos-mover';
			view.appendChild(mover);
			mover.appendChild(list);
			root.classList.add('is-running');

			function sync() {
				if (!anim) { return; }
				if (hold.hover || hold.focus || hold.user || hold.off) { anim.pause(); } else { anim.play(); }
			}
			function build() {
				var w = list.getBoundingClientRect().width, v = view.clientWidth;
				if (!w || !v || (Math.abs(w - width) < 1 && v === shown)) { return; }
				var copies = Math.min(40, Math.ceil(v / w));
				while (mover.children.length > copies + 1) { mover.removeChild(mover.lastChild); }
				while (mover.children.length < copies + 1) {
					var c = list.cloneNode(true);
					c.setAttribute('aria-hidden', 'true');
					[].forEach.call(c.querySelectorAll('a'), function (a) { a.setAttribute('tabindex', '-1'); });
					mover.appendChild(c);
				}
				if (Math.abs(w - width) >= 1) {
					var done = anim ? anim.effect.getComputedTiming().progress || 0 : 0;
					if (anim) { anim.cancel(); }
					anim = mover.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(' + (rtl ? w : -w) + 'px)' }], {
						duration: w / speed * 1000, iterations: Infinity, direction: root.getAttribute('data-reverse') === '1' ? 'reverse' : 'normal'
					});
					anim.currentTime = done * w / speed * 1000;
				}
				width = w; shown = v;
				sync();
			}
			if (btn) {
				btn.addEventListener('click', function () {
					hold.user = !hold.user;
					btn.classList.toggle('is-paused', hold.user);
					btn.setAttribute('aria-label', btn.getAttribute(hold.user ? 'data-play' : 'data-pause'));
					sync();
				});
			}
			if (root.getAttribute('data-pause-hover') === '1') {
				view.addEventListener('mouseenter', function () { hold.hover = true; sync(); });
				view.addEventListener('mouseleave', function () { hold.hover = false; sync(); });
			}
			view.addEventListener('focusin', function (e) {
				hold.focus = keyboardFocus(e);
				sync();
				var logo = e.target.closest('.ks-logo');
				if (!hold.focus || !anim || !logo) { return; }
				/* Bring the focused logo to the start edge instead of leaving it outside the visible strip. */
				var l = list.getBoundingClientRect(), r = logo.getBoundingClientRect();
				var part = Math.max(0, Math.min(0.999, (rtl ? l.right - r.right : r.left - l.left) / width));
				if (root.getAttribute('data-reverse') === '1') { part = 1 - part; }
				anim.currentTime = part * width / speed * 1000;
				view.scrollLeft = 0;
			});
			view.addEventListener('focusout', function () { hold.focus = false; view.scrollLeft = 0; sync(); });
			if ('IntersectionObserver' in window) {
				new IntersectionObserver(function (en) { hold.off = !en[en.length - 1].isIntersecting; sync(); }).observe(view);
			}
			var ro = new ResizeObserver(build);
			ro.observe(view); ro.observe(list);
			build();
		});
	}

	window.KashidaSlider = {
		init: init,
		initCarousels: initCarousels,
		initMarquees: initMarquees,
		demo: function (el, ov, cb) {
			if (el && el.__ks) { return el.__ks.demo(ov || {}, cb); }
			if (cb) { cb(false); }
			return false;
		},
		destroy: function (el) { if (el && el.__ks) { el.__ks.destroy(); } }
	};

	function start() { init(); initCarousels(); initMarquees(); }
	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', start); } else { start(); }
})();
