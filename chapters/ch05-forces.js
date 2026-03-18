// === Chapter 5: Forces — Gravity, Springs, Friction ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch05',
    number: 5,
    title: 'Forces — Gravity, Springs, Friction',
    subtitle: 'The fundamental interactions that govern everyday motion',
    sections: [
        // ======================== Section 1 ========================
        {
            id: 'what-is-a-force',
            title: 'What Is a Force?',
            content: `
<h2>What Is a Force?</h2>

<div class="env-block env-intuition">
<div class="env-header">Push, Pull, and Everything in Between</div>
<div class="env-body">
<p>A <strong>force</strong> is an interaction that, when unopposed, changes the motion of an object. You experience forces constantly: gravity pulling you down, the floor pushing you up, friction keeping your shoes from slipping. Forces are the cause of acceleration, and understanding them is the key to understanding <em>why</em> things move the way they do.</p>
</div>
</div>

<div class="env-block env-definition">
<div class="env-header">Definition 5.1 — Force</div>
<div class="env-body">
<p>A <strong>force</strong> is a vector quantity that represents a push or pull on an object. Its SI unit is the <strong>newton</strong> (N), where \\(1\\text{ N} = 1\\text{ kg} \\cdot \\text{m/s}^2\\).</p>
<p>Forces are vectors: they have both <strong>magnitude</strong> (how strong) and <strong>direction</strong> (which way).</p>
</div>
</div>

<h3>Contact Forces vs. Field Forces</h3>

<p>Forces fall into two broad categories:</p>
<ul>
<li><strong>Contact forces</strong> require physical touching: normal force, friction, tension, applied force, spring force.</li>
<li><strong>Field forces</strong> act at a distance through a field: gravity, electromagnetism, nuclear forces.</li>
</ul>

<h3>Free-Body Diagrams</h3>

<p>The single most important tool for analyzing forces is the <strong>free-body diagram</strong> (FBD). In an FBD, you isolate one object and draw all forces acting <em>on</em> it as vectors originating from the object's centre.</p>

<div class="env-block env-warning">
<div class="env-header">Common Mistakes in Free-Body Diagrams</div>
<div class="env-body">
<p>1. Do not include forces the object exerts <em>on other things</em> (those belong in the other object's FBD).<br>
2. Do not invent forces in the direction of motion ("the force of velocity" is not a thing).<br>
3. Do not forget the normal force when an object touches a surface.</p>
</div>
</div>

<div class="env-block env-example">
<div class="env-header">Example 5.1</div>
<div class="env-body">
<p>A book sits on a table. What forces act on the book?</p>
<p><strong>Solution.</strong> Two forces: (1) Weight \\(\\vec{W} = m\\vec{g}\\) downward, (2) Normal force \\(\\vec{N}\\) upward from the table. Since the book is in equilibrium, \\(N = mg\\).</p>
</div>
</div>

<div class="env-block env-example">
<div class="env-header">Example 5.2</div>
<div class="env-body">
<p>You push a crate across the floor at constant velocity. Draw the FBD.</p>
<p><strong>Solution.</strong> Four forces: (1) Weight \\(mg\\) downward, (2) Normal force \\(N\\) upward, (3) Applied force \\(F\\) forward, (4) Kinetic friction \\(f_k\\) backward. At constant velocity, \\(F = f_k\\) and \\(N = mg\\).</p>
</div>
</div>
`,
            exercises: [
                {
                    question: 'A ball is thrown upward and is at the peak of its flight. List all forces acting on it (ignore air resistance).',
                    hint: 'At the peak, the velocity is zero, but is the acceleration zero?',
                    solution: 'Only <strong>one</strong> force acts: gravity (weight \\(mg\\)) downward. Just because the velocity is momentarily zero does not mean there is no force. The ball is decelerating on the way up and accelerating on the way down, all due to gravity.'
                },
                {
                    question: 'A picture hangs from a nail by two strings that make equal angles \\(\\theta\\) with the horizontal. Draw the FBD of the picture and express the tension in terms of the weight \\(mg\\).',
                    hint: 'The vertical components of the two tensions must balance the weight.',
                    solution: 'Each string has tension \\(T\\). The vertical components: \\(2T\\sin\\theta = mg\\), so \\(T = mg/(2\\sin\\theta)\\). At \\(\\theta = 30°\\), \\(T = mg\\), which equals the full weight of the picture per string.'
                }
            ],
            visualizations: []
        },
        // ======================== Section 2 ========================
        {
            id: 'gravity-near-earth',
            title: 'Gravity Near Earth\'s Surface',
            content: `
<h2>Gravity Near Earth's Surface</h2>

<p>Near the surface of the Earth, the gravitational force on a mass \\(m\\) is approximately constant:</p>

<div class="env-block env-definition">
<div class="env-header">Definition 5.2 — Weight</div>
<div class="env-body">
\\[\\vec{W} = m\\vec{g}\\]
<p>where \\(g \\approx 9.8\\) m/s\\(^2\\) near Earth's surface, directed downward. The weight of an object is the gravitational force on it.</p>
</div>
</div>

<div class="env-block env-remark">
<div class="env-header">Weight vs. Mass</div>
<div class="env-body">
<p><strong>Mass</strong> (\\(m\\), in kg) is an intrinsic property, the same everywhere in the universe. <strong>Weight</strong> (\\(W = mg\\), in N) depends on the local gravitational field. You weigh about 1/6 as much on the Moon, but your mass is unchanged.</p>
</div>
</div>

<h3>Apparent Weight</h3>

<p>Your <strong>apparent weight</strong> is the normal force you feel (what a scale reads). In an accelerating elevator:</p>
<ul>
<li>Accelerating <strong>upward</strong>: \\(N = m(g + a)\\), you feel heavier.</li>
<li>Accelerating <strong>downward</strong>: \\(N = m(g - a)\\), you feel lighter.</li>
<li>Free fall (\\(a = g\\)): \\(N = 0\\), weightlessness!</li>
</ul>

<div class="env-block env-example">
<div class="env-header">Example 5.3</div>
<div class="env-body">
<p>A 70 kg person stands in an elevator accelerating upward at 2 m/s\\(^2\\). What does the scale read?</p>
<p><strong>Solution.</strong> \\(N = m(g + a) = 70(9.8 + 2) = 70 \\times 11.8 = 826\\) N. The person's "weight" reads about 84 kg on the scale.</p>
</div>
</div>

<div class="env-block env-example">
<div class="env-header">Example 5.4</div>
<div class="env-body">
<p>The same person in an elevator cable that snaps: \\(a = g = 9.8\\) m/s\\(^2\\) downward.</p>
<p><strong>Solution.</strong> \\(N = m(g - g) = 0\\). The scale reads zero. This is free fall, the same "weightlessness" astronauts experience in orbit.</p>
</div>
</div>
`,
            exercises: [
                {
                    question: 'A 50 kg student stands on a scale in an elevator decelerating (slowing down while going up) at 3 m/s\\(^2\\). What does the scale read?',
                    hint: 'Decelerating while going up means the acceleration is downward (\\(a\\) is negative).',
                    solution: 'The acceleration is downward, so \\(N = m(g - a) = 50(9.8 - 3) = 50 \\times 6.8 = 340\\) N. The scale reads about 34.7 kg.'
                },
                {
                    question: 'At what downward acceleration does the scale read exactly half your true weight?',
                    hint: 'Set \\(N = mg/2\\) and solve for \\(a\\).',
                    solution: '\\(m(g - a) = mg/2\\) gives \\(a = g/2 = 4.9\\) m/s\\(^2\\).'
                }
            ],
            visualizations: []
        },
        // ======================== Section 3 ========================
        {
            id: 'springs-hooke',
            title: 'Springs and Hooke\'s Law',
            content: `
<h2>Springs and Hooke's Law</h2>

<div class="env-block env-intuition">
<div class="env-header">The Restoring Force</div>
<div class="env-body">
<p>Stretch a spring and it pulls back. Compress it and it pushes out. Springs always try to return to their natural (equilibrium) length. This restoring behavior is remarkably simple for small displacements: the force is proportional to how far you have displaced the spring from equilibrium.</p>
</div>
</div>

<div class="env-block env-theorem">
<div class="env-header">Hooke's Law</div>
<div class="env-body">
\\[F = -kx\\]
<p>where \\(k\\) is the <strong>spring constant</strong> (in N/m, a measure of stiffness) and \\(x\\) is the displacement from equilibrium. The negative sign means the force opposes the displacement (it is a <strong>restoring</strong> force).</p>
</div>
</div>

<p>The spring constant \\(k\\) tells you how stiff the spring is: a car suspension spring might have \\(k \\approx 50{,}000\\) N/m, while a Slinky has \\(k \\approx 1\\) N/m.</p>

<h3>Elastic Potential Energy</h3>

<p>A stretched or compressed spring stores energy:</p>
\\[PE_{\\text{spring}} = \\frac{1}{2}kx^2.\\]

<p>This energy is available to do work when the spring is released, such as launching a projectile.</p>

<h3>Mass-Spring Oscillation</h3>

<p>Attach a mass \\(m\\) to a spring on a frictionless surface and displace it. Newton's second law gives:</p>
\\[ma = -kx \\quad \\Rightarrow \\quad a = -\\frac{k}{m}x.\\]

<p>This is <strong>simple harmonic motion</strong> (SHM), the acceleration is proportional to displacement and directed opposite. The solution is</p>
\\[x(t) = A\\cos(\\omega t + \\phi), \\quad \\text{where } \\omega = \\sqrt{\\frac{k}{m}}.\\]

<p>The period is \\(T = 2\\pi/\\omega = 2\\pi\\sqrt{m/k}\\). Heavier masses oscillate slower; stiffer springs oscillate faster.</p>

<div class="viz-placeholder" data-viz="spring-oscillator-viz"></div>

<div class="env-block env-example">
<div class="env-header">Example 5.5</div>
<div class="env-body">
<p>A spring with \\(k = 200\\) N/m is compressed by 0.1 m. What force does it exert? How much energy is stored?</p>
<p><strong>Solution.</strong> \\(F = kx = 200 \\times 0.1 = 20\\) N (pushing outward). Energy: \\(PE = \\frac{1}{2}(200)(0.01) = 1\\) J.</p>
</div>
</div>

<div class="env-block env-example">
<div class="env-header">Example 5.6</div>
<div class="env-body">
<p>A 0.5 kg mass on a spring (\\(k = 50\\) N/m) is pulled 0.08 m from equilibrium and released. Find the period and maximum speed.</p>
<p><strong>Solution.</strong> \\(\\omega = \\sqrt{k/m} = \\sqrt{100} = 10\\) rad/s. \\(T = 2\\pi/10 \\approx 0.628\\) s. Maximum speed: \\(v_{\\max} = A\\omega = 0.08 \\times 10 = 0.8\\) m/s.</p>
</div>
</div>
`,
            exercises: [
                {
                    question: 'A spring stretches 0.04 m when a 2 kg mass is hung from it. Find the spring constant \\(k\\).',
                    hint: 'At equilibrium, the spring force balances gravity: \\(kx = mg\\).',
                    solution: '\\(k = mg/x = 2 \\times 9.8 / 0.04 = 490\\) N/m.'
                },
                {
                    question: 'Two springs with constants \\(k_1 = 100\\) N/m and \\(k_2 = 200\\) N/m are connected in parallel (side by side). What is the effective spring constant? What if they are connected in series (end to end)?',
                    hint: 'Parallel: same displacement, forces add. Series: same force, displacements add.',
                    solution: 'Parallel: \\(k_{\\text{eff}} = k_1 + k_2 = 300\\) N/m. Series: \\(1/k_{\\text{eff}} = 1/k_1 + 1/k_2 = 1/100 + 1/200 = 3/200\\), so \\(k_{\\text{eff}} = 200/3 \\approx 66.7\\) N/m.'
                },
                {
                    question: 'In the mass-spring system of Example 5.6, at what displacement is the speed half of its maximum?',
                    hint: 'Use energy conservation: \\(\\frac{1}{2}kA^2 = \\frac{1}{2}kx^2 + \\frac{1}{2}mv^2\\). Set \\(v = v_{\\max}/2\\).',
                    solution: 'From energy: \\(A^2 = x^2 + v^2/\\omega^2\\). With \\(v = v_{\\max}/2 = A\\omega/2\\), we get \\(A^2 = x^2 + A^2/4\\), so \\(x^2 = 3A^2/4\\) and \\(x = A\\sqrt{3}/2 \\approx 0.069\\) m.'
                }
            ],
            visualizations: [
                {
                    id: 'spring-oscillator-viz',
                    title: 'Spring-Mass Oscillator with Energy Bars',
                    description: 'A mass oscillates on a spring. Watch KE (orange) and PE (blue) trade off while total energy (green) stays constant. Drag the mass to set amplitude.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 40, originX: 220, originY: 200 });
                        var params = { k: 50, m: 1.0, A: 3.0 };
                        var t0 = null;
                        var xHist = [];

                        function draw(timestamp) {
                            if (t0 === null) t0 = timestamp;
                            var t = (timestamp - t0) / 1000;

                            var omega = Math.sqrt(params.k / params.m);
                            var x = params.A * Math.cos(omega * t);
                            var v = -params.A * omega * Math.sin(omega * t);

                            var ke = 0.5 * params.m * v * v;
                            var pe = 0.5 * params.k * x * x;
                            var total = 0.5 * params.k * params.A * params.A;

                            viz.clear();

                            var ctx = viz.ctx;

                            // Ground/wall
                            var wallX = -5;
                            var wallSx = viz.toScreen(wallX, 0)[0];
                            ctx.fillStyle = viz.colors.grid;
                            ctx.fillRect(wallSx - 10, 0, 10, viz.height);
                            ctx.strokeStyle = viz.colors.text;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(wallSx, viz.toScreen(0, 3)[1]);
                            ctx.lineTo(wallSx, viz.toScreen(0, -3)[1]);
                            ctx.stroke();

                            // Equilibrium line
                            var eqSx = viz.toScreen(0, 0)[0];
                            ctx.strokeStyle = viz.colors.text + '44';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            ctx.moveTo(eqSx, viz.toScreen(0, 2)[1]);
                            ctx.lineTo(eqSx, viz.toScreen(0, -2)[1]);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            viz.drawText('x=0', 0, -2.3, viz.colors.text, 11);

                            // Spring
                            viz.drawSpring(wallX, 0, x, 0, 12, 15, viz.colors.teal, 2);

                            // Mass block
                            var bw = 1.2, bh = 1.2;
                            var bsx = viz.toScreen(x - bw / 2, bh / 2);
                            var bsw = bw * viz.scale;
                            var bsh = bh * viz.scale;
                            ctx.save();
                            ctx.shadowColor = viz.colors.cyan;
                            ctx.shadowBlur = 15;
                            ctx.fillStyle = viz.colors.cyan + 'cc';
                            ctx.fillRect(bsx[0], bsx[1], bsw, bsh);
                            ctx.restore();
                            ctx.strokeStyle = viz.colors.cyan;
                            ctx.lineWidth = 1.5;
                            ctx.strokeRect(bsx[0], bsx[1], bsw, bsh);
                            viz.drawText('m', x, 0, viz.colors.white, 14);

                            // Force vector
                            var F = -params.k * x;
                            var fScale = 0.004;
                            if (Math.abs(F) > 0.5) {
                                viz.drawVector(x, 0, F * fScale, 0, viz.colors.red, 'F', 2.5, 10);
                            }

                            // Velocity arrow on the block
                            if (Math.abs(v) > 0.2) {
                                viz.drawVector(x, -1.5, v * 0.15, 0, viz.colors.green, 'v', 2, 8);
                            }

                            // Displacement label
                            if (Math.abs(x) > 0.1) {
                                viz.drawSegment(0, -2.8, x, -2.8, viz.colors.orange, 1.5);
                                viz.drawText('x=' + x.toFixed(2), x / 2, -3.2, viz.colors.orange, 11);
                            }

                            // Energy bars
                            viz.drawEnergyBars(viz.width - 120, viz.height - 30, 25, 120, ke, pe, total);

                            // x-t plot (mini)
                            xHist.push(x);
                            if (xHist.length > 200) xHist.shift();
                            var plotX = 15, plotY = viz.height - 130, plotW = 160, plotH = 100;
                            ctx.fillStyle = viz.colors.bg + 'dd';
                            ctx.fillRect(plotX, plotY, plotW, plotH);
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.strokeRect(plotX, plotY, plotW, plotH);
                            // Centre line
                            ctx.strokeStyle = viz.colors.text + '44';
                            ctx.lineWidth = 0.5;
                            ctx.beginPath();
                            ctx.moveTo(plotX, plotY + plotH / 2);
                            ctx.lineTo(plotX + plotW, plotY + plotH / 2);
                            ctx.stroke();
                            // Data
                            ctx.strokeStyle = viz.colors.cyan;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            for (var i = 0; i < xHist.length; i++) {
                                var px = plotX + (i / 200) * plotW;
                                var py = plotY + plotH / 2 - (xHist[i] / (params.A * 1.2)) * (plotH / 2);
                                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            viz.screenText('x(t)', plotX + plotW / 2, plotY - 8, viz.colors.cyan, 11, 'center');

                            // Info
                            viz.screenText('k = ' + params.k.toFixed(0) + ' N/m', 15, 20, viz.colors.teal, 13, 'left');
                            viz.screenText('m = ' + params.m.toFixed(1) + ' kg', 15, 38, viz.colors.white, 13, 'left');
                            viz.screenText('T = ' + (2 * Math.PI / omega).toFixed(2) + ' s', 15, 56, viz.colors.yellow, 13, 'left');
                            viz.screenText('A = ' + params.A.toFixed(1), 15, 74, viz.colors.orange, 13, 'left');
                        }

                        viz.animate(draw);

                        VizEngine.createSlider(controls, 'k (N/m)', 10, 200, params.k, 10, function(v) { params.k = v; xHist = []; t0 = null; });
                        VizEngine.createSlider(controls, 'Mass (kg)', 0.5, 5, params.m, 0.5, function(v) { params.m = v; xHist = []; t0 = null; });
                        VizEngine.createSlider(controls, 'Amplitude', 1, 4, params.A, 0.5, function(v) { params.A = v; xHist = []; t0 = null; });

                        return viz;
                    }
                }
            ]
        },
        // ======================== Section 4 ========================
        {
            id: 'friction',
            title: 'Friction: Static vs. Kinetic',
            content: `
<h2>Friction: Static vs. Kinetic</h2>

<div class="env-block env-intuition">
<div class="env-header">The Force That Resists Sliding</div>
<div class="env-body">
<p>Try pushing a heavy box across the floor. At first, it does not move no matter how gently you push. Then, past a threshold, it suddenly breaks free and slides, but you still need to push to keep it moving. This everyday experience reveals two regimes of friction: <strong>static</strong> (before sliding) and <strong>kinetic</strong> (during sliding).</p>
</div>
</div>

<div class="env-block env-definition">
<div class="env-header">Definition 5.3 — Static Friction</div>
<div class="env-body">
<p>Static friction \\(f_s\\) prevents surfaces from sliding. It matches the applied force up to a maximum:</p>
\\[f_s \\leq \\mu_s N\\]
<p>where \\(\\mu_s\\) is the <strong>coefficient of static friction</strong> and \\(N\\) is the normal force. Static friction is whatever it needs to be (up to the limit) to prevent motion.</p>
</div>
</div>

<div class="env-block env-definition">
<div class="env-header">Definition 5.4 — Kinetic Friction</div>
<div class="env-body">
<p>Once an object is sliding, kinetic friction opposes the motion with a constant magnitude:</p>
\\[f_k = \\mu_k N\\]
<p>where \\(\\mu_k\\) is the <strong>coefficient of kinetic friction</strong>. Typically \\(\\mu_k < \\mu_s\\) (it takes more force to start sliding than to keep sliding).</p>
</div>
</div>

<div class="viz-placeholder" data-viz="friction-transition-viz"></div>

<h3>Typical Friction Coefficients</h3>

<table style="width:100%;border-collapse:collapse;margin:16px 0;">
<tr style="border-bottom:1px solid #30363d;">
<td style="padding:8px;color:#8b949e;">Surfaces</td>
<td style="padding:8px;color:#8b949e;">\\(\\mu_s\\)</td>
<td style="padding:8px;color:#8b949e;">\\(\\mu_k\\)</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
<td style="padding:8px;">Rubber on dry concrete</td>
<td style="padding:8px;">0.8</td>
<td style="padding:8px;">0.6</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
<td style="padding:8px;">Wood on wood</td>
<td style="padding:8px;">0.4</td>
<td style="padding:8px;">0.3</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
<td style="padding:8px;">Ice on ice</td>
<td style="padding:8px;">0.1</td>
<td style="padding:8px;">0.03</td>
</tr>
<tr>
<td style="padding:8px;">Steel on steel (lubricated)</td>
<td style="padding:8px;">0.15</td>
<td style="padding:8px;">0.06</td>
</tr>
</table>

<div class="env-block env-example">
<div class="env-header">Example 5.7</div>
<div class="env-body">
<p>A 10 kg box sits on a floor with \\(\\mu_s = 0.5\\) and \\(\\mu_k = 0.3\\). You push horizontally. (a) What is the maximum static friction? (b) Once moving, what force is needed to maintain constant velocity?</p>
<p><strong>Solution.</strong> (a) \\(f_{s,\\max} = \\mu_s N = 0.5 \\times 10 \\times 9.8 = 49\\) N. You must exceed 49 N to start the box moving. (b) Once sliding, \\(f_k = \\mu_k N = 0.3 \\times 98 = 29.4\\) N. Apply exactly 29.4 N for constant velocity.</p>
</div>
</div>
`,
            exercises: [
                {
                    question: 'A 20 kg crate on a floor (\\(\\mu_s = 0.4\\), \\(\\mu_k = 0.25\\)) is pushed with 60 N. Does it move? If so, what is its acceleration?',
                    hint: 'First check if \\(F > f_{s,\\max} = \\mu_s mg\\). If it moves, use \\(F - f_k = ma\\).',
                    solution: '\\(f_{s,\\max} = 0.4 \\times 20 \\times 9.8 = 78.4\\) N. Since 60 < 78.4, the crate does <strong>not</strong> move.'
                },
                {
                    question: 'Now push with 100 N. Does it move? Find the acceleration.',
                    hint: '100 > 78.4, so it moves. Use kinetic friction.',
                    solution: '100 > 78.4, so the crate slides. \\(f_k = 0.25 \\times 196 = 49\\) N. \\(a = (100 - 49)/20 = 2.55\\) m/s\\(^2\\).'
                },
                {
                    question: 'Why is \\(\\mu_k\\) typically less than \\(\\mu_s\\)? Give a physical argument.',
                    hint: 'Think about what happens at the microscopic level when surfaces are in contact.',
                    solution: 'When surfaces are stationary, microscopic bumps (asperities) interlock and settle into each other. It takes extra force to break these bonds. Once sliding, the asperities do not have time to settle, so less force is needed to maintain motion.'
                }
            ],
            visualizations: [
                {
                    id: 'friction-transition-viz',
                    title: 'Static to Kinetic Friction Transition',
                    description: 'Increase the applied force with the slider. The block stays still until you exceed the maximum static friction, then it starts sliding with lower kinetic friction.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 40, originX: 120, originY: 280 });
                        var params = { F: 0, mus: 0.5, muk: 0.3, mass: 10 };
                        var state = { x: 2, v: 0, moving: false, t: 0 };

                        var prevTime = null;

                        function draw(timestamp) {
                            if (prevTime === null) prevTime = timestamp;
                            var dt = Math.min((timestamp - prevTime) / 1000, 0.05);
                            prevTime = timestamp;

                            var mg = params.mass * 9.8;
                            var N = mg;
                            var fsMax = params.mus * N;
                            var fk = params.muk * N;

                            // Physics
                            if (!state.moving) {
                                if (params.F > fsMax) {
                                    state.moving = true;
                                }
                                state.v = 0;
                            }

                            if (state.moving) {
                                var friction = (state.v > 0.01) ? fk : ((params.F > fsMax) ? fk : 0);
                                if (state.v < 0.01 && params.F <= fk) {
                                    state.moving = false;
                                    state.v = 0;
                                } else {
                                    var a = (params.F - friction) / params.mass;
                                    state.v += a * dt;
                                    if (state.v < 0) state.v = 0;
                                    state.x += state.v * dt;
                                }
                            }

                            if (state.x > 12) { state.x = 2; state.v = 0; state.moving = false; }

                            viz.clear();

                            // Ground
                            viz.drawGround(-1.5, viz.colors.text + '88');

                            // Block
                            var ctx = viz.ctx;
                            var bw = 2, bh = 1.5;
                            var bsx = viz.toScreen(state.x - bw / 2, bh - 1.5);
                            var bsw = bw * viz.scale;
                            var bsh = bh * viz.scale;

                            ctx.save();
                            var blockColor = state.moving ? viz.colors.orange : viz.colors.cyan;
                            ctx.shadowColor = blockColor;
                            ctx.shadowBlur = 12;
                            ctx.fillStyle = blockColor + 'bb';
                            ctx.fillRect(bsx[0], bsx[1], bsw, bsh);
                            ctx.restore();
                            ctx.strokeStyle = blockColor;
                            ctx.lineWidth = 1.5;
                            ctx.strokeRect(bsx[0], bsx[1], bsw, bsh);
                            viz.drawText(params.mass + ' kg', state.x, -0.75, viz.colors.white, 12);

                            // Force vectors
                            var fvScale = 0.005;
                            var cy = -0.75;

                            // Applied force
                            if (params.F > 0) {
                                viz.drawVector(state.x - 1.2, cy, params.F * fvScale, 0, viz.colors.green, 'F=' + params.F.toFixed(0) + 'N', 2.5, 10);
                            }

                            // Friction force
                            var actualFriction;
                            if (state.moving) {
                                actualFriction = fk;
                            } else {
                                actualFriction = Math.min(params.F, fsMax);
                            }
                            if (actualFriction > 0.5) {
                                viz.drawVector(state.x + 1.2, cy, -actualFriction * fvScale, 0, viz.colors.red, 'f=' + actualFriction.toFixed(0) + 'N', 2.5, 10);
                            }

                            // Weight and normal
                            var wnScale = 0.005;
                            viz.drawVector(state.x, -1.5 + bh, 0, N * wnScale, viz.colors.teal, 'N', 2, 8);
                            viz.drawVector(state.x, -1.5, 0, -mg * wnScale, viz.colors.yellow, 'W', 2, 8);

                            // Status bar
                            viz.screenText(state.moving ? 'SLIDING (kinetic friction)' : 'STATIC (not moving)', viz.width / 2, 25, state.moving ? viz.colors.orange : viz.colors.cyan, 14, 'center');

                            // Friction graph (mini)
                            var gx = viz.width - 200, gy = 30, gw = 180, gh = 100;
                            ctx.fillStyle = viz.colors.bg + 'dd';
                            ctx.fillRect(gx, gy, gw, gh);
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.strokeRect(gx, gy, gw, gh);

                            // Axes
                            ctx.strokeStyle = viz.colors.text + '66';
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(gx + 25, gy + gh - 15);
                            ctx.lineTo(gx + gw - 5, gy + gh - 15);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(gx + 25, gy + 5);
                            ctx.lineTo(gx + 25, gy + gh - 15);
                            ctx.stroke();

                            // f_s_max line
                            var maxF = fsMax * 1.5;
                            var fsMaxY = gy + gh - 15 - (fsMax / maxF) * (gh - 25);
                            var fkY = gy + gh - 15 - (fk / maxF) * (gh - 25);
                            ctx.strokeStyle = viz.colors.cyan + '66';
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath();
                            ctx.moveTo(gx + 25, fsMaxY);
                            ctx.lineTo(gx + gw - 5, fsMaxY);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('μₛN', gx + 15, fsMaxY, viz.colors.cyan, 9, 'right');

                            ctx.strokeStyle = viz.colors.orange + '66';
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath();
                            ctx.moveTo(gx + 25, fkY);
                            ctx.lineTo(gx + gw - 5, fkY);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('μₖN', gx + 15, fkY, viz.colors.orange, 9, 'right');

                            // Static line (friction = F up to max)
                            var diagEndX = gx + 25 + (fsMax / maxF) * (gw - 35);
                            ctx.strokeStyle = viz.colors.cyan;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(gx + 25, gy + gh - 15);
                            ctx.lineTo(diagEndX, fsMaxY);
                            ctx.stroke();

                            // Kinetic line
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(diagEndX, fkY);
                            ctx.lineTo(gx + gw - 5, fkY);
                            ctx.stroke();

                            // Current point
                            var cpx, cpy;
                            if (!state.moving) {
                                cpx = gx + 25 + (Math.min(params.F, fsMax) / maxF) * (gw - 35);
                                cpy = gy + gh - 15 - (Math.min(params.F, fsMax) / maxF) * (gh - 25);
                            } else {
                                cpx = gx + 25 + (params.F / maxF) * (gw - 35);
                                cpy = fkY;
                            }
                            cpx = VizEngine.clamp(cpx, gx + 25, gx + gw - 5);
                            ctx.fillStyle = viz.colors.white;
                            ctx.beginPath();
                            ctx.arc(cpx, cpy, 4, 0, Math.PI * 2);
                            ctx.fill();

                            viz.screenText('friction vs applied force', gx + gw / 2, gy + gh + 12, viz.colors.text, 10, 'center');
                            viz.screenText('F_applied', gx + gw - 10, gy + gh - 4, viz.colors.text, 9, 'right');
                            viz.screenText('f', gx + 15, gy + 10, viz.colors.text, 9, 'right');
                        }

                        viz.animate(draw);

                        VizEngine.createSlider(controls, 'Applied Force (N)', 0, 80, params.F, 1, function(v) { params.F = v; });
                        VizEngine.createSlider(controls, 'μₛ', 0.1, 0.8, params.mus, 0.05, function(v) { params.mus = v; state.moving = false; state.v = 0; state.x = 2; });
                        VizEngine.createSlider(controls, 'μₖ', 0.05, 0.6, params.muk, 0.05, function(v) { params.muk = v; });

                        return viz;
                    }
                }
            ]
        },
        // ======================== Section 5 ========================
        {
            id: 'inclined-planes',
            title: 'Normal Force and Inclined Planes',
            content: `
<h2>Normal Force and Inclined Planes</h2>

<div class="env-block env-intuition">
<div class="env-header">Tilting the World</div>
<div class="env-body">
<p>An inclined plane is one of the simplest and most instructive setups in physics. By tilting a surface, gravity is split into two components: one that pushes the object into the surface (balanced by the normal force) and one that pulls the object down the slope (opposed or aided by friction). This decomposition is the heart of force analysis in two dimensions.</p>
</div>
</div>

<h3>Force Decomposition on an Incline</h3>

<p>Place a block of mass \\(m\\) on a plane inclined at angle \\(\\theta\\) to the horizontal. Choose axes along and perpendicular to the surface:</p>

<ul>
<li><strong>Along the slope (\\(x\\)-axis):</strong> Component of gravity pulling the block down the slope: \\(mg\\sin\\theta\\).</li>
<li><strong>Perpendicular to the slope (\\(y\\)-axis):</strong> Component of gravity pushing into the surface: \\(mg\\cos\\theta\\).</li>
</ul>

<p>The normal force balances the perpendicular component: \\(N = mg\\cos\\theta\\).</p>

<div class="env-block env-theorem">
<div class="env-header">Inclined Plane: No Friction</div>
<div class="env-body">
<p>On a frictionless incline at angle \\(\\theta\\):</p>
\\[a = g\\sin\\theta\\]
<p>The acceleration down the slope depends only on the angle, not the mass.</p>
</div>
</div>

<div class="env-block env-theorem">
<div class="env-header">Inclined Plane: With Friction</div>
<div class="env-body">
<p>If the block slides down with kinetic friction:</p>
\\[a = g(\\sin\\theta - \\mu_k \\cos\\theta)\\]
<p>The block remains stationary if \\(\\tan\\theta \\leq \\mu_s\\).</p>
</div>
</div>

<div class="viz-placeholder" data-viz="inclined-plane-viz"></div>

<div class="env-block env-example">
<div class="env-header">Example 5.8</div>
<div class="env-body">
<p>A block slides down a frictionless 30° incline. Find its acceleration.</p>
<p><strong>Solution.</strong> \\(a = g\\sin 30° = 9.8 \\times 0.5 = 4.9\\) m/s\\(^2\\).</p>
</div>
</div>

<div class="env-block env-example">
<div class="env-header">Example 5.9</div>
<div class="env-body">
<p>Same incline, but \\(\\mu_k = 0.2\\). Find the acceleration.</p>
<p><strong>Solution.</strong> \\(a = g(\\sin 30° - 0.2\\cos 30°) = 9.8(0.5 - 0.2 \\times 0.866) = 9.8(0.5 - 0.173) = 9.8 \\times 0.327 = 3.20\\) m/s\\(^2\\).</p>
</div>
</div>

<div class="env-block env-example">
<div class="env-header">Example 5.10</div>
<div class="env-body">
<p>At what angle does a block begin to slide if \\(\\mu_s = 0.6\\)?</p>
<p><strong>Solution.</strong> The block slides when \\(mg\\sin\\theta > \\mu_s mg\\cos\\theta\\), i.e., \\(\\tan\\theta > \\mu_s\\). So \\(\\theta > \\arctan(0.6) \\approx 31°\\).</p>
</div>
</div>
`,
            exercises: [
                {
                    question: 'A 5 kg block sits on a 20° incline with \\(\\mu_s = 0.4\\). Does it slide?',
                    hint: 'Check if \\(\\tan 20° > \\mu_s\\). \\(\\tan 20° \\approx 0.364\\).',
                    solution: '\\(\\tan 20° \\approx 0.364 < 0.4 = \\mu_s\\). The block does <strong>not</strong> slide.'
                },
                {
                    question: 'What is the normal force on the block in the previous exercise?',
                    hint: '\\(N = mg\\cos\\theta\\).',
                    solution: '\\(N = 5 \\times 9.8 \\times \\cos 20° = 49 \\times 0.940 = 46.1\\) N. Note this is less than the weight (49 N).'
                },
                {
                    question: 'A block is pushed up a 45° incline at constant velocity (\\(\\mu_k = 0.3\\)). What applied force is needed (parallel to the incline)?',
                    hint: 'At constant velocity, \\(F = mg\\sin\\theta + f_k = mg\\sin\\theta + \\mu_k mg\\cos\\theta\\).',
                    solution: 'Let \\(m\\) be the mass. \\(F = mg(\\sin 45° + 0.3\\cos 45°) = mg \\times 1.3/\\sqrt{2} \\approx 0.919mg\\).'
                }
            ],
            visualizations: [
                {
                    id: 'inclined-plane-viz',
                    title: 'Interactive Inclined Plane with Force Decomposition',
                    description: 'Drag the angle slider to tilt the plane. All forces update in real time: weight (yellow), normal (teal), friction (red), and gravity components (dashed).',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 35, originX: 180, originY: 340 });
                        var params = { angle: 30, muk: 0.2, mus: 0.4 };
                        var g = 9.8;
                        var mass = 2;

                        function draw() {
                            viz.clear();

                            var theta = params.angle * Math.PI / 180;
                            var ctx = viz.ctx;

                            // Incline surface
                            var len = 10;
                            var topX = len * Math.cos(theta);
                            var topY = len * Math.sin(theta);

                            // Ground
                            viz.drawGround(-0.5, viz.colors.text + '44');

                            // Incline triangle
                            viz.drawPolygon(
                                [[0, 0], [topX, topY], [topX, 0]],
                                viz.colors.grid + '44',
                                viz.colors.text,
                                1.5
                            );

                            // Angle arc
                            viz.drawAngle(0, 0, 0, theta, 1.5, viz.colors.yellow, 'θ=' + params.angle + '°');

                            // Block on incline
                            var blockDist = 4.5;
                            var bx = blockDist * Math.cos(theta);
                            var by = blockDist * Math.sin(theta);

                            // Block (rotated rectangle)
                            var bw = 1.2, bh = 0.9;
                            var cos = Math.cos(theta), sin = Math.sin(theta);
                            // Block corners relative to (bx, by)
                            var corners = [
                                [bx - bw / 2 * cos + 0 * sin, by - bw / 2 * sin - 0 * cos],
                                [bx + bw / 2 * cos + 0 * sin, by + bw / 2 * sin - 0 * cos],
                                [bx + bw / 2 * cos + bh * sin, by + bw / 2 * sin - bh * cos],
                                [bx - bw / 2 * cos + bh * sin, by - bw / 2 * sin - bh * cos]
                            ];

                            // Block center (raised by half height along normal)
                            var cx = bx + (bh / 2) * sin;
                            var cy = by - (bh / 2) * (-cos);

                            ctx.save();
                            ctx.shadowColor = viz.colors.cyan;
                            ctx.shadowBlur = 10;
                            viz.drawPolygon(corners, viz.colors.cyan + 'aa', viz.colors.cyan, 1.5);
                            ctx.restore();

                            var mg = mass * g;
                            var fScale = 0.025;

                            // Weight (straight down, yellow)
                            viz.drawVector(cx, cy, 0, -mg * fScale, viz.colors.yellow, 'mg', 2.5, 10);

                            // Normal force (perpendicular to surface, outward)
                            var N = mg * Math.cos(theta);
                            var nx = -Math.sin(theta) * N * fScale;
                            var ny = Math.cos(theta) * N * fScale;
                            viz.drawVector(cx, cy, nx, ny, viz.colors.teal, 'N', 2.5, 10);

                            // Gravity components (dashed)
                            // Along slope (down-slope)
                            var gPar = mg * Math.sin(theta);
                            var gpx = Math.cos(theta) * (-gPar * fScale);
                            var gpy = Math.sin(theta) * (-gPar * fScale);

                            // Perpendicular to slope (into surface)
                            var gPerp = mg * Math.cos(theta);
                            var gnx = Math.sin(theta) * gPerp * fScale;
                            var gny = -Math.cos(theta) * gPerp * fScale;

                            // Draw component lines (dashed)
                            var endPar = [cx + gpx, cy + gpy];
                            var endPerp = [cx + gnx, cy + gny];
                            viz.drawSegment(cx, cy, endPar[0], endPar[1], viz.colors.yellow + '88', 1.5, true);
                            viz.drawSegment(cx, cy, endPerp[0], endPerp[1], viz.colors.yellow + '88', 1.5, true);

                            // Friction (up the slope, if block would slide)
                            var sliding = Math.tan(theta) > params.mus;
                            var frictionMag;
                            if (sliding) {
                                frictionMag = params.muk * N;
                            } else {
                                frictionMag = gPar; // static friction matches gravity component
                            }
                            var ffx = -Math.cos(theta) * (-frictionMag * fScale);
                            var ffy = -Math.sin(theta) * (-frictionMag * fScale);
                            if (frictionMag > 0.1) {
                                viz.drawVector(cx, cy, ffx, ffy, viz.colors.red, 'f', 2.5, 10);
                            }

                            // Info panel
                            var a = sliding ? g * (Math.sin(theta) - params.muk * Math.cos(theta)) : 0;
                            viz.screenText('θ = ' + params.angle + '°', 15, 20, viz.colors.yellow, 13, 'left');
                            viz.screenText('mg = ' + mg.toFixed(1) + ' N', 15, 38, viz.colors.yellow, 13, 'left');
                            viz.screenText('N = mgcosθ = ' + N.toFixed(1) + ' N', 15, 56, viz.colors.teal, 13, 'left');
                            viz.screenText('mg sinθ = ' + gPar.toFixed(1) + ' N', 15, 74, viz.colors.orange, 13, 'left');
                            viz.screenText('f = ' + frictionMag.toFixed(1) + ' N (' + (sliding ? 'kinetic' : 'static') + ')', 15, 92, viz.colors.red, 13, 'left');
                            viz.screenText(sliding ? 'SLIDING: a = ' + a.toFixed(2) + ' m/s²' : 'STATIONARY', 15, 112, sliding ? viz.colors.orange : viz.colors.green, 14, 'left');
                            viz.screenText('tan θ = ' + Math.tan(theta).toFixed(3) + (sliding ? ' > ' : ' ≤ ') + 'μₛ = ' + params.mus.toFixed(2), 15, 130, viz.colors.text, 11, 'left');
                        }

                        draw();

                        VizEngine.createSlider(controls, 'Angle (°)', 0, 60, params.angle, 1, function(v) { params.angle = v; draw(); });
                        VizEngine.createSlider(controls, 'μₛ', 0.1, 0.8, params.mus, 0.05, function(v) { params.mus = v; draw(); });
                        VizEngine.createSlider(controls, 'μₖ', 0.05, 0.6, params.muk, 0.05, function(v) { params.muk = v; draw(); });

                        return viz;
                    }
                }
            ]
        }
    ]
});
