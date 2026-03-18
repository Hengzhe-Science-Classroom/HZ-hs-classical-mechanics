// === Chapter 15: Conservation of Momentum ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch15',
    number: 15,
    title: 'Conservation of Momentum',
    subtitle: 'The total momentum of an isolated system never changes, no matter how violent the internal interactions',
    sections: [
        // ============================================================
        // SECTION 1: The Conservation Law
        // ============================================================
        {
            id: 'conservation-law',
            title: 'The Conservation Law',
            content: `
<h2>15.1 The Conservation Law</h2>

<div class="env-block intuition">
<div class="env-title">Chapter Overview</div>
<div class="env-body">
<p>In Chapter 14 we learned that impulse changes momentum. Now comes a profound consequence: when two (or more) objects interact with <em>each other</em> and no external forces act, the total momentum of the system is <strong>conserved</strong>. This principle is one of the deepest in physics; it holds even in quantum mechanics and relativity, contexts where Newton's laws break down.</p>
</div>
</div>

<div class="env-block definition">
<div class="env-title">Definition 15.1 &mdash; System and Internal/External Forces</div>
<div class="env-body">
<p>A <strong>system</strong> is a collection of objects we choose to analyze together. Forces between objects <em>within</em> the system are <strong>internal forces</strong>. Forces from agents <em>outside</em> the system are <strong>external forces</strong>.</p>
<p>An <strong>isolated system</strong> is one where the net external force is zero: \\(\\vec{F}_{\\text{ext}} = \\vec{0}\\).</p>
</div>
</div>

<div class="env-block theorem">
<div class="env-title">Theorem 15.1 &mdash; Conservation of Linear Momentum</div>
<div class="env-body">
<p>If the net external force on a system is zero, then the total momentum is constant:</p>
\\[ \\vec{p}_{\\text{total}} = \\sum_i m_i \\vec{v}_i = \\text{constant}. \\]
<p>Equivalently, for any two instants:</p>
\\[ \\vec{p}_{\\text{total, before}} = \\vec{p}_{\\text{total, after}}. \\]
</div>
</div>

<div class="viz-placeholder" data-viz="viz-momentum-conservation-demo"></div>

<div class="env-block example">
<div class="env-title">Example 15.1 &mdash; Two Skaters</div>
<div class="env-body">
<p>Two ice skaters (60 kg and 80 kg) stand facing each other at rest and push apart. Their total initial momentum is zero. After the push, the 60 kg skater moves at 2 m/s to the right. By conservation:</p>
\\[ 0 = 60 \\times 2 + 80 \\times v_2 \\implies v_2 = -1.5\\;\\text{m/s}. \\]
<p>The 80 kg skater moves at 1.5 m/s to the left.</p>
</div>
</div>

<div class="env-block warning">
<div class="env-title">When Conservation Fails</div>
<div class="env-body">
<p>Momentum is conserved only when the net external force is zero (or negligibly small compared to internal forces). A ball bouncing off the ground does <em>not</em> conserve momentum if you take the ball alone as your system, because the ground exerts a large external force. However, if you include the Earth in your system, momentum <em>is</em> conserved (the Earth recoils by an imperceptibly tiny amount).</p>
</div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-momentum-conservation-demo',
                    title: 'Two-Ball Interaction: Total Momentum Stays Constant',
                    description: 'Two glowing balls approach each other, interact, and separate. Watch the individual momentum bars change while the total (green) stays constant throughout.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0, height: 440 });
                        var ctx = viz.ctx;
                        var W = viz.width, H = viz.height;

                        var m1 = 3, m2 = 5;
                        var v1 = 4, v2 = -2; // ball 1 moves right, ball 2 moves left
                        var running = false;
                        var t = 0;
                        var lastTs = 0;

                        // Ball positions (screen coords)
                        var b1x, b2x, b1v, b2v;
                        var trail1 = [], trail2 = [];
                        var interacting = false;
                        var interactT = 0;
                        var phase = 'pre'; // pre, interact, post

                        VizEngine.createSlider(controls, 'm\u2081', 1, 10, m1, 0.5, function(v) { m1 = v; resetSim(); });
                        VizEngine.createSlider(controls, 'v\u2081', -8, 8, v1, 0.5, function(v) { v1 = v; resetSim(); });
                        VizEngine.createSlider(controls, 'm\u2082', 1, 10, m2, 0.5, function(v) { m2 = v; resetSim(); });
                        VizEngine.createSlider(controls, 'v\u2082', -8, 8, v2, 0.5, function(v) { v2 = v; resetSim(); });
                        VizEngine.createButton(controls, 'Start', function() { if (!running) { running = true; } });
                        VizEngine.createButton(controls, 'Reset', function() { resetSim(); });

                        function resetSim() {
                            running = false;
                            t = 0;
                            b1x = W * 0.2;
                            b2x = W * 0.8;
                            b1v = v1 * 25; // px/s
                            b2v = v2 * 25;
                            trail1 = [];
                            trail2 = [];
                            phase = 'pre';
                            interactT = 0;
                        }
                        resetSim();

                        // Elastic collision velocities
                        function elasticV1() {
                            return ((m1 - m2) * v1 + 2 * m2 * v2) / (m1 + m2);
                        }
                        function elasticV2() {
                            return ((m2 - m1) * v2 + 2 * m1 * v1) / (m1 + m2);
                        }

                        var sceneY = H * 0.32;

                        function draw(timestamp) {
                            var now = timestamp / 1000;
                            var dt = Math.min(now - (lastTs || now), 0.03);
                            lastTs = now;

                            if (running) {
                                t += dt;

                                if (phase === 'pre') {
                                    b1x += b1v * dt;
                                    b2x += b2v * dt;
                                    var r1 = 10 + m1 * 2.5;
                                    var r2 = 10 + m2 * 2.5;
                                    if (b1x + r1 >= b2x - r2 && b1v > b2v) {
                                        phase = 'interact';
                                        interactT = 0;
                                    }
                                    // Add to trails
                                    trail1.push([b1x, sceneY]);
                                    trail2.push([b2x, sceneY]);
                                    if (trail1.length > 200) trail1.shift();
                                    if (trail2.length > 200) trail2.shift();
                                } else if (phase === 'interact') {
                                    interactT += dt;
                                    if (interactT > 0.3) {
                                        phase = 'post';
                                        b1v = elasticV1() * 25;
                                        b2v = elasticV2() * 25;
                                    }
                                } else if (phase === 'post') {
                                    b1x += b1v * dt;
                                    b2x += b2v * dt;
                                    trail1.push([b1x, sceneY]);
                                    trail2.push([b2x, sceneY]);
                                    if (trail1.length > 200) trail1.shift();
                                    if (trail2.length > 200) trail2.shift();
                                    if (b1x < -50 && b2x > W + 50) {
                                        running = false;
                                    }
                                }
                            }

                            viz.clear();

                            // Title
                            viz.screenText('Conservation of Momentum', W / 2, 14, viz.colors.white, 15, 'center', 'top');

                            // --- Scene area ---
                            // Ground line
                            var groundY = sceneY + 40;
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(0, groundY); ctx.lineTo(W, groundY); ctx.stroke();

                            // Trails
                            var n1 = trail1.length;
                            for (var i = 1; i < n1; i++) {
                                var alpha1 = (i / n1) * 0.5;
                                ctx.strokeStyle = viz.colors.blue; ctx.globalAlpha = alpha1; ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.moveTo(trail1[i - 1][0], trail1[i - 1][1]); ctx.lineTo(trail1[i][0], trail1[i][1]); ctx.stroke();
                            }
                            var n2 = trail2.length;
                            for (var j = 1; j < n2; j++) {
                                var alpha2 = (j / n2) * 0.5;
                                ctx.strokeStyle = viz.colors.orange; ctx.globalAlpha = alpha2; ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.moveTo(trail2[j - 1][0], trail2[j - 1][1]); ctx.lineTo(trail2[j][0], trail2[j][1]); ctx.stroke();
                            }
                            ctx.globalAlpha = 1;

                            // Balls
                            var r1d = 10 + m1 * 2.5;
                            var r2d = 10 + m2 * 2.5;

                            // Ball 1 glow
                            var glow1 = ctx.createRadialGradient(b1x, sceneY, r1d * 0.3, b1x, sceneY, r1d * 2.5);
                            glow1.addColorStop(0, viz.colors.blue + '55');
                            glow1.addColorStop(1, viz.colors.blue + '00');
                            ctx.fillStyle = glow1;
                            ctx.beginPath(); ctx.arc(b1x, sceneY, r1d * 2.5, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = viz.colors.blue;
                            ctx.beginPath(); ctx.arc(b1x, sceneY, r1d, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = 'rgba(255,255,255,0.25)';
                            ctx.beginPath(); ctx.arc(b1x - r1d * 0.25, sceneY - r1d * 0.25, r1d * 0.35, 0, Math.PI * 2); ctx.fill();
                            viz.screenText('m\u2081=' + m1.toFixed(1), b1x, sceneY - r1d - 8, viz.colors.blue, 10, 'center', 'bottom');

                            // Ball 2 glow
                            var glow2 = ctx.createRadialGradient(b2x, sceneY, r2d * 0.3, b2x, sceneY, r2d * 2.5);
                            glow2.addColorStop(0, viz.colors.orange + '55');
                            glow2.addColorStop(1, viz.colors.orange + '00');
                            ctx.fillStyle = glow2;
                            ctx.beginPath(); ctx.arc(b2x, sceneY, r2d * 2.5, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath(); ctx.arc(b2x, sceneY, r2d, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = 'rgba(255,255,255,0.25)';
                            ctx.beginPath(); ctx.arc(b2x - r2d * 0.25, sceneY - r2d * 0.25, r2d * 0.35, 0, Math.PI * 2); ctx.fill();
                            viz.screenText('m\u2082=' + m2.toFixed(1), b2x, sceneY - r2d - 8, viz.colors.orange, 10, 'center', 'bottom');

                            // Interaction flash
                            if (phase === 'interact') {
                                var flashR = 20 + 30 * Math.sin(Math.PI * interactT / 0.3);
                                var midX = (b1x + b2x) / 2;
                                var flashGrad = ctx.createRadialGradient(midX, sceneY, 0, midX, sceneY, flashR);
                                flashGrad.addColorStop(0, viz.colors.white + 'aa');
                                flashGrad.addColorStop(0.5, viz.colors.yellow + '44');
                                flashGrad.addColorStop(1, viz.colors.yellow + '00');
                                ctx.fillStyle = flashGrad;
                                ctx.beginPath(); ctx.arc(midX, sceneY, flashR, 0, Math.PI * 2); ctx.fill();
                            }

                            // --- Momentum bars ---
                            var barSection = H * 0.45;
                            var barBaseY = H - 20;
                            var barMaxH = barSection - 40;
                            var barW = 50;

                            var currentV1 = phase === 'pre' ? v1 : phase === 'interact' ? VizEngine.lerp(v1, elasticV1(), interactT / 0.3) : elasticV1();
                            var currentV2 = phase === 'pre' ? v2 : phase === 'interact' ? VizEngine.lerp(v2, elasticV2(), interactT / 0.3) : elasticV2();
                            var p1 = m1 * currentV1;
                            var p2 = m2 * currentV2;
                            var pTotal = p1 + p2;
                            var maxPAbs = Math.max(Math.abs(p1), Math.abs(p2), Math.abs(pTotal), 1) * 1.3;

                            // Zero line for bars
                            var zeroY = barBaseY - barMaxH / 2;
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            ctx.beginPath(); ctx.moveTo(W * 0.05, zeroY); ctx.lineTo(W * 0.95, zeroY); ctx.stroke();
                            viz.screenText('0', W * 0.04, zeroY, viz.colors.text, 9, 'right', 'middle');

                            function drawBar(cx, value, color, label) {
                                var halfRange = barMaxH / 2;
                                var barH = (value / maxPAbs) * halfRange;
                                var bx = cx - barW / 2;
                                ctx.save();
                                ctx.shadowColor = color; ctx.shadowBlur = 8;
                                var grad = ctx.createLinearGradient(bx, zeroY, bx, zeroY - barH);
                                grad.addColorStop(0, color + '44');
                                grad.addColorStop(1, color + 'bb');
                                ctx.fillStyle = grad;
                                if (barH >= 0) {
                                    ctx.fillRect(bx, zeroY - barH, barW, barH);
                                } else {
                                    ctx.fillRect(bx, zeroY, barW, -barH);
                                }
                                ctx.restore();
                                var labelY = barH >= 0 ? zeroY - barH - 12 : zeroY - barH + 12;
                                viz.screenText(value.toFixed(1), cx, labelY, color, 11, 'center', barH >= 0 ? 'bottom' : 'top');
                                viz.screenText(label, cx, barBaseY + 4, viz.colors.text, 10, 'center', 'top');
                            }

                            drawBar(W * 0.25, p1, viz.colors.blue, 'p\u2081 (blue)');
                            drawBar(W * 0.50, p2, viz.colors.orange, 'p\u2082 (orange)');
                            drawBar(W * 0.75, pTotal, viz.colors.green, 'p_total');

                            // Highlight that total stays constant
                            viz.screenText('Total p = ' + pTotal.toFixed(2) + '  (CONSTANT)', W / 2, groundY + 10, viz.colors.green, 13, 'center', 'top');

                            // Phase label
                            var pLabel = phase === 'pre' ? 'Approaching' : phase === 'interact' ? 'INTERACTING' : running ? 'Separating' : 'Ready';
                            var pColor = phase === 'interact' ? viz.colors.yellow : viz.colors.text;
                            viz.screenText(pLabel, W - 10, 14, pColor, 12, 'right', 'top');
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A 5 kg cart moving at 3 m/s collides with a stationary 3 kg cart. If the first cart slows to 1 m/s, what is the velocity of the second cart?',
                    hint: 'Use \\(m_1 v_{1i} + m_2 v_{2i} = m_1 v_{1f} + m_2 v_{2f}\\).',
                    solution: '\\(5 \\times 3 + 3 \\times 0 = 5 \\times 1 + 3 \\times v_{2f}\\). So \\(15 = 5 + 3v_{2f}\\), giving \\(v_{2f} = 10/3 \\approx 3.33\\) m/s.'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Deriving from Newton's Third Law
        // ============================================================
        {
            id: 'deriving-from-newton3',
            title: 'Deriving from Newton\'s Third Law',
            content: `
<h2>15.2 Deriving Conservation from Newton's Third Law</h2>

<div class="env-block intuition">
<div class="env-title">Why Must Momentum Be Conserved?</div>
<div class="env-body">
<p>Conservation of momentum is not an independent postulate; for classical mechanics, it follows directly from Newton's second and third laws. The argument is beautifully simple.</p>
</div>
</div>

<div class="env-block theorem">
<div class="env-title">Derivation</div>
<div class="env-body">
<p>Consider two objects interacting with each other, with no external forces. By Newton's third law, the force object 1 exerts on object 2 is equal and opposite to the force object 2 exerts on object 1:</p>
\\[ \\vec{F}_{12} = -\\vec{F}_{21}. \\]
<p>By Newton's second law applied to each object:</p>
\\[ \\vec{F}_{21} = \\frac{d\\vec{p}_1}{dt}, \\quad \\vec{F}_{12} = \\frac{d\\vec{p}_2}{dt}. \\]
<p>Adding these:</p>
\\[ \\frac{d\\vec{p}_1}{dt} + \\frac{d\\vec{p}_2}{dt} = \\vec{F}_{21} + \\vec{F}_{12} = \\vec{0}. \\]
<p>Therefore</p>
\\[ \\frac{d}{dt}(\\vec{p}_1 + \\vec{p}_2) = \\vec{0} \\implies \\vec{p}_1 + \\vec{p}_2 = \\text{constant}. \\]
</div>
</div>

<div class="viz-placeholder" data-viz="viz-newton3-momentum"></div>

<div class="env-block remark">
<div class="env-title">Generalization to Many Bodies</div>
<div class="env-body">
<p>For \\(N\\) objects, every internal force pair cancels by Newton's third law. Only external forces can change the total momentum:</p>
\\[ \\frac{d\\vec{p}_{\\text{total}}}{dt} = \\vec{F}_{\\text{ext}}. \\]
<p>When \\(\\vec{F}_{\\text{ext}} = 0\\), the total momentum is conserved regardless of how complex the internal interactions are.</p>
</div>
</div>

<div class="env-block intuition">
<div class="env-title">Deeper Perspective: Noether's Theorem</div>
<div class="env-body">
<p>At a deeper level, conservation of momentum is a consequence of the <strong>translational symmetry</strong> of space: the laws of physics are the same everywhere. This connection between symmetry and conservation laws is called Noether's theorem. You will encounter it in university physics.</p>
</div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-newton3-momentum',
                    title: 'Newton\'s Third Law Forces During Collision',
                    description: 'Watch two balls collide. The force arrows on each ball are always equal and opposite. The impulses cancel, keeping total momentum constant.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0, height: 380 });
                        var ctx = viz.ctx;
                        var W = viz.width, H = viz.height;

                        var t = 0, running = false, lastTs = 0;
                        var sceneY = H * 0.4;

                        // Ball positions and velocities (screen coords)
                        var b1x, b2x, b1v, b2v;
                        var m1d = 4, m2d = 4;
                        var v1d = 3, v2d = -3;
                        var phase = 'pre';
                        var contactT = 0;
                        var contactDur = 0.4;

                        VizEngine.createButton(controls, 'Collide!', function() { resetAndRun(); });
                        VizEngine.createButton(controls, 'Reset', function() { resetD(); });

                        function resetD() {
                            running = false; t = 0; phase = 'pre'; contactT = 0;
                            b1x = W * 0.2; b2x = W * 0.8;
                            b1v = v1d * 30; b2v = v2d * 30;
                        }
                        function resetAndRun() { resetD(); running = true; }
                        resetD();

                        function draw(timestamp) {
                            var now = timestamp / 1000;
                            var dt = Math.min(now - (lastTs || now), 0.03);
                            lastTs = now;

                            var r1 = 10 + m1d * 3;
                            var r2 = 10 + m2d * 3;

                            if (running) {
                                t += dt;
                                if (phase === 'pre') {
                                    b1x += b1v * dt;
                                    b2x += b2v * dt;
                                    if (b1x + r1 >= b2x - r2) {
                                        phase = 'contact';
                                        contactT = 0;
                                    }
                                } else if (phase === 'contact') {
                                    contactT += dt;
                                    if (contactT >= contactDur) {
                                        phase = 'post';
                                        // Elastic: equal masses swap velocities
                                        var newV1 = ((m1d - m2d) * v1d + 2 * m2d * v2d) / (m1d + m2d);
                                        var newV2 = ((m2d - m1d) * v2d + 2 * m1d * v1d) / (m1d + m2d);
                                        b1v = newV1 * 30;
                                        b2v = newV2 * 30;
                                    }
                                } else if (phase === 'post') {
                                    b1x += b1v * dt;
                                    b2x += b2v * dt;
                                    if (b1x < -50 || b2x > W + 50) running = false;
                                }
                            }

                            viz.clear();
                            viz.screenText('Newton\'s Third Law \u2192 Conservation of Momentum', W / 2, 14, viz.colors.white, 14, 'center', 'top');

                            // Ground
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(0, sceneY + 30); ctx.lineTo(W, sceneY + 30); ctx.stroke();

                            // Ball 1
                            var g1 = ctx.createRadialGradient(b1x, sceneY, r1 * 0.3, b1x, sceneY, r1 * 2);
                            g1.addColorStop(0, viz.colors.blue + '66'); g1.addColorStop(1, viz.colors.blue + '00');
                            ctx.fillStyle = g1;
                            ctx.beginPath(); ctx.arc(b1x, sceneY, r1 * 2, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = viz.colors.blue;
                            ctx.beginPath(); ctx.arc(b1x, sceneY, r1, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = 'rgba(255,255,255,0.25)';
                            ctx.beginPath(); ctx.arc(b1x - r1 * 0.2, sceneY - r1 * 0.2, r1 * 0.35, 0, Math.PI * 2); ctx.fill();

                            // Ball 2
                            var g2 = ctx.createRadialGradient(b2x, sceneY, r2 * 0.3, b2x, sceneY, r2 * 2);
                            g2.addColorStop(0, viz.colors.orange + '66'); g2.addColorStop(1, viz.colors.orange + '00');
                            ctx.fillStyle = g2;
                            ctx.beginPath(); ctx.arc(b2x, sceneY, r2 * 2, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath(); ctx.arc(b2x, sceneY, r2, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = 'rgba(255,255,255,0.25)';
                            ctx.beginPath(); ctx.arc(b2x - r2 * 0.2, sceneY - r2 * 0.2, r2 * 0.35, 0, Math.PI * 2); ctx.fill();

                            // During contact: show force arrows (equal and opposite)
                            if (phase === 'contact') {
                                var frac = Math.sin(Math.PI * contactT / contactDur);
                                var fLen = frac * 60;

                                // F on ball 1 (pushed left)
                                ctx.save();
                                ctx.shadowColor = viz.colors.red; ctx.shadowBlur = 8;
                                ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 3;
                                ctx.beginPath(); ctx.moveTo(b1x, sceneY); ctx.lineTo(b1x - fLen, sceneY); ctx.stroke();
                                ctx.fillStyle = viz.colors.red;
                                ctx.beginPath();
                                ctx.moveTo(b1x - fLen - 8, sceneY);
                                ctx.lineTo(b1x - fLen + 3, sceneY - 5);
                                ctx.lineTo(b1x - fLen + 3, sceneY + 5);
                                ctx.closePath(); ctx.fill();
                                ctx.restore();
                                viz.screenText('F\u2082\u2081', b1x - fLen / 2, sceneY - 16, viz.colors.red, 12);

                                // F on ball 2 (pushed right) - equal magnitude
                                ctx.save();
                                ctx.shadowColor = viz.colors.cyan; ctx.shadowBlur = 8;
                                ctx.strokeStyle = viz.colors.cyan; ctx.lineWidth = 3;
                                ctx.beginPath(); ctx.moveTo(b2x, sceneY); ctx.lineTo(b2x + fLen, sceneY); ctx.stroke();
                                ctx.fillStyle = viz.colors.cyan;
                                ctx.beginPath();
                                ctx.moveTo(b2x + fLen + 8, sceneY);
                                ctx.lineTo(b2x + fLen - 3, sceneY - 5);
                                ctx.lineTo(b2x + fLen - 3, sceneY + 5);
                                ctx.closePath(); ctx.fill();
                                ctx.restore();
                                viz.screenText('F\u2081\u2082', b2x + fLen / 2, sceneY - 16, viz.colors.cyan, 12);

                                // Equation
                                viz.screenText('F\u2081\u2082 = \u2212F\u2082\u2081  \u2192  \u0394p\u2081 + \u0394p\u2082 = 0', W / 2, sceneY + 50, viz.colors.yellow, 13, 'center', 'top');
                            }

                            // Bottom info
                            var infoY = H - 60;
                            var cv1 = phase === 'post' ? b1v / 30 : v1d;
                            var cv2 = phase === 'post' ? b2v / 30 : v2d;
                            if (phase === 'contact') {
                                var frac2 = contactT / contactDur;
                                var nv1 = ((m1d - m2d) * v1d + 2 * m2d * v2d) / (m1d + m2d);
                                var nv2 = ((m2d - m1d) * v2d + 2 * m1d * v1d) / (m1d + m2d);
                                cv1 = VizEngine.lerp(v1d, nv1, frac2);
                                cv2 = VizEngine.lerp(v2d, nv2, frac2);
                            }
                            var cp1 = m1d * cv1;
                            var cp2 = m2d * cv2;
                            viz.screenText('p\u2081 = ' + cp1.toFixed(1), W * 0.2, infoY, viz.colors.blue, 12);
                            viz.screenText('p\u2082 = ' + cp2.toFixed(1), W * 0.5, infoY, viz.colors.orange, 12);
                            viz.screenText('p_total = ' + (cp1 + cp2).toFixed(1), W * 0.8, infoY, viz.colors.green, 12);

                            // Green total line stays flat
                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2;
                            ctx.setLineDash([6, 3]);
                            ctx.beginPath(); ctx.moveTo(W * 0.05, infoY + 20); ctx.lineTo(W * 0.95, infoY + 20); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('\u2190 total momentum constant \u2192', W / 2, infoY + 32, viz.colors.green, 10);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Explain in your own words why internal forces cannot change the total momentum of a system.',
                    solution: 'By Newton\'s third law, every internal force has an equal and opposite reaction. When we sum the impulses from all internal force pairs, they cancel in pairs, leaving zero net impulse on the system. Zero net impulse means zero change in total momentum.'
                }
            ]
        },

        // ============================================================
        // SECTION 3: Explosions
        // ============================================================
        {
            id: 'explosions',
            title: 'Explosions',
            content: `
<h2>15.3 Explosions (One Becomes Many)</h2>

<div class="env-block definition">
<div class="env-title">Definition 15.2 &mdash; Explosion</div>
<div class="env-body">
<p>An <strong>explosion</strong> is the reverse of a perfectly inelastic collision: a single object breaks into two or more fragments. If the system starts at rest, the total momentum before the explosion is zero, so it must remain zero afterward.</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 15.2 &mdash; Firework</div>
<div class="env-body">
<p>A firework shell at rest explodes into three fragments with momenta \\(\\vec{p}_1\\), \\(\\vec{p}_2\\), \\(\\vec{p}_3\\). Conservation requires</p>
\\[ \\vec{p}_1 + \\vec{p}_2 + \\vec{p}_3 = \\vec{0}. \\]
<p>The fragments fly in directions such that their momentum vectors form a closed triangle.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-explosion-sim"></div>

<div class="env-block remark">
<div class="env-title">Where Does the Energy Come From?</div>
<div class="env-body">
<p>In an explosion, kinetic energy <em>increases</em>. The energy comes from the chemical energy stored in the explosive (or the spring, or whatever drives the fragments apart). Momentum is still conserved because energy and momentum are different quantities governed by different conservation laws.</p>
</div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-explosion-sim',
                    title: 'Explosion: Total Momentum = 0',
                    description: 'Click "Explode!" to break a single object into fragments. Each fragment gets random velocity, but the total momentum remains zero. Momentum vectors are shown adding to zero.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0, height: 420 });
                        var ctx = viz.ctx;
                        var W = viz.width, H = viz.height;
                        var cx = W / 2, cy = H * 0.4;

                        var numFragments = 6;
                        var fragments = [];
                        var exploded = false;
                        var explosionT = 0;
                        var lastTs = 0;
                        var trails = [];
                        var explosionParticles = [];

                        VizEngine.createSlider(controls, 'Fragments', 3, 12, numFragments, 1, function(v) { numFragments = Math.round(v); });
                        VizEngine.createButton(controls, 'Explode!', function() { doExplode(); });
                        VizEngine.createButton(controls, 'Reset', function() { resetE(); });

                        var fragColors = [
                            viz.colors.blue, viz.colors.orange, viz.colors.teal,
                            viz.colors.purple, viz.colors.pink, viz.colors.cyan,
                            viz.colors.yellow, viz.colors.red, viz.colors.green,
                            viz.colors.gold, '#ff6b6b', '#a0e0ff'
                        ];

                        function resetE() {
                            exploded = false;
                            explosionT = 0;
                            fragments = [];
                            trails = [];
                            explosionParticles = [];
                        }

                        function doExplode() {
                            resetE();
                            exploded = true;
                            explosionT = 0;
                            fragments = [];
                            trails = [];

                            // Generate random momenta that sum to zero
                            var totalPx = 0, totalPy = 0;
                            for (var i = 0; i < numFragments - 1; i++) {
                                var angle = Math.random() * Math.PI * 2;
                                var speed = 40 + Math.random() * 80;
                                var px = Math.cos(angle) * speed;
                                var py = Math.sin(angle) * speed;
                                totalPx += px;
                                totalPy += py;
                                var mass = 0.5 + Math.random() * 1.5;
                                fragments.push({
                                    x: cx, y: cy,
                                    vx: px / mass, vy: py / mass,
                                    mass: mass, px: px, py: py,
                                    color: fragColors[i % fragColors.length],
                                    r: 4 + mass * 4
                                });
                                trails.push([]);
                            }
                            // Last fragment balances to zero
                            var lastMass = 0.5 + Math.random() * 1.5;
                            fragments.push({
                                x: cx, y: cy,
                                vx: -totalPx / lastMass, vy: -totalPy / lastMass,
                                mass: lastMass, px: -totalPx, py: -totalPy,
                                color: fragColors[(numFragments - 1) % fragColors.length],
                                r: 4 + lastMass * 4
                            });
                            trails.push([]);

                            // Explosion particles
                            for (var ep = 0; ep < 40; ep++) {
                                var eAngle = Math.random() * Math.PI * 2;
                                var eSpeed = 50 + Math.random() * 150;
                                explosionParticles.push({
                                    x: cx, y: cy,
                                    vx: Math.cos(eAngle) * eSpeed,
                                    vy: Math.sin(eAngle) * eSpeed,
                                    life: 0.5 + Math.random() * 0.5,
                                    size: 1 + Math.random() * 3,
                                    color: Math.random() > 0.5 ? viz.colors.yellow : viz.colors.orange
                                });
                            }
                        }

                        resetE();

                        function draw(timestamp) {
                            var now = timestamp / 1000;
                            var dt = Math.min(now - (lastTs || now), 0.03);
                            lastTs = now;

                            if (exploded) {
                                explosionT += dt;
                                for (var fi = 0; fi < fragments.length; fi++) {
                                    var f = fragments[fi];
                                    f.x += f.vx * dt;
                                    f.y += f.vy * dt;
                                    trails[fi].push([f.x, f.y]);
                                    if (trails[fi].length > 150) trails[fi].shift();
                                }
                                // Update explosion particles
                                for (var epi = explosionParticles.length - 1; epi >= 0; epi--) {
                                    var ep2 = explosionParticles[epi];
                                    ep2.x += ep2.vx * dt;
                                    ep2.y += ep2.vy * dt;
                                    ep2.life -= dt * 1.2;
                                    if (ep2.life <= 0) explosionParticles.splice(epi, 1);
                                }
                            }

                            viz.clear();
                            viz.screenText('Explosion: Total Momentum = 0', W / 2, 14, viz.colors.white, 15, 'center', 'top');

                            if (!exploded) {
                                // Draw resting object
                                var pulse = 1 + 0.05 * Math.sin(timestamp * 0.003);
                                var glowG = ctx.createRadialGradient(cx, cy, 10, cx, cy, 40 * pulse);
                                glowG.addColorStop(0, viz.colors.gold + '66');
                                glowG.addColorStop(1, viz.colors.gold + '00');
                                ctx.fillStyle = glowG;
                                ctx.beginPath(); ctx.arc(cx, cy, 40 * pulse, 0, Math.PI * 2); ctx.fill();
                                ctx.fillStyle = viz.colors.gold;
                                ctx.beginPath(); ctx.arc(cx, cy, 18, 0, Math.PI * 2); ctx.fill();
                                ctx.fillStyle = 'rgba(255,255,255,0.3)';
                                ctx.beginPath(); ctx.arc(cx - 5, cy - 5, 6, 0, Math.PI * 2); ctx.fill();
                                viz.screenText('At rest: p = 0', cx, cy + 32, viz.colors.text, 12);
                                viz.screenText('Press "Explode!" to begin', cx, cy + 50, viz.colors.text, 11);
                            } else {
                                // Draw explosion particles
                                for (var epk = 0; epk < explosionParticles.length; epk++) {
                                    var pp = explosionParticles[epk];
                                    ctx.globalAlpha = pp.life;
                                    ctx.fillStyle = pp.color;
                                    ctx.beginPath(); ctx.arc(pp.x, pp.y, pp.size, 0, Math.PI * 2); ctx.fill();
                                }
                                ctx.globalAlpha = 1;

                                // Draw trails
                                for (var ti = 0; ti < trails.length; ti++) {
                                    var tr = trails[ti];
                                    var trColor = fragments[ti].color;
                                    for (var tj = 1; tj < tr.length; tj++) {
                                        ctx.globalAlpha = (tj / tr.length) * 0.4;
                                        ctx.strokeStyle = trColor; ctx.lineWidth = 1.5;
                                        ctx.beginPath(); ctx.moveTo(tr[tj - 1][0], tr[tj - 1][1]); ctx.lineTo(tr[tj][0], tr[tj][1]); ctx.stroke();
                                    }
                                }
                                ctx.globalAlpha = 1;

                                // Draw fragments
                                for (var fk = 0; fk < fragments.length; fk++) {
                                    var fr = fragments[fk];
                                    // Glow
                                    var fGlow = ctx.createRadialGradient(fr.x, fr.y, fr.r * 0.3, fr.x, fr.y, fr.r * 2);
                                    fGlow.addColorStop(0, fr.color + '55');
                                    fGlow.addColorStop(1, fr.color + '00');
                                    ctx.fillStyle = fGlow;
                                    ctx.beginPath(); ctx.arc(fr.x, fr.y, fr.r * 2, 0, Math.PI * 2); ctx.fill();
                                    ctx.fillStyle = fr.color;
                                    ctx.beginPath(); ctx.arc(fr.x, fr.y, fr.r, 0, Math.PI * 2); ctx.fill();
                                    ctx.fillStyle = 'rgba(255,255,255,0.25)';
                                    ctx.beginPath(); ctx.arc(fr.x - fr.r * 0.2, fr.y - fr.r * 0.2, fr.r * 0.3, 0, Math.PI * 2); ctx.fill();
                                }

                                // Momentum vector sum diagram (bottom right)
                                var diagX = W - 120, diagY = H - 100;
                                ctx.fillStyle = viz.colors.bg + 'cc';
                                ctx.fillRect(diagX - 60, diagY - 60, 150, 130);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                ctx.strokeRect(diagX - 60, diagY - 60, 150, 130);
                                viz.screenText('Momentum Vectors', diagX + 15, diagY - 52, viz.colors.text, 9, 'center', 'top');

                                var vScale = 0.3;
                                var chainX = diagX, chainY = diagY;
                                for (var vm = 0; vm < fragments.length; vm++) {
                                    var fr2 = fragments[vm];
                                    var endX = chainX + fr2.px * vScale;
                                    var endY = chainY + fr2.py * vScale;
                                    ctx.strokeStyle = fr2.color; ctx.lineWidth = 1.5;
                                    ctx.beginPath(); ctx.moveTo(chainX, chainY); ctx.lineTo(endX, endY); ctx.stroke();
                                    ctx.fillStyle = fr2.color;
                                    ctx.beginPath(); ctx.arc(endX, endY, 2, 0, Math.PI * 2); ctx.fill();
                                    chainX = endX;
                                    chainY = endY;
                                }
                                // Should return to start
                                ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 1;
                                ctx.setLineDash([3, 3]);
                                ctx.beginPath(); ctx.moveTo(chainX, chainY); ctx.lineTo(diagX, diagY); ctx.stroke();
                                ctx.setLineDash([]);

                                // Total momentum readout
                                var totalPxNow = 0, totalPyNow = 0;
                                for (var sv = 0; sv < fragments.length; sv++) {
                                    totalPxNow += fragments[sv].px;
                                    totalPyNow += fragments[sv].py;
                                }
                                viz.screenText('p_total = (' + totalPxNow.toFixed(1) + ', ' + totalPyNow.toFixed(1) + ') \u2248 0', W / 2, H - 15, viz.colors.green, 13, 'center', 'bottom');
                            }
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A 10 kg firecracker at rest explodes into two pieces. One piece (4 kg) flies east at 5 m/s. Find the velocity of the other piece.',
                    solution: 'Initial momentum = 0. So \\(4 \\times 5 + 6 \\times v_2 = 0\\), giving \\(v_2 = -20/6 = -3.33\\) m/s (west).'
                }
            ]
        },

        // ============================================================
        // SECTION 4: Recoil
        // ============================================================
        {
            id: 'recoil',
            title: 'Recoil',
            content: `
<h2>15.4 Recoil</h2>

<div class="env-block definition">
<div class="env-title">Recoil</div>
<div class="env-body">
<p><strong>Recoil</strong> is a special case of an explosion where one fragment is much lighter than the other. The classic example is a gun firing a bullet: the bullet flies forward, and the gun kicks backward.</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 15.3 &mdash; Rifle Recoil</div>
<div class="env-body">
<p>A 4 kg rifle fires a 0.01 kg bullet at 800 m/s. Since the system starts at rest:</p>
\\[ 0 = m_{\\text{bullet}} v_{\\text{bullet}} + m_{\\text{rifle}} v_{\\text{rifle}} \\]
\\[ v_{\\text{rifle}} = -\\frac{0.01 \\times 800}{4} = -2\\;\\text{m/s}. \\]
<p>The rifle recoils at 2 m/s. The bullet has 400 times more speed but 400 times less mass, so both carry the same magnitude of momentum.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-recoil"></div>

<div class="env-block intuition">
<div class="env-title">Why Does the Rifle Recoil Slowly?</div>
<div class="env-body">
<p>Both the bullet and the rifle receive the same magnitude of impulse (Newton's third law: same force, same time). But because the rifle is far more massive, the same impulse produces a much smaller velocity change. This is why momentum (not velocity) is conserved: \\(p = mv\\) is the same for both, but \\(v\\) differs by the mass ratio.</p>
</div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-recoil',
                    title: 'Gun Recoil: Same Momentum, Different Speeds',
                    description: 'Adjust the gun and bullet masses. Fire and watch both recoil. Momentum bars show equal and opposite momenta.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0, height: 400 });
                        var ctx = viz.ctx;
                        var W = viz.width, H = viz.height;

                        var mGun = 4, mBullet = 0.01, vBullet = 800;
                        var fired = false, fireT = 0, lastTs = 0;
                        var gunX, bulletX, gunV, bulletV;
                        var muzzleFlash = 0;
                        var bulletTrail = [];

                        VizEngine.createSlider(controls, 'Gun mass', 1, 10, mGun, 0.5, function(v) { mGun = v; resetR(); });
                        VizEngine.createSlider(controls, 'Bullet v', 200, 1500, vBullet, 50, function(v) { vBullet = v; resetR(); });
                        VizEngine.createButton(controls, 'Fire!', function() { fire(); });
                        VizEngine.createButton(controls, 'Reset', function() { resetR(); });

                        var sceneY = H * 0.32;

                        function resetR() {
                            fired = false; fireT = 0;
                            gunX = W * 0.4; bulletX = gunX + 50;
                            gunV = 0; bulletV = 0;
                            muzzleFlash = 0;
                            bulletTrail = [];
                        }

                        function fire() {
                            resetR();
                            fired = true;
                            var vGun = -mBullet * vBullet / mGun;
                            gunV = vGun * 15; // scale for pixels
                            bulletV = vBullet * 0.15;
                            muzzleFlash = 1;
                        }

                        resetR();

                        function draw(timestamp) {
                            var now = timestamp / 1000;
                            var dt = Math.min(now - (lastTs || now), 0.03);
                            lastTs = now;

                            if (fired) {
                                fireT += dt;
                                gunX += gunV * dt;
                                bulletX += bulletV * dt;
                                muzzleFlash *= 0.92;
                                bulletTrail.push(bulletX);
                                if (bulletTrail.length > 100) bulletTrail.shift();
                            }

                            viz.clear();
                            viz.screenText('Recoil: Conservation of Momentum', W / 2, 14, viz.colors.white, 15, 'center', 'top');

                            // Ground
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(0, sceneY + 25); ctx.lineTo(W, sceneY + 25); ctx.stroke();

                            // Gun body
                            var gunW2 = 40 + mGun * 3;
                            var gunH = 20;
                            ctx.fillStyle = viz.colors.axis;
                            ctx.fillRect(gunX - gunW2, sceneY - gunH / 2, gunW2, gunH);
                            // Barrel
                            ctx.fillStyle = '#555';
                            ctx.fillRect(gunX, sceneY - 4, 50, 8);
                            // Gun label
                            viz.screenText('Gun (' + mGun.toFixed(1) + ' kg)', gunX - gunW2 / 2, sceneY - gunH / 2 - 8, viz.colors.text, 10, 'center', 'bottom');

                            // Muzzle flash
                            if (muzzleFlash > 0.05) {
                                var flashGrad = ctx.createRadialGradient(gunX + 50, sceneY, 2, gunX + 50, sceneY, 30 * muzzleFlash);
                                flashGrad.addColorStop(0, viz.colors.yellow + 'ff');
                                flashGrad.addColorStop(0.3, viz.colors.orange + 'aa');
                                flashGrad.addColorStop(1, viz.colors.orange + '00');
                                ctx.fillStyle = flashGrad;
                                ctx.beginPath(); ctx.arc(gunX + 50, sceneY, 30 * muzzleFlash, 0, Math.PI * 2); ctx.fill();
                            }

                            // Bullet trail
                            if (bulletTrail.length > 1) {
                                for (var bt = 1; bt < bulletTrail.length; bt++) {
                                    var alpha = (bt / bulletTrail.length) * 0.6;
                                    ctx.globalAlpha = alpha;
                                    ctx.strokeStyle = viz.colors.gold; ctx.lineWidth = 2;
                                    ctx.beginPath(); ctx.moveTo(bulletTrail[bt - 1], sceneY); ctx.lineTo(bulletTrail[bt], sceneY); ctx.stroke();
                                }
                                ctx.globalAlpha = 1;
                            }

                            // Bullet
                            if (fired) {
                                ctx.save();
                                ctx.shadowColor = viz.colors.gold; ctx.shadowBlur = 10;
                                ctx.fillStyle = viz.colors.gold;
                                ctx.fillRect(bulletX - 6, sceneY - 2, 12, 4);
                                ctx.restore();
                            }

                            // Velocity arrows
                            if (fired && fireT > 0.05) {
                                var vGunActual = -mBullet * vBullet / mGun;

                                // Gun velocity arrow (left)
                                if (Math.abs(gunV) > 1) {
                                    var gArrowLen = Math.abs(gunV) * 2;
                                    gArrowLen = Math.min(gArrowLen, 80);
                                    ctx.save();
                                    ctx.shadowColor = viz.colors.red; ctx.shadowBlur = 6;
                                    ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2.5;
                                    ctx.beginPath(); ctx.moveTo(gunX - gunW2, sceneY); ctx.lineTo(gunX - gunW2 - gArrowLen, sceneY); ctx.stroke();
                                    ctx.fillStyle = viz.colors.red;
                                    ctx.beginPath();
                                    ctx.moveTo(gunX - gunW2 - gArrowLen - 8, sceneY);
                                    ctx.lineTo(gunX - gunW2 - gArrowLen + 2, sceneY - 5);
                                    ctx.lineTo(gunX - gunW2 - gArrowLen + 2, sceneY + 5);
                                    ctx.closePath(); ctx.fill();
                                    ctx.restore();
                                    viz.screenText('v = ' + vGunActual.toFixed(1) + ' m/s', gunX - gunW2 - gArrowLen / 2, sceneY - 14, viz.colors.red, 10);
                                }

                                // Bullet velocity arrow (right)
                                var bArrowLen = Math.min(bulletV * 1.5, 60);
                                ctx.save();
                                ctx.shadowColor = viz.colors.cyan; ctx.shadowBlur = 6;
                                ctx.strokeStyle = viz.colors.cyan; ctx.lineWidth = 2.5;
                                ctx.beginPath(); ctx.moveTo(bulletX + 8, sceneY); ctx.lineTo(bulletX + 8 + bArrowLen, sceneY); ctx.stroke();
                                ctx.fillStyle = viz.colors.cyan;
                                ctx.beginPath();
                                ctx.moveTo(bulletX + 8 + bArrowLen + 8, sceneY);
                                ctx.lineTo(bulletX + 8 + bArrowLen - 2, sceneY - 5);
                                ctx.lineTo(bulletX + 8 + bArrowLen - 2, sceneY + 5);
                                ctx.closePath(); ctx.fill();
                                ctx.restore();
                                viz.screenText('v = ' + vBullet.toFixed(0) + ' m/s', bulletX + 8 + bArrowLen / 2, sceneY - 14, viz.colors.cyan, 10);
                            }

                            // Momentum bars
                            var barY = H * 0.55;
                            var barBaseY = H - 25;
                            var barMaxH = barBaseY - barY - 30;
                            var barW = 55;

                            var pBullet = mBullet * vBullet;
                            var pGun = mGun * (-mBullet * vBullet / mGun);
                            var maxPAbs = Math.max(Math.abs(pBullet), Math.abs(pGun), 1) * 1.2;
                            var zeroY2 = barY + barMaxH / 2 + 15;

                            if (fired) {
                                // Bullet momentum bar (positive, right)
                                var hB = (pBullet / maxPAbs) * (barMaxH / 2);
                                ctx.save();
                                ctx.shadowColor = viz.colors.cyan; ctx.shadowBlur = 8;
                                var gB = ctx.createLinearGradient(0, zeroY2, 0, zeroY2 - hB);
                                gB.addColorStop(0, viz.colors.cyan + '44');
                                gB.addColorStop(1, viz.colors.cyan + 'bb');
                                ctx.fillStyle = gB;
                                ctx.fillRect(W * 0.3 - barW / 2, zeroY2 - hB, barW, hB);
                                ctx.restore();
                                viz.screenText('p_bullet = +' + pBullet.toFixed(1), W * 0.3, zeroY2 - hB - 10, viz.colors.cyan, 11, 'center', 'bottom');
                                viz.screenText('Bullet', W * 0.3, barBaseY + 4, viz.colors.text, 10, 'center', 'top');

                                // Gun momentum bar (negative, left)
                                var hG = (Math.abs(pGun) / maxPAbs) * (barMaxH / 2);
                                ctx.save();
                                ctx.shadowColor = viz.colors.red; ctx.shadowBlur = 8;
                                var gG = ctx.createLinearGradient(0, zeroY2, 0, zeroY2 + hG);
                                gG.addColorStop(0, viz.colors.red + '44');
                                gG.addColorStop(1, viz.colors.red + 'bb');
                                ctx.fillStyle = gG;
                                ctx.fillRect(W * 0.55 - barW / 2, zeroY2, barW, hG);
                                ctx.restore();
                                viz.screenText('p_gun = ' + pGun.toFixed(1), W * 0.55, zeroY2 + hG + 10, viz.colors.red, 11, 'center', 'top');
                                viz.screenText('Gun', W * 0.55, barBaseY + 4, viz.colors.text, 10, 'center', 'top');

                                // Total bar (should be ~0)
                                viz.screenText('p_total = 0', W * 0.8, zeroY2, viz.colors.green, 13, 'center', 'middle');
                                ctx.fillStyle = viz.colors.green;
                                ctx.fillRect(W * 0.8 - barW / 2, zeroY2 - 1, barW, 2);

                                // Zero line
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(W * 0.15, zeroY2); ctx.lineTo(W * 0.65, zeroY2); ctx.stroke();
                                viz.screenText('0', W * 0.14, zeroY2, viz.colors.text, 9, 'right', 'middle');
                            } else {
                                viz.screenText('Press "Fire!" to see recoil', W / 2, barY + barMaxH / 2, viz.colors.text, 13);
                            }

                            viz.screenText('|p_bullet| = |p_gun| = ' + pBullet.toFixed(1) + ' kg\u00B7m/s', W / 2, barY - 5, viz.colors.yellow, 12, 'center', 'bottom');
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'An astronaut (80 kg) floating in space throws a 2 kg wrench at 10 m/s. How fast does the astronaut recoil?',
                    solution: '\\(0 = 2 \\times 10 + 80 \\times v_a\\). So \\(v_a = -20/80 = -0.25\\) m/s (opposite to the wrench).'
                }
            ]
        },

        // ============================================================
        // SECTION 5: 2D Momentum Conservation
        // ============================================================
        {
            id: '2d-momentum',
            title: '2D Momentum Conservation',
            content: `
<h2>15.5 Two-Dimensional Momentum Conservation</h2>

<div class="env-block intuition">
<div class="env-title">Momentum Is a Vector</div>
<div class="env-body">
<p>Momentum conservation holds independently in each direction. In 2D problems, we write two equations:</p>
\\[ \\sum p_x = \\text{const}, \\quad \\sum p_y = \\text{const}. \\]
<p>This is essential for analyzing collisions that are not head-on, such as billiards, car crashes at intersections, or particle scattering.</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 15.4 &mdash; 2D Collision</div>
<div class="env-body">
<p>A 2 kg ball moving east at 5 m/s collides with a 3 kg ball at rest. After the collision, the 2 kg ball moves at 30 degrees north of east at 3 m/s. Find the velocity of the 3 kg ball.</p>
<p><strong>x-component:</strong> \\(2 \\times 5 = 2 \\times 3 \\cos 30^\\circ + 3 v_{2x}\\), so \\(v_{2x} = (10 - 5.196)/3 = 1.60\\) m/s.</p>
<p><strong>y-component:</strong> \\(0 = 2 \\times 3 \\sin 30^\\circ + 3 v_{2y}\\), so \\(v_{2y} = -3.0/3 = -1.0\\) m/s (south).</p>
<p>Speed: \\(v_2 = \\sqrt{1.60^2 + 1.0^2} = 1.89\\) m/s at \\(\\theta = \\arctan(-1.0/1.60) = -32^\\circ\\) (south of east).</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-2d-momentum"></div>

<div class="env-block remark">
<div class="env-title">Looking Ahead</div>
<div class="env-body">
<p>In the next chapter we will classify collisions as elastic and inelastic, adding energy conservation as a second constraint. For elastic 2D collisions (like billiards), the combination of momentum conservation in two directions plus energy conservation fully determines the outcome.</p>
</div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-2d-momentum',
                    title: '2D Collision with Momentum Vectors',
                    description: 'Drag the velocity arrow of ball 1 to set its direction and speed. Ball 2 is at rest. After collision, see how the momentum vectors still add up to the same total.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0, height: 440 });
                        var ctx = viz.ctx;
                        var W = viz.width, H = viz.height;

                        var m1 = 2, m2 = 3;
                        var v1x = 5, v1y = 0;
                        var collided = false;
                        var simT = 0, lastTs = 0;
                        var running = false;

                        // Positions
                        var b1x, b1y, b2x, b2y;
                        var b1vx, b1vy, b2vx, b2vy;
                        var trail1 = [], trail2 = [];
                        var phase = 'pre';
                        var contactT = 0;

                        // Post-collision velocities (elastic, equal masses simplification not used: general formula)
                        var postV1x, postV1y, postV2x, postV2y;

                        var centerX = W * 0.45, centerY = H * 0.4;

                        VizEngine.createSlider(controls, 'm\u2081', 1, 8, m1, 0.5, function(v) { m1 = v; resetV(); });
                        VizEngine.createSlider(controls, 'm\u2082', 1, 8, m2, 0.5, function(v) { m2 = v; resetV(); });
                        VizEngine.createSlider(controls, 'v\u2081x', -8, 8, v1x, 0.5, function(v) { v1x = v; resetV(); });
                        VizEngine.createSlider(controls, 'v\u2081y', -8, 8, v1y, 0.5, function(v) { v1y = v; resetV(); });
                        VizEngine.createButton(controls, 'Collide!', function() { if (!running) { running = true; } });
                        VizEngine.createButton(controls, 'Reset', function() { resetV(); });

                        function computePostVelocities() {
                            // Elastic collision in 2D with ball 2 at rest
                            // For head-on component along line of centers: we just pick a random scattering angle
                            // Use center-of-mass frame for general elastic collision
                            var vCMx = m1 * v1x / (m1 + m2);
                            var vCMy = m1 * v1y / (m1 + m2);
                            // In CM frame, ball 1 velocity:
                            var u1x = v1x - vCMx;
                            var u1y = v1y - vCMy;
                            // After elastic collision in CM frame, reverse CM velocities
                            // But for 2D we need a scattering angle; use 40 degrees deflection
                            var scatterAngle = 0.7; // radians
                            var speed1CM = Math.sqrt(u1x * u1x + u1y * u1y);
                            var inAngle = Math.atan2(u1y, u1x);
                            var outAngle = inAngle + scatterAngle;
                            var post1CMx = speed1CM * Math.cos(outAngle);
                            var post1CMy = speed1CM * Math.sin(outAngle);
                            // Transform back
                            postV1x = post1CMx + vCMx;
                            postV1y = post1CMy + vCMy;
                            // Ball 2 from momentum conservation
                            postV2x = (m1 * v1x - m1 * postV1x) / m2;
                            postV2y = (m1 * v1y - m1 * postV1y) / m2;
                        }

                        function resetV() {
                            running = false; simT = 0; phase = 'pre'; contactT = 0;
                            b1x = centerX - 120; b1y = centerY;
                            b2x = centerX + 30; b2y = centerY;
                            b1vx = 0; b1vy = 0; b2vx = 0; b2vy = 0;
                            trail1 = []; trail2 = [];
                            computePostVelocities();
                        }
                        resetV();

                        function draw(timestamp) {
                            var now = timestamp / 1000;
                            var dt = Math.min(now - (lastTs || now), 0.03);
                            lastTs = now;

                            var r1 = 10 + m1 * 2;
                            var r2 = 10 + m2 * 2;
                            var pxScale = 18; // pixels per m/s

                            if (running) {
                                simT += dt;
                                if (phase === 'pre') {
                                    b1vx = v1x * pxScale;
                                    b1vy = -v1y * pxScale; // flip y for screen
                                    b1x += b1vx * dt;
                                    b1y += b1vy * dt;
                                    trail1.push([b1x, b1y]);
                                    if (trail1.length > 200) trail1.shift();

                                    var dx = b2x - b1x, dy = b2y - b1y;
                                    var dist = Math.sqrt(dx * dx + dy * dy);
                                    if (dist <= r1 + r2) {
                                        phase = 'contact';
                                        contactT = 0;
                                        computePostVelocities();
                                    }
                                } else if (phase === 'contact') {
                                    contactT += dt;
                                    if (contactT > 0.2) {
                                        phase = 'post';
                                        b1vx = postV1x * pxScale;
                                        b1vy = -postV1y * pxScale;
                                        b2vx = postV2x * pxScale;
                                        b2vy = -postV2y * pxScale;
                                    }
                                } else if (phase === 'post') {
                                    b1x += b1vx * dt;
                                    b1y += b1vy * dt;
                                    b2x += b2vx * dt;
                                    b2y += b2vy * dt;
                                    trail1.push([b1x, b1y]);
                                    trail2.push([b2x, b2y]);
                                    if (trail1.length > 200) trail1.shift();
                                    if (trail2.length > 200) trail2.shift();
                                }
                            }

                            viz.clear();
                            viz.screenText('2D Momentum Conservation', W / 2, 14, viz.colors.white, 15, 'center', 'top');

                            // Trails
                            for (var t1 = 1; t1 < trail1.length; t1++) {
                                ctx.globalAlpha = (t1 / trail1.length) * 0.5;
                                ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.moveTo(trail1[t1 - 1][0], trail1[t1 - 1][1]); ctx.lineTo(trail1[t1][0], trail1[t1][1]); ctx.stroke();
                            }
                            for (var t2 = 1; t2 < trail2.length; t2++) {
                                ctx.globalAlpha = (t2 / trail2.length) * 0.5;
                                ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.moveTo(trail2[t2 - 1][0], trail2[t2 - 1][1]); ctx.lineTo(trail2[t2][0], trail2[t2][1]); ctx.stroke();
                            }
                            ctx.globalAlpha = 1;

                            // Contact flash
                            if (phase === 'contact') {
                                var flashR2 = 20 + 25 * Math.sin(Math.PI * contactT / 0.2);
                                var midX2 = (b1x + b2x) / 2, midY2 = (b1y + b2y) / 2;
                                var flashG = ctx.createRadialGradient(midX2, midY2, 0, midX2, midY2, flashR2);
                                flashG.addColorStop(0, viz.colors.white + '88');
                                flashG.addColorStop(1, viz.colors.yellow + '00');
                                ctx.fillStyle = flashG;
                                ctx.beginPath(); ctx.arc(midX2, midY2, flashR2, 0, Math.PI * 2); ctx.fill();
                            }

                            // Ball 1
                            var g1 = ctx.createRadialGradient(b1x, b1y, r1 * 0.3, b1x, b1y, r1 * 2.2);
                            g1.addColorStop(0, viz.colors.blue + '55'); g1.addColorStop(1, viz.colors.blue + '00');
                            ctx.fillStyle = g1;
                            ctx.beginPath(); ctx.arc(b1x, b1y, r1 * 2.2, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = viz.colors.blue;
                            ctx.beginPath(); ctx.arc(b1x, b1y, r1, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = 'rgba(255,255,255,0.25)';
                            ctx.beginPath(); ctx.arc(b1x - r1 * 0.2, b1y - r1 * 0.2, r1 * 0.35, 0, Math.PI * 2); ctx.fill();

                            // Ball 2
                            var g2 = ctx.createRadialGradient(b2x, b2y, r2 * 0.3, b2x, b2y, r2 * 2.2);
                            g2.addColorStop(0, viz.colors.orange + '55'); g2.addColorStop(1, viz.colors.orange + '00');
                            ctx.fillStyle = g2;
                            ctx.beginPath(); ctx.arc(b2x, b2y, r2 * 2.2, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath(); ctx.arc(b2x, b2y, r2, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = 'rgba(255,255,255,0.25)';
                            ctx.beginPath(); ctx.arc(b2x - r2 * 0.2, b2y - r2 * 0.2, r2 * 0.35, 0, Math.PI * 2); ctx.fill();

                            // Momentum vector diagram (bottom section)
                            var diagCX = W * 0.75, diagCY = H * 0.78;
                            ctx.fillStyle = viz.colors.bg + 'dd';
                            ctx.fillRect(diagCX - 100, diagCY - 80, 200, 160);
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            ctx.strokeRect(diagCX - 100, diagCY - 80, 200, 160);
                            viz.screenText('Momentum Vector Diagram', diagCX, diagCY - 72, viz.colors.text, 10, 'center', 'top');

                            var mScale = 3; // pixels per kg*m/s
                            var cv1x, cv1y, cv2x, cv2y;
                            if (phase === 'pre') {
                                cv1x = v1x; cv1y = v1y; cv2x = 0; cv2y = 0;
                            } else if (phase === 'contact') {
                                var frac = contactT / 0.2;
                                cv1x = VizEngine.lerp(v1x, postV1x, frac);
                                cv1y = VizEngine.lerp(v1y, postV1y, frac);
                                cv2x = VizEngine.lerp(0, postV2x, frac);
                                cv2y = VizEngine.lerp(0, postV2y, frac);
                            } else {
                                cv1x = postV1x; cv1y = postV1y;
                                cv2x = postV2x; cv2y = postV2y;
                            }

                            var p1x = m1 * cv1x, p1y = m1 * cv1y;
                            var p2x = m2 * cv2x, p2y = m2 * cv2y;
                            var ptx = p1x + p2x, pty = p1y + p2y;

                            function drawArrow(sx, sy, ex, ey, color, lw) {
                                var adx = ex - sx, ady = ey - sy;
                                var alen = Math.sqrt(adx * adx + ady * ady);
                                if (alen < 2) return;
                                var aang = Math.atan2(ady, adx);
                                ctx.save();
                                ctx.shadowColor = color; ctx.shadowBlur = 4;
                                ctx.strokeStyle = color; ctx.lineWidth = lw || 2;
                                ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
                                ctx.fillStyle = color;
                                ctx.beginPath();
                                ctx.moveTo(ex, ey);
                                ctx.lineTo(ex - 7 * Math.cos(aang - 0.4), ey - 7 * Math.sin(aang - 0.4));
                                ctx.lineTo(ex - 7 * Math.cos(aang + 0.4), ey - 7 * Math.sin(aang + 0.4));
                                ctx.closePath(); ctx.fill();
                                ctx.restore();
                            }

                            // p1 vector
                            drawArrow(diagCX, diagCY, diagCX + p1x * mScale, diagCY - p1y * mScale, viz.colors.blue, 2.5);
                            // p2 vector from tip of p1
                            drawArrow(diagCX + p1x * mScale, diagCY - p1y * mScale,
                                      diagCX + p1x * mScale + p2x * mScale, diagCY - p1y * mScale - p2y * mScale,
                                      viz.colors.orange, 2.5);
                            // Total vector
                            drawArrow(diagCX, diagCY, diagCX + ptx * mScale, diagCY - pty * mScale, viz.colors.green, 3);

                            // Labels in diagram
                            viz.screenText('p\u2081', diagCX + p1x * mScale * 0.5, diagCY - p1y * mScale * 0.5 - 10, viz.colors.blue, 10);
                            viz.screenText('p\u2082', diagCX + p1x * mScale + p2x * mScale * 0.5, diagCY - p1y * mScale - p2y * mScale * 0.5 - 10, viz.colors.orange, 10);
                            viz.screenText('p_total', diagCX + ptx * mScale * 0.5 + 10, diagCY - pty * mScale * 0.5 + 10, viz.colors.green, 10);

                            // Info
                            viz.screenText('p_total = (' + ptx.toFixed(1) + ', ' + pty.toFixed(1) + ')  CONSTANT', W * 0.35, H - 15, viz.colors.green, 12, 'center', 'bottom');
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A 1 kg ball moving north at 4 m/s collides with a 2 kg ball moving east at 3 m/s. They stick together. Find the velocity of the combined mass.',
                    hint: 'Use component-wise conservation: \\(p_x\\) and \\(p_y\\) separately.',
                    solution: '\\(p_x: 0 + 2 \\times 3 = 3 v_x \\Rightarrow v_x = 2\\) m/s. \\(p_y: 1 \\times 4 + 0 = 3 v_y \\Rightarrow v_y = 4/3\\) m/s. Speed: \\(v = \\sqrt{4 + 16/9} = 2.40\\) m/s at \\(\\theta = \\arctan(4/3 \\div 2) = 33.7^\\circ\\) north of east.'
                }
            ]
        }
    ]
});
