// Excerpt from assets/js/glass.js (wltziff.nl theme). Liquid glass: each pane gets an SVG displacement map, built
// for its own size, used as part of its backdrop-filter, so the edges bend what is behind them like a thick lens.
// Chromium only; other browsers keep the clear frosted pane from the CSS.

(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const solid = matchMedia('(prefers-reduced-transparency: reduce)');
    const phone = matchMedia('(max-width: 900px), (pointer: coarse)');
    const lenses = !!navigator.userAgentData && !solid.matches;

    // What is glass: how soft, how dark, how thick the edge is. phone: false = there it keeps the plain pane (less to draw).
    const PANES = [
        { q: '.pj-float', blur: 5, light: .55, edge: 12 },
        { q: '#all-projects .pj-glass', blur: 4, light: .8, edge: 16 },
        { q: '.consent', blur: 5, light: .6, edge: 20 },
        { q: '#swup .ax-btn:not(.ax-btn--primary, .m9-play-latest), #swup .button:not(.button--brand, .button--youtube, .button--spotify, .pj-apply, .pj-add)', blur: 2, light: .9, edge: 12, phone: false },
        { q: '.lw-toc', blur: 3, light: .7, edge: 16 },
        { q: '.lw-pane', blur: 7, light: .62, edge: 24, phone: false },
        { q: '.ms-bar, .ms-list', blur: 5, light: .6, edge: 16 },
        { q: '.an-knob', blur: 1, light: 1, edge: 20 },
        { q: '.menu-ready #primary-nav :is(.nav-links, .nav-social li)', blur: 6, light: .62, edge: 18, only: '(max-width: 760px)' },
    ];
    let defs = null;
    const made = new Map();
    const lens = (w, h, edge) => {
        const key = `${w}x${h}x${edge}`;
        if (made.has(key)) return made.get(key);
        if (!defs) {
            defs = document.createElement('div');
            defs.setAttribute('aria-hidden', 'true');
            defs.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
            document.body.append(defs);
        }
        const id = 'lg-' + key;
        const m = Math.min(edge, h * .3);
        const r = Math.min(h / 2, 34) * .8;
        // Red moves the backdrop sideways, green up and down; the neutral middle leaves it alone.
        const map = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="x"><stop stop-color="#f00"/><stop offset="1" stop-color="#000"/></linearGradient><linearGradient id="y" x2="0" y2="1"><stop stop-color="#0f0"/><stop offset="1" stop-color="#000"/></linearGradient><filter id="b" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="${(m * .55).toFixed(1)}"/></filter></defs><rect width="100%" height="100%"/><rect width="100%" height="100%" fill="url(#x)"/><rect width="100%" height="100%" fill="url(#y)" style="mix-blend-mode:screen"/><rect x="${m}" y="${m}" width="${Math.max(1, w - m * 2)}" height="${Math.max(1, h - m * 2)}" rx="${r}" fill="#808000" filter="url(#b)"/></svg>`;
        const box = document.createElement('div');
        box.innerHTML = `<svg width="0" height="0"><filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="data:image/svg+xml,${encodeURIComponent(map)}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="map"/><feDisplacementMap in="SourceGraphic" in2="map" scale="${Math.round(Math.min(110, m * 5))}" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`;
        defs.append(box);
        made.set(key, id);
        if (made.size > 60) { const [old, name] = made.entries().next().value; made.delete(old); document.getElementById(name)?.closest('div')?.remove(); }
        return id;
    };
    const watched = new Map();
    const fit = el => {
        const pane = watched.get(el);
        const w = Math.round(el.offsetWidth); const h = Math.round(el.offsetHeight);
        if (!pane || w < 24 || h < 24) return;
        const off = (pane.only && !matchMedia(pane.only).matches) || (pane.phone === false && phone.matches);
        if (off) { el.style.removeProperty('backdrop-filter'); return; }
        el.style.setProperty('backdrop-filter', `blur(${pane.blur}px) url(#${lens(w, h, pane.edge)}) saturate(1.7) brightness(${pane.light})`, 'important');
    };
    const sizes = lenses ? new ResizeObserver(list => list.forEach(e => fit(e.target))) : null;
    const glaze = () => {
        if (!sizes) return;
        watched.forEach((_, el) => { if (!el.isConnected) { sizes.unobserve(el); watched.delete(el); } });
        PANES.forEach(pane => document.querySelectorAll(pane.q).forEach(el => { if (!watched.has(el)) { watched.set(el, pane); sizes.observe(el); } }));
    };

    // ... (pointer light, the water on the plain pages, and cleanup on page change follow in the full file)
})();
