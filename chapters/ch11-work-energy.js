// === Chapter 11: The Work-Energy Theorem ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch11',
    number: 11,
    title: 'The Work-Energy Theorem',
    subtitle: 'The deep connection between net work and change in kinetic energy',
    sections: [
        // ============================================================
        // SECTION 1: Kinetic Energy
        // ============================================================
        {
            id: 'ch11-sec01',
            title: 'Kinetic Energy',
            content: `<h2>11.1 Kinetic Energy</h2>

<div class="env-block intuition">
    <div class="env-title">Chapter Overview</div>
    <div class="env-body">
        <p>Chapter 10 defined work as a measure of energy transfer. Now we ask: what happens to that energy? When net work is done on an object, its <strong>kinetic energy</strong> changes. This chapter proves the <strong>work-energy theorem</strong>, one of the most powerful tools in mechanics. It lets us bypass detailed force analysis and jump straight from "how much work was done" to "how fast is the object moving."</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 11.1 &mdash; Kinetic Energy</div>
    <div class="env-body">
        <p>The <strong>kinetic energy</strong> of an object of mass \\(m\\) moving at speed \\(v\\) is</p>
        \\[ K = \\frac{1}{2}mv^2 \\]
        <p>Kinetic energy is a scalar, always non-negative, measured in joules (J).</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Why \\(v^2\\)?</div>
    <div class="env-body">
        <p>If you double the speed of a car, its kinetic energy quadruples. This is why highway collisions are so much more dangerous than parking-lot bumps. The \\(v^2\\) dependence is not arbitrary; it emerges naturally from the derivation in Section 3.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 11.1</div>
    <div class="env-body">
        <p>A \\(1200\\,\\text{kg}\\) car traveling at \\(30\\,\\text{m/s}\\):</p>
        \\[ K = \\tfrac{1}{2}(1200)(30)^2 = \\tfrac{1}{2}(1200)(900) = 540{,}000\\,\\text{J} = 540\\,\\text{kJ} \\]
        <p>At \\(60\\,\\text{m/s}\\) (double the speed):</p>
        \\[ K = \\tfrac{1}{2}(1200)(60)^2 = 2{,}160{,}000\\,\\text{J} = 2160\\,\\text{kJ} \\]
        <p>Four times the kinetic energy, four times the stopping distance.</p>
    </div>
</div>`,
            visualizations: [],
            exercises: [
                {
                    question: 'A baseball (\\(m = 0.145\\,\\text{kg}\\)) is pitched at \\(40\\,\\text{m/s}\\). What is its kinetic energy?',
                    hint: 'Use \\(K = \\frac{1}{2}mv^2\\).',
                    solution: '\\(K = \\frac{1}{2}(0.145)(40)^2 = \\frac{1}{2}(0.145)(1600) = 116\\,\\text{J}\\).'
                }
            ]
        },
        // ============================================================
        // SECTION 2: The Theorem Stated
        // ============================================================
        {
            id: 'ch11-sec02',
            title: 'The Theorem Stated',
            content: `<h2>11.2 The Work-Energy Theorem</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.1 &mdash; The Work-Energy Theorem</div>
    <div class="env-body">
        <p>The <strong>net work</strong> done on an object equals the change in its kinetic energy:</p>
        \\[ W_{\\text{net}} = \\Delta K = K_f - K_i = \\frac{1}{2}mv_f^2 - \\frac{1}{2}mv_i^2 \\]
        <p>This holds for any motion (straight or curved) and any combination of forces (constant or varying).</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">What This Means</div>
    <div class="env-body">
        <ul>
            <li>If \\(W_{\\text{net}} > 0\\): the object speeds up (\\(v_f > v_i\\))</li>
            <li>If \\(W_{\\text{net}} < 0\\): the object slows down (\\(v_f < v_i\\))</li>
            <li>If \\(W_{\\text{net}} = 0\\): the speed doesn't change (\\(v_f = v_i\\))</li>
        </ul>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-work-energy-block"></div>

<div class="env-block example">
    <div class="env-title">Example 11.2</div>
    <div class="env-body">
        <p>A \\(5\\,\\text{kg}\\) block starts from rest and is pushed with a net force doing \\(200\\,\\text{J}\\) of work. Find the final speed.</p>
        \\[ W_{\\text{net}} = \\tfrac{1}{2}mv_f^2 - \\tfrac{1}{2}mv_i^2 \\]
        \\[ 200 = \\tfrac{1}{2}(5)v_f^2 - 0 \\]
        \\[ v_f = \\sqrt{\\frac{2 \\times 200}{5}} = \\sqrt{80} \\approx 8.94\\,\\text{m/s} \\]
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Net Work, Not Individual Work</div>
    <div class="env-body">
        <p>The theorem involves <strong>net</strong> work (the total from all forces). If friction does \\(-50\\,\\text{J}\\) and your push does \\(+200\\,\\text{J}\\), the net work is \\(150\\,\\text{J}\\), and that is what equals \\(\\Delta K\\).</p>
    </div>
</div>`,
            visualizations: [
                {
                    id: 'viz-work-energy-block',
                    title: 'Work-Energy Theorem: Push a Block',
                    description: 'Apply a force to the glowing block on a frictionless surface. Watch the KE bar and net work counter grow together, confirming W_net = Delta K.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, originX: 40, originY: 260, height: 400 });
                        var mass = 2;
                        var forceMag = 3;
                        var blockX = 0, blockV = 0;
                        var trail = [];
                        var netWork = 0;
                        var applying = true;

                        VizEngine.createSlider(controls, 'F =', 0, 8, forceMag, 0.1, function(v) { forceMag = v; });
                        VizEngine.createSlider(controls, 'm =', 0.5, 10, mass, 0.5, function(v) { mass = v; });
                        VizEngine.createButton(controls, 'Reset', function() {
                            blockX = 0; blockV = 0; netWork = 0; trail = []; applying = true;
                        });
                        VizEngine.createButton(controls, 'Stop Force', function() { applying = !applying; });

                        function draw(ts) {
                            var dt = 0.016;
                            var F = applying ? forceMag : 0;
                            var a = F / mass;

                            var dx = blockV * dt + 0.5 * a * dt * dt;
                            blockV += a * dt;
                            blockX += dx;
                            netWork += F * dx;

                            // Wrap
                            if (blockX > 18) { blockX = 0; trail = []; }

                            trail.push([blockX, 0.5]);
                            if (trail.length > 120) trail.shift();

                            viz.clear();
                            var ctx = viz.ctx;

                            // Background gradient
                            var bgGrad = ctx.createLinearGradient(0, 0, 0, viz.height);
                            bgGrad.addColorStop(0, '#0c0c20');
                            bgGrad.addColorStop(1, '#08081a');
                            ctx.fillStyle = bgGrad;
                            ctx.fillRect(0, 0, viz.width, viz.height);

                            viz.drawGrid(1);
                            viz.drawGround(0);

                            // Trail
                            viz.drawTrail(trail, viz.colors.cyan, 0.5);

                            // Block
                            var bw = 1.2, bh = 0.8;
                            viz.drawPolygon(
                                [[blockX - bw/2, 0.1], [blockX + bw/2, 0.1], [blockX + bw/2, 0.1 + bh], [blockX - bw/2, 0.1 + bh]],
                                '#1a3a6a', viz.colors.cyan, 2
                            );

                            // Glow
                            var speed = Math.abs(blockV);
                            var scr = viz.toScreen(blockX, 0.5);
                            var glowR = 20 + speed * 8;
                            var glow = ctx.createRadialGradient(scr[0], scr[1], 5, scr[0], scr[1], glowR);
                            glow.addColorStop(0, viz.colors.cyan + '44');
                            glow.addColorStop(1, viz.colors.cyan + '00');
                            ctx.fillStyle = glow;
                            ctx.beginPath(); ctx.arc(scr[0], scr[1], glowR, 0, Math.PI * 2); ctx.fill();

                            // Force arrow
                            if (applying && forceMag > 0.05) {
                                viz.drawVector(blockX - bw/2 - 0.1, 0.5, -forceMag * 0.4, 0, viz.colors.orange, null, 3, 12);
                                // Reverse: push from left
                                viz.drawVector(blockX - bw/2, 0.5, 0, 0, viz.colors.orange, null, 0, 0);
                                // Actually show push from left
                                ctx.save();
                                ctx.shadowColor = viz.colors.orange; ctx.shadowBlur = 8;
                                var arrowFrom = viz.toScreen(blockX - bw/2 - forceMag * 0.5, 0.5);
                                var arrowTo = viz.toScreen(blockX - bw/2, 0.5);
                                ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 3;
                                ctx.beginPath(); ctx.moveTo(arrowFrom[0], arrowFrom[1]); ctx.lineTo(arrowTo[0], arrowTo[1]); ctx.stroke();
                                // Arrowhead
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath();
                                ctx.moveTo(arrowTo[0], arrowTo[1]);
                                ctx.lineTo(arrowTo[0] - 10, arrowTo[1] - 5);
                                ctx.lineTo(arrowTo[0] - 10, arrowTo[1] + 5);
                                ctx.closePath(); ctx.fill();
                                ctx.restore();
                                viz.screenText('F = ' + forceMag.toFixed(1) + ' N', arrowFrom[0] - 10, arrowFrom[1] - 15, viz.colors.orange, 11, 'center');
                            }

                            // Velocity arrow
                            if (blockV > 0.05) {
                                viz.drawVector(blockX + bw/2 + 0.2, 0.5, blockV * 0.3, 0, viz.colors.green, 'v', 2, 9);
                            }

                            // Energy bars
                            var ke = 0.5 * mass * blockV * blockV;
                            var barX = 20, barY = 40, barW = 22, barH = 150;
                            var maxE = Math.max(50, ke * 1.3, netWork * 1.3);

                            // KE bar
                            ctx.fillStyle = '#1a1a40';
                            ctx.fillRect(barX, barY, barW, barH);
                            var keH = (ke / maxE) * barH;
                            var keGrad = ctx.createLinearGradient(0, barY + barH, 0, barY + barH - keH);
                            keGrad.addColorStop(0, viz.colors.orange);
                            keGrad.addColorStop(1, viz.colors.yellow);
                            ctx.fillStyle = keGrad;
                            ctx.fillRect(barX, barY + barH - keH, barW, keH);
                            ctx.save();
                            ctx.shadowColor = viz.colors.orange; ctx.shadowBlur = keH > 2 ? 10 : 0;
                            ctx.fillRect(barX, barY + barH - keH, barW, Math.min(keH, 3));
                            ctx.restore();
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.strokeRect(barX, barY, barW, barH);
                            viz.screenText('KE', barX + barW/2, barY + barH + 14, viz.colors.orange, 11);
                            viz.screenText(ke.toFixed(1) + 'J', barX + barW/2, barY - 10, viz.colors.orange, 10);

                            // W_net bar
                            var barX2 = barX + barW + 10;
                            ctx.fillStyle = '#1a1a40';
                            ctx.fillRect(barX2, barY, barW, barH);
                            var wH = (netWork / maxE) * barH;
                            var wGrad = ctx.createLinearGradient(0, barY + barH, 0, barY + barH - wH);
                            wGrad.addColorStop(0, viz.colors.green);
                            wGrad.addColorStop(1, viz.colors.teal);
                            ctx.fillStyle = wGrad;
                            ctx.fillRect(barX2, barY + barH - wH, barW, wH);
                            ctx.save();
                            ctx.shadowColor = viz.colors.green; ctx.shadowBlur = wH > 2 ? 10 : 0;
                            ctx.fillRect(barX2, barY + barH - wH, barW, Math.min(wH, 3));
                            ctx.restore();
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.strokeRect(barX2, barY, barW, barH);
                            viz.screenText('W', barX2 + barW/2, barY + barH + 14, viz.colors.green, 11);
                            viz.screenText(netWork.toFixed(1) + 'J', barX2 + barW/2, barY - 10, viz.colors.green, 10);

                            // Info panel
                            ctx.fillStyle = '#0c0c20cc';
                            ctx.fillRect(viz.width - 230, 10, 220, 100);
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.strokeRect(viz.width - 230, 10, 220, 100);

                            viz.screenText('W_net = Delta K', viz.width - 120, 28, viz.colors.white, 14);
                            viz.screenText('v = ' + blockV.toFixed(2) + ' m/s', viz.width - 120, 50, viz.colors.cyan, 12);
                            viz.screenText('KE = ' + ke.toFixed(1) + ' J', viz.width - 120, 68, viz.colors.orange, 12);
                            viz.screenText('W_net = ' + netWork.toFixed(1) + ' J', viz.width - 120, 86, viz.colors.green, 12);

                            // Match indicator
                            var diff = Math.abs(ke - netWork);
                            var matchColor = diff < 0.5 ? viz.colors.green : viz.colors.yellow;
                            viz.screenText('Match: ' + (diff < 0.5 ? 'YES' : 'approx'), viz.width - 120, 104, matchColor, 10);
                        }

                        viz.animate(draw);
                        return { stopAnimation: function() { viz.stopAnimation(); } };
                    }
                }
            ],
            exercises: [
                {
                    question: 'A \\(3\\,\\text{kg}\\) object moves at \\(4\\,\\text{m/s}\\). After a net force does \\(51\\,\\text{J}\\) of work on it, what is its new speed?',
                    hint: 'Use \\(W_{\\text{net}} = \\frac{1}{2}mv_f^2 - \\frac{1}{2}mv_i^2\\) and solve for \\(v_f\\).',
                    solution: '\\(K_i = \\frac{1}{2}(3)(16) = 24\\,\\text{J}\\). \\(K_f = 24 + 51 = 75\\,\\text{J}\\). \\(v_f = \\sqrt{2 \\times 75 / 3} = \\sqrt{50} \\approx 7.07\\,\\text{m/s}\\).'
                }
            ]
        },
        // ============================================================
        // SECTION 3: Deriving from F=ma
        // ============================================================
        {
            id: 'ch11-sec03',
            title: 'Deriving from F=ma',
            content: `<h2>11.3 Deriving the Work-Energy Theorem from \\(F = ma\\)</h2>

<p>The work-energy theorem is not a new law; it follows directly from Newton's second law. The derivation reveals <em>why</em> kinetic energy has the form \\(\\frac{1}{2}mv^2\\).</p>

<div class="env-block theorem">
    <div class="env-title">Derivation (Constant Force, 1D)</div>
    <div class="env-body">
        <p>Starting from \\(F_{\\text{net}} = ma\\), we use the kinematic identity \\(v_f^2 = v_i^2 + 2ad\\):</p>
        \\[ a = \\frac{v_f^2 - v_i^2}{2d} \\]
        <p>Substitute into \\(F_{\\text{net}} = ma\\):</p>
        \\[ F_{\\text{net}} = m \\cdot \\frac{v_f^2 - v_i^2}{2d} \\]
        <p>Multiply both sides by \\(d\\):</p>
        \\[ F_{\\text{net}} \\cdot d = \\frac{1}{2}mv_f^2 - \\frac{1}{2}mv_i^2 \\]
        <p>The left side is \\(W_{\\text{net}}\\). The right side is \\(\\Delta K\\). This completes the proof.</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">The General Derivation (Calculus)</div>
    <div class="env-body">
        <p>For a variable force in 1D, use \\(F = m\\frac{dv}{dt}\\) and the chain rule \\(\\frac{dv}{dt} = \\frac{dv}{dx}\\frac{dx}{dt} = v\\frac{dv}{dx}\\):</p>
        \\[ W = \\int_{x_i}^{x_f} F\\,dx = \\int_{x_i}^{x_f} mv\\frac{dv}{dx}\\,dx = m\\int_{v_i}^{v_f} v\\,dv = \\frac{1}{2}mv_f^2 - \\frac{1}{2}mv_i^2 \\]
        <p>This proves the theorem for <em>any</em> force, not just constant forces.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Why This Matters</div>
    <div class="env-body">
        <p>The derivation shows that \\(\\frac{1}{2}mv^2\\) is not an arbitrary definition; it is <em>forced</em> upon us by Newton's second law. Any attempt to define "energy of motion" that is consistent with \\(F = ma\\) inevitably leads to \\(\\frac{1}{2}mv^2\\).</p>
    </div>
</div>`,
            visualizations: [],
            exercises: [
                {
                    question: 'Derive the work-energy theorem for a constant force using the equations \\(v_f^2 = v_i^2 + 2ad\\) and \\(F = ma\\). Show each step.',
                    solution: 'From \\(v_f^2 = v_i^2 + 2ad\\), we get \\(a = (v_f^2 - v_i^2)/(2d)\\). Substituting into \\(F = ma\\): \\(F = m(v_f^2 - v_i^2)/(2d)\\). Multiplying by \\(d\\): \\(Fd = \\frac{1}{2}mv_f^2 - \\frac{1}{2}mv_i^2\\), i.e., \\(W_{\\text{net}} = \\Delta K\\).'
                }
            ]
        },
        // ============================================================
        // SECTION 4: Applications
        // ============================================================
        {
            id: 'ch11-sec04',
            title: 'Applications',
            content: `<h2>11.4 Applications of the Work-Energy Theorem</h2>

<p>The work-energy theorem is often the fastest route to finding speeds, stopping distances, and required forces. It is especially powerful when the path details are complicated but the net work is simple.</p>

<div class="env-block example">
    <div class="env-title">Example 11.3 &mdash; Stopping Distance</div>
    <div class="env-body">
        <p>A \\(1500\\,\\text{kg}\\) car traveling at \\(20\\,\\text{m/s}\\) brakes to a stop. The braking force is \\(6000\\,\\text{N}\\). Find the stopping distance.</p>
        \\[ W_{\\text{net}} = \\Delta K \\]
        \\[ -6000 \\cdot d = 0 - \\tfrac{1}{2}(1500)(20)^2 \\]
        \\[ -6000d = -300{,}000 \\]
        \\[ d = 50\\,\\text{m} \\]
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 11.4 &mdash; Speed at Bottom of a Slide</div>
    <div class="env-body">
        <p>A child (\\(m = 30\\,\\text{kg}\\)) starts from rest at the top of a \\(3\\,\\text{m}\\) high frictionless slide. Find the speed at the bottom.</p>
        <p>The net work is done by gravity (the normal force is perpendicular to motion):</p>
        \\[ W_{\\text{net}} = mgh = (30)(10)(3) = 900\\,\\text{J} \\]
        \\[ 900 = \\tfrac{1}{2}(30)v^2 - 0 \\quad \\Rightarrow \\quad v = \\sqrt{60} \\approx 7.75\\,\\text{m/s} \\]
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-roller-track"></div>

<div class="env-block remark">
    <div class="env-title">When to Use the Work-Energy Theorem</div>
    <div class="env-body">
        <p>Use it whenever you need to relate <em>forces and distances</em> to <em>speeds</em>, especially when:</p>
        <ul>
            <li>The path is curved or complicated (the theorem cares only about net work, not path details)</li>
            <li>You need the final speed but not the time of travel</li>
            <li>Multiple forces act simultaneously</li>
        </ul>
    </div>
</div>`,
            visualizations: [
                {
                    id: 'viz-roller-track',
                    title: 'Roller Track: KE and Speed Along Varying Height',
                    description: 'A ball rolls along a track of varying height. Watch the KE bar and speed readout update in real time as gravity does work.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 35, originX: 30, originY: 330, height: 400 });
                        var g = 10;
                        var mass = 1;
                        var ballParam = 0; // parametric position along track
                        var ballSpeed = 0;
                        var trail = [];
                        var paused = false;

                        VizEngine.createSlider(controls, 'm =', 0.5, 5, mass, 0.5, function(v) { mass = v; });
                        VizEngine.createButton(controls, 'Reset', function() {
                            ballParam = 0; ballSpeed = 0; trail = [];
                        });
                        VizEngine.createButton(controls, 'Pause/Play', function() { paused = !paused; });

                        // Track shape: y(x) as a smooth curve
                        function trackY(x) {
                            return 6 - 2.5 * Math.sin(x * 0.35) - 1.5 * Math.cos(x * 0.7) + 0.5 * Math.sin(x * 0.15);
                        }

                        function trackDY(x) {
                            var h = 0.001;
                            return (trackY(x + h) - trackY(x - h)) / (2 * h);
                        }

                        var trackLen = 20;
                        var startY = trackY(0);

                        function draw(ts) {
                            if (!paused) {
                                var dt = 0.016;
                                var x = ballParam;
                                var dy = trackDY(x);
                                var slope = Math.atan(dy);

                                // Component of gravity along track
                                var aT = -g * Math.sin(slope);
                                // ds = dx * sqrt(1 + dy^2)
                                var dsFactor = Math.sqrt(1 + dy * dy);

                                ballSpeed += aT * dt;
                                var ds = ballSpeed * dt;
                                var dx = ds / dsFactor;
                                ballParam += dx;

                                // Clamp
                                if (ballParam < 0) { ballParam = 0; ballSpeed = Math.abs(ballSpeed) * 0.5; }
                                if (ballParam > trackLen) { ballParam = trackLen; ballSpeed = -Math.abs(ballSpeed) * 0.5; }
                            }

                            var bx = ballParam;
                            var by = trackY(bx);

                            trail.push([bx, by + 0.15]);
                            if (trail.length > 100) trail.shift();

                            viz.clear();
                            var ctx = viz.ctx;

                            // Background
                            var bgGrad = ctx.createLinearGradient(0, 0, 0, viz.height);
                            bgGrad.addColorStop(0, '#0c0c20');
                            bgGrad.addColorStop(1, '#08081a');
                            ctx.fillStyle = bgGrad;
                            ctx.fillRect(0, 0, viz.width, viz.height);

                            viz.drawGrid(1);

                            // Draw track
                            ctx.strokeStyle = viz.colors.purple;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            var first = true;
                            for (var i = 0; i <= 400; i++) {
                                var xx = (i / 400) * trackLen;
                                var yy = trackY(xx);
                                var sp = viz.toScreen(xx, yy);
                                if (first) { ctx.moveTo(sp[0], sp[1]); first = false; }
                                else ctx.lineTo(sp[0], sp[1]);
                            }
                            ctx.stroke();

                            // Trail
                            viz.drawTrail(trail, viz.colors.cyan, 0.4);

                            // Ball
                            viz.drawBall(bx, by + 0.15, 0.2, viz.colors.cyan, 3);

                            // Velocity arrow
                            var dy2 = trackDY(bx);
                            var angle = Math.atan(dy2);
                            var vx = ballSpeed * Math.cos(angle) * 0.15;
                            var vy = ballSpeed * Math.sin(angle) * 0.15;
                            if (Math.abs(ballSpeed) > 0.3) {
                                viz.drawVector(bx, by + 0.15, vx, vy, viz.colors.green, null, 2, 8);
                            }

                            // Energy calculations
                            var currentH = by;
                            var ke = 0.5 * mass * ballSpeed * ballSpeed;
                            var pe = mass * g * (currentH - 1); // relative to bottom
                            var totalE = mass * g * (startY - 1);

                            // Energy bars
                            viz.drawEnergyBars(viz.width - 100, viz.height - 50, 24, 140, ke, pe, totalE);

                            // Speed readout
                            ctx.fillStyle = '#0c0c20cc';
                            ctx.fillRect(10, 10, 180, 65);
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.strokeRect(10, 10, 180, 65);
                            viz.screenText('Speed: ' + Math.abs(ballSpeed).toFixed(2) + ' m/s', 100, 28, viz.colors.green, 13);
                            viz.screenText('Height: ' + currentH.toFixed(2) + ' m', 100, 48, viz.colors.blue, 12);
                            viz.screenText('KE: ' + ke.toFixed(1) + ' J  |  W_grav: ' + (mass * g * (startY - currentH)).toFixed(1) + ' J', 100, 65, viz.colors.yellow, 10);
                        }

                        viz.animate(draw);
                        return { stopAnimation: function() { viz.stopAnimation(); } };
                    }
                }
            ],
            exercises: [
                {
                    question: 'A \\(1000\\,\\text{kg}\\) car traveling at \\(25\\,\\text{m/s}\\) brakes with a force of \\(5000\\,\\text{N}\\). How far does it travel before stopping?',
                    hint: 'The braking force does negative work. Set \\(W_{\\text{net}} = \\Delta K\\) and solve for \\(d\\).',
                    solution: '\\(-5000 \\cdot d = 0 - \\frac{1}{2}(1000)(625) = -312{,}500\\). So \\(d = 312{,}500/5000 = 62.5\\,\\text{m}\\).'
                }
            ]
        },
        // ============================================================
        // SECTION 5: Variable Forces and Integration Preview
        // ============================================================
        {
            id: 'ch11-sec05',
            title: 'Variable Forces & Integration',
            content: `<h2>11.5 Variable Forces and the Integration Preview</h2>

<p>We proved the work-energy theorem for constant forces using kinematics. For variable forces, the proof uses calculus, but the result is the same: net work still equals \\(\\Delta K\\).</p>

<div class="env-block theorem">
    <div class="env-title">Work-Energy Theorem (Variable Force)</div>
    <div class="env-body">
        <p>For a net force \\(F_{\\text{net}}(x)\\) that varies with position:</p>
        \\[ W_{\\text{net}} = \\int_{x_i}^{x_f} F_{\\text{net}}(x)\\,dx = \\frac{1}{2}mv_f^2 - \\frac{1}{2}mv_i^2 \\]
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Visual Proof</div>
    <div class="env-body">
        <p>On the \\(F\\)-vs-\\(x\\) graph, the area under the net force curve from \\(x_i\\) to \\(x_f\\) equals the change in \\(\\frac{1}{2}mv^2\\). This connection between "area under a curve" and "change in a quantity" is exactly what the fundamental theorem of calculus describes.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-fx-ke-match"></div>

<div class="env-block example">
    <div class="env-title">Example 11.5 &mdash; Spring Launch</div>
    <div class="env-body">
        <p>A spring (\\(k = 500\\,\\text{N/m}\\)) compressed by \\(0.2\\,\\text{m}\\) launches a \\(0.4\\,\\text{kg}\\) ball. Find the launch speed.</p>
        <p>The spring does work equal to its stored energy:</p>
        \\[ W_{\\text{spring}} = \\frac{1}{2}kx^2 = \\frac{1}{2}(500)(0.04) = 10\\,\\text{J} \\]
        \\[ 10 = \\frac{1}{2}(0.4)v^2 \\quad \\Rightarrow \\quad v = \\sqrt{50} \\approx 7.07\\,\\text{m/s} \\]
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Looking Ahead</div>
    <div class="env-body">
        <p>The work-energy theorem is powerful, but it requires computing the work done by <em>every</em> force. In the next two chapters, we introduce <strong>potential energy</strong> and <strong>energy conservation</strong>, which let us handle gravity and springs without computing their work explicitly each time. These ideas build directly on the foundation laid here.</p>
    </div>
</div>`,
            visualizations: [
                {
                    id: 'viz-fx-ke-match',
                    title: 'F(x) Area = Change in KE',
                    description: 'Watch the shaded area under the force curve grow, and see it match the change in kinetic energy exactly.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40, originX: 60, originY: 300, height: 400 });
                        var mass = 1;
                        var pos = 0, vel = 0;
                        var running = false;
                        var history = [];

                        function forceFunc(x) {
                            return 3 * Math.sin(x * 0.8) + 2 + 0.5 * Math.cos(x * 1.5);
                        }

                        VizEngine.createSlider(controls, 'm =', 0.5, 5, mass, 0.5, function(v) { mass = v; pos = 0; vel = 0; history = []; });
                        VizEngine.createButton(controls, 'Launch', function() { running = true; pos = 0; vel = 0.5; history = []; });
                        VizEngine.createButton(controls, 'Reset', function() { running = false; pos = 0; vel = 0; history = []; });

                        function draw(ts) {
                            if (running) {
                                var dt = 0.008;
                                for (var step = 0; step < 3; step++) {
                                    var F = forceFunc(pos);
                                    var a = F / mass;
                                    vel += a * dt;
                                    pos += vel * dt;
                                    if (pos > 14) { running = false; }
                                }
                                history.push({ x: pos, v: vel });
                                if (history.length > 2000) history.shift();
                            }

                            viz.clear();
                            var ctx = viz.ctx;

                            // Background
                            ctx.fillStyle = '#0c0c20';
                            ctx.fillRect(0, 0, viz.width, viz.height);

                            viz.drawGrid(1);
                            viz.drawAxes('x (m)', 'F (N)');

                            // Shade area from 0 to pos
                            if (pos > 0.02) {
                                ctx.beginPath();
                                var s0 = viz.toScreen(0, 0);
                                ctx.moveTo(s0[0], s0[1]);
                                var steps = Math.floor(pos * 20);
                                for (var i = 0; i <= steps; i++) {
                                    var xx = (i / steps) * pos;
                                    var yy = forceFunc(xx);
                                    var sp = viz.toScreen(xx, yy);
                                    ctx.lineTo(sp[0], sp[1]);
                                }
                                var sEnd = viz.toScreen(pos, 0);
                                ctx.lineTo(sEnd[0], sEnd[1]);
                                ctx.closePath();

                                var grad = ctx.createLinearGradient(s0[0], 0, sEnd[0], 0);
                                grad.addColorStop(0, 'rgba(63,185,160,0.25)');
                                grad.addColorStop(1, 'rgba(88,166,255,0.35)');
                                ctx.fillStyle = grad;
                                ctx.fill();
                            }

                            // F(x) curve
                            viz.drawFunction(forceFunc, -0.5, 15, viz.colors.blue, 2.5);

                            // Ball position on x-axis
                            if (pos > 0) {
                                viz.drawBall(pos, -0.8, 0.15, viz.colors.cyan, 3);
                                viz.drawSegment(pos, 0, pos, forceFunc(pos), viz.colors.orange, 1, true);
                            }

                            // Compute W_net numerically
                            var workNet = 0;
                            var dx = 0.01;
                            for (var j = 0; j < pos; j += dx) {
                                workNet += forceFunc(j) * dx;
                            }
                            var ke = 0.5 * mass * vel * vel;
                            var keInit = 0.5 * mass * 0.5 * 0.5; // initial v=0.5
                            var deltaKE = ke - keInit;

                            // Info
                            ctx.fillStyle = '#0c0c20cc';
                            ctx.fillRect(viz.width - 220, 10, 210, 90);
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.strokeRect(viz.width - 220, 10, 210, 90);

                            viz.screenText('W_net (area) = ' + workNet.toFixed(1) + ' J', viz.width - 115, 30, viz.colors.teal, 12);
                            viz.screenText('Delta KE = ' + deltaKE.toFixed(1) + ' J', viz.width - 115, 52, viz.colors.orange, 12);
                            viz.screenText('v = ' + vel.toFixed(2) + ' m/s', viz.width - 115, 74, viz.colors.cyan, 12);

                            var match = Math.abs(workNet - deltaKE) < 1.5;
                            viz.screenText(match ? 'W = Delta K  (verified)' : '', viz.width - 115, 92, viz.colors.green, 10);
                        }

                        viz.animate(draw);
                        return { stopAnimation: function() { viz.stopAnimation(); } };
                    }
                }
            ],
            exercises: [
                {
                    question: 'A spring with \\(k = 800\\,\\text{N/m}\\) is compressed \\(0.15\\,\\text{m}\\) and launches a \\(0.2\\,\\text{kg}\\) ball. What is the ball\'s speed as it leaves the spring?',
                    hint: 'The work done by the spring equals \\(\\frac{1}{2}kx^2\\). Set this equal to \\(\\frac{1}{2}mv^2\\).',
                    solution: '\\(W = \\frac{1}{2}(800)(0.0225) = 9\\,\\text{J}\\). \\(9 = \\frac{1}{2}(0.2)v^2\\), so \\(v = \\sqrt{90} \\approx 9.49\\,\\text{m/s}\\).'
                }
            ]
        }
    ]
});
