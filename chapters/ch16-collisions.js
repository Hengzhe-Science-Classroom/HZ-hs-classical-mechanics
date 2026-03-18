// === Chapter 16: Collisions ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch16',
    number: 16,
    title: 'Collisions',
    subtitle: 'Elastic, inelastic, and everything in between: the physics of objects striking each other',
    sections: [
        // ============================================================
        // SECTION 1: Elastic vs Inelastic
        // ============================================================
        {
            id: 'elastic-vs-inelastic',
            title: 'Elastic vs Inelastic',
            content: `
<h2>16.1 Elastic vs Inelastic Collisions</h2>

<div class="env-block intuition">
<div class="env-title">Chapter Overview</div>
<div class="env-body">
<p>In Chapter 15 we learned that total momentum is always conserved in an isolated collision. But what about kinetic energy? Sometimes it is conserved (billiard balls clicking together), sometimes it is not (a car wreck where both vehicles crumple). This distinction gives us two fundamental categories of collisions, and a continuous spectrum in between.</p>
</div>
</div>

<div class="env-block definition">
<div class="env-title">Definition 16.1 &mdash; Elastic and Inelastic Collisions</div>
<div class="env-body">
<ul>
<li><strong>Elastic collision:</strong> Both momentum and kinetic energy are conserved.</li>
<li><strong>Inelastic collision:</strong> Momentum is conserved, but kinetic energy is <em>not</em>. Some KE is converted to heat, sound, deformation, etc.</li>
<li><strong>Perfectly inelastic collision:</strong> The objects stick together after impact. This is the maximum possible loss of KE (while still conserving momentum).</li>
</ul>
</div>
</div>

<div class="env-block remark">
<div class="env-title">No Collision Is Perfectly Elastic at Macroscopic Scale</div>
<div class="env-body">
<p>True elastic collisions occur only between atoms and subatomic particles. Steel balls, billiard balls, and bouncy balls are <em>approximately</em> elastic. At the other extreme, two lumps of clay smashing together are approximately perfectly inelastic.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-elastic-inelastic-compare"></div>

<div class="env-block theorem">
<div class="env-title">Energy Accounting in Collisions</div>
<div class="env-body">
<p>For any collision:</p>
\\[ KE_{\\text{before}} = KE_{\\text{after}} + Q \\]
<p>where \\(Q \\ge 0\\) is the energy lost to deformation, heat, sound, etc.</p>
<ul>
<li>Elastic: \\(Q = 0\\)</li>
<li>Inelastic: \\(Q > 0\\)</li>
<li>Perfectly inelastic: \\(Q\\) is maximized (for given masses and velocities).</li>
</ul>
</div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-elastic-inelastic-compare',
                    title: 'Side-by-Side: Elastic vs Perfectly Inelastic',
                    description: 'Watch the same collision play out as elastic (top) and perfectly inelastic (bottom). Momentum is conserved in both, but kinetic energy bars tell a different story.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0, height: 480 });
                        var ctx = viz.ctx;
                        var W = viz.width, H = viz.height;

                        var m1 = 3, m2 = 5, v1i = 6, v2i = -1;
                        var running = false, simT = 0, lastTs = 0;
                        var phase = 'pre';

                        // Top row: elastic
                        var eb1x, eb2x, eb1v, eb2v;
                        // Bottom row: inelastic
                        var ib1x, ib2x, ibv;
                        var contactT = 0;

                        VizEngine.createSlider(controls, 'm\u2081', 1, 10, m1, 0.5, function(v) { m1 = v; resetC(); });
                        VizEngine.createSlider(controls, 'm\u2082', 1, 10, m2, 0.5, function(v) { m2 = v; resetC(); });
                        VizEngine.createSlider(controls, 'v\u2081', 0, 10, v1i, 0.5, function(v) { v1i = v; resetC(); });
                        VizEngine.createSlider(controls, 'v\u2082', -10, 0, v2i, 0.5, function(v) { v2i = v; resetC(); });
                        VizEngine.createButton(controls, 'Collide!', function() { if (!running) { running = true; } });
                        VizEngine.createButton(controls, 'Reset', function() { resetC(); });

                        var pxRate = 20;
                        var yTop = H * 0.18, yBot = H * 0.45;
                        var r1 = 14, r2 = 14;

                        function resetC() {
                            running = false; simT = 0; phase = 'pre'; contactT = 0;
                            r1 = 8 + m1 * 1.5; r2 = 8 + m2 * 1.5;
                            eb1x = W * 0.2; eb2x = W * 0.7;
                            ib1x = W * 0.2; ib2x = W * 0.7;
                            eb1v = v1i * pxRate; eb2v = v2i * pxRate;
                        }
                        resetC();

                        function elasticV1f() { return ((m1 - m2) * v1i + 2 * m2 * v2i) / (m1 + m2); }
                        function elasticV2f() { return ((m2 - m1) * v2i + 2 * m1 * v1i) / (m1 + m2); }
                        function inelasticVf() { return (m1 * v1i + m2 * v2i) / (m1 + m2); }

                        function draw(timestamp) {
                            var now = timestamp / 1000;
                            var dt = Math.min(now - (lastTs || now), 0.03);
                            lastTs = now;

                            if (running) {
                                simT += dt;
                                if (phase === 'pre') {
                                    eb1x += eb1v * dt; eb2x += eb2v * dt;
                                    ib1x += v1i * pxRate * dt; ib2x += v2i * pxRate * dt;
                                    if (eb1x + r1 >= eb2x - r2) {
                                        phase = 'contact'; contactT = 0;
                                    }
                                } else if (phase === 'contact') {
                                    contactT += dt;
                                    if (contactT > 0.2) {
                                        phase = 'post';
                                        eb1v = elasticV1f() * pxRate;
                                        eb2v = elasticV2f() * pxRate;
                                        ibv = inelasticVf() * pxRate;
                                        // Position the inelastic merged at contact point
                                        ib1x = (ib1x + ib2x) / 2;
                                        ib2x = ib1x;
                                    }
                                } else {
                                    eb1x += eb1v * dt; eb2x += eb2v * dt;
                                    ib1x += ibv * dt; ib2x = ib1x;
                                }
                            }

                            viz.clear();

                            // Section labels
                            viz.screenText('Elastic Collision', W / 2, yTop - 28, viz.colors.teal, 13, 'center', 'bottom');
                            viz.screenText('Perfectly Inelastic Collision', W / 2, yBot - 28, viz.colors.orange, 13, 'center', 'bottom');

                            // Divider
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(20, (yTop + yBot) / 2); ctx.lineTo(W - 20, (yTop + yBot) / 2); ctx.stroke();
                            ctx.setLineDash([]);

                            // Helper to draw a glowing ball
                            function ball(x, y, r, color) {
                                var g = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 2);
                                g.addColorStop(0, color + '55'); g.addColorStop(1, color + '00');
                                ctx.fillStyle = g;
                                ctx.beginPath(); ctx.arc(x, y, r * 2, 0, Math.PI * 2); ctx.fill();
                                ctx.fillStyle = color;
                                ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
                                ctx.fillStyle = 'rgba(255,255,255,0.25)';
                                ctx.beginPath(); ctx.arc(x - r * 0.2, y - r * 0.2, r * 0.35, 0, Math.PI * 2); ctx.fill();
                            }

                            // Elastic balls
                            if (phase !== 'contact') {
                                ball(eb1x, yTop, r1, viz.colors.blue);
                                ball(eb2x, yTop, r2, viz.colors.orange);
                            } else {
                                var squish = Math.sin(Math.PI * contactT / 0.2) * 0.15;
                                ctx.save(); ctx.translate(eb1x, yTop); ctx.scale(1 - squish, 1 + squish * 0.3);
                                ctx.fillStyle = viz.colors.blue; ctx.beginPath(); ctx.arc(0, 0, r1, 0, Math.PI * 2); ctx.fill();
                                ctx.restore();
                                ctx.save(); ctx.translate(eb2x, yTop); ctx.scale(1 - squish, 1 + squish * 0.3);
                                ctx.fillStyle = viz.colors.orange; ctx.beginPath(); ctx.arc(0, 0, r2, 0, Math.PI * 2); ctx.fill();
                                ctx.restore();
                            }

                            // Inelastic balls
                            if (phase === 'post') {
                                // Merged blob
                                var rMerge = Math.sqrt(r1 * r1 + r2 * r2);
                                ball(ib1x, yBot, rMerge, viz.colors.purple);
                                viz.screenText('stuck!', ib1x, yBot + rMerge + 10, viz.colors.purple, 10);
                            } else {
                                ball(ib1x, yBot, r1, viz.colors.blue);
                                ball(ib2x, yBot, r2, viz.colors.orange);
                            }

                            // --- Energy bars ---
                            var barSection = H * 0.62;
                            var barH = H - barSection - 25;
                            var barW = 40;
                            var barBaseY = H - 15;

                            var keBefore = 0.5 * m1 * v1i * v1i + 0.5 * m2 * v2i * v2i;
                            var ev1f = elasticV1f(), ev2f = elasticV2f();
                            var keElasticAfter = 0.5 * m1 * ev1f * ev1f + 0.5 * m2 * ev2f * ev2f;
                            var ivf = inelasticVf();
                            var keInelasticAfter = 0.5 * (m1 + m2) * ivf * ivf;
                            var maxKE = Math.max(keBefore, 1) * 1.2;

                            viz.screenText('Kinetic Energy Comparison', W / 2, barSection - 3, viz.colors.white, 12, 'center', 'bottom');

                            function drawEBar(cx, val, color, label, sublabel) {
                                var h = (val / maxKE) * barH;
                                ctx.save();
                                ctx.shadowColor = color; ctx.shadowBlur = 6;
                                var grad = ctx.createLinearGradient(cx - barW / 2, barBaseY, cx - barW / 2, barBaseY - h);
                                grad.addColorStop(0, color + '44'); grad.addColorStop(1, color + 'bb');
                                ctx.fillStyle = grad;
                                ctx.fillRect(cx - barW / 2, barBaseY - h, barW, h);
                                ctx.restore();
                                viz.screenText(val.toFixed(1) + ' J', cx, barBaseY - h - 8, color, 10, 'center', 'bottom');
                                viz.screenText(label, cx, barBaseY + 4, viz.colors.text, 9, 'center', 'top');
                                if (sublabel) viz.screenText(sublabel, cx, barBaseY + 16, viz.colors.text, 8, 'center', 'top');
                            }

                            drawEBar(W * 0.2, keBefore, viz.colors.yellow, 'KE Before', '');
                            drawEBar(W * 0.45, keElasticAfter, viz.colors.teal, 'KE After', '(elastic)');
                            drawEBar(W * 0.7, keInelasticAfter, viz.colors.orange, 'KE After', '(inelastic)');

                            // Lost energy indicator
                            var lost = keBefore - keInelasticAfter;
                            var lostH = (lost / maxKE) * barH;
                            ctx.fillStyle = viz.colors.red + '44';
                            ctx.fillRect(W * 0.7 - barW / 2, barBaseY - (keInelasticAfter / maxKE) * barH - lostH, barW, lostH);
                            if (lost > 0.5) {
                                viz.screenText('Lost: ' + lost.toFixed(1) + ' J', W * 0.88, barBaseY - barH / 2, viz.colors.red, 10, 'left', 'middle');
                            }

                            // Conservation labels
                            var pBefore = m1 * v1i + m2 * v2i;
                            viz.screenText('p_total = ' + pBefore.toFixed(1) + ' (both cases)', W / 2, barSection + 8, viz.colors.green, 11, 'center', 'top');
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A 2 kg ball at 6 m/s hits a 4 kg ball at rest. (a) Find velocities after a perfectly elastic collision. (b) Find the velocity after a perfectly inelastic collision. (c) Compare the KE before and after in each case.',
                    hint: 'Elastic: \\(v_1\' = \\frac{m_1 - m_2}{m_1 + m_2}v_1\\), \\(v_2\' = \\frac{2m_1}{m_1 + m_2}v_1\\). Inelastic: \\(v\' = \\frac{m_1 v_1}{m_1 + m_2}\\).',
                    solution: '(a) \\(v_1\' = \\frac{2-4}{6} \\times 6 = -2\\) m/s, \\(v_2\' = \\frac{2 \\times 2}{6} \\times 6 = 4\\) m/s. (b) \\(v\' = 12/6 = 2\\) m/s. (c) Before: KE = 36 J. Elastic after: \\(\\frac{1}{2}(2)(4) + \\frac{1}{2}(4)(16) = 36\\) J (conserved!). Inelastic after: \\(\\frac{1}{2}(6)(4) = 12\\) J (24 J lost).'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Perfectly Elastic 1D Collisions
        // ============================================================
        {
            id: 'elastic-1d',
            title: 'Elastic 1D Collisions',
            content: `
<h2>16.2 Perfectly Elastic One-Dimensional Collisions</h2>

<div class="env-block theorem">
<div class="env-title">Theorem 16.1 &mdash; Elastic 1D Collision Formulas</div>
<div class="env-body">
<p>For a 1D elastic collision between masses \\(m_1\\) (velocity \\(v_1\\)) and \\(m_2\\) (velocity \\(v_2\\)):</p>
\\[ v_1' = \\frac{m_1 - m_2}{m_1 + m_2}\\,v_1 + \\frac{2m_2}{m_1 + m_2}\\,v_2 \\]
\\[ v_2' = \\frac{2m_1}{m_1 + m_2}\\,v_1 + \\frac{m_2 - m_1}{m_1 + m_2}\\,v_2 \\]
<p><em>Derivation:</em> Solve the two simultaneous equations \\(m_1 v_1 + m_2 v_2 = m_1 v_1' + m_2 v_2'\\) (momentum) and \\(\\frac{1}{2}m_1 v_1^2 + \\frac{1}{2}m_2 v_2^2 = \\frac{1}{2}m_1 v_1'^2 + \\frac{1}{2}m_2 v_2'^2\\) (energy). The key trick is to rewrite the energy equation as \\(m_1(v_1^2 - v_1'^2) = m_2(v_2'^2 - v_2^2)\\), factor both sides, and divide by the momentum equation.</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Special Cases</div>
<div class="env-body">
<ul>
<li><strong>Equal masses</strong> (\\(m_1 = m_2\\), \\(v_2 = 0\\)): The objects <em>swap velocities</em>: \\(v_1' = 0\\), \\(v_2' = v_1\\). The first ball stops dead; the second takes off.</li>
<li><strong>Heavy hits light</strong> (\\(m_1 \\gg m_2\\), \\(v_2 = 0\\)): \\(v_1' \\approx v_1\\) (barely slows), \\(v_2' \\approx 2v_1\\) (light object flies off at nearly twice the speed).</li>
<li><strong>Light hits heavy</strong> (\\(m_1 \\ll m_2\\), \\(v_2 = 0\\)): \\(v_1' \\approx -v_1\\) (bounces back at same speed), \\(v_2' \\approx 0\\) (heavy object barely moves).</li>
</ul>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-elastic-1d-lab"></div>

<div class="env-block intuition">
<div class="env-title">The Velocity Exchange Property</div>
<div class="env-body">
<p>For elastic collisions, there is an elegant alternative form. Define the <strong>relative velocity of approach</strong> as \\(v_1 - v_2\\) and the <strong>relative velocity of separation</strong> as \\(v_2' - v_1'\\). Then:</p>
\\[ v_1 - v_2 = v_2' - v_1' \\quad \\text{(elastic collision)}. \\]
<p>The relative speed of approach equals the relative speed of separation. This is equivalent to the statement that kinetic energy is conserved.</p>
</div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-elastic-1d-lab',
                    title: '1D Elastic Collision Lab',
                    description: 'Set masses and initial velocities for two balls. Watch the collision and compare momentum and KE bars before and after. Try equal masses to see the velocity swap!',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0, height: 460 });
                        var ctx = viz.ctx;
                        var W = viz.width, H = viz.height;

                        var m1 = 3, m2 = 3, v1i = 5, v2i = 0;
                        var running = false, lastTs = 0;
                        var b1x, b2x, b1v, b2v;
                        var phase = 'pre', contactT = 0;
                        var trail1 = [], trail2 = [];

                        VizEngine.createSlider(controls, 'm\u2081', 0.5, 10, m1, 0.5, function(v) { m1 = v; resetL(); });
                        VizEngine.createSlider(controls, 'm\u2082', 0.5, 10, m2, 0.5, function(v) { m2 = v; resetL(); });
                        VizEngine.createSlider(controls, 'v\u2081', -8, 8, v1i, 0.5, function(v) { v1i = v; resetL(); });
                        VizEngine.createSlider(controls, 'v\u2082', -8, 8, v2i, 0.5, function(v) { v2i = v; resetL(); });
                        VizEngine.createButton(controls, 'Go!', function() { if (!running) { running = true; } });
                        VizEngine.createButton(controls, 'Reset', function() { resetL(); });

                        var pxRate = 22;
                        var sceneY = H * 0.22;

                        function resetL() {
                            running = false; phase = 'pre'; contactT = 0;
                            b1x = W * 0.2; b2x = W * 0.65;
                            b1v = v1i * pxRate; b2v = v2i * pxRate;
                            trail1 = []; trail2 = [];
                        }
                        resetL();

                        function v1f() { return ((m1 - m2) * v1i + 2 * m2 * v2i) / (m1 + m2); }
                        function v2f() { return ((m2 - m1) * v2i + 2 * m1 * v1i) / (m1 + m2); }

                        function draw(timestamp) {
                            var now = timestamp / 1000;
                            var dt = Math.min(now - (lastTs || now), 0.03);
                            lastTs = now;

                            var r1 = 8 + m1 * 2;
                            var r2 = 8 + m2 * 2;

                            if (running) {
                                if (phase === 'pre') {
                                    b1x += b1v * dt;
                                    b2x += b2v * dt;
                                    trail1.push(b1x); trail2.push(b2x);
                                    if (trail1.length > 150) trail1.shift();
                                    if (trail2.length > 150) trail2.shift();
                                    if (b1x + r1 >= b2x - r2 && b1v > b2v) {
                                        phase = 'contact'; contactT = 0;
                                    }
                                } else if (phase === 'contact') {
                                    contactT += dt;
                                    if (contactT > 0.15) {
                                        phase = 'post';
                                        b1v = v1f() * pxRate;
                                        b2v = v2f() * pxRate;
                                    }
                                } else {
                                    b1x += b1v * dt;
                                    b2x += b2v * dt;
                                    trail1.push(b1x); trail2.push(b2x);
                                    if (trail1.length > 150) trail1.shift();
                                    if (trail2.length > 150) trail2.shift();
                                }
                            }

                            viz.clear();
                            viz.screenText('1D Elastic Collision Lab', W / 2, 10, viz.colors.white, 14, 'center', 'top');

                            // Trails (horizontal)
                            for (var ti = 1; ti < trail1.length; ti++) {
                                ctx.globalAlpha = (ti / trail1.length) * 0.4;
                                ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.moveTo(trail1[ti - 1], sceneY); ctx.lineTo(trail1[ti], sceneY); ctx.stroke();
                            }
                            for (var tj = 1; tj < trail2.length; tj++) {
                                ctx.globalAlpha = (tj / trail2.length) * 0.4;
                                ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.moveTo(trail2[tj - 1], sceneY); ctx.lineTo(trail2[tj], sceneY); ctx.stroke();
                            }
                            ctx.globalAlpha = 1;

                            // Ground
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(0, sceneY + r1 + 5); ctx.lineTo(W, sceneY + r1 + 5); ctx.stroke();

                            // Balls with glow
                            function drawBall(x, y, r, color) {
                                var g = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 2.2);
                                g.addColorStop(0, color + '55'); g.addColorStop(1, color + '00');
                                ctx.fillStyle = g;
                                ctx.beginPath(); ctx.arc(x, y, r * 2.2, 0, Math.PI * 2); ctx.fill();
                                ctx.fillStyle = color;
                                ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
                                ctx.fillStyle = 'rgba(255,255,255,0.25)';
                                ctx.beginPath(); ctx.arc(x - r * 0.2, y - r * 0.2, r * 0.35, 0, Math.PI * 2); ctx.fill();
                            }

                            var squish = 0;
                            if (phase === 'contact') {
                                squish = Math.sin(Math.PI * contactT / 0.15) * 0.2;
                            }
                            ctx.save();
                            ctx.translate(b1x, sceneY); ctx.scale(1 - squish, 1 + squish * 0.3);
                            drawBall(0, 0, r1, viz.colors.blue);
                            ctx.restore();
                            ctx.save();
                            ctx.translate(b2x, sceneY); ctx.scale(1 - squish, 1 + squish * 0.3);
                            drawBall(0, 0, r2, viz.colors.orange);
                            ctx.restore();

                            // Labels
                            viz.screenText('m\u2081=' + m1.toFixed(1), b1x, sceneY - r1 - 12, viz.colors.blue, 10, 'center', 'bottom');
                            viz.screenText('m\u2082=' + m2.toFixed(1), b2x, sceneY - r2 - 12, viz.colors.orange, 10, 'center', 'bottom');

                            // Flash
                            if (phase === 'contact') {
                                var midX = (b1x + b2x) / 2;
                                var flashR = 15 + 20 * Math.sin(Math.PI * contactT / 0.15);
                                var fg = ctx.createRadialGradient(midX, sceneY, 0, midX, sceneY, flashR);
                                fg.addColorStop(0, viz.colors.white + '88'); fg.addColorStop(1, viz.colors.white + '00');
                                ctx.fillStyle = fg;
                                ctx.beginPath(); ctx.arc(midX, sceneY, flashR, 0, Math.PI * 2); ctx.fill();
                            }

                            // --- Before/After comparison ---
                            var infoY = sceneY + r1 + 30;
                            var ev1 = v1f(), ev2 = v2f();

                            // Velocities
                            viz.screenText('Before:', 15, infoY, viz.colors.text, 11, 'left', 'top');
                            viz.screenText('v\u2081 = ' + v1i.toFixed(1) + ' m/s', 15, infoY + 16, viz.colors.blue, 11, 'left', 'top');
                            viz.screenText('v\u2082 = ' + v2i.toFixed(1) + ' m/s', 15, infoY + 32, viz.colors.orange, 11, 'left', 'top');
                            viz.screenText('After:', W * 0.35, infoY, viz.colors.text, 11, 'left', 'top');
                            viz.screenText('v\u2081\' = ' + ev1.toFixed(2) + ' m/s', W * 0.35, infoY + 16, viz.colors.blue, 11, 'left', 'top');
                            viz.screenText('v\u2082\' = ' + ev2.toFixed(2) + ' m/s', W * 0.35, infoY + 32, viz.colors.orange, 11, 'left', 'top');

                            // --- Momentum and KE bars ---
                            var barTop = infoY + 55;
                            var barBaseY = H - 15;
                            var barH2 = barBaseY - barTop - 20;
                            var barW2 = 35;

                            var pBefore = m1 * v1i + m2 * v2i;
                            var pAfter = m1 * ev1 + m2 * ev2;
                            var keBefore = 0.5 * m1 * v1i * v1i + 0.5 * m2 * v2i * v2i;
                            var keAfter = 0.5 * m1 * ev1 * ev1 + 0.5 * m2 * ev2 * ev2;
                            var maxVal = Math.max(Math.abs(pBefore), keBefore, 1) * 1.3;

                            function eBar(cx, val, color, label) {
                                var h = (Math.abs(val) / maxVal) * barH2;
                                ctx.save();
                                ctx.shadowColor = color; ctx.shadowBlur = 6;
                                var grad = ctx.createLinearGradient(cx - barW2 / 2, barBaseY, cx - barW2 / 2, barBaseY - h);
                                grad.addColorStop(0, color + '44'); grad.addColorStop(1, color + 'aa');
                                ctx.fillStyle = grad;
                                ctx.fillRect(cx - barW2 / 2, barBaseY - h, barW2, h);
                                ctx.restore();
                                viz.screenText(val.toFixed(1), cx, barBaseY - h - 8, color, 9, 'center', 'bottom');
                                viz.screenText(label, cx, barBaseY + 4, viz.colors.text, 8, 'center', 'top');
                            }

                            viz.screenText('Momentum', W * 0.18, barTop - 3, viz.colors.text, 10, 'center', 'bottom');
                            eBar(W * 0.12, pBefore, viz.colors.green, 'p before');
                            eBar(W * 0.24, pAfter, viz.colors.green, 'p after');

                            viz.screenText('Kinetic Energy', W * 0.55, barTop - 3, viz.colors.text, 10, 'center', 'bottom');
                            eBar(W * 0.48, keBefore, viz.colors.yellow, 'KE before');
                            eBar(W * 0.60, keAfter, viz.colors.yellow, 'KE after');

                            // Check marks
                            viz.screenText('\u2713 p conserved', W * 0.82, barTop + 10, viz.colors.green, 11, 'center', 'top');
                            viz.screenText('\u2713 KE conserved', W * 0.82, barTop + 28, viz.colors.yellow, 11, 'center', 'top');
                            viz.screenText('(Elastic!)', W * 0.82, barTop + 46, viz.colors.teal, 11, 'center', 'top');
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A ball (mass \\(m\\)) moving at speed \\(v\\) hits an identical stationary ball head-on elastically. Describe what happens. Then repeat if the target ball has mass \\(3m\\).',
                    solution: 'Equal masses: first ball stops, second moves at \\(v\\). If target is \\(3m\\): \\(v_1\' = \\frac{m-3m}{4m}v = -v/2\\) (bounces back at half speed), \\(v_2\' = \\frac{2m}{4m}v = v/2\\) (target moves at half speed).'
                }
            ]
        },

        // ============================================================
        // SECTION 3: Perfectly Inelastic (Sticking Together)
        // ============================================================
        {
            id: 'perfectly-inelastic',
            title: 'Perfectly Inelastic',
            content: `
<h2>16.3 Perfectly Inelastic Collisions (Sticking Together)</h2>

<div class="env-block theorem">
<div class="env-title">Theorem 16.2 &mdash; Perfectly Inelastic Collision</div>
<div class="env-body">
<p>When two objects collide and stick together:</p>
\\[ v_f = \\frac{m_1 v_1 + m_2 v_2}{m_1 + m_2}. \\]
<p>The kinetic energy lost is</p>
\\[ \\Delta KE = \\frac{1}{2}\\frac{m_1 m_2}{m_1 + m_2}(v_1 - v_2)^2. \\]
<p>This is the maximum KE loss for any collision with these initial conditions.</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 16.1 &mdash; Ballistic Pendulum</div>
<div class="env-body">
<p>A classic experiment: a bullet (mass \\(m = 0.01\\) kg, speed \\(v = 400\\) m/s) embeds in a wooden block (mass \\(M = 2\\) kg) suspended as a pendulum. The block+bullet swings upward.</p>
<p><strong>Step 1</strong> (inelastic collision): \\(v_f = \\frac{0.01 \\times 400}{2.01} = 1.99\\) m/s.</p>
<p><strong>Step 2</strong> (energy conservation for the swing): \\(\\frac{1}{2}(m+M)v_f^2 = (m+M)gh\\), so \\(h = v_f^2/(2g) = 1.99^2/19.6 = 0.20\\) m.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-inelastic-demo"></div>

<div class="env-block warning">
<div class="env-title">A Common Error</div>
<div class="env-body">
<p>Students sometimes try to use energy conservation <em>during</em> a perfectly inelastic collision. You cannot! Energy is not conserved during the collision itself. Use momentum conservation for the collision step, then energy conservation (if applicable) for the subsequent motion.</p>
</div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-inelastic-demo',
                    title: 'Perfectly Inelastic Collision: Energy Lost',
                    description: 'Two objects stick together on impact. The energy bars show dramatically how much KE is lost to deformation, heat, and sound.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0, height: 400 });
                        var ctx = viz.ctx;
                        var W = viz.width, H = viz.height;

                        var m1 = 2, m2 = 6, v1i = 8, v2i = 0;
                        var running = false, lastTs = 0;
                        var b1x, b2x, mergeV;
                        var phase = 'pre', contactT = 0;
                        var sparkles = [];

                        VizEngine.createSlider(controls, 'm\u2081', 0.5, 10, m1, 0.5, function(v) { m1 = v; resetIn(); });
                        VizEngine.createSlider(controls, 'm\u2082', 0.5, 10, m2, 0.5, function(v) { m2 = v; resetIn(); });
                        VizEngine.createSlider(controls, 'v\u2081', 0, 12, v1i, 0.5, function(v) { v1i = v; resetIn(); });
                        VizEngine.createButton(controls, 'Collide!', function() { if (!running) { running = true; } });
                        VizEngine.createButton(controls, 'Reset', function() { resetIn(); });

                        var sceneY = H * 0.28;
                        var pxRate = 18;

                        function resetIn() {
                            running = false; phase = 'pre'; contactT = 0;
                            b1x = W * 0.15; b2x = W * 0.6;
                            sparkles = [];
                        }
                        resetIn();

                        function vf() { return (m1 * v1i + m2 * v2i) / (m1 + m2); }

                        function draw(timestamp) {
                            var now = timestamp / 1000;
                            var dt = Math.min(now - (lastTs || now), 0.03);
                            lastTs = now;

                            var r1 = 8 + m1 * 2, r2 = 8 + m2 * 2;

                            if (running) {
                                if (phase === 'pre') {
                                    b1x += v1i * pxRate * dt;
                                    if (b1x + r1 >= b2x - r2) {
                                        phase = 'contact'; contactT = 0;
                                        mergeV = vf() * pxRate;
                                        // Spawn sparkles
                                        for (var sp = 0; sp < 25; sp++) {
                                            var sa = Math.random() * Math.PI * 2;
                                            var ss = 20 + Math.random() * 100;
                                            sparkles.push({
                                                x: (b1x + b2x) / 2, y: sceneY,
                                                vx: Math.cos(sa) * ss, vy: Math.sin(sa) * ss,
                                                life: 0.5 + Math.random() * 0.8,
                                                size: 1 + Math.random() * 3,
                                                color: Math.random() > 0.3 ? viz.colors.yellow : viz.colors.red
                                            });
                                        }
                                    }
                                } else if (phase === 'contact') {
                                    contactT += dt;
                                    b1x = VizEngine.lerp(b1x, b2x - r1, dt * 8);
                                    if (contactT > 0.25) {
                                        phase = 'post';
                                        b1x = b2x - r1;
                                    }
                                } else {
                                    b1x += mergeV * dt;
                                    b2x += mergeV * dt;
                                }

                                // Update sparkles
                                for (var si = sparkles.length - 1; si >= 0; si--) {
                                    var s = sparkles[si];
                                    s.x += s.vx * dt; s.y += s.vy * dt;
                                    s.vy += 100 * dt;
                                    s.life -= dt;
                                    if (s.life <= 0) sparkles.splice(si, 1);
                                }
                            }

                            viz.clear();
                            viz.screenText('Perfectly Inelastic Collision', W / 2, 10, viz.colors.white, 14, 'center', 'top');

                            // Ground
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(0, sceneY + Math.max(r1, r2) + 5); ctx.lineTo(W, sceneY + Math.max(r1, r2) + 5); ctx.stroke();

                            // Sparkles
                            for (var sk = 0; sk < sparkles.length; sk++) {
                                var sp2 = sparkles[sk];
                                ctx.globalAlpha = sp2.life;
                                ctx.fillStyle = sp2.color;
                                ctx.beginPath(); ctx.arc(sp2.x, sp2.y, sp2.size, 0, Math.PI * 2); ctx.fill();
                            }
                            ctx.globalAlpha = 1;

                            // Balls
                            function drawGBall(x, y, r, color) {
                                var g = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 2);
                                g.addColorStop(0, color + '55'); g.addColorStop(1, color + '00');
                                ctx.fillStyle = g;
                                ctx.beginPath(); ctx.arc(x, y, r * 2, 0, Math.PI * 2); ctx.fill();
                                ctx.fillStyle = color;
                                ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
                                ctx.fillStyle = 'rgba(255,255,255,0.25)';
                                ctx.beginPath(); ctx.arc(x - r * 0.2, y - r * 0.2, r * 0.35, 0, Math.PI * 2); ctx.fill();
                            }

                            if (phase === 'post') {
                                // Merged: draw as one combined blob
                                var rMerge = Math.sqrt(r1 * r1 + r2 * r2);
                                var mx = (b1x + r1 + b2x) / 2;
                                drawGBall(mx, sceneY, rMerge, viz.colors.purple);
                                viz.screenText('Stuck!', mx, sceneY - rMerge - 10, viz.colors.purple, 11, 'center', 'bottom');
                            } else {
                                drawGBall(b1x, sceneY, r1, viz.colors.blue);
                                drawGBall(b2x, sceneY, r2, viz.colors.orange);
                            }

                            // --- Energy bars ---
                            var barTop = sceneY + Math.max(r1, r2) + 30;
                            var barBase = H - 15;
                            var barH = barBase - barTop - 25;
                            var bW = 50;

                            var keB = 0.5 * m1 * v1i * v1i;
                            var vfVal = vf();
                            var keA = 0.5 * (m1 + m2) * vfVal * vfVal;
                            var lost = keB - keA;
                            var maxKE2 = Math.max(keB, 1) * 1.2;
                            var pctLost = keB > 0 ? (lost / keB * 100) : 0;

                            function drawEB(cx, val, color, label) {
                                var h = (val / maxKE2) * barH;
                                ctx.save();
                                ctx.shadowColor = color; ctx.shadowBlur = 8;
                                var grad = ctx.createLinearGradient(cx - bW / 2, barBase, cx - bW / 2, barBase - h);
                                grad.addColorStop(0, color + '44'); grad.addColorStop(1, color + 'bb');
                                ctx.fillStyle = grad;
                                ctx.fillRect(cx - bW / 2, barBase - h, bW, h);
                                ctx.restore();
                                viz.screenText(val.toFixed(1) + ' J', cx, barBase - h - 8, color, 10, 'center', 'bottom');
                                viz.screenText(label, cx, barBase + 4, viz.colors.text, 9, 'center', 'top');
                            }

                            drawEB(W * 0.2, keB, viz.colors.yellow, 'KE Before');
                            drawEB(W * 0.45, keA, viz.colors.teal, 'KE After');

                            // Lost energy bar
                            drawEB(W * 0.7, lost, viz.colors.red, 'Energy Lost');

                            viz.screenText(pctLost.toFixed(0) + '% of KE lost!', W * 0.85, barTop + barH / 2, viz.colors.red, 13, 'left', 'middle');
                            viz.screenText('v_f = ' + vfVal.toFixed(2) + ' m/s', W * 0.85, barTop + barH / 2 + 20, viz.colors.purple, 11, 'left', 'middle');

                            // Momentum conservation check
                            viz.screenText('p = ' + (m1 * v1i).toFixed(1) + ' \u2192 ' + ((m1 + m2) * vfVal).toFixed(1) + '  \u2713 Conserved', W / 2, barBase + 16, viz.colors.green, 11, 'center', 'top');
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Two cars collide head-on and lock together. Car A: 1000 kg at 20 m/s east. Car B: 1500 kg at 15 m/s west. Find (a) the final velocity and (b) the fraction of KE lost.',
                    solution: '(a) \\(v_f = (1000 \\times 20 + 1500 \\times (-15)) / 2500 = (20000 - 22500)/2500 = -1.0\\) m/s (west). (b) \\(KE_i = \\frac{1}{2}(1000)(400) + \\frac{1}{2}(1500)(225) = 368750\\) J. \\(KE_f = \\frac{1}{2}(2500)(1) = 1250\\) J. Fraction lost = \\((368750 - 1250)/368750 = 99.7\\%\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 4: Coefficient of Restitution
        // ============================================================
        {
            id: 'coefficient-restitution',
            title: 'Coefficient of Restitution',
            content: `
<h2>16.4 Coefficient of Restitution</h2>

<div class="env-block definition">
<div class="env-title">Definition 16.2 &mdash; Coefficient of Restitution</div>
<div class="env-body">
<p>The <strong>coefficient of restitution</strong> \\(e\\) measures how "bouncy" a collision is:</p>
\\[ e = \\frac{\\text{relative speed of separation}}{\\text{relative speed of approach}} = \\frac{|v_2' - v_1'|}{|v_1 - v_2|}. \\]
<ul>
<li>\\(e = 1\\): perfectly elastic (no energy loss)</li>
<li>\\(0 < e < 1\\): partially inelastic (some energy lost)</li>
<li>\\(e = 0\\): perfectly inelastic (objects stick together)</li>
</ul>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 16.2 &mdash; Bouncing Ball</div>
<div class="env-body">
<p>A ball dropped from height \\(h_1\\) bounces to height \\(h_2\\). Since speeds are proportional to \\(\\sqrt{h}\\) and the floor is stationary:</p>
\\[ e = \\frac{v_{\\text{after}}}{v_{\\text{before}}} = \\sqrt{\\frac{h_2}{h_1}}. \\]
<p>A tennis ball bouncing to 55% of its drop height has \\(e = \\sqrt{0.55} \\approx 0.74\\).</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-restitution-newton-cradle"></div>

<div class="env-block remark">
<div class="env-title">Using e in Collision Problems</div>
<div class="env-body">
<p>The coefficient of restitution provides a second equation (alongside momentum conservation) for 1D collisions:</p>
\\[ v_2' - v_1' = -e(v_2 - v_1). \\]
<p>Together with \\(m_1 v_1 + m_2 v_2 = m_1 v_1' + m_2 v_2'\\), this pair can be solved for \\(v_1'\\) and \\(v_2'\\) for any value of \\(e\\).</p>
</div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-restitution-newton-cradle',
                    title: 'Newton\'s Cradle',
                    description: 'Click to pull 1, 2, or 3 balls. Release and watch the classic demonstration of elastic collisions. Momentum and energy transfer ball-by-ball through the chain.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0, height: 400 });
                        var ctx = viz.ctx;
                        var W = viz.width, H = viz.height;

                        var numBalls = 5;
                        var ballR = 16;
                        var stringLen = 140;
                        var pivotY = 40;
                        var spacing = ballR * 2 + 2;
                        var startX = W / 2 - (numBalls - 1) * spacing / 2;

                        var pullCount = 1;
                        var balls = [];
                        var running = false;
                        var lastTs = 0;
                        var gravity = 500; // angular acceleration factor

                        VizEngine.createButton(controls, 'Pull 1', function() { pullCount = 1; resetCradle(); pullBalls(); });
                        VizEngine.createButton(controls, 'Pull 2', function() { pullCount = 2; resetCradle(); pullBalls(); });
                        VizEngine.createButton(controls, 'Pull 3', function() { pullCount = 3; resetCradle(); pullBalls(); });
                        VizEngine.createButton(controls, 'Reset', function() { resetCradle(); });

                        function resetCradle() {
                            running = false;
                            balls = [];
                            for (var i = 0; i < numBalls; i++) {
                                balls.push({ angle: 0, angVel: 0, pivotX: startX + i * spacing });
                            }
                        }

                        function pullBalls() {
                            for (var i = 0; i < pullCount && i < numBalls; i++) {
                                balls[i].angle = -0.65; // pull left
                            }
                            running = true;
                        }

                        resetCradle();

                        function draw(timestamp) {
                            var now = timestamp / 1000;
                            var dt = Math.min(now - (lastTs || now), 0.02);
                            lastTs = now;

                            if (running) {
                                // Physics: simple pendulum for each ball
                                for (var i = 0; i < numBalls; i++) {
                                    var b = balls[i];
                                    // Gravity torque
                                    b.angVel += (-gravity / stringLen) * Math.sin(b.angle) * dt;
                                    b.angVel *= 0.9995; // tiny damping
                                    b.angle += b.angVel * dt;
                                }

                                // Collision detection between adjacent balls
                                for (var c = 0; c < numBalls - 1; c++) {
                                    var ba = balls[c], bb = balls[c + 1];
                                    var ax = ba.pivotX + stringLen * Math.sin(ba.angle);
                                    var bx = bb.pivotX + stringLen * Math.sin(bb.angle);
                                    if (bx - ax < ballR * 2 + 1 && ba.angVel > bb.angVel) {
                                        // Elastic collision: swap velocities (equal mass)
                                        var temp = ba.angVel;
                                        ba.angVel = bb.angVel;
                                        bb.angVel = temp;
                                        // Separate slightly
                                        var overlap = ballR * 2 + 1 - (bx - ax);
                                        ba.angle -= overlap / stringLen * 0.5;
                                        bb.angle += overlap / stringLen * 0.5;
                                    }
                                }
                            }

                            viz.clear();
                            viz.screenText('Newton\'s Cradle', W / 2, 12, viz.colors.white, 15, 'center', 'top');

                            // Frame
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(startX - spacing, pivotY);
                            ctx.lineTo(startX + (numBalls) * spacing, pivotY);
                            ctx.stroke();
                            // Support legs
                            ctx.beginPath();
                            ctx.moveTo(startX - spacing, pivotY);
                            ctx.lineTo(startX - spacing - 10, pivotY + stringLen + ballR + 20);
                            ctx.moveTo(startX + numBalls * spacing, pivotY);
                            ctx.lineTo(startX + numBalls * spacing + 10, pivotY + stringLen + ballR + 20);
                            ctx.stroke();

                            // Draw strings and balls
                            for (var di = 0; di < numBalls; di++) {
                                var db = balls[di];
                                var bx2 = db.pivotX + stringLen * Math.sin(db.angle);
                                var by2 = pivotY + stringLen * Math.cos(db.angle);

                                // String
                                ctx.strokeStyle = viz.colors.text + '88'; ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.moveTo(db.pivotX, pivotY); ctx.lineTo(bx2, by2); ctx.stroke();

                                // Ball with metallic look
                                var speed = Math.abs(db.angVel);
                                var glowIntensity = Math.min(speed * 3, 1);

                                if (glowIntensity > 0.05) {
                                    var glow = ctx.createRadialGradient(bx2, by2, ballR * 0.5, bx2, by2, ballR * 3);
                                    glow.addColorStop(0, viz.colors.gold + Math.round(glowIntensity * 100).toString(16).padStart(2, '0'));
                                    glow.addColorStop(1, viz.colors.gold + '00');
                                    ctx.fillStyle = glow;
                                    ctx.beginPath(); ctx.arc(bx2, by2, ballR * 3, 0, Math.PI * 2); ctx.fill();
                                }

                                // Metallic gradient
                                var ballGrad = ctx.createRadialGradient(bx2 - ballR * 0.3, by2 - ballR * 0.3, ballR * 0.1, bx2, by2, ballR);
                                ballGrad.addColorStop(0, '#e0e0e0');
                                ballGrad.addColorStop(0.5, '#a0a0b0');
                                ballGrad.addColorStop(1, '#606070');
                                ctx.fillStyle = ballGrad;
                                ctx.beginPath(); ctx.arc(bx2, by2, ballR, 0, Math.PI * 2); ctx.fill();

                                // Highlight
                                ctx.fillStyle = 'rgba(255,255,255,0.4)';
                                ctx.beginPath(); ctx.arc(bx2 - ballR * 0.3, by2 - ballR * 0.3, ballR * 0.25, 0, Math.PI * 2); ctx.fill();
                            }

                            // Info
                            viz.screenText('Click "Pull 1/2/3" to swing balls', W / 2, H - 50, viz.colors.text, 12, 'center', 'top');
                            viz.screenText('Equal masses \u2192 velocity transfers through the chain', W / 2, H - 30, viz.colors.teal, 11, 'center', 'top');

                            // Energy indicator
                            var totalKE = 0, totalPE = 0;
                            for (var ei = 0; ei < numBalls; ei++) {
                                var eb = balls[ei];
                                totalKE += 0.5 * eb.angVel * eb.angVel * stringLen * stringLen;
                                totalPE += gravity * stringLen * (1 - Math.cos(eb.angle));
                            }
                            var maxE = Math.max(totalKE + totalPE, 1);
                            var barLeft = 20, barWidth = 100, barHeight2 = 12;
                            var barY2 = H - 75;

                            ctx.fillStyle = viz.colors.grid;
                            ctx.fillRect(barLeft, barY2, barWidth, barHeight2);
                            var keW = (totalKE / maxE) * barWidth;
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(barLeft, barY2, keW, barHeight2);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(barLeft + keW, barY2, (totalPE / maxE) * barWidth, barHeight2);
                            viz.screenText('KE', barLeft + keW / 2, barY2 + barHeight2 / 2, viz.colors.white, 8, 'center', 'middle');
                            viz.screenText('PE', barLeft + keW + (totalPE / maxE) * barWidth / 2, barY2 + barHeight2 / 2, viz.colors.white, 8, 'center', 'middle');
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A ball dropped from 2 m bounces to 1.28 m. Find the coefficient of restitution.',
                    solution: '\\(e = \\sqrt{h_2/h_1} = \\sqrt{1.28/2} = \\sqrt{0.64} = 0.80\\).'
                },
                {
                    question: 'In a Newton\'s cradle with 5 identical balls, if you pull back 2 balls and release, why do exactly 2 balls fly out on the other side (not 1 ball at double speed)?',
                    hint: 'One ball at double speed would conserve momentum but not energy.',
                    solution: 'If one ball flew off at speed \\(2v\\): momentum = \\(m \\cdot 2v = 2mv\\) (correct). But KE = \\(\\frac{1}{2}m(2v)^2 = 2mv^2\\), while the initial KE was \\(2 \\times \\frac{1}{2}mv^2 = mv^2\\). Energy would not be conserved. Two balls at \\(v\\) gives both momentum = \\(2mv\\) and KE = \\(mv^2\\), conserving both.'
                }
            ]
        },

        // ============================================================
        // SECTION 5: 2D Collisions (Billiards)
        // ============================================================
        {
            id: '2d-collisions',
            title: '2D Collisions (Billiards)',
            content: `
<h2>16.5 Two-Dimensional Collisions: Billiards</h2>

<div class="env-block intuition">
<div class="env-title">The Showpiece of Collision Physics</div>
<div class="env-body">
<p>Billiards is the perfect laboratory for 2D elastic collisions. The cue ball strikes a target ball; both fly off at angles determined by conservation of momentum (in two components) and conservation of kinetic energy. For equal-mass elastic collisions where the target is initially at rest, a beautiful result emerges: the two balls always separate at exactly 90 degrees.</p>
</div>
</div>

<div class="env-block theorem">
<div class="env-title">Theorem 16.3 &mdash; Equal-Mass 2D Elastic Collision</div>
<div class="env-body">
<p>When equal-mass balls collide elastically with one initially at rest, the angle between their final velocity vectors is always \\(90^\\circ\\):</p>
\\[ \\vec{v}_1' \\cdot \\vec{v}_2' = 0. \\]
<p><em>Proof sketch.</em> From momentum conservation: \\(\\vec{v}_1 = \\vec{v}_1' + \\vec{v}_2'\\). From energy conservation: \\(v_1^2 = v_1'^2 + v_2'^2\\). The second equation is the Pythagorean theorem applied to the first, which means the velocity triangle is a right triangle.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-billiards-2d"></div>

<div class="env-block remark">
<div class="env-title">Beyond Equal Masses</div>
<div class="env-body">
<p>When the masses are unequal, the 90-degree rule no longer holds. The cue ball curves forward (if heavier) or backward (if lighter). Real billiard balls also have spin (angular momentum), which adds another layer of complexity. But for the physics of translational collisions, the momentum + energy framework is complete.</p>
</div>
</div>

<div class="env-block intuition">
<div class="env-title">Chapter Summary</div>
<div class="env-body">
<p>We now have a complete toolkit for analyzing collisions:</p>
<ul>
<li><strong>Momentum conservation</strong> always holds (1 equation in 1D, 2 equations in 2D).</li>
<li><strong>Energy conservation</strong> holds only for elastic collisions (1 extra equation).</li>
<li><strong>Coefficient of restitution</strong> \\(e\\) interpolates between elastic (\\(e=1\\)) and perfectly inelastic (\\(e=0\\)).</li>
</ul>
<p>Together, Chapters 14, 15, and 16 form a unified picture: momentum is the "currency" of motion, impulse is the "transaction," and collisions are where the most dramatic trades happen.</p>
</div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-billiards-2d',
                    title: '2D Billiards Collision Simulator',
                    description: 'Drag the cue ball\'s aim line to set direction and speed. Click "Shoot!" to see the elastic collision. Glowing trails, momentum vectors, and KE bars update in real-time. For equal masses, notice the 90-degree separation angle!',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0, height: 500 });
                        var ctx = viz.ctx;
                        var W = viz.width, H = viz.height;

                        // Table dimensions
                        var tableL = 30, tableT = 40, tableR = W - 30, tableB = H - 120;
                        var tableW = tableR - tableL, tableH = tableB - tableT;

                        var ballR = 12;
                        // Balls
                        var cueX, cueY, targetX, targetY;
                        var cueVx = 0, cueVy = 0, targetVx = 0, targetVy = 0;
                        var aimDx = 3, aimDy = -1; // aim direction from cue ball
                        var speed = 5;
                        var trail1 = [], trail2 = [];
                        var shot = false;
                        var lastTs = 0;
                        var collided = false;
                        var pxRate = 40;
                        var showVectors = true;

                        VizEngine.createSlider(controls, 'Speed', 1, 12, speed, 0.5, function(v) { speed = v; });
                        VizEngine.createButton(controls, 'Shoot!', function() { if (!shot) shoot(); });
                        VizEngine.createButton(controls, 'Reset', function() { resetTable(); });

                        // Dragging aim
                        var draggingAim = false;

                        function resetTable() {
                            cueX = tableL + tableW * 0.25;
                            cueY = tableT + tableH * 0.5;
                            targetX = tableL + tableW * 0.65;
                            targetY = tableT + tableH * 0.45;
                            cueVx = 0; cueVy = 0; targetVx = 0; targetVy = 0;
                            trail1 = []; trail2 = [];
                            shot = false; collided = false;
                            aimDx = 3; aimDy = -1;
                        }
                        resetTable();

                        // Mouse handling for aim
                        viz.canvas.addEventListener('mousedown', function(e) {
                            if (shot) return;
                            var rect = viz.canvas.getBoundingClientRect();
                            var mx = e.clientX - rect.left;
                            var my = e.clientY - rect.top;
                            var dx = mx - cueX, dy = my - cueY;
                            if (Math.sqrt(dx * dx + dy * dy) < 50) {
                                draggingAim = true;
                            }
                        });
                        viz.canvas.addEventListener('mousemove', function(e) {
                            if (!draggingAim) return;
                            var rect = viz.canvas.getBoundingClientRect();
                            var mx = e.clientX - rect.left;
                            var my = e.clientY - rect.top;
                            aimDx = mx - cueX;
                            aimDy = my - cueY;
                        });
                        viz.canvas.addEventListener('mouseup', function() { draggingAim = false; });
                        viz.canvas.addEventListener('mouseleave', function() { draggingAim = false; });

                        function shoot() {
                            var len = Math.sqrt(aimDx * aimDx + aimDy * aimDy);
                            if (len < 1) return;
                            cueVx = (aimDx / len) * speed * pxRate;
                            cueVy = (aimDy / len) * speed * pxRate;
                            targetVx = 0; targetVy = 0;
                            shot = true; collided = false;
                            trail1 = [[cueX, cueY]]; trail2 = [[targetX, targetY]];
                        }

                        function draw(timestamp) {
                            var now = timestamp / 1000;
                            var dt = Math.min(now - (lastTs || now), 0.025);
                            lastTs = now;

                            if (shot) {
                                // Move balls
                                cueX += cueVx * dt;
                                cueY += cueVy * dt;
                                targetX += targetVx * dt;
                                targetY += targetVy * dt;

                                // Wall bounces
                                if (cueX - ballR < tableL) { cueX = tableL + ballR; cueVx = -cueVx * 0.85; }
                                if (cueX + ballR > tableR) { cueX = tableR - ballR; cueVx = -cueVx * 0.85; }
                                if (cueY - ballR < tableT) { cueY = tableT + ballR; cueVy = -cueVy * 0.85; }
                                if (cueY + ballR > tableB) { cueY = tableB - ballR; cueVy = -cueVy * 0.85; }
                                if (targetX - ballR < tableL) { targetX = tableL + ballR; targetVx = -targetVx * 0.85; }
                                if (targetX + ballR > tableR) { targetX = tableR - ballR; targetVx = -targetVx * 0.85; }
                                if (targetY - ballR < tableT) { targetY = tableT + ballR; targetVy = -targetVy * 0.85; }
                                if (targetY + ballR > tableB) { targetY = tableB - ballR; targetVy = -targetVy * 0.85; }

                                // Ball-ball collision
                                if (!collided) {
                                    var dx = targetX - cueX, dy = targetY - cueY;
                                    var dist = Math.sqrt(dx * dx + dy * dy);
                                    if (dist < ballR * 2 && dist > 0.01) {
                                        collided = true;
                                        // Equal mass elastic 2D collision
                                        var nx = dx / dist, ny = dy / dist;
                                        // Relative velocity along normal
                                        var dvx = cueVx - targetVx, dvy = cueVy - targetVy;
                                        var dvn = dvx * nx + dvy * ny;
                                        if (dvn > 0) {
                                            // Equal mass: transfer normal component entirely
                                            cueVx -= dvn * nx;
                                            cueVy -= dvn * ny;
                                            targetVx += dvn * nx;
                                            targetVy += dvn * ny;
                                            // Separate
                                            var overlap = ballR * 2 - dist;
                                            cueX -= nx * overlap / 2;
                                            cueY -= ny * overlap / 2;
                                            targetX += nx * overlap / 2;
                                            targetY += ny * overlap / 2;
                                        }
                                    }
                                }

                                // Friction deceleration
                                var friction = 0.5;
                                cueVx *= (1 - friction * dt);
                                cueVy *= (1 - friction * dt);
                                targetVx *= (1 - friction * dt);
                                targetVy *= (1 - friction * dt);

                                // Trails
                                trail1.push([cueX, cueY]);
                                trail2.push([targetX, targetY]);
                                if (trail1.length > 300) trail1.shift();
                                if (trail2.length > 300) trail2.shift();
                            }

                            viz.clear();

                            // === BILLIARD TABLE ===
                            // Felt
                            var feltGrad = ctx.createLinearGradient(tableL, tableT, tableL, tableB);
                            feltGrad.addColorStop(0, '#0a4a2a');
                            feltGrad.addColorStop(1, '#063820');
                            ctx.fillStyle = feltGrad;
                            ctx.fillRect(tableL, tableT, tableW, tableH);

                            // Cushion border
                            ctx.strokeStyle = '#8B4513'; ctx.lineWidth = 6;
                            ctx.strokeRect(tableL - 3, tableT - 3, tableW + 6, tableH + 6);
                            ctx.strokeStyle = '#654321'; ctx.lineWidth = 2;
                            ctx.strokeRect(tableL - 6, tableT - 6, tableW + 12, tableH + 12);

                            // Diamond markers on rails
                            for (var di = 1; di <= 3; di++) {
                                var dx2 = tableL + di * tableW / 4;
                                ctx.fillStyle = '#ffffffaa';
                                ctx.beginPath(); ctx.arc(dx2, tableT - 8, 2, 0, Math.PI * 2); ctx.fill();
                                ctx.beginPath(); ctx.arc(dx2, tableB + 8, 2, 0, Math.PI * 2); ctx.fill();
                            }

                            // Trails with glow
                            function drawTrail(trail, color) {
                                var n = trail.length;
                                if (n < 2) return;
                                for (var i = 1; i < n; i++) {
                                    var alpha = (i / n) * 0.6;
                                    var lw = 1 + (i / n) * 2.5;
                                    ctx.globalAlpha = alpha;
                                    ctx.strokeStyle = color; ctx.lineWidth = lw;
                                    ctx.beginPath(); ctx.moveTo(trail[i - 1][0], trail[i - 1][1]); ctx.lineTo(trail[i][0], trail[i][1]); ctx.stroke();
                                }
                                ctx.globalAlpha = 1;
                            }
                            drawTrail(trail1, viz.colors.cyan);
                            drawTrail(trail2, viz.colors.red);

                            // Aim line (before shot)
                            if (!shot) {
                                var alen = Math.sqrt(aimDx * aimDx + aimDy * aimDy);
                                if (alen > 1) {
                                    var anx = aimDx / alen, any2 = aimDy / alen;
                                    var lineLen = 120;
                                    ctx.save();
                                    ctx.strokeStyle = viz.colors.white + '44'; ctx.lineWidth = 1.5;
                                    ctx.setLineDash([6, 4]);
                                    ctx.beginPath();
                                    ctx.moveTo(cueX, cueY);
                                    ctx.lineTo(cueX + anx * lineLen, cueY + any2 * lineLen);
                                    ctx.stroke();
                                    ctx.setLineDash([]);
                                    ctx.restore();

                                    // Speed indicator dot
                                    var dotDist = speed * 8;
                                    ctx.fillStyle = viz.colors.gold;
                                    ctx.beginPath();
                                    ctx.arc(cueX + anx * dotDist, cueY + any2 * dotDist, 4, 0, Math.PI * 2);
                                    ctx.fill();
                                    viz.screenText('Drag to aim', cueX + anx * 50, cueY + any2 * 50 - 15, viz.colors.white + 'aa', 10, 'center', 'bottom');
                                }
                            }

                            // Cue ball (white with cyan glow)
                            var cueSpeed = Math.sqrt(cueVx * cueVx + cueVy * cueVy);
                            var cueGlowR = ballR * (1.5 + cueSpeed * 0.005);
                            var cGlow = ctx.createRadialGradient(cueX, cueY, ballR * 0.3, cueX, cueY, cueGlowR);
                            cGlow.addColorStop(0, viz.colors.cyan + '44');
                            cGlow.addColorStop(1, viz.colors.cyan + '00');
                            ctx.fillStyle = cGlow;
                            ctx.beginPath(); ctx.arc(cueX, cueY, cueGlowR, 0, Math.PI * 2); ctx.fill();

                            var cueBallGrad = ctx.createRadialGradient(cueX - ballR * 0.25, cueY - ballR * 0.25, ballR * 0.1, cueX, cueY, ballR);
                            cueBallGrad.addColorStop(0, '#ffffff');
                            cueBallGrad.addColorStop(0.7, '#e8e8f0');
                            cueBallGrad.addColorStop(1, '#b0b0c0');
                            ctx.fillStyle = cueBallGrad;
                            ctx.beginPath(); ctx.arc(cueX, cueY, ballR, 0, Math.PI * 2); ctx.fill();

                            // Target ball (red with glow)
                            var tSpeed = Math.sqrt(targetVx * targetVx + targetVy * targetVy);
                            var tGlowR = ballR * (1.5 + tSpeed * 0.005);
                            var tGlow = ctx.createRadialGradient(targetX, targetY, ballR * 0.3, targetX, targetY, tGlowR);
                            tGlow.addColorStop(0, viz.colors.red + '44');
                            tGlow.addColorStop(1, viz.colors.red + '00');
                            ctx.fillStyle = tGlow;
                            ctx.beginPath(); ctx.arc(targetX, targetY, tGlowR, 0, Math.PI * 2); ctx.fill();

                            var targetGrad = ctx.createRadialGradient(targetX - ballR * 0.25, targetY - ballR * 0.25, ballR * 0.1, targetX, targetY, ballR);
                            targetGrad.addColorStop(0, '#ff6666');
                            targetGrad.addColorStop(0.7, '#cc2222');
                            targetGrad.addColorStop(1, '#881111');
                            ctx.fillStyle = targetGrad;
                            ctx.beginPath(); ctx.arc(targetX, targetY, ballR, 0, Math.PI * 2); ctx.fill();

                            // Number on target ball
                            ctx.fillStyle = '#ffffff';
                            ctx.beginPath(); ctx.arc(targetX, targetY, ballR * 0.5, 0, Math.PI * 2); ctx.fill();
                            viz.screenText('1', targetX, targetY + 1, '#cc2222', 10);

                            // Velocity vectors (after collision)
                            if (shot && collided) {
                                function drawVelArrow(x, y, vx, vy, color) {
                                    var vlen = Math.sqrt(vx * vx + vy * vy);
                                    if (vlen < 2) return;
                                    var scale = 0.8;
                                    var ex = x + vx * scale, ey = y + vy * scale;
                                    var ang = Math.atan2(vy, vx);
                                    ctx.save();
                                    ctx.shadowColor = color; ctx.shadowBlur = 6;
                                    ctx.strokeStyle = color; ctx.lineWidth = 2.5;
                                    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(ex, ey); ctx.stroke();
                                    ctx.fillStyle = color;
                                    ctx.beginPath();
                                    ctx.moveTo(ex + 8 * Math.cos(ang), ey + 8 * Math.sin(ang));
                                    ctx.lineTo(ex - 6 * Math.cos(ang - 0.4), ey - 6 * Math.sin(ang - 0.4));
                                    ctx.lineTo(ex - 6 * Math.cos(ang + 0.4), ey - 6 * Math.sin(ang + 0.4));
                                    ctx.closePath(); ctx.fill();
                                    ctx.restore();
                                }
                                drawVelArrow(cueX, cueY, cueVx, cueVy, viz.colors.cyan);
                                drawVelArrow(targetX, targetY, targetVx, targetVy, viz.colors.red);

                                // Angle between velocity vectors
                                if (cueSpeed > 5 && tSpeed > 5) {
                                    var dot = cueVx * targetVx + cueVy * targetVy;
                                    var cosAngle = dot / (cueSpeed * tSpeed);
                                    cosAngle = VizEngine.clamp(cosAngle, -1, 1);
                                    var angle = Math.acos(cosAngle) * 180 / Math.PI;
                                    viz.screenText('Angle between: ' + angle.toFixed(1) + '\u00B0', W / 2, tableB + 8, viz.colors.yellow, 12, 'center', 'top');
                                }
                            }

                            // --- Info panel below table ---
                            var infoY = tableB + 25;

                            // Momentum
                            var totalPx = (cueVx + targetVx) / pxRate;
                            var totalPy = (cueVy + targetVy) / pxRate;
                            var totalPMag = Math.sqrt(totalPx * totalPx + totalPy * totalPy);
                            viz.screenText('p_total = ' + totalPMag.toFixed(1) + ' (conserved)', 15, infoY, viz.colors.green, 11, 'left', 'top');

                            // KE
                            var keCue = 0.5 * (cueVx * cueVx + cueVy * cueVy) / (pxRate * pxRate);
                            var keTarget = 0.5 * (targetVx * targetVx + targetVy * targetVy) / (pxRate * pxRate);
                            var keTotal = keCue + keTarget;
                            var keInit = 0.5 * speed * speed;

                            // KE bars (small)
                            var keBarX = W * 0.55;
                            var keBarW = 35, keBarH = 40;
                            var keBarBase = infoY + keBarH + 15;
                            var maxKE3 = Math.max(keInit, 0.1) * 1.3;

                            function miniBar(cx, val, color, label) {
                                var h = (val / maxKE3) * keBarH;
                                ctx.save();
                                ctx.shadowColor = color; ctx.shadowBlur = 4;
                                var g = ctx.createLinearGradient(cx - keBarW / 2, keBarBase, cx - keBarW / 2, keBarBase - h);
                                g.addColorStop(0, color + '44'); g.addColorStop(1, color + 'aa');
                                ctx.fillStyle = g;
                                ctx.fillRect(cx - keBarW / 2, keBarBase - h, keBarW, h);
                                ctx.restore();
                                viz.screenText(val.toFixed(1), cx, keBarBase - h - 6, color, 8, 'center', 'bottom');
                                viz.screenText(label, cx, keBarBase + 4, viz.colors.text, 7, 'center', 'top');
                            }

                            viz.screenText('Kinetic Energy', W * 0.72, infoY, viz.colors.text, 10, 'center', 'top');
                            miniBar(W * 0.62, keCue, viz.colors.cyan, 'Cue');
                            miniBar(W * 0.72, keTarget, viz.colors.red, 'Target');
                            miniBar(W * 0.82, keTotal, viz.colors.yellow, 'Total');
                            miniBar(W * 0.92, keInit, viz.colors.green, 'Initial');

                            if (!shot) {
                                viz.screenText('Drag near cue ball to aim, then "Shoot!"', W / 2, infoY + keBarH + 30, viz.colors.text, 11, 'center', 'top');
                            }
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Prove that for an elastic collision between equal masses where one is initially at rest, the two final velocity vectors are always perpendicular.',
                    hint: 'Write momentum as \\(\\vec{v}_1 = \\vec{v}_1\' + \\vec{v}_2\'\\) and energy as \\(v_1^2 = v_1\'^2 + v_2\'^2\\). What geometric shape satisfies both?',
                    solution: 'Squaring the momentum equation: \\(v_1^2 = v_1\'^2 + 2\\vec{v}_1\' \\cdot \\vec{v}_2\' + v_2\'^2\\). The energy equation says \\(v_1^2 = v_1\'^2 + v_2\'^2\\). Subtracting: \\(0 = 2\\vec{v}_1\' \\cdot \\vec{v}_2\'\\), so \\(\\vec{v}_1\' \\perp \\vec{v}_2\'\\). The vectors are perpendicular (90 degrees apart).'
                },
                {
                    question: 'A billiard ball hits an identical stationary ball with a glancing blow. After the collision, the cue ball moves at 30 degrees from its original direction. At what angle does the target ball move?',
                    solution: 'By the 90-degree rule for equal-mass elastic collisions with one at rest: the target ball moves at \\(90^\\circ - 30^\\circ = 60^\\circ\\) on the other side. That is, 60 degrees from the original direction, on the opposite side from the cue ball\'s deflection.'
                }
            ]
        }
    ]
});
