// === Chapter 6: Newton's First Law — Inertia ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch06',
    number: 6,
    title: "Newton's First Law — Inertia",
    subtitle: 'Why objects resist changes in motion, and what "natural" motion really means',
    sections: [
        // ======================== Section 1 ========================
        {
            id: 'aristotle-vs-galileo',
            title: 'Aristotle vs. Galileo',
            content: `
<h2>Aristotle vs. Galileo</h2>

<div class="env-block env-intuition">
<div class="env-header">A 2000-Year Detour</div>
<div class="env-body">
<p>For nearly two millennia, the dominant theory of motion was Aristotle's: objects naturally come to rest, and sustained motion requires a sustained force. Push a box and let go; it stops. Drop a rock; it falls to its "natural place." This view is deeply intuitive, and it is <em>wrong</em>. Galileo's breakthrough was recognizing that friction, not nature, brings things to rest.</p>
</div>
</div>

<h3>Aristotle's View</h3>

<p>Aristotle (384-322 BCE) believed:</p>
<ul>
<li><strong>Natural motion:</strong> Objects seek their "natural place." Heavy objects (earth, water) fall downward. Light objects (fire, air) rise upward.</li>
<li><strong>Violent motion:</strong> Any motion that deviates from this requires a continuous external force. Remove the force and the object stops.</li>
<li><strong>Speed is proportional to force:</strong> \\(v \\propto F\\). Twice the push, twice the speed.</li>
</ul>

<p>This seems reasonable from everyday experience: a cart stops when you stop pushing it. But Aristotle never considered what happens when you remove friction.</p>

<h3>Galileo's Insight</h3>

<p>Galileo Galilei (1564-1642) performed thought experiments with inclined planes. He observed that a ball rolling down one incline and up another always reaches nearly the same height. As the second incline becomes flatter, the ball rolls <em>farther</em> before stopping. In the limit of a perfectly flat, frictionless surface, the ball would roll <em>forever</em>.</p>

<div class="env-block env-remark">
<div class="env-header">Galileo's Thought Experiment</div>
<div class="env-body">
<p>Roll a ball down a ramp. It climbs the opposite ramp to nearly the same height (minus friction losses). If the second ramp is less steep, the ball travels a longer horizontal distance to reach the same height. If the second ramp is flat (horizontal), the ball never reaches the height and rolls on indefinitely. The conclusion: in the absence of friction, a moving object on a level surface continues moving forever.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="galileo-ramp-viz"></div>

<div class="env-block env-example">
<div class="env-header">Example 6.1</div>
<div class="env-body">
<p>Why does Aristotle's view seem right in everyday life?</p>
<p><strong>Answer.</strong> Because friction is everywhere. We never experience truly frictionless surfaces. Every sliding or rolling object decelerates due to friction, which makes it <em>appear</em> that motion requires a sustained force. Galileo's genius was to mentally "subtract" friction and see the underlying truth.</p>
</div>
</div>
`,
            exercises: [
                {
                    question: 'A hockey puck slides across ice and eventually stops. An Aristotelian would say it stops because the "force of the push" is used up. What is the correct explanation?',
                    hint: 'What force acts on the puck as it slides?',
                    solution: 'The puck decelerates because of friction between the puck and the ice (and air resistance). If the ice were perfectly frictionless, the puck would slide forever at constant velocity. The "push force" is not a property of the puck; it was a one-time impulse.'
                },
                {
                    question: 'In Galileo\'s ramp experiment, the ball never quite reaches the same height on the opposite ramp. Why?',
                    hint: 'Think about energy losses.',
                    solution: 'Friction (rolling friction, air resistance) converts some kinetic energy into heat. In the idealized frictionless case, the ball would reach exactly the same height. The fact that it nearly does so (on smooth surfaces) supports Galileo\'s argument that friction, not nature, is what stops things.'
                }
            ],
            visualizations: [
                {
                    id: 'galileo-ramp-viz',
                    title: "Galileo's Ramp Thought Experiment",
                    description: 'A ball rolls down the left ramp and up the right ramp. Flatten the right ramp to see the ball travel further and further. On a flat surface, it rolls forever.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 30, originX: 80, originY: 350 });
                        var params = { rightAngle: 30 };
                        var leftAngle = 35;
                        var leftH = 5; // height of left ramp
                        var g = 9.8;
                        var t0 = null;
                        var simState = { phase: 'down', x: 0, y: leftH, vx: 0, vy: 0 };
                        var trail = [];
                        var prevTime = null;

                        function resetSim() {
                            var leftLen = leftH / Math.sin(leftAngle * Math.PI / 180);
                            simState = {
                                phase: 'down',
                                x: 0,
                                y: leftH,
                                vx: 0,
                                vy: 0
                            };
                            trail = [];
                            t0 = null;
                            prevTime = null;
                        }
                        resetSim();

                        function draw(timestamp) {
                            if (prevTime === null) prevTime = timestamp;
                            var dt = Math.min((timestamp - prevTime) / 1000, 0.03);
                            prevTime = timestamp;

                            var thetaL = leftAngle * Math.PI / 180;
                            var thetaR = params.rightAngle * Math.PI / 180;

                            // Physics
                            var leftBaseX = leftH / Math.tan(thetaL);
                            var rightBaseLen = (thetaR > 0.01) ? leftH / Math.sin(thetaR) : 500;
                            var rightEndX = leftBaseX + (thetaR > 0.01 ? leftH / Math.tan(thetaR) : 18);

                            // Phases: down left ramp, across flat, up right ramp
                            for (var step = 0; step < 5; step++) {
                                var subdt = dt / 5;
                                if (simState.phase === 'down') {
                                    var aDown = g * Math.sin(thetaL);
                                    var speed = Math.sqrt(simState.vx * simState.vx + simState.vy * simState.vy) + aDown * subdt;
                                    simState.vx = speed * Math.cos(thetaL);
                                    simState.vy = -speed * Math.sin(thetaL);
                                    simState.x += simState.vx * subdt;
                                    simState.y += simState.vy * subdt;
                                    if (simState.y <= 0) {
                                        simState.y = 0;
                                        simState.vy = 0;
                                        simState.phase = 'flat';
                                    }
                                } else if (simState.phase === 'flat') {
                                    simState.x += simState.vx * subdt;
                                    if (simState.x >= leftBaseX && thetaR > 0.01) {
                                        simState.phase = 'up';
                                    }
                                } else if (simState.phase === 'up') {
                                    var aUp = -g * Math.sin(thetaR);
                                    var spd = Math.sqrt(simState.vx * simState.vx + simState.vy * simState.vy);
                                    spd = Math.max(0, spd + aUp * subdt);
                                    if (spd < 0.01) {
                                        simState.phase = 'done';
                                    } else {
                                        simState.vx = spd * Math.cos(thetaR);
                                        simState.vy = spd * Math.sin(thetaR);
                                        simState.x += simState.vx * subdt;
                                        simState.y += simState.vy * subdt;
                                    }
                                }
                            }

                            // Reset when done or off screen
                            if (simState.phase === 'done') {
                                setTimeout(function() { resetSim(); }, 1500);
                                simState.phase = 'pause';
                            }
                            if (simState.x > 20) {
                                resetSim();
                            }

                            viz.clear();

                            var ctx = viz.ctx;

                            // Left ramp
                            viz.drawSegment(0, leftH, leftBaseX, 0, viz.colors.text, 2);

                            // Flat ground from left ramp to right ramp start
                            viz.drawSegment(leftBaseX, 0, rightEndX > 18 ? 20 : leftBaseX, 0, viz.colors.text, 2);

                            // Right ramp
                            if (thetaR > 0.01) {
                                viz.drawSegment(leftBaseX, 0, rightEndX, leftH, viz.colors.text, 2);
                            } else {
                                // Flat: extend ground
                                viz.drawSegment(leftBaseX, 0, 20, 0, viz.colors.text, 2);
                            }

                            // Ground hatching
                            var groundY = viz.toScreen(0, -0.3)[1];
                            for (var hx = 0; hx < viz.width; hx += 15) {
                                ctx.strokeStyle = viz.colors.text + '44';
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(hx, groundY);
                                ctx.lineTo(hx - 6, groundY + 8);
                                ctx.stroke();
                            }

                            // Height reference line
                            if (thetaR > 0.01 && simState.phase !== 'pause') {
                                ctx.strokeStyle = viz.colors.yellow + '44';
                                ctx.lineWidth = 1;
                                ctx.setLineDash([4, 4]);
                                var hLineY = viz.toScreen(0, leftH)[1];
                                ctx.beginPath();
                                ctx.moveTo(0, hLineY);
                                ctx.lineTo(viz.width, hLineY);
                                ctx.stroke();
                                ctx.setLineDash([]);
                                viz.screenText('h', 10, hLineY - 8, viz.colors.yellow, 11, 'left');
                            }

                            // Trail
                            trail.push([simState.x, simState.y]);
                            if (trail.length > 300) trail.shift();
                            viz.drawTrail(trail, viz.colors.teal, 0.4);

                            // Ball
                            viz.drawBall(simState.x, simState.y, 0.25, viz.colors.teal, 3);

                            // Velocity vector
                            if (simState.phase !== 'done' && simState.phase !== 'pause') {
                                var speed2 = Math.sqrt(simState.vx * simState.vx + simState.vy * simState.vy);
                                if (speed2 > 0.3) {
                                    var vs = 0.12;
                                    viz.drawVector(simState.x, simState.y, simState.vx * vs, simState.vy * vs, viz.colors.cyan, '', 2, 8);
                                }
                            }

                            // Angle labels
                            if (leftAngle > 1) {
                                viz.drawAngle(leftBaseX, 0, Math.PI - thetaL, Math.PI, 1.2, viz.colors.orange, leftAngle + '°');
                            }
                            if (params.rightAngle > 1) {
                                viz.drawAngle(leftBaseX, 0, 0, thetaR, 1.2, viz.colors.green, params.rightAngle + '°');
                            }

                            // Info
                            var spDisplay = Math.sqrt(simState.vx * simState.vx + simState.vy * simState.vy);
                            viz.screenText('Right ramp angle: ' + params.rightAngle + '°', 15, 20, viz.colors.white, 13, 'left');
                            viz.screenText('Speed: ' + spDisplay.toFixed(1) + ' m/s', 15, 38, viz.colors.cyan, 13, 'left');
                            viz.screenText('Height: ' + simState.y.toFixed(2) + ' m', 15, 56, viz.colors.yellow, 13, 'left');
                            if (params.rightAngle < 3) {
                                viz.screenText('Flat surface: ball rolls forever!', viz.width / 2, 25, viz.colors.gold, 15, 'center');
                            }
                        }

                        viz.animate(draw);

                        VizEngine.createSlider(controls, 'Right ramp angle (°)', 0, 50, params.rightAngle, 1, function(v) { params.rightAngle = v; resetSim(); });
                        VizEngine.createButton(controls, 'Reset', function() { resetSim(); });

                        return viz;
                    }
                }
            ]
        },
        // ======================== Section 2 ========================
        {
            id: 'law-of-inertia',
            title: 'The Law of Inertia',
            content: `
<h2>Newton's First Law: The Law of Inertia</h2>

<p>Newton refined Galileo's insight into a precise law, the first of his three laws of motion:</p>

<div class="env-block env-theorem">
<div class="env-header">Newton's First Law (Law of Inertia)</div>
<div class="env-body">
<p>An object at rest remains at rest, and an object in motion continues in motion with constant velocity (same speed and direction), unless acted upon by a net external force.</p>
<p>Equivalently: if \\(\\vec{F}_{\\text{net}} = 0\\), then \\(\\vec{v} = \\text{constant}\\).</p>
</div>
</div>

<div class="env-block env-definition">
<div class="env-header">Definition 6.1 — Inertia</div>
<div class="env-body">
<p><strong>Inertia</strong> is the tendency of an object to resist changes in its velocity. The measure of inertia is <strong>mass</strong>: the greater the mass, the harder it is to change the object's motion.</p>
</div>
</div>

<div class="env-block env-remark">
<div class="env-header">What the First Law Really Says</div>
<div class="env-body">
<p>The first law does two things: (1) it defines what happens when no force acts (the object keeps doing what it is already doing), and (2) it defines the existence of <strong>inertial reference frames</strong>, the special class of observers for whom this law holds. A passenger in a smoothly cruising airplane is in an inertial frame; a passenger in a swerving car is not.</p>
</div>
</div>

<h3>Key Implications</h3>

<ul>
<li><strong>"At rest" is just a special case of "constant velocity"</strong> (namely \\(v = 0\\)).</li>
<li><strong>Force causes acceleration, not velocity.</strong> A constant velocity requires <em>zero</em> net force.</li>
<li><strong>Direction matters.</strong> An object moving in a circle is accelerating (changing direction) even at constant speed, so a force must be acting.</li>
</ul>

<div class="env-block env-example">
<div class="env-header">Example 6.2</div>
<div class="env-body">
<p>A spacecraft in deep space (far from any star) fires its engines for 10 seconds and then shuts them off. What happens?</p>
<p><strong>Answer.</strong> During the 10 seconds, the engines exert a force, and the spacecraft accelerates. After the engines shut off, \\(F_{\\text{net}} = 0\\), so the spacecraft continues at whatever velocity it reached, forever. No fuel is needed to maintain speed in space, only to change it.</p>
</div>
</div>

<div class="env-block env-example">
<div class="env-header">Example 6.3</div>
<div class="env-body">
<p>You slide a book across a table and it stops. Does this violate Newton's First Law?</p>
<p><strong>Answer.</strong> No. The net force is not zero: friction acts on the book, decelerating it. If you could eliminate friction (say, on an air hockey table), the book (puck) would slide much further. On a perfect frictionless surface, it would slide forever.</p>
</div>
</div>
`,
            exercises: [
                {
                    question: 'A ball rolls along a perfectly frictionless, level floor at 5 m/s. What is its speed after 1 minute? After 1 hour? After 1 year?',
                    hint: 'What is the net force on the ball?',
                    solution: 'The net force is zero (no friction, level floor, no air resistance in the idealization). By Newton\'s First Law, the ball continues at 5 m/s. Its speed is 5 m/s after 1 minute, 1 hour, and 1 year.'
                },
                {
                    question: 'A car is cruising on a highway at constant 100 km/h. The engine is running. Is the net force zero?',
                    hint: 'Constant velocity means constant speed AND constant direction.',
                    solution: 'Yes, the net force is zero. The engine provides a forward force that exactly balances friction and air resistance. The net force is zero, so the velocity is constant. The engine is needed not to "maintain speed" in a fundamental sense, but to overcome friction.'
                }
            ],
            visualizations: []
        },
        // ======================== Section 3 ========================
        {
            id: 'inertial-frames',
            title: 'Inertial Frames',
            content: `
<h2>Inertial Reference Frames</h2>

<div class="env-block env-definition">
<div class="env-header">Definition 6.2 — Inertial Reference Frame</div>
<div class="env-body">
<p>An <strong>inertial reference frame</strong> is one in which Newton's First Law holds: an object with no net force on it moves in a straight line at constant speed (or remains at rest).</p>
</div>
</div>

<p>Any frame moving at constant velocity relative to an inertial frame is also inertial. A train moving at constant velocity on straight tracks is (approximately) an inertial frame. A train accelerating, braking, or going around a curve is <strong>not</strong>.</p>

<div class="env-block env-remark">
<div class="env-header">Non-Inertial Frames and Fictitious Forces</div>
<div class="env-body">
<p>In a non-inertial frame (accelerating elevator, rotating merry-go-round, braking car), objects appear to accelerate without any real force acting. To "fix" Newton's laws in these frames, we invent <strong>fictitious forces</strong> (pseudo-forces):</p>
<ul>
<li><strong>Centrifugal force:</strong> appears in a rotating frame, pushes outward.</li>
<li><strong>Coriolis force:</strong> appears when an object moves in a rotating frame.</li>
<li><strong>Pseudo-force in a braking car:</strong> everything appears to lurch forward.</li>
</ul>
<p>These forces are <em>not real</em>; they are artifacts of analyzing motion in an accelerating frame. In an inertial frame, they disappear.</p>
</div>
</div>

<div class="env-block env-example">
<div class="env-header">Example 6.4</div>
<div class="env-body">
<p>You are standing in a bus that suddenly brakes. You lurch forward. From your (non-inertial) reference frame, a mysterious "force" pushed you. From the sidewalk (inertial frame), what actually happened?</p>
<p><strong>Answer.</strong> From the sidewalk: the bus decelerates, but you (by inertia) keep moving at the original speed. Your feet slow down with the bus (friction on the floor), but your upper body continues forward. No mysterious force is needed; it is just inertia.</p>
</div>
</div>

<div class="env-block env-example">
<div class="env-header">Example 6.5</div>
<div class="env-body">
<p>Is Earth an inertial frame?</p>
<p><strong>Answer.</strong> Approximately, yes, for most purposes. Earth rotates and orbits the Sun, so strictly it is non-inertial. But the accelerations are tiny (\\(a_c \\approx 0.034\\) m/s\\(^2\\) from rotation, \\(\\approx 0.006\\) m/s\\(^2\\) from orbit) compared to \\(g \\approx 9.8\\) m/s\\(^2\\). For everyday physics, Earth is "inertial enough." Only for large-scale phenomena (weather patterns, Foucault pendulum, long-range artillery) do Coriolis effects matter.</p>
</div>
</div>
`,
            exercises: [
                {
                    question: 'You are in an elevator accelerating upward. A ball you release from rest "falls" to the floor faster than usual. Is the elevator an inertial frame? What fictitious force would you need to explain this?',
                    hint: 'In your frame, the ball has extra downward acceleration.',
                    solution: 'No, the accelerating elevator is not an inertial frame. From the elevator frame, you would need a fictitious force \\(F_{\\text{fict}} = ma\\) downward (where \\(a\\) is the elevator\'s upward acceleration) to explain the ball\'s extra acceleration. From the ground (inertial frame), the explanation is simpler: the ball falls at \\(g\\), but the floor accelerates upward at \\(a\\), so they meet sooner.'
                },
                {
                    question: 'Two trains pass each other. Train A moves east at 60 km/h, Train B moves west at 80 km/h (both relative to the ground). What is the velocity of B as seen from A? Is A an inertial frame?',
                    hint: 'If both trains move at constant velocity in straight lines, they are both inertial.',
                    solution: 'From A, B moves west at \\(60 + 80 = 140\\) km/h. Yes, A is an inertial frame (assuming constant velocity on straight tracks), because any frame in uniform motion relative to the ground (an inertial frame) is also inertial.'
                }
            ],
            visualizations: []
        },
        // ======================== Section 4 ========================
        {
            id: 'thought-experiments',
            title: 'Thought Experiments',
            content: `
<h2>Thought Experiments on Inertia</h2>

<div class="env-block env-intuition">
<div class="env-header">Why Thought Experiments Matter</div>
<div class="env-body">
<p>Newton's First Law cannot be directly tested in a single experiment (you cannot perfectly eliminate all forces). Instead, it is validated indirectly: every time we reduce friction, objects travel further before stopping. The law extrapolates to the idealized limit. Let us explore several thought experiments and demonstrations that illuminate inertia.</p>
</div>
</div>

<h3>1. The Tablecloth Pull</h3>

<p>A classic physics demonstration: place dishes on a tablecloth, then yank the cloth out quickly. The dishes remain in place (approximately). Why? The cloth slides under the dishes so quickly that friction acts for too short a time to significantly accelerate the heavy dishes. Inertia keeps them where they are.</p>

<h3>2. The Space Push</h3>

<p>Imagine pushing a ball in empty space (no friction, no gravity, no air). It accelerates while you push. The instant you stop pushing, the ball continues at its current velocity, straight-line, constant speed, forever. There is nothing to slow it down. This is the "natural" state of motion, not "being at rest."</p>

<h3>3. The Bus Braking</h3>

<p>Standing passengers in a bus that suddenly brakes lean forward. Their feet (connected to the bus via friction) decelerate with the bus, but their upper bodies, due to inertia, continue at the original speed. The result: they tip forward.</p>

<div class="viz-placeholder" data-viz="space-vs-friction-viz"></div>

<h3>4. Coins on a Card</h3>

<p>Place a coin on a card on top of a glass. Flick the card sideways. The card flies out, but the coin drops into the glass. The coin's inertia resists the horizontal motion; only the small friction force from the quickly moving card acts, which is insufficient to accelerate the coin enough.</p>

<div class="env-block env-example">
<div class="env-header">Example 6.6</div>
<div class="env-body">
<p>Why do seatbelts save lives?</p>
<p><strong>Answer.</strong> In a collision, the car decelerates rapidly. Without a seatbelt, your body continues forward at the car's original speed (inertia). The seatbelt applies a force to decelerate you along with the car, preventing you from hitting the windshield. Airbags do the same thing over a larger area and longer time.</p>
</div>
</div>
`,
            exercises: [
                {
                    question: 'Explain, using Newton\'s First Law, why it is harder to pull a tablecloth from under dishes when the cloth is pulled slowly vs. quickly.',
                    hint: 'Think about the time friction acts on the dishes.',
                    solution: 'When pulled slowly, friction between the cloth and dishes acts for a longer time, giving the friction force more time to accelerate the dishes (impulse = force times time). When pulled quickly, friction acts for a very short time, so the dishes barely move. The dishes\' inertia means they need a significant impulse to change their velocity.'
                },
                {
                    question: 'A ball is thrown straight up from a moving train (constant velocity). Where does it land relative to the thrower?',
                    hint: 'In the train\'s frame (which is inertial), what does the throw look like?',
                    solution: 'The ball lands back in the thrower\'s hands. In the train\'s inertial frame, the ball goes straight up and comes straight down. From the ground, the ball follows a parabolic trajectory, but its horizontal velocity matches the train\'s, so it stays directly above the thrower at all times.'
                }
            ],
            visualizations: [
                {
                    id: 'space-vs-friction-viz',
                    title: 'Space vs. Ground: The Role of Friction',
                    description: 'Side-by-side comparison: push a ball in space (no friction) vs. on the ground (with friction). In space, it drifts forever. On the ground, it stops.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 25, originX: 60, originY: 200 });
                        var params = { friction: 0.3 };

                        var state = {
                            spaceX: 2, spaceV: 0,
                            groundX: 2, groundV: 0,
                            pushed: false, pushT: 0, phase: 'idle'
                        };
                        var spaceTrail = [];
                        var groundTrail = [];
                        var prevTime = null;

                        function resetState() {
                            state.spaceX = 2; state.spaceV = 0;
                            state.groundX = 2; state.groundV = 0;
                            state.pushed = false; state.phase = 'idle';
                            spaceTrail = [];
                            groundTrail = [];
                            prevTime = null;
                        }

                        function draw(timestamp) {
                            if (prevTime === null) prevTime = timestamp;
                            var dt = Math.min((timestamp - prevTime) / 1000, 0.05);
                            prevTime = timestamp;

                            var midY = viz.height / 2;

                            // Physics
                            if (state.phase === 'pushing') {
                                state.pushT += dt;
                                var pushForce = 5;
                                state.spaceV += pushForce * dt;
                                state.groundV += pushForce * dt;
                                if (state.pushT > 0.5) {
                                    state.phase = 'coasting';
                                }
                            } else if (state.phase === 'coasting') {
                                // Space: no friction
                                // Ground: friction decelerates
                                if (state.groundV > 0) {
                                    state.groundV -= params.friction * 9.8 * dt;
                                    if (state.groundV < 0) state.groundV = 0;
                                }
                            }

                            state.spaceX += state.spaceV * dt;
                            state.groundX += state.groundV * dt;

                            // Wrap
                            if (state.spaceX > 22) {
                                state.spaceX = 22;
                                state.spaceV = state.spaceV; // keep going conceptually
                            }

                            viz.clear();
                            var ctx = viz.ctx;

                            // Divider
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.moveTo(0, midY);
                            ctx.lineTo(viz.width, midY);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Labels
                            viz.screenText('SPACE (no friction)', viz.width / 2, 18, viz.colors.cyan, 15, 'center');
                            viz.screenText('GROUND (with friction)', viz.width / 2, midY + 18, viz.colors.orange, 15, 'center');

                            // === SPACE section (top half) ===
                            var spaceOY = midY / 2; // centre of top half

                            // Stars
                            var seed2 = 137;
                            for (var i = 0; i < 40; i++) {
                                seed2 = (seed2 * 1103515245 + 12345) & 0x7fffffff;
                                var starX = seed2 % viz.width;
                                seed2 = (seed2 * 1103515245 + 12345) & 0x7fffffff;
                                var starY = seed2 % (midY - 30) + 30;
                                ctx.fillStyle = 'rgba(255,255,255,0.15)';
                                ctx.beginPath();
                                ctx.arc(starX, starY, 0.8, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            // Space ball
                            var sbx = viz.toScreen(state.spaceX, 0)[0];
                            ctx.save();
                            ctx.shadowColor = viz.colors.cyan;
                            ctx.shadowBlur = 20;
                            var grad = ctx.createRadialGradient(sbx, spaceOY, 3, sbx, spaceOY, 25);
                            grad.addColorStop(0, viz.colors.cyan + '88');
                            grad.addColorStop(1, viz.colors.cyan + '00');
                            ctx.fillStyle = grad;
                            ctx.beginPath();
                            ctx.arc(sbx, spaceOY, 25, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.fillStyle = viz.colors.cyan;
                            ctx.beginPath();
                            ctx.arc(sbx, spaceOY, 10, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.fillStyle = '#ffffff44';
                            ctx.beginPath();
                            ctx.arc(sbx - 3, spaceOY - 3, 3, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.restore();

                            // Space trail
                            if (state.spaceV > 0.1) {
                                spaceTrail.push(sbx);
                                if (spaceTrail.length > 200) spaceTrail.shift();
                                for (var si = 1; si < spaceTrail.length; si++) {
                                    var alpha = si / spaceTrail.length * 0.5;
                                    ctx.strokeStyle = viz.colors.cyan;
                                    ctx.globalAlpha = alpha;
                                    ctx.lineWidth = 1 + (si / spaceTrail.length) * 2;
                                    ctx.beginPath();
                                    ctx.moveTo(spaceTrail[si - 1], spaceOY);
                                    ctx.lineTo(spaceTrail[si], spaceOY);
                                    ctx.stroke();
                                }
                                ctx.globalAlpha = 1;
                            }

                            // Space velocity arrow
                            if (state.spaceV > 0.1) {
                                var arrowLen = state.spaceV * 8;
                                ctx.save();
                                ctx.shadowColor = viz.colors.cyan;
                                ctx.shadowBlur = 6;
                                ctx.strokeStyle = viz.colors.green;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                ctx.moveTo(sbx + 15, spaceOY);
                                ctx.lineTo(sbx + 15 + arrowLen, spaceOY);
                                ctx.stroke();
                                ctx.fillStyle = viz.colors.green;
                                ctx.beginPath();
                                ctx.moveTo(sbx + 15 + arrowLen + 8, spaceOY);
                                ctx.lineTo(sbx + 15 + arrowLen - 2, spaceOY - 5);
                                ctx.lineTo(sbx + 15 + arrowLen - 2, spaceOY + 5);
                                ctx.closePath();
                                ctx.fill();
                                ctx.restore();
                            }

                            viz.screenText('v = ' + state.spaceV.toFixed(1) + ' m/s', sbx, spaceOY - 22, viz.colors.cyan, 11, 'center');

                            // === GROUND section (bottom half) ===
                            var groundOY = midY + (viz.height - midY) / 2;

                            // Ground surface
                            ctx.fillStyle = '#1a1a10';
                            ctx.fillRect(0, groundOY + 12, viz.width, viz.height - groundOY - 12);
                            ctx.strokeStyle = viz.colors.text + '88';
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(0, groundOY + 12);
                            ctx.lineTo(viz.width, groundOY + 12);
                            ctx.stroke();
                            // Hatching
                            for (var gx2 = 0; gx2 < viz.width; gx2 += 12) {
                                ctx.strokeStyle = viz.colors.text + '33';
                                ctx.beginPath();
                                ctx.moveTo(gx2, groundOY + 12);
                                ctx.lineTo(gx2 - 5, groundOY + 20);
                                ctx.stroke();
                            }

                            // Ground ball
                            var gbx = viz.toScreen(state.groundX, 0)[0];
                            ctx.save();
                            ctx.shadowColor = viz.colors.orange;
                            ctx.shadowBlur = 15;
                            var grad2 = ctx.createRadialGradient(gbx, groundOY, 3, gbx, groundOY, 22);
                            grad2.addColorStop(0, viz.colors.orange + '66');
                            grad2.addColorStop(1, viz.colors.orange + '00');
                            ctx.fillStyle = grad2;
                            ctx.beginPath();
                            ctx.arc(gbx, groundOY, 22, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath();
                            ctx.arc(gbx, groundOY, 10, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.fillStyle = '#ffffff33';
                            ctx.beginPath();
                            ctx.arc(gbx - 3, groundOY - 3, 3, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.restore();

                            // Ground trail
                            if (state.groundV > 0.05 || groundTrail.length > 0) {
                                if (state.groundV > 0.05) groundTrail.push(gbx);
                                if (groundTrail.length > 200) groundTrail.shift();
                                for (var gi = 1; gi < groundTrail.length; gi++) {
                                    var galpha = gi / groundTrail.length * 0.5;
                                    ctx.strokeStyle = viz.colors.orange;
                                    ctx.globalAlpha = galpha;
                                    ctx.lineWidth = 1 + (gi / groundTrail.length) * 2;
                                    ctx.beginPath();
                                    ctx.moveTo(groundTrail[gi - 1], groundOY);
                                    ctx.lineTo(groundTrail[gi], groundOY);
                                    ctx.stroke();
                                }
                                ctx.globalAlpha = 1;
                            }

                            // Friction arrow (if moving)
                            if (state.groundV > 0.1) {
                                var fLen = params.friction * 30;
                                ctx.strokeStyle = viz.colors.red;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.moveTo(gbx - 14, groundOY);
                                ctx.lineTo(gbx - 14 - fLen, groundOY);
                                ctx.stroke();
                                ctx.fillStyle = viz.colors.red;
                                ctx.beginPath();
                                ctx.moveTo(gbx - 14 - fLen - 7, groundOY);
                                ctx.lineTo(gbx - 14 - fLen + 2, groundOY - 4);
                                ctx.lineTo(gbx - 14 - fLen + 2, groundOY + 4);
                                ctx.closePath();
                                ctx.fill();
                                viz.screenText('friction', gbx - 20 - fLen, groundOY - 12, viz.colors.red, 10, 'center');
                            }

                            // Ground velocity
                            if (state.groundV > 0.1) {
                                var garrowLen = state.groundV * 8;
                                ctx.strokeStyle = viz.colors.green;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                ctx.moveTo(gbx + 15, groundOY);
                                ctx.lineTo(gbx + 15 + garrowLen, groundOY);
                                ctx.stroke();
                                ctx.fillStyle = viz.colors.green;
                                ctx.beginPath();
                                ctx.moveTo(gbx + 15 + garrowLen + 8, groundOY);
                                ctx.lineTo(gbx + 15 + garrowLen - 2, groundOY - 5);
                                ctx.lineTo(gbx + 15 + garrowLen - 2, groundOY + 5);
                                ctx.closePath();
                                ctx.fill();
                            }

                            viz.screenText('v = ' + state.groundV.toFixed(1) + ' m/s', gbx, groundOY - 22, viz.colors.orange, 11, 'center');
                            if (state.groundV < 0.01 && state.phase === 'coasting') {
                                viz.screenText('STOPPED', gbx, groundOY + 30, viz.colors.red, 12, 'center');
                            }

                            // Push indicator
                            if (state.phase === 'pushing') {
                                viz.screenText('PUSH!', viz.width / 2, midY - 10, viz.colors.gold, 18, 'center');
                            }
                        }

                        viz.animate(draw);

                        VizEngine.createButton(controls, 'Push Both Balls!', function() {
                            resetState();
                            state.phase = 'pushing';
                            state.pushT = 0;
                        });
                        VizEngine.createSlider(controls, 'Ground friction μ', 0.05, 0.8, params.friction, 0.05, function(v) { params.friction = v; });
                        VizEngine.createButton(controls, 'Reset', function() { resetState(); });

                        return viz;
                    }
                }
            ]
        },
        // ======================== Section 5 ========================
        {
            id: 'everyday-examples',
            title: 'Everyday Examples',
            content: `
<h2>Everyday Examples of Inertia</h2>

<div class="env-block env-intuition">
<div class="env-header">Inertia Is Everywhere</div>
<div class="env-body">
<p>Once you understand inertia, you start seeing it everywhere. Every time you notice an object "wanting" to keep doing what it was doing, that is inertia at work. Here are some classic everyday demonstrations.</p>
</div>
</div>

<h3>1. Seatbelts and Car Safety</h3>

<p>In a head-on collision, the car stops suddenly, but your body (by inertia) continues at the car's original speed. Without a seatbelt, you hit the dashboard or windshield. The seatbelt applies a force that decelerates you over a longer distance and time, reducing the peak force on your body. Airbags further increase the stopping distance.</p>

<h3>2. Shaking Water Off Your Hands</h3>

<p>When you shake your hands quickly, the water droplets on your skin continue moving at the hand's speed when the hand reverses direction. The water's inertia carries it forward (off your hand) while your hand accelerates back. No force is needed to "throw" the water; you just need to stop accelerating it.</p>

<h3>3. Hammer Head Tightening</h3>

<p>To tighten a loose hammer head, you bang the end of the handle on a hard surface. The handle decelerates upon impact, but the hammer head (by inertia) continues downward, driving itself onto the handle.</p>

<h3>4. Stacked Coins</h3>

<p>Stack coins on a table. Flick the bottom coin out sharply. The coins above it drop straight down, barely displaced. Each coin's inertia resists horizontal motion; the quick flick does not transfer enough impulse.</p>

<div class="viz-placeholder" data-viz="bus-braking-viz"></div>

<h3>5. The "Tablecloth Trick"</h3>

<p>As discussed in the thought experiments section, yanking a tablecloth quickly leaves the dishes in place. The key physics: friction acts for a very short time (small impulse), so the heavy dishes (large inertia) barely accelerate.</p>

<div class="env-block env-remark">
<div class="env-header">Mass as Inertia</div>
<div class="env-body">
<p>In all these examples, heavier objects are harder to move (or stop). This is precisely what mass measures: the resistance to changes in velocity. A bowling ball is harder to start moving than a tennis ball, and also harder to stop. Both experiences reflect inertia, quantified by mass.</p>
</div>
</div>

<div class="env-block env-example">
<div class="env-header">Example 6.7</div>
<div class="env-body">
<p>Why do passengers in a car lean left when the car turns right?</p>
<p><strong>Answer.</strong> When the car turns right, the passengers' bodies continue moving in the original straight-line direction (inertia). Relative to the car, they appear to slide left. From an inertial frame outside the car, the passengers are moving in a straight line; it is the car that curves to the right beneath them.</p>
</div>
</div>

<div class="env-block env-example">
<div class="env-header">Example 6.8</div>
<div class="env-body">
<p>A truck carrying unsecured cargo brakes suddenly. What happens to the cargo?</p>
<p><strong>Answer.</strong> The cargo continues at the truck's original speed (inertia) while the truck decelerates. The cargo slides forward relative to the truck bed. If the braking is severe enough, the cargo can slam into the cab. This is why cargo must be secured.</p>
</div>
</div>
`,
            exercises: [
                {
                    question: 'Design a simple experiment to demonstrate inertia using only a glass, a playing card, and a coin.',
                    hint: 'Place the card on the glass, the coin on the card, then...?',
                    solution: 'Place the card flat on top of the glass, and the coin on top of the card directly over the opening. Flick the card horizontally with a sharp motion. The card slides out, but the coin drops straight into the glass. The coin\'s inertia means the brief friction from the fast-moving card cannot accelerate it enough horizontally; gravity pulls it straight down into the glass.'
                },
                {
                    question: 'Astronauts on the International Space Station float in "weightlessness," yet they still have mass. If an astronaut pushes off a wall, she accelerates. If she pushes a heavy equipment rack, it barely moves. Explain using inertia.',
                    hint: 'Does "weightlessness" mean "masslessness"?',
                    solution: 'Weightlessness means the astronaut is in free fall (no contact forces), not that she has no mass. Mass is still present and governs inertia. When she pushes off a wall, her small mass accelerates noticeably. The heavy rack has much more mass (inertia), so the same push produces much less acceleration. Newton\'s Second Law: \\(a = F/m\\); larger \\(m\\) means smaller \\(a\\).'
                },
                {
                    question: 'A magician pulls a tablecloth from under a full dinner setting. The cloth is 1 m long and pulled in 0.1 s. If the coefficient of kinetic friction between cloth and plate is 0.3, estimate how far the plate moves.',
                    hint: 'Find the acceleration of the plate during the pull (\\(a = \\mu_k g\\)), then use kinematics for 0.1 s.',
                    solution: 'While the cloth slides under the plate, the plate accelerates: \\(a = \\mu_k g = 0.3 \\times 9.8 = 2.94\\) m/s\\(^2\\). Over \\(t = 0.1\\) s: \\(d = \\frac{1}{2}at^2 = \\frac{1}{2}(2.94)(0.01) = 0.015\\) m = 1.5 cm. After the cloth is gone, the plate decelerates (same friction): \\(v = at = 2.94 \\times 0.1 = 0.294\\) m/s, and it stops after an additional \\(d = v^2/(2a) = 0.086/(5.88) \\approx 0.015\\) m. Total: about 3 cm. Very manageable for the audience not to notice.'
                }
            ],
            visualizations: [
                {
                    id: 'bus-braking-viz',
                    title: 'Bus Braking: Inertia in Action',
                    description: 'A bus carrying passengers brakes suddenly. Watch the passengers lean forward due to inertia. Press "Brake!" to see the effect.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 25, originX: 50, originY: 320 });

                        var state = {
                            busX: 2,
                            busV: 6,
                            braking: false,
                            brakeTime: 0,
                            // Three passengers, each with their own lean angle
                            p1Lean: 0, p2Lean: 0, p3Lean: 0,
                            p1LeanV: 0, p2LeanV: 0, p3LeanV: 0
                        };
                        var prevTime = null;

                        function resetState() {
                            state.busX = 2;
                            state.busV = 6;
                            state.braking = false;
                            state.brakeTime = 0;
                            state.p1Lean = 0; state.p2Lean = 0; state.p3Lean = 0;
                            state.p1LeanV = 0; state.p2LeanV = 0; state.p3LeanV = 0;
                            prevTime = null;
                        }

                        function draw(timestamp) {
                            if (prevTime === null) prevTime = timestamp;
                            var dt = Math.min((timestamp - prevTime) / 1000, 0.04);
                            prevTime = timestamp;

                            // Bus physics
                            if (state.braking) {
                                state.brakeTime += dt;
                                var decel = 12;
                                state.busV -= decel * dt;
                                if (state.busV < 0) state.busV = 0;

                                // Passenger lean (simple spring-damper)
                                var maxLean = 25 * Math.PI / 180;
                                var targetLean = (state.busV < 5.9) ? maxLean * Math.min(1, state.brakeTime * 3) : 0;
                                // If bus stopped, lean back
                                if (state.busV < 0.1) {
                                    targetLean = targetLean * Math.max(0, 1 - (state.brakeTime - 0.5) * 2);
                                }

                                var springK = 30, damping = 8;
                                // Passenger 1 (light)
                                var a1 = springK * (targetLean - state.p1Lean) - damping * state.p1LeanV;
                                state.p1LeanV += a1 * dt;
                                state.p1Lean += state.p1LeanV * dt;
                                // Passenger 2 (medium, slight delay)
                                var target2 = targetLean * 0.85;
                                var a2 = springK * 0.8 * (target2 - state.p2Lean) - damping * state.p2LeanV;
                                state.p2LeanV += a2 * dt;
                                state.p2Lean += state.p2LeanV * dt;
                                // Passenger 3 (heavy, more lean)
                                var target3 = targetLean * 1.1;
                                var a3 = springK * 0.6 * (target3 - state.p3Lean) - damping * 0.7 * state.p3LeanV;
                                state.p3LeanV += a3 * dt;
                                state.p3Lean += state.p3LeanV * dt;
                            }

                            state.busX += state.busV * dt;
                            if (state.busX > 22) {
                                state.busX = 2;
                            }

                            viz.clear();
                            var ctx = viz.ctx;

                            // Road
                            ctx.fillStyle = '#1a1a10';
                            var roadY = viz.toScreen(0, -1)[1];
                            ctx.fillRect(0, roadY, viz.width, viz.height - roadY);
                            ctx.strokeStyle = viz.colors.yellow + '88';
                            ctx.lineWidth = 2;
                            ctx.setLineDash([20, 15]);
                            ctx.beginPath();
                            ctx.moveTo(0, roadY + 10);
                            ctx.lineTo(viz.width, roadY + 10);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Bus body
                            var busSx = viz.toScreen(state.busX, 0)[0];
                            var busW = 280, busH = 130;
                            var busY = roadY - busH;

                            // Bus glow
                            ctx.save();
                            ctx.shadowColor = viz.colors.blue;
                            ctx.shadowBlur = 15;
                            ctx.fillStyle = viz.colors.blue + '33';
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            // Rounded bus shape
                            var br = 10;
                            ctx.beginPath();
                            ctx.moveTo(busSx + br, busY);
                            ctx.lineTo(busSx + busW - br, busY);
                            ctx.quadraticCurveTo(busSx + busW, busY, busSx + busW, busY + br);
                            ctx.lineTo(busSx + busW, busY + busH - br);
                            ctx.quadraticCurveTo(busSx + busW, busY + busH, busSx + busW - br, busY + busH);
                            ctx.lineTo(busSx + br, busY + busH);
                            ctx.quadraticCurveTo(busSx, busY + busH, busSx, busY + busH - br);
                            ctx.lineTo(busSx, busY + br);
                            ctx.quadraticCurveTo(busSx, busY, busSx + br, busY);
                            ctx.closePath();
                            ctx.fill();
                            ctx.stroke();
                            ctx.restore();

                            // Windows
                            ctx.fillStyle = viz.colors.bg + 'cc';
                            ctx.strokeStyle = viz.colors.blue + '66';
                            ctx.lineWidth = 1;
                            var winW = 50, winH = 40, winY = busY + 15;
                            for (var wi = 0; wi < 4; wi++) {
                                var wx = busSx + 25 + wi * 62;
                                ctx.fillRect(wx, winY, winW, winH);
                                ctx.strokeRect(wx, winY, winW, winH);
                            }

                            // Wheels
                            var wheelR = 14;
                            var wheelY2 = busY + busH;
                            ctx.fillStyle = viz.colors.text;
                            ctx.beginPath();
                            ctx.arc(busSx + 50, wheelY2, wheelR, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.beginPath();
                            ctx.arc(busSx + busW - 50, wheelY2, wheelR, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.fillStyle = viz.colors.grid;
                            ctx.beginPath();
                            ctx.arc(busSx + 50, wheelY2, wheelR - 4, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.beginPath();
                            ctx.arc(busSx + busW - 50, wheelY2, wheelR - 4, 0, Math.PI * 2);
                            ctx.fill();

                            // Passengers (stick figures with lean)
                            function drawPassenger(px, lean, color, label) {
                                var footY = busY + busH - 10;
                                var hipY = footY - 35;
                                var headY = hipY - 40;
                                var headR = 8;

                                // Apply lean (rotate upper body around hip)
                                var dx = Math.sin(lean);
                                var dy = -Math.cos(lean);

                                var shoulderX = px + dx * 25;
                                var shoulderY = hipY + dy * 25;
                                var headX = px + dx * 42;
                                var headYpos = hipY + dy * 42;

                                // Legs
                                ctx.strokeStyle = color;
                                ctx.lineWidth = 3;
                                ctx.beginPath();
                                ctx.moveTo(px - 8, footY);
                                ctx.lineTo(px, hipY);
                                ctx.stroke();
                                ctx.beginPath();
                                ctx.moveTo(px + 8, footY);
                                ctx.lineTo(px, hipY);
                                ctx.stroke();

                                // Body
                                ctx.beginPath();
                                ctx.moveTo(px, hipY);
                                ctx.lineTo(shoulderX, shoulderY);
                                ctx.stroke();

                                // Arms
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.moveTo(shoulderX, shoulderY);
                                ctx.lineTo(shoulderX + Math.sin(lean + 0.3) * 18, shoulderY + 18);
                                ctx.stroke();
                                ctx.beginPath();
                                ctx.moveTo(shoulderX, shoulderY);
                                ctx.lineTo(shoulderX + Math.sin(lean - 0.3) * 18, shoulderY + 18);
                                ctx.stroke();

                                // Head
                                ctx.fillStyle = color;
                                ctx.beginPath();
                                ctx.arc(headX, headYpos, headR, 0, Math.PI * 2);
                                ctx.fill();

                                // Label
                                viz.screenText(label, px, footY + 14, color, 9, 'center');
                            }

                            drawPassenger(busSx + 80, state.p1Lean, viz.colors.cyan, '');
                            drawPassenger(busSx + 150, state.p2Lean, viz.colors.green, '');
                            drawPassenger(busSx + 220, state.p3Lean, viz.colors.orange, '');

                            // Brake lights
                            if (state.braking && state.busV > 0) {
                                ctx.save();
                                ctx.shadowColor = viz.colors.red;
                                ctx.shadowBlur = 20;
                                ctx.fillStyle = viz.colors.red;
                                ctx.beginPath();
                                ctx.arc(busSx + busW - 5, busY + busH - 30, 6, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.beginPath();
                                ctx.arc(busSx + busW - 5, busY + busH - 50, 6, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.restore();
                            }

                            // Info
                            viz.screenText('Bus speed: ' + state.busV.toFixed(1) + ' m/s', 15, 20, viz.colors.white, 14, 'left');
                            if (state.braking && state.busV < 0.1) {
                                viz.screenText('STOPPED', viz.width / 2, 50, viz.colors.red, 20, 'center');
                                viz.screenText('Passengers lean forward due to INERTIA', viz.width / 2, 75, viz.colors.yellow, 13, 'center');
                            } else if (state.braking) {
                                viz.screenText('BRAKING!', viz.width / 2, 50, viz.colors.red, 20, 'center');
                            } else {
                                viz.screenText('Cruising at constant velocity', viz.width / 2, 50, viz.colors.green, 13, 'center');
                            }
                        }

                        viz.animate(draw);

                        VizEngine.createButton(controls, 'Brake!', function() {
                            if (state.busV < 0.5) {
                                resetState();
                            } else {
                                state.braking = true;
                                state.brakeTime = 0;
                            }
                        });
                        VizEngine.createButton(controls, 'Reset', function() { resetState(); });

                        return viz;
                    }
                }
            ]
        }
    ]
});
