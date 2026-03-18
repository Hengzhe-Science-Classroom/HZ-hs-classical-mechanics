// === Chapter 12: Potential Energy & Conservation ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch12',
    number: 12,
    title: 'Potential Energy & Conservation',
    subtitle: 'Storing energy in position: gravitational PE, elastic PE, and the conservation of mechanical energy',
    sections: [
        // ============================================================
        // SECTION 1: Gravitational Potential Energy
        // ============================================================
        {
            id: 'ch12-sec01',
            title: 'Gravitational PE',
            content: `<h2>12.1 Gravitational Potential Energy</h2>

<div class="env-block intuition">
    <div class="env-title">Chapter Overview</div>
    <div class="env-body">
        <p>The work-energy theorem (Chapter 11) requires computing the work done by every force. For certain special forces, called <strong>conservative forces</strong>, we can do something much better: define a <strong>potential energy</strong> that automatically tracks the work those forces do. This chapter introduces gravitational and elastic potential energy, defines conservative forces, and proves the magnificent <strong>conservation of mechanical energy</strong>.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 12.1 &mdash; Gravitational Potential Energy (Near Earth)</div>
    <div class="env-body">
        <p>For an object of mass \\(m\\) at height \\(h\\) above a chosen reference level:</p>
        \\[ U_g = mgh \\]
        <p>The <strong>change</strong> in gravitational PE when moving from height \\(h_i\\) to \\(h_f\\) is</p>
        \\[ \\Delta U_g = mg(h_f - h_i) \\]
        <p>The work done by gravity equals the <em>negative</em> of the change in gravitational PE:</p>
        \\[ W_{\\text{gravity}} = -\\Delta U_g = mg(h_i - h_f) \\]
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">The Bookkeeping Trick</div>
    <div class="env-body">
        <p>Instead of computing gravity's work each time, we "bank" it as potential energy. When an object rises, PE increases (energy stored); when it falls, PE decreases (energy released). The total energy is then automatically conserved.</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Reference Level is Arbitrary</div>
    <div class="env-body">
        <p>Only <em>changes</em> in PE matter physically. You can place \\(h = 0\\) wherever is convenient (ground floor, tabletop, the bottom of a cliff). The choice affects the value of \\(U_g\\) but never affects \\(\\Delta U_g\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 12.1</div>
    <div class="env-body">
        <p>A \\(2\\,\\text{kg}\\) ball is lifted from a table (\\(h = 0\\)) to a shelf \\(1.5\\,\\text{m}\\) above.</p>
        \\[ \\Delta U_g = mgh = (2)(10)(1.5) = 30\\,\\text{J} \\]
        <p>The ball gained \\(30\\,\\text{J}\\) of gravitational PE. The work done by gravity was \\(-30\\,\\text{J}\\) (opposing the upward motion).</p>
    </div>
</div>`,
            visualizations: [],
            exercises: [
                {
                    question: 'A \\(5\\,\\text{kg}\\) rock sits at the edge of a \\(20\\,\\text{m}\\) cliff. What is its gravitational PE relative to the base of the cliff?',
                    hint: 'Use \\(U_g = mgh\\) with \\(h = 20\\,\\text{m}\\).',
                    solution: '\\(U_g = (5)(10)(20) = 1000\\,\\text{J} = 1\\,\\text{kJ}\\).'
                }
            ]
        },
        // ============================================================
        // SECTION 2: Elastic PE (Springs)
        // ============================================================
        {
            id: 'ch12-sec02',
            title: 'Elastic PE (Springs)',
            content: `<h2>12.2 Elastic Potential Energy</h2>

<p>Springs store energy when compressed or stretched. This stored energy, called <strong>elastic potential energy</strong>, can be released to do work (launching a ball, powering a clock, etc.).</p>

<div class="env-block definition">
    <div class="env-title">Definition 12.2 &mdash; Elastic Potential Energy</div>
    <div class="env-body">
        <p>For a spring with spring constant \\(k\\) displaced by \\(x\\) from its natural length:</p>
        \\[ U_s = \\frac{1}{2}kx^2 \\]
        <p>This is always non-negative: both stretching (\\(x > 0\\)) and compressing (\\(x < 0\\)) store energy.</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Why \\(x^2\\)?</div>
    <div class="env-body">
        <p>The spring force is \\(F = -kx\\) (Hooke's law). The work to compress the spring from 0 to \\(x\\) is</p>
        \\[ W_{\\text{ext}} = \\int_0^x kx'\\,dx' = \\frac{1}{2}kx^2 \\]
        <p>This work is stored as elastic PE. The \\(x^2\\) arises because the force grows linearly with displacement.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-spring-launcher"></div>

<div class="env-block example">
    <div class="env-title">Example 12.2</div>
    <div class="env-body">
        <p>A spring (\\(k = 400\\,\\text{N/m}\\)) is compressed \\(0.1\\,\\text{m}\\). The elastic PE stored is</p>
        \\[ U_s = \\frac{1}{2}(400)(0.01) = 2\\,\\text{J} \\]
    </div>
</div>`,
            visualizations: [
                {
                    id: 'viz-spring-launcher',
                    title: 'Spring Launcher: Elastic PE to Kinetic Energy',
                    description: 'Compress the spring and release. Watch elastic PE convert to KE as the ball launches upward.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40, originX: viz ? 0 : 200, originY: 350, height: 420 });
                        viz.originX = viz.width / 2;
                        var k = 500;
                        var mass = 0.5;
                        var compression = 2.0;
                        var ballY = 0;
                        var ballV = 0;
                        var phase = 'compress'; // 'compress', 'launch', 'flight'
                        var trail = [];

                        VizEngine.createSlider(controls, 'k =', 100, 1500, k, 50, function(v) { k = v; });
                        VizEngine.createSlider(controls, 'Compress =', 0.5, 3.5, compression, 0.1, function(v) { compression = v; if (phase === 'compress') { ballY = -compression; } });
                        VizEngine.createSlider(controls, 'm =', 0.1, 3, mass, 0.1, function(v) { mass = v; });
                        VizEngine.createButton(controls, 'Launch!', function() {
                            if (phase === 'compress') {
                                phase = 'launch';
                                ballY = -compression;
                                ballV = 0;
                                trail = [];
                            }
                        });
                        VizEngine.createButton(controls, 'Reset', function() {
                            phase = 'compress';
                            ballY = -compression;
                            ballV = 0;
                            trail = [];
                        });

                        var g = 10;
                        ballY = -compression;

                        function draw(ts) {
                            var dt = 0.012;

                            if (phase === 'launch') {
                                // Spring pushing ball upward
                                var springDisp = -ballY; // how much spring is compressed
                                if (springDisp > 0) {
                                    var F = k * springDisp - mass * g;
                                    var a = F / mass;
                                    ballV += a * dt;
                                    ballY += ballV * dt;
                                } else {
                                    phase = 'flight';
                                }
                            } else if (phase === 'flight') {
                                ballV -= g * dt;
                                ballY += ballV * dt;
                                if (ballY < -compression) {
                                    ballY = -compression;
                                    ballV = 0;
                                    phase = 'compress';
                                }
                            }

                            if (phase !== 'compress') {
                                trail.push([0, ballY + 0.15]);
                                if (trail.length > 150) trail.shift();
                            }

                            viz.clear();
                            var ctx = viz.ctx;

                            // Background
                            var bgGrad = ctx.createLinearGradient(0, 0, 0, viz.height);
                            bgGrad.addColorStop(0, '#080820');
                            bgGrad.addColorStop(1, '#0c0c28');
                            ctx.fillStyle = bgGrad;
                            ctx.fillRect(0, 0, viz.width, viz.height);

                            // Ground level (y=0 reference)
                            viz.drawGround(-compression - 0.5);

                            // Reference line at y=0
                            var refScreen = viz.toScreen(0, 0);
                            ctx.strokeStyle = viz.colors.teal + '44';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([5, 5]);
                            ctx.beginPath(); ctx.moveTo(0, refScreen[1]); ctx.lineTo(viz.width, refScreen[1]); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('y = 0 (natural length)', viz.width - 100, refScreen[1] - 8, viz.colors.teal, 10, 'center');

                            // Spring
                            var springBottom = -compression - 0.3;
                            var springTop = phase === 'compress' ? ballY : Math.min(ballY, 0);
                            if (phase === 'launch' && ballY < 0) springTop = ballY;
                            else if (phase !== 'compress') springTop = 0;

                            viz.drawSpring(0, springBottom, 0, springTop, 12, 15, viz.colors.yellow, 2);

                            // Platform at spring bottom
                            ctx.fillStyle = '#2a2a50';
                            var platSc = viz.toScreen(-0.6, springBottom);
                            ctx.fillRect(platSc[0], platSc[1], viz.scale * 1.2, 6);

                            // Trail
                            viz.drawTrail(trail, viz.colors.cyan, 0.5);

                            // Ball
                            var drawBallY = phase === 'compress' ? -compression : ballY;
                            viz.drawBall(0, drawBallY + 0.15, 0.2, viz.colors.orange, 3);

                            // Energy calculations
                            var dispFromEq = phase === 'compress' ? compression : Math.max(0, -ballY);
                            var springPE = 0.5 * k * dispFromEq * dispFromEq;
                            var currentH = (phase === 'compress' ? -compression : ballY) + compression; // height above compressed position
                            var gravPE = mass * g * currentH;
                            var ke = 0.5 * mass * ballV * ballV;
                            var totalE = 0.5 * k * compression * compression; // initial spring PE

                            // Energy bars
                            var barX = 20, barBase = viz.height - 50, barW = 28, barH = 180;
                            var maxE = Math.max(totalE * 1.3, 1);

                            // Spring PE (yellow)
                            ctx.fillStyle = '#1a1a40';
                            ctx.fillRect(barX, barBase - barH, barW, barH);
                            var spH = (springPE / maxE) * barH;
                            var gSp = ctx.createLinearGradient(0, barBase, 0, barBase - spH);
                            gSp.addColorStop(0, viz.colors.yellow);
                            gSp.addColorStop(1, viz.colors.gold);
                            ctx.fillStyle = gSp;
                            ctx.fillRect(barX, barBase - spH, barW, spH);
                            ctx.save();
                            ctx.shadowColor = viz.colors.yellow; ctx.shadowBlur = spH > 3 ? 10 : 0;
                            ctx.fillRect(barX, barBase - spH, barW, Math.min(spH, 3));
                            ctx.restore();
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.strokeRect(barX, barBase - barH, barW, barH);
                            viz.screenText('U_s', barX + barW/2, barBase + 14, viz.colors.yellow, 10);

                            // KE (orange)
                            var barX2 = barX + barW + 6;
                            ctx.fillStyle = '#1a1a40';
                            ctx.fillRect(barX2, barBase - barH, barW, barH);
                            var keHpx = (ke / maxE) * barH;
                            var gKe = ctx.createLinearGradient(0, barBase, 0, barBase - keHpx);
                            gKe.addColorStop(0, viz.colors.orange);
                            gKe.addColorStop(1, '#ff6622');
                            ctx.fillStyle = gKe;
                            ctx.fillRect(barX2, barBase - keHpx, barW, keHpx);
                            ctx.save();
                            ctx.shadowColor = viz.colors.orange; ctx.shadowBlur = keHpx > 3 ? 10 : 0;
                            ctx.fillRect(barX2, barBase - keHpx, barW, Math.min(keHpx, 3));
                            ctx.restore();
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.strokeRect(barX2, barBase - barH, barW, barH);
                            viz.screenText('KE', barX2 + barW/2, barBase + 14, viz.colors.orange, 10);

                            // Grav PE (blue)
                            var barX3 = barX2 + barW + 6;
                            ctx.fillStyle = '#1a1a40';
                            ctx.fillRect(barX3, barBase - barH, barW, barH);
                            var gpH = (gravPE / maxE) * barH;
                            var gGp = ctx.createLinearGradient(0, barBase, 0, barBase - gpH);
                            gGp.addColorStop(0, viz.colors.blue);
                            gGp.addColorStop(1, viz.colors.cyan);
                            ctx.fillStyle = gGp;
                            ctx.fillRect(barX3, barBase - gpH, barW, gpH);
                            ctx.save();
                            ctx.shadowColor = viz.colors.blue; ctx.shadowBlur = gpH > 3 ? 10 : 0;
                            ctx.fillRect(barX3, barBase - gpH, barW, Math.min(gpH, 3));
                            ctx.restore();
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.strokeRect(barX3, barBase - barH, barW, barH);
                            viz.screenText('U_g', barX3 + barW/2, barBase + 14, viz.colors.blue, 10);

                            // Total (green)
                            var barX4 = barX3 + barW + 10;
                            ctx.fillStyle = '#1a1a40';
                            ctx.fillRect(barX4, barBase - barH, barW, barH);
                            var totH = ((springPE + ke + gravPE) / maxE) * barH;
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillRect(barX4, barBase - totH, barW, totH);
                            ctx.save();
                            ctx.shadowColor = viz.colors.green; ctx.shadowBlur = 10;
                            ctx.fillRect(barX4, barBase - totH, barW, Math.min(totH, 3));
                            ctx.restore();
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.strokeRect(barX4, barBase - barH, barW, barH);
                            viz.screenText('E', barX4 + barW/2, barBase + 14, viz.colors.green, 10);

                            // Info
                            ctx.fillStyle = '#0c0c20cc';
                            ctx.fillRect(viz.width - 200, 10, 190, 75);
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.strokeRect(viz.width - 200, 10, 190, 75);
                            viz.screenText('Spring PE: ' + springPE.toFixed(1) + ' J', viz.width - 105, 25, viz.colors.yellow, 11);
                            viz.screenText('KE: ' + ke.toFixed(1) + ' J', viz.width - 105, 42, viz.colors.orange, 11);
                            viz.screenText('Grav PE: ' + gravPE.toFixed(1) + ' J', viz.width - 105, 59, viz.colors.blue, 11);
                            viz.screenText('Total: ' + (springPE + ke + gravPE).toFixed(1) + ' J', viz.width - 105, 76, viz.colors.green, 11);
                        }

                        viz.animate(draw);
                        return { stopAnimation: function() { viz.stopAnimation(); } };
                    }
                }
            ],
            exercises: [
                {
                    question: 'A spring (\\(k = 600\\,\\text{N/m}\\)) compressed by \\(0.25\\,\\text{m}\\) launches a \\(0.3\\,\\text{kg}\\) ball vertically. How high does the ball go? (Ignore air resistance.)',
                    hint: 'Set the initial spring PE equal to the gravitational PE at the top: \\(\\frac{1}{2}kx^2 = mgh\\).',
                    solution: '\\(\\frac{1}{2}(600)(0.0625) = (0.3)(10)h\\). So \\(18.75 = 3h\\), giving \\(h = 6.25\\,\\text{m}\\).'
                }
            ]
        },
        // ============================================================
        // SECTION 3: Conservative Forces
        // ============================================================
        {
            id: 'ch12-sec03',
            title: 'Conservative Forces',
            content: `<h2>12.3 Conservative Forces</h2>

<p>Not all forces allow us to define a potential energy. Only <strong>conservative forces</strong> have this property.</p>

<div class="env-block definition">
    <div class="env-title">Definition 12.3 &mdash; Conservative Force</div>
    <div class="env-body">
        <p>A force is <strong>conservative</strong> if the work it does on an object moving between two points is independent of the path taken. Equivalently, the work done around any closed loop is zero:</p>
        \\[ \\oint \\vec{F} \\cdot d\\vec{r} = 0 \\]
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Path Independence</div>
    <div class="env-body">
        <p>Imagine hiking from a valley to a mountaintop. Whether you take the steep trail or the winding switchback, gravity does the same amount of work on you. The work depends only on the height difference, not the path. This makes gravity conservative.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Conservative vs. Non-Conservative Forces</div>
    <div class="env-body">
        <p><strong>Conservative:</strong> Gravity, spring force, electrostatic force. For each, we can define a potential energy.</p>
        <p><strong>Non-conservative:</strong> Friction, air resistance, applied pushes/pulls. The work depends on the path. Friction, for example, always does <em>more</em> negative work along a longer path.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Connection: Work and Potential Energy</div>
    <div class="env-body">
        <p>For any conservative force \\(\\vec{F}_c\\) with potential energy \\(U\\):</p>
        \\[ W_{\\text{conservative}} = -\\Delta U = -(U_f - U_i) \\]
        <p>In 1D: \\(F_c(x) = -\\frac{dU}{dx}\\). The force is the negative slope of the PE curve.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Why the Negative Sign?</div>
    <div class="env-body">
        <p>When a ball falls (\\(\\Delta U < 0\\)), gravity does positive work. The negative sign ensures \\(W = -\\Delta U > 0\\). Think of it as "energy released from storage equals energy added to motion."</p>
    </div>
</div>`,
            visualizations: [],
            exercises: [
                {
                    question: 'Explain why friction is not a conservative force, using the concept of path independence.',
                    solution: 'Friction always opposes motion, so \\(W_f = -f \\cdot d\\), where \\(d\\) is the distance traveled. A longer path means \\(d\\) is larger and \\(|W_f|\\) is greater. Two different paths between the same endpoints give different amounts of friction work. Since the work depends on the path, friction is not conservative.'
                }
            ]
        },
        // ============================================================
        // SECTION 4: Mechanical Energy Conservation
        // ============================================================
        {
            id: 'ch12-sec04',
            title: 'Energy Conservation',
            content: `<h2>12.4 Conservation of Mechanical Energy</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem 12.1 &mdash; Conservation of Mechanical Energy</div>
    <div class="env-body">
        <p>If only conservative forces do work on a system, the total <strong>mechanical energy</strong> is conserved:</p>
        \\[ E = K + U = \\text{constant} \\]
        \\[ K_i + U_i = K_f + U_f \\]
        <p>where \\(K\\) is kinetic energy and \\(U\\) is the total potential energy (gravitational + elastic + ...).</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Derivation in Two Lines</div>
    <div class="env-body">
        <p>From the work-energy theorem: \\(W_{\\text{net}} = \\Delta K\\).</p>
        <p>If only conservative forces act: \\(W_{\\text{net}} = -\\Delta U\\).</p>
        <p>Therefore: \\(\\Delta K = -\\Delta U\\), which gives \\(\\Delta K + \\Delta U = 0\\), or \\(\\Delta(K + U) = 0\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 12.3 &mdash; Falling Ball</div>
    <div class="env-body">
        <p>A \\(2\\,\\text{kg}\\) ball is dropped from \\(h = 5\\,\\text{m}\\). Find its speed just before hitting the ground.</p>
        \\[ K_i + U_i = K_f + U_f \\]
        \\[ 0 + mgh = \\tfrac{1}{2}mv^2 + 0 \\]
        \\[ (2)(10)(5) = \\tfrac{1}{2}(2)v^2 \\]
        \\[ v = \\sqrt{100} = 10\\,\\text{m/s} \\]
        <p>Notice we did not need to know anything about the <em>time</em> of fall or the acceleration at each point.</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">"Only Conservative Forces" Condition</div>
    <div class="env-body">
        <p>If friction or air resistance is present, mechanical energy is <em>not</em> conserved. Energy is lost to heat. We address this case in Chapter 13.</p>
    </div>
</div>`,
            visualizations: [],
            exercises: [
                {
                    question: 'A pendulum (\\(m = 1\\,\\text{kg}\\), \\(L = 2\\,\\text{m}\\)) is released from a horizontal position. What is its speed at the bottom of the swing?',
                    hint: 'At the horizontal position, the height above the bottom is \\(L\\). Use energy conservation: \\(mgL = \\frac{1}{2}mv^2\\).',
                    solution: '\\(mgL = \\frac{1}{2}mv^2\\). Cancel \\(m\\): \\(gL = \\frac{1}{2}v^2\\). \\(v = \\sqrt{2gL} = \\sqrt{2(10)(2)} = \\sqrt{40} \\approx 6.32\\,\\text{m/s}\\).'
                }
            ]
        },
        // ============================================================
        // SECTION 5: The Roller Coaster (SHOWPIECE)
        // ============================================================
        {
            id: 'ch12-sec05',
            title: 'The Roller Coaster',
            content: `<h2>12.5 The Roller Coaster: Energy Conservation in Action</h2>

<p>The roller coaster is the ultimate demonstration of energy conservation. A car is raised to a great height (maximum PE), then released. As it races along the track, energy converts back and forth between KE and PE, but the total remains constant (ignoring friction).</p>

<div class="env-block intuition">
    <div class="env-title">The Physics of Roller Coasters</div>
    <div class="env-body">
        <p>At the top of a hill: high PE, low KE, slow speed.</p>
        <p>At the bottom of a valley: low PE, high KE, maximum speed.</p>
        <p>The car can never rise higher than its starting height (unless given extra energy).</p>
        <p>The speed at any point depends only on the height difference from the start, not on the shape of the track between the two points.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-roller-coaster"></div>

<div class="env-block theorem">
    <div class="env-title">Speed on a Roller Coaster</div>
    <div class="env-body">
        <p>At any point on a frictionless track, if the car started from rest at height \\(h_0\\) and is currently at height \\(h\\):</p>
        \\[ v = \\sqrt{2g(h_0 - h)} \\]
        <p>The speed depends only on the height difference, not on the path shape.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 12.4 &mdash; Loop-the-Loop</div>
    <div class="env-body">
        <p>A roller coaster car starts from rest at height \\(h_0 = 25\\,\\text{m}\\). What is its speed at the top of a \\(10\\,\\text{m}\\) radius loop (height = \\(20\\,\\text{m}\\))?</p>
        \\[ v = \\sqrt{2g(h_0 - h)} = \\sqrt{2(10)(25 - 20)} = \\sqrt{100} = 10\\,\\text{m/s} \\]
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Why Roller Coasters Always Start with the Biggest Hill</div>
    <div class="env-body">
        <p>The first hill determines the total mechanical energy. Without added energy, the car can never reach a height above the first hill. Every subsequent hill must be shorter. This is why the tallest drop always comes first.</p>
    </div>
</div>`,
            visualizations: [
                {
                    id: 'viz-roller-coaster',
                    title: 'Interactive Roller Coaster: Drag Control Points to Shape the Track',
                    description: 'Drag the control points (glowing dots) to design your track. Press "Release Ball" to watch energy conservation in action. The green total-energy bar stays constant.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 28, originX: 30, originY: 360, height: 440, width: Math.min(body.clientWidth - 32 || 860, 900) });
                        var g = 10;
                        var mass = 1;

                        // Control points for the track (x, y)
                        var cp = [
                            { x: 0, y: 8 },
                            { x: 3, y: 3 },
                            { x: 7, y: 6 },
                            { x: 11, y: 1.5 },
                            { x: 15, y: 5 },
                            { x: 19, y: 2 },
                            { x: 23, y: 4 },
                            { x: 27, y: 1 }
                        ];

                        // Add draggable control points
                        for (var i = 0; i < cp.length; i++) {
                            (function(idx) {
                                viz.addDraggable('cp' + idx, cp[idx].x, cp[idx].y, viz.colors.purple, 7, function(wx, wy) {
                                    cp[idx].x = VizEngine.clamp(wx, idx === 0 ? 0 : cp[idx - 1].x + 0.5, idx === cp.length - 1 ? 28 : cp[idx + 1].x - 0.5);
                                    cp[idx].y = VizEngine.clamp(wy, 0.5, 10);
                                });
                            })(i);
                        }

                        // Catmull-Rom spline interpolation
                        function catmullRom(p0, p1, p2, p3, t) {
                            var t2 = t * t, t3 = t2 * t;
                            return 0.5 * (
                                (2 * p1) +
                                (-p0 + p2) * t +
                                (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
                                (-p0 + 3 * p1 - 3 * p2 + p3) * t3
                            );
                        }

                        function getTrackPoint(param) {
                            // param from 0 to cp.length-1
                            var seg = Math.floor(param);
                            var t = param - seg;
                            seg = VizEngine.clamp(seg, 0, cp.length - 2);
                            var i0 = Math.max(0, seg - 1);
                            var i1 = seg;
                            var i2 = Math.min(cp.length - 1, seg + 1);
                            var i3 = Math.min(cp.length - 1, seg + 2);
                            return {
                                x: catmullRom(cp[i0].x, cp[i1].x, cp[i2].x, cp[i3].x, t),
                                y: catmullRom(cp[i0].y, cp[i1].y, cp[i2].y, cp[i3].y, t)
                            };
                        }

                        // Build dense track from spline
                        function buildTrack() {
                            var pts = [];
                            var steps = 500;
                            for (var i = 0; i <= steps; i++) {
                                var param = (i / steps) * (cp.length - 1);
                                pts.push(getTrackPoint(param));
                            }
                            return pts;
                        }

                        var ballParam = 0;
                        var ballSpeed = 0; // speed along track
                        var ballTrail = [];
                        var phase = 'waiting'; // 'waiting', 'rolling'

                        VizEngine.createButton(controls, 'Release Ball', function() {
                            ballParam = 0;
                            ballSpeed = 0;
                            ballTrail = [];
                            phase = 'rolling';
                        });
                        VizEngine.createButton(controls, 'Reset', function() {
                            phase = 'waiting';
                            ballParam = 0;
                            ballSpeed = 0;
                            ballTrail = [];
                        });

                        function draw(ts) {
                            var track = buildTrack();
                            var trackSteps = track.length;

                            // Physics update
                            if (phase === 'rolling') {
                                var dt = 0.012;
                                var idx = Math.floor(ballParam * (trackSteps - 1));
                                idx = VizEngine.clamp(idx, 1, trackSteps - 2);
                                var p0 = track[idx - 1];
                                var p1 = track[idx + 1];
                                var dx = p1.x - p0.x;
                                var dy = p1.y - p0.y;
                                var segLen = Math.sqrt(dx * dx + dy * dy);
                                var slope = segLen > 0.001 ? dy / dx : 0;
                                var angle = Math.atan2(dy, dx);

                                // Gravity component along track: -g * sin(angle)
                                var aT = -g * Math.sin(angle);
                                ballSpeed += aT * dt;

                                // Convert speed along track to parameter change
                                var dsPerParam = segLen / (2 / (trackSteps - 1));
                                var avgDs = 0;
                                // Approximate ds/dparam locally
                                if (idx > 0 && idx < trackSteps - 1) {
                                    var pprev = track[idx];
                                    var pnext = track[Math.min(idx + 1, trackSteps - 1)];
                                    var ddx = pnext.x - pprev.x;
                                    var ddy = pnext.y - pprev.y;
                                    avgDs = Math.sqrt(ddx * ddx + ddy * ddy) * (trackSteps - 1);
                                }
                                if (avgDs < 0.001) avgDs = 1;

                                ballParam += (ballSpeed * dt) / (avgDs > 0 ? avgDs / (trackSteps - 1) : 1);

                                // Simplified parameter advance
                                var localDist = 0;
                                var bpIdx = Math.floor(ballParam * (trackSteps - 1));
                                bpIdx = VizEngine.clamp(bpIdx, 0, trackSteps - 1);
                                if (bpIdx < 1) bpIdx = 1;
                                if (bpIdx >= trackSteps - 1) bpIdx = trackSteps - 2;
                                var lp = track[bpIdx];
                                var lp2 = track[bpIdx + 1];
                                localDist = Math.sqrt((lp2.x - lp.x) ** 2 + (lp2.y - lp.y) ** 2);
                                if (localDist < 0.0001) localDist = 0.01;

                                ballParam += ballSpeed * dt / (localDist * (trackSteps - 1));

                                // Clamp
                                if (ballParam < 0) { ballParam = 0; ballSpeed = Math.abs(ballSpeed) * 0.3; }
                                if (ballParam > 1) { ballParam = 1; ballSpeed = -Math.abs(ballSpeed) * 0.3; }
                            }

                            // Get ball position
                            var bIdx = Math.floor(ballParam * (trackSteps - 1));
                            bIdx = VizEngine.clamp(bIdx, 0, trackSteps - 1);
                            var ballPos = track[bIdx];

                            if (phase === 'rolling') {
                                ballTrail.push([ballPos.x, ballPos.y + 0.2]);
                                if (ballTrail.length > 100) ballTrail.shift();
                            }

                            viz.clear();
                            var ctx = viz.ctx;

                            // Background with gradient
                            var bgGrad = ctx.createLinearGradient(0, 0, 0, viz.height);
                            bgGrad.addColorStop(0, '#06061a');
                            bgGrad.addColorStop(0.5, '#0c0c24');
                            bgGrad.addColorStop(1, '#080818');
                            ctx.fillStyle = bgGrad;
                            ctx.fillRect(0, 0, viz.width, viz.height);

                            viz.drawGrid(1);
                            viz.drawGround(-0.3);

                            // Draw track with gradient stroke
                            ctx.lineWidth = 4;
                            ctx.lineCap = 'round';
                            for (var i = 1; i < trackSteps; i++) {
                                var frac = i / trackSteps;
                                var hue = 240 + frac * 80;
                                ctx.strokeStyle = VizEngine.hsl(hue, 70, 55);
                                var sa = viz.toScreen(track[i - 1].x, track[i - 1].y);
                                var sb = viz.toScreen(track[i].x, track[i].y);
                                ctx.beginPath(); ctx.moveTo(sa[0], sa[1]); ctx.lineTo(sb[0], sb[1]); ctx.stroke();
                            }

                            // Track glow
                            ctx.save();
                            ctx.lineWidth = 8;
                            ctx.globalAlpha = 0.15;
                            for (var i = 1; i < trackSteps; i += 3) {
                                var frac2 = i / trackSteps;
                                ctx.strokeStyle = VizEngine.hsl(240 + frac2 * 80, 80, 60);
                                var sc = viz.toScreen(track[i - 1].x, track[i - 1].y);
                                var sd = viz.toScreen(track[i].x, track[i].y);
                                ctx.beginPath(); ctx.moveTo(sc[0], sc[1]); ctx.lineTo(sd[0], sd[1]); ctx.stroke();
                            }
                            ctx.restore();

                            // Control points
                            viz.drawDraggables();

                            // Ball trail
                            viz.drawTrail(ballTrail, viz.colors.orange, 0.6);

                            // Ball
                            var drawX = phase === 'waiting' ? cp[0].x : ballPos.x;
                            var drawY = phase === 'waiting' ? cp[0].y : ballPos.y;
                            viz.drawBall(drawX, drawY + 0.2, 0.22, viz.colors.orange, 3.5);

                            // Velocity arrow
                            if (phase === 'rolling' && Math.abs(ballSpeed) > 0.5) {
                                var vi = VizEngine.clamp(bIdx, 1, trackSteps - 2);
                                var tpA = track[vi - 1];
                                var tpB = track[vi + 1];
                                var tdx = tpB.x - tpA.x;
                                var tdy = tpB.y - tpA.y;
                                var tlen = Math.sqrt(tdx * tdx + tdy * tdy);
                                if (tlen > 0.001) {
                                    var vScale = ballSpeed * 0.08;
                                    viz.drawVector(drawX, drawY + 0.2, (tdx / tlen) * vScale, (tdy / tlen) * vScale, viz.colors.green, null, 2, 8);
                                }
                            }

                            // Energy calculations
                            var startH = cp[0].y;
                            var currentH = drawY;
                            var ke = 0.5 * mass * ballSpeed * ballSpeed;
                            var pe = mass * g * currentH;
                            var totalE = mass * g * startH; // initial PE (started from rest)

                            // Energy bars (right side)
                            var eBarX = viz.width - 110;
                            var eBarBase = viz.height - 40;
                            var eBarW = 24;
                            var eBarH = 200;
                            var maxEDisplay = Math.max(totalE * 1.2, 1);

                            // Background panel
                            ctx.fillStyle = '#0c0c20cc';
                            ctx.fillRect(eBarX - 12, eBarBase - eBarH - 30, eBarW * 3 + 46, eBarH + 60);
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.strokeRect(eBarX - 12, eBarBase - eBarH - 30, eBarW * 3 + 46, eBarH + 60);
                            viz.screenText('Energy', eBarX + 32, eBarBase - eBarH - 16, viz.colors.white, 11);

                            // KE bar (orange)
                            ctx.fillStyle = '#1a1a40';
                            ctx.fillRect(eBarX, eBarBase - eBarH, eBarW, eBarH);
                            var kePixels = VizEngine.clamp((ke / maxEDisplay) * eBarH, 0, eBarH);
                            var keGrad = ctx.createLinearGradient(0, eBarBase, 0, eBarBase - kePixels);
                            keGrad.addColorStop(0, viz.colors.orange);
                            keGrad.addColorStop(1, viz.colors.yellow);
                            ctx.fillStyle = keGrad;
                            ctx.fillRect(eBarX, eBarBase - kePixels, eBarW, kePixels);
                            ctx.save(); ctx.shadowColor = viz.colors.orange; ctx.shadowBlur = 8;
                            ctx.fillRect(eBarX, eBarBase - kePixels, eBarW, Math.min(kePixels, 3));
                            ctx.restore();
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.strokeRect(eBarX, eBarBase - eBarH, eBarW, eBarH);
                            viz.screenText('KE', eBarX + eBarW/2, eBarBase + 14, viz.colors.orange, 10);

                            // PE bar (blue)
                            var peBarX = eBarX + eBarW + 6;
                            ctx.fillStyle = '#1a1a40';
                            ctx.fillRect(peBarX, eBarBase - eBarH, eBarW, eBarH);
                            var pePixels = VizEngine.clamp((pe / maxEDisplay) * eBarH, 0, eBarH);
                            var peGrad = ctx.createLinearGradient(0, eBarBase, 0, eBarBase - pePixels);
                            peGrad.addColorStop(0, viz.colors.blue);
                            peGrad.addColorStop(1, viz.colors.cyan);
                            ctx.fillStyle = peGrad;
                            ctx.fillRect(peBarX, eBarBase - pePixels, eBarW, pePixels);
                            ctx.save(); ctx.shadowColor = viz.colors.blue; ctx.shadowBlur = 8;
                            ctx.fillRect(peBarX, eBarBase - pePixels, eBarW, Math.min(pePixels, 3));
                            ctx.restore();
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.strokeRect(peBarX, eBarBase - eBarH, eBarW, eBarH);
                            viz.screenText('PE', peBarX + eBarW/2, eBarBase + 14, viz.colors.blue, 10);

                            // Total bar (green)
                            var totBarX = peBarX + eBarW + 6;
                            ctx.fillStyle = '#1a1a40';
                            ctx.fillRect(totBarX, eBarBase - eBarH, eBarW, eBarH);
                            var totPixels = VizEngine.clamp((totalE / maxEDisplay) * eBarH, 0, eBarH);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillRect(totBarX, eBarBase - totPixels, eBarW, totPixels);
                            ctx.save(); ctx.shadowColor = viz.colors.green; ctx.shadowBlur = 12;
                            ctx.fillRect(totBarX, eBarBase - totPixels, eBarW, Math.min(totPixels, 3));
                            ctx.restore();
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.strokeRect(totBarX, eBarBase - eBarH, eBarW, eBarH);
                            viz.screenText('Total', totBarX + eBarW/2, eBarBase + 14, viz.colors.green, 10);

                            // Speed readout
                            ctx.fillStyle = '#0c0c20cc';
                            ctx.fillRect(10, 10, 200, 55);
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.strokeRect(10, 10, 200, 55);
                            viz.screenText('v = ' + Math.abs(ballSpeed).toFixed(2) + ' m/s', 110, 25, viz.colors.green, 13);
                            viz.screenText('h = ' + currentH.toFixed(2) + ' m', 110, 42, viz.colors.blue, 12);
                            viz.screenText('E_total = ' + totalE.toFixed(1) + ' J (constant)', 110, 58, viz.colors.green, 10);
                        }

                        viz.animate(draw);
                        return { stopAnimation: function() { viz.stopAnimation(); } };
                    }
                }
            ],
            exercises: [
                {
                    question: 'A roller coaster car (\\(m = 500\\,\\text{kg}\\)) starts from rest at the top of a \\(30\\,\\text{m}\\) hill. What is its speed at the bottom? At the top of a \\(20\\,\\text{m}\\) hill?',
                    hint: 'Use \\(v = \\sqrt{2g(h_0 - h)}\\).',
                    solution: 'At the bottom (\\(h = 0\\)): \\(v = \\sqrt{2(10)(30)} = \\sqrt{600} \\approx 24.5\\,\\text{m/s}\\). At the \\(20\\,\\text{m}\\) hill: \\(v = \\sqrt{2(10)(30-20)} = \\sqrt{200} \\approx 14.1\\,\\text{m/s}\\).'
                }
            ]
        }
    ]
});
