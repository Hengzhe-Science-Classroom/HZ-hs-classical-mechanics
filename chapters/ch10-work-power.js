// === Chapter 10: Work & Power ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch10',
    number: 10,
    title: 'Work & Power',
    subtitle: 'Quantifying energy transfer through forces acting over distances',
    sections: [
        // ============================================================
        // SECTION 1: Work Defined
        // ============================================================
        {
            id: 'ch10-sec01',
            title: 'Work Defined',
            content: `<h2>10.1 Work Defined</h2>

<div class="env-block intuition">
    <div class="env-title">Chapter Overview</div>
    <div class="env-body">
        <p>In everyday language, "work" means effort. In physics, <strong>work</strong> has a precise definition tied to <em>force</em> and <em>displacement</em>. A force does work on an object only when it causes the object to move. This chapter develops the concept of work, extends it to angled forces and variable forces, and introduces <strong>power</strong> as the rate of doing work.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 10.1 &mdash; Work (Constant Force, Same Direction)</div>
    <div class="env-body">
        <p>When a constant force \\(F\\) acts on an object that moves a displacement \\(d\\) in the same direction as the force, the <strong>work</strong> done by that force is</p>
        \\[ W = Fd \\]
        <p>Work is a <strong>scalar</strong> quantity. Its SI unit is the <strong>joule</strong> (J), where \\(1\\,\\text{J} = 1\\,\\text{N}\\cdot\\text{m}\\).</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Intuition</div>
    <div class="env-body">
        <p>Work measures <em>energy transfer</em>. When you push a box across the floor, you transfer energy from your muscles to the box (and to thermal energy via friction). The bigger the force and the farther you push, the more energy you transfer.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 10.1</div>
    <div class="env-body">
        <p>You push a crate with a constant horizontal force of \\(50\\,\\text{N}\\) across a floor for \\(4\\,\\text{m}\\). The work done by your push is</p>
        \\[ W = Fd = (50)(4) = 200\\,\\text{J} \\]
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>Notice that only the component of force along the direction of motion does work. If you carry a heavy box horizontally at constant speed, your upward force does <em>no</em> work on the box, because the displacement is horizontal while your supporting force is vertical.</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Common Misconception</div>
    <div class="env-body">
        <p>"If I'm exerting a force, I must be doing work." Not true. A person holding a heavy suitcase stationary does no work on it (\\(d = 0\\)). The normal force on a box sliding across a flat floor does no work (the force is perpendicular to the displacement).</p>
    </div>
</div>`,
            visualizations: [],
            exercises: [
                {
                    question: 'A student pushes a \\(20\\,\\text{kg}\\) desk \\(3\\,\\text{m}\\) across the floor with a horizontal force of \\(80\\,\\text{N}\\). How much work does the student do?',
                    hint: 'The force and displacement are in the same direction. Use \\(W = Fd\\).',
                    solution: '\\(W = Fd = (80)(3) = 240\\,\\text{J}\\).'
                }
            ]
        },
        // ============================================================
        // SECTION 2: Work by Angled Forces
        // ============================================================
        {
            id: 'ch10-sec02',
            title: 'Work by Angled Forces',
            content: `<h2>10.2 Work by Angled Forces</h2>

<p>Often the force is not aligned with the displacement. When you pull a sled with a rope at an angle, only part of your pull moves the sled forward. We need a formula that captures this.</p>

<div class="env-block definition">
    <div class="env-title">Definition 10.2 &mdash; Work (General, Constant Force)</div>
    <div class="env-body">
        <p>When a constant force \\(\\vec{F}\\) of magnitude \\(F\\) acts at angle \\(\\theta\\) to the displacement \\(\\vec{d}\\) of magnitude \\(d\\), the work done is</p>
        \\[ W = Fd\\cos\\theta \\]
        <p>Equivalently, using the <strong>dot product</strong>: \\(W = \\vec{F} \\cdot \\vec{d}\\).</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Force Decomposition</div>
    <div class="env-body">
        <p>Decompose \\(\\vec{F}\\) into two components:</p>
        <ul>
            <li>\\(F_{\\parallel} = F\\cos\\theta\\) (along the displacement): this component does the work.</li>
            <li>\\(F_{\\perp} = F\\sin\\theta\\) (perpendicular to displacement): this component does <em>no</em> work.</li>
        </ul>
        <p>So \\(W = F_{\\parallel} \\cdot d = (F\\cos\\theta)\\,d\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-work-angle"></div>

<div class="env-block example">
    <div class="env-title">Example 10.2</div>
    <div class="env-body">
        <p>A child pulls a wagon with a force of \\(30\\,\\text{N}\\) along a rope that makes \\(25^\\circ\\) with the horizontal. The wagon moves \\(10\\,\\text{m}\\) horizontally.</p>
        \\[ W = Fd\\cos\\theta = (30)(10)\\cos 25^\\circ = 300 \\times 0.906 = 271.9\\,\\text{J} \\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Key Result: Angle Dependence of Work</div>
    <div class="env-body">
        <p>The sign and magnitude of work depend critically on the angle \\(\\theta\\) between force and displacement:</p>
        <ul>
            <li>\\(\\theta = 0^\\circ\\): \\(W = Fd\\) (maximum work; force fully along motion)</li>
            <li>\\(0^\\circ < \\theta < 90^\\circ\\): \\(W > 0\\) (positive work; force has forward component)</li>
            <li>\\(\\theta = 90^\\circ\\): \\(W = 0\\) (zero work; force perpendicular to motion)</li>
            <li>\\(90^\\circ < \\theta < 180^\\circ\\): \\(W < 0\\) (negative work; force opposes motion)</li>
            <li>\\(\\theta = 180^\\circ\\): \\(W = -Fd\\) (maximum negative work; force directly opposes motion)</li>
        </ul>
    </div>
</div>`,
            visualizations: [
                {
                    id: 'viz-work-angle',
                    title: 'Interactive Work Calculator: \\(W = Fd\\cos\\theta\\)',
                    description: 'Drag the force arrow tip to change the force magnitude and angle. Watch the work, force decomposition, and cos(theta) update live.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40, originX: 120, originY: 280, height: 400 });
                        var forceMag = 3.0;
                        var angle = 30;
                        var displacement = 5.0;

                        VizEngine.createSlider(controls, 'F =', 0.5, 6, forceMag, 0.1, function(v) { forceMag = v; });
                        VizEngine.createSlider(controls, 'theta =', 0, 180, angle, 1, function(v) { angle = v; });
                        VizEngine.createSlider(controls, 'd =', 1, 8, displacement, 0.1, function(v) { displacement = v; });

                        var t0 = performance.now();
                        function draw(ts) {
                            var elapsed = (ts - t0) / 1000;
                            viz.clear();
                            viz.drawGrid(1);

                            // Ground
                            viz.drawGround(-0.5);

                            // Block
                            var bx = 0, by = 0.3;
                            var bw = 1.5, bh = 1.0;
                            viz.drawPolygon(
                                [[bx - bw/2, by], [bx + bw/2, by], [bx + bw/2, by + bh], [bx - bw/2, by + bh]],
                                '#2a2a5a', viz.colors.blue, 2
                            );
                            // Block label
                            viz.drawText('m', bx, by + bh/2, viz.colors.white, 14);

                            // Displacement arrow (along ground)
                            var dEnd = displacement;
                            viz.drawVector(bx, -0.15, dEnd, 0, viz.colors.teal, 'd = ' + displacement.toFixed(1) + ' m', 2, 10);

                            // Force vector from block center
                            var rad = angle * Math.PI / 180;
                            var fx = forceMag * Math.cos(rad);
                            var fy = forceMag * Math.sin(rad);
                            var startX = bx + bw/2;
                            var startY = by + bh/2;

                            // Force decomposition (dashed)
                            if (Math.abs(fx) > 0.01) {
                                viz.drawSegment(startX, startY, startX + fx, startY, viz.colors.orange, 1.5, true);
                                viz.drawVector(startX, startY, fx, 0, viz.colors.orange + '88', 'F cos theta', 1.5, 7);
                            }
                            if (Math.abs(fy) > 0.01) {
                                viz.drawSegment(startX + fx, startY, startX + fx, startY + fy, viz.colors.purple, 1.5, true);
                                viz.drawVector(startX, startY, 0, fy, viz.colors.purple + '88', 'F sin theta', 1.5, 7);
                            }

                            // Main force vector (with glow)
                            viz.drawVector(startX, startY, fx, fy, viz.colors.yellow, 'F = ' + forceMag.toFixed(1) + ' N', 3, 12);

                            // Angle arc
                            if (angle > 2 && angle < 178) {
                                viz.drawAngle(startX, startY, 0, rad, 0.7, viz.colors.yellow, angle.toFixed(0) + '\u00B0');
                            }

                            // Work calculation
                            var work = forceMag * displacement * Math.cos(rad);
                            var workColor = work > 0.01 ? viz.colors.green : (work < -0.01 ? viz.colors.red : viz.colors.text);

                            // Info panel
                            var ctx = viz.ctx;
                            ctx.fillStyle = '#0c0c20cc';
                            ctx.fillRect(viz.width - 250, 10, 240, 120);
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.strokeRect(viz.width - 250, 10, 240, 120);

                            viz.screenText('W = Fd cos theta', viz.width - 130, 30, viz.colors.white, 14);
                            viz.screenText('W = ' + forceMag.toFixed(1) + ' x ' + displacement.toFixed(1) + ' x cos(' + angle.toFixed(0) + '\u00B0)', viz.width - 130, 55, viz.colors.text, 11);
                            viz.screenText('W = ' + work.toFixed(2) + ' J', viz.width - 130, 80, workColor, 16);
                            viz.screenText('cos(' + angle.toFixed(0) + '\u00B0) = ' + Math.cos(rad).toFixed(3), viz.width - 130, 105, viz.colors.cyan, 11);

                            // Glowing work bar at bottom
                            var barX = 20, barY = viz.height - 30, barW = viz.width - 40, barH = 18;
                            ctx.fillStyle = '#1a1a40';
                            ctx.fillRect(barX, barY, barW, barH);
                            var maxWork = 6 * 8;
                            var frac = VizEngine.clamp(work / maxWork, -1, 1);
                            var midX = barX + barW / 2;
                            if (frac >= 0) {
                                var grad = ctx.createLinearGradient(midX, 0, midX + frac * barW / 2, 0);
                                grad.addColorStop(0, viz.colors.green + '44');
                                grad.addColorStop(1, viz.colors.green);
                                ctx.fillStyle = grad;
                                ctx.fillRect(midX, barY, frac * barW / 2, barH);
                            } else {
                                var grad2 = ctx.createLinearGradient(midX + frac * barW / 2, 0, midX, 0);
                                grad2.addColorStop(0, viz.colors.red);
                                grad2.addColorStop(1, viz.colors.red + '44');
                                ctx.fillStyle = grad2;
                                ctx.fillRect(midX + frac * barW / 2, barY, -frac * barW / 2, barH);
                            }
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.strokeRect(barX, barY, barW, barH);
                            // Center mark
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(midX, barY); ctx.lineTo(midX, barY + barH); ctx.stroke();
                            viz.screenText('Work', barX + barW / 2, barY - 6, viz.colors.text, 10);
                        }

                        viz.animate(draw);
                        return { stopAnimation: function() { viz.stopAnimation(); } };
                    }
                }
            ],
            exercises: [
                {
                    question: 'A worker pulls a crate \\(6\\,\\text{m}\\) along the floor by applying a \\(100\\,\\text{N}\\) force at \\(37^\\circ\\) above horizontal. How much work does the worker do?',
                    hint: 'Use \\(W = Fd\\cos\\theta\\). Remember \\(\\cos 37^\\circ \\approx 0.80\\).',
                    solution: '\\(W = (100)(6)\\cos 37^\\circ = 600 \\times 0.80 = 480\\,\\text{J}\\).'
                }
            ]
        },
        // ============================================================
        // SECTION 3: Positive, Negative, and Zero Work
        // ============================================================
        {
            id: 'ch10-sec03',
            title: 'Positive, Negative & Zero Work',
            content: `<h2>10.3 Positive, Negative, and Zero Work</h2>

<p>The sign of work tells us about the <em>direction</em> of energy transfer.</p>

<div class="env-block definition">
    <div class="env-title">Classification of Work by Sign</div>
    <div class="env-body">
        <ul>
            <li><strong>Positive work</strong> (\\(W > 0\\)): Force has a component in the direction of motion. Energy is transferred <em>to</em> the object, increasing its kinetic energy. Example: pushing a cart forward.</li>
            <li><strong>Negative work</strong> (\\(W < 0\\)): Force has a component opposing the motion. Energy is transferred <em>from</em> the object, decreasing its kinetic energy. Example: friction on a sliding block.</li>
            <li><strong>Zero work</strong> (\\(W = 0\\)): Force is perpendicular to motion, or the displacement is zero. No energy transfer occurs. Example: the normal force on a box sliding on flat ground.</li>
        </ul>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 10.3 &mdash; Multiple Forces on a Box</div>
    <div class="env-body">
        <p>A box slides \\(5\\,\\text{m}\\) to the right on a flat surface. The forces acting on it are:</p>
        <ul>
            <li>Applied push \\(F_{\\text{push}} = 40\\,\\text{N}\\) to the right: \\(W_{\\text{push}} = (40)(5) = +200\\,\\text{J}\\)</li>
            <li>Friction \\(f = 15\\,\\text{N}\\) to the left: \\(W_{f} = (15)(5)\\cos 180^\\circ = -75\\,\\text{J}\\)</li>
            <li>Normal force \\(N\\) upward: \\(W_{N} = Nd\\cos 90^\\circ = 0\\)</li>
            <li>Gravity \\(mg\\) downward: \\(W_{g} = mgd\\cos 90^\\circ = 0\\)</li>
        </ul>
        <p><strong>Net work:</strong> \\(W_{\\text{net}} = 200 + (-75) + 0 + 0 = 125\\,\\text{J}\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-work-signs"></div>

<div class="env-block remark">
    <div class="env-title">Total (Net) Work</div>
    <div class="env-body">
        <p>The <strong>net work</strong> on an object is the sum of the work done by all individual forces:</p>
        \\[ W_{\\text{net}} = \\sum_i W_i = \\sum_i F_i d\\cos\\theta_i \\]
        <p>Alternatively, compute the net force first and then \\(W_{\\text{net}} = F_{\\text{net}} \\cdot d\\). Both methods yield the same result.</p>
    </div>
</div>`,
            visualizations: [
                {
                    id: 'viz-work-signs',
                    title: 'Work Signs: Forces on a Sliding Block',
                    description: 'Watch the block move and see how each force contributes positive, negative, or zero work.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 35, originX: 60, originY: 250, height: 380 });
                        var running = true;
                        var blockX = 0;
                        var speed = 0;
                        var pushForce = 3.0;
                        var frictionForce = 1.0;

                        VizEngine.createSlider(controls, 'Push =', 0, 5, pushForce, 0.1, function(v) { pushForce = v; });
                        VizEngine.createSlider(controls, 'Friction =', 0, 4, frictionForce, 0.1, function(v) { frictionForce = v; });
                        var resetBtn = VizEngine.createButton(controls, 'Reset', function() { blockX = 0; speed = 0; wPush = 0; wFric = 0; });

                        var wPush = 0, wFric = 0;
                        var prevX = 0;

                        function draw(ts) {
                            var dt = 0.016;
                            var netF = pushForce - (speed > 0.01 ? frictionForce : 0);
                            var mass = 2;
                            var accel = netF / mass;

                            if (blockX < 12) {
                                speed = Math.max(0, speed + accel * dt);
                                var dx = speed * dt;
                                blockX += dx;
                                wPush += pushForce * dx * viz.scale;
                                if (speed > 0.01) wFric -= frictionForce * dx * viz.scale;
                            }

                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawGround(-0.5);

                            // Block
                            var bw = 1.2, bh = 0.9;
                            var bx = blockX, by = 0;
                            var pts = [[bx - bw/2, by], [bx + bw/2, by], [bx + bw/2, by + bh], [bx - bw/2, by + bh]];

                            // Glow behind block
                            var scr = viz.toScreen(bx, by + bh/2);
                            var ctx = viz.ctx;
                            var grad = ctx.createRadialGradient(scr[0], scr[1], 5, scr[0], scr[1], 50);
                            grad.addColorStop(0, viz.colors.blue + '33');
                            grad.addColorStop(1, viz.colors.blue + '00');
                            ctx.fillStyle = grad;
                            ctx.beginPath(); ctx.arc(scr[0], scr[1], 50, 0, Math.PI * 2); ctx.fill();

                            viz.drawPolygon(pts, '#1a2a5a', viz.colors.blue, 2);
                            viz.drawText('m', bx, by + bh/2, viz.colors.white, 13);

                            // Force arrows
                            viz.drawVector(bx + bw/2, by + bh/2, pushForce * 0.5, 0, viz.colors.green, 'Push', 2.5, 10);
                            if (speed > 0.01) {
                                viz.drawVector(bx - bw/2, by + bh * 0.3, -frictionForce * 0.5, 0, viz.colors.red, 'Friction', 2.5, 10);
                            }
                            viz.drawVector(bx, by + bh, 0, 0.6, viz.colors.purple, 'N', 1.5, 7);
                            viz.drawVector(bx, by, 0, -0.6, viz.colors.yellow, 'mg', 1.5, 7);

                            // Work tallies
                            var realWPush = pushForce * blockX;
                            var realWFric = speed > 0.01 ? -frictionForce * blockX : 0;
                            var wNet = realWPush + realWFric;

                            ctx.fillStyle = '#0c0c20cc';
                            ctx.fillRect(viz.width - 220, 10, 210, 130);
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.strokeRect(viz.width - 220, 10, 210, 130);

                            viz.screenText('Work Done:', viz.width - 115, 28, viz.colors.white, 13);
                            viz.screenText('W_push = +' + realWPush.toFixed(1) + ' J', viz.width - 115, 50, viz.colors.green, 12);
                            viz.screenText('W_fric = ' + realWFric.toFixed(1) + ' J', viz.width - 115, 70, viz.colors.red, 12);
                            viz.screenText('W_N = 0 J', viz.width - 115, 90, viz.colors.purple, 12);
                            viz.screenText('W_mg = 0 J', viz.width - 115, 110, viz.colors.yellow, 12);
                            viz.screenText('W_net = ' + wNet.toFixed(1) + ' J', viz.width - 115, 132, viz.colors.cyan, 13);
                        }

                        viz.animate(draw);
                        return { stopAnimation: function() { viz.stopAnimation(); } };
                    }
                }
            ],
            exercises: [
                {
                    question: 'Gravity acts on a ball thrown straight up. As the ball rises \\(3\\,\\text{m}\\), what is the work done by gravity? (Ball mass = \\(0.5\\,\\text{kg}\\), \\(g = 10\\,\\text{m/s}^2\\))',
                    hint: 'Gravity points downward while the displacement is upward, so \\(\\theta = 180^\\circ\\).',
                    solution: '\\(W_g = mgd\\cos 180^\\circ = (0.5)(10)(3)(-1) = -15\\,\\text{J}\\). Gravity does negative work on the rising ball.'
                }
            ]
        },
        // ============================================================
        // SECTION 4: Work by Varying Forces
        // ============================================================
        {
            id: 'ch10-sec04',
            title: 'Work by Varying Forces',
            content: `<h2>10.4 Work by Varying Forces</h2>

<p>So far we assumed constant forces. But many real forces vary with position: springs stretch, engines rev, friction changes on different surfaces. How do we compute work when \\(F\\) is not constant?</p>

<div class="env-block definition">
    <div class="env-title">Definition 10.3 &mdash; Work by a Variable Force</div>
    <div class="env-body">
        <p>If a force \\(F(x)\\) varies along the \\(x\\)-direction, the work done in moving from \\(x = a\\) to \\(x = b\\) is</p>
        \\[ W = \\int_a^b F(x)\\,dx \\]
        <p>Geometrically, this is the <strong>area under the \\(F\\)-vs-\\(x\\) graph</strong> between \\(a\\) and \\(b\\).</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">From Constant to Variable</div>
    <div class="env-body">
        <p>Think of it this way: divide the displacement into tiny intervals \\(\\Delta x\\). Over each tiny interval, the force is approximately constant, so the work in that piece is \\(\\Delta W \\approx F(x)\\,\\Delta x\\). Sum all the pieces and take the limit: you get the integral.</p>
        <p>This is exactly the Riemann-sum idea from calculus. The area under the \\(F(x)\\) curve equals the total work.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-fx-area"></div>

<div class="env-block example">
    <div class="env-title">Example 10.4 &mdash; Spring Force</div>
    <div class="env-body">
        <p>A spring with spring constant \\(k = 200\\,\\text{N/m}\\) is stretched from \\(x = 0\\) to \\(x = 0.3\\,\\text{m}\\). The restoring force has magnitude \\(F(x) = kx\\). The work done by an external agent to stretch the spring is</p>
        \\[ W = \\int_0^{0.3} kx\\,dx = \\frac{1}{2}k x^2\\Big|_0^{0.3} = \\frac{1}{2}(200)(0.09) = 9\\,\\text{J} \\]
        <p>On the \\(F\\)-vs-\\(x\\) graph, this is the area of a triangle with base \\(0.3\\) and height \\(60\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Work Done on a Spring</div>
    <div class="env-body">
        <p>The work done by an external force to stretch (or compress) a spring from position \\(x_1\\) to \\(x_2\\) is</p>
        \\[ W_{\\text{ext}} = \\frac{1}{2}k x_2^2 - \\frac{1}{2}k x_1^2 \\]
        <p>The work done <em>by</em> the spring is the negative of this.</p>
    </div>
</div>`,
            visualizations: [
                {
                    id: 'viz-fx-area',
                    title: 'F(x) Graph: Area = Work',
                    description: 'Choose a force profile and drag the position slider. The shaded area under the curve equals the work done.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 50, originX: 70, originY: 300, height: 400 });
                        var xPos = 3.0;
                        var forceType = 0; // 0=linear(spring), 1=constant, 2=quadratic

                        VizEngine.createSlider(controls, 'x =', 0, 6, xPos, 0.05, function(v) { xPos = v; });
                        VizEngine.createButton(controls, 'Spring F=kx', function() { forceType = 0; });
                        VizEngine.createButton(controls, 'Constant', function() { forceType = 1; });
                        VizEngine.createButton(controls, 'F=ax\u00B2', function() { forceType = 2; });

                        function forceFunc(x) {
                            if (forceType === 0) return 0.8 * x;
                            if (forceType === 1) return 2.5;
                            return 0.2 * x * x;
                        }

                        function computeWork(xEnd) {
                            var steps = 200;
                            var dx = xEnd / steps;
                            var sum = 0;
                            for (var i = 0; i < steps; i++) {
                                var xx = i * dx;
                                sum += (forceFunc(xx) + forceFunc(xx + dx)) / 2 * dx;
                            }
                            return sum;
                        }

                        var animPhase = 0;

                        function draw(ts) {
                            animPhase = (ts / 1000) % (2 * Math.PI);
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes('x (m)', 'F (N)');

                            var ctx = viz.ctx;

                            // Shade area under curve from 0 to xPos
                            if (xPos > 0.01) {
                                var steps = 100;
                                var dx = xPos / steps;
                                ctx.beginPath();
                                var s0 = viz.toScreen(0, 0);
                                ctx.moveTo(s0[0], s0[1]);
                                for (var i = 0; i <= steps; i++) {
                                    var xx = i * dx;
                                    var yy = forceFunc(xx);
                                    var sp = viz.toScreen(xx, yy);
                                    ctx.lineTo(sp[0], sp[1]);
                                }
                                var sEnd = viz.toScreen(xPos, 0);
                                ctx.lineTo(sEnd[0], sEnd[1]);
                                ctx.closePath();

                                // Animated gradient fill
                                var sLeft = viz.toScreen(0, 0);
                                var sRight = viz.toScreen(xPos, 0);
                                var grad = ctx.createLinearGradient(sLeft[0], 0, sRight[0], 0);
                                var pulse = 0.2 + 0.1 * Math.sin(animPhase * 2);
                                grad.addColorStop(0, 'rgba(88,166,255,' + (pulse * 0.5) + ')');
                                grad.addColorStop(1, 'rgba(63,185,160,' + (pulse + 0.15) + ')');
                                ctx.fillStyle = grad;
                                ctx.fill();
                            }

                            // F(x) curve
                            viz.drawFunction(forceFunc, -0.2, 6.5, viz.colors.blue, 3);

                            // Vertical line at xPos
                            if (xPos > 0.01) {
                                viz.drawSegment(xPos, 0, xPos, forceFunc(xPos), viz.colors.orange, 1.5, true);
                                viz.drawPoint(xPos, forceFunc(xPos), viz.colors.orange, null, 5);
                            }

                            // Work readout
                            var work = computeWork(xPos);
                            var labels = ['F(x) = kx (Spring)', 'F(x) = const', 'F(x) = ax\u00B2'];

                            ctx.fillStyle = '#0c0c20cc';
                            ctx.fillRect(viz.width - 230, 10, 220, 75);
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.strokeRect(viz.width - 230, 10, 220, 75);

                            viz.screenText(labels[forceType], viz.width - 120, 28, viz.colors.blue, 12);
                            viz.screenText('Position: x = ' + xPos.toFixed(2) + ' m', viz.width - 120, 48, viz.colors.text, 11);
                            viz.screenText('Work = ' + work.toFixed(2) + ' J (shaded area)', viz.width - 120, 68, viz.colors.green, 12);
                        }

                        viz.animate(draw);
                        return { stopAnimation: function() { viz.stopAnimation(); } };
                    }
                }
            ],
            exercises: [
                {
                    question: 'A force varies with position as \\(F(x) = 6x\\) (in N, with \\(x\\) in m). Compute the work done from \\(x = 0\\) to \\(x = 4\\,\\text{m}\\).',
                    hint: 'Integrate: \\(W = \\int_0^4 6x\\,dx\\).',
                    solution: '\\(W = \\int_0^4 6x\\,dx = 3x^2\\Big|_0^4 = 3(16) - 0 = 48\\,\\text{J}\\).'
                }
            ]
        },
        // ============================================================
        // SECTION 5: Power
        // ============================================================
        {
            id: 'ch10-sec05',
            title: 'Power',
            content: `<h2>10.5 Power</h2>

<p>Two motors can do the same amount of work, but one might do it in 2 seconds while the other takes 20 seconds. <strong>Power</strong> captures this distinction: it measures how <em>fast</em> work is done.</p>

<div class="env-block definition">
    <div class="env-title">Definition 10.4 &mdash; Average and Instantaneous Power</div>
    <div class="env-body">
        <p><strong>Average power</strong> is the work done per unit time:</p>
        \\[ \\bar{P} = \\frac{W}{\\Delta t} \\]
        <p><strong>Instantaneous power</strong> is the time derivative of work:</p>
        \\[ P = \\frac{dW}{dt} = \\vec{F} \\cdot \\vec{v} = Fv\\cos\\theta \\]
        <p>The SI unit of power is the <strong>watt</strong> (W), where \\(1\\,\\text{W} = 1\\,\\text{J/s}\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Horsepower</div>
    <div class="env-body">
        <p>An older unit still used for engines: \\(1\\,\\text{hp} = 746\\,\\text{W}\\). A typical car engine produces around 100-300 hp.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 10.5</div>
    <div class="env-body">
        <p>An elevator motor lifts a \\(1000\\,\\text{kg}\\) elevator cab a height of \\(20\\,\\text{m}\\) in \\(10\\,\\text{s}\\) at constant speed.</p>
        <ul>
            <li>Work done: \\(W = mgh = (1000)(10)(20) = 200{,}000\\,\\text{J}\\)</li>
            <li>Average power: \\(\\bar{P} = W/\\Delta t = 200{,}000/10 = 20{,}000\\,\\text{W} = 20\\,\\text{kW}\\)</li>
        </ul>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-power-compare"></div>

<div class="env-block theorem">
    <div class="env-title">Power and Velocity</div>
    <div class="env-body">
        <p>For a force \\(\\vec{F}\\) acting on an object moving at velocity \\(\\vec{v}\\):</p>
        \\[ P = \\vec{F} \\cdot \\vec{v} = Fv\\cos\\theta \\]
        <p>This is extremely useful for problems involving engines, motors, and vehicles. For instance, at constant speed on a flat road, the engine force equals friction, so \\(P = fv\\): to go faster, you need more power.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 10.6</div>
    <div class="env-body">
        <p>A car traveling at \\(30\\,\\text{m/s}\\) on a highway experiences \\(600\\,\\text{N}\\) of drag. The engine power needed to maintain this speed is</p>
        \\[ P = Fv = (600)(30) = 18{,}000\\,\\text{W} = 18\\,\\text{kW} \\approx 24\\,\\text{hp} \\]
    </div>
</div>`,
            visualizations: [
                {
                    id: 'viz-power-compare',
                    title: 'Power Comparison: Two Cranes Lifting the Same Load',
                    description: 'Both cranes lift the same mass to the same height. The faster crane needs more power. Watch the glowing power meters.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, originX: 30, originY: 350, height: 400 });
                        var mass = 100;
                        var height = 8;
                        var time1 = 5;
                        var time2 = 15;

                        VizEngine.createSlider(controls, 'Mass =', 20, 300, mass, 10, function(v) { mass = v; t = 0; });
                        VizEngine.createSlider(controls, 'Fast t =', 2, 10, time1, 0.5, function(v) { time1 = v; t = 0; });
                        VizEngine.createSlider(controls, 'Slow t =', 5, 30, time2, 0.5, function(v) { time2 = v; t = 0; });

                        var t = 0;
                        var g = 10;

                        function draw(ts) {
                            t += 0.016;
                            viz.clear();

                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;

                            // Background gradient
                            var bgGrad = ctx.createLinearGradient(0, 0, 0, H);
                            bgGrad.addColorStop(0, '#0c0c20');
                            bgGrad.addColorStop(1, '#0a0a18');
                            ctx.fillStyle = bgGrad;
                            ctx.fillRect(0, 0, W, H);

                            // Ground
                            ctx.fillStyle = '#1a1a2a';
                            ctx.fillRect(0, H - 40, W, 40);
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(0, H - 40); ctx.lineTo(W, H - 40); ctx.stroke();

                            var maxH = H - 80; // max lift height in pixels
                            var work = mass * g * height;

                            // Crane 1 (fast)
                            var frac1 = VizEngine.clamp(t / time1, 0, 1);
                            var y1 = (H - 40) - frac1 * maxH * 0.7;
                            var cx1 = W * 0.25;

                            // Crane 2 (slow)
                            var frac2 = VizEngine.clamp(t / time2, 0, 1);
                            var y2 = (H - 40) - frac2 * maxH * 0.7;
                            var cx2 = W * 0.65;

                            // Draw cranes (vertical poles)
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 3;
                            ctx.beginPath(); ctx.moveTo(cx1, H - 40); ctx.lineTo(cx1, 20); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(cx2, H - 40); ctx.lineTo(cx2, 20); ctx.stroke();

                            // Cables
                            ctx.strokeStyle = viz.colors.text; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(cx1, 20); ctx.lineTo(cx1 + 30, y1 - 20); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(cx2, 20); ctx.lineTo(cx2 + 30, y2 - 20); ctx.stroke();

                            // Loads (glowing boxes)
                            var bw = 40, bh = 30;

                            // Load 1
                            var g1 = ctx.createRadialGradient(cx1 + 30, y1, 5, cx1 + 30, y1, 40);
                            g1.addColorStop(0, viz.colors.orange + '44');
                            g1.addColorStop(1, viz.colors.orange + '00');
                            ctx.fillStyle = g1;
                            ctx.beginPath(); ctx.arc(cx1 + 30, y1, 40, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(cx1 + 30 - bw/2, y1 - bh/2, bw, bh);
                            viz.screenText(mass + 'kg', cx1 + 30, y1, viz.colors.white, 10);

                            // Load 2
                            var g2 = ctx.createRadialGradient(cx2 + 30, y2, 5, cx2 + 30, y2, 40);
                            g2.addColorStop(0, viz.colors.teal + '44');
                            g2.addColorStop(1, viz.colors.teal + '00');
                            ctx.fillStyle = g2;
                            ctx.beginPath(); ctx.arc(cx2 + 30, y2, 40, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillRect(cx2 + 30 - bw/2, y2 - bh/2, bw, bh);
                            viz.screenText(mass + 'kg', cx2 + 30, y2, viz.colors.white, 10);

                            // Power meters
                            var P1 = frac1 < 1 ? work / time1 : 0;
                            var P2 = frac2 < 1 ? work / time2 : 0;
                            var maxP = Math.max(work / time1, work / time2) * 1.2;

                            // Power bar 1
                            var barX1 = cx1 - 55, barY = 50, bW = 25, bH = 120;
                            ctx.fillStyle = '#1a1a40';
                            ctx.fillRect(barX1, barY, bW, bH);
                            var pH1 = (P1 / maxP) * bH;
                            var gBar1 = ctx.createLinearGradient(0, barY + bH, 0, barY + bH - pH1);
                            gBar1.addColorStop(0, viz.colors.orange);
                            gBar1.addColorStop(1, viz.colors.yellow);
                            ctx.fillStyle = gBar1;
                            ctx.fillRect(barX1, barY + bH - pH1, bW, pH1);
                            // Glow
                            ctx.save();
                            ctx.shadowColor = viz.colors.orange;
                            ctx.shadowBlur = pH1 > 5 ? 12 : 0;
                            ctx.fillRect(barX1, barY + bH - pH1, bW, Math.min(pH1, 4));
                            ctx.restore();
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.strokeRect(barX1, barY, bW, bH);
                            viz.screenText('FAST', cx1, H - 20, viz.colors.orange, 12);
                            viz.screenText('P = ' + (P1/1000).toFixed(1) + ' kW', cx1, barY - 12, viz.colors.orange, 11);
                            viz.screenText('t = ' + time1.toFixed(1) + 's', cx1, barY + bH + 18, viz.colors.text, 10);

                            // Power bar 2
                            var barX2 = cx2 - 55;
                            ctx.fillStyle = '#1a1a40';
                            ctx.fillRect(barX2, barY, bW, bH);
                            var pH2 = (P2 / maxP) * bH;
                            var gBar2 = ctx.createLinearGradient(0, barY + bH, 0, barY + bH - pH2);
                            gBar2.addColorStop(0, viz.colors.teal);
                            gBar2.addColorStop(1, viz.colors.cyan);
                            ctx.fillStyle = gBar2;
                            ctx.fillRect(barX2, barY + bH - pH2, bW, pH2);
                            ctx.save();
                            ctx.shadowColor = viz.colors.teal;
                            ctx.shadowBlur = pH2 > 5 ? 12 : 0;
                            ctx.fillRect(barX2, barY + bH - pH2, bW, Math.min(pH2, 4));
                            ctx.restore();
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.strokeRect(barX2, barY, bW, bH);
                            viz.screenText('SLOW', cx2, H - 20, viz.colors.teal, 12);
                            viz.screenText('P = ' + (P2/1000).toFixed(1) + ' kW', cx2, barY - 12, viz.colors.teal, 11);
                            viz.screenText('t = ' + time2.toFixed(1) + 's', cx2, barY + bH + 18, viz.colors.text, 10);

                            // Same work label
                            viz.screenText('Same work: W = mgh = ' + (work/1000).toFixed(1) + ' kJ', W/2, H - 55, viz.colors.white, 12);
                        }

                        viz.animate(draw);
                        return { stopAnimation: function() { viz.stopAnimation(); } };
                    }
                }
            ],
            exercises: [
                {
                    question: 'A motor lifts a \\(500\\,\\text{kg}\\) crate \\(12\\,\\text{m}\\) in \\(8\\,\\text{s}\\). (a) What is the work done? (b) What is the average power?',
                    hint: 'Work against gravity: \\(W = mgh\\). Power: \\(P = W / t\\).',
                    solution: '(a) \\(W = mgh = (500)(10)(12) = 60{,}000\\,\\text{J} = 60\\,\\text{kJ}\\). (b) \\(\\bar{P} = 60{,}000/8 = 7500\\,\\text{W} = 7.5\\,\\text{kW}\\).'
                },
                {
                    question: 'A car engine produces \\(120\\,\\text{kW}\\) of power. If the total resistive force at highway speed is \\(800\\,\\text{N}\\), what is the car\'s maximum constant speed?',
                    hint: 'At constant speed, \\(P = Fv\\), so \\(v = P/F\\).',
                    solution: '\\(v = P/F = 120{,}000 / 800 = 150\\,\\text{m/s} = 540\\,\\text{km/h}\\). (This is unrealistically high because real drag increases with speed.)'
                }
            ]
        }
    ]
});
