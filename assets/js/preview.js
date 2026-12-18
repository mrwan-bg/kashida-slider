/*! Kashida Slider - editor preview frame: reports clicked elements to the editor and plays the requested transition. */
(function () {
	'use strict';

	function done(ok) { window.parent.postMessage({ ks: 'fx-done', ok: ok }, window.origin); }

	window.addEventListener('message', function (e) {
		var d = e.data, s;
		if (e.source !== window.parent || !d || d.ks !== 'fx') { return; }
		s = document.querySelector('.ks-slider');
		if (!s || !window.KashidaSlider) { done(false); return; }
		window.KashidaSlider.demo(s, { fx: d.fx, direction: d.direction, dur: d.dur }, done);
	});

	document.addEventListener('click', function (e) {
		var t = e.target.closest('[data-ks-el]'), c, k;
		if (!t) {
			if (e.target.closest('a')) { e.preventDefault(); }
			return;
		}
		e.preventDefault();
		c = t.closest('.ks-slide,.ks-carousel-item,.ks-logo');
		k = c && c.getAttribute('data-ks-i');
		window.parent.postMessage({ ks: 'select', el: t.getAttribute('data-ks-el'), i: k ? +k : c ? [].indexOf.call(c.parentNode.children, c) : -1 }, window.origin);
	});
})();
