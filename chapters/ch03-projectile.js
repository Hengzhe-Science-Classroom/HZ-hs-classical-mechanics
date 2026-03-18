// === Chapter 3: Projectile Motion ===
(function() {
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch03',
    number: 3,
    title: 'Projectile Motion',
    subtitle: 'The parabolic arc, complementary angles, and the beauty of two-dimensional kinematics',
    sections: [
        // ===== Section 0: Independence of Horizontal and Vertical =====
        {
            id: 'independence',
            title: 'Independence of Horizontal & Vertical',
            content: `
<h2>The Key Insight: Two Motions at Once</h2>

<p>A projectile, once launched, moves horizontally and vertically at the same time. The foundational insight of projectile motion is that <strong>these two motions are completely independent</strong>. Gravity pulls the object downward; it does nothing to the horizontal motion. The horizontal velocity stays constant while the vertical velocity changes due to gravity.</p>

<div class="env-block theorem">
<strong>The Independence Principle</strong><br>
For a projectile (no air resistance), the horizontal and vertical components of motion are independent:
\\[
\\text{Horizontal: } x = x_0 + v_{0x} t, \\quad v_x = v_{0x} = \\text{const}
\\]
\\[
\\text{Vertical: } y = y_0 + v_{0y} t - \\tfrac{1}{2}g t^2, \\quad v_y = v_{0y} - gt
\\]
There is no \\(a_x\\) (horizontal acceleration is zero). The only acceleration is \\(a_y = -g\\) (vertical).
</div>

<p>This means you can solve the x-motion and y-motion as <em>separate one-dimensional problems</em> connected only by time. The horizontal motion is uniform (constant velocity). The vertical motion is free fall (constant acceleration). You already know how to solve both.</p>

<div class="env-block intuition">
<strong>The "bullet vs. dropped bullet" thought experiment</strong><br>
Imagine firing a bullet horizontally from a cliff, and simultaneously dropping a bullet from the same height. Which hits the ground first? The answer: <em>they hit at the same time</em>. The fired bullet travels much farther horizontally, but gravity pulls both down at the same rate. The horizontal motion has no effect on the vertical fall time. This is the independence principle in action.
</div>

<div class="viz-placeholder" data-viz="ch03-independence-demo"></div>

<h3>Decomposing the Initial Velocity</h3>

<p>A projectile launched at angle \\(\\theta\\) with speed \\(v_0\\) has initial components:</p>
\\[
v_{0x} = v_0 \\cos\\theta, \\qquad v_{0y} = v_0 \\sin\\theta
\\]

<p>These components feed directly into the independent equations. The horizontal component determines how far the object travels; the vertical component determines how high it goes and how long it stays airborne.</p>

<div class="env-block example">
<strong>Example: Cannonball at 30 Degrees</strong><br>
A cannonball is fired at 50 m/s at 30\\(^\\circ\\) above horizontal.<br><br>
\\(v_{0x} = 50 \\cos 30^\\circ = 50 \\times 0.866 = 43.3\\) m/s.<br>
\\(v_{0y} = 50 \\sin 30^\\circ = 50 \\times 0.5 = 25.0\\) m/s.<br><br>
From this point, the horizontal motion is \\(x = 43.3 t\\) and the vertical motion is \\(y = 25.0 t - 4.9 t^2\\). Two simple equations describe the entire trajectory.
</div>
`,
            visualizations: [
                {
                    id: 'ch03-independence-demo',
                    title: 'Horizontal vs. Dropped: Same Fall Time',
                    description: 'A ball is launched horizontally while another is dropped from the same height at the same instant. Watch them hit the ground simultaneously, proving vertical motion is independent of horizontal.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 22, originX: 60, originY: 50 });
                        var w = viz.width, h = viz.height;
                        var ctx = viz.ctx;

                        var g = 9.8;
                        var vx = 8;
                        var cliffH = 10;
                        var time = 0, running = false;
                        var trail1 = [], trail2 = [];

                        VizEngine.createSlider(controls, 'Horizontal speed (m/s)', 2, 15, 8, 0.5, function(v) { vx = v; reset(); });
                        VizEngine.createButton(controls, 'Launch', function() { reset(); running = true; });

                        function reset() { time = 0; trail1 = []; trail2 = []; running = false; }

                        function draw() {
                            var tFall = Math.sqrt(2 * cliffH / g);

                            if (running && time <= tFall + 0.3) {
                                time += 0.025;
                            }

                            viz.clear();
                            viz.drawGrid(2);

                            // Ground
                            viz.drawGround(-cliffH, viz.colors.axis);

                            // Cliff wall
                            var cliffSx = viz.toScreen(0, 0)[0];
                            var cliffTopSy = viz.toScreen(0, 0)[1];
                            var cliffBotSy = viz.toScreen(0, -cliffH)[1];
                            ctx.fillStyle = '#1a1a40';
                            ctx.fillRect(cliffSx - 30, cliffTopSy, 30, cliffBotSy - cliffTopSy);
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(cliffSx - 30, cliffTopSy); ctx.lineTo(cliffSx, cliffTopSy); ctx.stroke();

                            // Height label
                            viz.drawText('h = ' + cliffH + ' m', -0.8, -cliffH / 2, viz.colors.text, 10, 'right');

                            // Horizontal lines at same heights (showing synchronization)
                            if (running && time > 0.1 && time < tFall) {
                                var yDrop = -0.5 * g * time * time;
                                var yDropScreen = viz.toScreen(0, yDrop)[1];
                                ctx.strokeStyle = viz.colors.yellow + '44'; ctx.lineWidth = 1;
                                ctx.setLineDash([4, 4]);
                                ctx.beginPath();
                                ctx.moveTo(viz.toScreen(-2, yDrop)[0], yDropScreen);
                                ctx.lineTo(viz.toScreen(vx * time + 2, yDrop)[0], yDropScreen);
                                ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            // Dropped ball (at x = -1.5)
                            var dropX = -1.5;
                            var dropY = Math.max(-cliffH, -0.5 * g * time * time);
                            trail1.push([dropX, dropY]);
                            if (trail1.length > 300) trail1.shift();

                            viz.drawTrail(trail1, viz.colors.orange, 0.5);
                            viz.drawBall(dropX, dropY, 0.3, viz.colors.orange, 3);
                            if (time < tFall) {
                                var vDrop = -g * time;
                                if (Math.abs(vDrop) > 0.3) {
                                    viz.drawVector(dropX, dropY, 0, vDrop * 0.06, viz.colors.orange, '', 2, 8);
                                }
                            }

                            // Launched ball
                            var launchX = vx * time;
                            var launchY = Math.max(-cliffH, -0.5 * g * time * time);
                            trail2.push([launchX, launchY]);
                            if (trail2.length > 300) trail2.shift();

                            viz.drawTrail(trail2, viz.colors.cyan, 0.5);
                            viz.drawBall(launchX, launchY, 0.3, viz.colors.cyan, 3);
                            if (time < tFall) {
                                // Show both velocity components
                                viz.drawVector(launchX, launchY, vx * 0.06, 0, viz.colors.green, 'v\u2093', 2, 8);
                                var vyNow = -g * time;
                                if (Math.abs(vyNow) > 0.3) {
                                    viz.drawVector(launchX, launchY, 0, vyNow * 0.06, viz.colors.red, 'v\u1D67', 2, 8);
                                }
                            }

                            // Labels
                            viz.drawText('Dropped', dropX, 1.5, viz.colors.orange, 12);
                            viz.drawText('Launched', Math.min(launchX, 12), 1.5, viz.colors.cyan, 12);

                            // Time and height info
                            viz.drawScreenRect(w - 200, 10, 185, 60, 'rgba(12,12,32,0.9)');
                            ctx.strokeStyle = viz.colors.grid; ctx.strokeRect(w - 200, 10, 185, 60);
                            viz.screenText('t = ' + time.toFixed(2) + ' s', w - 108, 28, viz.colors.white, 12);
                            viz.screenText('Fall time = ' + tFall.toFixed(2) + ' s', w - 108, 45, viz.colors.text, 11);
                            viz.screenText('Same y at all times!', w - 108, 60, viz.colors.yellow, 11);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A ball rolls off a 1.25 m high table at 3 m/s. How far from the base of the table does it land? (\\(g = 10\\) m/s\\(^2\\))',
                    hint: 'First find the fall time from \\(1.25 = \\frac{1}{2}(10)t^2\\). Then use \\(x = v_x t\\).',
                    solution: '\\(t = \\sqrt{2(1.25)/10} = \\sqrt{0.25} = 0.5\\) s.<br>\\(x = 3 \\times 0.5 = 1.5\\) m from the base.'
                },
                {
                    question: 'A bullet is fired horizontally at 300 m/s from a 1 m height. How far does it travel before hitting the ground?',
                    hint: 'Find fall time, then horizontal distance.',
                    solution: '\\(t = \\sqrt{2(1)/9.8} \\approx 0.452\\) s.<br>\\(x = 300 \\times 0.452 \\approx 135.6\\) m.'
                },
                {
                    question: 'Explain why a package dropped from a moving airplane (ignoring air resistance) lands directly below the airplane, not behind it.',
                    hint: 'What horizontal velocity does the package have at the moment of release?',
                    solution: 'At the moment of release, the package has the same horizontal velocity as the airplane. Since there is no horizontal acceleration (no air resistance), it maintains this horizontal velocity. The airplane also maintains its horizontal velocity. So both move forward at the same rate, and the package remains directly below the airplane throughout its fall.'
                }
            ]
        },

        // ===== Section 1: The Parabolic Path =====
        {
            id: 'parabolic-path',
            title: 'The Parabolic Path',
            content: `
<h2>Eliminating Time: The Trajectory Equation</h2>

<p>The parametric equations \\(x = v_{0x} t\\) and \\(y = v_{0y} t - \\frac{1}{2}g t^2\\) describe the trajectory in terms of time. But we can eliminate \\(t\\) to find the shape of the path directly.</p>

<p>From the horizontal equation: \\(t = x/v_{0x}\\). Substituting into the vertical equation:</p>

<div class="env-block theorem">
<strong>Trajectory Equation</strong><br>
\\[
y = x \\tan\\theta - \\frac{g x^2}{2 v_0^2 \\cos^2\\theta}
\\]
This is a <strong>parabola</strong> (since \\(y\\) depends on \\(x^2\\)). The parabola opens downward, has its vertex at the maximum height, and is symmetric about the peak.
</div>

<p>This equation reveals something beautiful: the path of every projectile (without air resistance) is a <em>parabola</em>. Whether it is a basketball, a water fountain, a thrown javelin, or a kicked football, the shape is always a parabola. The parameters (\\(v_0\\), \\(\\theta\\)) stretch and rotate the parabola, but the fundamental shape never changes.</p>

<div class="env-block intuition">
<strong>Why a parabola?</strong><br>
The horizontal motion is linear (\\(x \\propto t\\)) and the vertical motion is quadratic (\\(y \\propto t^2\\)). When you combine a linear coordinate with a quadratic coordinate, you get a parabola. If both were linear, you would get a straight line. If both were quadratic, you would get something more exotic. The parabola is the signature of "one direction constant, the other direction uniformly accelerated."
</div>

<h3>Key Features of the Parabolic Path</h3>

<div class="env-block theorem">
<strong>For a projectile launched from ground level at angle \\(\\theta\\) with speed \\(v_0\\):</strong><br><br>
<strong>Maximum height:</strong>
\\[
H = \\frac{v_0^2 \\sin^2\\theta}{2g}
\\]
<strong>Time of flight:</strong>
\\[
T = \\frac{2 v_0 \\sin\\theta}{g}
\\]
<strong>Range (horizontal distance):</strong>
\\[
R = \\frac{v_0^2 \\sin 2\\theta}{g}
\\]
</div>

<div class="env-block example">
<strong>Example: Soccer Kick</strong><br>
A ball is kicked at 20 m/s at 45\\(^\\circ\\). (\\(g = 10\\) m/s\\(^2\\))<br><br>
\\(H = \\frac{400 \\times 0.5}{20} = 10\\) m.<br>
\\(T = \\frac{2 \\times 20 \\times 0.707}{10} = 2.83\\) s.<br>
\\(R = \\frac{400 \\times 1}{10} = 40\\) m.
</div>

<div class="viz-placeholder" data-viz="ch03-trajectory-explorer"></div>
`,
            visualizations: [
                {
                    id: 'ch03-trajectory-explorer',
                    title: 'Trajectory Explorer with Velocity Decomposition',
                    description: 'Launch a projectile and watch its parabolic path. At every point, the velocity vector is decomposed into horizontal (constant green) and vertical (changing red) components.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 8, originX: 60, originY: 340 });
                        var w = viz.width, h = viz.height;
                        var ctx = viz.ctx;

                        var v0 = 25, angle = 45, g = 9.8;
                        var time = 0, running = false;
                        var trail = [];
                        var showVectors = true;

                        VizEngine.createSlider(controls, 'Speed (m/s)', 10, 40, 25, 1, function(v) { v0 = v; reset(); });
                        VizEngine.createSlider(controls, 'Angle (\u00B0)', 5, 85, 45, 1, function(v) { angle = v; reset(); });
                        VizEngine.createButton(controls, 'Launch', function() { reset(); running = true; });
                        VizEngine.createButton(controls, 'Show/Hide Vectors', function() { showVectors = !showVectors; });

                        function reset() { time = 0; trail = []; running = false; }

                        function draw() {
                            var rad = angle * Math.PI / 180;
                            var vx = v0 * Math.cos(rad);
                            var vy = v0 * Math.sin(rad);
                            var tTotal = 2 * vy / g;
                            var R = v0 * v0 * Math.sin(2 * rad) / g;
                            var H = vy * vy / (2 * g);

                            if (running && time <= tTotal + 0.2) {
                                time += 0.035;
                                var px = vx * time;
                                var py = vy * time - 0.5 * g * time * time;
                                if (py >= 0) {
                                    trail.push([px, py]);
                                }
                            }

                            viz.clear();
                            viz.drawGrid(5);

                            // Ground
                            viz.drawGround(0, viz.colors.axis);

                            // Ghost parabola (full trajectory, faint)
                            ctx.strokeStyle = viz.colors.cyan + '22'; ctx.lineWidth = 1;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 200; i++) {
                                var t2 = (i / 200) * tTotal;
                                var gx = vx * t2, gy = vy * t2 - 0.5 * g * t2 * t2;
                                var sp = viz.toScreen(gx, gy);
                                if (!started) { ctx.moveTo(sp[0], sp[1]); started = true; }
                                else ctx.lineTo(sp[0], sp[1]);
                            }
                            ctx.stroke();

                            // Range marker
                            if (R > 0) {
                                var rSx = viz.toScreen(R, 0);
                                ctx.strokeStyle = viz.colors.yellow + '55'; ctx.lineWidth = 1;
                                ctx.setLineDash([4, 3]);
                                ctx.beginPath(); ctx.moveTo(rSx[0], rSx[1]); ctx.lineTo(rSx[0], rSx[1] - 20); ctx.stroke();
                                ctx.setLineDash([]);
                                viz.drawText('R=' + R.toFixed(1) + 'm', R, -2, viz.colors.yellow, 10);
                            }

                            // Max height marker
                            var hx = R / 2;
                            var hSx = viz.toScreen(hx, H);
                            ctx.strokeStyle = viz.colors.purple + '55'; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath(); ctx.moveTo(hSx[0], hSx[1]); ctx.lineTo(hSx[0], viz.toScreen(hx, 0)[1]); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.drawText('H=' + H.toFixed(1) + 'm', hx + 2, H + 2, viz.colors.purple, 10, 'left');

                            // Trail
                            if (trail.length > 1) {
                                viz.drawTrail(trail, viz.colors.cyan, 0.7);
                            }

                            // Current ball
                            var px = vx * Math.min(time, tTotal);
                            var py = Math.max(0, vy * Math.min(time, tTotal) - 0.5 * g * Math.min(time, tTotal) * Math.min(time, tTotal));
                            viz.drawBall(px, py, 0.5, viz.colors.cyan, 3.5);

                            // Velocity vectors at current position
                            if (showVectors && running && time < tTotal) {
                                var vyNow = vy - g * time;
                                var vScale = 0.12;
                                // vx component
                                viz.drawVector(px, py, vx * vScale, 0, viz.colors.green, 'v\u2093', 2, 9);
                                // vy component
                                viz.drawVector(px, py, 0, vyNow * vScale, viz.colors.red, 'v\u1D67', 2, 9);
                                // Resultant
                                viz.drawVector(px, py, vx * vScale, vyNow * vScale, viz.colors.yellow, 'v', 2.5, 10);
                            }

                            // Velocity vectors at several past positions
                            if (showVectors && trail.length > 10) {
                                var step = Math.floor(trail.length / 6);
                                for (var vi = step; vi < trail.length - step; vi += step) {
                                    var tAtPoint = vi / trail.length * Math.min(time, tTotal);
                                    var pvx = vx, pvy = vy - g * tAtPoint;
                                    var pp = trail[vi];
                                    ctx.globalAlpha = 0.3;
                                    viz.drawVector(pp[0], pp[1], pvx * 0.08, 0, viz.colors.green, '', 1.5, 6);
                                    viz.drawVector(pp[0], pp[1], 0, pvy * 0.08, viz.colors.red, '', 1.5, 6);
                                    ctx.globalAlpha = 1;
                                }
                            }

                            // Launch angle arc
                            viz.drawAngle(0, 0, 0, rad, 2, viz.colors.orange, angle + '\u00B0');

                            // Info panel
                            viz.drawScreenRect(10, 10, 190, 95, 'rgba(12,12,32,0.9)');
                            ctx.strokeStyle = viz.colors.grid; ctx.strokeRect(10, 10, 190, 95);
                            viz.screenText('v\u2080 = ' + v0 + ' m/s  \u03B8 = ' + angle + '\u00B0', 105, 28, viz.colors.white, 12);
                            viz.screenText('Range = ' + R.toFixed(1) + ' m', 105, 46, viz.colors.yellow, 11);
                            viz.screenText('Max H = ' + H.toFixed(1) + ' m', 105, 62, viz.colors.purple, 11);
                            viz.screenText('Flight = ' + tTotal.toFixed(2) + ' s', 105, 78, viz.colors.text, 11);
                            viz.screenText('t = ' + Math.min(time, tTotal).toFixed(2) + ' s', 105, 94, viz.colors.cyan, 11);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A projectile is launched at 30 m/s at 60\\(^\\circ\\). Find the range, max height, and flight time. (\\(g = 10\\) m/s\\(^2\\))',
                    hint: 'Use the formulas for \\(R\\), \\(H\\), and \\(T\\) with \\(\\sin 120^\\circ = \\sin 60^\\circ = \\sqrt{3}/2\\).',
                    solution: '\\(R = 900 \\sin 120^\\circ / 10 = 900(0.866)/10 = 77.9\\) m.<br>\\(H = 900 \\sin^2 60^\\circ / 20 = 900(0.75)/20 = 33.75\\) m.<br>\\(T = 2(30)(\\sin 60^\\circ)/10 = 60(0.866)/10 = 5.20\\) s.'
                },
                {
                    question: 'Show that the trajectory equation \\(y = x\\tan\\theta - \\frac{gx^2}{2v_0^2\\cos^2\\theta}\\) is indeed a downward-opening parabola.',
                    hint: 'Rewrite it in the form \\(y = bx - cx^2\\) and identify the shape.',
                    solution: 'Writing \\(b = \\tan\\theta\\) and \\(c = g/(2v_0^2\\cos^2\\theta)\\), the equation becomes \\(y = bx - cx^2\\). This is a quadratic in \\(x\\) with negative leading coefficient (\\(-c\\)), so it is a downward-opening parabola. The vertex is at \\(x = b/(2c)\\), \\(y = b^2/(4c)\\).'
                }
            ]
        },

        // ===== Section 2: Launch Angle and Range =====
        {
            id: 'angle-range',
            title: 'Launch Angle & Range',
            content: `
<h2>How Does the Angle Affect the Outcome?</h2>

<p>The range formula \\(R = v_0^2 \\sin 2\\theta / g\\) contains the double angle \\(\\sin 2\\theta\\), which peaks at \\(2\\theta = 90^\\circ\\), i.e., \\(\\theta = 45^\\circ\\). This gives the maximum range for a given launch speed on flat ground.</p>

<p>But the behavior at other angles is equally interesting.</p>

<h3>Complementary Angles</h3>

<div class="env-block theorem">
<strong>Complementary Angle Theorem</strong><br>
Two launch angles \\(\\theta\\) and \\(90^\\circ - \\theta\\) give the <em>same range</em>:
\\[
R(\\theta) = R(90^\\circ - \\theta) = \\frac{v_0^2 \\sin 2\\theta}{g}
\\]
This is because \\(\\sin 2\\theta = \\sin(180^\\circ - 2\\theta) = \\sin 2(90^\\circ - \\theta)\\).
</div>

<p>For example, 30\\(^\\circ\\) and 60\\(^\\circ\\) give the same range. So do 20\\(^\\circ\\) and 70\\(^\\circ\\), or 10\\(^\\circ\\) and 80\\(^\\circ\\). The low-angle trajectory is fast and flat; the high-angle one is slow and tall. Same range, completely different character.</p>

<div class="env-block example">
<strong>Example: 30 Degrees vs. 60 Degrees</strong><br>
Launch speed: 30 m/s. \\(g = 10\\) m/s\\(^2\\).<br><br>
At 30\\(^\\circ\\): \\(R = 900 \\sin 60^\\circ / 10 = 77.9\\) m. \\(H = 900(0.25)/20 = 11.25\\) m. Fast and flat.<br>
At 60\\(^\\circ\\): \\(R = 900 \\sin 120^\\circ / 10 = 77.9\\) m. \\(H = 900(0.75)/20 = 33.75\\) m. Slow and tall.<br><br>
Same range, but the 60\\(^\\circ\\) trajectory is three times higher.
</div>

<h3>The Trade-off: Height vs. Flatness</h3>

<p>Low angles (below 45\\(^\\circ\\)) sacrifice height for speed. The projectile reaches the target quickly but does not go very high. High angles (above 45\\(^\\circ\\)) sacrifice speed for height. The projectile takes a long, arching path.</p>

<ul>
<li><strong>Athletes</strong> (shot put, javelin): optimal angle in practice is less than 45\\(^\\circ\\) because the launch point is above the landing point; the asymmetry changes the optimum.</li>
<li><strong>Artillery</strong>: both low-angle (direct fire) and high-angle (mortar) trajectories are used depending on the target.</li>
<li><strong>Basketball</strong>: the best shooters use angles around 50-55\\(^\\circ\\) because the ball needs to enter the hoop from above at a steep angle.</li>
</ul>

<div class="viz-placeholder" data-viz="ch03-complementary-angles"></div>

<div class="env-block remark">
<strong>The 45\\(^\\circ\\) rule is only optimal for flat ground</strong><br>
If you launch from a height (a cliff, a ramp), the optimal angle for maximum range is less than 45\\(^\\circ\\). The higher the launch point relative to the landing point, the lower the optimal angle. For extreme cases (launching from a very tall cliff), the optimal angle approaches 0\\(^\\circ\\).
</div>
`,
            visualizations: [
                {
                    id: 'ch03-complementary-angles',
                    title: 'Complementary Angle Pairs & Range Fan',
                    description: 'Watch trajectories at complementary angles (e.g. 30 and 60 degrees) land at the same spot. Click "Fan" to launch at all angles simultaneously, creating a beautiful envelope pattern.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 5.5, originX: 50, originY: 370 });
                        var w = viz.width, h = viz.height;
                        var ctx = viz.ctx;

                        var v0 = 30, g = 9.8;
                        var time = 0, running = false;
                        var mode = 'pair'; // 'pair' or 'fan'
                        var pairAngle = 30;
                        var trails = {};

                        var angleSlider = VizEngine.createSlider(controls, 'Angle (\u00B0)', 5, 44, 30, 1, function(v) { pairAngle = v; reset(); });
                        VizEngine.createButton(controls, 'Launch Pair', function() { mode = 'pair'; reset(); running = true; });
                        VizEngine.createButton(controls, 'Launch Fan', function() { mode = 'fan'; reset(); running = true; });
                        VizEngine.createButton(controls, 'Reset', reset);

                        function reset() { time = 0; trails = {}; running = false; }

                        function getAngles() {
                            if (mode === 'pair') {
                                return [pairAngle, 90 - pairAngle];
                            }
                            var angles = [];
                            for (var a = 5; a <= 85; a += 5) angles.push(a);
                            return angles;
                        }

                        function draw() {
                            var angles = getAngles();
                            var maxT = 0;
                            angles.forEach(function(a) {
                                var rad = a * Math.PI / 180;
                                var t = 2 * v0 * Math.sin(rad) / g;
                                if (t > maxT) maxT = t;
                            });

                            if (running && time <= maxT + 0.3) {
                                time += 0.04;
                                angles.forEach(function(a) {
                                    var rad = a * Math.PI / 180;
                                    var vx = v0 * Math.cos(rad), vy = v0 * Math.sin(rad);
                                    var px = vx * time, py = vy * time - 0.5 * g * time * time;
                                    if (py >= 0) {
                                        if (!trails[a]) trails[a] = [];
                                        trails[a].push([px, py]);
                                    }
                                });
                            }

                            viz.clear();

                            // Ground
                            viz.drawGround(0, viz.colors.axis);

                            // Draw all trails and balls
                            angles.forEach(function(a, idx) {
                                var rad = a * Math.PI / 180;
                                var vx = v0 * Math.cos(rad), vy = v0 * Math.sin(rad);
                                var R = v0 * v0 * Math.sin(2 * rad) / g;
                                var tFlight = 2 * vy / g;

                                var hue;
                                if (mode === 'fan') {
                                    hue = (a / 90) * 270;
                                } else {
                                    hue = idx === 0 ? 200 : 30;
                                }
                                var color = VizEngine.hsl(hue, 80, 55);

                                // Full ghost path
                                ctx.strokeStyle = color; ctx.lineWidth = mode === 'fan' ? 1 : 1.5;
                                ctx.globalAlpha = mode === 'fan' ? 0.25 : 0.15;
                                ctx.beginPath();
                                var ptStarted = false;
                                for (var i = 0; i <= 100; i++) {
                                    var t2 = (i / 100) * tFlight;
                                    var gx = vx * t2, gy = vy * t2 - 0.5 * g * t2 * t2;
                                    var sp = viz.toScreen(gx, gy);
                                    if (!ptStarted) { ctx.moveTo(sp[0], sp[1]); ptStarted = true; }
                                    else ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();
                                ctx.globalAlpha = 1;

                                // Active trail
                                if (trails[a] && trails[a].length > 1) {
                                    ctx.strokeStyle = color; ctx.lineWidth = mode === 'fan' ? 1.5 : 2.5;
                                    ctx.shadowColor = color; ctx.shadowBlur = mode === 'fan' ? 3 : 5;
                                    ctx.beginPath();
                                    for (var j = 0; j < trails[a].length; j++) {
                                        var sp2 = viz.toScreen(trails[a][j][0], trails[a][j][1]);
                                        if (j === 0) ctx.moveTo(sp2[0], sp2[1]); else ctx.lineTo(sp2[0], sp2[1]);
                                    }
                                    ctx.stroke();
                                    ctx.shadowBlur = 0;

                                    // Ball at front
                                    var last = trails[a][trails[a].length - 1];
                                    var bSx = viz.toScreen(last[0], last[1]);
                                    var grad = ctx.createRadialGradient(bSx[0], bSx[1], 2, bSx[0], bSx[1], mode === 'fan' ? 8 : 14);
                                    grad.addColorStop(0, color + '99');
                                    grad.addColorStop(1, color + '00');
                                    ctx.fillStyle = grad;
                                    ctx.beginPath(); ctx.arc(bSx[0], bSx[1], mode === 'fan' ? 8 : 14, 0, Math.PI * 2); ctx.fill();
                                    ctx.fillStyle = color;
                                    ctx.beginPath(); ctx.arc(bSx[0], bSx[1], mode === 'fan' ? 3 : 5, 0, Math.PI * 2); ctx.fill();
                                }

                                // Range marker
                                if (mode === 'pair' || a === 45) {
                                    var rScreen = viz.toScreen(R, 0);
                                    ctx.strokeStyle = color + '66'; ctx.lineWidth = 1;
                                    ctx.setLineDash([3, 3]);
                                    ctx.beginPath(); ctx.moveTo(rScreen[0], rScreen[1]); ctx.lineTo(rScreen[0], rScreen[1] - 12); ctx.stroke();
                                    ctx.setLineDash([]);
                                }

                                // Angle labels for pair mode
                                if (mode === 'pair') {
                                    viz.drawAngle(0, 0, 0, rad, 1.5 + idx * 0.8, color, a + '\u00B0');
                                }
                            });

                            // 45-degree max range line
                            if (mode === 'fan') {
                                var R45 = v0 * v0 / g;
                                var rSc = viz.toScreen(R45, 0);
                                ctx.strokeStyle = viz.colors.yellow + '44'; ctx.lineWidth = 1;
                                ctx.setLineDash([4, 3]);
                                ctx.beginPath(); ctx.moveTo(rSc[0], rSc[1] - 5); ctx.lineTo(rSc[0], 30); ctx.stroke();
                                ctx.setLineDash([]);
                                viz.screenText('Max R at 45\u00B0', rSc[0], 22, viz.colors.yellow, 10);

                                // Envelope: safety parabola
                                ctx.strokeStyle = viz.colors.red + '55'; ctx.lineWidth = 1.5;
                                ctx.setLineDash([5, 3]);
                                ctx.beginPath();
                                var envStarted = false;
                                for (var ex = 0; ex <= R45; ex += 0.5) {
                                    var ey = v0 * v0 / (2 * g) - g * ex * ex / (2 * v0 * v0);
                                    var esp = viz.toScreen(ex, ey);
                                    if (ey >= 0) {
                                        if (!envStarted) { ctx.moveTo(esp[0], esp[1]); envStarted = true; }
                                        else ctx.lineTo(esp[0], esp[1]);
                                    }
                                }
                                ctx.stroke();
                                ctx.setLineDash([]);
                                viz.screenText('safety parabola (envelope)', w / 2 + 40, 50, viz.colors.red + 'aa', 10);
                            }

                            // Info
                            if (mode === 'pair') {
                                var R1 = v0 * v0 * Math.sin(2 * pairAngle * Math.PI / 180) / g;
                                var H1 = v0 * v0 * Math.pow(Math.sin(pairAngle * Math.PI / 180), 2) / (2 * g);
                                var H2 = v0 * v0 * Math.pow(Math.cos(pairAngle * Math.PI / 180), 2) / (2 * g);
                                viz.drawScreenRect(w - 220, 10, 205, 78, 'rgba(12,12,32,0.9)');
                                ctx.strokeStyle = viz.colors.grid; ctx.strokeRect(w - 220, 10, 205, 78);
                                viz.screenText('Same range: R = ' + R1.toFixed(1) + ' m', w - 118, 28, viz.colors.yellow, 12);
                                viz.screenText(pairAngle + '\u00B0: H = ' + H1.toFixed(1) + ' m', w - 118, 48, VizEngine.hsl(200, 80, 55), 11);
                                viz.screenText((90 - pairAngle) + '\u00B0: H = ' + H2.toFixed(1) + ' m', w - 118, 66, VizEngine.hsl(30, 80, 55), 11);
                                viz.screenText('Complementary angles!', w - 118, 82, viz.colors.text, 10);
                            } else {
                                viz.screenText('v\u2080 = ' + v0 + ' m/s, angles 5\u00B0 to 85\u00B0', w / 2, h - 10, viz.colors.text, 11);
                            }
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'At what two angles can you launch a projectile at 40 m/s to hit a target 120 m away? (\\(g = 10\\) m/s\\(^2\\))',
                    hint: 'Set \\(R = 120\\) and solve \\(\\sin 2\\theta = Rg/v_0^2\\) for \\(\\theta\\).',
                    solution: '\\(\\sin 2\\theta = 120 \\times 10 / 1600 = 0.75\\). So \\(2\\theta = 48.6^\\circ\\) or \\(131.4^\\circ\\).<br>\\(\\theta = 24.3^\\circ\\) or \\(65.7^\\circ\\). (These are complementary, summing to 90\\(^\\circ\\).)'
                },
                {
                    question: 'Prove that the range formula \\(R = v_0^2 \\sin 2\\theta / g\\) follows from the parametric equations.',
                    hint: 'Find the time when \\(y = 0\\) (other than \\(t = 0\\)). Plug that time into the x equation.',
                    solution: 'From \\(y = v_0 \\sin\\theta \\cdot t - \\frac{1}{2}gt^2 = 0\\): \\(t(v_0 \\sin\\theta - \\frac{1}{2}gt) = 0\\).<br>So \\(t = 0\\) or \\(t = 2v_0 \\sin\\theta / g\\).<br>Plug into \\(x\\): \\(R = v_0 \\cos\\theta \\cdot \\frac{2v_0 \\sin\\theta}{g} = \\frac{v_0^2 \\cdot 2\\sin\\theta\\cos\\theta}{g} = \\frac{v_0^2 \\sin 2\\theta}{g}\\).'
                },
                {
                    question: 'A ball is thrown at 20 m/s. What is the maximum possible range? What angle achieves it?',
                    hint: 'Maximum \\(\\sin 2\\theta = 1\\) when \\(2\\theta = 90^\\circ\\).',
                    solution: '\\(R_{\\max} = v_0^2/g = 400/9.8 \\approx 40.8\\) m at \\(\\theta = 45^\\circ\\).'
                }
            ]
        },

        // ===== Section 3: Maximum Range at 45 Degrees =====
        {
            id: 'max-range-45',
            title: 'Maximum Range at 45\u00B0',
            content: `
<h2>Why 45 Degrees?</h2>

<p>The range formula \\(R = v_0^2 \\sin 2\\theta / g\\) is maximized when \\(\\sin 2\\theta = 1\\), which occurs at \\(2\\theta = 90^\\circ\\), i.e., \\(\\theta = 45^\\circ\\). At this angle:</p>
\\[
R_{\\max} = \\frac{v_0^2}{g}
\\]

<p>The 45\\(^\\circ\\) optimum represents a perfect balance between height and distance. Below 45\\(^\\circ\\), the projectile does not stay in the air long enough. Above 45\\(^\\circ\\), it stays up a long time but does not travel far horizontally.</p>

<div class="env-block intuition">
<strong>The balance argument</strong><br>
Range = horizontal speed \\(\\times\\) time in air. Horizontal speed = \\(v_0 \\cos\\theta\\) (decreases with angle). Time in air = \\(2v_0 \\sin\\theta / g\\) (increases with angle). Their product is maximized when these competing effects balance, which is at 45\\(^\\circ\\). Mathematically, \\(\\cos\\theta \\cdot \\sin\\theta = \\frac{1}{2}\\sin 2\\theta\\), maximized at \\(\\theta = 45^\\circ\\).
</div>

<h3>Why Real-Life Optimal Angles Differ</h3>

<p>In practice, 45\\(^\\circ\\) is not always the optimal angle:</p>

<ul>
<li><strong>Air resistance</strong>: Drag reduces the optimal angle to 30-40\\(^\\circ\\) for most sports (baseballs, golf balls).</li>
<li><strong>Launch height \\(\\neq\\) landing height</strong>: Launching from above the landing point (shot put, basketball) favors angles below 45\\(^\\circ\\). Launching from below (hitting uphill) favors angles above 45\\(^\\circ\\).</li>
<li><strong>Non-uniform gravity</strong>: For extreme ranges (intercontinental missiles), the curvature of the Earth matters and the optimal angle is about 42\\(^\\circ\\).</li>
</ul>

<div class="env-block example">
<strong>Example: Shot Put</strong><br>
A shot putter releases the shot at height 2 m above ground at 13 m/s. The optimal angle is around 42\\(^\\circ\\), not 45\\(^\\circ\\), because the release point is above the landing point. The asymmetry favors a slightly flatter trajectory.
</div>

<h3>The Range-Height Trade-off</h3>

<p>As the angle increases from 0\\(^\\circ\\) to 90\\(^\\circ\\):</p>
<ul>
<li>Range starts at 0, peaks at 45\\(^\\circ\\), returns to 0.</li>
<li>Height starts at 0, increases monotonically, reaches \\(v_0^2/(2g)\\) at 90\\(^\\circ\\).</li>
<li>Flight time starts at 0, increases monotonically, reaches \\(2v_0/g\\) at 90\\(^\\circ\\).</li>
</ul>

<p>The 45\\(^\\circ\\) angle achieves exactly half the maximum height (\\(H_{45} = v_0^2/(4g) = H_{90}/2\\)). It is the geometric mean of the extremes: all horizontal (0\\(^\\circ\\)) and all vertical (90\\(^\\circ\\)).</p>

<div class="env-block remark">
<strong>A useful general fact</strong><br>
For any angle \\(\\theta\\), the range and max height are related by \\(R = 4H / \\tan\\theta\\). At 45\\(^\\circ\\), \\(R = 4H\\). At 60\\(^\\circ\\), \\(R = 4H/\\sqrt{3} \\approx 2.31H\\). This relationship is handy for quick estimates.
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'The maximum range of a projectile is 100 m. What is the launch speed? What is the maximum height at that optimal angle? (\\(g = 10\\) m/s\\(^2\\))',
                    hint: '\\(R_{\\max} = v_0^2 / g\\). At 45\\(^\\circ\\), \\(H = v_0^2 / (4g)\\).',
                    solution: '\\(v_0 = \\sqrt{Rg} = \\sqrt{1000} \\approx 31.6\\) m/s.<br>\\(H = R/4 = 25\\) m.'
                },
                {
                    question: 'A projectile launched at 45\\(^\\circ\\) has range 80 m. What would the range be at 30\\(^\\circ\\) with the same speed?',
                    hint: '\\(R_{45} = v_0^2/g\\) and \\(R_{30} = v_0^2 \\sin 60^\\circ / g\\).',
                    solution: '\\(R_{30}/R_{45} = \\sin 60^\\circ = \\sqrt{3}/2 \\approx 0.866\\).<br>\\(R_{30} = 80 \\times 0.866 \\approx 69.3\\) m.'
                },
                {
                    question: 'Show that \\(R = 4H \\cot\\theta\\) for a ground-level launch (where \\(\\cot\\theta = \\cos\\theta/\\sin\\theta\\)).',
                    hint: 'Start from \\(R = v_0^2 \\sin 2\\theta / g\\) and \\(H = v_0^2 \\sin^2\\theta / (2g)\\).',
                    solution: '\\(R / H = \\frac{v_0^2 \\sin 2\\theta / g}{v_0^2 \\sin^2\\theta / (2g)} = \\frac{2\\sin 2\\theta}{\\sin^2\\theta} = \\frac{4\\sin\\theta \\cos\\theta}{\\sin^2\\theta} = \\frac{4\\cos\\theta}{\\sin\\theta} = 4\\cot\\theta\\).<br>So \\(R = 4H \\cot\\theta\\). At 45\\(^\\circ\\), \\(\\cot 45^\\circ = 1\\), giving \\(R = 4H\\).'
                }
            ]
        },

        // ===== Section 4: Real Projectiles =====
        {
            id: 'real-projectiles',
            title: 'Real Projectiles',
            content: `
<h2>When the Parabola Breaks Down</h2>

<p>Everything we have derived so far assumes no air resistance. In reality, air resistance is often significant, and it changes the trajectory dramatically.</p>

<h3>What Air Resistance Does</h3>

<p>Air drag opposes the velocity, so it:</p>
<ul>
<li><strong>Reduces the range</strong> (often dramatically; a baseball with air goes about 60% as far as without)</li>
<li><strong>Reduces the maximum height</strong></li>
<li><strong>Shifts the optimal angle below 45\\(^\\circ\\)</strong></li>
<li><strong>Makes the trajectory asymmetric</strong>: the descending half is steeper than the ascending half</li>
<li><strong>Causes the impact speed to be less than the launch speed</strong></li>
</ul>

<div class="env-block intuition">
<strong>Asymmetry explained</strong><br>
On the way up, gravity and drag both oppose the motion (both slow the projectile). On the way down, gravity accelerates it but drag opposes it. So the projectile slows down more on the way up than it speeds up on the way down. The descent is steeper and slower than the ascent.
</div>

<h3>The Magnus Effect</h3>

<p>Spinning balls (baseballs, soccer balls, tennis balls) experience an additional force perpendicular to their velocity, called the Magnus effect. A backspin creates lift (keeping the ball airborne longer); topspin creates a downward force (making the ball dip). This is why curveballs curve and why a well-struck golf ball can travel farther than the vacuum prediction (the backspin creates lift that partially counteracts gravity).</p>

<div class="viz-placeholder" data-viz="ch03-projectile-showpiece"></div>

<div class="env-block example">
<strong>Example: Baseball</strong><br>
A baseball hit at 45 m/s (100 mph) at 30\\(^\\circ\\):<br>
Without air: range \\(\\approx 179\\) m (587 ft, way out of any stadium).<br>
With air: range \\(\\approx 110\\) m (361 ft, a respectable home run).<br>
With air + backspin: range \\(\\approx 120\\) m (394 ft).<br><br>
Air resistance reduces the range by almost 40%.
</div>

<h3>Numerical Simulation</h3>

<p>When air resistance is present, the equations of motion become nonlinear and usually cannot be solved exactly. Instead, we use numerical methods like the Euler or Runge-Kutta integrators (the RK4 method you see in the visualization engine). The idea: break time into tiny steps, compute the forces at each step, update velocity and position, and repeat.</p>

<div class="env-block remark">
<strong>A preview of computational physics</strong><br>
Projectile motion with drag is a first taste of problems where exact solutions fail and computation takes over. Most of real physics (turbulence, orbital mechanics, plasma physics, weather) requires numerical simulation. Learning to think about physics computationally is as important as learning to solve equations by hand.
</div>

<div class="env-block warning">
<strong>For exam purposes</strong><br>
Unless explicitly stated otherwise, assume no air resistance in exam problems. The parabolic model is what is tested. But always note that it is an idealization, and be ready to explain qualitatively how air resistance would change the answer.
</div>
`,
            visualizations: [
                {
                    id: 'ch03-projectile-showpiece',
                    title: 'THE SHOWPIECE: Full Projectile Launcher',
                    description: 'The ultimate projectile playground. Adjust angle and speed, launch glowing projectiles with trails, see velocity decomposition, ghost trajectories at complementary angles, and launch a fan of trajectories at all angles. Toggle air resistance to see the parabola break.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 4.5, originX: 50, originY: 380 });
                        var w = viz.width, h = viz.height;
                        var ctx = viz.ctx;

                        var v0 = 35, angle = 40, g = 9.8;
                        var withDrag = false;
                        var fanMode = false;
                        var showGhost = true;
                        var running = false;
                        var time = 0;
                        var projectiles = [];
                        var CdA = 0.004, mass = 0.15, rho = 1.225;

                        VizEngine.createSlider(controls, 'Speed (m/s)', 10, 50, 35, 1, function(v) { v0 = v; });
                        VizEngine.createSlider(controls, 'Angle (\u00B0)', 5, 85, 40, 1, function(v) { angle = v; });
                        VizEngine.createButton(controls, 'Launch', launchSingle);
                        VizEngine.createButton(controls, 'Launch Fan', launchFan);
                        VizEngine.createButton(controls, 'Toggle Drag', function() { withDrag = !withDrag; });
                        VizEngine.createButton(controls, 'Ghost Pair', function() { showGhost = !showGhost; });
                        VizEngine.createButton(controls, 'Clear', function() { projectiles = []; time = 0; running = false; });

                        function launchSingle() {
                            var rad = angle * Math.PI / 180;
                            projectiles.push({
                                x: 0, y: 0,
                                vx: v0 * Math.cos(rad), vy: v0 * Math.sin(rad),
                                trail: [[0, 0]], angle: angle, color: viz.colors.cyan,
                                alive: true, ghost: false
                            });
                            // Ghost complementary
                            if (showGhost && angle !== 45) {
                                var compAngle = 90 - angle;
                                var compRad = compAngle * Math.PI / 180;
                                projectiles.push({
                                    x: 0, y: 0,
                                    vx: v0 * Math.cos(compRad), vy: v0 * Math.sin(compRad),
                                    trail: [[0, 0]], angle: compAngle, color: viz.colors.orange,
                                    alive: true, ghost: true
                                });
                            }
                            running = true;
                        }

                        function launchFan() {
                            projectiles = [];
                            for (var a = 5; a <= 85; a += 5) {
                                var rad = a * Math.PI / 180;
                                var hue = (a / 90) * 300;
                                projectiles.push({
                                    x: 0, y: 0,
                                    vx: v0 * Math.cos(rad), vy: v0 * Math.sin(rad),
                                    trail: [[0, 0]], angle: a,
                                    color: VizEngine.hsl(hue, 80, 55),
                                    alive: true, ghost: false
                                });
                            }
                            running = true;
                            fanMode = true;
                        }

                        function draw() {
                            var dt = 0.04;

                            // Update all projectiles
                            if (running) {
                                time += dt;
                                var anyAlive = false;
                                projectiles.forEach(function(p) {
                                    if (!p.alive) return;
                                    anyAlive = true;

                                    if (withDrag) {
                                        var speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
                                        var dragF = 0.5 * rho * CdA * speed;
                                        var ax = -(dragF * p.vx / mass);
                                        var ay = -g - (dragF * p.vy / mass);
                                        p.vx += ax * dt;
                                        p.vy += ay * dt;
                                    } else {
                                        p.vy -= g * dt;
                                    }
                                    p.x += p.vx * dt;
                                    p.y += p.vy * dt;

                                    if (p.y >= 0) {
                                        p.trail.push([p.x, p.y]);
                                        if (p.trail.length > 800) p.trail.shift();
                                    } else {
                                        p.alive = false;
                                        p.y = 0;
                                        p.trail.push([p.x, 0]);
                                    }
                                });
                                if (!anyAlive) { running = false; fanMode = false; }
                            }

                            viz.clear();

                            // Ground
                            viz.drawGround(0, viz.colors.axis);

                            // Grid (faint)
                            ctx.strokeStyle = viz.colors.grid + '44'; ctx.lineWidth = 0.5;
                            for (var gx = 0; gx <= 200; gx += 20) {
                                var gsx = viz.toScreen(gx, 0)[0];
                                if (gsx > 0 && gsx < w) {
                                    ctx.beginPath(); ctx.moveTo(gsx, 0); ctx.lineTo(gsx, h); ctx.stroke();
                                }
                            }
                            for (var gy = 0; gy <= 100; gy += 20) {
                                var gsy = viz.toScreen(0, gy)[1];
                                if (gsy > 0 && gsy < h) {
                                    ctx.beginPath(); ctx.moveTo(0, gsy); ctx.lineTo(w, gsy); ctx.stroke();
                                }
                            }

                            // Scale markers
                            ctx.fillStyle = viz.colors.text + '66'; ctx.font = '9px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var mx = 0; mx <= 200; mx += 40) {
                                var msx = viz.toScreen(mx, 0);
                                ctx.fillText(mx + 'm', msx[0], msx[1] + 4);
                            }
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            for (var my = 20; my <= 80; my += 20) {
                                var msy = viz.toScreen(0, my);
                                if (msy[1] > 10) ctx.fillText(my + 'm', msy[0] - 4, msy[1]);
                            }

                            // Launcher
                            var launchRad = angle * Math.PI / 180;
                            var launcherLen = 15;
                            ctx.strokeStyle = viz.colors.text; ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.moveTo(viz.toScreen(0, 0)[0], viz.toScreen(0, 0)[1]);
                            ctx.lineTo(
                                viz.toScreen(0, 0)[0] + launcherLen * Math.cos(-launchRad),
                                viz.toScreen(0, 0)[1] + launcherLen * Math.sin(-launchRad)
                            );
                            ctx.stroke();

                            // Angle arc
                            var arcSc = viz.toScreen(0, 0);
                            ctx.strokeStyle = viz.colors.orange + 'aa'; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.arc(arcSc[0], arcSc[1], 20, -launchRad, 0);
                            ctx.stroke();
                            viz.screenText(angle + '\u00B0', arcSc[0] + 28, arcSc[1] - 12, viz.colors.orange, 11, 'left');

                            // Draw all projectiles
                            projectiles.forEach(function(p) {
                                // Trail
                                if (p.trail.length > 1) {
                                    ctx.strokeStyle = p.color;
                                    ctx.lineWidth = p.ghost ? 1.5 : 2;
                                    if (p.ghost) ctx.globalAlpha = 0.5;
                                    ctx.shadowColor = p.color;
                                    ctx.shadowBlur = p.ghost ? 2 : 4;
                                    ctx.beginPath();
                                    for (var i = 0; i < p.trail.length; i++) {
                                        var sp = viz.toScreen(p.trail[i][0], p.trail[i][1]);
                                        if (i === 0) ctx.moveTo(sp[0], sp[1]); else ctx.lineTo(sp[0], sp[1]);
                                    }
                                    ctx.stroke();
                                    ctx.shadowBlur = 0;
                                    ctx.globalAlpha = 1;
                                }

                                // Ball
                                if (p.alive) {
                                    var bsp = viz.toScreen(p.x, p.y);
                                    var bSize = p.ghost ? 8 : 14;
                                    var grad = ctx.createRadialGradient(bsp[0], bsp[1], 2, bsp[0], bsp[1], bSize);
                                    grad.addColorStop(0, p.color + 'bb');
                                    grad.addColorStop(1, p.color + '00');
                                    ctx.fillStyle = grad;
                                    ctx.beginPath(); ctx.arc(bsp[0], bsp[1], bSize, 0, Math.PI * 2); ctx.fill();
                                    ctx.fillStyle = p.color;
                                    ctx.beginPath(); ctx.arc(bsp[0], bsp[1], p.ghost ? 3 : 5, 0, Math.PI * 2); ctx.fill();
                                    ctx.fillStyle = '#ffffff33';
                                    ctx.beginPath(); ctx.arc(bsp[0] - 1.5, bsp[1] - 1.5, p.ghost ? 1 : 2, 0, Math.PI * 2); ctx.fill();

                                    // Velocity vectors (for non-ghost, non-fan)
                                    if (!p.ghost && !fanMode) {
                                        var vScale = 0.1;
                                        // vx
                                        viz.drawVector(p.x, p.y, p.vx * vScale, 0, viz.colors.green, '', 1.5, 7);
                                        // vy
                                        viz.drawVector(p.x, p.y, 0, p.vy * vScale, viz.colors.red, '', 1.5, 7);
                                        // resultant
                                        viz.drawVector(p.x, p.y, p.vx * vScale, p.vy * vScale, viz.colors.yellow, '', 2, 8);
                                    }
                                } else {
                                    // Landing marker
                                    var lsp = viz.toScreen(p.x, 0);
                                    ctx.fillStyle = p.color + '88';
                                    ctx.beginPath(); ctx.arc(lsp[0], lsp[1], 3, 0, Math.PI * 2); ctx.fill();
                                }

                                // Angle label on trail (fan mode)
                                if (fanMode && p.trail.length > 10 && !p.alive) {
                                    var peakIdx = 0;
                                    var peakY = 0;
                                    for (var pi = 0; pi < p.trail.length; pi++) {
                                        if (p.trail[pi][1] > peakY) { peakY = p.trail[pi][1]; peakIdx = pi; }
                                    }
                                    var pkSp = viz.toScreen(p.trail[peakIdx][0], p.trail[peakIdx][1]);
                                    if (p.angle % 15 === 0 || p.angle === 45) {
                                        viz.screenText(p.angle + '\u00B0', pkSp[0], pkSp[1] - 8, p.color, 9);
                                    }
                                }
                            });

                            // 45-degree range reference (if fan)
                            if (fanMode) {
                                var R45 = v0 * v0 / g;
                                // Safety parabola envelope
                                ctx.strokeStyle = viz.colors.white + '22'; ctx.lineWidth = 1;
                                ctx.setLineDash([4, 4]);
                                ctx.beginPath();
                                var envStarted = false;
                                for (var ex = 0; ex <= R45; ex += 0.5) {
                                    var ey = v0 * v0 / (2 * g) - g * ex * ex / (2 * v0 * v0);
                                    if (ey >= 0) {
                                        var esp = viz.toScreen(ex, ey);
                                        if (!envStarted) { ctx.moveTo(esp[0], esp[1]); envStarted = true; }
                                        else ctx.lineTo(esp[0], esp[1]);
                                    }
                                }
                                ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            // Info panel
                            viz.drawScreenRect(w - 195, 8, 182, withDrag ? 85 : 70, 'rgba(12,12,32,0.92)');
                            ctx.strokeStyle = viz.colors.grid; ctx.strokeRect(w - 195, 8, 182, withDrag ? 85 : 70);
                            viz.screenText('v\u2080 = ' + v0 + ' m/s  \u03B8 = ' + angle + '\u00B0', w - 104, 25, viz.colors.white, 12);
                            var Rtheory = v0 * v0 * Math.sin(2 * angle * Math.PI / 180) / g;
                            var Htheory = v0 * v0 * Math.pow(Math.sin(angle * Math.PI / 180), 2) / (2 * g);
                            viz.screenText('R = ' + Rtheory.toFixed(1) + ' m (vacuum)', w - 104, 42, viz.colors.yellow, 10);
                            viz.screenText('H = ' + Htheory.toFixed(1) + ' m', w - 104, 57, viz.colors.purple, 10);
                            if (withDrag) {
                                viz.screenText('AIR DRAG: ON', w - 104, 72, viz.colors.red, 11);
                                viz.screenText('(trajectory is asymmetric)', w - 104, 85, viz.colors.text, 9);
                            } else {
                                viz.screenText('No air drag', w - 104, 72, viz.colors.green, 10);
                            }
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Qualitatively describe how air resistance changes the trajectory of a projectile compared to the vacuum parabola. Mention at least three effects.',
                    hint: 'Think about what drag does to horizontal speed, vertical speed on the way up vs. down, and the peak position.',
                    solution: '(1) The range is shorter because horizontal speed continuously decreases.<br>(2) The maximum height is lower because drag opposes upward motion.<br>(3) The trajectory is asymmetric: the descent is steeper than the ascent because the ball has lost speed and drag provides less horizontal push on the way down.<br>(4) The optimal launch angle is less than 45\\(^\\circ\\), typically around 30-40\\(^\\circ\\).<br>(5) The projectile lands at a lower speed than it was launched.'
                },
                {
                    question: 'A golf ball is driven at 70 m/s at 12\\(^\\circ\\). In vacuum, how far would it go? Why might the actual distance be comparable or even greater? (\\(g = 9.8\\) m/s\\(^2\\))',
                    hint: 'Calculate the vacuum range. Then think about what backspin does.',
                    solution: 'Vacuum range: \\(R = 70^2 \\sin 24^\\circ / 9.8 = 4900 \\times 0.407 / 9.8 \\approx 203\\) m.<br>In practice, a golf ball with backspin generates lift (Magnus effect) that keeps it airborne longer, partially compensating for drag. Some golf drives actually exceed the vacuum range at low launch angles because the lift effect is strong enough to overcome drag. This is why golfers hit with low angles and high backspin.'
                },
                {
                    question: 'An astronaut on the Moon (\\(g = 1.6\\) m/s\\(^2\\), no atmosphere) throws a rock at 15 m/s at 45\\(^\\circ\\). Find the range and max height. Compare with Earth.',
                    hint: 'Same formulas, different \\(g\\).',
                    solution: 'Moon: \\(R = 225/1.6 = 140.6\\) m. \\(H = 225/(4 \\times 1.6) = 35.2\\) m.<br>Earth (vacuum): \\(R = 225/9.8 \\approx 23.0\\) m. \\(H \\approx 5.7\\) m.<br>The Moon values are \\(9.8/1.6 \\approx 6.1\\) times larger, which is the ratio \\(g_{\\text{Earth}}/g_{\\text{Moon}}\\).'
                }
            ]
        }
    ]
});
})();
