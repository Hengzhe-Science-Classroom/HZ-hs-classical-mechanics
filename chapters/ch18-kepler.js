// === Chapter 18: Kepler's Laws & Orbits ===
(function () {
    window.CHAPTERS = window.CHAPTERS || [];

    window.CHAPTERS.push({
        id: 'ch18',
        number: 18,
        title: "Kepler's Laws & Orbits",
        subtitle: 'The geometry of planetary motion',
        file: 'ch18-kepler',

        sections: [
            // ============================================================
            // Section 1: Kepler's First Law (Ellipses)
            // ============================================================
            {
                id: 'first-law',
                title: 'First Law: Ellipses',
                content: `
<h2>Kepler's First Law</h2>

<p>Johannes Kepler spent years analyzing Tycho Brahe's meticulous observations of Mars before reaching a revolutionary conclusion: planetary orbits are not circles.</p>

<div class="env-block theorem">
<div class="env-title">Kepler's First Law (Law of Ellipses)</div>
<div class="env-body">
<p>Every planet moves in an ellipse with the Sun at one focus.</p>
</div>
</div>

<h3>What is an ellipse?</h3>

<p>An ellipse is the set of points where the sum of distances to two fixed points (the <strong>foci</strong>) is constant. It is characterized by:</p>
<ul>
    <li><strong>Semi-major axis \\(a\\):</strong> half the longest diameter</li>
    <li><strong>Semi-minor axis \\(b\\):</strong> half the shortest diameter</li>
    <li><strong>Eccentricity \\(e\\):</strong> how "squashed" the ellipse is, from \\(e=0\\) (circle) to \\(e \\to 1\\) (very elongated)</li>
</ul>

<p>The relation between these is \\(b = a\\sqrt{1-e^2}\\), and the distance from center to each focus is \\(c = ae\\).</p>

<p>Key orbital distances:</p>
<ul>
    <li><strong>Perihelion</strong> (closest to Sun): \\(r_{\\min} = a(1-e)\\)</li>
    <li><strong>Aphelion</strong> (farthest from Sun): \\(r_{\\max} = a(1+e)\\)</li>
</ul>

<div class="viz-placeholder" data-viz="viz-ellipse-orbit"></div>

<div class="env-block remark">
<div class="env-title">How eccentric are real orbits?</div>
<div class="env-body">
<p>Most planetary orbits are nearly circular. Earth's eccentricity is only 0.017; Venus is even rounder at 0.007. Mars (\\(e = 0.093\\)) was just eccentric enough for Kepler to detect the departure from a circle. Mercury (\\(e = 0.206\\)) and Pluto (\\(e = 0.248\\)) have noticeably elliptical orbits. Comets can have \\(e > 0.99\\), producing extremely elongated ellipses.</p>
</div>
</div>

<div class="env-block intuition">
<div class="env-title">Why ellipses?</div>
<div class="env-body">
<p>An inverse-square force law is the <em>only</em> central force that produces closed elliptical orbits (this is called Bertrand's theorem). If gravity fell off as \\(1/r^3\\) or \\(1/r^{1.5}\\), orbits would not close and planets would trace rosette patterns. The ellipse is gravity's geometric signature.</p>
</div>
</div>
`,
                visualizations: [
                    {
                        id: 'viz-ellipse-orbit',
                        title: 'Elliptical Orbit Explorer',
                        description: 'Adjust eccentricity to morph the orbit from a perfect circle to an extreme ellipse. The star sits at one focus. Perihelion and aphelion are marked.',
                        setup: function (body, controls) {
                            var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                            var ctx = viz.ctx;
                            var w = viz.width, h = viz.height;

                            var ecc = 0.5;
                            var t = 0;

                            VizEngine.createSlider(controls, 'Eccentricity', 0, 0.95, 0.5, 0.01, function (v) { ecc = v; });

                            function draw(ts) {
                                t = ts * 0.001;
                                viz.clear();

                                // Starfield
                                var seed = 54321;
                                for (var i = 0; i < 60; i++) {
                                    seed = (seed * 16807) % 2147483647;
                                    var sx = seed % w;
                                    seed = (seed * 16807) % 2147483647;
                                    var sy = seed % h;
                                    var bright = 0.15 + (seed % 50) / 200;
                                    ctx.fillStyle = 'rgba(200,220,255,' + bright + ')';
                                    ctx.beginPath();
                                    ctx.arc(sx, sy, 0.7, 0, Math.PI * 2);
                                    ctx.fill();
                                }

                                var cx = w / 2, cy = h / 2;
                                var a = Math.min(w, h) * 0.35;
                                var b = a * Math.sqrt(1 - ecc * ecc);
                                var focalDist = a * ecc;

                                // The star is at one focus
                                var starX = cx + focalDist;
                                var starY = cy;

                                // Draw orbit ellipse
                                ctx.strokeStyle = 'rgba(100,140,200,0.3)';
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.ellipse(cx, cy, a, b, 0, 0, Math.PI * 2);
                                ctx.stroke();

                                // Semi-major axis line
                                ctx.strokeStyle = 'rgba(200,200,200,0.15)';
                                ctx.setLineDash([4, 4]);
                                ctx.beginPath();
                                ctx.moveTo(cx - a, cy);
                                ctx.lineTo(cx + a, cy);
                                ctx.stroke();
                                ctx.setLineDash([]);

                                // Perihelion and aphelion markers
                                var periX = cx - a; // closest to star at focus (cx + focalDist)
                                var apoX = cx + a;
                                // Actually: perihelion is at (cx - a) which is distance a - focalDist = a(1-e) from star
                                // aphelion is at (cx + a), distance a + focalDist = a(1+e) from star
                                // Wait, star is at cx + focalDist. Perihelion is the point on ellipse closest to star.
                                // From star at (cx + c), the nearest point on ellipse is at (cx - a) at distance a + c ... no.
                                // Ellipse centered at cx. Right focus at cx + c. Nearest point to right focus is cx + a? No.
                                // For an ellipse centered at origin with right focus at c: closest point to right focus is at x = a, r = a - c = a(1-e).
                                // Farthest point from right focus is at x = -a, r = a + c = a(1+e).
                                var periPx = cx + a; // closest to right focus
                                var apoPx = cx - a; // farthest from right focus

                                // Perihelion marker
                                ctx.fillStyle = viz.colors.red;
                                ctx.beginPath();
                                ctx.arc(periPx, cy, 4, 0, Math.PI * 2);
                                ctx.fill();
                                viz.screenText('Perihelion', periPx + 8, cy - 12, viz.colors.red, 10, 'left');
                                viz.screenText('r = a(1\u2212e) = ' + (a * (1 - ecc) / a).toFixed(2) + 'a', periPx + 8, cy + 2, viz.colors.text, 9, 'left');

                                // Aphelion marker
                                ctx.fillStyle = viz.colors.blue;
                                ctx.beginPath();
                                ctx.arc(apoPx, cy, 4, 0, Math.PI * 2);
                                ctx.fill();
                                viz.screenText('Aphelion', apoPx - 8, cy - 12, viz.colors.blue, 10, 'right');
                                viz.screenText('r = a(1+e) = ' + (a * (1 + ecc) / a).toFixed(2) + 'a', apoPx - 8, cy + 2, viz.colors.text, 9, 'right');

                                // Second focus marker (faint)
                                ctx.strokeStyle = 'rgba(200,200,200,0.3)';
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.arc(cx - focalDist, cy, 4, 0, Math.PI * 2);
                                ctx.stroke();
                                viz.screenText('F\u2082', cx - focalDist, cy + 14, viz.colors.text, 9);

                                // Solve Kepler's equation for planet position
                                var period = 8;
                                var M = (2 * Math.PI / period) * t;
                                M = M % (2 * Math.PI);
                                // Newton's method for E: M = E - e*sin(E)
                                var E = M;
                                for (var ni = 0; ni < 15; ni++) {
                                    E = E - (E - ecc * Math.sin(E) - M) / (1 - ecc * Math.cos(E));
                                }
                                var trueAnomaly = 2 * Math.atan2(Math.sqrt(1 + ecc) * Math.sin(E / 2), Math.sqrt(1 - ecc) * Math.cos(E / 2));
                                var r = a * (1 - ecc * ecc) / (1 + ecc * Math.cos(trueAnomaly));

                                var planetX = starX + r * Math.cos(trueAnomaly);
                                var planetY = starY - r * Math.sin(trueAnomaly);

                                // Orbit trail with speed-dependent color
                                var trailSteps = 200;
                                ctx.lineWidth = 2;
                                for (var ti = 0; ti < trailSteps; ti++) {
                                    var tM = (2 * Math.PI / period) * (t - (trailSteps - ti) * 0.02);
                                    tM = ((tM % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
                                    var tE = tM;
                                    for (var tn = 0; tn < 10; tn++) {
                                        tE = tE - (tE - ecc * Math.sin(tE) - tM) / (1 - ecc * Math.cos(tE));
                                    }
                                    var tnu = 2 * Math.atan2(Math.sqrt(1 + ecc) * Math.sin(tE / 2), Math.sqrt(1 - ecc) * Math.cos(tE / 2));
                                    var tr = a * (1 - ecc * ecc) / (1 + ecc * Math.cos(tnu));
                                    var tpx = starX + tr * Math.cos(tnu);
                                    var tpy = starY - tr * Math.sin(tnu);

                                    if (ti > 0) {
                                        var speed = 1 / (tr / a);
                                        var sHue = VizEngine.lerp(240, 30, VizEngine.clamp((speed - 0.5) * 1.5, 0, 1));
                                        var sAlpha = (ti / trailSteps) * 0.6;
                                        ctx.strokeStyle = VizEngine.hsl(sHue, 80, 55);
                                        ctx.globalAlpha = sAlpha;
                                        ctx.beginPath();
                                        ctx.moveTo(prevTpx, prevTpy);
                                        ctx.lineTo(tpx, tpy);
                                        ctx.stroke();
                                    }
                                    var prevTpx = tpx, prevTpy = tpy;
                                }
                                ctx.globalAlpha = 1;

                                // Distance line from star to planet
                                ctx.strokeStyle = 'rgba(255,255,255,0.15)';
                                ctx.lineWidth = 1;
                                ctx.setLineDash([3, 5]);
                                ctx.beginPath();
                                ctx.moveTo(starX, starY);
                                ctx.lineTo(planetX, planetY);
                                ctx.stroke();
                                ctx.setLineDash([]);

                                // Star (glowing)
                                var starGlow = ctx.createRadialGradient(starX, starY, 3, starX, starY, 40);
                                starGlow.addColorStop(0, 'rgba(255,220,100,0.6)');
                                starGlow.addColorStop(0.3, 'rgba(255,180,50,0.2)');
                                starGlow.addColorStop(1, 'rgba(255,150,30,0)');
                                ctx.fillStyle = starGlow;
                                ctx.beginPath();
                                ctx.arc(starX, starY, 40, 0, Math.PI * 2);
                                ctx.fill();

                                var sGrad = ctx.createRadialGradient(starX - 2, starY - 2, 1, starX, starY, 10);
                                sGrad.addColorStop(0, '#fff');
                                sGrad.addColorStop(0.4, '#ffd700');
                                sGrad.addColorStop(1, '#ff8800');
                                ctx.fillStyle = sGrad;
                                ctx.beginPath();
                                ctx.arc(starX, starY, 10, 0, Math.PI * 2);
                                ctx.fill();
                                viz.screenText('Star (F\u2081)', starX, starY + 20, viz.colors.gold, 9);

                                // Planet (glowing)
                                var pGlow = ctx.createRadialGradient(planetX, planetY, 2, planetX, planetY, 20);
                                pGlow.addColorStop(0, 'rgba(88,166,255,0.4)');
                                pGlow.addColorStop(1, 'rgba(88,166,255,0)');
                                ctx.fillStyle = pGlow;
                                ctx.beginPath();
                                ctx.arc(planetX, planetY, 20, 0, Math.PI * 2);
                                ctx.fill();

                                var plGrad = ctx.createRadialGradient(planetX - 2, planetY - 2, 1, planetX, planetY, 7);
                                plGrad.addColorStop(0, '#8ec8ff');
                                plGrad.addColorStop(1, '#3a6a9e');
                                ctx.fillStyle = plGrad;
                                ctx.beginPath();
                                ctx.arc(planetX, planetY, 7, 0, Math.PI * 2);
                                ctx.fill();

                                // Velocity vector
                                // v_r and v_theta from orbital mechanics
                                var mu = 1;
                                var vr_comp = Math.sqrt(mu / (a * (1 - ecc * ecc))) * ecc * Math.sin(trueAnomaly);
                                var vt_comp = Math.sqrt(mu / (a * (1 - ecc * ecc))) * (1 + ecc * Math.cos(trueAnomaly));
                                var vScale = 30 / Math.sqrt(1 / (a * (1 - ecc * ecc)));
                                var cosTA = Math.cos(trueAnomaly), sinTA = Math.sin(trueAnomaly);
                                var vxWorld = vr_comp * cosTA - vt_comp * sinTA;
                                var vyWorld = -(vr_comp * sinTA + vt_comp * cosTA);
                                var vLen = Math.sqrt(vxWorld * vxWorld + vyWorld * vyWorld);
                                if (vLen > 0.001) {
                                    var vnx = vxWorld / vLen * vScale * vLen;
                                    var vny = vyWorld / vLen * vScale * vLen;
                                    ctx.save();
                                    ctx.shadowColor = viz.colors.teal;
                                    ctx.shadowBlur = 6;
                                    ctx.strokeStyle = viz.colors.teal;
                                    ctx.lineWidth = 2;
                                    ctx.beginPath();
                                    ctx.moveTo(planetX, planetY);
                                    ctx.lineTo(planetX + vnx, planetY + vny);
                                    ctx.stroke();
                                    var vAngle = Math.atan2(vny, vnx);
                                    ctx.fillStyle = viz.colors.teal;
                                    ctx.beginPath();
                                    ctx.moveTo(planetX + vnx, planetY + vny);
                                    ctx.lineTo(planetX + vnx - 8 * Math.cos(vAngle - 0.4), planetY + vny - 8 * Math.sin(vAngle - 0.4));
                                    ctx.lineTo(planetX + vnx - 8 * Math.cos(vAngle + 0.4), planetY + vny - 8 * Math.sin(vAngle + 0.4));
                                    ctx.closePath();
                                    ctx.fill();
                                    ctx.restore();
                                    viz.screenText('v', planetX + vnx + 8, planetY + vny, viz.colors.teal, 10);
                                }

                                // Info panel
                                viz.screenText('e = ' + ecc.toFixed(2), 15, 20, viz.colors.gold, 12, 'left');
                                viz.screenText('r = ' + (r / a).toFixed(3) + ' a', 15, 38, viz.colors.white, 11, 'left');
                                viz.screenText('Trail color: blue = slow, orange = fast', w / 2, h - 12, viz.colors.text, 9);
                            }

                            viz.animate(draw);
                            return viz;
                        }
                    }
                ],
                exercises: [
                    {
                        question: 'A comet has a perihelion distance of 0.5 AU and an aphelion distance of 49.5 AU. What are its semi-major axis and eccentricity?',
                        hint: '\\(r_{\\min} = a(1-e)\\) and \\(r_{\\max} = a(1+e)\\). Add and subtract these equations.',
                        solution: 'Adding: \\(r_{\\min} + r_{\\max} = 2a\\), so \\(a = (0.5 + 49.5)/2 = 25\\,\\text{AU}\\). Subtracting: \\(r_{\\max} - r_{\\min} = 2ae\\), so \\(e = (49.5 - 0.5)/(2 \\times 25) = 0.98\\). This is a highly eccentric orbit, typical of a long-period comet.'
                    }
                ]
            },

            // ============================================================
            // Section 2: Second Law (Equal Areas)
            // ============================================================
            {
                id: 'second-law',
                title: 'Second Law: Equal Areas',
                content: `
<h2>Kepler's Second Law</h2>

<div class="env-block theorem">
<div class="env-title">Kepler's Second Law (Law of Equal Areas)</div>
<div class="env-body">
<p>A line drawn from the Sun to a planet sweeps out equal areas in equal times.</p>
</div>
</div>

<p>This means a planet moves <strong>faster when closer</strong> to the Sun and <strong>slower when farther</strong>. At perihelion, the planet races through its orbit; at aphelion, it crawls. Yet in both cases, the area swept per unit time is the same.</p>

<h3>Connection to angular momentum</h3>

<p>The second law is equivalent to conservation of angular momentum. The area swept in time \\(dt\\) is:</p>

\\[dA = \\frac{1}{2} r \\cdot v_{\\perp} \\, dt = \\frac{1}{2} r \\cdot (r\\dot{\\theta}) \\, dt = \\frac{L}{2m}\\,dt\\]

<p>where \\(L = mr^2\\dot{\\theta}\\) is the angular momentum. Since gravity is a central force (directed along \\(\\hat{r}\\)), it exerts no torque, so \\(L\\) is constant, and \\(dA/dt\\) is constant.</p>

<div class="env-block intuition">
<div class="env-title">The ice skater analogy</div>
<div class="env-body">
<p>When an ice skater pulls in their arms, they spin faster. Similarly, when a planet moves closer to the Sun (smaller \\(r\\)), it speeds up to conserve angular momentum: \\(v \\propto 1/r\\) for circular-like motion. The equal-area law is angular momentum conservation made visual.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-equal-areas"></div>

<div class="env-block example">
<div class="env-title">Example: Speed ratio</div>
<div class="env-body">
<p>For Earth, \\(e = 0.017\\). The ratio of speeds at perihelion vs aphelion is:</p>
\\[\\frac{v_{\\text{peri}}}{v_{\\text{aph}}} = \\frac{1+e}{1-e} = \\frac{1.017}{0.983} \\approx 1.035\\]
<p>Earth is only 3.5% faster at perihelion. For a comet with \\(e = 0.95\\):</p>
\\[\\frac{v_{\\text{peri}}}{v_{\\text{aph}}} = \\frac{1.95}{0.05} = 39\\]
<p>The comet is 39 times faster at its closest approach!</p>
</div>
</div>
`,
                visualizations: [
                    {
                        id: 'viz-equal-areas',
                        title: 'Equal Areas in Equal Times',
                        description: 'Watch the planet sweep out sectors of equal area. Near perihelion the sector is long and thin (fast planet); near aphelion it is short and wide (slow planet). All shaded sectors have the same area!',
                        setup: function (body, controls) {
                            var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                            var ctx = viz.ctx;
                            var w = viz.width, h = viz.height;

                            var ecc = 0.6;
                            var t = 0;
                            var sectorCount = 8;

                            VizEngine.createSlider(controls, 'e', 0, 0.9, 0.6, 0.01, function (v) { ecc = v; });
                            VizEngine.createSlider(controls, 'Sectors', 4, 16, 8, 1, function (v) { sectorCount = Math.round(v); });

                            function solveKepler(M, e) {
                                var E = M;
                                for (var i = 0; i < 15; i++) {
                                    E = E - (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
                                }
                                return E;
                            }

                            function trueFromE(E, e) {
                                return 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2));
                            }

                            function posFromTrue(nu, a, e, starX, starY) {
                                var r = a * (1 - e * e) / (1 + e * Math.cos(nu));
                                return { x: starX + r * Math.cos(nu), y: starY - r * Math.sin(nu), r: r };
                            }

                            function draw(ts) {
                                t = ts * 0.001;
                                viz.clear();

                                // Stars
                                var seed = 33333;
                                for (var si = 0; si < 50; si++) {
                                    seed = (seed * 16807) % 2147483647;
                                    var sx = seed % w;
                                    seed = (seed * 16807) % 2147483647;
                                    var sy = seed % h;
                                    ctx.fillStyle = 'rgba(180,200,255,0.12)';
                                    ctx.beginPath();
                                    ctx.arc(sx, sy, 0.6, 0, Math.PI * 2);
                                    ctx.fill();
                                }

                                var cx = w / 2, cy = h / 2;
                                var a = Math.min(w, h) * 0.34;
                                var focalDist = a * ecc;
                                var starX = cx + focalDist;
                                var starY = cy;

                                // Draw equal-area sectors
                                var sectorColors = [];
                                for (var sc = 0; sc < sectorCount; sc++) {
                                    var hue = (sc / sectorCount) * 300;
                                    sectorColors.push(VizEngine.hsl(hue, 60, 45));
                                }

                                var period = 10;
                                var currentPhase = (t / period) % 1;

                                for (var sc = 0; sc < sectorCount; sc++) {
                                    var M0 = (sc / sectorCount) * 2 * Math.PI;
                                    var M1 = ((sc + 1) / sectorCount) * 2 * Math.PI;

                                    ctx.fillStyle = sectorColors[sc] + '30';
                                    ctx.strokeStyle = sectorColors[sc] + '60';
                                    ctx.lineWidth = 1;
                                    ctx.beginPath();
                                    ctx.moveTo(starX, starY);

                                    var steps = 40;
                                    for (var si = 0; si <= steps; si++) {
                                        var M = M0 + (M1 - M0) * si / steps;
                                        var E = solveKepler(M, ecc);
                                        var nu = trueFromE(E, ecc);
                                        var pos = posFromTrue(nu, a, ecc, starX, starY);
                                        ctx.lineTo(pos.x, pos.y);
                                    }
                                    ctx.closePath();
                                    ctx.fill();
                                    ctx.stroke();
                                }

                                // Draw orbit
                                var b = a * Math.sqrt(1 - ecc * ecc);
                                ctx.strokeStyle = 'rgba(200,220,255,0.25)';
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.ellipse(cx, cy, a, b, 0, 0, Math.PI * 2);
                                ctx.stroke();

                                // Draw star
                                var starGlow = ctx.createRadialGradient(starX, starY, 2, starX, starY, 35);
                                starGlow.addColorStop(0, 'rgba(255,215,0,0.5)');
                                starGlow.addColorStop(0.4, 'rgba(255,180,50,0.15)');
                                starGlow.addColorStop(1, 'rgba(255,150,30,0)');
                                ctx.fillStyle = starGlow;
                                ctx.beginPath();
                                ctx.arc(starX, starY, 35, 0, Math.PI * 2);
                                ctx.fill();

                                var sGrad = ctx.createRadialGradient(starX - 2, starY - 2, 1, starX, starY, 9);
                                sGrad.addColorStop(0, '#fff');
                                sGrad.addColorStop(0.5, '#ffd700');
                                sGrad.addColorStop(1, '#dd8800');
                                ctx.fillStyle = sGrad;
                                ctx.beginPath();
                                ctx.arc(starX, starY, 9, 0, Math.PI * 2);
                                ctx.fill();

                                // Animate planet
                                var pM = currentPhase * 2 * Math.PI;
                                var pE = solveKepler(pM, ecc);
                                var pNu = trueFromE(pE, ecc);
                                var pPos = posFromTrue(pNu, a, ecc, starX, starY);

                                // Planet glow
                                var plGlow = ctx.createRadialGradient(pPos.x, pPos.y, 2, pPos.x, pPos.y, 18);
                                plGlow.addColorStop(0, 'rgba(63,185,160,0.4)');
                                plGlow.addColorStop(1, 'rgba(63,185,160,0)');
                                ctx.fillStyle = plGlow;
                                ctx.beginPath();
                                ctx.arc(pPos.x, pPos.y, 18, 0, Math.PI * 2);
                                ctx.fill();

                                ctx.fillStyle = viz.colors.teal;
                                ctx.beginPath();
                                ctx.arc(pPos.x, pPos.y, 6, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.fillStyle = 'rgba(255,255,255,0.3)';
                                ctx.beginPath();
                                ctx.arc(pPos.x - 1.5, pPos.y - 1.5, 2, 0, Math.PI * 2);
                                ctx.fill();

                                // Current sweep line
                                ctx.strokeStyle = 'rgba(255,255,255,0.3)';
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.moveTo(starX, starY);
                                ctx.lineTo(pPos.x, pPos.y);
                                ctx.stroke();

                                // Info
                                viz.screenText('All ' + sectorCount + ' sectors have EQUAL AREA', w / 2, 18, viz.colors.gold, 13, 'center');
                                viz.screenText('Thin sectors = fast (near star) | Wide sectors = slow (far from star)', w / 2, h - 12, viz.colors.text, 9);
                                viz.screenText('e = ' + ecc.toFixed(2), 15, h - 12, viz.colors.orange, 10, 'left');
                            }

                            viz.animate(draw);
                            return viz;
                        }
                    }
                ],
                exercises: [
                    {
                        question: 'A planet has an elliptical orbit with \\(e = 0.8\\). What is the ratio of its speed at perihelion to its speed at aphelion?',
                        hint: 'Use conservation of angular momentum: \\(r_{\\text{peri}} v_{\\text{peri}} = r_{\\text{aph}} v_{\\text{aph}}\\), with \\(r_{\\text{peri}} = a(1-e)\\) and \\(r_{\\text{aph}} = a(1+e)\\).',
                        solution: '\\(v_{\\text{peri}}/v_{\\text{aph}} = r_{\\text{aph}}/r_{\\text{peri}} = (1+e)/(1-e) = 1.8/0.2 = 9\\). The planet is 9 times faster at perihelion than at aphelion.'
                    }
                ]
            },

            // ============================================================
            // Section 3: Third Law (T² ∝ r³)
            // ============================================================
            {
                id: 'third-law',
                title: 'Third Law: T\u00B2 \u221D r\u00B3',
                content: `
<h2>Kepler's Third Law</h2>

<div class="env-block theorem">
<div class="env-title">Kepler's Third Law (Harmonic Law)</div>
<div class="env-body">
<p>The square of the orbital period is proportional to the cube of the semi-major axis:</p>
\\[T^2 = \\frac{4\\pi^2}{GM}\\,a^3\\]
<p>For all planets orbiting the same star, the ratio \\(T^2/a^3\\) is the same constant.</p>
</div>
</div>

<p>This elegant law connects time and space. Planets farther from the Sun take longer to orbit, and the relationship is precise: if you know the distance, you know the period, and vice versa.</p>

<h3>Deriving from Newton's law (circular case)</h3>

<p>For a circular orbit of radius \\(r\\), the gravitational force provides centripetal acceleration:</p>

\\[\\frac{GMm}{r^2} = \\frac{mv^2}{r} = \\frac{m \\cdot 4\\pi^2 r}{T^2}\\]

<p>Solving for \\(T^2\\):</p>

\\[T^2 = \\frac{4\\pi^2}{GM}\\,r^3\\]

<p>The same formula holds for elliptical orbits with \\(r\\) replaced by \\(a\\) (the proof requires calculus and angular momentum conservation).</p>

<div class="viz-placeholder" data-viz="viz-third-law"></div>

<div class="env-block example">
<div class="env-title">Example: Discovering Neptune</div>
<div class="env-body">
<p>In 1846, Urbanus Le Verrier predicted the existence and position of Neptune by analyzing perturbations in Uranus's orbit. He used Kepler's third law along with Newton's gravitational theory. When telescopes were pointed to his predicted location, Neptune was found within 1 degree of his prediction. This was one of the greatest triumphs of mathematical physics.</p>
</div>
</div>

<div class="env-block remark">
<div class="env-title">Measuring stellar masses</div>
<div class="env-body">
<p>Kepler's third law is how astronomers "weigh" stars. By observing the period and semi-major axis of a planet (or a companion star in a binary system), they can calculate the star's mass. This technique has been applied to thousands of exoplanets discovered by the Kepler Space Telescope (named after the man himself!).</p>
</div>
</div>
`,
                visualizations: [
                    {
                        id: 'viz-third-law',
                        title: 'T\u00B2 vs a\u00B3: The Harmonic Law',
                        description: 'Left: multiple planets orbiting at different distances, with periods following Kepler\'s third law. Right: the T\u00B2 vs a\u00B3 plot showing all solar system planets on a perfect straight line.',
                        setup: function (body, controls) {
                            var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                            var ctx = viz.ctx;
                            var w = viz.width, h = viz.height;
                            var t = 0;

                            // Solar system data: [name, a(AU), T(yr), color]
                            var planets = [
                                ['Mercury', 0.387, 0.241, '#a0896e', 3],
                                ['Venus', 0.723, 0.615, '#e6c87a', 4],
                                ['Earth', 1.0, 1.0, '#58a6ff', 4.5],
                                ['Mars', 1.524, 1.881, '#d4694a', 3.5],
                                ['Jupiter', 5.203, 11.86, '#d4a556', 7],
                                ['Saturn', 9.537, 29.46, '#e8d08a', 6],
                                ['Uranus', 19.19, 84.01, '#7ec8c8', 5],
                                ['Neptune', 30.07, 164.8, '#4466cc', 5]
                            ];

                            function draw(ts) {
                                t = ts * 0.001;
                                viz.clear();

                                // Left panel: orbital animation (show inner 4 planets)
                                var orbCx = w * 0.28, orbCy = h * 0.5;
                                var orbScale = Math.min(w * 0.24, h * 0.4) / 2; // scale so Mars fits

                                // Sun
                                var sunGlow = ctx.createRadialGradient(orbCx, orbCy, 3, orbCx, orbCy, 25);
                                sunGlow.addColorStop(0, 'rgba(255,220,100,0.5)');
                                sunGlow.addColorStop(0.5, 'rgba(255,180,50,0.1)');
                                sunGlow.addColorStop(1, 'rgba(255,150,30,0)');
                                ctx.fillStyle = sunGlow;
                                ctx.beginPath();
                                ctx.arc(orbCx, orbCy, 25, 0, Math.PI * 2);
                                ctx.fill();

                                var sGrad = ctx.createRadialGradient(orbCx - 2, orbCy - 2, 1, orbCx, orbCy, 7);
                                sGrad.addColorStop(0, '#fff');
                                sGrad.addColorStop(0.5, '#ffd700');
                                sGrad.addColorStop(1, '#cc8800');
                                ctx.fillStyle = sGrad;
                                ctx.beginPath();
                                ctx.arc(orbCx, orbCy, 7, 0, Math.PI * 2);
                                ctx.fill();

                                // Draw inner planets orbiting
                                for (var pi = 0; pi < 4; pi++) {
                                    var p = planets[pi];
                                    var orbitR = p[1] * orbScale;

                                    // Orbit path
                                    ctx.strokeStyle = p[3] + '33';
                                    ctx.lineWidth = 0.8;
                                    ctx.beginPath();
                                    ctx.arc(orbCx, orbCy, orbitR, 0, Math.PI * 2);
                                    ctx.stroke();

                                    // Planet position (angular speed = 2pi/T, T in "sim years")
                                    var angSpeed = 2 * Math.PI / (p[2] * 3);
                                    var angle = t * angSpeed;
                                    var px = orbCx + orbitR * Math.cos(angle);
                                    var py = orbCy + orbitR * Math.sin(angle);

                                    // Trail
                                    ctx.strokeStyle = p[3] + '44';
                                    ctx.lineWidth = 1.5;
                                    ctx.beginPath();
                                    ctx.arc(orbCx, orbCy, orbitR, angle - 0.8, angle);
                                    ctx.stroke();

                                    // Planet
                                    var plGlow = ctx.createRadialGradient(px, py, 1, px, py, p[4] * 2.5);
                                    plGlow.addColorStop(0, p[3] + '55');
                                    plGlow.addColorStop(1, p[3] + '00');
                                    ctx.fillStyle = plGlow;
                                    ctx.beginPath();
                                    ctx.arc(px, py, p[4] * 2.5, 0, Math.PI * 2);
                                    ctx.fill();

                                    ctx.fillStyle = p[3];
                                    ctx.beginPath();
                                    ctx.arc(px, py, p[4], 0, Math.PI * 2);
                                    ctx.fill();

                                    viz.screenText(p[0], px + p[4] + 5, py - 5, p[3], 8, 'left');
                                }

                                viz.screenText('Inner Solar System', orbCx, 15, viz.colors.text, 11);

                                // Right panel: T^2 vs a^3 graph
                                var graphX = w * 0.54, graphY = h - 35;
                                var graphW = w * 0.42, graphH = h - 65;

                                // Background
                                ctx.fillStyle = 'rgba(12,12,32,0.5)';
                                ctx.fillRect(graphX - 5, graphY - graphH - 5, graphW + 10, graphH + 30);

                                // Axes
                                ctx.strokeStyle = viz.colors.axis;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.moveTo(graphX, graphY);
                                ctx.lineTo(graphX, graphY - graphH);
                                ctx.stroke();
                                ctx.beginPath();
                                ctx.moveTo(graphX, graphY);
                                ctx.lineTo(graphX + graphW, graphY);
                                ctx.stroke();

                                viz.screenText('a\u00B3 (AU\u00B3)', graphX + graphW / 2, graphY + 18, viz.colors.text, 10);
                                viz.screenText('T\u00B2 (yr\u00B2)', graphX - 15, graphY - graphH / 2, viz.colors.text, 10, 'center');

                                // Scale: max a^3 is Neptune ~ 30^3 = 27000
                                var maxA3 = 28000;
                                var maxT2 = 28000;

                                // T^2 = a^3 line (in AU/yr units, this is exactly 1:1)
                                ctx.strokeStyle = viz.colors.orange + '44';
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.moveTo(graphX, graphY);
                                ctx.lineTo(graphX + graphW, graphY - graphH);
                                ctx.stroke();
                                viz.screenText('T\u00B2 = a\u00B3', graphX + graphW - 30, graphY - graphH + 15, viz.colors.orange, 9);

                                // Grid
                                for (var gi = 1; gi <= 4; gi++) {
                                    var gv = gi * 7000;
                                    var gxp = graphX + (gv / maxA3) * graphW;
                                    var gyp = graphY - (gv / maxT2) * graphH;
                                    ctx.strokeStyle = 'rgba(100,100,150,0.15)';
                                    ctx.lineWidth = 0.5;
                                    ctx.beginPath(); ctx.moveTo(gxp, graphY); ctx.lineTo(gxp, graphY - graphH); ctx.stroke();
                                    ctx.beginPath(); ctx.moveTo(graphX, gyp); ctx.lineTo(graphX + graphW, gyp); ctx.stroke();
                                    viz.screenText((gv / 1000).toFixed(0) + 'k', gxp, graphY + 8, viz.colors.text, 8);
                                }

                                // Plot planets
                                for (var qi = 0; qi < planets.length; qi++) {
                                    var qp = planets[qi];
                                    var a3 = Math.pow(qp[1], 3);
                                    var T2 = Math.pow(qp[2], 2);
                                    var dotX = graphX + (a3 / maxA3) * graphW;
                                    var dotY = graphY - (T2 / maxT2) * graphH;

                                    // Glow
                                    ctx.fillStyle = qp[3] + '44';
                                    ctx.beginPath();
                                    ctx.arc(dotX, dotY, 6, 0, Math.PI * 2);
                                    ctx.fill();

                                    ctx.fillStyle = qp[3];
                                    ctx.beginPath();
                                    ctx.arc(dotX, dotY, 3.5, 0, Math.PI * 2);
                                    ctx.fill();

                                    // Label
                                    var lbl = qp[0].substring(0, 3);
                                    viz.screenText(lbl, dotX + 6, dotY - 6, qp[3], 8, 'left');
                                }

                                viz.screenText('T\u00B2 vs a\u00B3 (Solar System)', graphX + graphW / 2, graphY - graphH - 10, viz.colors.gold, 11);
                                viz.screenText('Perfect straight line = Kepler\'s 3rd law', graphX + graphW / 2, graphY - graphH + 5, viz.colors.text, 8);
                            }

                            viz.animate(draw);
                            return viz;
                        }
                    }
                ],
                exercises: [
                    {
                        question: 'An asteroid orbits the Sun with a period of 8 years. What is its semi-major axis in AU?',
                        hint: 'Use \\(T^2 = a^3\\) in AU and years (since for Earth, \\(T=1\\) yr and \\(a=1\\) AU).',
                        solution: '\\(a^3 = T^2 = 64\\), so \\(a = 64^{1/3} = 4\\,\\text{AU}\\). The asteroid orbits at 4 times Earth\'s distance from the Sun.'
                    },
                    {
                        question: 'Planet A orbits at twice the distance of Planet B from the same star. What is the ratio of their orbital periods?',
                        hint: '\\(T^2 \\propto a^3\\), so \\(T \\propto a^{3/2}\\).',
                        solution: '\\(T_A/T_B = (a_A/a_B)^{3/2} = 2^{3/2} = 2\\sqrt{2} \\approx 2.83\\). Planet A takes about 2.83 times longer to complete one orbit.'
                    }
                ]
            },

            // ============================================================
            // Section 4: Deriving from Newton
            // ============================================================
            {
                id: 'deriving-kepler',
                title: 'Deriving from Newton',
                content: `
<h2>Newton Explains Kepler</h2>

<p>Kepler's laws were empirical: he found them by fitting data. Newton showed that all three follow inevitably from the law of universal gravitation. This was perhaps Newton's greatest achievement.</p>

<h3>Central force implies equal areas</h3>

<p>Any central force (one directed along the radius from a fixed point) conserves angular momentum, because the torque \\(\\vec{\\tau} = \\vec{r} \\times \\vec{F}\\) vanishes when \\(\\vec{F}\\) is parallel to \\(\\vec{r}\\). Constant angular momentum gives Kepler's second law directly.</p>

<h3>Inverse-square force implies ellipses</h3>

<p>Showing that an inverse-square central force produces elliptical orbits requires solving the orbital differential equation. In polar coordinates:</p>

\\[\\frac{d^2u}{d\\theta^2} + u = \\frac{GM}{L^2/m^2}\\]

<p>where \\(u = 1/r\\). This is a simple harmonic oscillator equation with a constant offset, whose solution is:</p>

\\[u = \\frac{GM}{L^2/m^2}(1 + e\\cos\\theta) \\quad \\Rightarrow \\quad r = \\frac{L^2/(m^2 GM)}{1 + e\\cos\\theta}\\]

<p>This is the equation of a conic section (ellipse, parabola, or hyperbola) depending on the value of \\(e\\), which is determined by the total energy.</p>

<div class="env-block theorem">
<div class="env-title">Orbit type depends on energy</div>
<div class="env-body">
<ul>
    <li>\\(E < 0\\), \\(e < 1\\): Ellipse (bound orbit)</li>
    <li>\\(E = 0\\), \\(e = 1\\): Parabola (just barely escapes)</li>
    <li>\\(E > 0\\), \\(e > 1\\): Hyperbola (unbound, escapes to infinity)</li>
    <li>Special case \\(e = 0\\): Circle</li>
</ul>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-orbit-types"></div>

<div class="env-block intuition">
<div class="env-title">The deep unity</div>
<div class="env-body">
<p>Before Newton, Kepler's three laws seemed like separate, mysterious facts about planetary motion. Newton showed they are three facets of a single underlying law: \\(F = GMm/r^2\\). The second law comes from the force being central. The first law comes from the force being inverse-square. The third law comes from balancing the force with centripetal acceleration. One law explains everything.</p>
</div>
</div>
`,
                visualizations: [
                    {
                        id: 'viz-orbit-types',
                        title: 'Orbit Types: Circle, Ellipse, Parabola, Hyperbola',
                        description: 'Adjust the total energy to see how the orbit shape changes. Negative energy gives bound elliptical orbits; zero energy gives a parabolic escape; positive energy gives hyperbolic escape.',
                        setup: function (body, controls) {
                            var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                            var ctx = viz.ctx;
                            var w = viz.width, h = viz.height;

                            var energy = -0.5;
                            VizEngine.createSlider(controls, 'Energy', -1.0, 0.5, -0.5, 0.01, function (v) { energy = v; });

                            function draw() {
                                viz.clear();

                                var cx = w * 0.4, cy = h / 2;

                                // Determine eccentricity from energy
                                // For given L: e = sqrt(1 + 2EL^2/(m*G^2*M^2))
                                // We normalize so that circular orbit has E = -0.5
                                var ecc = Math.sqrt(Math.max(0, 1 + 2 * energy));
                                ecc = VizEngine.clamp(ecc, 0, 3);

                                var orbitType = '';
                                if (ecc < 0.001) orbitType = 'Circle (e = 0)';
                                else if (ecc < 0.999) orbitType = 'Ellipse (e = ' + ecc.toFixed(3) + ')';
                                else if (ecc < 1.001) orbitType = 'Parabola (e = 1)';
                                else orbitType = 'Hyperbola (e = ' + ecc.toFixed(3) + ')';

                                var typeColor = ecc < 0.001 ? viz.colors.green : ecc < 0.999 ? viz.colors.blue : ecc < 1.001 ? viz.colors.orange : viz.colors.red;

                                // Draw the orbit
                                var scale = Math.min(w, h) * 0.25;
                                if (ecc < 1) {
                                    // Ellipse
                                    var a = scale / (1 - ecc * ecc + 0.01);
                                    a = VizEngine.clamp(a, 20, Math.min(w, h) * 0.42);
                                    var b = a * Math.sqrt(Math.max(0.01, 1 - ecc * ecc));
                                    var focalDist = a * ecc;

                                    // The focus (star) is at cx, cy
                                    var ellCx = cx - focalDist;

                                    ctx.strokeStyle = typeColor;
                                    ctx.lineWidth = 2;
                                    ctx.shadowColor = typeColor;
                                    ctx.shadowBlur = 8;
                                    ctx.beginPath();
                                    ctx.ellipse(ellCx, cy, a, b, 0, 0, Math.PI * 2);
                                    ctx.stroke();
                                    ctx.shadowBlur = 0;
                                } else {
                                    // Parabola or hyperbola
                                    var p = scale * 0.8;
                                    ctx.strokeStyle = typeColor;
                                    ctx.lineWidth = 2;
                                    ctx.shadowColor = typeColor;
                                    ctx.shadowBlur = 8;
                                    ctx.beginPath();
                                    var started = false;
                                    var maxAngle = ecc > 1 ? Math.acos(VizEngine.clamp(-1 / ecc, -0.99, 0.99)) - 0.05 : Math.PI - 0.01;
                                    for (var ai = -200; ai <= 200; ai++) {
                                        var theta = (ai / 200) * maxAngle;
                                        var denom = 1 + ecc * Math.cos(theta);
                                        if (denom < 0.01) { started = false; continue; }
                                        var r = p / denom;
                                        if (r > Math.max(w, h)) { started = false; continue; }
                                        var ox = cx + r * Math.cos(theta);
                                        var oy = cy - r * Math.sin(theta);
                                        if (!started) { ctx.moveTo(ox, oy); started = true; }
                                        else ctx.lineTo(ox, oy);
                                    }
                                    ctx.stroke();
                                    ctx.shadowBlur = 0;
                                }

                                // Star at focus
                                var starGlow = ctx.createRadialGradient(cx, cy, 2, cx, cy, 30);
                                starGlow.addColorStop(0, 'rgba(255,215,0,0.5)');
                                starGlow.addColorStop(0.5, 'rgba(255,180,50,0.1)');
                                starGlow.addColorStop(1, 'rgba(255,150,30,0)');
                                ctx.fillStyle = starGlow;
                                ctx.beginPath();
                                ctx.arc(cx, cy, 30, 0, Math.PI * 2);
                                ctx.fill();

                                var sGrad = ctx.createRadialGradient(cx - 2, cy - 2, 1, cx, cy, 8);
                                sGrad.addColorStop(0, '#fff');
                                sGrad.addColorStop(0.5, '#ffd700');
                                sGrad.addColorStop(1, '#cc7700');
                                ctx.fillStyle = sGrad;
                                ctx.beginPath();
                                ctx.arc(cx, cy, 8, 0, Math.PI * 2);
                                ctx.fill();

                                // Energy info panel (right side)
                                var panelX = w * 0.68, panelY = 40;
                                ctx.fillStyle = 'rgba(20,20,46,0.85)';
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.roundRect(panelX, panelY, w * 0.28, 160, 8);
                                ctx.fill();
                                ctx.stroke();

                                viz.screenText('Orbit Classification', panelX + w * 0.14, panelY + 18, viz.colors.gold, 12, 'center');
                                viz.screenText(orbitType, panelX + w * 0.14, panelY + 42, typeColor, 13, 'center');
                                viz.screenText('E = ' + energy.toFixed(2), panelX + w * 0.14, panelY + 68, viz.colors.white, 12, 'center');

                                // Legend
                                var items = [
                                    ['E < 0: Bound (ellipse)', viz.colors.blue],
                                    ['E = 0: Parabolic escape', viz.colors.orange],
                                    ['E > 0: Hyperbolic escape', viz.colors.red]
                                ];
                                for (var li = 0; li < items.length; li++) {
                                    viz.screenText(items[li][0], panelX + 10, panelY + 95 + li * 18, items[li][1], 10, 'left');
                                }

                                // Energy bar
                                var barX = w * 0.68, barY = h - 60, barW = w * 0.28, barH = 30;
                                ctx.fillStyle = 'rgba(20,20,46,0.7)';
                                ctx.fillRect(barX, barY, barW, barH);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.strokeRect(barX, barY, barW, barH);

                                // Zero line
                                var zeroX = barX + barW * (1.0 / 1.5);
                                ctx.strokeStyle = viz.colors.white + '44';
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.moveTo(zeroX, barY);
                                ctx.lineTo(zeroX, barY + barH);
                                ctx.stroke();
                                viz.screenText('0', zeroX, barY - 5, viz.colors.text, 8);

                                // Energy marker
                                var eMarkerX = barX + barW * ((energy + 1.0) / 1.5);
                                ctx.fillStyle = typeColor;
                                ctx.beginPath();
                                ctx.arc(VizEngine.clamp(eMarkerX, barX + 3, barX + barW - 3), barY + barH / 2, 5, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            viz.animate(draw);
                            return viz;
                        }
                    }
                ],
                exercises: [
                    {
                        question: 'An object is launched from Earth with exactly the escape velocity. What type of orbit does it follow? What is its eccentricity?',
                        hint: 'At escape velocity, total energy \\(E = 0\\).',
                        solution: 'At escape velocity, \\(E = 0\\), which corresponds to a parabolic trajectory with \\(e = 1\\). The object just barely escapes to infinity, arriving with zero velocity.'
                    }
                ]
            },

            // ============================================================
            // Section 5: Orbital Energy
            // ============================================================
            {
                id: 'orbital-energy',
                title: 'Orbital Energy',
                content: `
<h2>Energy in Orbit</h2>

<p>A body in orbit possesses both kinetic and gravitational potential energy. Understanding their interplay is the key to orbital mechanics.</p>

<div class="env-block definition">
<div class="env-title">Definition: Gravitational potential energy</div>
<div class="env-body">
\\[U = -\\frac{GMm}{r}\\]
<p>The negative sign means that the potential energy is zero at infinity and becomes more negative as masses approach. Work must be done to separate them.</p>
</div>
</div>

<p>For a circular orbit of radius \\(r\\), the orbital speed satisfies \\(v^2 = GM/r\\), so:</p>

\\[K = \\frac{1}{2}mv^2 = \\frac{GMm}{2r}, \\qquad U = -\\frac{GMm}{r}\\]

<div class="env-block theorem">
<div class="env-title">Total energy of a circular orbit</div>
<div class="env-body">
\\[E = K + U = \\frac{GMm}{2r} - \\frac{GMm}{r} = -\\frac{GMm}{2r}\\]
<p>The total energy is <strong>negative</strong> (bound orbit) and equals half the potential energy. This is the <strong>virial theorem</strong> for gravity: \\(E = U/2 = -K\\).</p>
</div>
</div>

<p>For an elliptical orbit, replace \\(r\\) with the semi-major axis \\(a\\):</p>

\\[E = -\\frac{GMm}{2a}\\]

<p>This remarkable result says the total energy depends only on \\(a\\), not on the eccentricity. A circular orbit and a very elongated ellipse with the same semi-major axis have the same total energy.</p>

<div class="viz-placeholder" data-viz="viz-orbital-energy"></div>

<div class="env-block warning">
<div class="env-title">Energy must be added to raise an orbit</div>
<div class="env-body">
<p>Since \\(E = -GMm/(2a)\\), a higher orbit (larger \\(a\\)) means less negative energy. To move to a higher orbit, you must <em>add</em> energy (fire rockets in the direction of motion). Counterintuitively, the satellite then moves slower (larger orbit, lower speed), but has gained total energy.</p>
</div>
</div>

<div class="env-block intuition">
<div class="env-title">The paradox of orbital energy</div>
<div class="env-body">
<p>Fire your rockets forward and you speed up momentarily, but you also rise to a higher orbit where you eventually travel slower. Fire your rockets backward and you slow down, falling to a lower orbit where you eventually travel faster. Rockets forward means higher, slower, more energy. Rockets backward means lower, faster, less energy. This orbital paradox confounds intuition but follows directly from the energy equation.</p>
</div>
</div>
`,
                visualizations: [
                    {
                        id: 'viz-orbital-energy',
                        title: 'Orbital Energy: KE, PE, and Total',
                        description: 'Watch how kinetic and potential energy exchange as a planet orbits. KE peaks at perihelion (fast), PE is most negative there (closest). The total energy E = KE + PE remains constant throughout.',
                        setup: function (body, controls) {
                            var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                            var ctx = viz.ctx;
                            var w = viz.width, h = viz.height;

                            var ecc = 0.6;
                            var t = 0;
                            VizEngine.createSlider(controls, 'e', 0.0, 0.9, 0.6, 0.01, function (v) { ecc = v; });

                            function solveKepler(M, e) {
                                var E = M;
                                for (var i = 0; i < 15; i++) { E = E - (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); }
                                return E;
                            }

                            function draw(ts) {
                                t = ts * 0.001;
                                viz.clear();

                                // Orbit panel (left)
                                var orbCx = w * 0.3, orbCy = h * 0.45;
                                var a = Math.min(w * 0.25, h * 0.35);
                                var b = a * Math.sqrt(1 - ecc * ecc);
                                var focalDist = a * ecc;
                                var starX = orbCx + focalDist, starY = orbCy;

                                // Orbit path
                                ctx.strokeStyle = 'rgba(100,140,200,0.25)';
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.ellipse(orbCx, orbCy, a, b, 0, 0, Math.PI * 2);
                                ctx.stroke();

                                // Planet position
                                var period = 8;
                                var M = ((t / period) % 1) * 2 * Math.PI;
                                var E = solveKepler(M, ecc);
                                var nu = 2 * Math.atan2(Math.sqrt(1 + ecc) * Math.sin(E / 2), Math.sqrt(1 - ecc) * Math.cos(E / 2));
                                var r = a * (1 - ecc * ecc) / (1 + ecc * Math.cos(nu));
                                var px = starX + r * Math.cos(nu);
                                var py = starY - r * Math.sin(nu);

                                // Trail
                                ctx.lineWidth = 2;
                                var trailN = 120;
                                for (var ti = 1; ti <= trailN; ti++) {
                                    var tM0 = ((t / period - (trailN - ti + 1) * 0.003) % 1 + 1) % 1 * 2 * Math.PI;
                                    var tM1 = ((t / period - (trailN - ti) * 0.003) % 1 + 1) % 1 * 2 * Math.PI;
                                    var tE0 = solveKepler(tM0, ecc), tE1 = solveKepler(tM1, ecc);
                                    var tNu0 = 2 * Math.atan2(Math.sqrt(1 + ecc) * Math.sin(tE0 / 2), Math.sqrt(1 - ecc) * Math.cos(tE0 / 2));
                                    var tNu1 = 2 * Math.atan2(Math.sqrt(1 + ecc) * Math.sin(tE1 / 2), Math.sqrt(1 - ecc) * Math.cos(tE1 / 2));
                                    var tR0 = a * (1 - ecc * ecc) / (1 + ecc * Math.cos(tNu0));
                                    var tR1 = a * (1 - ecc * ecc) / (1 + ecc * Math.cos(tNu1));
                                    var tx0 = starX + tR0 * Math.cos(tNu0), ty0 = starY - tR0 * Math.sin(tNu0);
                                    var tx1 = starX + tR1 * Math.cos(tNu1), ty1 = starY - tR1 * Math.sin(tNu1);
                                    ctx.strokeStyle = viz.colors.teal;
                                    ctx.globalAlpha = (ti / trailN) * 0.5;
                                    ctx.beginPath();
                                    ctx.moveTo(tx0, ty0);
                                    ctx.lineTo(tx1, ty1);
                                    ctx.stroke();
                                }
                                ctx.globalAlpha = 1;

                                // Star
                                var sGlow = ctx.createRadialGradient(starX, starY, 2, starX, starY, 25);
                                sGlow.addColorStop(0, 'rgba(255,215,0,0.5)');
                                sGlow.addColorStop(1, 'rgba(255,150,30,0)');
                                ctx.fillStyle = sGlow;
                                ctx.beginPath();
                                ctx.arc(starX, starY, 25, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.fillStyle = '#ffd700';
                                ctx.beginPath();
                                ctx.arc(starX, starY, 7, 0, Math.PI * 2);
                                ctx.fill();

                                // Planet
                                var plG = ctx.createRadialGradient(px, py, 1, px, py, 15);
                                plG.addColorStop(0, 'rgba(63,185,160,0.4)');
                                plG.addColorStop(1, 'rgba(63,185,160,0)');
                                ctx.fillStyle = plG;
                                ctx.beginPath();
                                ctx.arc(px, py, 15, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.fillStyle = viz.colors.teal;
                                ctx.beginPath();
                                ctx.arc(px, py, 5, 0, Math.PI * 2);
                                ctx.fill();

                                // Distance line
                                ctx.strokeStyle = 'rgba(255,255,255,0.15)';
                                ctx.lineWidth = 1;
                                ctx.setLineDash([3, 4]);
                                ctx.beginPath();
                                ctx.moveTo(starX, starY);
                                ctx.lineTo(px, py);
                                ctx.stroke();
                                ctx.setLineDash([]);

                                // Energy calculations (normalized: GM = 1, m = 1, a = 1 means E = -0.5)
                                var rNorm = r / a;
                                var KE = 0.5 * (2 / rNorm - 1);  // vis-viva: v^2 = GM(2/r - 1/a), with GM=1, a=1
                                var PE = -1 / rNorm;
                                var totalE = KE + PE; // should be -0.5

                                // Energy bars panel (right)
                                var barPanelX = w * 0.6, barPanelY = 30;
                                var barPanelW = w * 0.37, barPanelH = h - 60;

                                ctx.fillStyle = 'rgba(12,12,32,0.85)';
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.roundRect(barPanelX, barPanelY, barPanelW, barPanelH, 8);
                                ctx.fill();
                                ctx.stroke();

                                viz.screenText('Energy (normalized)', barPanelX + barPanelW / 2, barPanelY + 16, viz.colors.gold, 11, 'center');

                                // Bar chart with zero line
                                var barAreaY = barPanelY + 35;
                                var barAreaH = barPanelH - 70;
                                var zeroY = barAreaY + barAreaH * 0.35; // zero energy line
                                var maxE = 1.5;
                                var barW = barPanelW * 0.2;
                                var barGap = barPanelW * 0.08;
                                var barStartX = barPanelX + (barPanelW - 3 * barW - 2 * barGap) / 2;

                                // Zero line
                                ctx.strokeStyle = viz.colors.white + '33';
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.moveTo(barPanelX + 10, zeroY);
                                ctx.lineTo(barPanelX + barPanelW - 10, zeroY);
                                ctx.stroke();
                                viz.screenText('0', barPanelX + 8, zeroY, viz.colors.text, 8, 'right');

                                // KE bar (always positive, goes up)
                                var keBarH = (KE / maxE) * (barAreaH * 0.6);
                                ctx.fillStyle = viz.colors.orange + 'cc';
                                ctx.fillRect(barStartX, zeroY - keBarH, barW, keBarH);
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 1;
                                ctx.strokeRect(barStartX, zeroY - keBarH, barW, keBarH);
                                viz.screenText('KE', barStartX + barW / 2, zeroY + 14, viz.colors.orange, 10, 'center');
                                viz.screenText(KE.toFixed(2), barStartX + barW / 2, zeroY - keBarH - 8, viz.colors.orange, 9, 'center');

                                // PE bar (always negative, goes down)
                                var peBarH = (-PE / maxE) * (barAreaH * 0.6);
                                ctx.fillStyle = viz.colors.blue + 'cc';
                                ctx.fillRect(barStartX + barW + barGap, zeroY, barW, peBarH);
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.strokeRect(barStartX + barW + barGap, zeroY, barW, peBarH);
                                viz.screenText('PE', barStartX + barW + barGap + barW / 2, zeroY + peBarH + 14, viz.colors.blue, 10, 'center');
                                viz.screenText(PE.toFixed(2), barStartX + barW + barGap + barW / 2, zeroY + peBarH + 28, viz.colors.blue, 9, 'center');

                                // Total E bar
                                var totBarH = (-totalE / maxE) * (barAreaH * 0.6);
                                ctx.fillStyle = viz.colors.green + 'cc';
                                ctx.fillRect(barStartX + 2 * (barW + barGap), zeroY, barW, totBarH);
                                ctx.strokeStyle = viz.colors.green;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(barStartX + 2 * (barW + barGap), zeroY, barW, totBarH);
                                viz.screenText('Total', barStartX + 2 * (barW + barGap) + barW / 2, zeroY + totBarH + 14, viz.colors.green, 10, 'center');
                                viz.screenText(totalE.toFixed(2), barStartX + 2 * (barW + barGap) + barW / 2, zeroY + totBarH + 28, viz.colors.green, 9, 'center');

                                // Virial theorem note
                                viz.screenText('E = \u2212GMm/(2a) = const', barPanelX + barPanelW / 2, barPanelY + barPanelH - 18, viz.colors.text, 9, 'center');

                                // Info
                                viz.screenText('r/a = ' + rNorm.toFixed(2), 15, h - 12, viz.colors.text, 10, 'left');
                            }

                            viz.animate(draw);
                            return viz;
                        }
                    }
                ],
                exercises: [
                    {
                        question: 'A satellite in circular orbit at altitude \\(h = R_E\\) above Earth\'s surface needs to move to a circular orbit at altitude \\(h = 2R_E\\). Does this require adding or removing energy? By how much (as a fraction of the original orbital energy)?',
                        hint: 'Compare \\(E_1 = -GMm/(2 \\cdot 2R_E)\\) and \\(E_2 = -GMm/(2 \\cdot 3R_E)\\).',
                        solution: '\\(E_1 = -GMm/(4R_E)\\) and \\(E_2 = -GMm/(6R_E)\\). Since \\(E_2 > E_1\\) (less negative), energy must be added. The change is \\(\\Delta E = E_2 - E_1 = GMm/(4R_E) - GMm/(6R_E) = GMm/(12R_E) = |E_1|/3\\). You need to add energy equal to 1/3 of the original orbital energy magnitude.'
                    }
                ]
            }
        ]
    });
})();
