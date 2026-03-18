// === Chapter 9: Friction Deep Dive ===
(function() {
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch09',
    number: 9,
    title: 'Friction Deep Dive',
    subtitle: 'The force that makes motion possible (and impossible)',
    sections: [
        // ===== Section 0: Microscopic origin =====
        {
            id: 'microscopic-origin',
            title: 'Microscopic Origin',
            content: `
<h2>Why Do Surfaces Grip?</h2>

<p>Friction is so familiar that it seems almost trivial. You push a box, it resists. You stop pushing, it stops moving. But at the microscopic level, friction is surprisingly complex, and a full understanding requires quantum mechanics and materials science. Here we give the essential picture.</p>

<h3>What Surfaces Really Look Like</h3>

<p>Even the most polished surface, under a microscope, looks like a mountain range. The tiny peaks and valleys are called <strong>asperities</strong>. When two surfaces are placed in contact, they do not touch everywhere; instead, only the tips of these asperities make contact.</p>

<div class="env-block definition">
<strong>Real Contact Area</strong><br>
The <em>real</em> contact area between two surfaces is typically only \\(0.01\\%\\) to \\(1\\%\\) of the <em>apparent</em> contact area (the macroscopic area you can see). The real contact area is the sum of all the tiny spots where asperities actually touch.
</div>

<p>At these contact points, the asperities deform, interlock, and sometimes weld together at the atomic level. When you try to slide one surface over another, you must shear these junctions. The force required to do so is friction.</p>

<h3>Why Friction is Proportional to Normal Force</h3>

<p>When you press the surfaces together harder (increase the normal force \\(N\\)), more asperities come into contact and existing junctions grow. The real contact area increases roughly in proportion to \\(N\\). Since friction comes from shearing these contact spots, friction is proportional to the real contact area, and hence proportional to \\(N\\):</p>

\\[f = \\mu N\\]

<h3>Why Friction is (Approximately) Independent of Apparent Area</h3>

<p>This is the most counterintuitive fact about friction. A wide box and a narrow box of the same weight experience roughly the same friction. Why? Because the real contact area depends on the normal force, not on the apparent area. A wider box spreads the same weight over more apparent area, but each unit of area bears less pressure, producing fewer asperity contacts. The effects cancel.</p>

<div class="env-block remark">
<strong>Amontons' Laws (1699)</strong><br>
(1) Friction is proportional to the normal force. (2) Friction is independent of the apparent contact area. These empirical laws, discovered long before anyone understood the microscopic mechanism, are approximate but remarkably accurate for most everyday situations.
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Explain in your own words why friction does not depend on the apparent contact area of the surfaces.',
                    hint: 'Think about what happens to the pressure at each asperity when you increase the area.',
                    solution: 'When the apparent area increases but the normal force stays the same, the pressure (force per area) decreases. Fewer asperities per unit area are loaded enough to make contact. The total real contact area remains roughly the same, so friction stays the same. The key insight is that friction depends on real contact area, which scales with normal force, not with apparent area.'
                }
            ]
        },

        // ===== Section 1: Static vs kinetic friction =====
        {
            id: 'static-kinetic',
            title: 'Static vs Kinetic Friction',
            content: `
<h2>Two Kinds of Friction</h2>

<p>There are two fundamentally different regimes of friction, and confusing them is a common source of errors.</p>

<div class="env-block definition">
<strong>Static Friction \\(f_s\\)</strong><br>
The friction force that prevents an object from starting to move. It adjusts itself to match the applied force, up to a maximum:
\\[f_s \\leq \\mu_s N\\]
Static friction can be <em>anything</em> from zero up to \\(\\mu_s N\\). It is exactly what it needs to be to prevent motion.
</div>

<div class="env-block definition">
<strong>Kinetic Friction \\(f_k\\)</strong><br>
The friction force on an object that is already sliding. It has a fixed magnitude:
\\[f_k = \\mu_k N\\]
Kinetic friction always opposes the direction of sliding. It is constant (does not depend on speed, to a first approximation).
</div>

<h3>The Critical Transition</h3>

<p>As you gradually increase the applied force on a stationary object:</p>
<ol>
<li>At first, static friction matches the applied force exactly. The object does not move. \\(f_s = F_{\\text{applied}}\\).</li>
<li>When the applied force reaches \\(\\mu_s N\\), the object is on the verge of moving. This is the <strong>breakaway point</strong>.</li>
<li>The instant the object starts moving, the friction drops to \\(\\mu_k N\\), which is usually smaller (\\(\\mu_k < \\mu_s\\)).</li>
</ol>

<div class="env-block warning">
<strong>\\(\\mu_s > \\mu_k\\) in most cases</strong><br>
This is why it is harder to start pushing a heavy box than to keep it moving once it has started. The drop from static to kinetic friction causes a sudden jerk when you finally overcome static friction.
</div>

<div class="env-block intuition">
<strong>Analogy</strong><br>
Think of static friction as a loyal guard: it matches whatever threat comes, up to its limit. Once overwhelmed, kinetic friction takes over as a weaker but persistent resistance.
</div>

<div class="viz-placeholder" data-viz="ch09-static-kinetic"></div>
`,
            visualizations: [
                {
                    id: 'ch09-static-kinetic',
                    title: 'Static to Kinetic Friction Transition',
                    description: 'Increase the applied force on a block. Watch static friction match it, then see the breakaway into kinetic friction. A real-time force graph shows the transition.',
                    setup: function(container, controls) {
                        var mainDiv = document.createElement('div');
                        mainDiv.style.cssText = 'display:flex;flex-direction:column;gap:8px;';
                        container.appendChild(mainDiv);

                        var vizWrap = document.createElement('div');
                        mainDiv.appendChild(vizWrap);
                        var viz = new VizEngine(vizWrap, { height: 220, originX: 120, originY: 170, scale: 30 });

                        var graphWrap = document.createElement('div');
                        mainDiv.appendChild(graphWrap);
                        var gViz = new VizEngine(graphWrap, { height: 180, originX: 60, originY: 140, scale: 14 });

                        var mass = 5;
                        var muS = 0.5;
                        var muK = 0.35;
                        var g = 9.8;
                        var appliedF = 0;
                        var vel = 0;
                        var pos = 0;
                        var isSliding = false;
                        var history = []; // [appliedF, frictionF]
                        var autoRamp = false;
                        var rampF = 0;

                        VizEngine.createSlider(controls, '\u03bc_s', 0.1, 1.0, muS, 0.05, function(v) { muS = v; });
                        VizEngine.createSlider(controls, '\u03bc_k', 0.05, 0.8, muK, 0.05, function(v) { muK = v; });
                        VizEngine.createSlider(controls, 'Mass (kg)', 1, 20, mass, 1, function(v) { mass = v; });
                        VizEngine.createSlider(controls, 'Applied F (N)', 0, 60, appliedF, 0.5, function(v) {
                            appliedF = v; autoRamp = false;
                        });
                        var rampBtn = VizEngine.createButton(controls, 'Auto Ramp', function() {
                            autoRamp = true; rampF = 0; vel = 0; pos = 0; isSliding = false;
                            history = [];
                        });
                        VizEngine.createButton(controls, 'Reset', function() {
                            appliedF = 0; vel = 0; pos = 0; isSliding = false; history = [];
                            autoRamp = false; rampF = 0;
                        });

                        var dt = 1 / 60;

                        viz.animate(function(t) {
                            var N = mass * g;
                            var maxStatic = muS * N;
                            var kinetic = muK * N;

                            if (autoRamp) {
                                rampF += 15 * dt;
                                if (rampF > maxStatic * 1.6) { rampF = 0; vel = 0; pos = 0; isSliding = false; }
                                appliedF = rampF;
                            }

                            var frictionF;
                            if (!isSliding) {
                                if (appliedF >= maxStatic) {
                                    isSliding = true;
                                    frictionF = kinetic;
                                } else {
                                    frictionF = appliedF;
                                }
                            } else {
                                frictionF = kinetic;
                                if (vel <= 0 && appliedF < kinetic) {
                                    isSliding = false;
                                    vel = 0;
                                    frictionF = appliedF;
                                }
                            }

                            if (isSliding) {
                                var accel = (appliedF - kinetic) / mass;
                                vel += accel * dt;
                                if (vel < 0) { vel = 0; isSliding = false; }
                                pos += vel * dt;
                                if (pos > 10) pos = -2;
                            }

                            // Record history
                            history.push([appliedF, frictionF]);
                            if (history.length > 400) history.shift();

                            // === Main Viz ===
                            viz.clear();
                            viz.drawGround(0, viz.colors.text);

                            var blockW = 1.2;
                            var blockH = 0.8;
                            var bx = pos;
                            var by = blockH;
                            var bs = viz.toScreen(bx, by);
                            var ctx = viz.ctx;

                            // Block
                            ctx.save();
                            var glowC = isSliding ? viz.colors.orange : viz.colors.blue;
                            ctx.shadowColor = glowC;
                            ctx.shadowBlur = 16;
                            var bGrad = ctx.createLinearGradient(bs[0] - blockW * viz.scale, bs[1], bs[0] + blockW * viz.scale, bs[1]);
                            bGrad.addColorStop(0, isSliding ? '#7e3517' : '#1a4a7a');
                            bGrad.addColorStop(0.5, isSliding ? '#d35400' : '#2980b9');
                            bGrad.addColorStop(1, isSliding ? '#7e3517' : '#1a4a7a');
                            ctx.fillStyle = bGrad;
                            ctx.fillRect(bs[0] - blockW * viz.scale, bs[1] - blockH * viz.scale, blockW * 2 * viz.scale, blockH * 2 * viz.scale);
                            ctx.strokeStyle = glowC;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(bs[0] - blockW * viz.scale, bs[1] - blockH * viz.scale, blockW * 2 * viz.scale, blockH * 2 * viz.scale);
                            ctx.restore();
                            viz.screenText(mass + ' kg', bs[0], bs[1], viz.colors.white, 11);

                            // Applied force arrow
                            if (appliedF > 0.1) {
                                viz.drawVector(bx - blockW, by, -(appliedF / 30), 0, viz.colors.green, '', 3, 12);
                                viz.drawVector(bx - blockW - 0.5, by, (appliedF / 30) + 0.5, 0, viz.colors.green, 'F=' + appliedF.toFixed(1) + 'N', 3, 12);
                            }

                            // Friction arrow
                            if (frictionF > 0.1) {
                                viz.drawVector(bx + blockW, by, -(frictionF / 30), 0, viz.colors.red, 'f=' + frictionF.toFixed(1) + 'N', 2.5, 10);
                            }

                            // Status
                            var status = isSliding ? 'SLIDING (kinetic friction)' : 'STATIC';
                            var sColor = isSliding ? viz.colors.orange : viz.colors.teal;
                            viz.screenText(status, viz.width / 2, 15, sColor, 13);
                            viz.screenText('f_s,max = \u03bc_s\u00b7N = ' + muS.toFixed(2) + '\u00d7' + N.toFixed(1) + ' = ' + maxStatic.toFixed(1) + ' N', viz.width / 2, 35, viz.colors.text, 11);
                            viz.screenText('f_k = \u03bc_k\u00b7N = ' + muK.toFixed(2) + '\u00d7' + N.toFixed(1) + ' = ' + kinetic.toFixed(1) + ' N', viz.width / 2, 52, viz.colors.text, 11);

                            // === Graph ===
                            gViz.clear();
                            ctx = gViz.ctx;
                            ctx.fillStyle = '#0a0a18';
                            ctx.fillRect(0, 0, gViz.width, gViz.height);

                            // Axes
                            ctx.strokeStyle = gViz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(gViz.originX, 10);
                            ctx.lineTo(gViz.originX, gViz.height - 10);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(gViz.originX, gViz.originY);
                            ctx.lineTo(gViz.width - 10, gViz.originY);
                            ctx.stroke();

                            gViz.screenText('Friction Force', 30, 14, gViz.colors.text, 10, 'left');
                            gViz.screenText('Applied Force', gViz.width - 10, gViz.originY + 14, gViz.colors.text, 10, 'right');

                            var maxF = Math.max(maxStatic * 1.5, 20);
                            var graphW = gViz.width - gViz.originX - 20;
                            var graphH = gViz.originY - 20;

                            // Ideal curves
                            // Static line: f = F (45 degree up to breakaway)
                            ctx.strokeStyle = gViz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([5, 3]);
                            ctx.beginPath();
                            ctx.moveTo(gViz.originX, gViz.originY);
                            var breakX = gViz.originX + (maxStatic / maxF) * graphW;
                            var breakY = gViz.originY - (maxStatic / maxF) * graphH;
                            ctx.lineTo(breakX, breakY);
                            ctx.stroke();
                            // Then kinetic line
                            ctx.strokeStyle = gViz.colors.red;
                            ctx.beginPath();
                            var kinY = gViz.originY - (kinetic / maxF) * graphH;
                            ctx.moveTo(breakX, kinY);
                            ctx.lineTo(gViz.originX + graphW, kinY);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Labels
                            gViz.screenText('\u03bc_s N', breakX, breakY - 8, gViz.colors.blue, 10);
                            gViz.screenText('\u03bc_k N', gViz.originX + graphW + 5, kinY, gViz.colors.red, 10, 'left');

                            // Drop line at breakaway
                            ctx.strokeStyle = gViz.colors.yellow + '66';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath();
                            ctx.moveTo(breakX, gViz.originY);
                            ctx.lineTo(breakX, breakY);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Current point
                            var curFx = gViz.originX + (appliedF / maxF) * graphW;
                            var curFy = gViz.originY - (frictionF / maxF) * graphH;
                            ctx.save();
                            ctx.shadowColor = gViz.colors.gold;
                            ctx.shadowBlur = 10;
                            ctx.fillStyle = gViz.colors.gold;
                            ctx.beginPath();
                            ctx.arc(curFx, curFy, 5, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.restore();

                            gViz.screenText('(' + appliedF.toFixed(1) + ', ' + frictionF.toFixed(1) + ')', curFx + 10, curFy - 10, gViz.colors.gold, 10, 'left');
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A \\(10\\,\\text{kg}\\) box sits on a surface with \\(\\mu_s = 0.4\\) and \\(\\mu_k = 0.3\\). (a) What is the maximum force you can apply before it moves? (b) Once moving, what force is needed to keep it moving at constant velocity?',
                    hint: 'Maximum static friction: \\(f_{s,\\max} = \\mu_s N = \\mu_s mg\\). For constant velocity, \\(a = 0\\), so applied force equals kinetic friction.',
                    solution: '(a) \\(f_{s,\\max} = 0.4 \\times 10 \\times 9.8 = 39.2\\,\\text{N}\\). You can push with up to \\(39.2\\,\\text{N}\\) without moving it. (b) \\(f_k = 0.3 \\times 10 \\times 9.8 = 29.4\\,\\text{N}\\). Apply exactly \\(29.4\\,\\text{N}\\) for constant velocity (zero net force).'
                },
                {
                    question: 'Why is \\(\\mu_s > \\mu_k\\) for most surfaces? Give a microscopic explanation.',
                    hint: 'Think about what happens to asperity junctions when surfaces are stationary vs. sliding.',
                    solution: 'When surfaces are stationary, the asperities have time to settle into deeper contact and even form micro-welds. The junctions become stronger. When sliding begins, the asperities are continuously broken and reformed, never achieving the full bond strength. Some asperities "bounce" over others rather than interlocking. The weaker average junction strength during sliding gives \\(\\mu_k < \\mu_s\\).'
                }
            ]
        },

        // ===== Section 2: Friction on inclines =====
        {
            id: 'incline-friction',
            title: 'Friction on Inclines',
            content: `
<h2>The Classic Inclined Plane with Friction</h2>

<p>The inclined plane with friction is one of the most important setups in mechanics. It combines force decomposition, the normal force, and friction into one clean problem.</p>

<h3>Setup</h3>

<p>A block of mass \\(m\\) sits on a plane inclined at angle \\(\\theta\\) to the horizontal. We decompose gravity into components parallel and perpendicular to the surface:</p>

\\[mg\\sin\\theta \\quad \\text{(parallel, down the slope)}\\]
\\[mg\\cos\\theta \\quad \\text{(perpendicular, into the surface)}\\]

<p>The normal force balances the perpendicular component: \\(N = mg\\cos\\theta\\). Friction acts along the surface.</p>

<h3>The Critical Angle</h3>

<p>The block starts sliding when the gravitational component down the slope exceeds maximum static friction:</p>

\\[mg\\sin\\theta_c = \\mu_s \\cdot mg\\cos\\theta_c\\]
\\[\\tan\\theta_c = \\mu_s\\]
\\[\\theta_c = \\arctan(\\mu_s)\\]

<div class="env-block theorem">
<strong>Critical Angle for Sliding</strong><br>
A block on an incline begins to slide when \\(\\theta > \\theta_c = \\arctan(\\mu_s)\\). This gives a simple experimental method to measure \\(\\mu_s\\): tilt the surface until the object just starts sliding, then \\(\\mu_s = \\tan\\theta_c\\).
</div>

<div class="env-block example">
<strong>Finding \\(\\mu_s\\) by tilting</strong><br>
You place a block on a board and slowly tilt it. The block starts sliding when the angle reaches \\(30^\\circ\\). Therefore \\(\\mu_s = \\tan 30^\\circ = 1/\\sqrt{3} \\approx 0.577\\).
</div>

<h3>Sliding Down with Friction</h3>

<p>If \\(\\theta > \\theta_c\\), the block slides down. The net force along the slope is:</p>

\\[F_{\\text{net}} = mg\\sin\\theta - \\mu_k mg\\cos\\theta = mg(\\sin\\theta - \\mu_k\\cos\\theta)\\]

<p>The acceleration is:</p>

\\[a = g(\\sin\\theta - \\mu_k\\cos\\theta)\\]

<div class="viz-placeholder" data-viz="ch09-incline"></div>
`,
            visualizations: [
                {
                    id: 'ch09-incline',
                    title: 'Friction on an Inclined Plane',
                    description: 'Drag the angle of the incline. The block stays put until the critical angle, then slides. Force vectors and values update in real time.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { height: 360, originX: 80, originY: 300, scale: 30 });

                        var theta = 20;
                        var mass = 4;
                        var muS = 0.5;
                        var muK = 0.35;
                        var g = 9.8;
                        var pos = 0; // position along slope
                        var vel = 0;
                        var isSliding = false;

                        VizEngine.createSlider(controls, 'Angle (\u00b0)', 0, 70, theta, 1, function(v) {
                            theta = v;
                            if (!isSliding) { pos = 0; vel = 0; }
                        });
                        VizEngine.createSlider(controls, '\u03bc_s', 0.1, 1.2, muS, 0.05, function(v) { muS = v; });
                        VizEngine.createSlider(controls, '\u03bc_k', 0.05, 1.0, muK, 0.05, function(v) { muK = v; });
                        VizEngine.createSlider(controls, 'Mass (kg)', 1, 20, mass, 1, function(v) { mass = v; });
                        VizEngine.createButton(controls, 'Reset', function() { pos = 0; vel = 0; isSliding = false; });

                        var dt = 1 / 60;

                        viz.animate(function(t) {
                            var rad = theta * Math.PI / 180;
                            var sinA = Math.sin(rad);
                            var cosA = Math.cos(rad);
                            var N = mass * g * cosA;
                            var fGravParallel = mass * g * sinA;
                            var fStaticMax = muS * N;
                            var fKinetic = muK * N;
                            var critAngle = Math.atan(muS) * 180 / Math.PI;

                            if (!isSliding) {
                                if (fGravParallel > fStaticMax) {
                                    isSliding = true;
                                }
                            }

                            if (isSliding) {
                                var accel = g * (sinA - muK * cosA);
                                vel += accel * dt;
                                pos += vel * dt;
                                if (vel < 0) { vel = 0; isSliding = false; }
                                if (pos > 8) { pos = 0; vel = 0; }
                            }

                            viz.clear();
                            var ctx = viz.ctx;

                            // Draw incline
                            var slopeLen = 10;
                            var x0 = 1, y0 = 0;
                            var x1 = x0 + slopeLen * cosA;
                            var y1 = y0 + slopeLen * sinA;

                            // Incline surface
                            var s0 = viz.toScreen(x0, y0);
                            var s1 = viz.toScreen(x1, y1);
                            var sBase = viz.toScreen(x1, y0);
                            ctx.fillStyle = '#1a1a3a';
                            ctx.beginPath();
                            ctx.moveTo(s0[0], s0[1]);
                            ctx.lineTo(s1[0], s1[1]);
                            ctx.lineTo(sBase[0], sBase[1]);
                            ctx.closePath();
                            ctx.fill();
                            ctx.strokeStyle = viz.colors.text;
                            ctx.lineWidth = 2;
                            ctx.stroke();

                            // Surface of slope (the hypotenuse)
                            ctx.save();
                            ctx.shadowColor = viz.colors.teal;
                            ctx.shadowBlur = 4;
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.moveTo(s0[0], s0[1]);
                            ctx.lineTo(s1[0], s1[1]);
                            ctx.stroke();
                            ctx.restore();

                            // Ground
                            viz.drawGround(0, viz.colors.text);

                            // Angle arc
                            viz.drawAngle(x1, y0, 0, rad, 1.5, viz.colors.yellow, theta.toFixed(0) + '\u00b0');

                            // Block position on slope
                            var blockDist = 3 + pos;
                            var bx = x0 + blockDist * cosA;
                            var by = y0 + blockDist * sinA;
                            var blockSize = 0.7;

                            // Block (rotated to sit on slope)
                            var bs = viz.toScreen(bx, by + blockSize * 0.5);
                            ctx.save();
                            ctx.translate(bs[0], bs[1]);
                            ctx.rotate(-rad);
                            var glowC2 = isSliding ? viz.colors.orange : viz.colors.blue;
                            ctx.shadowColor = glowC2;
                            ctx.shadowBlur = 14;
                            var bG = ctx.createLinearGradient(-blockSize * viz.scale, 0, blockSize * viz.scale, 0);
                            bG.addColorStop(0, isSliding ? '#7e3517' : '#1a4a7a');
                            bG.addColorStop(0.5, isSliding ? '#d35400' : '#2980b9');
                            bG.addColorStop(1, isSliding ? '#7e3517' : '#1a4a7a');
                            ctx.fillStyle = bG;
                            ctx.fillRect(-blockSize * viz.scale, -blockSize * viz.scale, blockSize * 2 * viz.scale, blockSize * 2 * viz.scale);
                            ctx.strokeStyle = glowC2;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(-blockSize * viz.scale, -blockSize * viz.scale, blockSize * 2 * viz.scale, blockSize * 2 * viz.scale);
                            ctx.restore();

                            // Force vectors (in world coords from block center)
                            var bcx = bx;
                            var bcy = by + blockSize * 0.5;
                            var fScale2 = 1 / (mass * g * 0.5);

                            // Weight (straight down)
                            var wLen = mass * g * fScale2;
                            viz.drawVector(bcx, bcy, 0, -wLen, viz.colors.orange, 'mg', 2, 9);

                            // Normal force (perpendicular to slope, pointing away from surface)
                            var nLen = N * fScale2;
                            viz.drawVector(bcx, bcy, -nLen * sinA, nLen * cosA, viz.colors.teal, 'N', 2, 9);

                            // Friction (along slope)
                            var fFric;
                            if (isSliding) {
                                fFric = fKinetic;
                            } else {
                                fFric = Math.min(fGravParallel, fStaticMax);
                            }
                            var fricLen = fFric * fScale2;
                            // Friction points UP the slope (opposing downhill gravity component)
                            viz.drawVector(bcx, bcy, fricLen * cosA, fricLen * sinA, viz.colors.red, 'f', 2, 9);

                            // Gravity components (dashed)
                            var gpLen = fGravParallel * fScale2;
                            var gnLen = N * fScale2;

                            // Info panel
                            ctx.fillStyle = '#0c0c20dd';
                            ctx.fillRect(8, 8, 280, 115);
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.strokeRect(8, 8, 280, 115);
                            viz.screenText('Critical angle = arctan(' + muS.toFixed(2) + ') = ' + critAngle.toFixed(1) + '\u00b0', 148, 24, viz.colors.yellow, 11);
                            viz.screenText('mg sin\u03b8 = ' + fGravParallel.toFixed(1) + ' N (down slope)', 148, 44, viz.colors.orange, 11);
                            viz.screenText('N = mg cos\u03b8 = ' + N.toFixed(1) + ' N', 148, 62, viz.colors.teal, 11);
                            var fricLabel = isSliding ? 'f_k = \u03bc_k\u00b7N = ' + fKinetic.toFixed(1) : 'f_s = ' + fFric.toFixed(1) + ' / ' + fStaticMax.toFixed(1) + ' max';
                            viz.screenText(fricLabel + ' N', 148, 80, viz.colors.red, 11);
                            var stLabel = isSliding ? 'SLIDING!  a = ' + (g * (sinA - muK * cosA)).toFixed(2) + ' m/s\u00b2' : (theta >= critAngle - 0.5 ? 'About to slide!' : 'Static equilibrium');
                            var stColor = isSliding ? viz.colors.orange : (theta >= critAngle - 0.5 ? viz.colors.yellow : viz.colors.green);
                            viz.screenText(stLabel, 148, 105, stColor, 12);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A block on a \\(30^\\circ\\) incline has \\(\\mu_s = 0.6\\) and \\(\\mu_k = 0.4\\). Does it slide? If so, what is the acceleration?',
                    hint: 'Compare \\(\\tan 30^\\circ \\approx 0.577\\) with \\(\\mu_s = 0.6\\).',
                    solution: '\\(\\tan 30^\\circ \\approx 0.577 < 0.6 = \\mu_s\\). The block does NOT slide. Static friction is sufficient. The critical angle is \\(\\arctan(0.6) \\approx 31^\\circ\\), which is greater than \\(30^\\circ\\).'
                },
                {
                    question: 'At what angle would the block in the previous problem start sliding? If the angle is \\(40^\\circ\\), what is the acceleration?',
                    hint: 'Critical angle from \\(\\mu_s\\). For acceleration at \\(40^\\circ\\), use kinetic friction.',
                    solution: '\\(\\theta_c = \\arctan(0.6) \\approx 31.0^\\circ\\). At \\(40^\\circ\\): \\(a = g(\\sin 40^\\circ - \\mu_k \\cos 40^\\circ) = 9.8(0.643 - 0.4 \\times 0.766) = 9.8(0.643 - 0.306) = 9.8 \\times 0.337 = 3.30\\,\\text{m/s}^2\\).'
                }
            ]
        },

        // ===== Section 3: The role of normal force =====
        {
            id: 'normal-force-role',
            title: 'The Role of the Normal Force',
            content: `
<h2>Normal Force is Not Always \\(mg\\)</h2>

<p>One of the most common errors in friction problems is assuming \\(N = mg\\). This is only true for a horizontal surface with no extra vertical forces. In many situations, the normal force is different from the weight.</p>

<h3>When \\(N \\neq mg\\):</h3>

<ol>
<li><strong>Inclined plane:</strong> \\(N = mg\\cos\\theta\\). The steeper the slope, the smaller the normal force, and hence the smaller the friction.</li>
<li><strong>Applied force at an angle:</strong> If you push down on the box while pushing it forward, you increase \\(N\\) (and friction!). If you pull upward, you decrease \\(N\\) (and friction).</li>
<li><strong>Vertical acceleration:</strong> In an elevator or a banked curve, the normal force differs from \\(mg\\).</li>
</ol>

<div class="env-block example">
<strong>Pushing at an angle</strong><br>
You push a \\(10\\,\\text{kg}\\) box with \\(F = 50\\,\\text{N}\\) at \\(30^\\circ\\) below the horizontal. What is the normal force?<br><br>
Vertical: \\(N - mg - F\\sin 30^\\circ = 0\\), so \\(N = mg + F\\sin 30^\\circ = 98 + 25 = 123\\,\\text{N}\\).<br><br>
The normal force is greater than the weight because your push has a downward component that presses the box into the surface. This increases friction, making the box harder to slide.
</div>

<div class="env-block warning">
<strong>Always derive \\(N\\) from the perpendicular force balance.</strong><br>
Never assume \\(N = mg\\). Always write the force equation perpendicular to the surface and solve for \\(N\\). Then use \\(f = \\mu N\\) with the correct \\(N\\).
</div>

<div class="env-block intuition">
<strong>Practical implication</strong><br>
If you want to reduce friction on a heavy box, pull it at an upward angle. This lifts some of the weight off the surface, reducing \\(N\\) and hence friction. Movers and anyone who has dragged luggage with a pull handle know this instinctively.
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'You pull a \\(20\\,\\text{kg}\\) suitcase with a force of \\(60\\,\\text{N}\\) at \\(40^\\circ\\) above horizontal. \\(\\mu_k = 0.3\\). Find the normal force and the acceleration.',
                    hint: 'The upward component of your pull reduces the normal force: \\(N = mg - F\\sin\\theta\\). Then \\(f_k = \\mu_k N\\). The horizontal component \\(F\\cos\\theta\\) provides the forward force.',
                    solution: '\\(N = mg - F\\sin 40^\\circ = 20 \\times 9.8 - 60 \\times 0.643 = 196 - 38.6 = 157.4\\,\\text{N}\\). \\(f_k = 0.3 \\times 157.4 = 47.2\\,\\text{N}\\). Forward component: \\(F\\cos 40^\\circ = 60 \\times 0.766 = 46.0\\,\\text{N}\\). Net force: \\(46.0 - 47.2 = -1.2\\,\\text{N}\\). The suitcase decelerates slightly! You need a bit more force. (If it were already moving, it would slow down.)'
                },
                {
                    question: 'At what pull angle is the friction minimized? (This is the optimal angle for dragging something.)',
                    hint: 'Friction is \\(f = \\mu(mg - F\\sin\\theta)\\). To minimize friction, maximize \\(F\\sin\\theta\\). But you also need a forward component. The optimal angle satisfies \\(\\tan\\theta = \\mu\\).',
                    solution: 'The friction force is \\(\\mu(mg - F\\sin\\theta)\\). The horizontal force is \\(F\\cos\\theta\\). For maximum acceleration, we maximize \\(F\\cos\\theta - \\mu(mg - F\\sin\\theta) = F(\\cos\\theta + \\mu\\sin\\theta) - \\mu mg\\). Taking the derivative with respect to \\(\\theta\\) and setting it to zero: \\(-\\sin\\theta + \\mu\\cos\\theta = 0\\), so \\(\\tan\\theta = \\mu\\). For \\(\\mu = 0.3\\), the optimal angle is \\(\\arctan(0.3) \\approx 16.7^\\circ\\).'
                }
            ]
        },

        // ===== Section 4: Friction in circular motion (banking) =====
        {
            id: 'banking',
            title: 'Friction in Circular Motion (Banking)',
            content: `
<h2>Banked Curves: When Geometry Helps Friction</h2>

<p>When a car rounds a flat curve, friction alone provides the centripetal force. This limits the maximum safe speed. But if the road is banked (tilted inward), the normal force itself has a horizontal component that helps push the car toward the center. This is why highway curves and racetracks are banked.</p>

<h3>The Ideal Banking Angle (No Friction Needed)</h3>

<p>If the curve is banked at exactly the right angle for a given speed, no friction is needed at all. The normal force alone provides centripetal force.</p>

<p>For a car of mass \\(m\\) on a curve of radius \\(r\\) banked at angle \\(\\theta\\):</p>

<p>Vertical: \\(N\\cos\\theta = mg\\)</p>
<p>Horizontal (centripetal): \\(N\\sin\\theta = mv^2/r\\)</p>

<p>Dividing:</p>

\\[\\tan\\theta = \\frac{v^2}{rg}\\]

<div class="env-block theorem">
<strong>Ideal Banking Angle</strong><br>
\\[\\theta = \\arctan\\left(\\frac{v^2}{rg}\\right)\\]
At this angle and speed, the car can round the curve without any friction.
</div>

<h3>With Friction: Speed Range</h3>

<p>On a banked curve with friction, there is a range of speeds that are safe:</p>
<ul>
<li><strong>Too slow:</strong> The car tends to slide down the bank. Friction acts up the slope to prevent this.</li>
<li><strong>Just right:</strong> No friction needed (ideal speed).</li>
<li><strong>Too fast:</strong> The car tends to slide up and off the bank. Friction acts down the slope to prevent this.</li>
</ul>

<div class="env-block remark">
<strong>Maximum speed on a banked curve with friction:</strong><br>
\\[v_{\\max} = \\sqrt{rg\\,\\frac{\\tan\\theta + \\mu_s}{1 - \\mu_s\\tan\\theta}}\\]
This formula combines the geometric advantage of banking with the grip of friction. When \\(\\theta = 0\\), it reduces to the flat-curve formula \\(v_{\\max} = \\sqrt{\\mu_s rg}\\). When \\(\\mu_s = 0\\), it gives the ideal banking speed.
</div>

<div class="viz-placeholder" data-viz="ch09-banking"></div>
`,
            visualizations: [
                {
                    id: 'ch09-banking',
                    title: 'Banked Curve Simulation',
                    description: 'A car on a banked curve. Adjust speed and bank angle. See when friction is needed and which direction it acts.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { height: 380, originX: 320, originY: 280, scale: 20 });

                        var bankAngle = 25;
                        var speed = 15;
                        var radius = 50;
                        var muS = 0.4;
                        var g = 9.8;
                        var carAngle = 0;

                        VizEngine.createSlider(controls, 'Bank angle (\u00b0)', 0, 60, bankAngle, 1, function(v) { bankAngle = v; });
                        VizEngine.createSlider(controls, 'Speed (m/s)', 0, 40, speed, 1, function(v) { speed = v; });
                        VizEngine.createSlider(controls, 'Radius (m)', 20, 150, radius, 5, function(v) { radius = v; });
                        VizEngine.createSlider(controls, '\u03bc_s', 0.1, 1.0, muS, 0.05, function(v) { muS = v; });

                        viz.animate(function(t) {
                            var rad = bankAngle * Math.PI / 180;
                            var sinA = Math.sin(rad);
                            var cosA = Math.cos(rad);

                            // Ideal speed (no friction needed)
                            var vIdeal = Math.sqrt(radius * g * Math.tan(rad));

                            // Centripetal acceleration needed
                            var aCent = speed * speed / radius;

                            // Forces on car (mass = 1 for simplicity)
                            var m = 1;
                            // Normal force (from vertical and centripetal balance)
                            // N cos(theta) - mg - f sin(theta) = 0 (vertical)
                            // N sin(theta) + f cos(theta) = m v^2/r (horizontal/centripetal)
                            // Solving for friction f:
                            // f = m(aCent * cos(theta) - g * sin(theta)) / (cos(theta)*cos(theta) + sin(theta)*sin(theta))
                            // = m(aCent cos(theta) - g sin(theta))
                            // Wait, let's do it properly
                            // N cos(theta) - f sin(theta) = mg    ... (1)
                            // N sin(theta) + f cos(theta) = m*aCent ... (2)
                            // From (1): N = (mg + f sin(theta))/cos(theta)
                            // Sub into (2): (mg + f sin(theta)) sin(theta)/cos(theta) + f cos(theta) = m*aCent
                            // mg tan(theta) + f sin^2(theta)/cos(theta) + f cos(theta) = m*aCent
                            // mg tan(theta) + f/cos(theta) = m*aCent
                            // f = (m*aCent - mg*tan(theta)) * cos(theta)
                            // f = m * cos(theta) * (aCent - g*tan(theta))
                            // f = m * (aCent*cos(theta) - g*sin(theta))
                            var frictionNeeded = m * (aCent * cosA - g * sinA);
                            // Positive f: friction acts UP the slope (speed too high)
                            // Negative f: friction acts DOWN the slope (speed too low)

                            var N = (m * g + frictionNeeded * sinA) / cosA;
                            var maxFric = muS * N;

                            var status, statusColor;
                            if (Math.abs(frictionNeeded) < 0.5) {
                                status = 'Perfect! No friction needed';
                                statusColor = viz.colors.green;
                            } else if (frictionNeeded > 0) {
                                if (frictionNeeded <= maxFric) {
                                    status = 'Friction needed UP slope (speed too high)';
                                    statusColor = viz.colors.yellow;
                                } else {
                                    status = 'CAR SLIDES OUT! Friction insufficient!';
                                    statusColor = viz.colors.red;
                                }
                            } else {
                                if (Math.abs(frictionNeeded) <= maxFric) {
                                    status = 'Friction needed DOWN slope (speed too low)';
                                    statusColor = viz.colors.cyan;
                                } else {
                                    status = 'CAR SLIDES INWARD! Friction insufficient!';
                                    statusColor = viz.colors.red;
                                }
                            }

                            viz.clear();
                            var ctx = viz.ctx;

                            // Animate car position around the curve
                            carAngle += speed / radius * (1 / 60);

                            // Draw banked surface cross-section
                            var surfLen = 7;
                            var cx = 0, cy = 2;
                            var sx0 = viz.toScreen(cx - surfLen * cosA, cy - surfLen * sinA);
                            var sx1 = viz.toScreen(cx + surfLen * cosA, cy + surfLen * sinA);

                            // Bank fill
                            var sBot0 = viz.toScreen(cx - surfLen * cosA, -4);
                            var sBot1 = viz.toScreen(cx + surfLen * cosA, -4);
                            ctx.fillStyle = '#1a1a3a';
                            ctx.beginPath();
                            ctx.moveTo(sx0[0], sx0[1]);
                            ctx.lineTo(sx1[0], sx1[1]);
                            ctx.lineTo(sBot1[0], sBot1[1]);
                            ctx.lineTo(sBot0[0], sBot0[1]);
                            ctx.closePath();
                            ctx.fill();

                            // Bank surface
                            ctx.save();
                            ctx.shadowColor = viz.colors.teal;
                            ctx.shadowBlur = 6;
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.moveTo(sx0[0], sx0[1]);
                            ctx.lineTo(sx1[0], sx1[1]);
                            ctx.stroke();
                            ctx.restore();

                            // Angle arc
                            var arcCenter = viz.toScreen(cx + surfLen * cosA, cy + surfLen * sinA);
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.arc(sx1[0], sx1[1], 30, Math.PI, Math.PI + rad);
                            ctx.stroke();
                            viz.screenText(bankAngle + '\u00b0', sx1[0] - 42, sx1[1] - 8, viz.colors.yellow, 11);

                            // Car on the bank
                            var carDist = 1.5;
                            var carX = cx + carDist * cosA;
                            var carY = cy + carDist * sinA;
                            var carS = viz.toScreen(carX, carY);

                            // Car body (rotated rectangle)
                            ctx.save();
                            ctx.translate(carS[0], carS[1]);
                            ctx.rotate(-rad);
                            var safe = Math.abs(frictionNeeded) <= maxFric;
                            var carGlow = safe ? viz.colors.blue : viz.colors.red;
                            ctx.shadowColor = carGlow;
                            ctx.shadowBlur = 16;
                            var cGrad = ctx.createLinearGradient(-25, -12, 25, -12);
                            cGrad.addColorStop(0, safe ? '#1a4a7a' : '#7a1a1a');
                            cGrad.addColorStop(0.5, safe ? '#2980b9' : '#c0392b');
                            cGrad.addColorStop(1, safe ? '#1a4a7a' : '#7a1a1a');
                            ctx.fillStyle = cGrad;
                            // Car body
                            ctx.fillRect(-25, -18, 50, 16);
                            // Car roof
                            ctx.fillStyle = safe ? '#1e6fa5' : '#a93226';
                            ctx.fillRect(-12, -28, 24, 12);
                            // Wheels
                            ctx.fillStyle = '#333';
                            ctx.beginPath(); ctx.arc(-18, -1, 6, 0, Math.PI * 2); ctx.fill();
                            ctx.beginPath(); ctx.arc(18, -1, 6, 0, Math.PI * 2); ctx.fill();
                            ctx.restore();

                            // Force vectors from car center
                            var fvScale = 3;

                            // Weight (straight down)
                            viz.drawVector(carX, carY, 0, -m * g * fvScale / 10, viz.colors.orange, 'mg', 2, 9);

                            // Normal force (perpendicular to surface, pointing away)
                            var nMag = N * fvScale / 10;
                            viz.drawVector(carX, carY, -nMag * sinA, nMag * cosA, viz.colors.teal, 'N', 2, 9);

                            // Friction (along slope)
                            if (Math.abs(frictionNeeded) > 0.3) {
                                var fMag = frictionNeeded * fvScale / 10;
                                // Friction along slope: positive = up slope
                                viz.drawVector(carX, carY, -fMag * cosA, -fMag * sinA, viz.colors.red, 'f', 2, 9);
                            }

                            // Centripetal direction indicator
                            // The centripetal acceleration points toward the center = to the LEFT in our cross-section
                            var centLen = aCent * fvScale / 10;
                            viz.drawVector(carX + 3, carY + 2, -centLen, 0, viz.colors.green, 'a_c', 2, 8);

                            // Top-down circular view (small inset)
                            var insetX = viz.width - 100;
                            var insetY = 90;
                            var insetR = 50;
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.arc(insetX, insetY, insetR, 0, Math.PI * 2);
                            ctx.stroke();
                            viz.screenText('Top view', insetX, insetY - insetR - 10, viz.colors.text, 10);
                            // Car dot
                            var cdx = insetX + insetR * 0.75 * Math.cos(carAngle);
                            var cdy = insetY + insetR * 0.75 * Math.sin(carAngle);
                            ctx.save();
                            ctx.shadowColor = carGlow;
                            ctx.shadowBlur = 10;
                            ctx.fillStyle = carGlow;
                            ctx.beginPath();
                            ctx.arc(cdx, cdy, 5, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.restore();
                            // Trail in top view
                            ctx.strokeStyle = carGlow + '44';
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(insetX, insetY, insetR * 0.75, carAngle - 1.5, carAngle);
                            ctx.stroke();
                            viz.screenText('r=' + radius + 'm', insetX, insetY, viz.colors.text, 9);

                            // Info panel
                            ctx.fillStyle = '#0c0c20dd';
                            ctx.fillRect(8, 8, 280, 130);
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.strokeRect(8, 8, 280, 130);
                            viz.screenText('v = ' + speed + ' m/s,  v_ideal = ' + vIdeal.toFixed(1) + ' m/s', 148, 24, viz.colors.blue, 11);
                            viz.screenText('Centripetal: v\u00b2/r = ' + aCent.toFixed(2) + ' m/s\u00b2', 148, 42, viz.colors.green, 11);
                            viz.screenText('Friction needed: ' + frictionNeeded.toFixed(2) + ' N/kg', 148, 60, viz.colors.red, 11);
                            viz.screenText('Max friction: \u03bc_s\u00b7N = ' + maxFric.toFixed(2) + ' N/kg', 148, 78, viz.colors.text, 11);
                            viz.screenText(status, 148, 100, statusColor, 12);

                            // Max speed display
                            var tanA = Math.tan(rad);
                            var denom = 1 - muS * tanA;
                            var vMax = denom > 0 ? Math.sqrt(radius * g * (tanA + muS) / denom) : Infinity;
                            var vMaxStr = isFinite(vMax) ? vMax.toFixed(1) + ' m/s' : '\u221e';
                            viz.screenText('v_max = ' + vMaxStr, 148, 122, viz.colors.gold, 12);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A highway exit ramp has radius \\(100\\,\\text{m}\\) and is banked at \\(15^\\circ\\). What is the ideal speed (no friction needed)?',
                    hint: '\\(v = \\sqrt{rg\\tan\\theta}\\).',
                    solution: '\\(v = \\sqrt{100 \\times 9.8 \\times \\tan 15^\\circ} = \\sqrt{100 \\times 9.8 \\times 0.268} = \\sqrt{262.4} \\approx 16.2\\,\\text{m/s} \\approx 58\\,\\text{km/h}\\).'
                },
                {
                    question: 'On the same ramp with \\(\\mu_s = 0.3\\), what is the maximum safe speed?',
                    hint: 'Use \\(v_{\\max} = \\sqrt{rg(\\tan\\theta + \\mu_s)/(1 - \\mu_s\\tan\\theta)}\\).',
                    solution: '\\(v_{\\max} = \\sqrt{100 \\times 9.8 \\times (0.268 + 0.3)/(1 - 0.3 \\times 0.268)} = \\sqrt{980 \\times 0.568/0.920} = \\sqrt{980 \\times 0.617} = \\sqrt{604.7} \\approx 24.6\\,\\text{m/s} \\approx 88.5\\,\\text{km/h}\\). Banking plus friction together allow nearly 50% higher speed than the ideal banking speed alone.'
                },
                {
                    question: 'Why are racetracks banked more steeply than highway ramps?',
                    hint: 'Think about the speeds involved.',
                    solution: 'Racecars travel much faster than highway traffic. A steeper bank angle increases the ideal speed (\\(v = \\sqrt{rg\\tan\\theta}\\)), allowing higher speeds without relying entirely on tire friction. At Daytona International Speedway, the banking is \\(31^\\circ\\) in the turns, allowing cars to travel at over \\(300\\,\\text{km/h}\\). If the track were flat, the tires would need enormous friction coefficients to provide the required centripetal force.'
                }
            ]
        }
    ]
});
})();
