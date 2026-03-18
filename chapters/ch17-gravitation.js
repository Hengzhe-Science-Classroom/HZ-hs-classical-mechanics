// === Chapter 17: Universal Gravitation ===
(function () {
    window.CHAPTERS = window.CHAPTERS || [];

    window.CHAPTERS.push({
        id: 'ch17',
        number: 17,
        title: 'Universal Gravitation',
        subtitle: 'The force that holds the cosmos together',
        file: 'ch17-gravitation',

        sections: [
            // ============================================================
            // Section 1: Newton's Apple
            // ============================================================
            {
                id: 'newtons-apple',
                title: "Newton's Apple",
                content: `
<h2>The Apple and the Moon</h2>

<p>In 1666, a young Isaac Newton watched an apple fall from a tree and asked a question that changed science forever: <em>if the Earth pulls the apple, does it also pull the Moon?</em></p>

<p>The apple accelerates toward the Earth at \\(g \\approx 9.8\\,\\text{m/s}^2\\). The Moon orbits the Earth at a distance about 60 times the Earth's radius. Newton reasoned that the same force must govern both motions, just weakened by distance.</p>

<div class="env-block intuition">
<div class="env-title">The Great Unification</div>
<div class="env-body">
<p>Before Newton, "terrestrial" physics (falling objects) and "celestial" physics (planetary motion) were considered entirely separate realms. Newton's genius was realizing they obey the <strong>same law</strong>.</p>
</div>
</div>

<p>Newton checked his idea with a calculation. The Moon is about \\(r = 60\\,R_E\\) from Earth's center. If gravity weakens as \\(1/r^2\\), the Moon's acceleration should be:</p>

\\[a_{\\text{Moon}} = \\frac{g}{60^2} = \\frac{9.8}{3600} \\approx 0.00272\\,\\text{m/s}^2\\]

<p>The Moon's centripetal acceleration from its orbital data (\\(T \\approx 27.3\\) days, \\(r \\approx 3.84 \\times 10^8\\,\\text{m}\\)) gives:</p>

\\[a = \\frac{4\\pi^2 r}{T^2} \\approx 0.00272\\,\\text{m/s}^2\\]

<p>A perfect match. The same force that pulls apples pulls the Moon.</p>

<div class="env-block remark">
<div class="env-title">Historical note</div>
<div class="env-body">
<p>Newton actually delayed publishing this result for nearly 20 years because the initial numbers did not agree perfectly (he used an inaccurate value for Earth's radius). Once better measurements became available, the agreement was striking.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-apple-moon"></div>

<h3>Why doesn't the Moon fall?</h3>

<p>The Moon <em>is</em> falling, constantly, toward the Earth. But it also has a tangential velocity. The combination of falling inward and moving sideways produces a curved orbit. If you could turn off the Moon's velocity, it would crash straight into Earth. If you turned off gravity, it would fly away in a straight line. The balance of these two effects creates orbital motion.</p>

<div class="env-block definition">
<div class="env-title">Definition: Orbital Motion</div>
<div class="env-body">
<p>An object is in orbit when its inward gravitational acceleration exactly provides the centripetal acceleration needed for its curved path. It is perpetually "falling around" the central body.</p>
</div>
</div>
`,
                visualizations: [
                    {
                        id: 'viz-apple-moon',
                        title: "Newton's Thought Experiment: Apple vs Moon",
                        description: 'The same gravitational force pulls both the apple and the Moon. The blue rings show how gravity weakens with distance (1/r²). The Moon falls toward Earth just like the apple, but its sideways velocity keeps it in orbit.',
                        setup: function (body, controls) {
                            var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                            var ctx = viz.ctx;
                            var w = viz.width, h = viz.height;
                            var cx = w / 2, cy = h / 2;
                            var earthR = 28;
                            var moonOrbitR = Math.min(w, h) * 0.38;
                            var moonR = 8;
                            var t = 0;

                            // Apple params
                            var appleStartY = cy - earthR - 60;
                            var appleY = appleStartY;
                            var appleVy = 0;
                            var appleTimer = 0;

                            function draw(ts) {
                                t = ts * 0.001;
                                viz.clear();

                                // Starfield
                                var seed = 12345;
                                for (var i = 0; i < 80; i++) {
                                    seed = (seed * 16807 + 0) % 2147483647;
                                    var sx = (seed % w);
                                    seed = (seed * 16807 + 0) % 2147483647;
                                    var sy = (seed % h);
                                    seed = (seed * 16807 + 0) % 2147483647;
                                    var bright = 0.2 + (seed % 60) / 100;
                                    var flicker = 0.8 + 0.2 * Math.sin(t * 2 + i);
                                    ctx.fillStyle = 'rgba(200,220,255,' + (bright * flicker) + ')';
                                    ctx.beginPath();
                                    ctx.arc(sx, sy, 0.8, 0, Math.PI * 2);
                                    ctx.fill();
                                }

                                // Gravitational field rings
                                for (var ring = 1; ring <= 8; ring++) {
                                    var rr = earthR + ring * 35;
                                    var alpha = 0.15 / (ring * 0.5);
                                    ctx.strokeStyle = 'rgba(88,166,255,' + alpha + ')';
                                    ctx.lineWidth = 1;
                                    ctx.beginPath();
                                    ctx.arc(cx, cy, rr, 0, Math.PI * 2);
                                    ctx.stroke();
                                }

                                // Earth with glow
                                var earthGlow = ctx.createRadialGradient(cx, cy, earthR * 0.5, cx, cy, earthR * 3);
                                earthGlow.addColorStop(0, 'rgba(88,166,255,0.15)');
                                earthGlow.addColorStop(1, 'rgba(88,166,255,0)');
                                ctx.fillStyle = earthGlow;
                                ctx.beginPath();
                                ctx.arc(cx, cy, earthR * 3, 0, Math.PI * 2);
                                ctx.fill();

                                // Earth body
                                var earthGrad = ctx.createRadialGradient(cx - 5, cy - 5, 2, cx, cy, earthR);
                                earthGrad.addColorStop(0, '#7ec8e3');
                                earthGrad.addColorStop(0.5, '#3a86c8');
                                earthGrad.addColorStop(1, '#1a3a5c');
                                ctx.fillStyle = earthGrad;
                                ctx.beginPath();
                                ctx.arc(cx, cy, earthR, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.fillStyle = '#4aad4a55';
                                ctx.beginPath();
                                ctx.arc(cx + 5, cy - 5, 10, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.beginPath();
                                ctx.arc(cx - 10, cy + 8, 7, 0, Math.PI * 2);
                                ctx.fill();

                                viz.screenText('Earth', cx, cy + earthR + 14, viz.colors.blue, 11);

                                // Moon orbit path (dashed)
                                ctx.strokeStyle = 'rgba(200,200,200,0.15)';
                                ctx.lineWidth = 1;
                                ctx.setLineDash([4, 6]);
                                ctx.beginPath();
                                ctx.arc(cx, cy, moonOrbitR, 0, Math.PI * 2);
                                ctx.stroke();
                                ctx.setLineDash([]);

                                // Moon position
                                var moonAngle = t * 0.3;
                                var moonX = cx + moonOrbitR * Math.cos(moonAngle);
                                var moonY = cy + moonOrbitR * Math.sin(moonAngle);

                                // Moon trail
                                ctx.strokeStyle = 'rgba(200,200,200,0.08)';
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.arc(cx, cy, moonOrbitR, moonAngle - 1.2, moonAngle);
                                ctx.stroke();

                                // Moon glow
                                var moonGlow = ctx.createRadialGradient(moonX, moonY, moonR * 0.3, moonX, moonY, moonR * 3);
                                moonGlow.addColorStop(0, 'rgba(220,220,240,0.2)');
                                moonGlow.addColorStop(1, 'rgba(220,220,240,0)');
                                ctx.fillStyle = moonGlow;
                                ctx.beginPath();
                                ctx.arc(moonX, moonY, moonR * 3, 0, Math.PI * 2);
                                ctx.fill();

                                // Moon body
                                var mGrad = ctx.createRadialGradient(moonX - 2, moonY - 2, 1, moonX, moonY, moonR);
                                mGrad.addColorStop(0, '#e8e8ee');
                                mGrad.addColorStop(1, '#888899');
                                ctx.fillStyle = mGrad;
                                ctx.beginPath();
                                ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
                                ctx.fill();

                                viz.screenText('Moon', moonX, moonY - moonR - 8, viz.colors.white, 10);

                                // Gravity arrow from Moon to Earth
                                var dx = cx - moonX, dy = cy - moonY;
                                var dist = Math.sqrt(dx * dx + dy * dy);
                                var ux = dx / dist, uy = dy / dist;
                                var arrowLen = 35;
                                ctx.save();
                                ctx.shadowColor = viz.colors.orange;
                                ctx.shadowBlur = 8;
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                ctx.moveTo(moonX + ux * (moonR + 4), moonY + uy * (moonR + 4));
                                ctx.lineTo(moonX + ux * (moonR + 4 + arrowLen), moonY + uy * (moonR + 4 + arrowLen));
                                ctx.stroke();
                                // arrowhead
                                var ax = moonX + ux * (moonR + 4 + arrowLen);
                                var ay = moonY + uy * (moonR + 4 + arrowLen);
                                var angle = Math.atan2(uy, ux);
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath();
                                ctx.moveTo(ax, ay);
                                ctx.lineTo(ax - 10 * Math.cos(angle - 0.35), ay - 10 * Math.sin(angle - 0.35));
                                ctx.lineTo(ax - 10 * Math.cos(angle + 0.35), ay - 10 * Math.sin(angle + 0.35));
                                ctx.closePath();
                                ctx.fill();
                                ctx.restore();
                                viz.screenText('F = GMm/r\u00B2', (moonX + cx) / 2 - 30, (moonY + cy) / 2 - 15, viz.colors.orange, 11);

                                // Velocity arrow (tangent)
                                var vx = -Math.sin(moonAngle), vy = Math.cos(moonAngle);
                                ctx.save();
                                ctx.shadowColor = viz.colors.teal;
                                ctx.shadowBlur = 6;
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.moveTo(moonX, moonY);
                                ctx.lineTo(moonX + vx * 40, moonY + vy * 40);
                                ctx.stroke();
                                var va = Math.atan2(vy, vx);
                                ctx.fillStyle = viz.colors.teal;
                                ctx.beginPath();
                                ctx.moveTo(moonX + vx * 40, moonY + vy * 40);
                                ctx.lineTo(moonX + vx * 40 - 8 * Math.cos(va - 0.4), moonY + vy * 40 - 8 * Math.sin(va - 0.4));
                                ctx.lineTo(moonX + vx * 40 - 8 * Math.cos(va + 0.4), moonY + vy * 40 - 8 * Math.sin(va + 0.4));
                                ctx.closePath();
                                ctx.fill();
                                ctx.restore();
                                viz.screenText('v', moonX + vx * 48, moonY + vy * 48, viz.colors.teal, 11);

                                // Apple on the left
                                var appleX = cx - 100;
                                // Animate apple falling
                                appleTimer += 0.016;
                                if (appleTimer < 1.5) {
                                    appleVy += 120 * 0.016;
                                    appleY += appleVy * 0.016;
                                    if (appleY > cy - earthR - 4) {
                                        appleY = cy - earthR - 4;
                                    }
                                } else if (appleTimer > 3) {
                                    appleTimer = 0;
                                    appleY = appleStartY;
                                    appleVy = 0;
                                }

                                // Apple
                                ctx.fillStyle = '#d44';
                                ctx.beginPath();
                                ctx.arc(appleX, appleY, 5, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.fillStyle = '#4a2';
                                ctx.fillRect(appleX - 1, appleY - 8, 2, 4);

                                // Gravity arrow on apple
                                ctx.save();
                                ctx.shadowColor = viz.colors.orange;
                                ctx.shadowBlur = 6;
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.moveTo(appleX, appleY + 8);
                                ctx.lineTo(appleX, appleY + 30);
                                ctx.stroke();
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath();
                                ctx.moveTo(appleX, appleY + 34);
                                ctx.lineTo(appleX - 5, appleY + 26);
                                ctx.lineTo(appleX + 5, appleY + 26);
                                ctx.closePath();
                                ctx.fill();
                                ctx.restore();
                                viz.screenText('g', appleX + 12, appleY + 22, viz.colors.orange, 11);

                                // Labels
                                viz.screenText('Same force, different distances', cx, 22, viz.colors.gold, 13, 'center');
                                viz.screenText('a = g/60\u00B2 \u2248 0.0027 m/s\u00B2', cx + moonOrbitR * 0.3, cy + moonOrbitR + 20, viz.colors.text, 10);
                                viz.screenText('a = g = 9.8 m/s\u00B2', appleX, appleStartY - 20, viz.colors.text, 10);
                            }

                            viz.animate(draw);
                            return viz;
                        }
                    }
                ],
                exercises: [
                    {
                        question: 'The Moon is about 60 Earth-radii from Earth\'s center. If gravity follows an inverse-square law, by what factor is the gravitational acceleration at the Moon\'s distance weaker than at Earth\'s surface?',
                        hint: 'If distance increases by a factor of 60, and force goes as \\(1/r^2\\)...',
                        solution: 'The factor is \\(60^2 = 3600\\). So \\(a_{\\text{Moon}} = g/3600 \\approx 9.8/3600 \\approx 0.00272\\,\\text{m/s}^2\\).'
                    }
                ]
            },

            // ============================================================
            // Section 2: The Inverse-Square Law
            // ============================================================
            {
                id: 'inverse-square',
                title: 'The Inverse-Square Law',
                content: `
<h2>Newton's Law of Universal Gravitation</h2>

<p>Every object in the universe attracts every other object. The force between two masses \\(m_1\\) and \\(m_2\\) separated by distance \\(r\\) (center to center) is:</p>

<div class="env-block theorem">
<div class="env-title">Newton's Law of Universal Gravitation</div>
<div class="env-body">
\\[F = G\\frac{m_1 m_2}{r^2}\\]
<p>where \\(G = 6.674 \\times 10^{-11}\\,\\text{N}\\cdot\\text{m}^2/\\text{kg}^2\\) is the gravitational constant. The force is always attractive, directed along the line joining the two centers of mass.</p>
</div>
</div>

<p>Key features of this law:</p>
<ul>
    <li><strong>Universal:</strong> it applies to all objects with mass, from atoms to galaxies.</li>
    <li><strong>Inverse-square:</strong> double the distance, force drops to 1/4. Triple it, force drops to 1/9.</li>
    <li><strong>Mutual:</strong> by Newton's third law, \\(m_1\\) pulls \\(m_2\\) with the same force that \\(m_2\\) pulls \\(m_1\\).</li>
    <li><strong>Long-range:</strong> gravity never truly reaches zero; it just gets weaker and weaker.</li>
</ul>

<div class="viz-placeholder" data-viz="viz-inverse-square"></div>

<h3>Why inverse-square?</h3>

<div class="env-block intuition">
<div class="env-title">The spreading-out argument</div>
<div class="env-body">
<p>Imagine the gravitational "influence" of a mass spreading outward like light from a bulb. At distance \\(r\\), this influence is spread over a sphere of area \\(4\\pi r^2\\). Double the distance, the same total influence covers four times the area, so the intensity at any point drops to one-quarter. This geometric spreading gives the \\(1/r^2\\) dependence.</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example: Force between you and the Earth</div>
<div class="env-body">
<p>A person of mass \\(m = 70\\,\\text{kg}\\) standing on Earth's surface (\\(M_E = 5.97 \\times 10^{24}\\,\\text{kg}\\), \\(R_E = 6.37 \\times 10^6\\,\\text{m}\\)):</p>
\\[F = \\frac{(6.674 \\times 10^{-11})(5.97 \\times 10^{24})(70)}{(6.37 \\times 10^6)^2} \\approx 686\\,\\text{N}\\]
<p>This is your weight! The gravitational constant \\(G\\) is tiny, but Earth's mass is enormous.</p>
</div>
</div>
`,
                visualizations: [
                    {
                        id: 'viz-inverse-square',
                        title: 'Inverse-Square Law Explorer',
                        description: 'Drag the two masses to change the distance between them. Watch how the gravitational force vectors scale with 1/r\u00B2. The force arrows glow brighter when the masses are closer.',
                        setup: function (body, controls) {
                            var viz = new VizEngine(body, { scale: 40, originX: 0, originY: 0 });
                            var ctx = viz.ctx;
                            var w = viz.width, h = viz.height;

                            var m1 = { x: w * 0.3, y: h / 2, mass: 5.0 };
                            var m2 = { x: w * 0.7, y: h / 2, mass: 3.0 };
                            var dragging = null;
                            var G_DISPLAY = 50000;

                            var m1Slider = VizEngine.createSlider(controls, 'm\u2081', 1, 10, 5, 0.5, function (v) { m1.mass = v; });
                            var m2Slider = VizEngine.createSlider(controls, 'm\u2082', 1, 10, 3, 0.5, function (v) { m2.mass = v; });

                            function getForce() {
                                var dx = m2.x - m1.x, dy = m2.y - m1.y;
                                var dist = Math.sqrt(dx * dx + dy * dy);
                                if (dist < 40) dist = 40;
                                var F = G_DISPLAY * m1.mass * m2.mass / (dist * dist);
                                return { F: F, dist: dist, ux: dx / dist, uy: dy / dist };
                            }

                            function draw() {
                                viz.clear();

                                var f = getForce();
                                var arrowScale = Math.min(f.F * 2, 120);

                                // Field lines (radial from both masses)
                                for (var mi = 0; mi < 2; mi++) {
                                    var mx = mi === 0 ? m1.x : m2.x;
                                    var my = mi === 0 ? m1.y : m2.y;
                                    var mass = mi === 0 ? m1.mass : m2.mass;
                                    for (var a = 0; a < 12; a++) {
                                        var angle = a * Math.PI * 2 / 12;
                                        var lineLen = 20 + mass * 8;
                                        ctx.strokeStyle = 'rgba(88,166,255,0.08)';
                                        ctx.lineWidth = 1;
                                        ctx.beginPath();
                                        ctx.moveTo(mx + Math.cos(angle) * (15 + mass * 2), my + Math.sin(angle) * (15 + mass * 2));
                                        ctx.lineTo(mx + Math.cos(angle) * lineLen, my + Math.sin(angle) * lineLen);
                                        ctx.stroke();
                                    }
                                }

                                // Distance line
                                ctx.strokeStyle = 'rgba(200,200,200,0.2)';
                                ctx.lineWidth = 1;
                                ctx.setLineDash([4, 4]);
                                ctx.beginPath();
                                ctx.moveTo(m1.x, m1.y);
                                ctx.lineTo(m2.x, m2.y);
                                ctx.stroke();
                                ctx.setLineDash([]);

                                // Distance label
                                var midX = (m1.x + m2.x) / 2, midY = (m1.y + m2.y) / 2;
                                var rPx = f.dist;
                                viz.screenText('r = ' + (rPx / 40).toFixed(1) + ' units', midX, midY - 15, viz.colors.text, 11);

                                // Force arrows
                                var alpha = VizEngine.clamp(f.F / 8, 0.3, 1.0);

                                // F on m1 (toward m2)
                                ctx.save();
                                ctx.shadowColor = viz.colors.orange;
                                ctx.shadowBlur = 8 * alpha;
                                ctx.strokeStyle = 'rgba(240,136,62,' + alpha + ')';
                                ctx.lineWidth = 3;
                                ctx.beginPath();
                                ctx.moveTo(m1.x + f.ux * 20, m1.y + f.uy * 20);
                                ctx.lineTo(m1.x + f.ux * (20 + arrowScale), m1.y + f.uy * (20 + arrowScale));
                                ctx.stroke();
                                var tipX1 = m1.x + f.ux * (20 + arrowScale);
                                var tipY1 = m1.y + f.uy * (20 + arrowScale);
                                var a1 = Math.atan2(f.uy, f.ux);
                                ctx.fillStyle = 'rgba(240,136,62,' + alpha + ')';
                                ctx.beginPath();
                                ctx.moveTo(tipX1, tipY1);
                                ctx.lineTo(tipX1 - 10 * Math.cos(a1 - 0.35), tipY1 - 10 * Math.sin(a1 - 0.35));
                                ctx.lineTo(tipX1 - 10 * Math.cos(a1 + 0.35), tipY1 - 10 * Math.sin(a1 + 0.35));
                                ctx.closePath();
                                ctx.fill();
                                ctx.restore();

                                // F on m2 (toward m1)
                                ctx.save();
                                ctx.shadowColor = viz.colors.orange;
                                ctx.shadowBlur = 8 * alpha;
                                ctx.strokeStyle = 'rgba(240,136,62,' + alpha + ')';
                                ctx.lineWidth = 3;
                                ctx.beginPath();
                                ctx.moveTo(m2.x - f.ux * 20, m2.y - f.uy * 20);
                                ctx.lineTo(m2.x - f.ux * (20 + arrowScale), m2.y - f.uy * (20 + arrowScale));
                                ctx.stroke();
                                var tipX2 = m2.x - f.ux * (20 + arrowScale);
                                var tipY2 = m2.y - f.uy * (20 + arrowScale);
                                var a2 = Math.atan2(-f.uy, -f.ux);
                                ctx.fillStyle = 'rgba(240,136,62,' + alpha + ')';
                                ctx.beginPath();
                                ctx.moveTo(tipX2, tipY2);
                                ctx.lineTo(tipX2 - 10 * Math.cos(a2 - 0.35), tipY2 - 10 * Math.sin(a2 - 0.35));
                                ctx.lineTo(tipX2 - 10 * Math.cos(a2 + 0.35), tipY2 - 10 * Math.sin(a2 + 0.35));
                                ctx.closePath();
                                ctx.fill();
                                ctx.restore();

                                // Draw masses as glowing balls
                                for (var bi = 0; bi < 2; bi++) {
                                    var bx = bi === 0 ? m1.x : m2.x;
                                    var by = bi === 0 ? m1.y : m2.y;
                                    var bm = bi === 0 ? m1.mass : m2.mass;
                                    var br = 8 + bm * 1.5;
                                    var bcol = bi === 0 ? viz.colors.blue : viz.colors.teal;

                                    var glow = ctx.createRadialGradient(bx, by, br * 0.3, bx, by, br * 3);
                                    glow.addColorStop(0, bcol + '44');
                                    glow.addColorStop(1, bcol + '00');
                                    ctx.fillStyle = glow;
                                    ctx.beginPath();
                                    ctx.arc(bx, by, br * 3, 0, Math.PI * 2);
                                    ctx.fill();

                                    ctx.fillStyle = bcol;
                                    ctx.beginPath();
                                    ctx.arc(bx, by, br, 0, Math.PI * 2);
                                    ctx.fill();
                                    ctx.fillStyle = 'rgba(255,255,255,0.3)';
                                    ctx.beginPath();
                                    ctx.arc(bx - br * 0.25, by - br * 0.25, br * 0.35, 0, Math.PI * 2);
                                    ctx.fill();

                                    viz.screenText('m' + (bi + 1) + ' = ' + bm.toFixed(1), bx, by + br + 16, bcol, 11);
                                }

                                // Force magnitude display
                                var forceDisplay = f.F.toFixed(2);
                                viz.screenText('F = G m\u2081m\u2082 / r\u00B2 = ' + forceDisplay + ' (arb.)', w / 2, 22, viz.colors.gold, 13, 'center');

                                // 1/r^2 curve in corner
                                var graphX = w - 160, graphY = h - 110, graphW = 140, graphH = 90;
                                ctx.fillStyle = 'rgba(12,12,32,0.85)';
                                ctx.fillRect(graphX, graphY, graphW, graphH);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.strokeRect(graphX, graphY, graphW, graphH);
                                viz.screenText('F vs r', graphX + graphW / 2, graphY + 10, viz.colors.text, 9);
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                for (var gi = 0; gi <= 100; gi++) {
                                    var gr = 0.3 + gi / 100 * 3.7;
                                    var gf = 1 / (gr * gr);
                                    var gx = graphX + 10 + (gi / 100) * (graphW - 20);
                                    var gy = graphY + graphH - 10 - gf * (graphH - 25);
                                    gy = Math.max(graphY + 10, gy);
                                    if (gi === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
                                }
                                ctx.stroke();

                                // Current point on graph
                                var curR = rPx / 40;
                                if (curR > 0.3 && curR < 4) {
                                    var curF = 1 / (curR * curR);
                                    var cpx = graphX + 10 + ((curR - 0.3) / 3.7) * (graphW - 20);
                                    var cpy = graphY + graphH - 10 - curF * (graphH - 25);
                                    cpy = Math.max(graphY + 10, cpy);
                                    ctx.fillStyle = viz.colors.gold;
                                    ctx.beginPath();
                                    ctx.arc(cpx, cpy, 4, 0, Math.PI * 2);
                                    ctx.fill();
                                }
                            }

                            // Mouse drag handling
                            viz.canvas.addEventListener('mousedown', function (e) {
                                var rect = viz.canvas.getBoundingClientRect();
                                var mx = e.clientX - rect.left, my = e.clientY - rect.top;
                                if (Math.sqrt((mx - m1.x) * (mx - m1.x) + (my - m1.y) * (my - m1.y)) < 30) dragging = m1;
                                else if (Math.sqrt((mx - m2.x) * (mx - m2.x) + (my - m2.y) * (my - m2.y)) < 30) dragging = m2;
                            });
                            viz.canvas.addEventListener('mousemove', function (e) {
                                if (!dragging) return;
                                var rect = viz.canvas.getBoundingClientRect();
                                dragging.x = VizEngine.clamp(e.clientX - rect.left, 30, w - 30);
                                dragging.y = VizEngine.clamp(e.clientY - rect.top, 30, h - 30);
                            });
                            viz.canvas.addEventListener('mouseup', function () { dragging = null; });
                            viz.canvas.addEventListener('mouseleave', function () { dragging = null; });

                            // Touch support
                            viz.canvas.addEventListener('touchstart', function (e) {
                                var rect = viz.canvas.getBoundingClientRect();
                                var mx = e.touches[0].clientX - rect.left, my = e.touches[0].clientY - rect.top;
                                if (Math.sqrt((mx - m1.x) * (mx - m1.x) + (my - m1.y) * (my - m1.y)) < 40) dragging = m1;
                                else if (Math.sqrt((mx - m2.x) * (mx - m2.x) + (my - m2.y) * (my - m2.y)) < 40) dragging = m2;
                                if (dragging) e.preventDefault();
                            }, { passive: false });
                            viz.canvas.addEventListener('touchmove', function (e) {
                                if (!dragging) return;
                                e.preventDefault();
                                var rect = viz.canvas.getBoundingClientRect();
                                dragging.x = VizEngine.clamp(e.touches[0].clientX - rect.left, 30, w - 30);
                                dragging.y = VizEngine.clamp(e.touches[0].clientY - rect.top, 30, h - 30);
                            }, { passive: false });
                            viz.canvas.addEventListener('touchend', function () { dragging = null; });

                            viz.animate(draw);
                            return viz;
                        }
                    }
                ],
                exercises: [
                    {
                        question: 'Two 1000 kg cars are parked 10 m apart. Calculate the gravitational force between them. Why don\'t you notice this force?',
                        hint: 'Use \\(F = Gm_1m_2/r^2\\). Compare the result to everyday forces.',
                        solution: '\\(F = (6.674 \\times 10^{-11})(1000)(1000)/(10^2) = 6.674 \\times 10^{-7}\\,\\text{N}\\). This is about 0.07 milligrams of weight, completely imperceptible. Gravity is extraordinarily weak between everyday objects; it only becomes important when at least one mass is astronomically large.'
                    },
                    {
                        question: 'If you move to a planet where you are three times farther from the center than on Earth (same mass as Earth), what fraction of your Earth-weight would you feel?',
                        hint: 'Distance triples, so the force changes by what factor?',
                        solution: 'Force scales as \\(1/r^2\\). Triple the distance means \\(F = F_0/3^2 = F_0/9\\). You would weigh 1/9 of your Earth-weight.'
                    }
                ]
            },

            // ============================================================
            // Section 3: Calculating g from G
            // ============================================================
            {
                id: 'g-from-G',
                title: 'Calculating g from G',
                content: `
<h2>Connecting \\(G\\) and \\(g\\)</h2>

<p>We already know from experience that objects near Earth's surface accelerate at \\(g \\approx 9.8\\,\\text{m/s}^2\\). But where does this number come from? Newton's law gives us the answer.</p>

<p>A mass \\(m\\) at Earth's surface experiences gravitational force:</p>

\\[F = G\\frac{M_E\\, m}{R_E^2}\\]

<p>By Newton's second law, \\(F = ma\\), so the gravitational acceleration is:</p>

<div class="env-block theorem">
<div class="env-title">Surface gravity</div>
<div class="env-body">
\\[g = \\frac{GM_E}{R_E^2}\\]
<p>The acceleration due to gravity at a planet's surface depends only on the planet's mass \\(M\\) and radius \\(R\\), not on the mass of the falling object. This explains why all objects fall at the same rate (in vacuum).</p>
</div>
</div>

<p>Let us verify: \\(g = \\frac{(6.674 \\times 10^{-11})(5.97 \\times 10^{24})}{(6.37 \\times 10^6)^2} = \\frac{3.985 \\times 10^{14}}{4.058 \\times 10^{13}} \\approx 9.82\\,\\text{m/s}^2\\). Spot on.</p>

<h3>Gravity on other worlds</h3>

<p>The same formula works for any spherical body. Mars has \\(M_{\\text{Mars}} = 6.42 \\times 10^{23}\\,\\text{kg}\\) and \\(R_{\\text{Mars}} = 3.39 \\times 10^6\\,\\text{m}\\), giving:</p>

\\[g_{\\text{Mars}} = \\frac{(6.674 \\times 10^{-11})(6.42 \\times 10^{23})}{(3.39 \\times 10^6)^2} \\approx 3.7\\,\\text{m/s}^2\\]

<p>About 38% of Earth's gravity. On the Moon, it is about 1.6 m/s\\(^2\\) (16% of Earth's).</p>

<div class="viz-placeholder" data-viz="viz-surface-gravity"></div>

<div class="env-block warning">
<div class="env-title">Common misconception</div>
<div class="env-body">
<p>A bigger planet does not automatically mean stronger gravity. What matters is the ratio \\(M/R^2\\). Saturn is 95 times Earth's mass but has such a large radius that its surface gravity is only about 1.07g. A very dense, compact body can have enormous surface gravity (neutron stars!).</p>
</div>
</div>

<h3>Variation of \\(g\\) with altitude</h3>

<p>At height \\(h\\) above the surface:</p>

\\[g(h) = \\frac{GM_E}{(R_E + h)^2} = g_0 \\left(\\frac{R_E}{R_E + h}\\right)^2\\]

<p>At 400 km altitude (the ISS), \\(g \\approx 8.7\\,\\text{m/s}^2\\), still about 89% of surface gravity. Astronauts feel "weightless" not because gravity is absent, but because they are in free fall alongside the station.</p>
`,
                visualizations: [
                    {
                        id: 'viz-surface-gravity',
                        title: 'Surface Gravity Calculator',
                        description: 'Adjust mass and radius to see how surface gravity changes. Solar system bodies are marked for reference.',
                        setup: function (body, controls) {
                            var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                            var ctx = viz.ctx;
                            var w = viz.width, h = viz.height;

                            // Solar system data: [name, mass/M_earth, radius/R_earth, color]
                            var bodies = [
                                ['Mercury', 0.0553, 0.383, '#a0896e'],
                                ['Venus', 0.815, 0.949, '#e6c87a'],
                                ['Earth', 1.0, 1.0, '#58a6ff'],
                                ['Moon', 0.0123, 0.273, '#c8c8d0'],
                                ['Mars', 0.107, 0.532, '#d4694a'],
                                ['Jupiter', 317.8, 11.21, '#d4a556'],
                                ['Saturn', 95.2, 9.45, '#e8d08a'],
                                ['Uranus', 14.5, 4.01, '#7ec8c8'],
                                ['Neptune', 17.1, 3.88, '#4466cc']
                            ];

                            var massRatio = 1.0;
                            var radiusRatio = 1.0;

                            VizEngine.createSlider(controls, 'M/M\u2091', 0.01, 20, 1, 0.01, function (v) { massRatio = v; });
                            VizEngine.createSlider(controls, 'R/R\u2091', 0.1, 12, 1, 0.1, function (v) { radiusRatio = v; });

                            function draw() {
                                viz.clear();

                                var gCustom = massRatio / (radiusRatio * radiusRatio);
                                var gEarth = 9.81;

                                // Planet visualization (left side)
                                var planetCx = w * 0.25, planetCy = h * 0.5;
                                var maxPlanetR = Math.min(w * 0.2, h * 0.35);
                                var planetR = VizEngine.clamp(radiusRatio / 12 * maxPlanetR, 8, maxPlanetR);

                                // Atmosphere glow
                                var pGlow = ctx.createRadialGradient(planetCx, planetCy, planetR * 0.5, planetCx, planetCy, planetR * 2);
                                pGlow.addColorStop(0, 'rgba(88,166,255,0.12)');
                                pGlow.addColorStop(1, 'rgba(88,166,255,0)');
                                ctx.fillStyle = pGlow;
                                ctx.beginPath();
                                ctx.arc(planetCx, planetCy, planetR * 2, 0, Math.PI * 2);
                                ctx.fill();

                                // Planet
                                var intensity = VizEngine.clamp(gCustom / 3, 0.3, 1.0);
                                var hue = VizEngine.lerp(200, 30, VizEngine.clamp(gCustom / 5, 0, 1));
                                var pGrad = ctx.createRadialGradient(planetCx - planetR * 0.3, planetCy - planetR * 0.3, planetR * 0.1, planetCx, planetCy, planetR);
                                pGrad.addColorStop(0, VizEngine.hsl(hue, 60, 65));
                                pGrad.addColorStop(1, VizEngine.hsl(hue, 50, 25));
                                ctx.fillStyle = pGrad;
                                ctx.beginPath();
                                ctx.arc(planetCx, planetCy, planetR, 0, Math.PI * 2);
                                ctx.fill();

                                // Gravity arrows around planet
                                var nArrows = 8;
                                var arrowLen = VizEngine.clamp(gCustom * 15, 5, 80);
                                for (var ai = 0; ai < nArrows; ai++) {
                                    var aa = ai * Math.PI * 2 / nArrows;
                                    var startDist = planetR + 8;
                                    var sx = planetCx + Math.cos(aa) * startDist;
                                    var sy = planetCy + Math.sin(aa) * startDist;
                                    var ex = planetCx + Math.cos(aa) * (startDist - arrowLen);
                                    var ey = planetCy + Math.sin(aa) * (startDist - arrowLen);

                                    var arrowAlpha = VizEngine.clamp(intensity, 0.3, 0.8);
                                    ctx.strokeStyle = 'rgba(240,136,62,' + arrowAlpha + ')';
                                    ctx.lineWidth = 2;
                                    ctx.beginPath();
                                    ctx.moveTo(sx, sy);
                                    ctx.lineTo(ex, ey);
                                    ctx.stroke();

                                    var aAngle = Math.atan2(ey - sy, ex - sx);
                                    ctx.fillStyle = 'rgba(240,136,62,' + arrowAlpha + ')';
                                    ctx.beginPath();
                                    ctx.moveTo(ex, ey);
                                    ctx.lineTo(ex - 7 * Math.cos(aAngle - 0.4), ey - 7 * Math.sin(aAngle - 0.4));
                                    ctx.lineTo(ex - 7 * Math.cos(aAngle + 0.4), ey - 7 * Math.sin(aAngle + 0.4));
                                    ctx.closePath();
                                    ctx.fill();
                                }

                                viz.screenText('g = ' + (gCustom * gEarth).toFixed(2) + ' m/s\u00B2', planetCx, planetCy + planetR + arrowLen + 20, viz.colors.gold, 13, 'center');
                                viz.screenText('(' + gCustom.toFixed(2) + ' g)', planetCx, planetCy + planetR + arrowLen + 36, viz.colors.text, 11, 'center');

                                // Bar chart (right side)
                                var chartX = w * 0.52, chartY = h - 30;
                                var chartW = w * 0.44, chartH = h - 60;
                                var maxG = 3.0;

                                // Axis
                                ctx.strokeStyle = viz.colors.axis;
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.moveTo(chartX, chartY);
                                ctx.lineTo(chartX, chartY - chartH);
                                ctx.stroke();
                                ctx.beginPath();
                                ctx.moveTo(chartX, chartY);
                                ctx.lineTo(chartX + chartW, chartY);
                                ctx.stroke();
                                viz.screenText('g (relative to Earth)', chartX + chartW / 2, 14, viz.colors.text, 10);

                                // Grid lines
                                for (var gl = 0; gl <= 3; gl++) {
                                    var gy = chartY - (gl / maxG) * chartH;
                                    ctx.strokeStyle = 'rgba(100,100,150,0.2)';
                                    ctx.beginPath();
                                    ctx.moveTo(chartX, gy);
                                    ctx.lineTo(chartX + chartW, gy);
                                    ctx.stroke();
                                    viz.screenText(gl.toString(), chartX - 12, gy, viz.colors.text, 9, 'right');
                                }

                                // Bodies bars
                                var barW = (chartW - 20) / (bodies.length + 1) - 3;
                                for (var bi = 0; bi < bodies.length; bi++) {
                                    var bd = bodies[bi];
                                    var bg = bd[1] / (bd[2] * bd[2]);
                                    var barH = (bg / maxG) * chartH;
                                    barH = Math.min(barH, chartH);
                                    var bx = chartX + 10 + bi * (barW + 3);

                                    ctx.fillStyle = bd[3] + '88';
                                    ctx.fillRect(bx, chartY - barH, barW, barH);
                                    ctx.strokeStyle = bd[3];
                                    ctx.lineWidth = 1;
                                    ctx.strokeRect(bx, chartY - barH, barW, barH);

                                    ctx.save();
                                    ctx.translate(bx + barW / 2, chartY + 8);
                                    ctx.rotate(-0.5);
                                    ctx.fillStyle = viz.colors.text;
                                    ctx.font = '8px -apple-system,sans-serif';
                                    ctx.textAlign = 'left';
                                    ctx.fillText(bd[0], 0, 0);
                                    ctx.restore();
                                }

                                // Custom bar
                                var customBarH = (gCustom / maxG) * chartH;
                                customBarH = Math.min(customBarH, chartH);
                                var cbx = chartX + 10 + bodies.length * (barW + 3);
                                ctx.fillStyle = viz.colors.gold + '88';
                                ctx.fillRect(cbx, chartY - customBarH, barW, customBarH);
                                ctx.strokeStyle = viz.colors.gold;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(cbx, chartY - customBarH, barW, customBarH);
                                ctx.save();
                                ctx.translate(cbx + barW / 2, chartY + 8);
                                ctx.rotate(-0.5);
                                ctx.fillStyle = viz.colors.gold;
                                ctx.font = 'bold 9px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.fillText('Custom', 0, 0);
                                ctx.restore();
                            }

                            viz.animate(draw);
                            return viz;
                        }
                    }
                ],
                exercises: [
                    {
                        question: 'Calculate the surface gravity on a planet with twice Earth\'s mass and twice Earth\'s radius.',
                        hint: 'Use \\(g = GM/R^2\\). How does doubling both \\(M\\) and \\(R\\) change the ratio \\(M/R^2\\)?',
                        solution: '\\(g = G(2M_E)/(2R_E)^2 = G \\cdot 2M_E / (4R_E^2) = \\frac{1}{2}\\cdot GM_E/R_E^2 = g_E/2 \\approx 4.9\\,\\text{m/s}^2\\). Despite being twice as massive, the planet has only half Earth\'s surface gravity because the surface is so much farther from the center.'
                    },
                    {
                        question: 'At what altitude above Earth\'s surface is the gravitational acceleration exactly half its surface value?',
                        hint: 'Set \\(g(h) = g_0/2\\) and solve for \\(h\\).',
                        solution: '\\(g_0/2 = g_0 R_E^2/(R_E+h)^2\\). So \\((R_E+h)^2 = 2R_E^2\\), giving \\(R_E + h = R_E\\sqrt{2}\\), hence \\(h = R_E(\\sqrt{2}-1) \\approx 0.414 R_E \\approx 2640\\,\\text{km}\\).'
                    }
                ]
            },

            // ============================================================
            // Section 4: Gravitational Field
            // ============================================================
            {
                id: 'gravitational-field',
                title: 'Gravitational Field',
                content: `
<h2>The Gravitational Field</h2>

<p>Rather than thinking of gravity as "action at a distance," we can adopt a field perspective: a mass creates a <strong>gravitational field</strong> throughout space, and any other mass placed in that field experiences a force.</p>

<div class="env-block definition">
<div class="env-title">Definition: Gravitational field strength</div>
<div class="env-body">
<p>The gravitational field \\(\\vec{g}\\) at a point is the gravitational force per unit mass that a test mass would experience there:</p>
\\[\\vec{g} = \\frac{\\vec{F}}{m} = -\\frac{GM}{r^2}\\hat{r}\\]
<p>Units: \\(\\text{N/kg}\\) (equivalently, \\(\\text{m/s}^2\\)). The field points toward the source mass.</p>
</div>
</div>

<p>The field concept is powerful because:</p>
<ul>
    <li>The field exists whether or not a test mass is present.</li>
    <li>Fields from multiple masses simply add as vectors (<strong>superposition</strong>).</li>
    <li>It naturally connects to potential energy and the modern view of gravity.</li>
</ul>

<div class="viz-placeholder" data-viz="viz-grav-field"></div>

<h3>Superposition of gravitational fields</h3>

<p>When multiple masses are present, the total field at any point is the vector sum of the individual fields:</p>

\\[\\vec{g}_{\\text{total}} = \\vec{g}_1 + \\vec{g}_2 + \\cdots = -\\sum_i \\frac{G M_i}{r_i^2}\\hat{r}_i\\]

<p>This is the <strong>principle of superposition</strong>. In the visualization above, you can see how the field lines bend and distort when two masses are close together. Between the masses, the fields partially cancel; on the far sides, they reinforce.</p>

<div class="env-block example">
<div class="env-title">Example: Lagrange point L1</div>
<div class="env-body">
<p>Between the Earth and the Sun, there is a point where the gravitational pulls exactly cancel (in the rotating frame). This is the L1 Lagrange point, about 1.5 million km from Earth toward the Sun. The James Webb Space Telescope orbits near L2, which is on the opposite side.</p>
</div>
</div>
`,
                visualizations: [
                    {
                        id: 'viz-grav-field',
                        title: 'Gravitational Field Visualization',
                        description: 'Drag the masses to see how the gravitational field changes. Arrow size and color indicate field strength: red/large = strong, blue/small = weak. Toggle between single-mass and two-mass mode.',
                        setup: function (body, controls) {
                            var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                            var ctx = viz.ctx;
                            var w = viz.width, h = viz.height;

                            var masses = [
                                { x: w * 0.35, y: h / 2, mass: 8 },
                                { x: w * 0.65, y: h / 2, mass: 5 }
                            ];
                            var showSecond = true;
                            var dragging = null;

                            var twoBtn = VizEngine.createButton(controls, 'Toggle 2nd mass', function () {
                                showSecond = !showSecond;
                                twoBtn.textContent = showSecond ? 'Hide 2nd mass' : 'Show 2nd mass';
                            });
                            VizEngine.createSlider(controls, 'M\u2081', 1, 15, 8, 1, function (v) { masses[0].mass = v; });
                            VizEngine.createSlider(controls, 'M\u2082', 1, 15, 5, 1, function (v) { masses[1].mass = v; });

                            function fieldAt(px, py) {
                                var gx = 0, gy = 0;
                                var nMasses = showSecond ? 2 : 1;
                                for (var i = 0; i < nMasses; i++) {
                                    var dx = masses[i].x - px, dy = masses[i].y - py;
                                    var dist2 = dx * dx + dy * dy;
                                    if (dist2 < 400) dist2 = 400;
                                    var dist = Math.sqrt(dist2);
                                    var strength = masses[i].mass * 500 / dist2;
                                    gx += strength * dx / dist;
                                    gy += strength * dy / dist;
                                }
                                return { gx: gx, gy: gy, mag: Math.sqrt(gx * gx + gy * gy) };
                            }

                            function draw() {
                                viz.clear();

                                // Draw field arrows on grid
                                var spacing = 35;
                                var maxMag = 0;
                                var arrows = [];
                                for (var px = spacing / 2; px < w; px += spacing) {
                                    for (var py = spacing / 2; py < h; py += spacing) {
                                        var f = fieldAt(px, py);
                                        if (f.mag > maxMag) maxMag = f.mag;
                                        arrows.push({ x: px, y: py, gx: f.gx, gy: f.gy, mag: f.mag });
                                    }
                                }

                                for (var ai = 0; ai < arrows.length; ai++) {
                                    var ar = arrows[ai];
                                    var normMag = ar.mag / (maxMag + 0.001);
                                    var arrowLen = VizEngine.clamp(normMag * spacing * 0.7, 2, spacing * 0.6);
                                    var ux = ar.gx / (ar.mag + 0.001);
                                    var uy = ar.gy / (ar.mag + 0.001);

                                    // Color: hot (red/orange) near, cool (blue/purple) far
                                    var hue = VizEngine.lerp(240, 0, VizEngine.clamp(normMag * 2, 0, 1));
                                    var sat = 70 + normMag * 30;
                                    var lum = 30 + normMag * 40;
                                    var col = VizEngine.hsl(hue, sat, lum);
                                    var alpha = VizEngine.clamp(0.3 + normMag * 0.7, 0.2, 0.9);

                                    ctx.globalAlpha = alpha;
                                    ctx.strokeStyle = col;
                                    ctx.lineWidth = 0.8 + normMag * 1.5;
                                    ctx.beginPath();
                                    ctx.moveTo(ar.x, ar.y);
                                    ctx.lineTo(ar.x + ux * arrowLen, ar.y + uy * arrowLen);
                                    ctx.stroke();

                                    // Arrowhead
                                    if (arrowLen > 4) {
                                        var tipX = ar.x + ux * arrowLen;
                                        var tipY = ar.y + uy * arrowLen;
                                        var aAngle = Math.atan2(uy, ux);
                                        var hs = 3 + normMag * 3;
                                        ctx.fillStyle = col;
                                        ctx.beginPath();
                                        ctx.moveTo(tipX, tipY);
                                        ctx.lineTo(tipX - hs * Math.cos(aAngle - 0.5), tipY - hs * Math.sin(aAngle - 0.5));
                                        ctx.lineTo(tipX - hs * Math.cos(aAngle + 0.5), tipY - hs * Math.sin(aAngle + 0.5));
                                        ctx.closePath();
                                        ctx.fill();
                                    }
                                }
                                ctx.globalAlpha = 1;

                                // Draw masses
                                var nMasses = showSecond ? 2 : 1;
                                for (var mi = 0; mi < nMasses; mi++) {
                                    var mx = masses[mi].x, my = masses[mi].y;
                                    var mr = 6 + masses[mi].mass * 0.8;
                                    var mcol = mi === 0 ? viz.colors.gold : viz.colors.cyan;

                                    // Glow
                                    var glow = ctx.createRadialGradient(mx, my, mr * 0.3, mx, my, mr * 4);
                                    glow.addColorStop(0, mcol + '55');
                                    glow.addColorStop(1, mcol + '00');
                                    ctx.fillStyle = glow;
                                    ctx.beginPath();
                                    ctx.arc(mx, my, mr * 4, 0, Math.PI * 2);
                                    ctx.fill();

                                    // Mass body
                                    var mGrad = ctx.createRadialGradient(mx - mr * 0.3, my - mr * 0.3, 1, mx, my, mr);
                                    mGrad.addColorStop(0, '#fff');
                                    mGrad.addColorStop(0.3, mcol);
                                    mGrad.addColorStop(1, mcol + '88');
                                    ctx.fillStyle = mGrad;
                                    ctx.beginPath();
                                    ctx.arc(mx, my, mr, 0, Math.PI * 2);
                                    ctx.fill();

                                    viz.screenText('M' + (mi + 1) + '=' + masses[mi].mass, mx, my + mr + 14, mcol, 10);
                                }

                                // Color legend
                                var legX = 10, legY = h - 22;
                                for (var li = 0; li < 80; li++) {
                                    var lf = li / 79;
                                    var lhue = VizEngine.lerp(240, 0, lf);
                                    ctx.fillStyle = VizEngine.hsl(lhue, 80, 40 + lf * 30);
                                    ctx.fillRect(legX + li * 1.5, legY, 2, 10);
                                }
                                viz.screenText('weak', legX, legY - 5, viz.colors.text, 8, 'left');
                                viz.screenText('strong', legX + 125, legY - 5, viz.colors.text, 8, 'right');

                                viz.screenText('Drag masses to explore the field', w / 2, 14, viz.colors.text, 11);
                            }

                            // Drag handling
                            viz.canvas.addEventListener('mousedown', function (e) {
                                var rect = viz.canvas.getBoundingClientRect();
                                var mx = e.clientX - rect.left, my = e.clientY - rect.top;
                                var nM = showSecond ? 2 : 1;
                                for (var i = 0; i < nM; i++) {
                                    if (Math.sqrt((mx - masses[i].x) * (mx - masses[i].x) + (my - masses[i].y) * (my - masses[i].y)) < 30) {
                                        dragging = masses[i]; break;
                                    }
                                }
                            });
                            viz.canvas.addEventListener('mousemove', function (e) {
                                if (!dragging) return;
                                var rect = viz.canvas.getBoundingClientRect();
                                dragging.x = VizEngine.clamp(e.clientX - rect.left, 20, w - 20);
                                dragging.y = VizEngine.clamp(e.clientY - rect.top, 20, h - 20);
                            });
                            viz.canvas.addEventListener('mouseup', function () { dragging = null; });
                            viz.canvas.addEventListener('mouseleave', function () { dragging = null; });
                            viz.canvas.addEventListener('touchstart', function (e) {
                                var rect = viz.canvas.getBoundingClientRect();
                                var mx = e.touches[0].clientX - rect.left, my = e.touches[0].clientY - rect.top;
                                var nM = showSecond ? 2 : 1;
                                for (var i = 0; i < nM; i++) {
                                    if (Math.sqrt((mx - masses[i].x) * (mx - masses[i].x) + (my - masses[i].y) * (my - masses[i].y)) < 40) {
                                        dragging = masses[i]; e.preventDefault(); break;
                                    }
                                }
                            }, { passive: false });
                            viz.canvas.addEventListener('touchmove', function (e) {
                                if (!dragging) return;
                                e.preventDefault();
                                var rect = viz.canvas.getBoundingClientRect();
                                dragging.x = VizEngine.clamp(e.touches[0].clientX - rect.left, 20, w - 20);
                                dragging.y = VizEngine.clamp(e.touches[0].clientY - rect.top, 20, h - 20);
                            }, { passive: false });
                            viz.canvas.addEventListener('touchend', function () { dragging = null; });

                            viz.animate(draw);
                            return viz;
                        }
                    }
                ],
                exercises: [
                    {
                        question: 'Two equal masses \\(M\\) are placed a distance \\(2d\\) apart. What is the gravitational field at the midpoint? At a point on the perpendicular bisector, distance \\(d\\) from the midpoint?',
                        hint: 'At the midpoint, the two fields point in opposite directions. On the perpendicular bisector, use vector addition.',
                        solution: 'At the midpoint, the two fields are equal in magnitude but opposite in direction, so they cancel: \\(\\vec{g} = 0\\). On the perpendicular bisector at distance \\(d\\) from the midpoint, each mass is at distance \\(r = \\sqrt{d^2 + d^2} = d\\sqrt{2}\\). Each field has magnitude \\(GM/(2d^2)\\). The horizontal components cancel, while the vertical components add. Each vertical component is \\(GM/(2d^2) \\cdot d/(d\\sqrt{2}) = GM/(2d^2\\sqrt{2})\\). Total: \\(g = 2 \\cdot GM/(2d^2\\sqrt{2}) = GM\\sqrt{2}/(2d^2)\\), directed toward the midpoint of the line joining the masses.'
                    }
                ]
            },

            // ============================================================
            // Section 5: Weighing the Earth (Cavendish)
            // ============================================================
            {
                id: 'cavendish',
                title: 'Weighing the Earth',
                content: `
<h2>The Cavendish Experiment</h2>

<p>Newton's law tells us \\(F = GMm/r^2\\), and we can measure \\(g = GM_E/R_E^2\\) easily. But to find Earth's mass \\(M_E\\), we need to know \\(G\\). The gravitational constant was first measured by Henry Cavendish in 1798, over a century after Newton.</p>

<div class="env-block definition">
<div class="env-title">The Cavendish Experiment</div>
<div class="env-body">
<p>Two small lead balls on a light rod (a torsion balance) are attracted to two large lead balls placed nearby. The tiny twist of the wire measures the gravitational force between the balls, allowing \\(G\\) to be determined.</p>
</div>
</div>

<p>Cavendish's result gave \\(G \\approx 6.74 \\times 10^{-11}\\,\\text{N}\\cdot\\text{m}^2/\\text{kg}^2\\), remarkably close to the modern value of \\(6.674 \\times 10^{-11}\\). Once \\(G\\) is known:</p>

\\[M_E = \\frac{g R_E^2}{G} = \\frac{(9.81)(6.37 \\times 10^6)^2}{6.674 \\times 10^{-11}} \\approx 5.97 \\times 10^{24}\\,\\text{kg}\\]

<div class="env-block remark">
<div class="env-title">"Weighing the Earth"</div>
<div class="env-body">
<p>Cavendish's paper was titled "Experiments to Determine the Density of the Earth." He found Earth's average density to be about 5.4 times that of water, implying that Earth's interior must be much denser than surface rocks (2.5 to 3 g/cm\\(^3\\)). This was early evidence for a dense metallic core.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-cavendish"></div>

<h3>Why \\(G\\) is so hard to measure</h3>

<p>The gravitational constant remains the least precisely known fundamental constant. The force between two 1 kg masses 1 m apart is only \\(6.7 \\times 10^{-11}\\,\\text{N}\\), about the weight of a single bacterium. Measuring such tiny forces requires extraordinary experimental care: isolation from vibrations, temperature control, and months of data collection.</p>

<div class="env-block intuition">
<div class="env-title">Gravity is incredibly weak</div>
<div class="env-body">
<p>Compare gravity to electromagnetism: the electric force between a proton and electron in a hydrogen atom is about \\(10^{39}\\) times stronger than the gravitational force between them. Gravity only dominates at cosmic scales because most matter is electrically neutral, so electric forces cancel out, while gravity always adds up.</p>
</div>
</div>
`,
                visualizations: [
                    {
                        id: 'viz-cavendish',
                        title: 'The Cavendish Experiment & Earth Mass Calculator',
                        description: 'Interactive torsion balance showing the Cavendish experiment. Adjust the large mass to see how the deflection changes, then use the calculated G to "weigh" the Earth.',
                        setup: function (body, controls) {
                            var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                            var ctx = viz.ctx;
                            var w = viz.width, h = viz.height;

                            var bigMass = 150; // kg
                            var smallMass = 1.5; // kg
                            var armLen = 90; // pixels (half-length)
                            var t = 0;

                            VizEngine.createSlider(controls, 'Big M (kg)', 50, 300, 150, 10, function (v) { bigMass = v; });

                            function draw(ts) {
                                t = ts * 0.001;
                                viz.clear();

                                var cx = w * 0.4, cy = h * 0.5;

                                // Torsion wire
                                ctx.strokeStyle = viz.colors.text;
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.moveTo(cx, cy - 80);
                                ctx.lineTo(cx, cy);
                                ctx.stroke();

                                // Support bracket
                                ctx.strokeStyle = viz.colors.axis;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.moveTo(cx - 20, cy - 82);
                                ctx.lineTo(cx + 20, cy - 82);
                                ctx.stroke();

                                // Calculate deflection angle from big mass attraction
                                var deflection = Math.atan(bigMass * 0.0001) * 0.8;
                                var oscAngle = deflection * (1 - Math.exp(-t * 0.5) * Math.cos(t * 2));

                                // Arm
                                var ax1 = cx - armLen * Math.cos(oscAngle);
                                var ay1 = cy - armLen * Math.sin(oscAngle);
                                var ax2 = cx + armLen * Math.cos(oscAngle);
                                var ay2 = cy + armLen * Math.sin(oscAngle);

                                ctx.strokeStyle = '#888';
                                ctx.lineWidth = 3;
                                ctx.beginPath();
                                ctx.moveTo(ax1, ay1);
                                ctx.lineTo(ax2, ay2);
                                ctx.stroke();

                                // Small masses at arm ends
                                var smR = 7;
                                for (var si = 0; si < 2; si++) {
                                    var sx = si === 0 ? ax1 : ax2;
                                    var sy = si === 0 ? ay1 : ay2;
                                    var sg = ctx.createRadialGradient(sx - 2, sy - 2, 1, sx, sy, smR);
                                    sg.addColorStop(0, '#ccc');
                                    sg.addColorStop(1, '#666');
                                    ctx.fillStyle = sg;
                                    ctx.beginPath();
                                    ctx.arc(sx, sy, smR, 0, Math.PI * 2);
                                    ctx.fill();
                                }

                                // Big masses (stationary, positioned to attract small masses)
                                var bigR = 12 + bigMass * 0.02;
                                var bigPositions = [
                                    { x: cx - armLen - 10, y: cy + 30 },
                                    { x: cx + armLen + 10, y: cy - 30 }
                                ];
                                for (var bi = 0; bi < 2; bi++) {
                                    var bx = bigPositions[bi].x, by = bigPositions[bi].y;
                                    var bg = ctx.createRadialGradient(bx - 3, by - 3, 1, bx, by, bigR);
                                    bg.addColorStop(0, '#c89040');
                                    bg.addColorStop(1, '#8a6020');
                                    ctx.fillStyle = bg;
                                    ctx.beginPath();
                                    ctx.arc(bx, by, bigR, 0, Math.PI * 2);
                                    ctx.fill();
                                    ctx.fillStyle = 'rgba(255,255,255,0.2)';
                                    ctx.beginPath();
                                    ctx.arc(bx - bigR * 0.3, by - bigR * 0.3, bigR * 0.3, 0, Math.PI * 2);
                                    ctx.fill();

                                    // Attraction arrows
                                    var tgtX = bi === 0 ? ax1 : ax2;
                                    var tgtY = bi === 0 ? ay1 : ay2;
                                    var fdx = tgtX - bx, fdy = tgtY - by;
                                    var fd = Math.sqrt(fdx * fdx + fdy * fdy);
                                    if (fd > 1) {
                                        ctx.save();
                                        ctx.shadowColor = viz.colors.orange;
                                        ctx.shadowBlur = 4;
                                        ctx.strokeStyle = viz.colors.orange + '88';
                                        ctx.lineWidth = 1.5;
                                        ctx.setLineDash([3, 3]);
                                        ctx.beginPath();
                                        ctx.moveTo(bx + fdx / fd * (bigR + 2), by + fdy / fd * (bigR + 2));
                                        ctx.lineTo(tgtX - fdx / fd * (smR + 2), tgtY - fdy / fd * (smR + 2));
                                        ctx.stroke();
                                        ctx.setLineDash([]);
                                        ctx.restore();
                                    }
                                }

                                // Labels
                                viz.screenText('m = ' + smallMass + ' kg', ax1 - 15, ay1 - 16, viz.colors.teal, 9);
                                viz.screenText('M = ' + bigMass + ' kg', bigPositions[0].x, bigPositions[0].y + bigR + 14, viz.colors.gold, 10);

                                // Angle indicator
                                var angleDeg = (oscAngle * 180 / Math.PI).toFixed(3);
                                ctx.strokeStyle = viz.colors.purple + '88';
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.arc(cx, cy, 25, 0, -oscAngle, oscAngle > 0);
                                ctx.stroke();
                                viz.screenText('\u03b8 = ' + angleDeg + '\u00b0', cx + 35, cy - 10, viz.colors.purple, 10);

                                // Right side: calculation panel
                                var panelX = w * 0.62, panelY = 30;
                                var panelW = w * 0.35, panelH = h - 60;

                                ctx.fillStyle = 'rgba(20,20,46,0.9)';
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.roundRect(panelX, panelY, panelW, panelH, 8);
                                ctx.fill();
                                ctx.stroke();

                                viz.screenText('"Weighing the Earth"', panelX + panelW / 2, panelY + 20, viz.colors.gold, 13, 'center');

                                var G_val = 6.674e-11;
                                var g_val = 9.81;
                                var R_E = 6.371e6;
                                var M_E = g_val * R_E * R_E / G_val;

                                var lines = [
                                    { text: 'Known from Cavendish:', color: viz.colors.teal, y: 55 },
                                    { text: 'G = 6.674 \u00d7 10\u207b\u00b9\u00b9 N\u00b7m\u00b2/kg\u00b2', color: viz.colors.white, y: 75 },
                                    { text: '', color: '', y: 90 },
                                    { text: 'Known from measurement:', color: viz.colors.teal, y: 105 },
                                    { text: 'g = 9.81 m/s\u00b2', color: viz.colors.white, y: 125 },
                                    { text: 'R\u2091 = 6.371 \u00d7 10\u2076 m', color: viz.colors.white, y: 145 },
                                    { text: '', color: '', y: 160 },
                                    { text: 'Therefore:', color: viz.colors.orange, y: 175 },
                                    { text: 'M\u2091 = gR\u00b2\u2091/G', color: viz.colors.white, y: 195 },
                                    { text: '= ' + M_E.toExponential(2) + ' kg', color: viz.colors.gold, y: 215 },
                                    { text: '', color: '', y: 230 },
                                    { text: 'Average density:', color: viz.colors.teal, y: 245 },
                                    { text: '\u03c1 = M/(4\u03c0R\u00b3/3)', color: viz.colors.white, y: 265 },
                                    { text: '= ' + (M_E / (4 / 3 * Math.PI * Math.pow(R_E, 3))).toFixed(0) + ' kg/m\u00b3', color: viz.colors.gold, y: 285 },
                                    { text: '\u2248 5.5 \u00d7 water density', color: viz.colors.text, y: 305 }
                                ];

                                for (var li = 0; li < lines.length; li++) {
                                    if (lines[li].text) {
                                        viz.screenText(lines[li].text, panelX + 15, panelY + lines[li].y, lines[li].color, 11, 'left');
                                    }
                                }
                            }

                            viz.animate(draw);
                            return viz;
                        }
                    }
                ],
                exercises: [
                    {
                        question: 'If Cavendish had used lead balls four times as massive while keeping everything else the same, how would the deflection angle change?',
                        hint: 'The gravitational force is proportional to the product of the two masses. The torsion balance deflection is proportional to force.',
                        solution: 'Both the big and small masses are quadrupled, so \\(F \\propto M \\cdot m\\) increases by \\(4 \\times 4 = 16\\). The deflection angle (proportional to torque, which is proportional to force) would increase by a factor of 16. In practice, you would also need a stiffer wire to prevent over-deflection.'
                    },
                    {
                        question: 'Using \\(G = 6.674 \\times 10^{-11}\\) and the fact that \\(g_{\\text{Moon}} = 1.62\\,\\text{m/s}^2\\) and \\(R_{\\text{Moon}} = 1.737 \\times 10^6\\,\\text{m}\\), calculate the Moon\'s mass.',
                        hint: 'Use \\(M = gR^2/G\\).',
                        solution: '\\(M_{\\text{Moon}} = g R^2 / G = (1.62)(1.737 \\times 10^6)^2 / (6.674 \\times 10^{-11}) = (1.62)(3.017 \\times 10^{12})/(6.674 \\times 10^{-11}) \\approx 7.33 \\times 10^{22}\\,\\text{kg}\\).'
                    }
                ]
            }
        ]
    });
})();
