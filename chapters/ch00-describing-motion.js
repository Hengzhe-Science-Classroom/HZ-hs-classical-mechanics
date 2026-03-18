// === Chapter 0: Describing Motion ===
(function() {
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch00',
    number: 0,
    title: 'Describing Motion',
    subtitle: 'Position, velocity, acceleration, and the language of kinematics',
    sections: [
        // ===== Section 0: Reference Frames =====
        {
            id: 'reference-frames',
            title: 'Reference Frames',
            content: `
<h2>Where Are You? It Depends on Who's Asking</h2>

<p>Imagine you are sitting on a train moving at 100 km/h. Your friend sits across from you, perfectly still. From your perspective, your friend is not moving at all. But to a farmer standing in a field watching the train pass, your friend is hurtling along at 100 km/h.</p>

<p>So who is right? <strong>Both of them.</strong> This is the central lesson of reference frames: motion is not absolute. It only makes sense when you specify <em>relative to what</em>.</p>

<div class="env-block definition">
<strong>Reference Frame</strong><br>
A <strong>reference frame</strong> (or frame of reference) is a coordinate system attached to an observer, used to measure positions and describe motion. It includes an origin, a set of axes, and a clock.
</div>

<p>Every measurement of position, velocity, or acceleration is made with respect to some reference frame. When your physics teacher says "the ball moves at 5 m/s," there is an invisible footnote: <em>relative to the ground</em> (or the lab, or whatever frame we have quietly agreed upon).</p>

<h3>Why Reference Frames Matter</h3>

<p>In most high school problems, we use the ground as our frame and never think twice. But understanding reference frames prevents a whole category of confusion:</p>

<ul>
<li>A person walking forward at 1 m/s on a bus moving at 10 m/s has a speed of 11 m/s relative to the road.</li>
<li>Two cars moving in the same direction at 60 km/h and 80 km/h: the faster car moves at only 20 km/h relative to the slower one.</li>
<li>A ball tossed straight up in a moving car follows a vertical path <em>inside</em> the car but a parabolic path as seen from outside.</li>
</ul>

<div class="env-block intuition">
<strong>The Galilean Principle</strong><br>
If observer A moves at velocity \\(v_{A}\\) and observer B moves at velocity \\(v_{B}\\) (both relative to the ground), then A sees B moving at velocity \\(v_{B} - v_{A}\\). The laws of physics look the same in any frame moving at constant velocity. This is Galilean relativity; Einstein later refined it, but for everyday speeds, it works perfectly.
</div>

<h3>Choosing Your Frame Wisely</h3>

<p>A clever choice of reference frame can simplify a problem enormously. When analyzing a collision between two objects, switching to the "center-of-mass frame" can turn a complicated two-body problem into a much simpler one. For now, the key idea is simply to <strong>always know which frame you are working in</strong>.</p>

<div class="env-block example">
<strong>Example: Walking on a Train</strong><br>
You walk forward at 1.5 m/s on a train that moves at 25 m/s relative to the ground.<br><br>
Your velocity relative to the ground: \\(v = 25 + 1.5 = 26.5\\) m/s.<br>
Your velocity relative to the train: \\(v = 1.5\\) m/s.<br>
The train's velocity relative to you: \\(v = -1.5\\) m/s (the train moves backward in your walking frame).
</div>

<div class="viz-placeholder" data-viz="ch00-ref-frames"></div>

<div class="env-block remark">
<strong>Notation tip</strong><br>
We often write \\(v_{A/B}\\) to mean "velocity of A as observed by B." Then \\(v_{A/B} = v_{A/\\text{ground}} - v_{B/\\text{ground}}\\).
</div>
`,
            visualizations: [
                {
                    id: 'ch00-ref-frames',
                    title: 'Draggable Reference Frames',
                    description: 'Two observers watch the same ball. Drag the blue observer to change their velocity and see how the ball\'s motion looks different from each frame.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 30, originX: 60, originY: 280 });
                        var w = viz.width, h = viz.height;

                        var groundSpeed = 0;
                        var ballV = 3;
                        var ballX = 0;
                        var time = 0;
                        var trail1 = [];
                        var trail2 = [];

                        var obsSlider = VizEngine.createSlider(controls, 'Observer speed (m/s)', -4, 4, 0, 0.5, function(v) { groundSpeed = v; trail2 = []; });
                        VizEngine.createButton(controls, 'Reset', function() { ballX = 0; time = 0; trail1 = []; trail2 = []; });

                        function draw(t) {
                            var dt = 0.03;
                            time += dt;
                            ballX += ballV * dt;
                            if (ballX > 15) { ballX = 0; trail1 = []; trail2 = []; }

                            var obsX = groundSpeed * time;
                            var ballInObs = ballX - obsX;

                            trail1.push([ballX, 3]);
                            trail2.push([ballInObs, -2]);
                            if (trail1.length > 300) trail1.shift();
                            if (trail2.length > 300) trail2.shift();

                            viz.clear();

                            // Ground frame (top)
                            viz.drawScreenRect(0, 0, w, h / 2 - 10, '#0c0c20');
                            viz.screenText('Ground Frame', 80, 20, viz.colors.text, 13, 'center', 'top');
                            viz.ctx.save();
                            viz.ctx.strokeStyle = viz.colors.grid; viz.ctx.lineWidth = 1;
                            viz.ctx.setLineDash([4, 4]);
                            viz.ctx.beginPath(); viz.ctx.moveTo(0, h / 2 - 10); viz.ctx.lineTo(w, h / 2 - 10); viz.ctx.stroke();
                            viz.ctx.setLineDash([]);
                            viz.ctx.restore();

                            // Draw ground reference
                            var groundY = 2;
                            for (var gx = 0; gx < 20; gx++) {
                                var sx0 = viz.toScreen(gx, groundY)[0];
                                var sy0 = viz.toScreen(gx, groundY)[1];
                                viz.ctx.fillStyle = viz.colors.grid;
                                viz.ctx.fillRect(sx0 - 1, sy0, 2, 6);
                            }

                            // Top: ball in ground frame
                            viz.drawTrail(trail1, viz.colors.cyan, 0.5);
                            viz.drawBall(ballX, 3, 0.25, viz.colors.cyan, 3);
                            viz.drawVector(ballX, 3, ballV * 0.3, 0, viz.colors.orange, 'v=' + ballV.toFixed(1), 2);

                            // Observer marker in ground frame
                            var oSx = viz.toScreen(obsX, 2.2);
                            viz.ctx.fillStyle = viz.colors.blue;
                            viz.ctx.beginPath(); viz.ctx.moveTo(oSx[0], oSx[1]); viz.ctx.lineTo(oSx[0] - 8, oSx[1] + 14); viz.ctx.lineTo(oSx[0] + 8, oSx[1] + 14); viz.ctx.closePath(); viz.ctx.fill();
                            viz.drawText('Observer', obsX, 1.2, viz.colors.blue, 11);

                            // Observer frame (bottom)
                            viz.screenText('Observer Frame (v_obs = ' + groundSpeed.toFixed(1) + ' m/s)', w / 2, h / 2 + 8, viz.colors.text, 13, 'center', 'top');

                            // Transform trail2 to draw in bottom half
                            var mappedTrail2 = trail2.map(function(p) { return [p[0], p[1] - 6]; });
                            viz.drawTrail(mappedTrail2, viz.colors.green, 0.5);
                            viz.drawBall(ballInObs, -2 - 6, 0.25, viz.colors.green, 3);

                            var relV = ballV - groundSpeed;
                            viz.drawVector(ballInObs, -2 - 6, relV * 0.3, 0, viz.colors.orange, 'v\'=' + relV.toFixed(1), 2);

                            // Observer in own frame (at origin)
                            var oSx2 = viz.toScreen(0, -2 - 6 - 0.8);
                            viz.ctx.fillStyle = viz.colors.blue;
                            viz.ctx.beginPath(); viz.ctx.moveTo(oSx2[0], oSx2[1]); viz.ctx.lineTo(oSx2[0] - 8, oSx2[1] + 14); viz.ctx.lineTo(oSx2[0] + 8, oSx2[1] + 14); viz.ctx.closePath(); viz.ctx.fill();
                            viz.drawText('Observer (at rest)', 0, -2 - 6 - 2, viz.colors.blue, 11);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A boat moves east at 8 m/s relative to the river. The river current flows east at 2 m/s relative to the shore. What is the boat\'s velocity relative to the shore?',
                    hint: 'The boat and the river move in the same direction. Add the velocities.',
                    solution: 'Velocity relative to shore = boat speed relative to river + river speed relative to shore = \\(8 + 2 = 10\\) m/s east.'
                },
                {
                    question: 'Car A travels north at 60 km/h. Car B travels north at 80 km/h. What is the velocity of B as observed by A?',
                    hint: 'Use \\(v_{B/A} = v_B - v_A\\). Both travel in the same direction.',
                    solution: '\\(v_{B/A} = 80 - 60 = 20\\) km/h north. From A\'s perspective, B pulls ahead at 20 km/h.'
                },
                {
                    question: 'You stand on a moving walkway (speed 1.5 m/s) and walk forward at 1 m/s. Your friend walks on the regular floor beside you at 2 m/s in the same direction. Who is faster relative to the building? By how much?',
                    hint: 'Your ground speed = walkway speed + your walking speed.',
                    solution: 'Your speed relative to building: \\(1.5 + 1.0 = 2.5\\) m/s. Friend: 2.0 m/s. You are faster by 0.5 m/s.'
                }
            ]
        },

        // ===== Section 1: Position & Displacement =====
        {
            id: 'position-displacement',
            title: 'Position & Displacement',
            content: `
<h2>Where You Are vs. How Far You've Moved</h2>

<p>Before we can talk about velocity or acceleration, we need the most basic concept: <strong>where is the object?</strong></p>

<div class="env-block definition">
<strong>Position</strong><br>
The <strong>position</strong> of an object is its location relative to a chosen origin. In one dimension, we write it as \\(x\\), measured in meters (m). It can be positive or negative depending on which side of the origin the object is.
</div>

<p>Position is a <em>single number</em> (in 1D) that tells you where something is right now. But physics is about <em>change</em>. When an object moves, we care about how its position changed, and there are two distinct ways to measure that.</p>

<div class="env-block definition">
<strong>Displacement vs. Distance</strong><br>
<strong>Displacement</strong> \\(\\Delta x = x_f - x_i\\) is the change in position. It is a <em>vector</em>: it has magnitude and direction (positive or negative in 1D). It tells you the "net" result of the motion.<br><br>
<strong>Distance</strong> \\(d\\) is the total length of the path traveled. It is always positive. It tells you "how much ground was covered."
</div>

<p>These two quantities can be very different. If you walk 3 m east and then 3 m west, your displacement is zero (you ended up where you started), but your distance traveled is 6 m.</p>

<div class="env-block example">
<strong>Example: A Confused Hiker</strong><br>
A hiker walks 4 km north, then 3 km south.<br><br>
Displacement: \\(\\Delta x = 4 - 3 = 1\\) km north.<br>
Distance: \\(d = 4 + 3 = 7\\) km.<br><br>
The displacement tells you the "shortcut" from start to finish. The distance tells you what the hiker's legs actually endured.
</div>

<div class="viz-placeholder" data-viz="ch00-displacement-vs-distance"></div>

<h3>The Sign of Displacement</h3>

<p>In one dimension, we pick a positive direction (usually right or up). Displacement can be negative, which simply means the object ended up in the negative direction from where it started. A displacement of \\(-5\\) m means "5 meters to the left (or down)."</p>

<p>This sign convention is a choice, not a law of nature. You could define leftward as positive if you wanted; the physics would not change. But once you pick a convention, <strong>stick with it</strong> throughout the problem.</p>

<div class="env-block warning">
<strong>Common mistake</strong><br>
Students often confuse "displacement" with "distance." On an exam, if a question asks for displacement and you give distance, you will lose the sign (and possibly the direction). Always check which one is being asked for.
</div>

<div class="env-block intuition">
<strong>Think of it like a bank account</strong><br>
Distance is like the total amount of money that has flowed through your account (all deposits and withdrawals added up as positives). Displacement is like your net balance change (deposits minus withdrawals). You can have a huge turnover but end up right where you started.
</div>
`,
            visualizations: [
                {
                    id: 'ch00-displacement-vs-distance',
                    title: 'Displacement vs. Distance',
                    description: 'Drag the glowing particle along the path. Watch displacement (net change) and distance (total path) diverge as you backtrack.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 40, originX: 60, originY: 200 });
                        var w = viz.width, h = viz.height;

                        var trail = [];
                        var startX = 0;
                        var totalDist = 0;

                        var dragger = viz.addDraggable('particle', 0, 0, viz.colors.cyan, 10, function(wx) {
                            dragger.y = 0;
                            wx = VizEngine.clamp(wx, -1, (w - 120) / viz.scale);
                            dragger.x = wx;
                            if (trail.length > 0) {
                                var last = trail[trail.length - 1];
                                totalDist += Math.abs(wx - last[0]);
                            }
                            trail.push([wx, 0]);
                            if (trail.length > 2000) trail.shift();
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            dragger.x = 0; dragger.y = 0; trail = []; totalDist = 0; startX = 0;
                        });

                        function draw() {
                            viz.clear();

                            // Ground line
                            viz.ctx.strokeStyle = viz.colors.axis; viz.ctx.lineWidth = 2;
                            var gy = viz.toScreen(0, -0.3)[1];
                            viz.ctx.beginPath(); viz.ctx.moveTo(40, gy); viz.ctx.lineTo(w - 40, gy); viz.ctx.stroke();

                            // Tick marks
                            for (var tx = 0; tx <= 12; tx++) {
                                var sx = viz.toScreen(tx, 0)[0];
                                viz.ctx.strokeStyle = viz.colors.grid; viz.ctx.lineWidth = 1;
                                viz.ctx.beginPath(); viz.ctx.moveTo(sx, gy - 6); viz.ctx.lineTo(sx, gy + 6); viz.ctx.stroke();
                                viz.screenText(tx.toString(), sx, gy + 18, viz.colors.text, 11);
                            }

                            // Trail
                            if (trail.length > 1) {
                                viz.drawTrail(trail, viz.colors.teal, 0.4);
                            }

                            // Start marker
                            var startSx = viz.toScreen(startX, 0);
                            viz.ctx.strokeStyle = viz.colors.yellow; viz.ctx.lineWidth = 2;
                            viz.ctx.beginPath(); viz.ctx.moveTo(startSx[0], startSx[1] - 15); viz.ctx.lineTo(startSx[0], startSx[1] + 15); viz.ctx.stroke();
                            viz.screenText('Start', startSx[0], startSx[1] - 22, viz.colors.yellow, 11);

                            // Displacement arrow
                            var disp = dragger.x - startX;
                            if (Math.abs(disp) > 0.05) {
                                viz.drawVector(startX, 1.2, disp, 0, viz.colors.orange, '', 2.5, 10);
                            }

                            // Draw particle
                            viz.drawBall(dragger.x, 0, 0.22, viz.colors.cyan, 3);
                            viz.drawDraggables();

                            // Info panel
                            viz.drawScreenRect(w - 220, 20, 200, 85, 'rgba(12,12,32,0.85)');
                            viz.ctx.strokeStyle = viz.colors.grid; viz.ctx.lineWidth = 1;
                            viz.ctx.strokeRect(w - 220, 20, 200, 85);
                            viz.screenText('Displacement: ' + disp.toFixed(2) + ' m', w - 120, 42, viz.colors.orange, 13);
                            viz.screenText('Distance: ' + totalDist.toFixed(2) + ' m', w - 120, 62, viz.colors.teal, 13);
                            var ratio = totalDist > 0.01 ? (Math.abs(disp) / totalDist * 100).toFixed(0) : '---';
                            viz.screenText('|Disp|/Dist = ' + ratio + '%', w - 120, 82, viz.colors.text, 11);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A runner completes one full lap around a 400 m track. What is their displacement? What is the distance traveled?',
                    hint: 'After a full lap, where does the runner end up relative to the start?',
                    solution: 'Displacement = 0 (they return to the starting point). Distance = 400 m.'
                },
                {
                    question: 'An ant walks 8 cm to the right, then 3 cm to the left, then 2 cm to the right. Find displacement and distance.',
                    hint: 'Displacement: take rightward as positive. Distance: add all path lengths regardless of direction.',
                    solution: 'Displacement: \\(\\Delta x = 8 - 3 + 2 = 7\\) cm to the right.<br>Distance: \\(d = 8 + 3 + 2 = 13\\) cm.'
                },
                {
                    question: 'A ball is thrown straight up and returns to the thrower\'s hand. If it reached a height of 5 m, what are the displacement and distance?',
                    hint: 'It goes up 5 m and comes back down 5 m to the same spot.',
                    solution: 'Displacement = 0 (returns to start). Distance = \\(5 + 5 = 10\\) m.'
                }
            ]
        },

        // ===== Section 2: Velocity =====
        {
            id: 'velocity',
            title: 'Velocity',
            content: `
<h2>How Fast, and in Which Direction?</h2>

<p>You know intuitively what "speed" means: how fast something moves. But physics demands more precision. We distinguish between <strong>speed</strong> (a plain number) and <strong>velocity</strong> (a number with a direction).</p>

<div class="env-block definition">
<strong>Average Velocity</strong><br>
\\[
\\bar{v} = \\frac{\\Delta x}{\\Delta t} = \\frac{x_f - x_i}{t_f - t_i}
\\]
Average velocity is displacement divided by elapsed time. It is a vector in 1D (can be positive or negative).
</div>

<div class="env-block definition">
<strong>Average Speed</strong><br>
\\[
\\text{average speed} = \\frac{\\text{distance}}{\\Delta t}
\\]
Average speed is total distance divided by elapsed time. It is always non-negative.
</div>

<p>For the confused hiker who walked 4 km north then 3 km south in 2 hours: average velocity = \\(1/2 = 0.5\\) km/h north; average speed = \\(7/2 = 3.5\\) km/h. Huge difference.</p>

<h3>Instantaneous Velocity</h3>

<p>Average velocity is useful, but it hides details. A car might average 60 km/h over an hour while actually speeding up, slowing down, and stopping at lights. What we often want is the velocity <em>right now</em>, at a single instant.</p>

<div class="env-block definition">
<strong>Instantaneous Velocity</strong><br>
\\[
v = \\lim_{\\Delta t \\to 0} \\frac{\\Delta x}{\\Delta t} = \\frac{dx}{dt}
\\]
This is the derivative of position with respect to time. It tells you the rate of change of position at a specific moment.
</div>

<div class="env-block intuition">
<strong>The speedometer reading</strong><br>
Your car's speedometer shows instantaneous speed. If you attach a sign (positive for forward, negative for reverse), you get instantaneous velocity. Average velocity is what you compute from the trip: total displacement divided by total time.
</div>

<p>Graphically, instantaneous velocity is the <strong>slope of the x-t graph</strong> at a given point. If the x-t curve is a straight line, the velocity is constant and equals the slope. If the curve bends, the velocity is changing, and you read the slope of the tangent line at each point.</p>

<div class="viz-placeholder" data-viz="ch00-velocity-tangent"></div>

<h3>Speed vs. Velocity: When Does It Matter?</h3>

<p>For an object moving in one direction, speed and the magnitude of velocity are the same. They differ when the object reverses direction. A ball thrown upward has velocity that goes from positive (upward) to zero (at the peak) to negative (downward), while its speed goes from some value, down to zero, and back up again.</p>

<div class="env-block example">
<strong>Example: Reading an x-t Graph</strong><br>
Suppose an x-t graph shows a straight line from \\((0, 0)\\) to \\((4, 12)\\) (time in seconds, position in meters).<br><br>
Average velocity = slope = \\(\\frac{12 - 0}{4 - 0} = 3\\) m/s.<br>
Since the line is straight, the instantaneous velocity is also 3 m/s at every moment.
</div>
`,
            visualizations: [
                {
                    id: 'ch00-velocity-tangent',
                    title: 'Instantaneous Velocity as Slope',
                    description: 'Drag the time marker along the x-t curve. The tangent line (orange) shows the instantaneous velocity. Watch the velocity readout update in real time.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 35, originX: 70, originY: 330 });
                        var w = viz.width, h = viz.height;

                        // x(t) = 0.3t^3 - 2t^2 + 4t
                        function xOfT(t) { return 0.3 * t * t * t - 2 * t * t + 4 * t; }
                        function vOfT(t) { return 0.9 * t * t - 4 * t + 4; }

                        var tMark = 2;
                        var slider = VizEngine.createSlider(controls, 'Time t (s)', 0, 8, 2, 0.1, function(v) { tMark = v; });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes('t (s)', 'x (m)');

                            // Draw x(t) curve
                            viz.drawFunction(xOfT, 0, 8, viz.colors.cyan, 2.5);

                            // Tangent line at tMark
                            var xm = xOfT(tMark);
                            var vm = vOfT(tMark);
                            var tLen = 1.5;
                            viz.drawSegment(tMark - tLen, xm - vm * tLen, tMark + tLen, xm + vm * tLen, viz.colors.orange, 2.5);

                            // Point on curve
                            viz.drawBall(tMark, xm, 0.18, viz.colors.white, 3);

                            // Dashed lines to axes
                            viz.drawSegment(tMark, 0, tMark, xm, viz.colors.text + '55', 1, true);
                            viz.drawSegment(0, xm, tMark, xm, viz.colors.text + '55', 1, true);

                            // Info
                            viz.drawScreenRect(w - 210, 15, 195, 70, 'rgba(12,12,32,0.9)');
                            viz.ctx.strokeStyle = viz.colors.grid; viz.ctx.strokeRect(w - 210, 15, 195, 70);
                            viz.screenText('t = ' + tMark.toFixed(1) + ' s', w - 112, 33, viz.colors.white, 13);
                            viz.screenText('x = ' + xm.toFixed(2) + ' m', w - 112, 50, viz.colors.cyan, 12);
                            viz.screenText('v = dx/dt = ' + vm.toFixed(2) + ' m/s', w - 112, 68, viz.colors.orange, 12);

                            // Label
                            viz.screenText('x(t) = 0.3t\u00B3 \u2212 2t\u00B2 + 4t', w / 2, h - 15, viz.colors.text, 11);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A car travels 150 km east in 2 hours, then 50 km west in 1 hour. Find the average velocity and average speed for the entire trip.',
                    hint: 'Displacement = 150 - 50 = 100 km east. Total distance = 200 km. Total time = 3 hours.',
                    solution: 'Average velocity = \\(100/3 \\approx 33.3\\) km/h east.<br>Average speed = \\(200/3 \\approx 66.7\\) km/h.'
                },
                {
                    question: 'A position-time function is \\(x(t) = 5t^2 - 3t + 1\\) (meters, seconds). Find the instantaneous velocity at \\(t = 2\\) s.',
                    hint: 'Differentiate: \\(v = dx/dt\\).',
                    solution: '\\(v(t) = 10t - 3\\). At \\(t = 2\\): \\(v = 10(2) - 3 = 17\\) m/s.'
                },
                {
                    question: 'On an x-t graph, a curve is concave upward (curving up). Is the velocity increasing or decreasing? What about the speed?',
                    hint: 'Concave upward means the slope is getting steeper.',
                    solution: 'The slope (velocity) is increasing. If velocity is positive, speed is also increasing. If velocity is negative and getting "less negative," speed is decreasing.'
                }
            ]
        },

        // ===== Section 3: Acceleration =====
        {
            id: 'acceleration',
            title: 'Acceleration',
            content: `
<h2>The Rate of Change of Velocity</h2>

<p>Velocity tells you how position changes over time. But velocity itself can change. When you press the gas pedal, your velocity increases. When you brake, it decreases. The quantity that describes this change is <strong>acceleration</strong>.</p>

<div class="env-block definition">
<strong>Average Acceleration</strong><br>
\\[
\\bar{a} = \\frac{\\Delta v}{\\Delta t} = \\frac{v_f - v_i}{t_f - t_i}
\\]
Measured in meters per second squared (m/s\\(^2\\)). It tells you how many m/s the velocity changes per second.
</div>

<div class="env-block definition">
<strong>Instantaneous Acceleration</strong><br>
\\[
a = \\frac{dv}{dt} = \\frac{d^2 x}{dt^2}
\\]
The derivative of velocity (or second derivative of position) with respect to time.
</div>

<h3>The Sign of Acceleration</h3>

<p>This is where many students get confused. <strong>Negative acceleration does not always mean "slowing down."</strong></p>

<ul>
<li>If velocity is <em>positive</em> and acceleration is <em>positive</em>, the object speeds up.</li>
<li>If velocity is <em>positive</em> and acceleration is <em>negative</em>, the object slows down.</li>
<li>If velocity is <em>negative</em> and acceleration is <em>negative</em>, the object speeds up (in the negative direction).</li>
<li>If velocity is <em>negative</em> and acceleration is <em>positive</em>, the object slows down (decelerating in the negative direction).</li>
</ul>

<div class="env-block intuition">
<strong>The simple rule</strong><br>
If velocity and acceleration have the <strong>same sign</strong>, the object is speeding up. If they have <strong>opposite signs</strong>, the object is slowing down. "Deceleration" is just acceleration opposite to the velocity; it is not a separate concept.
</div>

<p>An acceleration of \\(9.8\\) m/s\\(^2\\) means that every second, the velocity changes by 9.8 m/s. After 1 second, \\(+9.8\\) m/s. After 2 seconds, \\(+19.6\\) m/s. This is exactly what happens with gravity, as we will see in Chapter 2.</p>

<div class="env-block example">
<strong>Example: Braking Car</strong><br>
A car moving at 20 m/s applies the brakes and stops in 4 s.<br><br>
\\(\\bar{a} = \\frac{0 - 20}{4} = -5\\) m/s\\(^2\\).<br><br>
The negative sign means the acceleration is opposite to the initial velocity (the car is slowing down). Each second, the car loses 5 m/s of speed.
</div>

<div class="viz-placeholder" data-viz="ch00-accel-demo"></div>

<div class="env-block remark">
<strong>Units check</strong><br>
Acceleration has units of m/s\\(^2\\), which reads "meters per second per second" or equivalently "meters per second squared." It answers: "how many m/s does the velocity change each second?"
</div>
`,
            visualizations: [
                {
                    id: 'ch00-accel-demo',
                    title: 'Acceleration Direction Explorer',
                    description: 'Set the initial velocity and acceleration with sliders. Watch the particle speed up or slow down, with real-time velocity and acceleration vectors.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 25, originX: 60, originY: 180 });
                        var w = viz.width, h = viz.height;

                        var v0 = 3, acc = -1;
                        var t = 0, x = 0, v = 3;
                        var trail = [];
                        var paused = false;

                        VizEngine.createSlider(controls, 'v\u2080 (m/s)', -5, 5, 3, 0.5, function(val) { v0 = val; t = 0; x = 0; v = v0; trail = []; });
                        VizEngine.createSlider(controls, 'a (m/s\u00B2)', -3, 3, -1, 0.25, function(val) { acc = val; t = 0; x = 0; v = v0; trail = []; });
                        VizEngine.createButton(controls, 'Reset', function() { t = 0; x = 0; v = v0; trail = []; });

                        function draw() {
                            if (!paused) {
                                var dt = 0.04;
                                t += dt;
                                v = v0 + acc * t;
                                x = v0 * t + 0.5 * acc * t * t;
                                trail.push([x, 0]);
                                if (trail.length > 500) trail.shift();
                                if (x > (w - 120) / viz.scale || x < -1) {
                                    t = 0; x = 0; v = v0; trail = [];
                                }
                            }

                            viz.clear();

                            // Ground
                            var gy = viz.toScreen(0, -0.8)[1];
                            viz.ctx.strokeStyle = viz.colors.axis; viz.ctx.lineWidth = 2;
                            viz.ctx.beginPath(); viz.ctx.moveTo(30, gy); viz.ctx.lineTo(w - 30, gy); viz.ctx.stroke();

                            // Trail
                            viz.drawTrail(trail, viz.colors.purple, 0.5);

                            // Ball
                            viz.drawBall(x, 0, 0.3, viz.colors.cyan, 3);

                            // Velocity vector (scaled)
                            if (Math.abs(v) > 0.1) {
                                viz.drawVector(x, 0, v * 0.4, 0, viz.colors.green, 'v', 2.5, 10);
                            }
                            // Acceleration vector
                            if (Math.abs(acc) > 0.05) {
                                viz.drawVector(x, -1.5, acc * 0.6, 0, viz.colors.red, 'a', 2.5, 10);
                            }

                            // Status
                            var status = '';
                            if (Math.abs(v) < 0.2) status = 'Momentarily at rest';
                            else if (v * acc > 0) status = 'Speeding up';
                            else if (v * acc < 0) status = 'Slowing down';
                            else status = 'Constant velocity';

                            viz.drawScreenRect(10, 10, 230, 100, 'rgba(12,12,32,0.9)');
                            viz.ctx.strokeStyle = viz.colors.grid; viz.ctx.strokeRect(10, 10, 230, 100);
                            viz.screenText('t = ' + t.toFixed(1) + ' s', 125, 28, viz.colors.text, 12);
                            viz.screenText('v = ' + v.toFixed(2) + ' m/s', 125, 46, viz.colors.green, 12);
                            viz.screenText('a = ' + acc.toFixed(2) + ' m/s\u00B2', 125, 64, viz.colors.red, 12);
                            viz.screenText(status, 125, 85, viz.colors.yellow, 13, 'center', 'middle');
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A cyclist accelerates from rest to 8 m/s in 4 seconds. What is the average acceleration?',
                    hint: '\\(\\bar{a} = \\Delta v / \\Delta t\\)',
                    solution: '\\(\\bar{a} = (8 - 0)/4 = 2\\) m/s\\(^2\\).'
                },
                {
                    question: 'A ball rolls with velocity \\(-6\\) m/s (leftward). It has acceleration \\(+2\\) m/s\\(^2\\) (rightward). Is it speeding up or slowing down?',
                    hint: 'Compare the signs of velocity and acceleration.',
                    solution: 'Velocity is negative, acceleration is positive: opposite signs, so the ball is <strong>slowing down</strong>. It will eventually stop and reverse direction.'
                },
                {
                    question: 'Position is given by \\(x(t) = 4t^3 - 6t\\). Find the acceleration at \\(t = 1\\) s.',
                    hint: 'Find \\(v = dx/dt\\), then \\(a = dv/dt\\).',
                    solution: '\\(v = 12t^2 - 6\\). \\(a = 24t\\). At \\(t = 1\\): \\(a = 24\\) m/s\\(^2\\).'
                }
            ]
        },

        // ===== Section 4: x-t and v-t Graphs =====
        {
            id: 'motion-graphs',
            title: 'x-t and v-t Graphs',
            content: `
<h2>Reading Motion Like Sheet Music</h2>

<p>A musician reads sheet music and hears the song in their head. A physicist reads motion graphs and sees the trajectory. Position-time and velocity-time graphs are the two most important visual tools in kinematics, and they are deeply connected.</p>

<h3>Position-Time (x-t) Graphs</h3>

<p>An x-t graph plots position on the vertical axis against time on the horizontal. Every feature has a physical meaning:</p>

<ul>
<li><strong>Slope</strong> = velocity (steep means fast; flat means stationary)</li>
<li><strong>Straight line</strong> = constant velocity</li>
<li><strong>Curve</strong> = changing velocity (acceleration)</li>
<li><strong>Curve bending upward</strong> (concave up) = positive acceleration</li>
<li><strong>Curve bending downward</strong> (concave down) = negative acceleration</li>
<li><strong>Horizontal line</strong> = at rest</li>
</ul>

<h3>Velocity-Time (v-t) Graphs</h3>

<p>A v-t graph plots velocity on the vertical axis. Its features:</p>

<ul>
<li><strong>Value at a point</strong> = instantaneous velocity</li>
<li><strong>Slope</strong> = acceleration</li>
<li><strong>Straight line</strong> = constant acceleration</li>
<li><strong>Area under the curve</strong> = displacement</li>
</ul>

<div class="env-block theorem">
<strong>The Fundamental Connection</strong><br>
The slope of the x-t graph gives velocity. The area under the v-t graph gives displacement. These are inverse operations (differentiation and integration), connecting the two graphs like two sides of the same coin:
\\[
v = \\frac{dx}{dt}, \\qquad \\Delta x = \\int_{t_1}^{t_2} v \\, dt
\\]
</div>

<div class="env-block intuition">
<strong>Why area = displacement?</strong><br>
If you travel at 3 m/s for 4 seconds, you go \\(3 \\times 4 = 12\\) m. That \\(3 \\times 4\\) is the area of the rectangle under the v-t graph. For varying velocity, the same idea holds via integration: you "add up" tiny rectangles of width \\(dt\\) and height \\(v(t)\\).
</div>

<div class="viz-placeholder" data-viz="ch00-synced-graphs"></div>

<div class="env-block example">
<strong>Example: Reading Three Graphs</strong><br>
An object starts at rest and accelerates uniformly for 4 s, reaching 8 m/s. Then it moves at constant 8 m/s for 3 s. Then it decelerates uniformly, stopping in 2 s.<br><br>
<strong>v-t graph</strong>: straight line from 0 to 8 (first 4 s), horizontal at 8 (next 3 s), straight line from 8 to 0 (last 2 s).<br>
<strong>a-t graph</strong>: \\(+2\\) m/s\\(^2\\) for first 4 s, 0 for middle 3 s, \\(-4\\) m/s\\(^2\\) for last 2 s.<br>
<strong>Displacement</strong>: area under v-t = \\(\\frac{1}{2}(4)(8) + (3)(8) + \\frac{1}{2}(2)(8) = 16 + 24 + 8 = 48\\) m.
</div>

<div class="env-block warning">
<strong>The "area under the curve" can be negative</strong><br>
If the v-t graph dips below the time axis, the velocity is negative, meaning the object moves backward. The area below the axis counts as negative displacement. Total displacement is the <em>net</em> area (above minus below).
</div>
`,
            visualizations: [
                {
                    id: 'ch00-synced-graphs',
                    title: 'Synchronized x-t, v-t, and a-t Graphs',
                    description: 'A particle moves with three phases: accelerate, cruise, decelerate. Watch all three graphs draw simultaneously in real time.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0 });
                        var w = viz.width, h = viz.height;
                        var ctx = viz.ctx;

                        var time = 0;
                        var speed = 1;
                        var paused = false;
                        var historyX = [], historyV = [], historyA = [];

                        // Motion phases: accelerate (0-4s), cruise (4-7s), decelerate (7-9s)
                        function getMotion(t) {
                            if (t < 0) return { x: 0, v: 0, a: 0 };
                            if (t <= 4) {
                                var a = 2;
                                return { x: 0.5 * a * t * t, v: a * t, a: a };
                            }
                            if (t <= 7) {
                                var x4 = 0.5 * 2 * 16; // 16
                                var dt2 = t - 4;
                                return { x: x4 + 8 * dt2, v: 8, a: 0 };
                            }
                            if (t <= 9) {
                                var x7 = 16 + 8 * 3; // 40
                                var dt3 = t - 7;
                                var a3 = -4;
                                return { x: x7 + 8 * dt3 + 0.5 * a3 * dt3 * dt3, v: 8 + a3 * dt3, a: a3 };
                            }
                            return { x: 48, v: 0, a: 0 };
                        }

                        VizEngine.createSlider(controls, 'Speed', 0.2, 3, 1, 0.1, function(v) { speed = v; });
                        VizEngine.createButton(controls, 'Reset', function() { time = 0; historyX = []; historyV = []; historyA = []; });
                        VizEngine.createButton(controls, 'Pause/Play', function() { paused = !paused; });

                        // Layout: 3 graphs stacked, plus animation strip at top
                        var stripH = 55;
                        var graphH = (h - stripH - 30) / 3;
                        var graphL = 65, graphR = w - 25;
                        var graphW = graphR - graphL;
                        var tMax = 10;

                        function drawMiniAxes(y0, label, yMin, yMax, color) {
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(graphL, y0); ctx.lineTo(graphR, y0); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(graphL, y0 - graphH + 10); ctx.lineTo(graphL, y0 + 5); ctx.stroke();

                            // y-axis labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            ctx.fillText(yMax.toFixed(0), graphL - 4, y0 - graphH + 15);
                            ctx.fillText('0', graphL - 4, y0);

                            // Axis label
                            ctx.fillStyle = color; ctx.font = 'bold 11px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
                            ctx.fillText(label, graphL + 4, y0 - graphH + 12);

                            // t axis ticks
                            ctx.fillStyle = viz.colors.text; ctx.font = '9px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var i = 0; i <= tMax; i += 2) {
                                var tx = graphL + (i / tMax) * graphW;
                                ctx.beginPath(); ctx.moveTo(tx, y0 - 2); ctx.lineTo(tx, y0 + 3); ctx.stroke();
                                ctx.fillText(i + '', tx, y0 + 4);
                            }
                        }

                        function plotHistory(hist, y0, yMin, yMax, color) {
                            if (hist.length < 2) return;
                            ctx.strokeStyle = color; ctx.lineWidth = 2;
                            ctx.shadowColor = color; ctx.shadowBlur = 4;
                            ctx.beginPath();
                            for (var i = 0; i < hist.length; i++) {
                                var px = graphL + (hist[i][0] / tMax) * graphW;
                                var range = yMax - yMin || 1;
                                var py = y0 - ((hist[i][1] - yMin) / range) * (graphH - 20);
                                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            ctx.shadowBlur = 0;

                            // Current point
                            var last = hist[hist.length - 1];
                            var lpx = graphL + (last[0] / tMax) * graphW;
                            var lpy = y0 - ((last[1] - yMin) / (yMax - yMin || 1)) * (graphH - 20);
                            ctx.fillStyle = color;
                            ctx.beginPath(); ctx.arc(lpx, lpy, 4, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = '#ffffff44';
                            ctx.beginPath(); ctx.arc(lpx - 1, lpy - 1, 1.5, 0, Math.PI * 2); ctx.fill();
                        }

                        function draw() {
                            if (!paused && time <= 10) {
                                time += 0.033 * speed;
                                if (time > 10) time = 10;
                                var m = getMotion(time);
                                historyX.push([time, m.x]);
                                historyV.push([time, m.v]);
                                historyA.push([time, m.a]);
                            }

                            viz.clear();
                            var m = getMotion(time);

                            // Top strip: moving ball
                            ctx.fillStyle = '#0f0f2a';
                            ctx.fillRect(0, 0, w, stripH);

                            // Ground line
                            var ballY = stripH / 2;
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(graphL, ballY + 15); ctx.lineTo(graphR, ballY + 15); ctx.stroke();

                            // Ball position mapped to strip
                            var ballSx = graphL + (m.x / 55) * graphW;
                            // Glow
                            var grad = ctx.createRadialGradient(ballSx, ballY, 3, ballSx, ballY, 20);
                            grad.addColorStop(0, viz.colors.cyan + '88');
                            grad.addColorStop(1, viz.colors.cyan + '00');
                            ctx.fillStyle = grad;
                            ctx.beginPath(); ctx.arc(ballSx, ballY, 20, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = viz.colors.cyan;
                            ctx.beginPath(); ctx.arc(ballSx, ballY, 7, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = '#ffffff44';
                            ctx.beginPath(); ctx.arc(ballSx - 2, ballY - 2, 2.5, 0, Math.PI * 2); ctx.fill();

                            // Velocity arrow on ball
                            if (Math.abs(m.v) > 0.2) {
                                var arrowLen = m.v * 4;
                                ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2;
                                ctx.shadowColor = viz.colors.green; ctx.shadowBlur = 4;
                                ctx.beginPath(); ctx.moveTo(ballSx, ballY); ctx.lineTo(ballSx + arrowLen, ballY); ctx.stroke();
                                // Arrowhead
                                var dir = arrowLen > 0 ? 1 : -1;
                                ctx.fillStyle = viz.colors.green;
                                ctx.beginPath();
                                ctx.moveTo(ballSx + arrowLen, ballY);
                                ctx.lineTo(ballSx + arrowLen - dir * 7, ballY - 4);
                                ctx.lineTo(ballSx + arrowLen - dir * 7, ballY + 4);
                                ctx.closePath(); ctx.fill();
                                ctx.shadowBlur = 0;
                            }

                            viz.screenText('t = ' + time.toFixed(1) + ' s', w - 60, 15, viz.colors.text, 11);

                            // Phase labels
                            ctx.fillStyle = viz.colors.text + '66'; ctx.font = '9px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            var p1x = graphL + (2 / tMax) * graphW;
                            var p2x = graphL + (5.5 / tMax) * graphW;
                            var p3x = graphL + (8 / tMax) * graphW;
                            ctx.fillText('accelerate', p1x, stripH - 2);
                            ctx.fillText('cruise', p2x, stripH - 2);
                            ctx.fillText('brake', p3x, stripH - 2);

                            // Three graphs
                            var y1base = stripH + graphH;
                            var y2base = stripH + 2 * graphH + 5;
                            var y3base = stripH + 3 * graphH + 10;

                            drawMiniAxes(y1base, 'x (m)', 0, 50, viz.colors.cyan);
                            drawMiniAxes(y2base, 'v (m/s)', -2, 10, viz.colors.green);
                            drawMiniAxes(y3base, 'a (m/s\u00B2)', -5, 5, viz.colors.red);

                            // Zero line for a-t graph
                            ctx.strokeStyle = viz.colors.axis + '44'; ctx.lineWidth = 0.5;
                            var aZeroY = y3base - ((0 - (-5)) / 10) * (graphH - 20);
                            ctx.beginPath(); ctx.moveTo(graphL, aZeroY); ctx.lineTo(graphR, aZeroY); ctx.stroke();

                            plotHistory(historyX, y1base, 0, 50, viz.colors.cyan);
                            plotHistory(historyV, y2base, -2, 10, viz.colors.green);
                            plotHistory(historyA, y3base, -5, 5, viz.colors.red);

                            // Current time vertical line across all graphs
                            var timePx = graphL + (time / tMax) * graphW;
                            ctx.strokeStyle = viz.colors.white + '33'; ctx.lineWidth = 1;
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath(); ctx.moveTo(timePx, stripH); ctx.lineTo(timePx, h); ctx.stroke();
                            ctx.setLineDash([]);

                            // Displacement area shading on v-t graph (up to current time)
                            if (historyV.length > 1) {
                                ctx.globalAlpha = 0.15;
                                ctx.fillStyle = viz.colors.green;
                                ctx.beginPath();
                                var baselineY = y2base - ((0 - (-2)) / 12) * (graphH - 20);
                                ctx.moveTo(graphL, baselineY);
                                for (var j = 0; j < historyV.length; j++) {
                                    var ppx = graphL + (historyV[j][0] / tMax) * graphW;
                                    var ppy = y2base - ((historyV[j][1] - (-2)) / 12) * (graphH - 20);
                                    ctx.lineTo(ppx, ppy);
                                }
                                ctx.lineTo(graphL + (historyV[historyV.length - 1][0] / tMax) * graphW, baselineY);
                                ctx.closePath();
                                ctx.fill();
                                ctx.globalAlpha = 1;
                            }
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'An x-t graph shows a parabola opening upward, starting from the origin. What can you conclude about velocity and acceleration?',
                    hint: 'A parabola \\(x = \\frac{1}{2}at^2\\) has slope that increases with time.',
                    solution: 'The velocity is increasing (slope gets steeper). The acceleration is constant and positive. This is uniform acceleration from rest.'
                },
                {
                    question: 'A v-t graph shows a triangle: velocity increases linearly from 0 to 10 m/s over 5 s, then decreases linearly back to 0 over the next 5 s. Find the total displacement.',
                    hint: 'Area under a triangle = \\(\\frac{1}{2} \\times \\text{base} \\times \\text{height}\\). There are two triangles here (or one big one).',
                    solution: 'Total area = \\(\\frac{1}{2} \\times 10 \\times 10 = 50\\) m. (It is one big triangle with base 10 s and height 10 m/s.)'
                },
                {
                    question: 'On a v-t graph, velocity is +4 m/s from \\(t = 0\\) to \\(t = 3\\) s, then \\(-2\\) m/s from \\(t = 3\\) to \\(t = 8\\) s. Find: (a) total displacement, (b) total distance.',
                    hint: 'Displacement = net area. Distance = sum of absolute areas.',
                    solution: '(a) Displacement = \\(4 \\times 3 + (-2) \\times 5 = 12 - 10 = 2\\) m.<br>(b) Distance = \\(|12| + |-10| = 22\\) m.'
                }
            ]
        }
    ]
});
})();
