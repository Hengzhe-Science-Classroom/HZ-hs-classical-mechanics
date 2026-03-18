// === Chapter 7: Newton's Second Law — F=ma ===
(function() {
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch07',
    number: 7,
    title: "Newton's Second Law \u2014 F = ma",
    subtitle: 'The quantitative heart of classical mechanics',
    sections: [
        // ===== Section 0: Force equals mass times acceleration =====
        {
            id: 'fma-law',
            title: 'Force Equals Mass Times Acceleration',
            content: `
<h2>The Most Important Equation in Mechanics</h2>

<p>Newton's First Law told us that an object's velocity changes only when a net force acts on it. The Second Law goes much further: it tells us <em>exactly how much</em> the velocity changes.</p>

<div class="env-block theorem">
<strong>Newton's Second Law</strong><br>
The net force on an object equals its mass times its acceleration:
\\[\\vec{F}_{\\text{net}} = m\\vec{a}\\]
Equivalently, the acceleration of an object is the net force divided by its mass:
\\[\\vec{a} = \\frac{\\vec{F}_{\\text{net}}}{m}\\]
</div>

<p>This single equation is the engine that drives all of classical mechanics. Every problem about motion, from a falling apple to a rocket launch, comes down to identifying the forces, summing them, and dividing by the mass.</p>

<h3>Unpacking the Equation</h3>

<p>There are three quantities in \\(F = ma\\), and understanding each one is essential:</p>

<ul>
<li><strong>\\(\\vec{F}_{\\text{net}}\\)</strong> is the <em>net</em> (total, resultant) force. If multiple forces act on an object, you must add them as vectors first. Only the vector sum determines the acceleration.</li>
<li><strong>\\(m\\)</strong> is the mass of the object, measured in kilograms (kg). Mass is a scalar; it measures how much the object resists acceleration (its <em>inertia</em>). More mass means the same force produces less acceleration.</li>
<li><strong>\\(\\vec{a}\\)</strong> is the acceleration, measured in \\(\\text{m/s}^2\\). It is a vector, pointing in the same direction as the net force.</li>
</ul>

<div class="env-block remark">
<strong>Units</strong><br>
From \\(F = ma\\), we see that \\(1\\,\\text{N} = 1\\,\\text{kg}\\cdot\\text{m/s}^2\\). One newton is the force needed to accelerate a 1 kg object at \\(1\\,\\text{m/s}^2\\).
</div>

<h3>The Direction Matters</h3>

<p>Because \\(\\vec{F} = m\\vec{a}\\) is a vector equation, the acceleration is always in the direction of the net force. If you push a box to the right, it accelerates to the right. If gravity pulls it down, it accelerates down. If two forces act at an angle, the acceleration points along their vector sum.</p>

<p>In component form, the Second Law splits into independent equations along each axis:</p>

\\[F_{\\text{net},x} = ma_x, \\qquad F_{\\text{net},y} = ma_y\\]

<p>This is why free-body diagrams and coordinate systems are so powerful: you resolve every force into components, sum them along each axis separately, and solve for acceleration along each axis independently.</p>

<div class="env-block intuition">
<strong>Why \\(F = ma\\) and not \\(F = mv\\)?</strong><br>
Aristotle believed that force was proportional to velocity: push harder, move faster. This seems right for pushing a box across a floor (friction is hiding the truth). But Newton realized that force is proportional to the <em>rate of change</em> of velocity, not velocity itself. A ball in space, once pushed, keeps moving forever (First Law). You only need force to <em>change</em> the motion, not to sustain it.
</div>

<div class="viz-placeholder" data-viz="ch07-fma-sandbox"></div>
`,
            visualizations: [
                {
                    id: 'ch07-fma-sandbox',
                    title: 'F = ma Interactive Sandbox',
                    description: 'Drag the force arrow to apply force on the block. Adjust mass with the slider. Watch real-time acceleration, velocity, and position graphs.',
                    setup: function(container, controls) {
                        // Main canvas
                        var viz = new VizEngine(container, { height: 320, originX: 80, originY: 240, scale: 30 });

                        // Mini graph canvases
                        var graphDiv = document.createElement('div');
                        graphDiv.style.cssText = 'display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;';
                        container.appendChild(graphDiv);

                        function makeGraph(label) {
                            var wrap = document.createElement('div');
                            wrap.style.cssText = 'flex:1;min-width:160px;';
                            var gViz = new VizEngine(wrap, { width: 200, height: 130, originX: 35, originY: 100, scale: 14 });
                            graphDiv.appendChild(wrap);
                            return gViz;
                        }
                        var gA = makeGraph('a(t)');
                        var gV = makeGraph('v(t)');
                        var gX = makeGraph('x(t)');

                        // State
                        var mass = 2.0;
                        var forceX = 3.0;
                        var vel = 0;
                        var pos = 0;
                        var time = 0;
                        var running = false;
                        var historyA = [];
                        var historyV = [];
                        var historyX = [];
                        var trail = [];

                        // Controls
                        var massSlider = VizEngine.createSlider(controls, 'Mass (kg)', 0.5, 10, mass, 0.5, function(v) {
                            mass = v;
                            blockSize = 0.3 + mass * 0.12;
                        });
                        var forceSlider = VizEngine.createSlider(controls, 'Force (N)', -15, 15, forceX, 0.5, function(v) {
                            forceX = v;
                        });
                        var resetBtn = VizEngine.createButton(controls, 'Reset', function() {
                            vel = 0; pos = 0; time = 0;
                            historyA = []; historyV = []; historyX = [];
                            trail = [];
                            running = false;
                            playBtn.textContent = 'Play';
                        });
                        var playBtn = VizEngine.createButton(controls, 'Play', function() {
                            running = !running;
                            playBtn.textContent = running ? 'Pause' : 'Play';
                        });

                        var blockSize = 0.3 + mass * 0.12;
                        var dt = 1 / 60;

                        function drawBlock(v, bx, by, sz, m) {
                            var ctx = v.ctx;
                            var s = v.toScreen(bx, by);
                            var hw = sz * v.scale;
                            var hh = sz * v.scale * 0.7;
                            // Glow
                            ctx.save();
                            ctx.shadowColor = v.colors.cyan;
                            ctx.shadowBlur = 18;
                            var grad = ctx.createLinearGradient(s[0] - hw, s[1] - hh, s[0] + hw, s[1] + hh);
                            grad.addColorStop(0, '#1a5276');
                            grad.addColorStop(0.5, '#2e86c1');
                            grad.addColorStop(1, '#1a5276');
                            ctx.fillStyle = grad;
                            ctx.fillRect(s[0] - hw, s[1] - hh, hw * 2, hh * 2);
                            ctx.strokeStyle = v.colors.cyan;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(s[0] - hw, s[1] - hh, hw * 2, hh * 2);
                            ctx.restore();
                            // Mass label
                            v.screenText(m.toFixed(1) + ' kg', s[0], s[1], v.colors.white, 12);
                        }

                        function drawMiniGraph(gv, history, color, labelY, maxVal) {
                            gv.clear();
                            gv.ctx.fillStyle = '#0a0a18';
                            gv.ctx.fillRect(0, 0, gv.width, gv.height);
                            // axes
                            gv.ctx.strokeStyle = gv.colors.axis;
                            gv.ctx.lineWidth = 1;
                            gv.ctx.beginPath();
                            gv.ctx.moveTo(gv.originX, 5);
                            gv.ctx.lineTo(gv.originX, gv.height - 5);
                            gv.ctx.stroke();
                            gv.ctx.beginPath();
                            gv.ctx.moveTo(gv.originX, gv.originY);
                            gv.ctx.lineTo(gv.width - 5, gv.originY);
                            gv.ctx.stroke();
                            // label
                            gv.screenText(labelY, 14, 12, color, 11, 'center', 'top');
                            gv.screenText('t', gv.width - 12, gv.originY + 12, gv.colors.text, 10);
                            // data
                            if (history.length < 2) return;
                            var mv = maxVal || 1;
                            for (var i = 0; i < history.length; i++) {
                                var absv = Math.abs(history[i][1]);
                                if (absv > mv) mv = absv;
                            }
                            mv = Math.max(mv, 0.5) * 1.2;
                            var tRange = Math.max(history[history.length - 1][0] - history[0][0], 3);
                            var t0 = history[0][0];
                            gv.ctx.strokeStyle = color;
                            gv.ctx.lineWidth = 2;
                            gv.ctx.beginPath();
                            for (var j = 0; j < history.length; j++) {
                                var px = gv.originX + ((history[j][0] - t0) / tRange) * (gv.width - gv.originX - 10);
                                var py = gv.originY - (history[j][1] / mv) * (gv.originY - 10);
                                if (j === 0) gv.ctx.moveTo(px, py);
                                else gv.ctx.lineTo(px, py);
                            }
                            gv.ctx.stroke();
                            // current value
                            if (history.length > 0) {
                                var last = history[history.length - 1][1];
                                gv.screenText(last.toFixed(2), gv.width - 30, 12, color, 11);
                            }
                        }

                        viz.animate(function(t) {
                            if (running) {
                                var accel = forceX / mass;
                                vel += accel * dt;
                                pos += vel * dt;
                                time += dt;
                                // wrap position
                                if (pos > 12) { pos = -4; trail = []; }
                                if (pos < -5) { pos = 11; trail = []; }
                                trail.push([pos, 0.5]);
                                if (trail.length > 120) trail.shift();

                                if (historyA.length === 0 || time - historyA[historyA.length - 1][0] > 0.05) {
                                    historyA.push([time, accel]);
                                    historyV.push([time, vel]);
                                    historyX.push([time, pos]);
                                    if (historyA.length > 300) { historyA.shift(); historyV.shift(); historyX.shift(); }
                                }
                            }

                            // Main viz
                            viz.clear();
                            viz.drawGround(0, viz.colors.text);

                            // Trail
                            if (trail.length > 1) viz.drawTrail(trail, viz.colors.teal, 0.4);

                            blockSize = 0.3 + mass * 0.12;
                            drawBlock(viz, pos, 0.5 + blockSize * 0.7, blockSize, mass);

                            // Force arrow
                            var fScale = forceX / 10;
                            if (Math.abs(forceX) > 0.1) {
                                viz.drawVector(pos, 0.5 + blockSize * 0.7, fScale * 3, 0, viz.colors.orange, 'F=' + forceX.toFixed(1) + 'N', 3, 12);
                            }
                            // Acceleration arrow
                            var accel = forceX / mass;
                            if (Math.abs(accel) > 0.05) {
                                viz.drawVector(pos, 0.5 + blockSize * 0.7 + blockSize + 0.3, (accel / 8) * 3, 0, viz.colors.green, 'a=' + accel.toFixed(2) + ' m/s\u00b2', 2, 10);
                            }

                            // Info text
                            viz.screenText('v = ' + vel.toFixed(2) + ' m/s', viz.width - 100, 20, viz.colors.teal, 13, 'left');
                            viz.screenText('x = ' + pos.toFixed(2) + ' m', viz.width - 100, 38, viz.colors.blue, 13, 'left');
                            viz.screenText('a = ' + (forceX / mass).toFixed(2) + ' m/s\u00b2', viz.width - 100, 56, viz.colors.green, 13, 'left');
                            viz.screenText('F = ma \u2192 ' + forceX.toFixed(1) + ' = ' + mass.toFixed(1) + ' \u00d7 ' + (forceX / mass).toFixed(2), 20, 20, viz.colors.gold, 13, 'left');

                            // Mini graphs
                            drawMiniGraph(gA, historyA, viz.colors.green, 'a(t)', 5);
                            drawMiniGraph(gV, historyV, viz.colors.teal, 'v(t)', 5);
                            drawMiniGraph(gX, historyX, viz.colors.blue, 'x(t)', 10);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A \\(5\\,\\text{kg}\\) box is pushed with a horizontal force of \\(20\\,\\text{N}\\) on a frictionless surface. What is its acceleration?',
                    hint: 'Use \\(a = F/m\\) directly.',
                    solution: '\\(a = F/m = 20/5 = 4\\,\\text{m/s}^2\\).'
                },
                {
                    question: 'An object accelerates at \\(3\\,\\text{m/s}^2\\) when a \\(12\\,\\text{N}\\) net force acts on it. What is its mass?',
                    hint: 'Rearrange \\(F = ma\\) to solve for \\(m\\).',
                    solution: '\\(m = F/a = 12/3 = 4\\,\\text{kg}\\).'
                }
            ]
        },

        // ===== Section 1: The experiment =====
        {
            id: 'the-experiment',
            title: 'The Experiment',
            content: `
<h2>How Do We Know \\(F = ma\\)?</h2>

<p>Newton's Second Law is not something you prove mathematically; it is a law of nature confirmed by experiment. The classic experiment uses an air track (to eliminate friction) and a pulley with hanging weights (to provide a known, constant force).</p>

<h3>The Setup</h3>

<p>A cart of mass \\(M\\) sits on a frictionless track. A light string runs from the cart, over a frictionless pulley at the edge of the table, down to a small hanging mass \\(m\\). Gravity pulls the hanging mass down with force \\(mg\\), and the string transmits this force to the cart.</p>

<div class="env-block example">
<strong>Predicting the acceleration</strong><br>
The net external force on the whole system (cart + hanging mass) is \\(mg\\) (the weight of the hanging mass; the normal force and the cart's weight cancel). The total mass being accelerated is \\(M + m\\) (both the cart and the hanging mass accelerate together). By \\(F = ma\\):<br>
\\[a = \\frac{mg}{M + m}\\]
</div>

<p>To verify \\(F = ma\\), we do two kinds of experiments:</p>

<h3>Experiment 1: Vary the Force (keep mass constant)</h3>

<p>Keep the total mass \\(M + m\\) constant, but shift mass from the cart to the hanger. This increases the driving force \\(mg\\) without changing the total mass. You find that acceleration is proportional to force: double the force, double the acceleration.</p>

<h3>Experiment 2: Vary the Mass (keep force constant)</h3>

<p>Keep the hanging mass \\(m\\) the same, but add mass to the cart. The driving force stays the same, but the total mass increases. You find that acceleration is inversely proportional to mass: double the total mass, halve the acceleration.</p>

<div class="env-block remark">
<strong>Both results together</strong><br>
"Acceleration is proportional to force and inversely proportional to mass" is precisely \\(a = F/m\\), confirming Newton's Second Law.
</div>

<h3>Why the Whole System?</h3>

<p>A common mistake is to say "the force on the cart is \\(mg\\), and the cart has mass \\(M\\), so \\(a = mg/M\\)." This is wrong because it ignores the fact that the hanging mass also accelerates. The string connects them; they move together as one system. The correct approach treats both objects as a single system with total mass \\(M + m\\).</p>

<div class="env-block warning">
<strong>Common Error</strong><br>
Never forget the hanging mass when computing \\(a\\). The force \\(mg\\) accelerates <em>both</em> masses, not just the cart. The correct formula is \\(a = mg/(M + m)\\), not \\(a = mg/M\\).
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'A \\(2\\,\\text{kg}\\) cart on a frictionless track is connected by a string over a pulley to a \\(0.5\\,\\text{kg}\\) hanging mass. Find the acceleration of the system and the tension in the string. Take \\(g = 9.8\\,\\text{m/s}^2\\).',
                    hint: 'For the system: \\(a = mg/(M+m)\\). For tension: apply \\(F = ma\\) to either the cart or the hanging mass separately.',
                    solution: 'System acceleration: \\(a = 0.5 \\times 9.8 / (2 + 0.5) = 4.9/2.5 = 1.96\\,\\text{m/s}^2\\). Tension from the cart: \\(T = Ma = 2 \\times 1.96 = 3.92\\,\\text{N}\\). Check with the hanging mass: \\(mg - T = ma \\Rightarrow 4.9 - T = 0.5 \\times 1.96 = 0.98\\), so \\(T = 3.92\\,\\text{N}\\). Consistent.'
                },
                {
                    question: 'If you double the hanging mass from \\(0.5\\,\\text{kg}\\) to \\(1.0\\,\\text{kg}\\) (keeping the cart at \\(2\\,\\text{kg}\\)), does the acceleration double?',
                    hint: 'Compute the new \\(a\\) and compare. The total mass also changes.',
                    solution: 'New \\(a = 1.0 \\times 9.8 / (2 + 1) = 9.8/3 = 3.27\\,\\text{m/s}^2\\). The old \\(a\\) was \\(1.96\\,\\text{m/s}^2\\). The ratio is \\(3.27/1.96 \\approx 1.67\\), which is less than 2. The acceleration does not double because the total mass also increased (from \\(2.5\\) to \\(3.0\\,\\text{kg}\\)). The force doubled, but the mass increased by a factor of \\(3/2.5 = 1.2\\), so acceleration increased by \\(2/1.2 \\approx 1.67\\).'
                }
            ]
        },

        // ===== Section 2: Connected objects =====
        {
            id: 'connected-objects',
            title: 'Connected Objects',
            content: `
<h2>Systems of Objects Moving Together</h2>

<p>In many problems, two or more objects are connected by a rope, rod, or are in contact. If the connection is rigid (or the rope is inextensible), the objects share the same acceleration. We can treat them as a single system or analyze each object individually.</p>

<h3>Method 1: The System Approach</h3>

<p>Treat all connected objects as one big system. Add up all the external forces on the system. The internal forces (tension in the rope, contact forces between objects) cancel in pairs (Newton's Third Law). The total mass is the sum of all individual masses.</p>

\\[a = \\frac{F_{\\text{external, net}}}{m_1 + m_2 + \\cdots}\\]

<h3>Method 2: Individual Object Analysis</h3>

<p>Draw a free-body diagram for each object separately. Apply \\(F = ma\\) to each one. The internal forces (tension, contact force) now appear as unknowns, and you solve a system of equations.</p>

<div class="env-block example">
<strong>Two blocks pushed together</strong><br>
A force \\(F\\) pushes on block 1 (mass \\(m_1\\)), which pushes on block 2 (mass \\(m_2\\)). Both rest on a frictionless surface.<br><br>
<strong>System approach:</strong> \\(a = F/(m_1 + m_2)\\).<br><br>
<strong>Individual analysis:</strong><br>
Block 1: \\(F - N = m_1 a\\) (where \\(N\\) is the contact force from block 2)<br>
Block 2: \\(N = m_2 a\\)<br>
From block 2: \\(N = m_2 \\cdot F/(m_1 + m_2)\\).
</div>

<p>The system approach is faster for finding acceleration. The individual approach is needed when you want internal forces (tension, contact force).</p>

<div class="env-block warning">
<strong>When does this fail?</strong><br>
Connected-object analysis assumes all objects have the <em>same acceleration</em>. This fails if the rope is stretchy, if objects can separate, or if a pulley changes the direction of motion (then you must be careful about signs).
</div>

<div class="viz-placeholder" data-viz="ch07-connected-blocks"></div>
`,
            visualizations: [
                {
                    id: 'ch07-connected-blocks',
                    title: 'Connected Blocks on a Surface',
                    description: 'Adjust the applied force and masses. See the acceleration and the internal contact force between the blocks.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { height: 280, originX: 60, originY: 200, scale: 25 });

                        var F = 10;
                        var m1 = 3;
                        var m2 = 2;
                        var running = false;
                        var pos = 0;
                        var vel = 0;
                        var time = 0;

                        VizEngine.createSlider(controls, 'F (N)', 1, 30, F, 1, function(v) { F = v; });
                        VizEngine.createSlider(controls, 'm\u2081 (kg)', 1, 10, m1, 0.5, function(v) { m1 = v; });
                        VizEngine.createSlider(controls, 'm\u2082 (kg)', 1, 10, m2, 0.5, function(v) { m2 = v; });
                        var playBtn = VizEngine.createButton(controls, 'Play', function() { running = !running; playBtn.textContent = running ? 'Pause' : 'Play'; });
                        VizEngine.createButton(controls, 'Reset', function() { running = false; pos = 0; vel = 0; time = 0; playBtn.textContent = 'Play'; });

                        var dt = 1 / 60;

                        viz.animate(function() {
                            var accel = F / (m1 + m2);
                            var contactN = m2 * accel;

                            if (running) {
                                vel += accel * dt;
                                pos += vel * dt;
                                time += dt;
                                if (pos > 14) { pos = -2; vel = 0; }
                            }

                            viz.clear();
                            viz.drawGround(0, viz.colors.text);

                            // Block sizes
                            var s1 = 0.5 + m1 * 0.08;
                            var s2 = 0.5 + m2 * 0.08;
                            var h1 = s1 * 0.7;
                            var h2 = s2 * 0.7;

                            // Block 1
                            var ctx = viz.ctx;
                            var b1x = pos;
                            var b2x = pos + s1 + s2;
                            var b1s = viz.toScreen(b1x, h1);
                            var b2s = viz.toScreen(b2x, h2);

                            // Block 1 glow + fill
                            ctx.save();
                            ctx.shadowColor = viz.colors.blue;
                            ctx.shadowBlur = 16;
                            var g1 = ctx.createLinearGradient(b1s[0] - s1 * viz.scale, b1s[1], b1s[0] + s1 * viz.scale, b1s[1]);
                            g1.addColorStop(0, '#1a4a7a');
                            g1.addColorStop(0.5, '#2980b9');
                            g1.addColorStop(1, '#1a4a7a');
                            ctx.fillStyle = g1;
                            ctx.fillRect(b1s[0] - s1 * viz.scale, b1s[1] - h1 * viz.scale, s1 * 2 * viz.scale, h1 * 2 * viz.scale);
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(b1s[0] - s1 * viz.scale, b1s[1] - h1 * viz.scale, s1 * 2 * viz.scale, h1 * 2 * viz.scale);
                            ctx.restore();
                            viz.screenText('m\u2081=' + m1.toFixed(1), b1s[0], b1s[1], viz.colors.white, 11);

                            // Block 2 glow + fill
                            ctx.save();
                            ctx.shadowColor = viz.colors.purple;
                            ctx.shadowBlur = 16;
                            var g2 = ctx.createLinearGradient(b2s[0] - s2 * viz.scale, b2s[1], b2s[0] + s2 * viz.scale, b2s[1]);
                            g2.addColorStop(0, '#5b2c6f');
                            g2.addColorStop(0.5, '#8e44ad');
                            g2.addColorStop(1, '#5b2c6f');
                            ctx.fillStyle = g2;
                            ctx.fillRect(b2s[0] - s2 * viz.scale, b2s[1] - h2 * viz.scale, s2 * 2 * viz.scale, h2 * 2 * viz.scale);
                            ctx.strokeStyle = viz.colors.purple;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(b2s[0] - s2 * viz.scale, b2s[1] - h2 * viz.scale, s2 * 2 * viz.scale, h2 * 2 * viz.scale);
                            ctx.restore();
                            viz.screenText('m\u2082=' + m2.toFixed(1), b2s[0], b2s[1], viz.colors.white, 11);

                            // Force arrow on block 1
                            var fScale = F / 15;
                            viz.drawVector(b1x - s1, h1, -fScale * 2, 0, viz.colors.orange, '', 3, 12);
                            // We draw it pushing to the right, so arrow starts left
                            viz.drawVector(b1x - s1 - 0.3, h1, fScale * 2 + 0.3, 0, viz.colors.orange, 'F=' + F.toFixed(0) + 'N', 3, 12);

                            // Contact force arrows
                            if (contactN > 0.1) {
                                var cScale = contactN / 15;
                                // N on block 2 (pushed right)
                                viz.drawVector(b2x - s2, h2 + 0.5, cScale * 1.5, 0, viz.colors.teal, 'N=' + contactN.toFixed(1) + 'N', 2, 9);
                            }

                            // Acceleration arrow (above)
                            viz.drawVector(pos + s1, h1 * 2 + 1.0, accel / 5, 0, viz.colors.green, 'a=' + accel.toFixed(2) + ' m/s\u00b2', 2.5, 10);

                            // Info
                            viz.screenText('System: a = F/(m\u2081+m\u2082) = ' + F.toFixed(0) + '/' + (m1 + m2).toFixed(1) + ' = ' + accel.toFixed(2) + ' m/s\u00b2', 10, 20, viz.colors.gold, 12, 'left');
                            viz.screenText('Contact force: N = m\u2082\u00b7a = ' + m2.toFixed(1) + '\u00d7' + accel.toFixed(2) + ' = ' + contactN.toFixed(1) + ' N', 10, 38, viz.colors.teal, 12, 'left');
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Three blocks (\\(m_1 = 1\\,\\text{kg}\\), \\(m_2 = 2\\,\\text{kg}\\), \\(m_3 = 3\\,\\text{kg}\\)) are in contact on a frictionless surface. A force \\(F = 12\\,\\text{N}\\) pushes on \\(m_1\\). Find the acceleration and the contact force between \\(m_2\\) and \\(m_3\\).',
                    hint: 'System acceleration: \\(a = 12/6 = 2\\,\\text{m/s}^2\\). For the contact force between \\(m_2\\) and \\(m_3\\), consider what force is needed to accelerate \\(m_3\\) alone.',
                    solution: '\\(a = 12/(1+2+3) = 2\\,\\text{m/s}^2\\). The contact force between \\(m_2\\) and \\(m_3\\) must accelerate \\(m_3\\): \\(N_{23} = m_3 \\cdot a = 3 \\times 2 = 6\\,\\text{N}\\). Check: the contact force between \\(m_1\\) and \\(m_2\\) must accelerate \\(m_2 + m_3\\): \\(N_{12} = (2+3) \\times 2 = 10\\,\\text{N}\\). For \\(m_1\\): \\(F - N_{12} = m_1 a \\Rightarrow 12 - 10 = 2\\). Correct.'
                }
            ]
        },

        // ===== Section 3: Atwood machine =====
        {
            id: 'atwood-machine',
            title: 'Atwood Machine',
            content: `
<h2>The Classic Pulley Problem</h2>

<p>The <strong>Atwood machine</strong> is one of the most elegant demonstrations in physics: two masses connected by a light string over a frictionless, massless pulley. It was invented by George Atwood in 1784 to accurately measure the acceleration due to gravity.</p>

<h3>Setting Up the Problem</h3>

<p>Let the two masses be \\(m_1\\) and \\(m_2\\), with \\(m_1 > m_2\\). Both hang vertically. When released, \\(m_1\\) descends and \\(m_2\\) ascends, connected by the string. Both have the same magnitude of acceleration \\(a\\), and the tension \\(T\\) in the string is the same on both sides (massless string, frictionless pulley).</p>

<div class="env-block theorem">
<strong>Atwood Machine Formulas</strong><br>
\\[a = \\frac{(m_1 - m_2)\\,g}{m_1 + m_2}, \\qquad T = \\frac{2m_1 m_2\\,g}{m_1 + m_2}\\]
</div>

<h3>Derivation</h3>

<p>Apply \\(F = ma\\) to each mass separately. Define "positive" as the direction of motion (down for \\(m_1\\), up for \\(m_2\\)).</p>

<p><strong>For \\(m_1\\) (going down):</strong> \\(m_1 g - T = m_1 a\\)</p>
<p><strong>For \\(m_2\\) (going up):</strong> \\(T - m_2 g = m_2 a\\)</p>

<p>Add the two equations: \\(m_1 g - m_2 g = (m_1 + m_2) a\\), giving \\(a = (m_1 - m_2)g/(m_1 + m_2)\\). Substitute back to find \\(T\\).</p>

<div class="env-block intuition">
<strong>Limiting cases</strong><br>
<ul>
<li>If \\(m_1 = m_2\\): \\(a = 0\\), \\(T = mg\\). No motion, tension equals weight. Obvious.</li>
<li>If \\(m_2 = 0\\): \\(a = g\\), \\(T = 0\\). The heavy mass falls freely. String is slack.</li>
<li>If \\(m_1 \\gg m_2\\): \\(a \\approx g\\). The heavy mass dominates and nearly free-falls.</li>
<li>If \\(m_1\\) is only slightly larger: \\(a \\approx 0\\). A "slow-motion" version of free fall, which is exactly why Atwood built the machine: to measure \\(g\\) at slow, measurable speeds.</li>
</ul>
</div>

<div class="viz-placeholder" data-viz="ch07-atwood"></div>
`,
            visualizations: [
                {
                    id: 'ch07-atwood',
                    title: 'Atwood Machine Simulation',
                    description: 'Adjust the two masses and watch the system accelerate. Observe real-time tension, acceleration, and velocity.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { height: 400, originX: 300, originY: 50, scale: 40 });
                        var g = 9.8;
                        var m1 = 5;
                        var m2 = 3;
                        var running = false;
                        var y1 = 0;   // displacement of m1 from start (positive = down)
                        var vel = 0;
                        var time = 0;

                        VizEngine.createSlider(controls, 'm\u2081 (kg)', 1, 15, m1, 0.5, function(v) { m1 = v; });
                        VizEngine.createSlider(controls, 'm\u2082 (kg)', 1, 15, m2, 0.5, function(v) { m2 = v; });
                        var playBtn = VizEngine.createButton(controls, 'Play', function() { running = !running; playBtn.textContent = running ? 'Pause' : 'Play'; });
                        VizEngine.createButton(controls, 'Reset', function() { running = false; y1 = 0; vel = 0; time = 0; playBtn.textContent = 'Play'; });

                        var dt = 1 / 60;
                        var pulleyX = viz.width / 2;
                        var pulleyY = 45;
                        var pulleyR = 18;
                        var ropeLen = 250;
                        var leftX = pulleyX - 80;
                        var rightX = pulleyX + 80;

                        viz.animate(function(t) {
                            var accel = (m1 - m2) * g / (m1 + m2);
                            var tension = 2 * m1 * m2 * g / (m1 + m2);

                            if (running) {
                                vel += accel * dt;
                                y1 += vel * dt;
                                time += dt;
                                // clamp
                                if (y1 > 4.5) { y1 = 4.5; vel = 0; running = false; playBtn.textContent = 'Play'; }
                                if (y1 < -4.5) { y1 = -4.5; vel = 0; running = false; playBtn.textContent = 'Play'; }
                            }

                            viz.clear();
                            var ctx = viz.ctx;

                            // Pulley
                            ctx.save();
                            ctx.shadowColor = viz.colors.gold;
                            ctx.shadowBlur = 12;
                            ctx.strokeStyle = viz.colors.gold;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.arc(pulleyX, pulleyY, pulleyR, 0, Math.PI * 2);
                            ctx.stroke();
                            ctx.fillStyle = '#1a1a40';
                            ctx.fill();
                            ctx.restore();
                            // Pulley axle
                            ctx.fillStyle = viz.colors.gold;
                            ctx.beginPath();
                            ctx.arc(pulleyX, pulleyY, 4, 0, Math.PI * 2);
                            ctx.fill();
                            // Support
                            ctx.strokeStyle = viz.colors.text;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(pulleyX, pulleyY - pulleyR);
                            ctx.lineTo(pulleyX, 10);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(pulleyX - 40, 10);
                            ctx.lineTo(pulleyX + 40, 10);
                            ctx.stroke();

                            // Rope + masses positions
                            var m1CenterY = pulleyY + pulleyR + ropeLen / 2 + y1 * 30;
                            var m2CenterY = pulleyY + pulleyR + ropeLen / 2 - y1 * 30;
                            m1CenterY = VizEngine.clamp(m1CenterY, pulleyY + pulleyR + 20, viz.height - 30);
                            m2CenterY = VizEngine.clamp(m2CenterY, pulleyY + pulleyR + 20, viz.height - 30);

                            // Ropes
                            ctx.strokeStyle = viz.colors.text;
                            ctx.lineWidth = 2;
                            // Left rope
                            ctx.beginPath();
                            ctx.moveTo(leftX, m1CenterY - 20);
                            ctx.lineTo(leftX, pulleyY + pulleyR);
                            ctx.stroke();
                            // Arc over pulley
                            ctx.beginPath();
                            ctx.arc(pulleyX, pulleyY, pulleyR, Math.PI, 0, false);
                            ctx.stroke();
                            // Right rope
                            ctx.beginPath();
                            ctx.moveTo(rightX, pulleyY + pulleyR);
                            ctx.lineTo(rightX, m2CenterY - 20);
                            ctx.stroke();

                            // Mass 1 (left, heavier by default)
                            var ms1 = 15 + m1 * 2.5;
                            ctx.save();
                            ctx.shadowColor = viz.colors.red;
                            ctx.shadowBlur = 14;
                            var grad1 = ctx.createRadialGradient(leftX, m1CenterY, ms1 * 0.2, leftX, m1CenterY, ms1);
                            grad1.addColorStop(0, '#e74c3c');
                            grad1.addColorStop(1, '#922b21');
                            ctx.fillStyle = grad1;
                            ctx.beginPath();
                            ctx.arc(leftX, m1CenterY, ms1, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.restore();
                            viz.screenText('m\u2081=' + m1.toFixed(1), leftX, m1CenterY, viz.colors.white, 11);

                            // Mass 2 (right, lighter by default)
                            var ms2 = 15 + m2 * 2.5;
                            ctx.save();
                            ctx.shadowColor = viz.colors.blue;
                            ctx.shadowBlur = 14;
                            var grad2 = ctx.createRadialGradient(rightX, m2CenterY, ms2 * 0.2, rightX, m2CenterY, ms2);
                            grad2.addColorStop(0, '#3498db');
                            grad2.addColorStop(1, '#1a5276');
                            ctx.fillStyle = grad2;
                            ctx.beginPath();
                            ctx.arc(rightX, m2CenterY, ms2, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.restore();
                            viz.screenText('m\u2082=' + m2.toFixed(1), rightX, m2CenterY, viz.colors.white, 11);

                            // Tension vectors (pointing up along rope)
                            var tScale = tension / (30);
                            // On m1: tension pulls UP
                            ctx.save();
                            ctx.shadowColor = viz.colors.teal;
                            ctx.shadowBlur = 8;
                            var ty1 = m1CenterY - ms1 - 5;
                            var tLen = tScale * 60;
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            ctx.moveTo(leftX, ty1);
                            ctx.lineTo(leftX, ty1 - tLen);
                            ctx.stroke();
                            // arrowhead
                            ctx.fillStyle = viz.colors.teal;
                            ctx.beginPath();
                            ctx.moveTo(leftX, ty1 - tLen);
                            ctx.lineTo(leftX - 6, ty1 - tLen + 10);
                            ctx.lineTo(leftX + 6, ty1 - tLen + 10);
                            ctx.closePath();
                            ctx.fill();
                            ctx.restore();
                            viz.screenText('T', leftX - 18, ty1 - tLen / 2, viz.colors.teal, 12);

                            // On m2: tension pulls UP
                            ctx.save();
                            ctx.shadowColor = viz.colors.teal;
                            ctx.shadowBlur = 8;
                            var ty2 = m2CenterY - ms2 - 5;
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            ctx.moveTo(rightX, ty2);
                            ctx.lineTo(rightX, ty2 - tLen);
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.teal;
                            ctx.beginPath();
                            ctx.moveTo(rightX, ty2 - tLen);
                            ctx.lineTo(rightX - 6, ty2 - tLen + 10);
                            ctx.lineTo(rightX + 6, ty2 - tLen + 10);
                            ctx.closePath();
                            ctx.fill();
                            ctx.restore();
                            viz.screenText('T', rightX + 18, ty2 - tLen / 2, viz.colors.teal, 12);

                            // Weight vectors (pointing down)
                            var w1Len = (m1 * g / 30) * 60;
                            var w2Len = (m2 * g / 30) * 60;
                            // m1 weight
                            var wy1 = m1CenterY + ms1 + 5;
                            ctx.save();
                            ctx.shadowColor = viz.colors.orange;
                            ctx.shadowBlur = 6;
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(leftX, wy1);
                            ctx.lineTo(leftX, wy1 + w1Len);
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath();
                            ctx.moveTo(leftX, wy1 + w1Len);
                            ctx.lineTo(leftX - 5, wy1 + w1Len - 8);
                            ctx.lineTo(leftX + 5, wy1 + w1Len - 8);
                            ctx.closePath();
                            ctx.fill();
                            ctx.restore();

                            // m2 weight
                            var wy2 = m2CenterY + ms2 + 5;
                            ctx.save();
                            ctx.shadowColor = viz.colors.orange;
                            ctx.shadowBlur = 6;
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(rightX, wy2);
                            ctx.lineTo(rightX, wy2 + w2Len);
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath();
                            ctx.moveTo(rightX, wy2 + w2Len);
                            ctx.lineTo(rightX - 5, wy2 + w2Len - 8);
                            ctx.lineTo(rightX + 5, wy2 + w2Len - 8);
                            ctx.closePath();
                            ctx.fill();
                            ctx.restore();

                            // Info panel
                            ctx.fillStyle = '#0c0c20cc';
                            ctx.fillRect(10, viz.height - 90, 230, 80);
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.strokeRect(10, viz.height - 90, 230, 80);
                            viz.screenText('a = ' + accel.toFixed(2) + ' m/s\u00b2', 125, viz.height - 72, viz.colors.green, 13);
                            viz.screenText('T = ' + tension.toFixed(1) + ' N', 125, viz.height - 54, viz.colors.teal, 13);
                            viz.screenText('v = ' + vel.toFixed(2) + ' m/s', 125, viz.height - 36, viz.colors.cyan, 13);
                            viz.screenText('t = ' + time.toFixed(1) + ' s', 125, viz.height - 18, viz.colors.text, 12);

                            // Formula display
                            viz.screenText('a = (m\u2081\u2212m\u2082)g / (m\u2081+m\u2082)', viz.width / 2, viz.height - 8, viz.colors.gold, 11);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'In an Atwood machine with \\(m_1 = 8\\,\\text{kg}\\) and \\(m_2 = 6\\,\\text{kg}\\), find the acceleration and tension. Use \\(g = 10\\,\\text{m/s}^2\\).',
                    hint: 'Use the formulas directly: \\(a = (m_1 - m_2)g/(m_1 + m_2)\\) and \\(T = 2m_1 m_2 g/(m_1 + m_2)\\).',
                    solution: '\\(a = (8-6) \\times 10 / (8+6) = 20/14 \\approx 1.43\\,\\text{m/s}^2\\). \\(T = 2 \\times 8 \\times 6 \\times 10 / 14 = 960/14 \\approx 68.6\\,\\text{N}\\). Note that the tension is between the weights of the two masses: \\(m_2 g = 60\\,\\text{N} < T < m_1 g = 80\\,\\text{N}\\). This always holds.'
                },
                {
                    question: 'Why is the tension in the Atwood machine always between \\(m_2 g\\) and \\(m_1 g\\) (assuming \\(m_1 > m_2\\))?',
                    hint: 'Think about what would happen to each mass if the tension were outside this range.',
                    solution: 'For \\(m_1\\): \\(m_1 g - T = m_1 a > 0\\), so \\(T < m_1 g\\). The tension must be less than the heavy weight, otherwise the heavy mass would accelerate upward. For \\(m_2\\): \\(T - m_2 g = m_2 a > 0\\), so \\(T > m_2 g\\). The tension must exceed the light weight, otherwise the light mass would fall. Therefore \\(m_2 g < T < m_1 g\\).'
                }
            ]
        },

        // ===== Section 4: Elevator problems =====
        {
            id: 'elevator-problems',
            title: 'Elevator Problems',
            content: `
<h2>Apparent Weight in an Accelerating Frame</h2>

<p>Elevator problems are among the most famous applications of Newton's Second Law. You stand on a bathroom scale inside an elevator. The scale reads your <strong>apparent weight</strong>, which is the normal force \\(N\\) that the scale pushes up on you.</p>

<h3>Analysis</h3>

<p>You have mass \\(m\\). Two forces act on you: gravity \\(mg\\) downward, and the normal force \\(N\\) upward. Applying \\(F = ma\\) in the vertical direction (taking up as positive):</p>

\\[N - mg = ma\\]
\\[N = m(g + a)\\]

<p>Here \\(a\\) is the elevator's acceleration (positive = upward, negative = downward).</p>

<div class="env-block theorem">
<strong>Apparent Weight in an Elevator</strong><br>
\\[N = m(g + a)\\]
where \\(a > 0\\) means the elevator accelerates upward, \\(a < 0\\) means it accelerates downward.
</div>

<h3>Five Cases</h3>

<table style="width:100%;border-collapse:collapse;margin:1em 0;">
<tr style="border-bottom:1px solid #30363d;">
<th style="text-align:left;padding:8px;color:#58a6ff;">Situation</th>
<th style="text-align:left;padding:8px;color:#58a6ff;">Acceleration</th>
<th style="text-align:left;padding:8px;color:#58a6ff;">Scale Reading</th>
<th style="text-align:left;padding:8px;color:#58a6ff;">You Feel</th>
</tr>
<tr style="border-bottom:1px solid #1a1a40;">
<td style="padding:8px;">At rest or constant velocity</td>
<td style="padding:8px;">\\(a = 0\\)</td>
<td style="padding:8px;">\\(N = mg\\)</td>
<td style="padding:8px;">Normal</td>
</tr>
<tr style="border-bottom:1px solid #1a1a40;">
<td style="padding:8px;">Accelerating up</td>
<td style="padding:8px;">\\(a > 0\\)</td>
<td style="padding:8px;">\\(N > mg\\)</td>
<td style="padding:8px;">Heavier</td>
</tr>
<tr style="border-bottom:1px solid #1a1a40;">
<td style="padding:8px;">Accelerating down</td>
<td style="padding:8px;">\\(a < 0\\)</td>
<td style="padding:8px;">\\(N < mg\\)</td>
<td style="padding:8px;">Lighter</td>
</tr>
<tr style="border-bottom:1px solid #1a1a40;">
<td style="padding:8px;">Free fall</td>
<td style="padding:8px;">\\(a = -g\\)</td>
<td style="padding:8px;">\\(N = 0\\)</td>
<td style="padding:8px;">Weightless!</td>
</tr>
<tr>
<td style="padding:8px;">\\(a < -g\\) (impossible in a normal elevator)</td>
<td style="padding:8px;">\\(a < -g\\)</td>
<td style="padding:8px;">\\(N < 0\\) (need to be strapped in)</td>
<td style="padding:8px;">Pulled to ceiling</td>
</tr>
</table>

<div class="env-block intuition">
<strong>Why does accelerating up make you feel heavier?</strong><br>
When the elevator accelerates upward, the floor must push you up harder than gravity pulls you down. The extra push is what accelerates you. Your body senses this extra normal force as "extra weight." In free fall, the floor does not push at all, so you feel weightless, even though gravity still acts on you.
</div>

<div class="viz-placeholder" data-viz="ch07-elevator"></div>
`,
            visualizations: [
                {
                    id: 'ch07-elevator',
                    title: 'Elevator Scale Simulation',
                    description: 'Adjust the elevator acceleration and see the scale reading change. The person inside feels heavier or lighter.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { height: 400, originX: 300, originY: 200, scale: 30 });

                        var m = 70; // person mass
                        var elevA = 0; // elevator acceleration (+ is up)
                        var g = 9.8;
                        var elevPos = 0;
                        var elevVel = 0;
                        var phase = 'rest'; // rest, accel_up, constant, accel_down, rest2
                        var phaseTime = 0;
                        var running = false;

                        VizEngine.createSlider(controls, 'Mass (kg)', 40, 120, m, 5, function(v) { m = v; });
                        VizEngine.createSlider(controls, 'Accel (m/s\u00b2)', -9.8, 9.8, elevA, 0.5, function(v) { elevA = v; });

                        var dt = 1 / 60;

                        viz.animate(function(t) {
                            var N = m * (g + elevA);
                            if (N < 0) N = 0;

                            viz.clear();
                            var ctx = viz.ctx;

                            // Draw building background
                            var elevW = 180;
                            var elevH = 300;
                            var elevLeft = viz.width / 2 - elevW / 2;
                            var elevTop = 40;

                            // Shaft
                            ctx.fillStyle = '#0e0e24';
                            ctx.fillRect(elevLeft - 10, elevTop - 10, elevW + 20, elevH + 20);
                            ctx.strokeStyle = '#2a2a55';
                            ctx.lineWidth = 2;
                            ctx.strokeRect(elevLeft - 10, elevTop - 10, elevW + 20, elevH + 20);

                            // Elevator cabin
                            ctx.save();
                            ctx.shadowColor = viz.colors.blue;
                            ctx.shadowBlur = 10;
                            ctx.fillStyle = '#141430';
                            ctx.fillRect(elevLeft, elevTop, elevW, elevH);
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(elevLeft, elevTop, elevW, elevH);
                            ctx.restore();

                            // Floor of elevator
                            var floorY = elevTop + elevH - 15;
                            ctx.fillStyle = '#2a2a4a';
                            ctx.fillRect(elevLeft + 5, floorY, elevW - 10, 10);

                            // Person (simple stick figure with round head)
                            var personX = viz.width / 2;
                            var personBottom = floorY;
                            var personH = 100;
                            var headR = 14;

                            // Glow behind person based on apparent weight
                            var glowColor = elevA > 0.5 ? viz.colors.red : (elevA < -0.5 ? viz.colors.cyan : viz.colors.green);
                            ctx.save();
                            ctx.shadowColor = glowColor;
                            ctx.shadowBlur = 20;

                            // Head
                            ctx.fillStyle = glowColor;
                            ctx.beginPath();
                            ctx.arc(personX, personBottom - personH + headR, headR, 0, Math.PI * 2);
                            ctx.fill();

                            // Body
                            ctx.strokeStyle = glowColor;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.moveTo(personX, personBottom - personH + headR * 2);
                            ctx.lineTo(personX, personBottom - 35);
                            ctx.stroke();

                            // Arms
                            ctx.beginPath();
                            ctx.moveTo(personX - 22, personBottom - personH + 45);
                            ctx.lineTo(personX, personBottom - personH + 35);
                            ctx.lineTo(personX + 22, personBottom - personH + 45);
                            ctx.stroke();

                            // Legs
                            ctx.beginPath();
                            ctx.moveTo(personX - 18, personBottom);
                            ctx.lineTo(personX, personBottom - 35);
                            ctx.lineTo(personX + 18, personBottom);
                            ctx.stroke();
                            ctx.restore();

                            // Scale under feet
                            ctx.fillStyle = '#3a3a6a';
                            ctx.fillRect(personX - 25, personBottom, 50, 8);
                            ctx.strokeStyle = viz.colors.gold;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(personX - 25, personBottom, 50, 8);

                            // Scale readout
                            ctx.fillStyle = '#0a0a20';
                            ctx.fillRect(personX + 35, personBottom - 30, 90, 50);
                            ctx.strokeStyle = viz.colors.gold;
                            ctx.lineWidth = 1.5;
                            ctx.strokeRect(personX + 35, personBottom - 30, 90, 50);
                            var displayN = N;
                            var displayW = displayN / g; // apparent weight in kg
                            viz.screenText(displayN.toFixed(0) + ' N', personX + 80, personBottom - 15, viz.colors.gold, 14);
                            viz.screenText(displayW.toFixed(1) + ' kg', personX + 80, personBottom + 5, viz.colors.text, 10);

                            // Force arrows
                            // Weight (down)
                            var wArrowLen = m * g / 20;
                            ctx.save();
                            ctx.shadowColor = viz.colors.orange;
                            ctx.shadowBlur = 6;
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2.5;
                            var wStartY = personBottom - personH / 2;
                            ctx.beginPath();
                            ctx.moveTo(personX - 35, wStartY);
                            ctx.lineTo(personX - 35, wStartY + wArrowLen);
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath();
                            ctx.moveTo(personX - 35, wStartY + wArrowLen);
                            ctx.lineTo(personX - 41, wStartY + wArrowLen - 8);
                            ctx.lineTo(personX - 29, wStartY + wArrowLen - 8);
                            ctx.closePath();
                            ctx.fill();
                            ctx.restore();
                            viz.screenText('mg', personX - 55, wStartY + wArrowLen / 2, viz.colors.orange, 11);

                            // Normal force (up)
                            var nArrowLen = N / 20;
                            if (nArrowLen > 1) {
                                ctx.save();
                                ctx.shadowColor = viz.colors.teal;
                                ctx.shadowBlur = 6;
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 2.5;
                                var nStartY = personBottom;
                                ctx.beginPath();
                                ctx.moveTo(personX + 35, nStartY);
                                ctx.lineTo(personX + 35, nStartY - nArrowLen);
                                ctx.stroke();
                                ctx.fillStyle = viz.colors.teal;
                                ctx.beginPath();
                                ctx.moveTo(personX + 35, nStartY - nArrowLen);
                                ctx.lineTo(personX + 29, nStartY - nArrowLen + 8);
                                ctx.lineTo(personX + 41, nStartY - nArrowLen + 8);
                                ctx.closePath();
                                ctx.fill();
                                ctx.restore();
                                viz.screenText('N', personX + 55, nStartY - nArrowLen / 2, viz.colors.teal, 11);
                            }

                            // Acceleration indicator
                            if (Math.abs(elevA) > 0.1) {
                                var aDir = elevA > 0 ? -1 : 1;
                                var aLen = Math.abs(elevA) * 4;
                                ctx.save();
                                ctx.shadowColor = viz.colors.green;
                                ctx.shadowBlur = 8;
                                ctx.strokeStyle = viz.colors.green;
                                ctx.lineWidth = 3;
                                var aX = elevLeft - 30;
                                var aMidY = elevTop + elevH / 2;
                                ctx.beginPath();
                                ctx.moveTo(aX, aMidY);
                                ctx.lineTo(aX, aMidY + aDir * aLen);
                                ctx.stroke();
                                ctx.fillStyle = viz.colors.green;
                                ctx.beginPath();
                                ctx.moveTo(aX, aMidY + aDir * aLen);
                                ctx.lineTo(aX - 6, aMidY + aDir * aLen - aDir * 10);
                                ctx.lineTo(aX + 6, aMidY + aDir * aLen - aDir * 10);
                                ctx.closePath();
                                ctx.fill();
                                ctx.restore();
                                viz.screenText('a', aX - 3, aMidY + aDir * aLen + aDir * 14, viz.colors.green, 12);
                            }

                            // Info panel
                            ctx.fillStyle = '#0c0c20dd';
                            ctx.fillRect(10, 10, 220, 100);
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.strokeRect(10, 10, 220, 100);
                            viz.screenText('N = m(g + a)', 120, 28, viz.colors.gold, 13);
                            viz.screenText('= ' + m.toFixed(0) + '(' + g.toFixed(1) + ' + (' + elevA.toFixed(1) + '))', 120, 48, viz.colors.text, 11);
                            viz.screenText('= ' + N.toFixed(1) + ' N', 120, 66, viz.colors.white, 14);

                            // Status
                            var status = 'Normal';
                            var sColor = viz.colors.green;
                            if (elevA > 0.5) { status = 'Feels heavier'; sColor = viz.colors.red; }
                            else if (elevA < -0.5 && N > 0.5) { status = 'Feels lighter'; sColor = viz.colors.cyan; }
                            else if (N < 0.5) { status = 'Weightless!'; sColor = viz.colors.pink; }
                            viz.screenText(status, 120, 90, sColor, 13);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A \\(60\\,\\text{kg}\\) person stands on a scale in an elevator accelerating upward at \\(2\\,\\text{m/s}^2\\). What does the scale read? (Use \\(g = 10\\,\\text{m/s}^2\\).)',
                    hint: '\\(N = m(g + a)\\).',
                    solution: '\\(N = 60(10 + 2) = 60 \\times 12 = 720\\,\\text{N}\\). This is \\(72\\,\\text{kg}\\) in "weight" terms. The person feels \\(20\\%\\) heavier.'
                },
                {
                    question: 'The same person is in an elevator accelerating downward at \\(5\\,\\text{m/s}^2\\). What does the scale read?',
                    hint: 'Downward acceleration means \\(a = -5\\).',
                    solution: '\\(N = 60(10 - 5) = 60 \\times 5 = 300\\,\\text{N}\\), which corresponds to \\(30\\,\\text{kg}\\). The person feels half as heavy.'
                },
                {
                    question: 'At what acceleration does the scale read zero? What physical situation does this correspond to?',
                    hint: 'Set \\(N = 0\\) in the formula.',
                    solution: '\\(N = m(g + a) = 0 \\Rightarrow a = -g = -9.8\\,\\text{m/s}^2\\). This means the elevator is in free fall, accelerating downward at \\(g\\). The person (and everything inside) is weightless, just like astronauts in orbit, who are also in continuous free fall.'
                }
            ]
        }
    ]
});
})();
