// Excerpt from assets/js/my-story.js (wltziff.nl theme). My story is one SVG line drawn while you scroll: the page
// travels sideways, and inside each chapter the line slows down to draw its picture (a car, a bike, a basketball hoop).
// Every path gets a lookup table from "how far the reader has travelled" to "how much is drawn and where the pen is".

        // On the straight parts that's one to one; inside the drawing the length is spread over the width it takes.
        const chapters = [...root.querySelectorAll('[data-ms-ch]')].map(el => ({
            el,
            copy: el.querySelector('.ms-copy'), x: 0, push: 0,
            cues: [...el.querySelectorAll('[data-at]')].map(c => ({ el: c, at: +c.dataset.at, on: false })),
            lines: [...el.querySelectorAll('.ms-line')].map(path => {
                const [from, to, a, b] = path.dataset.u.split(',').map(Number);
                const len = path.getTotalLength();
                const N = Math.ceil(len / 8);
                const pts = Array.from({ length: N + 1 }, (_, i) => path.getPointAtLength(len * i / N));
                let inside = 0;
                let first = pts.findIndex(p => p.x >= a - .5); let last = pts.length - 1;
                if (b > a) { while (last > first && pts[last].x > b + .5) last--; inside = last - first; }
                const go = [0];
                for (let i = 1; i <= N; i++) go.push(go[i - 1] + (inside && i > first && i <= last ? (b - a) / inside : Math.abs(pts[i].x - pts[i - 1].x)));
                const k = (to - from) / go[N];
                path.style.strokeDasharray = `${len} ${len + 20}`;
                path.style.strokeDashoffset = len;
                return { path, from, to, len, N, pts, go: go.map(g => from + g * k), drawn: -1 };
            }),

        };
        const draw = line => u => {
            let i = 0; let f = 0;
            if (u >= line.to) i = line.N;
            else if (u > line.from) {
                let lo = 0; let hi = line.N;
                while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (line.go[mid] <= u) lo = mid; else hi = mid; }
                i = lo; f = (u - line.go[lo]) / ((line.go[hi] - line.go[lo]) || 1);
            }
            const at = Math.min(line.N, i + f);
            if (at !== line.drawn) {
                line.drawn = at;
                line.path.style.strokeDashoffset = line.len * (1 - at / line.N);
                line.path.style.visibility = at > 0 ? '' : 'hidden'; // a round cap would leave a dot
            }
            const p = line.pts[i]; const q = line.pts[Math.min(line.N, i + 1)];
            return { x: p.x + (q.x - p.x) * f, y: p.y + (q.y - p.y) * f };
        };
        // ... (the frame loop moves the track, the pen and the colours; see the live page)
