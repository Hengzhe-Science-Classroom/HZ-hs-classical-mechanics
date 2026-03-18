// === Chapter 14: Momentum & Impulse ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch14',
    number: 14,
    title: 'Momentum & Impulse',
    subtitle: 'The quantity of motion: why a slow truck is harder to stop than a fast bicycle',
    sections: [
        // ============================================================
        // SECTION 1: Momentum Defined
        // ============================================================
        {
            id: 'momentum-defined',
            title: 'Momentum Defined',
            content: `
<h2>14.1 Momentum Defined</h2>

<div class="env-block intuition">
<div class="env-title">Chapter Overview</div>
<div class="env-body">
<p>Newton originally wrote his second law not as \\(F = ma\\) but as "the rate of change of the quantity of motion." That "quantity of motion" is what we now call <strong>momentum</strong>. In this chapter we will define momentum precisely, introduce impulse as the mechanism by which forces change momentum, and see how the <em>duration</em> of a force matters just as much as its <em>magnitude</em>.</p>
</div>
</div>

<div class="env-block definition">
<div class="env-title">Definition 14.1 &mdash; Linear Momentum</div>
<div class="env-body">
<p>The <strong>linear momentum</strong> of an object of mass \\(m\\) moving with velocity \\(\\vec{v}\\) is</p>
\\[ \\vec{p} = m\\vec{v}. \\]
<p>Momentum is a <strong>vector</strong>. Its SI unit is \\(\\text{kg}\\cdot\\text{m/s}\\). The direction of \\(\\vec{p}\\) is the same as the direction of \\(\\vec{v}\\).</p>
</div>
</div>

<p>Momentum captures how much "oomph" a moving object carries. A freight train crawling at 2 m/s has enormous momentum because of its huge mass; a bullet has significant momentum despite its tiny mass because of its extreme speed.</p>

<div class="env-block example">
<div class="env-title">Example 14.1 &mdash; Comparing Momenta</div>
<div class="env-body">
<p>A 1500 kg car at 20 m/s: \\(p = 1500 \\times 20 = 30{,}000\\;\\text{kg}\\cdot\\text{m/s}\\).</p>
<p>A 0.010 kg bullet at 400 m/s: \\(p = 0.010 \\times 400 = 4\\;\\text{kg}\\cdot\\text{m/s}\\).</p>
<p>The car carries 7500 times more momentum than the bullet.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-momentum-bars"></div>

<div class="env-block remark">
<div class="env-title">Newton's Original Form</div>
<div class="env-body">
<p>Newton's second law in its most general form reads</p>
\\[ \\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt}. \\]
<p>When mass is constant, \\(d\\vec{p}/dt = m\\,d\\vec{v}/dt = m\\vec{a}\\), recovering the familiar \\(F = ma\\). But the momentum form is more fundamental: it also handles situations where mass changes (like a rocket burning fuel).</p>
</div>
</div>

<div class="env-block intuition">
<div class="env-title">Why Momentum Matters</div>
<div class="env-body">
<p>Forces tell you about <em>instantaneous</em> interactions. Momentum tells you about the <em>cumulative</em> state of motion. To change an object's momentum, you need to apply a force over some time interval. This leads directly to the concept of impulse, which we introduce next.</p>
</div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-momentum-bars',
                    title: 'Momentum Comparison: Mass vs Velocity',
                    description: 'Adjust mass and velocity for two objects and compare their momenta. The glow intensity reflects the magnitude of momentum.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0 });
                        var m1 = 5, v1 = 3, m2 = 2, v2 = 8;
                        var s1m = VizEngine.createSlider(controls, 'm\u2081', 0.5, 20, m1, 0.5, function(val) { m1 = val; });
                        var s1v = VizEngine.createSlider(controls, 'v\u2081', 0, 15, v1, 0.5, function(val) { v1 = val; });
                        var s2m = VizEngine.createSlider(controls, 'm\u2082', 0.5, 20, m2, 0.5, function(val) { m2 = val; });
                        var s2v = VizEngine.createSlider(controls, 'v\u2082', 0, 15, v2, 0.5, function(val) { v2 = val; });

                        function draw(t) {
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;
                            viz.clear();

                            var p1 = m1 * v1, p2 = m2 * v2;
                            var maxP = Math.max(p1, p2, 1);
                            var barMaxH = H * 0.55;
                            var barW = 60;
                            var baseY = H * 0.82;
                            var gap = W / 4;

                            // Title
                            viz.screenText('Momentum Comparison', W / 2, 22, viz.colors.white, 16, 'center', 'top');

                            // Object 1 - glowing ball
                            var cx1 = gap, cy1 = baseY - barMaxH - 60;
                            var r1 = 8 + m1 * 1.2;
                            var pulse = 1 + 0.08 * Math.sin(t * 0.003);
                            // Glow
                            var grad1 = ctx.createRadialGradient(cx1, cy1, r1 * 0.3, cx1, cy1, r1 * 3 * pulse);
                            grad1.addColorStop(0, viz.colors.blue + 'aa');
                            grad1.addColorStop(1, viz.colors.blue + '00');
                            ctx.fillStyle = grad1;
                            ctx.beginPath(); ctx.arc(cx1, cy1, r1 * 3 * pulse, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = viz.colors.blue;
                            ctx.beginPath(); ctx.arc(cx1, cy1, r1, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = 'rgba(255,255,255,0.3)';
                            ctx.beginPath(); ctx.arc(cx1 - r1 * 0.25, cy1 - r1 * 0.25, r1 * 0.35, 0, Math.PI * 2); ctx.fill();
                            viz.screenText('Object 1', cx1, cy1 + r1 + 14, viz.colors.blue, 12);
                            viz.screenText('m=' + m1.toFixed(1) + ' kg, v=' + v1.toFixed(1) + ' m/s', cx1, cy1 + r1 + 28, viz.colors.text, 10);

                            // Velocity arrow for object 1
                            if (v1 > 0.1) {
                                var arrowLen1 = v1 * 4;
                                ctx.save();
                                ctx.shadowColor = viz.colors.blue; ctx.shadowBlur = 8;
                                ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                                ctx.beginPath(); ctx.moveTo(cx1 + r1 + 4, cy1); ctx.lineTo(cx1 + r1 + 4 + arrowLen1, cy1); ctx.stroke();
                                ctx.fillStyle = viz.colors.blue; ctx.beginPath();
                                ctx.moveTo(cx1 + r1 + 4 + arrowLen1 + 8, cy1);
                                ctx.lineTo(cx1 + r1 + 4 + arrowLen1 - 2, cy1 - 5);
                                ctx.lineTo(cx1 + r1 + 4 + arrowLen1 - 2, cy1 + 5);
                                ctx.closePath(); ctx.fill();
                                ctx.restore();
                            }

                            // Object 2 - glowing ball
                            var cx2 = 3 * gap, cy2 = cy1;
                            var r2 = 8 + m2 * 1.2;
                            var grad2 = ctx.createRadialGradient(cx2, cy2, r2 * 0.3, cx2, cy2, r2 * 3 * pulse);
                            grad2.addColorStop(0, viz.colors.orange + 'aa');
                            grad2.addColorStop(1, viz.colors.orange + '00');
                            ctx.fillStyle = grad2;
                            ctx.beginPath(); ctx.arc(cx2, cy2, r2 * 3 * pulse, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath(); ctx.arc(cx2, cy2, r2, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = 'rgba(255,255,255,0.3)';
                            ctx.beginPath(); ctx.arc(cx2 - r2 * 0.25, cy2 - r2 * 0.25, r2 * 0.35, 0, Math.PI * 2); ctx.fill();
                            viz.screenText('Object 2', cx2, cy2 + r2 + 14, viz.colors.orange, 12);
                            viz.screenText('m=' + m2.toFixed(1) + ' kg, v=' + v2.toFixed(1) + ' m/s', cx2, cy2 + r2 + 28, viz.colors.text, 10);

                            // Velocity arrow for object 2
                            if (v2 > 0.1) {
                                var arrowLen2 = v2 * 4;
                                ctx.save();
                                ctx.shadowColor = viz.colors.orange; ctx.shadowBlur = 8;
                                ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2.5;
                                ctx.beginPath(); ctx.moveTo(cx2 + r2 + 4, cy2); ctx.lineTo(cx2 + r2 + 4 + arrowLen2, cy2); ctx.stroke();
                                ctx.fillStyle = viz.colors.orange; ctx.beginPath();
                                ctx.moveTo(cx2 + r2 + 4 + arrowLen2 + 8, cy2);
                                ctx.lineTo(cx2 + r2 + 4 + arrowLen2 - 2, cy2 - 5);
                                ctx.lineTo(cx2 + r2 + 4 + arrowLen2 - 2, cy2 + 5);
                                ctx.closePath(); ctx.fill();
                                ctx.restore();
                            }

                            // Momentum bars
                            var bx1 = gap - barW / 2, bx2 = 3 * gap - barW / 2;
                            var h1 = (p1 / maxP) * barMaxH;
                            var h2 = (p2 / maxP) * barMaxH;

                            // Glowing bar backgrounds
                            ctx.save();
                            ctx.shadowColor = viz.colors.blue; ctx.shadowBlur = 12;
                            var bg1 = ctx.createLinearGradient(bx1, baseY, bx1, baseY - h1);
                            bg1.addColorStop(0, viz.colors.blue + '44');
                            bg1.addColorStop(1, viz.colors.blue + 'cc');
                            ctx.fillStyle = bg1;
                            ctx.fillRect(bx1, baseY - h1, barW, h1);
                            ctx.restore();

                            ctx.save();
                            ctx.shadowColor = viz.colors.orange; ctx.shadowBlur = 12;
                            var bg2 = ctx.createLinearGradient(bx2, baseY, bx2, baseY - h2);
                            bg2.addColorStop(0, viz.colors.orange + '44');
                            bg2.addColorStop(1, viz.colors.orange + 'cc');
                            ctx.fillStyle = bg2;
                            ctx.fillRect(bx2, baseY - h2, barW, h2);
                            ctx.restore();

                            // Bar labels
                            viz.screenText('p\u2081 = ' + p1.toFixed(1), gap, baseY - h1 - 10, viz.colors.blue, 13, 'center', 'bottom');
                            viz.screenText('p\u2082 = ' + p2.toFixed(1), 3 * gap, baseY - h2 - 10, viz.colors.orange, 13, 'center', 'bottom');

                            // Base line
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(gap - barW, baseY); ctx.lineTo(3 * gap + barW, baseY); ctx.stroke();
                            viz.screenText('Momentum (kg\u00B7m/s)', W / 2, baseY + 18, viz.colors.text, 11);

                            // Winner indicator
                            if (p1 > p2 + 0.1) {
                                viz.screenText('\u25C0 Object 1 wins', W / 2, baseY + 36, viz.colors.blue, 12);
                            } else if (p2 > p1 + 0.1) {
                                viz.screenText('Object 2 wins \u25B6', W / 2, baseY + 36, viz.colors.orange, 12);
                            } else {
                                viz.screenText('Equal momentum!', W / 2, baseY + 36, viz.colors.green, 12);
                            }
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A 0.145 kg baseball is thrown at 40 m/s. A 90 kg sprinter runs at 10 m/s. Which has greater momentum?',
                    hint: 'Compute \\(p = mv\\) for each and compare.',
                    solution: 'Baseball: \\(p = 0.145 \\times 40 = 5.8\\;\\text{kg}\\cdot\\text{m/s}\\). Sprinter: \\(p = 90 \\times 10 = 900\\;\\text{kg}\\cdot\\text{m/s}\\). The sprinter has far greater momentum.'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Impulse and the Impulse-Momentum Theorem
        // ============================================================
        {
            id: 'impulse-momentum-theorem',
            title: 'Impulse-Momentum Theorem',
            content: `
<h2>14.2 Impulse and the Impulse-Momentum Theorem</h2>

<div class="env-block definition">
<div class="env-title">Definition 14.2 &mdash; Impulse</div>
<div class="env-body">
<p>The <strong>impulse</strong> delivered to an object by a force \\(\\vec{F}\\) acting over a time interval \\(\\Delta t\\) is</p>
\\[ \\vec{J} = \\vec{F}\\,\\Delta t \\quad \\text{(constant force)}. \\]
<p>More generally, when the force varies with time,</p>
\\[ \\vec{J} = \\int_{t_1}^{t_2} \\vec{F}(t)\\,dt. \\]
<p>Impulse has units of \\(\\text{N}\\cdot\\text{s} = \\text{kg}\\cdot\\text{m/s}\\), the same as momentum.</p>
</div>
</div>

<div class="env-block theorem">
<div class="env-title">Theorem 14.1 &mdash; Impulse-Momentum Theorem</div>
<div class="env-body">
<p>The net impulse on an object equals the change in its momentum:</p>
\\[ \\vec{J}_{\\text{net}} = \\Delta\\vec{p} = \\vec{p}_f - \\vec{p}_i. \\]
<p><em>Proof.</em> Starting from Newton's second law in momentum form, \\(\\vec{F}_{\\text{net}} = d\\vec{p}/dt\\), integrate both sides from \\(t_1\\) to \\(t_2\\):</p>
\\[ \\int_{t_1}^{t_2} \\vec{F}_{\\text{net}}\\,dt = \\int_{t_1}^{t_2} \\frac{d\\vec{p}}{dt}\\,dt = \\vec{p}(t_2) - \\vec{p}(t_1) = \\Delta\\vec{p}. \\]
</div>
</div>

<div class="env-block intuition">
<div class="env-title">The Key Insight</div>
<div class="env-body">
<p>The same impulse (same \\(\\Delta p\\)) can be delivered by a <strong>large force for a short time</strong> or a <strong>small force for a long time</strong>. This is why catching a ball by letting your hands give way hurts less than catching it rigidly: the momentum change is identical, but by extending the time you reduce the peak force.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-impulse-ft-graph"></div>

<div class="env-block example">
<div class="env-title">Example 14.2 &mdash; Stopping a Car</div>
<div class="env-body">
<p>A 1200 kg car moving at 25 m/s brakes to a stop. The momentum change is \\(\\Delta p = 0 - 1200 \\times 25 = -30{,}000\\;\\text{kg}\\cdot\\text{m/s}\\).</p>
<ul>
<li>Emergency braking (\\(\\Delta t = 3\\) s): average force = \\(30{,}000/3 = 10{,}000\\) N.</li>
<li>Hitting a wall (\\(\\Delta t = 0.1\\) s): average force = \\(30{,}000/0.1 = 300{,}000\\) N &mdash; thirty times larger!</li>
</ul>
</div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-impulse-ft-graph',
                    title: 'Impulse: Force vs Time during Impact',
                    description: 'A ball hits a wall and rebounds. Watch the F-t graph form in real-time. Compare hard wall (short, huge force spike) vs padded wall (long, gentle force). Both produce the same impulse (same area under curve).',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0, height: 440 });
                        var ctx = viz.ctx;
                        var W = viz.width, H = viz.height;

                        var mode = 'hard'; // 'hard' or 'padded'
                        var running = false;
                        var simTime = 0;
                        var ballX = 0;
                        var ballV = 0;
                        var forceHistory = [];
                        var phase = 'approach'; // approach, contact, rebound, done
                        var contactTime = 0;
                        var lastT = 0;
                        var impulseTarget = 10; // momentum change magnitude = m * dv

                        // Ball properties
                        var ballMass = 1;
                        var ballInitV = 5; // m/s rightward
                        var ballRadius = 15;

                        // Wall properties
                        var wallX = W * 0.62; // screen position of wall
                        var hardDuration = 0.06; // seconds for hard wall
                        var padDuration = 0.35;  // seconds for padded wall

                        var btnHard = VizEngine.createButton(controls, 'Hard Wall', function() { mode = 'hard'; resetSim(); });
                        var btnPad = VizEngine.createButton(controls, 'Padded Wall', function() { mode = 'padded'; resetSim(); });
                        var btnGo = VizEngine.createButton(controls, 'Launch!', function() { if (!running) startSim(); });
                        var btnReset = VizEngine.createButton(controls, 'Reset', function() { resetSim(); });

                        function resetSim() {
                            running = false;
                            simTime = 0;
                            contactTime = 0;
                            ballX = W * 0.12;
                            ballV = ballInitV;
                            forceHistory = [];
                            phase = 'approach';
                            lastT = 0;
                        }
                        resetSim();

                        function startSim() {
                            running = true;
                            lastT = performance.now() / 1000;
                        }

                        function getContactDuration() {
                            return mode === 'hard' ? hardDuration : padDuration;
                        }

                        // Force profile during contact (half-sine pulse)
                        function forceAtContactTime(tc) {
                            var dur = getContactDuration();
                            if (tc < 0 || tc > dur) return 0;
                            var peakF = (ballMass * 2 * ballInitV) / (dur * 2 / Math.PI);
                            return peakF * Math.sin(Math.PI * tc / dur);
                        }

                        function draw(timestamp) {
                            var now = timestamp / 1000;
                            var dt = running ? Math.min(now - lastT, 0.05) : 0;
                            lastT = now;

                            if (running) {
                                simTime += dt;

                                if (phase === 'approach') {
                                    ballX += ballV * dt * 80; // pixels/s
                                    if (ballX + ballRadius >= wallX) {
                                        ballX = wallX - ballRadius;
                                        phase = 'contact';
                                        contactTime = 0;
                                    }
                                } else if (phase === 'contact') {
                                    contactTime += dt;
                                    var dur = getContactDuration();
                                    var f = forceAtContactTime(contactTime);
                                    forceHistory.push({ t: contactTime, f: f });

                                    // Compress ball slightly
                                    var compress = Math.sin(Math.PI * contactTime / dur);
                                    ballX = wallX - ballRadius + compress * (mode === 'hard' ? 3 : 12);

                                    if (contactTime >= dur) {
                                        phase = 'rebound';
                                        ballV = -ballInitV;
                                    }
                                } else if (phase === 'rebound') {
                                    ballX += ballV * 80 * dt;
                                    if (ballX < -ballRadius * 2) {
                                        phase = 'done';
                                        running = false;
                                    }
                                }
                            }

                            // === Drawing ===
                            viz.clear();

                            // --- Top half: ball and wall scene ---
                            var sceneH = H * 0.42;
                            var groundY = sceneH - 20;

                            // Ground
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(0, groundY); ctx.lineTo(W, groundY); ctx.stroke();
                            for (var gx = 0; gx < W; gx += 15) {
                                ctx.beginPath(); ctx.moveTo(gx, groundY); ctx.lineTo(gx - 8, groundY + 10); ctx.stroke();
                            }

                            // Wall
                            var wallColor = mode === 'hard' ? viz.colors.red : viz.colors.teal;
                            ctx.fillStyle = wallColor + '33';
                            ctx.fillRect(wallX, groundY - 100, mode === 'hard' ? 12 : 30, 100);
                            ctx.strokeStyle = wallColor; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(wallX, groundY - 100); ctx.lineTo(wallX, groundY); ctx.stroke();
                            if (mode === 'padded') {
                                // Draw foam pattern
                                for (var fy = groundY - 95; fy < groundY; fy += 12) {
                                    ctx.strokeStyle = viz.colors.teal + '66'; ctx.lineWidth = 1;
                                    ctx.beginPath();
                                    ctx.moveTo(wallX + 2, fy);
                                    ctx.bezierCurveTo(wallX + 10, fy - 4, wallX + 20, fy + 4, wallX + 28, fy);
                                    ctx.stroke();
                                }
                            }
                            viz.screenText(mode === 'hard' ? 'Hard Wall' : 'Padded Wall', wallX + (mode === 'hard' ? 6 : 15), groundY - 108, wallColor, 11);

                            // Ball with glow
                            var by = groundY - ballRadius - 2;
                            ctx.save();
                            var bGrad = ctx.createRadialGradient(ballX, by, ballRadius * 0.3, ballX, by, ballRadius * 2.5);
                            bGrad.addColorStop(0, viz.colors.gold + '88');
                            bGrad.addColorStop(1, viz.colors.gold + '00');
                            ctx.fillStyle = bGrad;
                            ctx.beginPath(); ctx.arc(ballX, by, ballRadius * 2.5, 0, Math.PI * 2); ctx.fill();

                            // Ball compression during contact
                            var scaleX = 1, scaleY = 1;
                            if (phase === 'contact') {
                                var dur2 = getContactDuration();
                                var squish = Math.sin(Math.PI * contactTime / dur2) * (mode === 'hard' ? 0.2 : 0.15);
                                scaleX = 1 - squish;
                                scaleY = 1 + squish * 0.5;
                            }
                            ctx.save();
                            ctx.translate(ballX, by);
                            ctx.scale(scaleX, scaleY);
                            ctx.fillStyle = viz.colors.gold;
                            ctx.beginPath(); ctx.arc(0, 0, ballRadius, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = 'rgba(255,255,255,0.35)';
                            ctx.beginPath(); ctx.arc(-ballRadius * 0.25, -ballRadius * 0.25, ballRadius * 0.35, 0, Math.PI * 2); ctx.fill();
                            ctx.restore();
                            ctx.restore();

                            // Velocity arrow
                            if (phase === 'approach' || phase === 'rebound') {
                                var arrowDir = ballV > 0 ? 1 : -1;
                                var aLen = Math.abs(ballV) * 8;
                                var ax1 = ballX + arrowDir * (ballRadius + 4);
                                var ax2 = ax1 + arrowDir * aLen;
                                ctx.save();
                                ctx.shadowColor = viz.colors.cyan; ctx.shadowBlur = 8;
                                ctx.strokeStyle = viz.colors.cyan; ctx.lineWidth = 2.5;
                                ctx.beginPath(); ctx.moveTo(ax1, by); ctx.lineTo(ax2, by); ctx.stroke();
                                ctx.fillStyle = viz.colors.cyan;
                                ctx.beginPath();
                                ctx.moveTo(ax2 + arrowDir * 8, by);
                                ctx.lineTo(ax2 - arrowDir * 2, by - 5);
                                ctx.lineTo(ax2 - arrowDir * 2, by + 5);
                                ctx.closePath(); ctx.fill();
                                ctx.restore();
                                viz.screenText('v', ax2 + arrowDir * 14, by - 2, viz.colors.cyan, 12);
                            }

                            // Force arrow during contact
                            if (phase === 'contact') {
                                var fNow = forceAtContactTime(contactTime);
                                var fScale = fNow * (mode === 'hard' ? 0.15 : 0.8);
                                if (fScale > 2) {
                                    ctx.save();
                                    ctx.shadowColor = viz.colors.red; ctx.shadowBlur = 10;
                                    ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 3;
                                    ctx.beginPath(); ctx.moveTo(ballX, by); ctx.lineTo(ballX - fScale, by); ctx.stroke();
                                    ctx.fillStyle = viz.colors.red;
                                    ctx.beginPath();
                                    ctx.moveTo(ballX - fScale - 8, by);
                                    ctx.lineTo(ballX - fScale + 2, by - 5);
                                    ctx.lineTo(ballX - fScale + 2, by + 5);
                                    ctx.closePath(); ctx.fill();
                                    ctx.restore();
                                    viz.screenText('F=' + fNow.toFixed(0) + ' N', ballX - fScale / 2, by - 18, viz.colors.red, 11);
                                }
                            }

                            // Mode label
                            viz.screenText('Mode: ' + (mode === 'hard' ? 'Hard Wall' : 'Padded Wall'), 10, 15, viz.colors.white, 13, 'left', 'top');

                            // --- Bottom half: F-t graph ---
                            var graphL = 60, graphR = W - 30;
                            var graphT = sceneH + 30, graphB = H - 30;
                            var graphW = graphR - graphL, graphH = graphB - graphT;

                            // Graph background
                            ctx.fillStyle = '#080818';
                            ctx.fillRect(graphL - 5, graphT - 5, graphW + 10, graphH + 15);
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            ctx.strokeRect(graphL - 5, graphT - 5, graphW + 10, graphH + 15);

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(graphL, graphB); ctx.lineTo(graphR, graphB); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(graphL, graphB); ctx.lineTo(graphL, graphT); ctx.stroke();
                            viz.screenText('t (s)', graphR + 5, graphB, viz.colors.text, 11, 'left', 'middle');
                            viz.screenText('F (N)', graphL, graphT - 10, viz.colors.text, 11, 'center', 'bottom');
                            viz.screenText('Force-Time Graph', (graphL + graphR) / 2, graphT - 10, viz.colors.white, 12, 'center', 'bottom');

                            // Time axis ticks
                            var maxT = mode === 'hard' ? 0.1 : 0.5;
                            for (var ti = 0; ti <= 5; ti++) {
                                var tVal = maxT * ti / 5;
                                var tx = graphL + (tVal / maxT) * graphW;
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(tx, graphB); ctx.lineTo(tx, graphT); ctx.stroke();
                                viz.screenText(tVal.toFixed(mode === 'hard' ? 2 : 2), tx, graphB + 12, viz.colors.text, 9);
                            }

                            // Compute peak force for scaling
                            var dur3 = getContactDuration();
                            var peakF = (ballMass * 2 * ballInitV) / (dur3 * 2 / Math.PI);
                            var maxF = peakF * 1.15;

                            // F axis ticks
                            for (var fi = 0; fi <= 4; fi++) {
                                var fVal = maxF * fi / 4;
                                var fy2 = graphB - (fVal / maxF) * graphH;
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(graphL, fy2); ctx.lineTo(graphR, fy2); ctx.stroke();
                                viz.screenText(fVal.toFixed(0), graphL - 5, fy2, viz.colors.text, 9, 'right', 'middle');
                            }

                            // Draw force history with filled area
                            if (forceHistory.length > 1) {
                                // Filled area (impulse)
                                ctx.beginPath();
                                ctx.moveTo(graphL + (forceHistory[0].t / maxT) * graphW, graphB);
                                for (var hi = 0; hi < forceHistory.length; hi++) {
                                    var hx = graphL + (forceHistory[hi].t / maxT) * graphW;
                                    var hy = graphB - (forceHistory[hi].f / maxF) * graphH;
                                    ctx.lineTo(hx, hy);
                                }
                                ctx.lineTo(graphL + (forceHistory[forceHistory.length - 1].t / maxT) * graphW, graphB);
                                ctx.closePath();
                                var areaColor = mode === 'hard' ? viz.colors.red : viz.colors.teal;
                                ctx.fillStyle = areaColor + '33';
                                ctx.fill();

                                // Line
                                ctx.beginPath();
                                for (var hi2 = 0; hi2 < forceHistory.length; hi2++) {
                                    var hx2 = graphL + (forceHistory[hi2].t / maxT) * graphW;
                                    var hy2 = graphB - (forceHistory[hi2].f / maxF) * graphH;
                                    hi2 === 0 ? ctx.moveTo(hx2, hy2) : ctx.lineTo(hx2, hy2);
                                }
                                ctx.save();
                                ctx.shadowColor = areaColor; ctx.shadowBlur = 6;
                                ctx.strokeStyle = areaColor; ctx.lineWidth = 2.5;
                                ctx.stroke();
                                ctx.restore();
                            }

                            // Impulse readout
                            var impulseVal = 0;
                            for (var ii = 1; ii < forceHistory.length; ii++) {
                                var dt2 = forceHistory[ii].t - forceHistory[ii - 1].t;
                                impulseVal += (forceHistory[ii].f + forceHistory[ii - 1].f) / 2 * dt2;
                            }
                            if (forceHistory.length > 0) {
                                viz.screenText('Impulse J = \u222BF dt = ' + impulseVal.toFixed(2) + ' N\u00B7s', graphR - 5, graphT + 15, viz.colors.yellow, 12, 'right', 'top');
                                viz.screenText('\u0394p = ' + impulseVal.toFixed(2) + ' kg\u00B7m/s', graphR - 5, graphT + 32, viz.colors.green, 12, 'right', 'top');
                                viz.screenText('Peak F = ' + (forceHistory.length > 0 ? Math.max.apply(null, forceHistory.map(function(h) { return h.f; })).toFixed(1) : '0') + ' N', graphR - 5, graphT + 49, viz.colors.red, 12, 'right', 'top');
                            }

                            // Phase label
                            var phaseLabel = phase === 'approach' ? 'Approaching...' : phase === 'contact' ? 'IMPACT!' : phase === 'rebound' ? 'Rebounding' : 'Complete';
                            var phaseColor = phase === 'contact' ? viz.colors.red : viz.colors.text;
                            viz.screenText(phaseLabel, W - 15, 15, phaseColor, 13, 'right', 'top');
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A 0.5 kg ball moving at 8 m/s hits a wall and bounces back at 6 m/s. What is the impulse on the ball?',
                    hint: 'Take the initial direction as positive. The final velocity is in the opposite direction, so \\(v_f = -6\\) m/s.',
                    solution: '\\(J = \\Delta p = m(v_f - v_i) = 0.5(-6 - 8) = -7.0\\;\\text{N}\\cdot\\text{s}\\). The magnitude is 7.0 N\\(\\cdot\\)s, directed away from the wall.'
                },
                {
                    question: 'A tennis racket exerts an average force of 400 N on a ball for 5 ms. What impulse is delivered?',
                    solution: '\\(J = F\\,\\Delta t = 400 \\times 0.005 = 2.0\\;\\text{N}\\cdot\\text{s}\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 3: Force-Time Graphs
        // ============================================================
        {
            id: 'force-time-graphs',
            title: 'Force-Time Graphs',
            content: `
<h2>14.3 Force-Time Graphs</h2>

<p>Because impulse equals the integral of force over time, the <strong>area under a force-time graph</strong> gives the impulse. This graphical interpretation is powerful: even when we cannot write \\(F(t)\\) as a formula, we can still find the impulse by measuring the area.</p>

<div class="env-block theorem">
<div class="env-title">Theorem 14.2 &mdash; Graphical Impulse</div>
<div class="env-body">
<p>The impulse delivered between \\(t_1\\) and \\(t_2\\) equals the area under the \\(F\\)-\\(t\\) curve (with areas below the time axis counted as negative):</p>
\\[ J = \\int_{t_1}^{t_2} F(t)\\,dt = \\text{area under } F\\text{-}t \\text{ graph}. \\]
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 14.3 &mdash; Reading a Force-Time Graph</div>
<div class="env-body">
<p>A force acts on a 2 kg object as follows: \\(F = 6\\) N for \\(0 \\le t \\le 3\\) s, then \\(F = 0\\). The area is \\(6 \\times 3 = 18\\;\\text{N}\\cdot\\text{s}\\). If the object starts from rest, its final momentum is 18 kg\\(\\cdot\\)m/s, so \\(v_f = 18/2 = 9\\) m/s.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-ft-area-interactive"></div>

<div class="env-block remark">
<div class="env-title">Average Force</div>
<div class="env-body">
<p>We can define the <strong>average force</strong> during a collision as the constant force that would deliver the same impulse in the same time:</p>
\\[ \\bar{F} = \\frac{J}{\\Delta t} = \\frac{\\Delta p}{\\Delta t}. \\]
<p>On a force-time graph, \\(\\bar{F}\\) is the height of a rectangle with the same area as the actual \\(F\\)-\\(t\\) curve.</p>
</div>
</div>

<div class="env-block warning">
<div class="env-title">Common Mistake</div>
<div class="env-body">
<p>Students sometimes confuse force and impulse. A large force does <em>not</em> automatically mean a large impulse; a 10,000 N force lasting 0.001 s delivers only 10 N\\(\\cdot\\)s of impulse. Always check both the magnitude <em>and</em> the duration.</p>
</div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-ft-area-interactive',
                    title: 'Interactive F-t Graph: Compute Impulse from Area',
                    description: 'Draw different force profiles by choosing a shape. The shaded area equals the impulse. Drag the peak force and duration to see how the impulse changes.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0, height: 380 });
                        var ctx = viz.ctx;
                        var W = viz.width, H = viz.height;

                        var peakF = 100;
                        var duration = 0.3;
                        var shape = 'triangle'; // 'rectangle', 'triangle', 'sine'

                        VizEngine.createSlider(controls, 'Peak F', 10, 500, peakF, 10, function(v) { peakF = v; });
                        VizEngine.createSlider(controls, 'Duration', 0.05, 1.0, duration, 0.05, function(v) { duration = v; });
                        VizEngine.createButton(controls, 'Rectangle', function() { shape = 'rectangle'; });
                        VizEngine.createButton(controls, 'Triangle', function() { shape = 'triangle'; });
                        VizEngine.createButton(controls, 'Sine', function() { shape = 'sine'; });

                        function forceAt(t) {
                            if (t < 0 || t > duration) return 0;
                            if (shape === 'rectangle') return peakF;
                            if (shape === 'triangle') return peakF * (1 - Math.abs(2 * t / duration - 1));
                            return peakF * Math.sin(Math.PI * t / duration);
                        }

                        function impulse() {
                            if (shape === 'rectangle') return peakF * duration;
                            if (shape === 'triangle') return 0.5 * peakF * duration;
                            return peakF * duration * 2 / Math.PI;
                        }

                        function draw(timestamp) {
                            viz.clear();
                            var gL = 70, gR = W - 30, gT = 50, gB = H - 50;
                            var gW = gR - gL, gH = gB - gT;
                            var maxT = Math.max(duration * 1.5, 0.2);
                            var maxF2 = peakF * 1.3;

                            // Title
                            viz.screenText('Force-Time Graph', W / 2, 18, viz.colors.white, 15, 'center', 'top');

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(gL, gB); ctx.lineTo(gR, gB); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(gL, gB); ctx.lineTo(gL, gT); ctx.stroke();
                            viz.screenText('t (s)', gR + 5, gB, viz.colors.text, 11, 'left', 'middle');
                            viz.screenText('F (N)', gL, gT - 12, viz.colors.text, 11, 'center', 'bottom');

                            // Grid
                            for (var gi = 1; gi <= 5; gi++) {
                                var gx = gL + gi * gW / 5;
                                var gy = gB - gi * gH / 5;
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(gx, gB); ctx.lineTo(gx, gT); ctx.stroke();
                                ctx.beginPath(); ctx.moveTo(gL, gy); ctx.lineTo(gR, gy); ctx.stroke();
                                viz.screenText((maxT * gi / 5).toFixed(2), gx, gB + 14, viz.colors.text, 9);
                                viz.screenText((maxF2 * gi / 5).toFixed(0), gL - 8, gy, viz.colors.text, 9, 'right', 'middle');
                            }

                            // Draw force curve with filled area
                            var steps = 200;
                            ctx.beginPath();
                            ctx.moveTo(gL, gB);
                            for (var si = 0; si <= steps; si++) {
                                var t = maxT * si / steps;
                                var f = forceAt(t);
                                var sx = gL + (t / maxT) * gW;
                                var sy = gB - (f / maxF2) * gH;
                                ctx.lineTo(sx, sy);
                            }
                            ctx.lineTo(gR, gB);
                            ctx.closePath();

                            // Glowing fill
                            var pulse = 0.7 + 0.15 * Math.sin(timestamp * 0.002);
                            var fillGrad = ctx.createLinearGradient(gL, gB, gL, gT);
                            fillGrad.addColorStop(0, viz.colors.teal + '11');
                            fillGrad.addColorStop(1, viz.colors.teal + Math.round(pulse * 80).toString(16).padStart(2, '0'));
                            ctx.fillStyle = fillGrad;
                            ctx.fill();

                            // Curve line
                            ctx.beginPath();
                            for (var si2 = 0; si2 <= steps; si2++) {
                                var t2 = maxT * si2 / steps;
                                var f2 = forceAt(t2);
                                var sx2 = gL + (t2 / maxT) * gW;
                                var sy2 = gB - (f2 / maxF2) * gH;
                                si2 === 0 ? ctx.moveTo(sx2, sy2) : ctx.lineTo(sx2, sy2);
                            }
                            ctx.save();
                            ctx.shadowColor = viz.colors.teal; ctx.shadowBlur = 8;
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2.5;
                            ctx.stroke();
                            ctx.restore();

                            // Duration markers
                            var dEndX = gL + (duration / maxT) * gW;
                            ctx.strokeStyle = viz.colors.yellow + '66'; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(dEndX, gB); ctx.lineTo(dEndX, gT); ctx.stroke();
                            ctx.setLineDash([]);

                            // Peak force marker
                            var peakY = gB - (peakF / maxF2) * gH;
                            ctx.strokeStyle = viz.colors.orange + '66'; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(gL, peakY); ctx.lineTo(gR, peakY); ctx.stroke();
                            ctx.setLineDash([]);

                            // Impulse readout
                            var J = impulse();
                            var infoX = W - 20;
                            viz.screenText('Shape: ' + shape, infoX, gT + 5, viz.colors.white, 12, 'right', 'top');
                            viz.screenText('Peak F = ' + peakF.toFixed(0) + ' N', infoX, gT + 22, viz.colors.orange, 12, 'right', 'top');
                            viz.screenText('\u0394t = ' + duration.toFixed(2) + ' s', infoX, gT + 39, viz.colors.yellow, 12, 'right', 'top');
                            viz.screenText('J = Area = ' + J.toFixed(1) + ' N\u00B7s', infoX, gT + 60, viz.colors.green, 14, 'right', 'top');

                            // Average force line
                            var avgF = J / duration;
                            var avgY = gB - (avgF / maxF2) * gH;
                            ctx.strokeStyle = viz.colors.purple; ctx.lineWidth = 1.5;
                            ctx.setLineDash([6, 3]);
                            ctx.beginPath(); ctx.moveTo(gL, avgY); ctx.lineTo(dEndX, avgY); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('F\u0305 = ' + avgF.toFixed(0) + ' N', (gL + dEndX) / 2, avgY - 8, viz.colors.purple, 10);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A force-time graph shows a triangular pulse: force rises linearly from 0 to 200 N in 0.1 s, then drops back to 0 in another 0.1 s. What is the impulse?',
                    hint: 'The area of a triangle is \\(\\frac{1}{2} \\times \\text{base} \\times \\text{height}\\).',
                    solution: 'Base = 0.2 s, height = 200 N. \\(J = \\frac{1}{2} \\times 0.2 \\times 200 = 20\\;\\text{N}\\cdot\\text{s}\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 4: Crumple Zones and Airbags
        // ============================================================
        {
            id: 'crumple-zones-airbags',
            title: 'Crumple Zones & Airbags',
            content: `
<h2>14.4 Crumple Zones and Airbags</h2>

<div class="env-block intuition">
<div class="env-title">The Engineering Principle</div>
<div class="env-body">
<p>Car safety engineering is a direct application of the impulse-momentum theorem. In a crash, the car's momentum must drop to zero. The impulse \\(\\Delta p\\) is fixed by physics. The only thing engineers can control is how the force is distributed over time.</p>
<p>By designing the car to crumple gradually, the collision time \\(\\Delta t\\) increases, which <em>reduces</em> the peak force on the occupants. Airbags do the same for the human body: they increase the time over which the person decelerates.</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 14.4 &mdash; With and Without Crumple Zone</div>
<div class="env-body">
<p>A 70 kg passenger in a car going 30 m/s crashes to a stop.</p>
<ul>
<li><strong>Rigid car</strong> (\\(\\Delta t = 0.05\\) s): \\(\\bar{F} = 70 \\times 30 / 0.05 = 42{,}000\\) N &mdash; likely fatal.</li>
<li><strong>With crumple zone + airbag</strong> (\\(\\Delta t = 0.5\\) s): \\(\\bar{F} = 70 \\times 30 / 0.5 = 4{,}200\\) N &mdash; survivable.</li>
</ul>
<p>The 10x increase in collision time produces a 10x reduction in force.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-egg-drop"></div>

<div class="env-block remark">
<div class="env-title">Other Applications</div>
<div class="env-body">
<ul>
<li><strong>Helmets</strong>: foam liner crushes slowly, increasing \\(\\Delta t\\).</li>
<li><strong>Bending knees when landing</strong>: extends the deceleration time.</li>
<li><strong>Boxing gloves</strong>: spread the force over a longer contact time (and larger area).</li>
<li><strong>Catching an egg</strong>: you pull your hand back to increase the stopping time.</li>
</ul>
</div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-egg-drop',
                    title: 'Egg Drop Experiment: Adjust Cushioning Time',
                    description: 'Drop an egg onto surfaces with different cushioning. The momentum change is always the same, but the peak force depends on how long the impact lasts. Watch the egg survive or crack!',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0, height: 420 });
                        var ctx = viz.ctx;
                        var W = viz.width, H = viz.height;

                        var cushionTime = 0.01; // seconds
                        var eggMass = 0.06; // kg
                        var dropHeight = 2; // meters
                        var eggState = 'ready'; // ready, falling, impact, settled
                        var eggY = 0; // screen y
                        var eggVy = 0;
                        var impactT = 0;
                        var peakForce = 0;
                        var cracked = false;
                        var crackThreshold = 25; // N - force to crack egg
                        var simT = 0;
                        var lastTs = 0;
                        var particles = [];

                        var startY = 60;
                        var groundY = H * 0.55;

                        VizEngine.createSlider(controls, 'Cushion (ms)', 1, 200, cushionTime * 1000, 1, function(v) { cushionTime = v / 1000; });
                        VizEngine.createButton(controls, 'Drop!', function() { if (eggState === 'ready' || eggState === 'settled') resetAndDrop(); });
                        VizEngine.createButton(controls, 'Reset', function() { resetEgg(); });

                        function resetEgg() {
                            eggState = 'ready';
                            eggY = startY;
                            eggVy = 0;
                            impactT = 0;
                            peakForce = 0;
                            cracked = false;
                            simT = 0;
                            particles = [];
                        }

                        function resetAndDrop() {
                            resetEgg();
                            eggState = 'falling';
                            eggVy = 0;
                            lastTs = performance.now() / 1000;
                        }

                        resetEgg();

                        // Impact velocity from free fall
                        var impactV = Math.sqrt(2 * 9.8 * dropHeight); // ~6.26 m/s

                        function draw(timestamp) {
                            var now = timestamp / 1000;
                            var dt = Math.min(now - (lastTs || now), 0.03);
                            lastTs = now;

                            if (eggState === 'falling') {
                                eggVy += 600 * dt; // pixels/s^2
                                eggY += eggVy * dt;
                                if (eggY >= groundY - 18) {
                                    eggY = groundY - 18;
                                    eggState = 'impact';
                                    impactT = 0;
                                    peakForce = eggMass * impactV / cushionTime;
                                    cracked = peakForce > crackThreshold;
                                    if (cracked) {
                                        for (var pi = 0; pi < 20; pi++) {
                                            var angle = Math.random() * Math.PI * 2;
                                            var speed = 30 + Math.random() * 80;
                                            particles.push({
                                                x: W / 2, y: groundY - 18,
                                                vx: Math.cos(angle) * speed,
                                                vy: Math.sin(angle) * speed - 40,
                                                life: 1.0,
                                                size: 2 + Math.random() * 4,
                                                color: Math.random() > 0.5 ? viz.colors.yellow : viz.colors.orange
                                            });
                                        }
                                    }
                                }
                            } else if (eggState === 'impact') {
                                impactT += dt;
                                if (impactT >= cushionTime + 0.3) {
                                    eggState = 'settled';
                                }
                            }

                            // Update particles
                            for (var pp = particles.length - 1; pp >= 0; pp--) {
                                var p = particles[pp];
                                p.x += p.vx * dt;
                                p.y += p.vy * dt;
                                p.vy += 200 * dt;
                                p.life -= dt * 1.5;
                                if (p.life <= 0) particles.splice(pp, 1);
                            }

                            // === Draw ===
                            viz.clear();

                            // Ground with cushion
                            var cushionH = Math.min(cushionTime * 200, 40);
                            if (cushionH > 2) {
                                ctx.fillStyle = viz.colors.teal + '44';
                                ctx.fillRect(W / 2 - 60, groundY - cushionH, 120, cushionH);
                                ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 1;
                                ctx.strokeRect(W / 2 - 60, groundY - cushionH, 120, cushionH);
                                viz.screenText('Cushion', W / 2, groundY - cushionH - 6, viz.colors.teal, 9);
                            }
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(W * 0.15, groundY); ctx.lineTo(W * 0.85, groundY); ctx.stroke();
                            for (var hx = W * 0.15; hx < W * 0.85; hx += 12) {
                                ctx.beginPath(); ctx.moveTo(hx, groundY); ctx.lineTo(hx - 6, groundY + 8); ctx.stroke();
                            }

                            // Egg
                            if (!cracked || eggState === 'falling') {
                                var squish = 0;
                                if (eggState === 'impact' && impactT < cushionTime) {
                                    squish = Math.sin(Math.PI * impactT / cushionTime) * 0.3;
                                }
                                ctx.save();
                                ctx.translate(W / 2, eggY);
                                ctx.scale(1 + squish, 1 - squish);

                                // Glow
                                var eGrad = ctx.createRadialGradient(0, 0, 5, 0, 0, 35);
                                eGrad.addColorStop(0, '#fffbe6' + '66');
                                eGrad.addColorStop(1, '#fffbe6' + '00');
                                ctx.fillStyle = eGrad;
                                ctx.beginPath(); ctx.arc(0, 0, 35, 0, Math.PI * 2); ctx.fill();

                                // Egg shape (ellipse)
                                ctx.fillStyle = '#fffbe6';
                                ctx.beginPath();
                                ctx.ellipse(0, 0, 12, 18, 0, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.strokeStyle = '#e0d5a0'; ctx.lineWidth = 1.5;
                                ctx.stroke();

                                // Highlight
                                ctx.fillStyle = 'rgba(255,255,255,0.4)';
                                ctx.beginPath(); ctx.ellipse(-3, -5, 4, 6, -0.3, 0, Math.PI * 2); ctx.fill();
                                ctx.restore();
                            } else {
                                // Cracked egg splat
                                ctx.fillStyle = viz.colors.yellow + '88';
                                ctx.beginPath();
                                ctx.ellipse(W / 2, groundY - 5, 25, 8, 0, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath();
                                ctx.ellipse(W / 2 + 3, groundY - 6, 8, 5, 0, 0, Math.PI * 2);
                                ctx.fill();
                                // Shell fragments
                                ctx.fillStyle = '#fffbe6';
                                for (var sf = 0; sf < 5; sf++) {
                                    var sx = W / 2 - 15 + sf * 7;
                                    var sy = groundY - 8 - Math.random() * 5;
                                    ctx.fillRect(sx, sy, 4, 3);
                                }
                            }

                            // Particles
                            for (var pk = 0; pk < particles.length; pk++) {
                                var part = particles[pk];
                                ctx.globalAlpha = part.life;
                                ctx.fillStyle = part.color;
                                ctx.beginPath(); ctx.arc(part.x, part.y, part.size, 0, Math.PI * 2); ctx.fill();
                            }
                            ctx.globalAlpha = 1;

                            // --- Info Panel ---
                            var infoX = 15;
                            var infoY = 15;
                            viz.screenText('Egg Drop Experiment', W / 2, infoY, viz.colors.white, 15, 'center', 'top');

                            // Right side info
                            var rInfoX = W - 15;
                            viz.screenText('Mass = ' + (eggMass * 1000).toFixed(0) + ' g', rInfoX, 45, viz.colors.text, 11, 'right', 'top');
                            viz.screenText('Drop height = ' + dropHeight.toFixed(1) + ' m', rInfoX, 60, viz.colors.text, 11, 'right', 'top');
                            viz.screenText('Impact v = ' + impactV.toFixed(1) + ' m/s', rInfoX, 75, viz.colors.text, 11, 'right', 'top');
                            viz.screenText('\u0394p = ' + (eggMass * impactV).toFixed(2) + ' N\u00B7s (fixed)', rInfoX, 90, viz.colors.green, 11, 'right', 'top');

                            // Force gauge
                            var gaugeX = W * 0.12, gaugeW = W * 0.25;
                            var gaugeY = groundY + 35;
                            viz.screenText('Peak Force:', gaugeX, gaugeY, viz.colors.white, 11, 'left', 'top');
                            if (eggState === 'impact' || eggState === 'settled') {
                                var fColor = peakForce > crackThreshold ? viz.colors.red : viz.colors.green;
                                viz.screenText(peakForce.toFixed(1) + ' N', gaugeX + gaugeW, gaugeY, fColor, 13, 'right', 'top');
                                viz.screenText('Crack threshold: ' + crackThreshold + ' N', gaugeX, gaugeY + 18, viz.colors.yellow, 10, 'left', 'top');
                                viz.screenText('Cushion time: ' + (cushionTime * 1000).toFixed(0) + ' ms', gaugeX, gaugeY + 33, viz.colors.teal, 10, 'left', 'top');

                                if (cracked) {
                                    viz.screenText('CRACKED! Force too high.', W / 2, gaugeY + 55, viz.colors.red, 14, 'center', 'top');
                                } else {
                                    viz.screenText('SAFE! Cushion absorbed the impact.', W / 2, gaugeY + 55, viz.colors.green, 14, 'center', 'top');
                                }

                                // Force bar
                                var barY = gaugeY + 75;
                                var barW = W * 0.7;
                                var barH = 16;
                                var barX = (W - barW) / 2;
                                ctx.fillStyle = viz.colors.grid;
                                ctx.fillRect(barX, barY, barW, barH);
                                var maxDisplay = 100;
                                var fillW = Math.min(peakForce / maxDisplay, 1) * barW;
                                var barGrad = ctx.createLinearGradient(barX, barY, barX + fillW, barY);
                                barGrad.addColorStop(0, viz.colors.green);
                                barGrad.addColorStop(0.5, viz.colors.yellow);
                                barGrad.addColorStop(1, viz.colors.red);
                                ctx.fillStyle = barGrad;
                                ctx.fillRect(barX, barY, fillW, barH);
                                // Threshold marker
                                var threshX = barX + (crackThreshold / maxDisplay) * barW;
                                ctx.strokeStyle = viz.colors.white; ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.moveTo(threshX, barY - 3); ctx.lineTo(threshX, barY + barH + 3); ctx.stroke();
                                viz.screenText(crackThreshold + 'N', threshX, barY - 6, viz.colors.white, 9, 'center', 'bottom');
                            } else {
                                viz.screenText('Press "Drop!" to begin', W / 2, gaugeY + 30, viz.colors.text, 12, 'center', 'top');
                            }
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'An egg (60 g) falls from 1.5 m. Compare the peak force when it lands on concrete (\\(\\Delta t = 2\\) ms) versus a foam pad (\\(\\Delta t = 80\\) ms).',
                    hint: 'First find \\(v\\) at impact using \\(v = \\sqrt{2gh}\\). Then \\(\\bar{F} = mv/\\Delta t\\).',
                    solution: '\\(v = \\sqrt{2 \\times 9.8 \\times 1.5} = 5.42\\) m/s. \\(\\Delta p = 0.06 \\times 5.42 = 0.325\\) N\\(\\cdot\\)s. Concrete: \\(F = 0.325/0.002 = 163\\) N. Foam: \\(F = 0.325/0.08 = 4.1\\) N. The foam reduces force by a factor of 40.'
                }
            ]
        },

        // ============================================================
        // SECTION 5: Momentum in Everyday Life
        // ============================================================
        {
            id: 'momentum-everyday',
            title: 'Momentum in Everyday Life',
            content: `
<h2>14.5 Momentum in Everyday Life</h2>

<div class="env-block intuition">
<div class="env-title">Momentum Is Everywhere</div>
<div class="env-body">
<p>Once you understand momentum and impulse, you start seeing them everywhere. Every catch, every kick, every car crash, every rocket launch is a story about momentum transfer.</p>
</div>
</div>

<h3>Sports</h3>
<p>A baseball batter "follows through" to keep the bat in contact with the ball longer, increasing impulse. A goalkeeper moves their hands backward when catching to extend the stopping time. A martial artist focuses on minimizing contact time to maximize impact force.</p>

<h3>Transportation Safety</h3>
<p>Crumple zones, airbags, seatbelts, and collapsible steering columns all work on the same principle: increase \\(\\Delta t\\) to decrease peak force. Modern cars are designed to sacrifice the car's structure to protect the passengers.</p>

<h3>Nature</h3>
<p>A woodpecker's skull has a spongy bone structure that acts as a natural shock absorber, extending the impact time of each peck. Cats land on their feet and bend their legs to extend the deceleration time.</p>

<div class="viz-placeholder" data-viz="viz-momentum-summary"></div>

<div class="env-block remark">
<div class="env-title">Looking Ahead</div>
<div class="env-body">
<p>In this chapter we focused on a single object and how external forces change its momentum. In Chapter 15, we will discover something remarkable: when objects interact with each other (and no external forces act), the <em>total</em> momentum of the system is conserved. This conservation law is one of the most powerful principles in all of physics.</p>
</div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-momentum-summary',
                    title: 'Momentum Before & After: Interactive Collision',
                    description: 'A ball approaches a wall. Watch glowing momentum bar charts update before, during, and after the bounce.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0, height: 360 });
                        var ctx = viz.ctx;
                        var W = viz.width, H = viz.height;

                        var mass = 2;
                        var vi = 5; // initial speed
                        var restitution = 0.8;
                        var state = 'before'; // before, during, after
                        var ballSX = W * 0.15;
                        var wallSX = W * 0.6;
                        var ballVpx = 0;
                        var contactTimer = 0;
                        var running = false;
                        var lastTs = 0;

                        VizEngine.createSlider(controls, 'Mass', 0.5, 10, mass, 0.5, function(v) { mass = v; resetViz(); });
                        VizEngine.createSlider(controls, 'v\u1d62', 1, 15, vi, 0.5, function(v) { vi = v; resetViz(); });
                        VizEngine.createSlider(controls, 'e', 0, 1, restitution, 0.05, function(v) { restitution = v; });
                        VizEngine.createButton(controls, 'Go!', function() { if (!running) { running = true; state = 'before'; } });
                        VizEngine.createButton(controls, 'Reset', function() { resetViz(); });

                        function resetViz() {
                            state = 'before';
                            ballSX = W * 0.15;
                            ballVpx = 0;
                            contactTimer = 0;
                            running = false;
                        }

                        resetViz();

                        function draw(timestamp) {
                            var now = timestamp / 1000;
                            var dt = Math.min(now - (lastTs || now), 0.03);
                            lastTs = now;

                            var vf = -vi * restitution;
                            var pi = mass * vi;
                            var pf = mass * vf;

                            if (running) {
                                if (state === 'before') {
                                    ballVpx = vi * 30;
                                    ballSX += ballVpx * dt;
                                    if (ballSX >= wallSX - 18) {
                                        ballSX = wallSX - 18;
                                        state = 'during';
                                        contactTimer = 0;
                                    }
                                } else if (state === 'during') {
                                    contactTimer += dt;
                                    if (contactTimer > 0.25) {
                                        state = 'after';
                                        ballVpx = vf * 30;
                                    }
                                } else if (state === 'after') {
                                    ballSX += ballVpx * dt;
                                    if (ballSX < -30) {
                                        running = false;
                                    }
                                }
                            }

                            viz.clear();
                            var sceneY = H * 0.45;

                            // Wall
                            ctx.fillStyle = viz.colors.axis + '44';
                            ctx.fillRect(wallSX, sceneY - 60, 15, 80);
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(wallSX, sceneY - 60); ctx.lineTo(wallSX, sceneY + 20); ctx.stroke();

                            // Ground
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(0, sceneY + 20); ctx.lineTo(W, sceneY + 20); ctx.stroke();

                            // Ball
                            var bR = 12 + mass * 1.5;
                            var bY = sceneY + 20 - bR;
                            var squish = 0;
                            if (state === 'during') {
                                squish = Math.sin(Math.PI * contactTimer / 0.25) * 0.25;
                            }
                            ctx.save();
                            ctx.translate(ballSX, bY);
                            ctx.scale(1 - squish, 1 + squish * 0.3);
                            // Glow
                            var glow = ctx.createRadialGradient(0, 0, bR * 0.3, 0, 0, bR * 2.5);
                            glow.addColorStop(0, viz.colors.blue + '66');
                            glow.addColorStop(1, viz.colors.blue + '00');
                            ctx.fillStyle = glow;
                            ctx.beginPath(); ctx.arc(0, 0, bR * 2.5, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = viz.colors.blue;
                            ctx.beginPath(); ctx.arc(0, 0, bR, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = 'rgba(255,255,255,0.3)';
                            ctx.beginPath(); ctx.arc(-bR * 0.2, -bR * 0.2, bR * 0.35, 0, Math.PI * 2); ctx.fill();
                            ctx.restore();

                            // Momentum bar charts
                            var barW2 = 45;
                            var barMaxH = H * 0.3;
                            var barBaseY = H - 20;
                            var maxP = Math.max(pi, Math.abs(pf), 1) * 1.2;

                            // Before bar
                            var bx1 = W * 0.15;
                            var h1 = (pi / maxP) * barMaxH;
                            ctx.save();
                            ctx.shadowColor = viz.colors.blue; ctx.shadowBlur = 10;
                            var g1 = ctx.createLinearGradient(bx1, barBaseY, bx1, barBaseY - h1);
                            g1.addColorStop(0, viz.colors.blue + '44');
                            g1.addColorStop(1, viz.colors.blue + 'cc');
                            ctx.fillStyle = g1;
                            ctx.fillRect(bx1 - barW2 / 2, barBaseY - h1, barW2, h1);
                            ctx.restore();
                            viz.screenText('p\u1d62 = ' + pi.toFixed(1), bx1, barBaseY - h1 - 10, viz.colors.blue, 11, 'center', 'bottom');
                            viz.screenText('Before', bx1, barBaseY + 12, viz.colors.text, 10);

                            // During bar (shows current)
                            var bx2 = W * 0.4;
                            var currentP = state === 'before' ? pi : state === 'during' ? pi * (1 - contactTimer / 0.25) + pf * (contactTimer / 0.25) : pf;
                            var absCP = Math.abs(currentP);
                            var h2 = (absCP / maxP) * barMaxH;
                            var cColor = currentP >= 0 ? viz.colors.green : viz.colors.orange;
                            ctx.save();
                            ctx.shadowColor = cColor; ctx.shadowBlur = 10;
                            var g2 = ctx.createLinearGradient(bx2, barBaseY, bx2, barBaseY - h2);
                            g2.addColorStop(0, cColor + '44');
                            g2.addColorStop(1, cColor + 'cc');
                            ctx.fillStyle = g2;
                            ctx.fillRect(bx2 - barW2 / 2, barBaseY - h2, barW2, h2);
                            ctx.restore();
                            viz.screenText('p = ' + currentP.toFixed(1), bx2, barBaseY - h2 - 10, cColor, 11, 'center', 'bottom');
                            viz.screenText('Current', bx2, barBaseY + 12, viz.colors.text, 10);

                            // After bar
                            var bx3 = W * 0.65;
                            var absPf = Math.abs(pf);
                            var h3 = (absPf / maxP) * barMaxH;
                            var afterAlpha = state === 'after' || !running && state === 'before' ? 'cc' : '44';
                            ctx.save();
                            ctx.shadowColor = viz.colors.orange; ctx.shadowBlur = state === 'after' ? 10 : 0;
                            var g3 = ctx.createLinearGradient(bx3, barBaseY, bx3, barBaseY - h3);
                            g3.addColorStop(0, viz.colors.orange + '22');
                            g3.addColorStop(1, viz.colors.orange + afterAlpha);
                            ctx.fillStyle = g3;
                            ctx.fillRect(bx3 - barW2 / 2, barBaseY - h3, barW2, h3);
                            ctx.restore();
                            viz.screenText('p_f = ' + pf.toFixed(1), bx3, barBaseY - h3 - 10, viz.colors.orange, 11, 'center', 'bottom');
                            viz.screenText('After', bx3, barBaseY + 12, viz.colors.text, 10);

                            // Impulse bar
                            var bx4 = W * 0.85;
                            var deltaP = pf - pi;
                            var absDP = Math.abs(deltaP);
                            var h4 = (absDP / maxP) * barMaxH;
                            ctx.save();
                            ctx.shadowColor = viz.colors.purple; ctx.shadowBlur = 8;
                            var g4 = ctx.createLinearGradient(bx4, barBaseY, bx4, barBaseY - h4);
                            g4.addColorStop(0, viz.colors.purple + '22');
                            g4.addColorStop(1, viz.colors.purple + 'aa');
                            ctx.fillStyle = g4;
                            ctx.fillRect(bx4 - barW2 / 2, barBaseY - h4, barW2, h4);
                            ctx.restore();
                            viz.screenText('\u0394p = ' + deltaP.toFixed(1), bx4, barBaseY - h4 - 10, viz.colors.purple, 11, 'center', 'bottom');
                            viz.screenText('Impulse', bx4, barBaseY + 12, viz.colors.text, 10);

                            viz.screenText('Momentum Bar Charts', W / 2, sceneY + 40, viz.colors.white, 13, 'center', 'top');
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Explain, using the impulse-momentum theorem, why it is safer to fall on a gym mat than on a hard floor.',
                    solution: 'In both cases the momentum change \\(\\Delta p = mv\\) is the same (you go from some speed to zero). By \\(J = \\bar{F} \\cdot \\Delta t = \\Delta p\\), a longer stopping time (the mat compresses, extending \\(\\Delta t\\)) means a smaller average force \\(\\bar{F}\\) on your body.'
                },
                {
                    question: 'A 1400 kg car traveling at 28 m/s crashes into a barrier. With crumple zones the crash lasts 0.4 s; without them it would last 0.05 s. Find the average force in each case.',
                    hint: '\\(\\bar{F} = \\Delta p / \\Delta t = mv / \\Delta t\\).',
                    solution: '\\(\\Delta p = 1400 \\times 28 = 39{,}200\\;\\text{kg}\\cdot\\text{m/s}\\). With crumple zones: \\(\\bar{F} = 39{,}200 / 0.4 = 98{,}000\\) N. Without: \\(\\bar{F} = 39{,}200 / 0.05 = 784{,}000\\) N. Crumple zones reduce the force by a factor of 8.'
                }
            ]
        }
    ]
});
