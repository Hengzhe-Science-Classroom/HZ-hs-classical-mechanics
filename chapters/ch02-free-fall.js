// === Chapter 2: Free Fall & Vertical Throw ===
(function() {
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch02',
    number: 2,
    title: 'Free Fall & Vertical Throw',
    subtitle: 'Gravity as uniform acceleration, from Galileo to terminal velocity',
    sections: [
        // ===== Section 0: Galileo's Insight =====
        {
            id: 'galileo',
            title: "Galileo's Insight",
            content: `
<h2>All Objects Fall at the Same Rate</h2>

<p>Drop a hammer and a feather from the same height. The hammer hits the ground first, right? In everyday experience, yes. But Galileo realized in the late 1500s that this is because of <strong>air resistance</strong>, not because heavy objects are inherently faster fallers.</p>

<p>In the absence of air (in a vacuum), <em>all objects fall at exactly the same rate</em>, regardless of their mass, size, shape, or composition. A bowling ball and a marble, released together, hit the ground at the same instant.</p>

<div class="env-block definition">
<strong>Free Fall</strong><br>
An object is in <strong>free fall</strong> when gravity is the only force acting on it. No air resistance, no engine, no parachute; just gravity pulling it downward at a constant acceleration.
</div>

<div class="env-block theorem">
<strong>The Acceleration of Free Fall</strong><br>
Near the Earth's surface, all freely falling objects experience a downward acceleration of magnitude
\\[
g \\approx 9.8 \\; \\text{m/s}^2
\\]
This value is approximately constant near the surface. It varies slightly with latitude and altitude (from about 9.78 to 9.83 m/s\\(^2\\)), but for most problems we use \\(g = 9.8\\) or \\(g = 10\\) m/s\\(^2\\).
</div>

<p>Galileo's insight was revolutionary. Aristotle had taught for nearly 2000 years that heavier objects fall faster. Galileo challenged this, supposedly by dropping objects from the Leaning Tower of Pisa (the story may be legend, but the physics is real).</p>

<div class="env-block intuition">
<strong>Why does mass not matter?</strong><br>
Gravity pulls harder on a heavier object (more force), but the heavier object also resists acceleration more (more inertia). These two effects cancel exactly. Newton's second law gives \\(a = F/m = mg/m = g\\). The mass cancels, so the acceleration is the same for everything. This deep fact, that gravitational mass equals inertial mass, is the foundation of Einstein's General Relativity.
</div>

<p>In 1971, Apollo 15 astronaut David Scott dropped a hammer and a feather on the Moon (no atmosphere). They hit the lunar surface simultaneously. The video is still one of the most elegant physics demonstrations ever recorded.</p>

<div class="viz-placeholder" data-viz="ch02-free-fall-compare"></div>

<div class="env-block remark">
<strong>When is free fall a good model?</strong><br>
Free fall is an excellent approximation for dense, compact objects over short distances: a dropped ball, a thrown rock, a jumping person. It fails for objects with large surface area and low mass (feathers, leaves, parachutes) where air resistance is significant.
</div>
`,
            visualizations: [
                {
                    id: 'ch02-free-fall-compare',
                    title: 'Vacuum Free Fall: Heavy vs. Light',
                    description: 'A heavy ball and a light ball fall side-by-side in vacuum. They stay perfectly synchronized! Toggle air resistance to see the difference atmosphere makes.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 30, originX: viz ? 0 : 200, originY: 40 });
                        // Re-create with proper origin
                        viz = new VizEngine(container, { scale: 30, originX: 200, originY: 40 });
                        var w = viz.width, h = viz.height;
                        var ctx = viz.ctx;

                        var g = 9.8;
                        var withAir = false;
                        var time = 0;
                        var running = true;
                        var trail1 = [], trail2 = [];

                        VizEngine.createButton(controls, 'Toggle Air Resistance', function() { withAir = !withAir; time = 0; trail1 = []; trail2 = []; });
                        VizEngine.createButton(controls, 'Reset', function() { time = 0; trail1 = []; trail2 = []; running = true; });

                        // Heavy ball: mass=5kg, radius=0.3m, Cd*A = 0.02
                        // Light ball: mass=0.05kg, radius=0.3m, Cd*A = 0.02
                        var m1 = 5, m2 = 0.05;
                        var CdA = 0.015; // drag coefficient * area
                        var rho = 1.225; // air density

                        var y1 = 0, y2 = 0, v1 = 0, v2 = 0;

                        function resetPhysics() {
                            y1 = 0; y2 = 0; v1 = 0; v2 = 0;
                        }

                        function draw() {
                            var dt = 0.025;
                            if (running && time < 5) {
                                time += dt;

                                if (withAir) {
                                    // With air: drag = 0.5 * rho * CdA * v^2
                                    var drag1 = 0.5 * rho * CdA * v1 * v1;
                                    var drag2 = 0.5 * rho * CdA * v2 * v2;
                                    var a1 = g - drag1 / m1;
                                    var a2 = g - drag2 / m2;
                                    v1 += a1 * dt;
                                    v2 += a2 * dt;
                                    if (v2 < 0) v2 = 0;
                                } else {
                                    v1 += g * dt;
                                    v2 += g * dt;
                                }
                                y1 += v1 * dt;
                                y2 += v2 * dt;

                                trail1.push([-2, -y1]);
                                trail2.push([2, -y2]);
                                if (trail1.length > 400) trail1.shift();
                                if (trail2.length > 400) trail2.shift();

                                var groundY = (h - 80) / viz.scale;
                                if (y1 > groundY || y2 > groundY) {
                                    running = false;
                                }
                            }

                            viz.clear();

                            // Title
                            viz.screenText(withAir ? 'WITH Air Resistance' : 'VACUUM (no air)', w / 2, 18, withAir ? viz.colors.orange : viz.colors.cyan, 14);

                            // Ground
                            var groundSy = h - 50;
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(50, groundSy); ctx.lineTo(w - 50, groundSy); ctx.stroke();
                            // Hatching
                            for (var hx = 50; hx < w - 50; hx += 12) {
                                ctx.strokeStyle = viz.colors.text + '44'; ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.moveTo(hx, groundSy); ctx.lineTo(hx - 6, groundSy + 8); ctx.stroke();
                            }

                            // Height markers
                            ctx.fillStyle = viz.colors.text + '66'; ctx.font = '9px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            for (var hm = 0; hm <= 8; hm += 2) {
                                var hmy = viz.toScreen(0, -hm)[1];
                                if (hmy < groundSy && hmy > 30) {
                                    ctx.fillText(hm + 'm', 55, hmy + 3);
                                    ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                    ctx.beginPath(); ctx.moveTo(58, hmy); ctx.lineTo(w - 50, hmy); ctx.stroke();
                                }
                            }

                            // Trails
                            viz.drawTrail(trail1, viz.colors.orange, 0.4);
                            viz.drawTrail(trail2, viz.colors.teal, 0.4);

                            // Heavy ball (left)
                            viz.drawBall(-2, -y1, 0.45, viz.colors.orange, 3);
                            viz.drawText('Heavy (5 kg)', -2, -y1 + 1.2, viz.colors.orange, 11);

                            // Light ball (right)
                            viz.drawBall(2, -y2, 0.3, viz.colors.teal, 3);
                            viz.drawText('Light (50 g)', 2, -y2 + 1.2, viz.colors.teal, 11);

                            // Velocity arrows (downward)
                            if (v1 > 0.3) {
                                viz.drawVector(-2, -y1, 0, -v1 * 0.08, viz.colors.orange, '', 2, 8);
                            }
                            if (v2 > 0.3) {
                                viz.drawVector(2, -y2, 0, -v2 * 0.08, viz.colors.teal, '', 2, 8);
                            }

                            // Info panel
                            viz.drawScreenRect(w - 200, 35, 185, 80, 'rgba(12,12,32,0.9)');
                            ctx.strokeStyle = viz.colors.grid; ctx.strokeRect(w - 200, 35, 185, 80);
                            viz.screenText('t = ' + time.toFixed(2) + ' s', w - 108, 52, viz.colors.white, 12);
                            viz.screenText('Heavy: v=' + v1.toFixed(1) + ' m/s', w - 108, 70, viz.colors.orange, 11);
                            viz.screenText('Light: v=' + v2.toFixed(1) + ' m/s', w - 108, 88, viz.colors.teal, 11);

                            if (!withAir) {
                                viz.screenText('Identical!', w - 108, 106, viz.colors.yellow, 11);
                            } else {
                                var diff = Math.abs(y1 - y2);
                                viz.screenText('\u0394y = ' + diff.toFixed(2) + ' m', w - 108, 106, viz.colors.red, 11);
                            }
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A stone is dropped from rest. How fast is it moving after 3 seconds? How far has it fallen? (Use \\(g = 9.8\\) m/s\\(^2\\).)',
                    hint: 'Dropped from rest means \\(v_0 = 0\\). Use \\(v = gt\\) and \\(y = \\frac{1}{2}gt^2\\).',
                    solution: '\\(v = 9.8 \\times 3 = 29.4\\) m/s.<br>\\(y = \\frac{1}{2}(9.8)(9) = 44.1\\) m.'
                },
                {
                    question: 'Explain in your own words why a sheet of paper falls slower than a crumpled ball of the same paper, even though they have the same mass.',
                    hint: 'Think about surface area and air resistance.',
                    solution: 'The flat sheet has much more surface area exposed to the air. This creates greater air resistance (drag force), which opposes the fall. The crumpled ball has the same weight but much less drag, so it falls closer to free-fall speed.'
                },
                {
                    question: 'On the Moon, \\(g \\approx 1.6\\) m/s\\(^2\\). How long does it take an object to fall 10 m from rest on the Moon? Compare with Earth.',
                    hint: '\\(y = \\frac{1}{2}gt^2 \\Rightarrow t = \\sqrt{2y/g}\\).',
                    solution: 'Moon: \\(t = \\sqrt{2(10)/1.6} = \\sqrt{12.5} \\approx 3.54\\) s.<br>Earth: \\(t = \\sqrt{2(10)/9.8} = \\sqrt{2.04} \\approx 1.43\\) s.<br>It takes about 2.5 times longer on the Moon.'
                }
            ]
        },

        // ===== Section 1: Free Fall Equations =====
        {
            id: 'free-fall-equations',
            title: 'Free Fall Equations',
            content: `
<h2>Kinematics with Gravity</h2>

<p>Free fall is just uniform acceleration with \\(a = g\\) (downward). The kinematic equations apply directly. The only subtlety is the sign convention.</p>

<div class="env-block theorem">
<strong>Free Fall Equations</strong><br>
With the positive direction chosen as <strong>upward</strong> and \\(a = -g\\) (gravity points down):
\\[
v = v_0 - gt \\tag{1}
\\]
\\[
y = y_0 + v_0 t - \\tfrac{1}{2}g t^2 \\tag{2}
\\]
\\[
v^2 = v_0^2 - 2g(y - y_0) \\tag{3}
\\]
If you choose <strong>downward</strong> as positive, replace \\(-g\\) with \\(+g\\) everywhere. Either convention works as long as you are consistent.
</div>

<div class="env-block intuition">
<strong>Which convention to use?</strong><br>
For dropped objects, "downward positive" is often simpler (all quantities are positive). For objects thrown upward, "upward positive" is usually more natural. Pick whichever makes the problem cleaner. The physics does not care about your coordinate choice.
</div>

<h3>Key Quantities for a Dropped Object</h3>

<p>Object dropped from rest (\\(v_0 = 0\\)) with downward as positive:</p>

<ul>
<li>Speed after time \\(t\\): \\(v = gt\\)</li>
<li>Distance fallen after time \\(t\\): \\(d = \\frac{1}{2}gt^2\\)</li>
<li>Speed after falling distance \\(d\\): \\(v = \\sqrt{2gd}\\)</li>
<li>Time to fall distance \\(d\\): \\(t = \\sqrt{2d/g}\\)</li>
</ul>

<div class="env-block example">
<strong>Example: Dropping a Ball from a Building</strong><br>
A ball is dropped from the top of a 45 m building. How long does it take to hit the ground, and how fast is it going when it arrives? (\\(g = 10\\) m/s\\(^2\\))<br><br>
Time: \\(t = \\sqrt{2 \\times 45/10} = \\sqrt{9} = 3\\) s.<br>
Speed: \\(v = 10 \\times 3 = 30\\) m/s (or \\(\\sqrt{2 \\times 10 \\times 45} = 30\\) m/s).<br>
That is 108 km/h; fast enough to seriously injure.
</div>

<h3>The "1-3-5" Rule</h3>

<p>An elegant fact about free fall from rest: the distances fallen in successive equal time intervals form the ratio \\(1:3:5:7:\\ldots\\) This is because:</p>

<ul>
<li>In the 1st second: \\(\\frac{1}{2}g(1)^2 = \\frac{1}{2}g\\)</li>
<li>In the 2nd second: \\(\\frac{1}{2}g(2)^2 - \\frac{1}{2}g(1)^2 = \\frac{3}{2}g\\)</li>
<li>In the 3rd second: \\(\\frac{1}{2}g(3)^2 - \\frac{1}{2}g(2)^2 = \\frac{5}{2}g\\)</li>
</ul>

<p>The odd-number sequence \\(1, 3, 5, 7, \\ldots\\) Galileo discovered this pattern and used it as evidence for constant acceleration.</p>

<div class="env-block remark">
<strong>This is a property of \\(t^2\\), not of gravity specifically.</strong><br>
Any uniformly accelerating motion from rest produces this 1:3:5:7 pattern. It comes from the algebra of perfect squares: \\(n^2 - (n-1)^2 = 2n - 1\\).
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'A stone is dropped from a bridge 80 m above a river. Find the time to reach the water and the impact speed. (\\(g = 10\\) m/s\\(^2\\))',
                    hint: 'Use \\(t = \\sqrt{2d/g}\\) and \\(v = gt\\) or \\(v = \\sqrt{2gd}\\).',
                    solution: '\\(t = \\sqrt{2 \\times 80 / 10} = \\sqrt{16} = 4\\) s.<br>\\(v = 10 \\times 4 = 40\\) m/s = 144 km/h.'
                },
                {
                    question: 'In the first 2 seconds of free fall from rest, an object falls 19.6 m. How far does it fall during the 3rd second alone?',
                    hint: 'Find the total distance at \\(t = 3\\) s, then subtract the distance at \\(t = 2\\) s.',
                    solution: 'At \\(t=3\\): \\(d = \\frac{1}{2}(9.8)(9) = 44.1\\) m. At \\(t=2\\): \\(d = 19.6\\) m.<br>During the 3rd second: \\(44.1 - 19.6 = 24.5\\) m. (Notice: \\(24.5/4.9 = 5\\), consistent with the 1:3:5 pattern.)'
                },
                {
                    question: 'Two balls are dropped from heights of 20 m and 45 m simultaneously. Which hits the ground first, and by how much time?',
                    hint: 'Calculate the fall time for each separately.',
                    solution: 'Ball 1 (20 m): \\(t_1 = \\sqrt{2(20)/9.8} = \\sqrt{4.08} \\approx 2.02\\) s.<br>Ball 2 (45 m): \\(t_2 = \\sqrt{2(45)/9.8} = \\sqrt{9.18} \\approx 3.03\\) s.<br>Ball 1 hits first, about 1.01 s earlier.'
                }
            ]
        },

        // ===== Section 2: Objects Thrown Upward =====
        {
            id: 'thrown-upward',
            title: 'Objects Thrown Upward',
            content: `
<h2>What Goes Up Must Come Down</h2>

<p>When you throw a ball straight up, it decelerates (gravity opposes its upward motion), momentarily stops at the peak, then accelerates back down. The entire journey, up and down, is governed by the same constant acceleration: \\(g\\) downward.</p>

<div class="env-block theorem">
<strong>Key Properties of Vertical Throw</strong><br>
For an object thrown upward with initial speed \\(v_0\\) (taking up as positive):<br><br>
<strong>Maximum height:</strong> \\(\\displaystyle h_{\\max} = \\frac{v_0^2}{2g}\\) (set \\(v = 0\\) in equation 3)<br><br>
<strong>Time to reach peak:</strong> \\(\\displaystyle t_{\\text{up}} = \\frac{v_0}{g}\\) (set \\(v = 0\\) in equation 1)<br><br>
<strong>Total time of flight</strong> (returns to launch height): \\(\\displaystyle t_{\\text{total}} = \\frac{2v_0}{g} = 2t_{\\text{up}}\\)
</div>

<div class="env-block intuition">
<strong>Symmetry of the trajectory</strong><br>
The upward journey is the mirror image of the downward journey. At any given height, the speed going up equals the speed coming down (just with opposite direction). The time going up equals the time coming down. This symmetry follows from the time-reversal symmetry of the equations under constant acceleration.
</div>

<div class="viz-placeholder" data-viz="ch02-vertical-throw"></div>

<div class="env-block example">
<strong>Example: Throwing a Ball Upward</strong><br>
You throw a ball upward at 20 m/s from ground level. (\\(g = 10\\) m/s\\(^2\\))<br><br>
Max height: \\(h = 20^2/(2 \\times 10) = 20\\) m.<br>
Time to peak: \\(t = 20/10 = 2\\) s.<br>
Total flight time: \\(4\\) s.<br>
Speed on return to ground: 20 m/s (same as launch speed).
</div>

<h3>Velocity Reversal at the Peak</h3>

<p>At the highest point, velocity is exactly zero, but acceleration is still \\(-g\\). This confuses some students: "If acceleration is nonzero, how can velocity be zero?" The answer: velocity is zero only for an instant. The acceleration is what <em>changes</em> the velocity, and it immediately starts pulling the velocity from zero toward negative values.</p>

<div class="env-block warning">
<strong>Acceleration at the top is NOT zero!</strong><br>
This is a very common misconception. The ball at the top of its flight has \\(v = 0\\) but \\(a = -g = -9.8\\) m/s\\(^2\\). If \\(a\\) were zero at the top, the ball would stay there forever. The nonzero acceleration is what brings it back down.
</div>
`,
            visualizations: [
                {
                    id: 'ch02-vertical-throw',
                    title: 'Vertical Throw with Live v-t Graph',
                    description: 'Adjust the initial velocity and watch the ball rise, pause at the peak, and fall back. Velocity arrows flip direction at the top. The v-t graph draws in real time.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0 });
                        var w = viz.width, h = viz.height;
                        var ctx = viz.ctx;

                        var v0 = 15, g = 9.8;
                        var time = 0, paused = false;
                        var trail = [];
                        var histV = [];

                        VizEngine.createSlider(controls, 'v\u2080 (m/s)', 5, 30, 15, 1, function(val) { v0 = val; reset(); });
                        VizEngine.createButton(controls, 'Launch', reset);
                        VizEngine.createButton(controls, 'Pause/Play', function() { paused = !paused; });

                        function reset() { time = 0; trail = []; histV = []; }

                        var ballX = 120; // pixel x for ball column
                        var groundSy = h - 40;
                        var topSy = 50;
                        var graphL = 220, graphR = w - 30, graphW = graphR - graphL;
                        var graphTop = 40, graphBot = h - 40, graphH = graphBot - graphTop;

                        function draw() {
                            var tTotal = 2 * v0 / g;
                            var tMax = tTotal + 0.5;
                            var hMax = v0 * v0 / (2 * g);

                            if (!paused && time <= tTotal + 0.3) {
                                time += 0.03;
                                var yNow = v0 * time - 0.5 * g * time * time;
                                var vNow = v0 - g * time;
                                if (yNow < 0) yNow = 0;
                                trail.push(yNow);
                                histV.push([time, vNow]);
                            }

                            viz.clear();

                            // Title
                            viz.screenText('Vertical Throw', w / 2, 15, viz.colors.text, 13);

                            // Ground
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(30, groundSy); ctx.lineTo(190, groundSy); ctx.stroke();
                            for (var hx = 30; hx < 190; hx += 12) {
                                ctx.strokeStyle = viz.colors.text + '44'; ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.moveTo(hx, groundSy); ctx.lineTo(hx - 5, groundSy + 7); ctx.stroke();
                            }

                            // Height scale
                            var hScale = (groundSy - topSy) / (hMax * 1.1 || 1);
                            ctx.fillStyle = viz.colors.text + '66'; ctx.font = '9px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            for (var hm = 0; hm <= hMax; hm += Math.max(1, Math.round(hMax / 5))) {
                                var hmy = groundSy - hm * hScale;
                                if (hmy > topSy) {
                                    ctx.fillText(hm.toFixed(0) + 'm', ballX - 25, hmy + 3);
                                    ctx.strokeStyle = viz.colors.grid + '44'; ctx.lineWidth = 0.5;
                                    ctx.beginPath(); ctx.moveTo(ballX - 20, hmy); ctx.lineTo(ballX + 20, hmy); ctx.stroke();
                                }
                            }

                            // Max height marker
                            var maxHSy = groundSy - hMax * hScale;
                            ctx.strokeStyle = viz.colors.yellow + '88'; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath(); ctx.moveTo(ballX - 30, maxHSy); ctx.lineTo(ballX + 30, maxHSy); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('h\u2098\u2090\u2093 = ' + hMax.toFixed(1) + ' m', ballX, maxHSy - 10, viz.colors.yellow, 10);

                            // Trail (vertical ghost positions)
                            for (var ti = 0; ti < trail.length; ti += 4) {
                                var tsy = groundSy - trail[ti] * hScale;
                                var alpha = 0.05 + (ti / trail.length) * 0.2;
                                ctx.fillStyle = viz.colors.cyan;
                                ctx.globalAlpha = alpha;
                                ctx.beginPath(); ctx.arc(ballX, tsy, 5, 0, Math.PI * 2); ctx.fill();
                            }
                            ctx.globalAlpha = 1;

                            // Current ball position
                            var yNow = Math.max(0, v0 * time - 0.5 * g * time * time);
                            var vNow = v0 - g * time;
                            var ballSy = groundSy - yNow * hScale;

                            // Glow
                            var grad = ctx.createRadialGradient(ballX, ballSy, 5, ballX, ballSy, 30);
                            grad.addColorStop(0, viz.colors.cyan + '88');
                            grad.addColorStop(1, viz.colors.cyan + '00');
                            ctx.fillStyle = grad;
                            ctx.beginPath(); ctx.arc(ballX, ballSy, 30, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = viz.colors.cyan;
                            ctx.beginPath(); ctx.arc(ballX, ballSy, 9, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = '#ffffff44';
                            ctx.beginPath(); ctx.arc(ballX - 3, ballSy - 3, 3, 0, Math.PI * 2); ctx.fill();

                            // Velocity arrow (vertical)
                            if (Math.abs(vNow) > 0.3) {
                                var arrowLen = vNow * 2.5; // positive = up = negative screen y
                                var arrowEndSy = ballSy - arrowLen;
                                ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 3;
                                ctx.shadowColor = viz.colors.green; ctx.shadowBlur = 6;
                                ctx.beginPath(); ctx.moveTo(ballX, ballSy); ctx.lineTo(ballX, arrowEndSy); ctx.stroke();
                                var dir = arrowLen > 0 ? -1 : 1;
                                ctx.fillStyle = viz.colors.green;
                                ctx.beginPath();
                                ctx.moveTo(ballX, arrowEndSy);
                                ctx.lineTo(ballX - 5, arrowEndSy + dir * 8);
                                ctx.lineTo(ballX + 5, arrowEndSy + dir * 8);
                                ctx.closePath(); ctx.fill();
                                ctx.shadowBlur = 0;
                            }

                            // v label
                            viz.screenText('v = ' + vNow.toFixed(1) + ' m/s', ballX + 35, ballSy, vNow > 0.1 ? viz.colors.green : (vNow < -0.1 ? viz.colors.red : viz.colors.yellow), 11, 'left');

                            // === v-t graph (right side) ===
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(graphL, graphBot); ctx.lineTo(graphR, graphBot); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(graphL, graphTop); ctx.lineTo(graphL, graphBot); ctx.stroke();

                            // Zero line
                            var vGraphMax = v0 * 1.15;
                            var vGraphMin = -v0 * 1.15;
                            var vRange = vGraphMax - vGraphMin;
                            var zeroSy = graphBot - ((0 - vGraphMin) / vRange) * graphH;
                            ctx.strokeStyle = viz.colors.axis + '88'; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(graphL, zeroSy); ctx.lineTo(graphR, zeroSy); ctx.stroke();

                            // Grid
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var gi = 1; gi < 4; gi++) {
                                var gy = graphTop + graphH * gi / 4;
                                ctx.beginPath(); ctx.moveTo(graphL, gy); ctx.lineTo(graphR, gy); ctx.stroke();
                            }

                            // Labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            ctx.fillText(v0.toFixed(0), graphL - 4, graphBot - ((v0 - vGraphMin) / vRange) * graphH);
                            ctx.fillText((-v0).toFixed(0), graphL - 4, graphBot - ((-v0 - vGraphMin) / vRange) * graphH);
                            ctx.fillText('0', graphL - 4, zeroSy);
                            viz.screenText('v(t) m/s', graphL + 35, graphTop - 8, viz.colors.green, 11);
                            viz.screenText('t (s)', graphR - 10, graphBot + 14, viz.colors.text, 10);

                            // t labels
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var tl = 0; tl <= Math.ceil(tMax); tl++) {
                                ctx.fillText(tl + '', graphL + (tl / tMax) * graphW, graphBot + 3);
                            }

                            // v-t line (full, dashed)
                            ctx.strokeStyle = viz.colors.green + '33'; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            ctx.moveTo(graphL, graphBot - ((v0 - vGraphMin) / vRange) * graphH);
                            var vEnd = v0 - g * tTotal;
                            ctx.lineTo(graphL + (tTotal / tMax) * graphW, graphBot - ((vEnd - vGraphMin) / vRange) * graphH);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // v-t history (solid, glowing)
                            if (histV.length > 1) {
                                ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2.5;
                                ctx.shadowColor = viz.colors.green; ctx.shadowBlur = 5;
                                ctx.beginPath();
                                for (var i = 0; i < histV.length; i++) {
                                    var px = graphL + (histV[i][0] / tMax) * graphW;
                                    var py = graphBot - ((histV[i][1] - vGraphMin) / vRange) * graphH;
                                    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                                ctx.shadowBlur = 0;
                            }

                            // Peak time marker
                            var tPeak = v0 / g;
                            var peakPx = graphL + (tPeak / tMax) * graphW;
                            ctx.strokeStyle = viz.colors.yellow + '66'; ctx.lineWidth = 1;
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath(); ctx.moveTo(peakPx, graphTop); ctx.lineTo(peakPx, graphBot); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('peak', peakPx, graphTop - 6, viz.colors.yellow, 9);

                            // Current point on graph
                            if (histV.length > 0) {
                                var last = histV[histV.length - 1];
                                var cpx = graphL + (last[0] / tMax) * graphW;
                                var cpy = graphBot - ((last[1] - vGraphMin) / vRange) * graphH;
                                ctx.fillStyle = viz.colors.white;
                                ctx.beginPath(); ctx.arc(cpx, cpy, 4, 0, Math.PI * 2); ctx.fill();
                            }

                            // Info
                            viz.screenText('t = ' + time.toFixed(1) + '/' + tTotal.toFixed(1) + ' s', graphL + graphW / 2, graphBot + 28, viz.colors.text, 11);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A ball is thrown upward at 25 m/s. Find the maximum height and the total time in the air. (\\(g = 9.8\\) m/s\\(^2\\))',
                    hint: 'Use \\(h = v_0^2 / (2g)\\) and \\(t = 2v_0/g\\).',
                    solution: '\\(h = 625 / 19.6 \\approx 31.9\\) m.<br>\\(t = 50/9.8 \\approx 5.10\\) s.'
                },
                {
                    question: 'You throw a ball upward from the roof of a 30 m building at 15 m/s. How long until it hits the ground below? (\\(g = 10\\) m/s\\(^2\\))',
                    hint: 'Take up as positive, \\(y_0 = 30\\), \\(y = 0\\). Solve the quadratic \\(0 = 30 + 15t - 5t^2\\).',
                    solution: '\\(5t^2 - 15t - 30 = 0\\), or \\(t^2 - 3t - 6 = 0\\).<br>\\(t = \\frac{3 + \\sqrt{9 + 24}}{2} = \\frac{3 + \\sqrt{33}}{2} \\approx \\frac{3 + 5.74}{2} \\approx 4.37\\) s.'
                },
                {
                    question: 'At the peak of a vertical throw, a student claims both velocity and acceleration are zero. Identify the error.',
                    hint: 'What is the acceleration due to gravity at every point in free fall?',
                    solution: 'Velocity is indeed zero at the peak, but acceleration is NOT zero; it is \\(-g = -9.8\\) m/s\\(^2\\) (downward) at every point during the flight, including the peak. If acceleration were zero, the ball would remain suspended at the top.'
                }
            ]
        },

        // ===== Section 3: Comparing Drops and Throws =====
        {
            id: 'drops-vs-throws',
            title: 'Comparing Drops and Throws',
            content: `
<h2>Drop, Throw Up, Throw Down: What's Different?</h2>

<p>Three common free-fall scenarios from the same height \\(h\\):</p>

<ol>
<li><strong>Drop from rest</strong>: \\(v_0 = 0\\)</li>
<li><strong>Throw downward</strong>: \\(v_0 &lt; 0\\) (with downward = negative, i.e., |\\(v_0\\)| downward)</li>
<li><strong>Throw upward</strong>: \\(v_0 &gt; 0\\)</li>
</ol>

<p>All three experience the same acceleration \\(-g\\). The differences are entirely due to the initial velocity.</p>

<div class="env-block theorem">
<strong>Impact Speed Comparison (from height \\(h\\))</strong><br>
Using \\(v^2 = v_0^2 + 2gh\\) (with downward positive):<br><br>
<strong>Drop</strong>: \\(v_{\\text{impact}} = \\sqrt{2gh}\\)<br>
<strong>Throw down at speed \\(u\\)</strong>: \\(v_{\\text{impact}} = \\sqrt{u^2 + 2gh}\\)<br>
<strong>Throw up at speed \\(u\\)</strong>: \\(v_{\\text{impact}} = \\sqrt{u^2 + 2gh}\\) (same!)<br><br>
Objects thrown up or down with the same <em>speed</em> hit the ground at the <em>same speed</em>. The upward throw just takes longer.
</div>

<p>This result surprises many students. Think of it this way: the ball thrown upward will eventually return to the launch height with the same speed it was thrown (by symmetry). From that point on, it behaves exactly like it was thrown downward at that speed.</p>

<div class="env-block example">
<strong>Example: Three Balls from a Cliff</strong><br>
From a 50 m cliff, three balls are released simultaneously: one dropped, one thrown up at 10 m/s, one thrown down at 10 m/s. (\\(g = 10\\) m/s\\(^2\\))<br><br>
<strong>Drop</strong>: \\(v = \\sqrt{2(10)(50)} = \\sqrt{1000} \\approx 31.6\\) m/s, \\(t = \\sqrt{100/10} \\approx 3.16\\) s.<br>
<strong>Throw down</strong>: \\(v = \\sqrt{100 + 1000} = \\sqrt{1100} \\approx 33.2\\) m/s, \\(t\\): solve \\(50 = 10t + 5t^2\\), \\(t \\approx 2.32\\) s.<br>
<strong>Throw up</strong>: \\(v = \\sqrt{100 + 1000} \\approx 33.2\\) m/s (same as throw down!), \\(t\\): solve \\(50 = -10t + 5t^2\\), \\(t \\approx 4.32\\) s (longer).
</div>

<div class="viz-placeholder" data-viz="ch02-three-balls"></div>

<div class="env-block remark">
<strong>Energy perspective</strong><br>
The equal impact speed for upward and downward throws also follows from energy conservation (Chapter 12). Both have the same initial kinetic energy \\(\\frac{1}{2}mu^2\\) and the same potential energy \\(mgh\\). So they have the same final kinetic energy, hence the same final speed.
</div>
`,
            visualizations: [
                {
                    id: 'ch02-three-balls',
                    title: 'Three Balls from a Cliff',
                    description: 'Simultaneously drop, throw up, and throw down a ball from the same cliff. Compare their arrival times and impact speeds.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0 });
                        var w = viz.width, h = viz.height;
                        var ctx = viz.ctx;

                        var u = 10, g = 9.8, cliffH = 45;
                        var time = 0;
                        var running = true;

                        VizEngine.createSlider(controls, 'Throw speed (m/s)', 2, 20, 10, 1, function(v) { u = v; reset(); });
                        VizEngine.createButton(controls, 'Reset & Launch', reset);

                        function reset() { time = 0; running = true; }

                        // Screen layout
                        var groundSy = h - 35;
                        var cliffTopSy = 60;
                        var scaleY = (groundSy - cliffTopSy) / cliffH;

                        function yToSy(y) { return cliffTopSy + (cliffH - y) * scaleY; }

                        // Three columns
                        var col = [w * 0.2, w * 0.5, w * 0.8];
                        var labels = ['Drop', 'Throw Up', 'Throw Down'];
                        var colors = [viz.colors.cyan, viz.colors.green, viz.colors.orange];

                        function getY(type, t) {
                            var y;
                            if (type === 0) y = cliffH - 0.5 * g * t * t; // drop
                            else if (type === 1) y = cliffH + u * t - 0.5 * g * t * t; // throw up
                            else y = cliffH - u * t - 0.5 * g * t * t; // throw down
                            return y;
                        }
                        function getV(type, t) {
                            if (type === 0) return -g * t;
                            if (type === 1) return u - g * t;
                            return -u - g * t;
                        }

                        function draw() {
                            if (running) {
                                time += 0.03;
                                // Check if all have landed
                                var allLanded = true;
                                for (var c = 0; c < 3; c++) {
                                    if (getY(c, time) > 0) allLanded = false;
                                }
                                if (allLanded) running = false;
                            }

                            viz.clear();

                            // Ground
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(30, groundSy); ctx.lineTo(w - 30, groundSy); ctx.stroke();
                            for (var hx = 30; hx < w - 30; hx += 12) {
                                ctx.strokeStyle = viz.colors.text + '44'; ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.moveTo(hx, groundSy); ctx.lineTo(hx - 5, groundSy + 7); ctx.stroke();
                            }

                            // Cliff
                            ctx.fillStyle = '#1a1a40';
                            ctx.fillRect(30, cliffTopSy, w * 0.07, groundSy - cliffTopSy);
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(30, cliffTopSy); ctx.lineTo(30 + w * 0.07, cliffTopSy); ctx.stroke();
                            viz.screenText(cliffH + ' m', 25, (cliffTopSy + groundSy) / 2, viz.colors.text, 10, 'center');

                            // Height markers
                            for (var hm = 0; hm <= cliffH; hm += 10) {
                                var hmy = yToSy(hm);
                                ctx.strokeStyle = viz.colors.grid + '33'; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(30, hmy); ctx.lineTo(w - 30, hmy); ctx.stroke();
                            }

                            // Draw balls
                            for (var b = 0; b < 3; b++) {
                                var y = getY(b, time);
                                var v = getV(b, time);
                                var landed = y <= 0;
                                var displayY = Math.max(0, y);
                                var sy = yToSy(displayY);

                                // Label
                                viz.screenText(labels[b], col[b], 20, colors[b], 13);

                                if (landed) {
                                    // Impact flash
                                    var grad2 = ctx.createRadialGradient(col[b], groundSy, 3, col[b], groundSy, 20);
                                    grad2.addColorStop(0, colors[b] + '88');
                                    grad2.addColorStop(1, colors[b] + '00');
                                    ctx.fillStyle = grad2;
                                    ctx.beginPath(); ctx.arc(col[b], groundSy, 20, 0, Math.PI * 2); ctx.fill();
                                    ctx.fillStyle = colors[b];
                                    ctx.beginPath(); ctx.arc(col[b], groundSy - 4, 7, 0, Math.PI * 2); ctx.fill();

                                    // Impact info
                                    var impactV = Math.sqrt(u * u + 2 * g * cliffH);
                                    if (b === 0) impactV = Math.sqrt(2 * g * cliffH);
                                    viz.screenText('v = ' + impactV.toFixed(1) + ' m/s', col[b], groundSy + 18, colors[b], 10);
                                } else {
                                    // Ghost trail
                                    for (var gt = 0; gt < time; gt += 0.15) {
                                        var gy = getY(b, gt);
                                        if (gy >= 0) {
                                            var gsy = yToSy(gy);
                                            ctx.fillStyle = colors[b];
                                            ctx.globalAlpha = 0.08 + (gt / time) * 0.15;
                                            ctx.beginPath(); ctx.arc(col[b], gsy, 4, 0, Math.PI * 2); ctx.fill();
                                        }
                                    }
                                    ctx.globalAlpha = 1;

                                    // Ball
                                    var grad3 = ctx.createRadialGradient(col[b], sy, 4, col[b], sy, 22);
                                    grad3.addColorStop(0, colors[b] + '88');
                                    grad3.addColorStop(1, colors[b] + '00');
                                    ctx.fillStyle = grad3;
                                    ctx.beginPath(); ctx.arc(col[b], sy, 22, 0, Math.PI * 2); ctx.fill();
                                    ctx.fillStyle = colors[b];
                                    ctx.beginPath(); ctx.arc(col[b], sy, 7, 0, Math.PI * 2); ctx.fill();
                                    ctx.fillStyle = '#ffffff44';
                                    ctx.beginPath(); ctx.arc(col[b] - 2, sy - 2, 2.5, 0, Math.PI * 2); ctx.fill();

                                    // Velocity arrow
                                    if (Math.abs(v) > 0.5) {
                                        var aLen = -v * 1.8;
                                        aLen = VizEngine.clamp(aLen, -50, 50);
                                        ctx.strokeStyle = colors[b]; ctx.lineWidth = 2;
                                        ctx.shadowColor = colors[b]; ctx.shadowBlur = 4;
                                        ctx.beginPath(); ctx.moveTo(col[b], sy); ctx.lineTo(col[b], sy + aLen); ctx.stroke();
                                        var dir = aLen > 0 ? 1 : -1;
                                        ctx.fillStyle = colors[b];
                                        ctx.beginPath();
                                        ctx.moveTo(col[b], sy + aLen);
                                        ctx.lineTo(col[b] - 4, sy + aLen - dir * 7);
                                        ctx.lineTo(col[b] + 4, sy + aLen - dir * 7);
                                        ctx.closePath(); ctx.fill();
                                        ctx.shadowBlur = 0;
                                    }
                                }
                            }

                            // Time display
                            viz.screenText('t = ' + time.toFixed(2) + ' s', w / 2, h - 10, viz.colors.white, 12);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'From a 100 m tower, ball A is dropped and ball B is thrown downward at 5 m/s. How much sooner does B arrive? (\\(g = 10\\) m/s\\(^2\\))',
                    hint: 'Solve \\(100 = \\frac{1}{2}(10)t_A^2\\) and \\(100 = 5t_B + 5t_B^2\\).',
                    solution: '\\(t_A = \\sqrt{20} \\approx 4.47\\) s.<br>\\(5t_B^2 + 5t_B - 100 = 0 \\Rightarrow t_B^2 + t_B - 20 = 0 \\Rightarrow t_B = \\frac{-1+\\sqrt{81}}{2} = 4.0\\) s.<br>B arrives \\(4.47 - 4.0 = 0.47\\) s sooner.'
                },
                {
                    question: 'Prove algebraically that a ball thrown upward at speed \\(u\\) from height \\(h\\) has the same impact speed as one thrown downward at speed \\(u\\).',
                    hint: 'Use \\(v^2 = v_0^2 + 2gh\\) with appropriate signs for \\(v_0\\).',
                    solution: 'Taking down as positive:<br>Throw down: \\(v^2 = u^2 + 2gh\\).<br>Throw up: \\(v^2 = (-u)^2 + 2gh = u^2 + 2gh\\).<br>Same expression, so same impact speed \\(v = \\sqrt{u^2 + 2gh}\\). QED.'
                }
            ]
        },

        // ===== Section 4: Terminal Velocity Preview =====
        {
            id: 'terminal-velocity',
            title: 'Terminal Velocity Preview',
            content: `
<h2>When Free Fall Stops Being Free</h2>

<p>In reality, objects falling through air are not in true free fall. Air exerts a drag force that opposes the motion. This force increases with speed. At some point, the drag force equals the gravitational force, the net force becomes zero, and the object stops accelerating. It has reached <strong>terminal velocity</strong>.</p>

<div class="env-block definition">
<strong>Terminal Velocity</strong><br>
The constant speed reached when the drag force on a falling object equals the gravitational force:
\\[
v_t = \\text{speed at which } F_{\\text{drag}} = mg
\\]
After reaching terminal velocity, the object falls at a constant rate (zero acceleration despite gravity still pulling).
</div>

<p>Terminal velocity depends on mass, shape, and size. A skydiver in spread-eagle position has a terminal velocity of about 55 m/s (200 km/h). In a head-down dive, it increases to about 90 m/s (320 km/h). A cat falling from a tall building reaches about 27 m/s. A raindrop reaches 9 m/s. A feather, just 0.5 m/s.</p>

<div class="env-block intuition">
<strong>Why does the drag force depend on speed?</strong><br>
When you move through air, you have to push air molecules out of the way. The faster you move, the more molecules you encounter per second, and the harder you collide with each one. The drag force grows roughly as \\(v^2\\) at high speeds (and roughly as \\(v\\) at low speeds for very small objects). This is why you feel more wind resistance when you bike faster.
</div>

<h3>The Math (Simplified)</h3>

<p>A simple model of drag at high speed: \\(F_{\\text{drag}} = \\frac{1}{2} C_d \\rho A v^2\\), where \\(C_d\\) is the drag coefficient, \\(\\rho\\) is air density, and \\(A\\) is cross-sectional area.</p>

<p>At terminal velocity, \\(mg = \\frac{1}{2} C_d \\rho A v_t^2\\), giving:</p>
\\[
v_t = \\sqrt{\\frac{2mg}{C_d \\rho A}}
\\]

<p>Notice: heavier objects (larger \\(m\\)) have higher terminal velocity; objects with larger cross-sections (larger \\(A\\)) have lower terminal velocity. A flat piece of paper (large \\(A\\), small \\(m\\)) has very low terminal velocity; a cannonball (small \\(A\\) relative to \\(m\\)) has very high terminal velocity.</p>

<div class="viz-placeholder" data-viz="ch02-terminal-velocity"></div>

<div class="env-block example">
<strong>Example: Skydiver</strong><br>
A 75 kg skydiver has \\(C_d A \\approx 0.7\\) m\\(^2\\) in spread-eagle position.<br>
\\(v_t = \\sqrt{\\frac{2 \\times 75 \\times 9.8}{1.225 \\times 0.7}} \\approx \\sqrt{1714} \\approx 41\\) m/s \\(\\approx\\) 150 km/h.<br>
(Real values are a bit higher due to more complex aerodynamics.)
</div>

<div class="env-block remark">
<strong>Why this is a "preview"</strong><br>
Terminal velocity involves forces and Newton's second law, which we cover in Chapters 5-8. We mention it here because it explains why the free-fall model (no air resistance) is an idealization. Real falling objects do not accelerate forever; they approach a limiting speed. The full treatment requires force analysis, which is coming soon.
</div>

<div class="env-block warning">
<strong>Free-fall equations assume no air resistance!</strong><br>
All the equations in this chapter (\\(v = v_0 + gt\\), etc.) are valid only when air resistance is negligible. For a skydiver, a falling leaf, or a parachutist, these equations break down after the first few seconds of fall.
</div>
`,
            visualizations: [
                {
                    id: 'ch02-terminal-velocity',
                    title: 'Approaching Terminal Velocity',
                    description: 'A ball falls through air. Watch velocity increase quickly at first, then level off as drag builds. The v-t curve approaches the dashed terminal velocity line. Compare with the vacuum case (no drag).',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0 });
                        var w = viz.width, h = viz.height;
                        var ctx = viz.ctx;

                        var mass = 1, CdA = 0.05, rho = 1.225, g = 9.8;
                        var time = 0;
                        var v = 0, y = 0;
                        var histV = [], histVVac = [];
                        var trail = [];

                        VizEngine.createSlider(controls, 'mass (kg)', 0.1, 5, 1, 0.1, function(val) { mass = val; reset(); });
                        VizEngine.createSlider(controls, 'drag (CdA)', 0.01, 0.2, 0.05, 0.01, function(val) { CdA = val; reset(); });
                        VizEngine.createButton(controls, 'Reset', reset);

                        function reset() { time = 0; v = 0; y = 0; histV = []; histVVac = []; trail = []; }

                        var graphL = 60, graphR = w - 25, graphW = graphR - graphL;
                        var graphTop = 30, graphBot = h - 40, graphH = graphBot - graphTop;
                        var tMax = 12;

                        function draw() {
                            var dt = 0.04;
                            if (time < tMax) {
                                time += dt;
                                var drag = 0.5 * rho * CdA * v * v;
                                var a = g - drag / mass;
                                v += a * dt;
                                y += v * dt;

                                histV.push([time, v]);
                                histVVac.push([time, g * time]);
                                if (histV.length > 2000) { histV.shift(); histVVac.shift(); }
                            }

                            viz.clear();

                            var vt = Math.sqrt(2 * mass * g / (rho * CdA));
                            var vMax = Math.max(vt * 1.3, g * tMax * 0.4);

                            function toSx(t) { return graphL + (t / tMax) * graphW; }
                            function toSy(vel) { return graphBot - (vel / vMax) * graphH; }

                            // Grid
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var gi = 1; gi < 5; gi++) {
                                var gy = graphTop + graphH * gi / 5;
                                ctx.beginPath(); ctx.moveTo(graphL, gy); ctx.lineTo(graphR, gy); ctx.stroke();
                            }
                            for (var gj = 0; gj <= tMax; gj += 2) {
                                var gx = toSx(gj);
                                ctx.beginPath(); ctx.moveTo(gx, graphTop); ctx.lineTo(gx, graphBot); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(graphL, graphBot); ctx.lineTo(graphR, graphBot); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(graphL, graphTop); ctx.lineTo(graphL, graphBot); ctx.stroke();

                            // Labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            ctx.fillText(vMax.toFixed(0) + ' m/s', graphL - 4, graphTop + 8);
                            ctx.fillText('0', graphL - 4, graphBot - 2);
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var lt = 0; lt <= tMax; lt += 2) {
                                ctx.fillText(lt + 's', toSx(lt), graphBot + 4);
                            }
                            viz.screenText('v (m/s)', graphL + 28, graphTop - 10, viz.colors.green, 11);
                            viz.screenText('t (s)', graphR - 10, graphBot + 16, viz.colors.text, 10);

                            // Terminal velocity line (dashed)
                            var vtSy = toSy(vt);
                            ctx.strokeStyle = viz.colors.yellow; ctx.lineWidth = 1.5;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(graphL, vtSy); ctx.lineTo(graphR, vtSy); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('v_t = ' + vt.toFixed(1) + ' m/s', graphR - 50, vtSy - 12, viz.colors.yellow, 11);

                            // Vacuum v-t (straight line, faded)
                            if (histVVac.length > 1) {
                                ctx.strokeStyle = viz.colors.red + '55'; ctx.lineWidth = 1.5;
                                ctx.setLineDash([5, 3]);
                                ctx.beginPath();
                                for (var j = 0; j < histVVac.length; j += 3) {
                                    var px2 = toSx(histVVac[j][0]);
                                    var py2 = toSy(histVVac[j][1]);
                                    py2 = VizEngine.clamp(py2, graphTop, graphBot);
                                    if (j === 0) ctx.moveTo(px2, py2); else ctx.lineTo(px2, py2);
                                }
                                ctx.stroke();
                                ctx.setLineDash([]);
                                viz.screenText('vacuum (no drag)', graphR - 60, graphTop + 15, viz.colors.red + 'aa', 10);
                            }

                            // With-drag v-t curve
                            if (histV.length > 1) {
                                ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2.5;
                                ctx.shadowColor = viz.colors.green; ctx.shadowBlur = 5;
                                ctx.beginPath();
                                for (var i = 0; i < histV.length; i++) {
                                    var px = toSx(histV[i][0]);
                                    var py = toSy(histV[i][1]);
                                    py = VizEngine.clamp(py, graphTop, graphBot);
                                    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                                ctx.shadowBlur = 0;

                                var last = histV[histV.length - 1];
                                var lpx = toSx(last[0]), lpy = toSy(last[1]);
                                lpy = VizEngine.clamp(lpy, graphTop, graphBot);
                                ctx.fillStyle = viz.colors.white;
                                ctx.beginPath(); ctx.arc(lpx, lpy, 4, 0, Math.PI * 2); ctx.fill();
                            }

                            // Info
                            viz.drawScreenRect(w - 200, graphTop, 180, 70, 'rgba(12,12,32,0.9)');
                            ctx.strokeStyle = viz.colors.grid; ctx.strokeRect(w - 200, graphTop, 180, 70);
                            viz.screenText('Current v = ' + v.toFixed(1) + ' m/s', w - 110, graphTop + 18, viz.colors.green, 12);
                            viz.screenText('Terminal v = ' + vt.toFixed(1) + ' m/s', w - 110, graphTop + 38, viz.colors.yellow, 12);
                            var pct = vt > 0.1 ? (v / vt * 100).toFixed(0) : '---';
                            viz.screenText(pct + '% of terminal', w - 110, graphTop + 58, viz.colors.text, 11);

                            viz.screenText('with drag', graphL + graphW * 0.6, toSy(v) + 15, viz.colors.green, 10);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A skydiver (80 kg) falls in spread-eagle position with \\(C_d A = 0.8\\) m\\(^2\\). Calculate the terminal velocity. (Air density \\(\\rho = 1.225\\) kg/m\\(^3\\))',
                    hint: '\\(v_t = \\sqrt{2mg/(\\rho C_d A)}\\).',
                    solution: '\\(v_t = \\sqrt{\\frac{2 \\times 80 \\times 9.8}{1.225 \\times 0.8}} = \\sqrt{\\frac{1568}{0.98}} = \\sqrt{1600} = 40\\) m/s = 144 km/h.'
                },
                {
                    question: 'Why do raindrops not hit the ground at lethal speeds? A raindrop falling from 2000 m without air resistance would reach about 200 m/s.',
                    hint: 'Think about what limits the speed of small objects falling through air.',
                    solution: 'Raindrops are small and lightweight, so they reach terminal velocity quickly (about 9 m/s for a typical raindrop). Air drag balances gravity, and they fall at a manageable, constant speed rather than the 200 m/s predicted by free-fall equations.'
                },
                {
                    question: 'Object A has twice the mass and the same shape as object B. Which has the higher terminal velocity, and by what factor?',
                    hint: 'Same shape means same \\(C_d A\\). Look at how \\(v_t\\) depends on \\(m\\).',
                    solution: '\\(v_t = \\sqrt{2mg/(\\rho C_d A)}\\). With same \\(C_d A\\) and \\(\\rho\\), doubling \\(m\\) multiplies \\(v_t\\) by \\(\\sqrt{2} \\approx 1.41\\). Object A has \\(\\sqrt{2}\\) times the terminal velocity of B.'
                }
            ]
        }
    ]
});
})();
