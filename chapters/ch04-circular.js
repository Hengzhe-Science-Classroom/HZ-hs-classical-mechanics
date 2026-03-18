// === Chapter 4: Circular Motion ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch04',
    number: 4,
    title: 'Circular Motion',
    subtitle: 'Angular quantities, centripetal acceleration, and the physics of turning',
    sections: [
        // ======================== Section 1 ========================
        {
            id: 'angular-quantities',
            title: 'Angular Quantities',
            content: `
<h2>Angular Quantities: \\(\\theta\\), \\(\\omega\\), \\(\\alpha\\)</h2>

<div class="env-block env-intuition">
<div class="env-header">From Lines to Circles</div>
<div class="env-body">
<p>So far we have described motion along straight lines and parabolic arcs. But many real-world motions are circular: the Earth orbiting the Sun, a car rounding a bend, a fan blade spinning. To describe these motions efficiently, we need a new set of quantities built on <em>angles</em> rather than distances.</p>
</div>
</div>

<h3>Angular Position \\(\\theta\\)</h3>

<p>When an object moves along a circle of radius \\(r\\), we can track it by the angle \\(\\theta\\) it has swept out from some reference direction. We measure \\(\\theta\\) in <strong>radians</strong>, which connects angle to arc length directly.</p>

<div class="env-block env-definition">
<div class="env-header">Definition 4.1 — Radian Measure</div>
<div class="env-body">
<p>One <strong>radian</strong> is the angle subtended at the centre of a circle by an arc whose length equals the radius. The arc length \\(s\\) and angle \\(\\theta\\) are related by</p>
\\[s = r\\theta.\\]
<p>A full revolution is \\(2\\pi\\) radians (\\(\\approx 6.283\\) rad).</p>
</div>
</div>

<p>Degrees are convenient for everyday use, but radians make the physics formulae clean. To convert: \\(\\theta_{\\text{rad}} = \\frac{\\pi}{180} \\cdot \\theta_{\\text{deg}}\\).</p>

<h3>Angular Velocity \\(\\omega\\)</h3>

<p>Just as linear velocity is the rate of change of position, angular velocity is the rate of change of angle:</p>

<div class="env-block env-definition">
<div class="env-header">Definition 4.2 — Angular Velocity</div>
<div class="env-body">
\\[\\omega = \\frac{d\\theta}{dt}\\]
<p>Unit: radians per second (rad/s). For uniform circular motion, \\(\\omega\\) is constant. The <strong>period</strong> \\(T\\) (time for one full revolution) and <strong>frequency</strong> \\(f\\) (revolutions per second) satisfy</p>
\\[\\omega = \\frac{2\\pi}{T} = 2\\pi f.\\]
</div>
</div>

<h3>Angular Acceleration \\(\\alpha\\)</h3>

<div class="env-block env-definition">
<div class="env-header">Definition 4.3 — Angular Acceleration</div>
<div class="env-body">
\\[\\alpha = \\frac{d\\omega}{dt} = \\frac{d^2\\theta}{dt^2}\\]
<p>Unit: rad/s\\(^2\\). If \\(\\alpha > 0\\), the object spins faster; if \\(\\alpha < 0\\), it slows down.</p>
</div>
</div>

<h3>Connecting Linear and Angular Quantities</h3>

<p>For a point on a circle of radius \\(r\\):</p>

<div class="env-block env-theorem">
<div class="env-header">Linear-Angular Relations</div>
<div class="env-body">
\\[s = r\\theta, \\quad v = r\\omega, \\quad a_{\\text{tan}} = r\\alpha.\\]
<p>Here \\(v\\) is the <strong>tangential speed</strong> (how fast the point moves along the arc) and \\(a_{\\text{tan}}\\) is the tangential component of acceleration (which changes the speed, not the direction).</p>
</div>
</div>

<div class="viz-placeholder" data-viz="angular-quantities-viz"></div>

<div class="env-block env-example">
<div class="env-header">Example 4.1</div>
<div class="env-body">
<p>A wheel of radius 0.3 m spins at 10 rad/s. What is the speed of a point on its rim?</p>
<p><strong>Solution.</strong> \\(v = r\\omega = 0.3 \\times 10 = 3\\) m/s.</p>
</div>
</div>

<div class="env-block env-example">
<div class="env-header">Example 4.2</div>
<div class="env-body">
<p>A merry-go-round accelerates from rest at \\(\\alpha = 0.5\\) rad/s\\(^2\\). After 4 seconds, what is \\(\\omega\\) and how many radians has it turned?</p>
<p><strong>Solution.</strong> \\(\\omega = \\alpha t = 0.5 \\times 4 = 2\\) rad/s. The angle swept is \\(\\theta = \\frac{1}{2}\\alpha t^2 = \\frac{1}{2}(0.5)(16) = 4\\) rad.</p>
</div>
</div>
`,
            exercises: [
                {
                    question: 'A Ferris wheel has a radius of 15 m and completes one revolution every 30 s. Find \\(\\omega\\), \\(v\\), and the arc length traveled in 10 s.',
                    hint: 'Use \\(\\omega = 2\\pi/T\\), then \\(v = r\\omega\\) and \\(s = v \\cdot t\\).',
                    solution: '\\(\\omega = 2\\pi/30 \\approx 0.209\\) rad/s. \\(v = 15 \\times 0.209 \\approx 3.14\\) m/s. In 10 s, \\(s = 3.14 \\times 10 = 31.4\\) m (one-third of the circumference).'
                },
                {
                    question: 'A disk starts from rest and reaches 600 rpm in 10 seconds with constant angular acceleration. Find \\(\\alpha\\) in rad/s\\(^2\\).',
                    hint: 'Convert rpm to rad/s first: \\(\\omega = 600 \\times 2\\pi/60\\) rad/s.',
                    solution: '\\(\\omega = 600 \\times 2\\pi/60 = 20\\pi \\approx 62.83\\) rad/s. Since \\(\\omega = \\alpha t\\), we get \\(\\alpha = 20\\pi/10 = 2\\pi \\approx 6.28\\) rad/s\\(^2\\).'
                }
            ],
            visualizations: [
                {
                    id: 'angular-quantities-viz',
                    title: 'Angular Position, Velocity, and Arc Length',
                    description: 'Adjust the radius and angular velocity to see how they relate to tangential speed and arc length.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 30, originX: 280, originY: 220 });
                        var params = { r: 4, omega: 1.5 };
                        var t0 = null;

                        function draw(timestamp) {
                            if (t0 === null) t0 = timestamp;
                            var t = (timestamp - t0) / 1000;
                            var theta = params.omega * t;

                            viz.clear();
                            viz.drawGrid();

                            // Circle path
                            var ctx = viz.ctx;
                            var cx = viz.originX, cy = viz.originY;
                            var rPx = params.r * viz.scale;
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            ctx.arc(cx, cy, rPx, 0, Math.PI * 2);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Swept arc
                            var startAngle = 0;
                            var endAngle = -(theta % (2 * Math.PI));
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.arc(cx, cy, rPx, startAngle, endAngle, true);
                            ctx.stroke();

                            // Angle arc
                            var dispAngle = theta % (2 * Math.PI);
                            if (dispAngle > 0.05) {
                                viz.drawAngle(0, 0, 0, dispAngle, Math.min(params.r * 0.4, 2), viz.colors.yellow, 'θ');
                            }

                            // Radius line
                            var bx = params.r * Math.cos(theta);
                            var by = params.r * Math.sin(theta);
                            viz.drawSegment(0, 0, bx, by, viz.colors.text, 1, true);

                            // Ball
                            viz.drawBall(bx, by, 0.25, viz.colors.cyan, 3);

                            // Velocity vector (tangent)
                            var v = params.r * params.omega;
                            var vScale = 0.3;
                            var vx = -Math.sin(theta) * v * vScale;
                            var vy = Math.cos(theta) * v * vScale;
                            viz.drawVector(bx, by, vx, vy, viz.colors.green, 'v', 2.5, 10);

                            // Info
                            viz.screenText('r = ' + params.r.toFixed(1) + ' m', 15, 20, viz.colors.white, 13, 'left');
                            viz.screenText('ω = ' + params.omega.toFixed(1) + ' rad/s', 15, 38, viz.colors.yellow, 13, 'left');
                            viz.screenText('v = rω = ' + v.toFixed(1) + ' m/s', 15, 56, viz.colors.green, 13, 'left');
                            viz.screenText('θ = ' + (theta % (2 * Math.PI)).toFixed(2) + ' rad', 15, 74, viz.colors.teal, 13, 'left');

                            // Centre dot
                            viz.drawPoint(0, 0, viz.colors.text, '', 3);
                        }

                        viz.animate(draw);

                        VizEngine.createSlider(controls, 'Radius r', 1, 6, params.r, 0.5, function(v) { params.r = v; });
                        VizEngine.createSlider(controls, 'ω (rad/s)', 0.2, 4, params.omega, 0.1, function(v) { params.omega = v; });

                        return viz;
                    }
                }
            ]
        },
        // ======================== Section 2 ========================
        {
            id: 'centripetal-acceleration',
            title: 'Centripetal Acceleration',
            content: `
<h2>Centripetal Acceleration</h2>

<div class="env-block env-intuition">
<div class="env-header">Why Acceleration in a Circle?</div>
<div class="env-body">
<p>Imagine swinging a ball on a string in a horizontal circle at constant speed. The <em>speed</em> never changes, yet the ball is accelerating. Why? Because acceleration is the rate of change of <strong>velocity</strong>, not speed, and velocity is a vector. Even at constant speed, the direction of velocity is continuously changing. This change in direction <em>is</em> the acceleration, and it always points toward the centre of the circle.</p>
</div>
</div>

<h3>Deriving Centripetal Acceleration</h3>

<p>Consider an object moving at constant speed \\(v\\) around a circle of radius \\(r\\). At time \\(t\\), its position vector makes angle \\(\\theta = \\omega t\\) with the \\(x\\)-axis. Its position is</p>
\\[\\vec{r}(t) = r\\cos(\\omega t)\\,\\hat{x} + r\\sin(\\omega t)\\,\\hat{y}.\\]

<p>Differentiating once gives velocity:</p>
\\[\\vec{v}(t) = -r\\omega\\sin(\\omega t)\\,\\hat{x} + r\\omega\\cos(\\omega t)\\,\\hat{y}.\\]

<p>The speed is \\(|\\vec{v}| = r\\omega = v\\), constant as expected. Differentiating again:</p>
\\[\\vec{a}(t) = -r\\omega^2\\cos(\\omega t)\\,\\hat{x} - r\\omega^2\\sin(\\omega t)\\,\\hat{y} = -\\omega^2\\vec{r}(t).\\]

<div class="env-block env-theorem">
<div class="env-header">Centripetal Acceleration</div>
<div class="env-body">
<p>For uniform circular motion of radius \\(r\\) at speed \\(v\\) (or angular velocity \\(\\omega\\)):</p>
\\[a_c = \\frac{v^2}{r} = r\\omega^2 = v\\omega\\]
<p>The direction is always <strong>radially inward</strong>, toward the centre of the circle. This is called the <strong>centripetal</strong> ("centre-seeking") acceleration.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="centripetal-accel-viz"></div>

<div class="env-block env-remark">
<div class="env-header">Why "Centripetal" and not "Centrifugal"?</div>
<div class="env-body">
<p>The real acceleration points <em>inward</em>. The "centrifugal force" you feel being pushed outward when a car turns is a <strong>fictitious force</strong> that appears only in a rotating (non-inertial) reference frame. In Newton's framework, the real force is centripetal.</p>
</div>
</div>

<div class="env-block env-example">
<div class="env-header">Example 4.3</div>
<div class="env-body">
<p>A car rounds a curve of radius 50 m at 20 m/s. What is the centripetal acceleration?</p>
<p><strong>Solution.</strong> \\(a_c = v^2/r = 400/50 = 8\\) m/s\\(^2\\), about 0.8\\(g\\). That is a fairly tight, fast turn.</p>
</div>
</div>

<div class="env-block env-example">
<div class="env-header">Example 4.4</div>
<div class="env-body">
<p>The International Space Station orbits at \\(v \\approx 7660\\) m/s at altitude 400 km (\\(r \\approx 6.77 \\times 10^6\\) m from Earth's centre). Find \\(a_c\\).</p>
<p><strong>Solution.</strong> \\(a_c = v^2/r = (7660)^2 / (6.77 \\times 10^6) \\approx 8.67\\) m/s\\(^2\\). This is nearly \\(g\\), gravity at that altitude provides exactly the centripetal acceleration needed for orbit.</p>
</div>
</div>
`,
            exercises: [
                {
                    question: 'A ball on a 0.8 m string moves in a horizontal circle at 3 m/s. Find the centripetal acceleration.',
                    hint: 'Use \\(a_c = v^2/r\\).',
                    solution: '\\(a_c = 9/0.8 = 11.25\\) m/s\\(^2\\).'
                },
                {
                    question: 'A point on the equator moves in a circle of radius \\(6.37 \\times 10^6\\) m once every 24 hours. Find \\(a_c\\). Why do you not fly off?',
                    hint: 'Find \\(\\omega = 2\\pi / T\\) with \\(T = 86400\\) s, then \\(a_c = r\\omega^2\\).',
                    solution: '\\(\\omega = 2\\pi/86400 \\approx 7.27 \\times 10^{-5}\\) rad/s. \\(a_c = 6.37 \\times 10^6 \\times (7.27 \\times 10^{-5})^2 \\approx 0.034\\) m/s\\(^2\\). This is tiny compared to \\(g = 9.8\\) m/s\\(^2\\), so gravity overwhelms it easily.'
                },
                {
                    question: 'If you double the speed while keeping the radius the same, by what factor does \\(a_c\\) change?',
                    hint: 'Examine how \\(a_c = v^2/r\\) depends on \\(v\\).',
                    solution: 'Since \\(a_c \\propto v^2\\), doubling \\(v\\) quadruples \\(a_c\\). The factor is 4.'
                }
            ],
            visualizations: [
                {
                    id: 'centripetal-accel-viz',
                    title: 'Circular Motion: Velocity and Acceleration Vectors',
                    description: 'The cyan vector is velocity (tangent), the orange vector is centripetal acceleration (inward). Press "Cut the String" to release the ball tangentially.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 30, originX: 300, originY: 230 });
                        var params = { r: 4, speed: 3, cutTime: -1 };
                        var trail = [];
                        var t0 = null;
                        var cutState = null; // {x, y, vx, vy, cutT}

                        function resetCut() {
                            cutState = null;
                            params.cutTime = -1;
                            trail = [];
                        }

                        function draw(timestamp) {
                            if (t0 === null) t0 = timestamp;
                            var t = (timestamp - t0) / 1000;
                            viz.clear();
                            viz.drawGrid();

                            var r = params.r;
                            var omega = params.speed / r;
                            var ctx = viz.ctx;

                            if (cutState !== null) {
                                // Ball flies off tangentially
                                var dt = t - cutState.cutT;
                                var bx = cutState.x + cutState.vx * dt;
                                var by = cutState.y + cutState.vy * dt;

                                // Draw old circle faintly
                                var cx = viz.originX, cy = viz.originY;
                                var rPx = r * viz.scale;
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 1;
                                ctx.setLineDash([4, 4]);
                                ctx.beginPath();
                                ctx.arc(cx, cy, rPx, 0, Math.PI * 2);
                                ctx.stroke();
                                ctx.setLineDash([]);

                                // Trail
                                trail.push([bx, by]);
                                if (trail.length > 200) trail.shift();
                                viz.drawTrail(trail, viz.colors.cyan, 0.6);

                                // Velocity vector
                                var vScale = 0.4;
                                viz.drawVector(bx, by, cutState.vx * vScale, cutState.vy * vScale, viz.colors.cyan, 'v', 2.5, 10);

                                // Ball
                                viz.drawBall(bx, by, 0.3, viz.colors.cyan, 3);

                                viz.screenText('STRING CUT! Ball moves in a straight line.', viz.width / 2, 25, viz.colors.red, 14, 'center');
                                viz.screenText('No centripetal force → no curve.', viz.width / 2, 45, viz.colors.orange, 12, 'center');

                                // Reset if offscreen
                                var sx = viz.toScreen(bx, by);
                                if (sx[0] < -100 || sx[0] > viz.width + 100 || sx[1] < -100 || sx[1] > viz.height + 100) {
                                    resetCut();
                                    t0 = null;
                                }
                                return;
                            }

                            var theta = omega * t;
                            var bx = r * Math.cos(theta);
                            var by = r * Math.sin(theta);

                            // Circle path with glow
                            var cx2 = viz.originX, cy2 = viz.originY;
                            var rPx2 = r * viz.scale;

                            // Glow effect
                            ctx.save();
                            ctx.shadowColor = viz.colors.purple;
                            ctx.shadowBlur = 8;
                            ctx.strokeStyle = viz.colors.purple + '44';
                            ctx.lineWidth = 6;
                            ctx.beginPath();
                            ctx.arc(cx2, cy2, rPx2, 0, Math.PI * 2);
                            ctx.stroke();
                            ctx.restore();

                            ctx.strokeStyle = viz.colors.purple + '88';
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.arc(cx2, cy2, rPx2, 0, Math.PI * 2);
                            ctx.stroke();

                            // Trail
                            trail.push([bx, by]);
                            if (trail.length > 120) trail.shift();
                            viz.drawTrail(trail, viz.colors.cyan, 0.4);

                            // Radius line
                            viz.drawSegment(0, 0, bx, by, viz.colors.text + '66', 1, true);

                            // Velocity vector (tangent)
                            var vMag = params.speed;
                            var vScale = 0.5;
                            var vx = -Math.sin(theta) * vMag * vScale;
                            var vy = Math.cos(theta) * vMag * vScale;
                            viz.drawVector(bx, by, vx, vy, viz.colors.cyan, 'v', 2.5, 10);

                            // Acceleration vector (inward)
                            var ac = vMag * vMag / r;
                            var aScale = 0.12;
                            var ax = -Math.cos(theta) * ac * aScale;
                            var ay = -Math.sin(theta) * ac * aScale;
                            viz.drawVector(bx, by, ax, ay, viz.colors.orange, 'a꜀', 2.5, 10);

                            // Ball with glow
                            viz.drawBall(bx, by, 0.3, viz.colors.cyan, 3);

                            // Centre dot
                            viz.drawPoint(0, 0, viz.colors.white, '', 4);

                            // Info
                            viz.screenText('r = ' + r.toFixed(1) + ' m', 15, 20, viz.colors.white, 13, 'left');
                            viz.screenText('v = ' + vMag.toFixed(1) + ' m/s', 15, 38, viz.colors.cyan, 13, 'left');
                            viz.screenText('a꜀ = v²/r = ' + ac.toFixed(1) + ' m/s²', 15, 56, viz.colors.orange, 13, 'left');
                            viz.screenText('ω = ' + omega.toFixed(2) + ' rad/s', 15, 74, viz.colors.yellow, 13, 'left');

                            // Store current state for cut
                            params._bx = bx;
                            params._by = by;
                            params._vx = -Math.sin(theta) * vMag;
                            params._vy = Math.cos(theta) * vMag;
                            params._t = t;
                        }

                        viz.animate(draw);

                        VizEngine.createSlider(controls, 'Radius', 2, 6, params.r, 0.5, function(v) { params.r = v; trail = []; });
                        VizEngine.createSlider(controls, 'Speed', 1, 8, params.speed, 0.5, function(v) { params.speed = v; trail = []; });
                        VizEngine.createButton(controls, 'Cut the String!', function() {
                            if (cutState !== null) {
                                resetCut();
                                t0 = null;
                                return;
                            }
                            trail = [];
                            cutState = {
                                x: params._bx || params.r,
                                y: params._by || 0,
                                vx: params._vx || 0,
                                vy: params._vy || params.speed,
                                cutT: params._t || 0
                            };
                        });

                        return viz;
                    }
                }
            ]
        },
        // ======================== Section 3 ========================
        {
            id: 'centripetal-force',
            title: 'Centripetal Force',
            content: `
<h2>Centripetal Force</h2>

<div class="env-block env-intuition">
<div class="env-header">Force Causes Acceleration</div>
<div class="env-body">
<p>Newton's second law says \\(\\vec{F} = m\\vec{a}\\). If an object undergoes centripetal acceleration, there <strong>must</strong> be a net inward force causing it. This is the centripetal force. It is not a new type of force; it is simply whatever real force (tension, gravity, friction, normal force) happens to point toward the centre.</p>
</div>
</div>

<div class="env-block env-theorem">
<div class="env-header">Centripetal Force</div>
<div class="env-body">
<p>For an object of mass \\(m\\) in uniform circular motion:</p>
\\[F_c = ma_c = \\frac{mv^2}{r} = mr\\omega^2.\\]
<p>This force is always directed toward the centre of the circular path.</p>
</div>
</div>

<div class="env-block env-warning">
<div class="env-header">Common Misconception</div>
<div class="env-body">
<p>"Centripetal force" is <strong>not a separate force</strong> in a free-body diagram. It is the <em>net radial component</em> of real forces. When analyzing circular motion, identify the real forces (gravity, tension, friction, normal force) and set their inward components equal to \\(mv^2/r\\).</p>
</div>
</div>

<h3>Examples of Centripetal Force Sources</h3>

<table style="width:100%;border-collapse:collapse;margin:16px 0;">
<tr style="border-bottom:1px solid #30363d;">
<td style="padding:8px;color:#8b949e;">Scenario</td>
<td style="padding:8px;color:#8b949e;">What provides \\(F_c\\)?</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
<td style="padding:8px;">Ball on a string (horizontal)</td>
<td style="padding:8px;">Tension in the string</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
<td style="padding:8px;">Car on a flat curve</td>
<td style="padding:8px;">Static friction</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
<td style="padding:8px;">Satellite in orbit</td>
<td style="padding:8px;">Gravity</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
<td style="padding:8px;">Car on a banked turn</td>
<td style="padding:8px;">Component of normal force</td>
</tr>
<tr>
<td style="padding:8px;">Roller coaster loop</td>
<td style="padding:8px;">Normal force + gravity</td>
</tr>
</table>

<div class="env-block env-example">
<div class="env-header">Example 4.5</div>
<div class="env-body">
<p>A 0.5 kg ball is swung horizontally on a 1.2 m string at 4 m/s. What is the tension in the string?</p>
<p><strong>Solution.</strong> The tension provides the centripetal force: \\(T = mv^2/r = 0.5 \\times 16 / 1.2 \\approx 6.67\\) N.</p>
</div>
</div>

<div class="env-block env-example">
<div class="env-header">Example 4.6</div>
<div class="env-body">
<p>A car of mass 1200 kg rounds a flat curve of radius 80 m. The coefficient of static friction is \\(\\mu_s = 0.4\\). What is the maximum speed?</p>
<p><strong>Solution.</strong> Friction provides centripetal force: \\(f_s = \\mu_s mg = mv^2/r\\). So \\(v = \\sqrt{\\mu_s g r} = \\sqrt{0.4 \\times 9.8 \\times 80} \\approx 17.7\\) m/s (about 64 km/h).</p>
</div>
</div>

<div class="viz-placeholder" data-viz="centripetal-force-viz"></div>
`,
            exercises: [
                {
                    question: 'A 1500 kg car travels at 25 m/s around a curve of radius 100 m. What centripetal force is needed? What provides it on a flat road?',
                    hint: 'Use \\(F_c = mv^2/r\\). On a flat road, static friction provides \\(F_c\\).',
                    solution: '\\(F_c = 1500 \\times 625 / 100 = 9375\\) N. On a flat road, this is provided by static friction between the tires and the road.'
                },
                {
                    question: 'What minimum coefficient of static friction is needed for the car in the previous exercise?',
                    hint: 'Set \\(\\mu_s mg = mv^2/r\\) and solve for \\(\\mu_s\\).',
                    solution: '\\(\\mu_s = v^2/(gr) = 625/(9.8 \\times 100) \\approx 0.638\\). Wet or icy roads have \\(\\mu_s < 0.3\\), so the car would skid.'
                }
            ],
            visualizations: [
                {
                    id: 'centripetal-force-viz',
                    title: 'Centripetal Force: What Provides It?',
                    description: 'A ball on a string: tension (red) points inward, velocity (cyan) is tangent. Adjust the mass and speed.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 30, originX: 300, originY: 230 });
                        var params = { mass: 1.0, speed: 3, r: 4 };
                        var t0 = null;

                        function draw(timestamp) {
                            if (t0 === null) t0 = timestamp;
                            var t = (timestamp - t0) / 1000;
                            var omega = params.speed / params.r;
                            var theta = omega * t;

                            viz.clear();
                            viz.drawGrid();

                            var bx = params.r * Math.cos(theta);
                            var by = params.r * Math.sin(theta);

                            // Circle
                            var ctx = viz.ctx;
                            var cxS = viz.originX, cyS = viz.originY;
                            var rPx = params.r * viz.scale;
                            ctx.strokeStyle = viz.colors.purple + '44';
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.arc(cxS, cyS, rPx, 0, Math.PI * 2);
                            ctx.stroke();

                            // String
                            viz.drawSegment(0, 0, bx, by, viz.colors.text, 1.5);

                            // Tension vector (inward, red)
                            var Fc = params.mass * params.speed * params.speed / params.r;
                            var fScale = 0.08;
                            var fx = -Math.cos(theta) * Fc * fScale;
                            var fy = -Math.sin(theta) * Fc * fScale;
                            viz.drawVector(bx, by, fx, fy, viz.colors.red, 'T', 3, 12);

                            // Velocity vector (tangent, cyan)
                            var vScale = 0.4;
                            var vx = -Math.sin(theta) * params.speed * vScale;
                            var vy = Math.cos(theta) * params.speed * vScale;
                            viz.drawVector(bx, by, vx, vy, viz.colors.cyan, 'v', 2.5, 10);

                            // Ball
                            var ballR = 0.2 + params.mass * 0.15;
                            viz.drawBall(bx, by, ballR, viz.colors.green, 3);

                            // Centre peg
                            viz.drawPoint(0, 0, viz.colors.white, '', 5);

                            // Info
                            viz.screenText('m = ' + params.mass.toFixed(1) + ' kg', 15, 20, viz.colors.white, 13, 'left');
                            viz.screenText('v = ' + params.speed.toFixed(1) + ' m/s', 15, 38, viz.colors.cyan, 13, 'left');
                            viz.screenText('T = mv²/r = ' + Fc.toFixed(1) + ' N', 15, 56, viz.colors.red, 13, 'left');
                        }

                        viz.animate(draw);

                        VizEngine.createSlider(controls, 'Mass (kg)', 0.5, 5, params.mass, 0.5, function(v) { params.mass = v; });
                        VizEngine.createSlider(controls, 'Speed (m/s)', 1, 8, params.speed, 0.5, function(v) { params.speed = v; });

                        return viz;
                    }
                }
            ]
        },
        // ======================== Section 4 ========================
        {
            id: 'vertical-circles',
            title: 'Vertical Circles',
            content: `
<h2>Vertical Circles</h2>

<div class="env-block env-intuition">
<div class="env-header">When Gravity Joins the Game</div>
<div class="env-body">
<p>In a horizontal circle, the string tension alone provides the centripetal force. In a <strong>vertical</strong> circle, gravity also acts on the object, sometimes helping and sometimes opposing the centripetal force. The speed changes around the loop, and the force analysis is different at the top, bottom, and sides.</p>
</div>
</div>

<h3>Forces at Different Positions</h3>

<p>Consider a ball on a string moving in a vertical circle of radius \\(r\\). We apply Newton's second law in the radial direction (toward the centre) at key positions:</p>

<p><strong>At the bottom:</strong> Tension points up (toward centre), weight points down (away from centre).</p>
\\[T_{\\text{bot}} - mg = \\frac{mv_{\\text{bot}}^2}{r} \\quad \\Rightarrow \\quad T_{\\text{bot}} = mg + \\frac{mv_{\\text{bot}}^2}{r}\\]

<p><strong>At the top:</strong> Both tension and weight point downward (toward centre).</p>
\\[T_{\\text{top}} + mg = \\frac{mv_{\\text{top}}^2}{r} \\quad \\Rightarrow \\quad T_{\\text{top}} = \\frac{mv_{\\text{top}}^2}{r} - mg\\]

<div class="env-block env-theorem">
<div class="env-header">Minimum Speed at the Top</div>
<div class="env-body">
<p>The string goes slack when \\(T_{\\text{top}} = 0\\). Setting the tension to zero:</p>
\\[mg = \\frac{mv_{\\min}^2}{r} \\quad \\Rightarrow \\quad v_{\\min} = \\sqrt{gr}\\]
<p>If the speed at the top falls below \\(\\sqrt{gr}\\), the ball cannot maintain a circular path.</p>
</div>
</div>

<div class="env-block env-remark">
<div class="env-header">Energy Helps Find Speeds</div>
<div class="env-body">
<p>If you know the speed at the bottom, you can find the speed at the top using energy conservation: \\(\\frac{1}{2}mv_{\\text{bot}}^2 = \\frac{1}{2}mv_{\\text{top}}^2 + mg(2r)\\). This gives \\(v_{\\text{top}}^2 = v_{\\text{bot}}^2 - 4gr\\).</p>
</div>
</div>

<div class="viz-placeholder" data-viz="vertical-circle-viz"></div>

<div class="env-block env-example">
<div class="env-header">Example 4.7</div>
<div class="env-body">
<p>A 0.2 kg ball on a 0.5 m string swings in a vertical circle. At the bottom, the speed is 5 m/s. Find the tension at the bottom and the speed at the top.</p>
<p><strong>Solution.</strong> At the bottom: \\(T = mg + mv^2/r = 0.2(9.8) + 0.2(25)/0.5 = 1.96 + 10 = 11.96\\) N.</p>
<p>Speed at top: \\(v_{\\text{top}}^2 = v_{\\text{bot}}^2 - 4gr = 25 - 4(9.8)(0.5) = 25 - 19.6 = 5.4\\), so \\(v_{\\text{top}} \\approx 2.32\\) m/s.</p>
<p>Check: \\(v_{\\min} = \\sqrt{gr} = \\sqrt{9.8 \\times 0.5} \\approx 2.21\\) m/s. Since \\(2.32 > 2.21\\), the ball makes it over the top.</p>
</div>
</div>

<div class="env-block env-example">
<div class="env-header">Example 4.8</div>
<div class="env-body">
<p>What minimum speed at the bottom is needed to complete the vertical circle?</p>
<p><strong>Solution.</strong> We need \\(v_{\\text{top}} \\geq \\sqrt{gr}\\). Using energy: \\(v_{\\text{bot}}^2 = v_{\\text{top}}^2 + 4gr \\geq gr + 4gr = 5gr\\). So \\(v_{\\text{bot}} \\geq \\sqrt{5gr} = \\sqrt{5 \\times 9.8 \\times 0.5} \\approx 4.95\\) m/s.</p>
</div>
</div>
`,
            exercises: [
                {
                    question: 'A roller coaster car (mass 500 kg) goes through a loop of radius 10 m. What minimum speed must it have at the top for passengers to remain in their seats?',
                    hint: 'At the minimum speed, the normal force is zero. Then \\(mg = mv^2/r\\).',
                    solution: '\\(v_{\\min} = \\sqrt{gr} = \\sqrt{9.8 \\times 10} = \\sqrt{98} \\approx 9.9\\) m/s (about 35.6 km/h).'
                },
                {
                    question: 'For the roller coaster in the previous exercise, what is the normal force on the car at the bottom of the loop if its speed there is 20 m/s?',
                    hint: 'At the bottom: \\(N - mg = mv^2/r\\), so \\(N = mg + mv^2/r\\).',
                    solution: '\\(N = 500(9.8) + 500(400)/10 = 4900 + 20000 = 24900\\) N. The passengers feel about 5\\(g\\) of apparent weight.'
                }
            ],
            visualizations: [
                {
                    id: 'vertical-circle-viz',
                    title: 'Vertical Circle: Forces at Every Position',
                    description: 'Watch the ball traverse a vertical circle. Force vectors update in real time: weight (yellow, down), tension (red, toward centre). The speed varies due to gravity.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 35, originX: 300, originY: 260 });
                        var params = { vBot: 7, r: 3, m: 1.0 };
                        var g = 9.8;
                        var t0 = null;
                        var simState = { theta: -Math.PI / 2, omega: 0 };

                        function resetSim() {
                            simState.theta = -Math.PI / 2; // start at bottom
                            simState.omega = params.vBot / params.r;
                            t0 = null;
                        }
                        resetSim();

                        var prevTime = null;

                        function draw(timestamp) {
                            if (t0 === null) { t0 = timestamp; prevTime = timestamp; }
                            var dtMs = Math.min(timestamp - prevTime, 50);
                            prevTime = timestamp;
                            var dt = dtMs / 1000;

                            // Physics: d(omega)/dt = -(g/r)*cos(theta), theta measured from centre, ball at (r*cos(theta), r*sin(theta))
                            // theta = -pi/2 is bottom
                            var derivs = function(state) {
                                return [state[1], -(g / params.r) * Math.cos(state[0])];
                            };
                            var st = VizEngine.rk4([simState.theta, simState.omega], 0, dt, derivs);
                            simState.theta = st[0];
                            simState.omega = st[1];

                            // Speed
                            var speed = Math.abs(simState.omega) * params.r;

                            // Check if ball can make it (tension check)
                            var cosTheta = Math.cos(simState.theta);
                            var sinTheta = Math.sin(simState.theta);
                            var tension = params.m * speed * speed / params.r + params.m * g * sinTheta;

                            if (tension < 0 && simState.theta > 0) {
                                // String goes slack, reset
                                resetSim();
                                return;
                            }

                            viz.clear();
                            viz.drawGrid();

                            var bx = params.r * Math.cos(simState.theta);
                            var by = params.r * Math.sin(simState.theta);

                            // Circle path with glow
                            var ctx = viz.ctx;
                            var cxS = viz.originX, cyS = viz.originY;
                            var rPx = params.r * viz.scale;
                            ctx.save();
                            ctx.shadowColor = viz.colors.purple;
                            ctx.shadowBlur = 10;
                            ctx.strokeStyle = viz.colors.purple + '55';
                            ctx.lineWidth = 4;
                            ctx.beginPath();
                            ctx.arc(cxS, cyS, rPx, 0, Math.PI * 2);
                            ctx.stroke();
                            ctx.restore();
                            ctx.strokeStyle = viz.colors.purple + '88';
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.arc(cxS, cyS, rPx, 0, Math.PI * 2);
                            ctx.stroke();

                            // String
                            viz.drawSegment(0, 0, bx, by, viz.colors.text, 1.5);

                            // Weight (always down, yellow)
                            var wScale = 0.07;
                            viz.drawVector(bx, by, 0, -params.m * g * wScale, viz.colors.yellow, 'mg', 2.5, 10);

                            // Tension (toward centre, red)
                            if (tension > 0) {
                                var tScale = 0.07;
                                var tx = -Math.cos(simState.theta) * tension * tScale;
                                var ty = -Math.sin(simState.theta) * tension * tScale;
                                viz.drawVector(bx, by, tx, ty, viz.colors.red, 'T', 2.5, 10);
                            }

                            // Velocity vector (tangent, cyan)
                            var vScale = 0.15;
                            var vx = -Math.sin(simState.theta) * speed * vScale * Math.sign(simState.omega);
                            var vy = Math.cos(simState.theta) * speed * vScale * Math.sign(simState.omega);
                            viz.drawVector(bx, by, vx, vy, viz.colors.cyan, 'v', 2, 9);

                            // Ball with glow
                            viz.drawBall(bx, by, 0.25, viz.colors.cyan, 3);

                            // Centre
                            viz.drawPoint(0, 0, viz.colors.white, '', 4);

                            // Position labels
                            viz.screenText('TOP', cxS, cyS - rPx - 18, viz.colors.text, 11, 'center');
                            viz.screenText('BOTTOM', cxS, cyS + rPx + 18, viz.colors.text, 11, 'center');

                            // Info
                            viz.screenText('v = ' + speed.toFixed(1) + ' m/s', 15, 20, viz.colors.cyan, 13, 'left');
                            viz.screenText('T = ' + Math.max(0, tension).toFixed(1) + ' N', 15, 38, viz.colors.red, 13, 'left');
                            viz.screenText('W = ' + (params.m * g).toFixed(1) + ' N', 15, 56, viz.colors.yellow, 13, 'left');
                            var vMin = Math.sqrt(g * params.r);
                            viz.screenText('v_min(top) = ' + vMin.toFixed(1) + ' m/s', 15, 74, viz.colors.text, 12, 'left');
                        }

                        viz.animate(draw);

                        VizEngine.createSlider(controls, 'v at bottom', 3, 12, params.vBot, 0.5, function(v) { params.vBot = v; resetSim(); });
                        VizEngine.createSlider(controls, 'Radius', 1.5, 5, params.r, 0.5, function(v) { params.r = v; resetSim(); });

                        return viz;
                    }
                }
            ]
        },
        // ======================== Section 5 ========================
        {
            id: 'planetary-orbits-preview',
            title: 'Planetary Orbits Preview',
            content: `
<h2>Planetary Orbits: A Preview</h2>

<div class="env-block env-intuition">
<div class="env-header">The Grandest Circle of All</div>
<div class="env-body">
<p>Circular motion is not just a classroom abstraction. The Moon orbits the Earth, the Earth orbits the Sun, and satellites orbit our planet, all approximately in circles. The centripetal force in each case is <strong>gravity</strong>. This is the deep insight Newton had: the same force that pulls an apple to the ground keeps the Moon in orbit.</p>
</div>
</div>

<h3>Gravity as Centripetal Force</h3>

<p>Newton's law of universal gravitation (which we will study in detail in Chapter 17) states that the gravitational force between two masses is</p>
\\[F = \\frac{GMm}{r^2},\\]
<p>where \\(G\\) is the gravitational constant, \\(M\\) is the central mass (e.g., the Sun), \\(m\\) is the orbiting mass, and \\(r\\) is the orbital radius.</p>

<p>For a circular orbit, this gravitational force <em>is</em> the centripetal force:</p>
\\[\\frac{GMm}{r^2} = \\frac{mv^2}{r}.\\]

<p>Cancelling \\(m\\) (the orbiting mass drops out, which is remarkable) and solving for \\(v\\):</p>

<div class="env-block env-theorem">
<div class="env-header">Orbital Speed</div>
<div class="env-body">
\\[v_{\\text{orbit}} = \\sqrt{\\frac{GM}{r}}\\]
<p>The orbital speed depends only on the central mass \\(M\\) and the orbital radius \\(r\\), not on the orbiting mass \\(m\\). A feather and a boulder orbit at the same speed at the same altitude.</p>
</div>
</div>

<h3>Kepler's Third Law (Preview)</h3>

<p>The period of a circular orbit is \\(T = 2\\pi r / v\\). Substituting the orbital speed:</p>
\\[T = 2\\pi r \\cdot \\sqrt{\\frac{r}{GM}} = \\frac{2\\pi r^{3/2}}{\\sqrt{GM}}.\\]

<p>Squaring both sides:</p>
\\[T^2 = \\frac{4\\pi^2}{GM} \\cdot r^3.\\]

<p>This is <strong>Kepler's Third Law</strong> for circular orbits: the square of the period is proportional to the cube of the orbital radius. We will explore this in full detail in Chapter 18.</p>

<div class="viz-placeholder" data-viz="orbit-preview-viz"></div>

<div class="env-block env-example">
<div class="env-header">Example 4.9</div>
<div class="env-body">
<p>The Earth orbits the Sun at \\(r \\approx 1.5 \\times 10^{11}\\) m with \\(T \\approx 3.15 \\times 10^7\\) s. Estimate the Sun's mass.</p>
<p><strong>Solution.</strong> From \\(T^2 = 4\\pi^2 r^3 / (GM)\\), we get \\(M = 4\\pi^2 r^3 / (GT^2)\\).</p>
\\[M = \\frac{4\\pi^2 (1.5 \\times 10^{11})^3}{(6.67 \\times 10^{-11})(3.15 \\times 10^7)^2} \\approx 2.0 \\times 10^{30} \\text{ kg}.\\]
<p>This is the actual mass of the Sun, determined purely from circular motion and gravity.</p>
</div>
</div>

<div class="env-block env-remark">
<div class="env-header">Looking Ahead</div>
<div class="env-body">
<p>Most real orbits are <em>ellipses</em>, not perfect circles. Circular orbits are a special case. The full treatment of orbital mechanics, escape velocity, and Kepler's laws will come in Chapters 17-19. For now, the key takeaway is that circular motion + Newton's gravity = orbital mechanics.</p>
</div>
</div>
`,
            exercises: [
                {
                    question: 'A satellite orbits Earth at altitude 200 km. Given \\(R_E = 6.37 \\times 10^6\\) m and \\(M_E = 5.97 \\times 10^{24}\\) kg, find its orbital speed and period.',
                    hint: 'The orbital radius is \\(r = R_E + h\\). Use \\(v = \\sqrt{GM/r}\\) and \\(T = 2\\pi r / v\\).',
                    solution: '\\(r = 6.57 \\times 10^6\\) m. \\(v = \\sqrt{6.67 \\times 10^{-11} \\times 5.97 \\times 10^{24} / 6.57 \\times 10^6} \\approx 7790\\) m/s. \\(T = 2\\pi \\times 6.57 \\times 10^6 / 7790 \\approx 5300\\) s \\(\\approx 88\\) minutes.'
                },
                {
                    question: 'Planet X has twice the mass of Earth but the same radius. A satellite orbits at the same altitude (200 km). Is its orbital speed faster or slower than around Earth, and by what factor?',
                    hint: 'Since \\(v = \\sqrt{GM/r}\\), doubling \\(M\\) while keeping \\(r\\) the same changes \\(v\\) by \\(\\sqrt{2}\\).',
                    solution: 'Faster, by a factor of \\(\\sqrt{2} \\approx 1.41\\). More massive planets require faster orbital speeds at the same altitude.'
                },
                {
                    question: 'If the Earth were suddenly twice as far from the Sun, how would the orbital period change?',
                    hint: 'Use \\(T^2 \\propto r^3\\). If \\(r \\to 2r\\), then \\(T^2 \\to 8T^2\\).',
                    solution: '\\(T_{\\text{new}} = T_{\\text{old}} \\times 2^{3/2} = T_{\\text{old}} \\times 2\\sqrt{2} \\approx 2.83 T_{\\text{old}}\\). The year would be about 2.83 times longer.'
                }
            ],
            visualizations: [
                {
                    id: 'orbit-preview-viz',
                    title: 'Planetary Orbit Simulation',
                    description: 'A glowing planet orbits a star. Drag the radius slider to see how orbital speed and period change. The trail shows the orbital path.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 22, originX: 320, originY: 230 });
                        var params = { rOrbit: 6 };
                        var GM = 400; // arbitrary units
                        var trail = [];
                        var t0 = null;

                        function draw(timestamp) {
                            if (t0 === null) t0 = timestamp;
                            var t = (timestamp - t0) / 1000;

                            var r = params.rOrbit;
                            var v = Math.sqrt(GM / r);
                            var omega = v / r;
                            var T = 2 * Math.PI / omega;
                            var theta = omega * t;

                            viz.clear();

                            // Starfield background
                            var ctx = viz.ctx;
                            var seed = 42;
                            for (var i = 0; i < 80; i++) {
                                seed = (seed * 1103515245 + 12345) & 0x7fffffff;
                                var sx = (seed % viz.width);
                                seed = (seed * 1103515245 + 12345) & 0x7fffffff;
                                var sy = (seed % viz.height);
                                seed = (seed * 1103515245 + 12345) & 0x7fffffff;
                                var brightness = 0.2 + (seed % 60) / 100;
                                var starR = 0.5 + (seed % 3) * 0.5;
                                ctx.fillStyle = 'rgba(255,255,255,' + brightness + ')';
                                ctx.beginPath();
                                ctx.arc(sx, sy, starR, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            // Orbit path glow
                            var cxS = viz.originX, cyS = viz.originY;
                            var rPx = r * viz.scale;
                            ctx.save();
                            ctx.shadowColor = viz.colors.blue;
                            ctx.shadowBlur = 12;
                            ctx.strokeStyle = viz.colors.blue + '33';
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.arc(cxS, cyS, rPx, 0, Math.PI * 2);
                            ctx.stroke();
                            ctx.restore();

                            // Sun with glow
                            var sunGrad = ctx.createRadialGradient(cxS, cyS, 5, cxS, cyS, 50);
                            sunGrad.addColorStop(0, viz.colors.gold);
                            sunGrad.addColorStop(0.3, viz.colors.orange + 'aa');
                            sunGrad.addColorStop(1, viz.colors.orange + '00');
                            ctx.fillStyle = sunGrad;
                            ctx.beginPath();
                            ctx.arc(cxS, cyS, 50, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.fillStyle = viz.colors.gold;
                            ctx.beginPath();
                            ctx.arc(cxS, cyS, 10, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.fillStyle = '#ffffff88';
                            ctx.beginPath();
                            ctx.arc(cxS - 3, cyS - 3, 4, 0, Math.PI * 2);
                            ctx.fill();

                            // Planet position
                            var px = r * Math.cos(theta);
                            var py = r * Math.sin(theta);

                            // Trail
                            trail.push([px, py]);
                            if (trail.length > 150) trail.shift();
                            viz.drawTrail(trail, viz.colors.blue, 0.5);

                            // Gravity vector
                            var gScale = 0.08;
                            var gx = -Math.cos(theta) * GM / (r * r) * gScale;
                            var gy = -Math.sin(theta) * GM / (r * r) * gScale;
                            viz.drawVector(px, py, gx, gy, viz.colors.orange, 'F_g', 2, 9);

                            // Velocity vector
                            var vScale = 0.25;
                            var vvx = -Math.sin(theta) * v * vScale;
                            var vvy = Math.cos(theta) * v * vScale;
                            viz.drawVector(px, py, vvx, vvy, viz.colors.cyan, 'v', 2, 9);

                            // Planet
                            viz.drawBall(px, py, 0.35, viz.colors.blue, 3);

                            // Info
                            viz.screenText('r = ' + r.toFixed(1), 15, 20, viz.colors.white, 13, 'left');
                            viz.screenText('v = ' + v.toFixed(1), 15, 38, viz.colors.cyan, 13, 'left');
                            viz.screenText('T = ' + T.toFixed(1) + ' s', 15, 56, viz.colors.yellow, 13, 'left');
                            viz.screenText('T² ∝ r³', 15, 74, viz.colors.teal, 12, 'left');
                        }

                        viz.animate(draw);

                        VizEngine.createSlider(controls, 'Orbital radius', 3, 10, params.rOrbit, 0.5, function(v) { params.rOrbit = v; trail = []; });

                        return viz;
                    }
                }
            ]
        }
    ]
});
