// === Chapter 8: Newton's Third Law ===
(function() {
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch08',
    number: 8,
    title: "Newton's Third Law",
    subtitle: 'Every force comes in a pair',
    sections: [
        // ===== Section 0: Action equals reaction =====
        {
            id: 'action-reaction',
            title: 'Action Equals Reaction',
            content: `
<h2>Forces Always Come in Pairs</h2>

<p>Newton's Third Law is simple to state and surprisingly deep. Every textbook has the same sentence, but truly understanding it takes more thought than most people realize.</p>

<div class="env-block theorem">
<strong>Newton's Third Law</strong><br>
If object A exerts a force on object B, then object B simultaneously exerts a force on object A that is equal in magnitude and opposite in direction:
\\[\\vec{F}_{A \\to B} = -\\vec{F}_{B \\to A}\\]
</div>

<p>Every force in the universe has a partner. You push on the wall, the wall pushes back on you. The Earth pulls you down (gravity), you pull the Earth up. A hammer hits a nail, the nail hits back on the hammer. There are no exceptions. No isolated forces exist.</p>

<h3>Key Features of Third-Law Pairs</h3>

<ul>
<li><strong>Same magnitude:</strong> The two forces are always exactly equal in size, regardless of the masses of the objects. When you push on a wall with \\(50\\,\\text{N}\\), the wall pushes on you with exactly \\(50\\,\\text{N}\\).</li>
<li><strong>Opposite direction:</strong> The two forces point in exactly opposite directions.</li>
<li><strong>Different objects:</strong> The two forces act on <em>different</em> objects. This is the most important point and the source of nearly all confusion.</li>
<li><strong>Same type of force:</strong> If A pushes B by contact, then B pushes A by contact. If A pulls B by gravity, then B pulls A by gravity. The force type is always the same.</li>
<li><strong>Simultaneous:</strong> The two forces appear and disappear at the same instant. There is no delay.</li>
</ul>

<div class="env-block remark">
<strong>Notation</strong><br>
We write \\(\\vec{F}_{A \\to B}\\) to mean "the force exerted BY A ON B." The third law says \\(\\vec{F}_{A \\to B} = -\\vec{F}_{B \\to A}\\). Always be explicit about which object exerts and which receives the force.
</div>

<div class="viz-placeholder" data-viz="ch08-collision"></div>
`,
            visualizations: [
                {
                    id: 'ch08-collision',
                    title: 'Collision Force Pairs',
                    description: 'Two glowing balls collide. During contact, equal-and-opposite force vectors appear with real-time magnitude readout.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { height: 320, originX: 400, originY: 160, scale: 30 });

                        var m1 = 3;
                        var m2 = 1.5;
                        var v1 = 3;
                        var v2 = -2;
                        var x1, x2, vv1, vv2;
                        var r1 = 0.6, r2 = 0.45;
                        var contactForce = 0;
                        var kSpring = 800;
                        var trail1 = [];
                        var trail2 = [];
                        var running = false;
                        var time = 0;

                        function resetState() {
                            x1 = -6; x2 = 4;
                            vv1 = v1; vv2 = v2;
                            contactForce = 0;
                            trail1 = []; trail2 = [];
                            time = 0;
                        }
                        resetState();

                        VizEngine.createSlider(controls, 'm\u2081 (kg)', 0.5, 8, m1, 0.5, function(v) { m1 = v; });
                        VizEngine.createSlider(controls, 'm\u2082 (kg)', 0.5, 8, m2, 0.5, function(v) { m2 = v; });
                        VizEngine.createSlider(controls, 'v\u2081 (m/s)', 0, 8, v1, 0.5, function(v) { v1 = v; });
                        VizEngine.createSlider(controls, 'v\u2082 (m/s)', -8, 0, v2, 0.5, function(v) { v2 = v; });
                        var playBtn = VizEngine.createButton(controls, 'Launch', function() {
                            if (!running) { resetState(); vv1 = v1; vv2 = v2; running = true; playBtn.textContent = 'Pause'; }
                            else { running = !running; playBtn.textContent = running ? 'Pause' : 'Resume'; }
                        });
                        VizEngine.createButton(controls, 'Reset', function() {
                            running = false; resetState(); playBtn.textContent = 'Launch';
                        });

                        var dt = 1 / 60;

                        viz.animate(function(t) {
                            if (running) {
                                time += dt;
                                // Soft-sphere contact model
                                var overlap = (r1 + r2) - (x2 - x1);
                                if (overlap > 0) {
                                    contactForce = kSpring * overlap;
                                    var a1 = -contactForce / m1;
                                    var a2 = contactForce / m2;
                                    // Note: force on ball 1 is to the LEFT (negative) since ball 2 pushes it back
                                    // Actually ball 1 is on the left, so contact pushes ball1 left and ball2 right
                                    // Wait: ball 1 moves right, ball 2 moves left. On contact:
                                    // ball 1 gets pushed LEFT (decelerated), ball 2 gets pushed RIGHT (decelerated)
                                    a1 = -contactForce / m1;
                                    a2 = contactForce / m2;
                                    vv1 += a1 * dt;
                                    vv2 += a2 * dt;
                                } else {
                                    contactForce = 0;
                                }

                                x1 += vv1 * dt;
                                x2 += vv2 * dt;

                                trail1.push([x1, 0]);
                                trail2.push([x2, 0]);
                                if (trail1.length > 200) trail1.shift();
                                if (trail2.length > 200) trail2.shift();
                            }

                            viz.clear();

                            // Trails
                            if (trail1.length > 1) viz.drawTrail(trail1, viz.colors.orange, 0.3);
                            if (trail2.length > 1) viz.drawTrail(trail2, viz.colors.cyan, 0.3);

                            // Ball 1
                            viz.drawBall(x1, 0, r1, viz.colors.orange, 2.5);
                            viz.drawText('m\u2081', x1, -r1 - 0.5, viz.colors.orange, 12);

                            // Ball 2
                            viz.drawBall(x2, 0, r2, viz.colors.cyan, 2.5);
                            viz.drawText('m\u2082', x2, -r2 - 0.5, viz.colors.cyan, 12);

                            // Force vectors during contact
                            if (contactForce > 0.5) {
                                var fScale = contactForce / 200;
                                // Force on ball 1: pushed LEFT (negative x)
                                viz.drawVector(x1, 0, -fScale * 3, 0, viz.colors.red, '', 3, 12);
                                // Force on ball 2: pushed RIGHT (positive x)
                                viz.drawVector(x2, 0, fScale * 3, 0, viz.colors.green, '', 3, 12);

                                // Force magnitude readout
                                viz.screenText('|F| = ' + contactForce.toFixed(0) + ' N', viz.width / 2, 25, viz.colors.gold, 16);
                                viz.screenText('F\u2081\u2082 = ' + (-contactForce).toFixed(0) + ' N (on m\u2081)', viz.width / 2 - 120, 50, viz.colors.red, 12);
                                viz.screenText('F\u2082\u2081 = +' + contactForce.toFixed(0) + ' N (on m\u2082)', viz.width / 2 + 120, 50, viz.colors.green, 12);

                                // "Equal and opposite" glow label
                                var pulse = 0.5 + 0.5 * Math.sin(t * 0.008);
                                var ctx = viz.ctx;
                                ctx.save();
                                ctx.globalAlpha = pulse;
                                viz.screenText('EQUAL AND OPPOSITE', viz.width / 2, 75, viz.colors.gold, 14);
                                ctx.restore();
                            }

                            // Velocity labels
                            viz.screenText('v\u2081 = ' + vv1.toFixed(2) + ' m/s', 15, viz.height - 40, viz.colors.orange, 12, 'left');
                            viz.screenText('v\u2082 = ' + vv2.toFixed(2) + ' m/s', 15, viz.height - 20, viz.colors.cyan, 12, 'left');

                            // Momentum display
                            var p1 = m1 * vv1;
                            var p2 = m2 * vv2;
                            viz.screenText('p\u2081 = ' + p1.toFixed(2), viz.width - 15, viz.height - 40, viz.colors.orange, 12, 'right');
                            viz.screenText('p\u2082 = ' + p2.toFixed(2), viz.width - 15, viz.height - 20, viz.colors.cyan, 12, 'right');
                            viz.screenText('\u03a3p = ' + (p1 + p2).toFixed(2), viz.width - 15, viz.height - 60, viz.colors.gold, 12, 'right');
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'You push on a heavy wall with a force of \\(100\\,\\text{N}\\). The wall does not move. Does the wall push back on you? With what force?',
                    hint: 'Newton\'s Third Law applies regardless of whether anything moves.',
                    solution: 'Yes, the wall pushes back on you with exactly \\(100\\,\\text{N}\\). This is a Third Law pair: your push on the wall and the wall\'s push on you. The wall doesn\'t move because the ground provides friction to keep it in place. Your body doesn\'t fly backward because friction on your feet (from the floor) balances the wall\'s push.'
                },
                {
                    question: 'A mosquito collides with a bus. Which experiences the greater force: the mosquito or the bus?',
                    hint: 'Forces in a Third Law pair are always equal, regardless of mass.',
                    solution: 'Both experience exactly the same force (Third Law). But because \\(a = F/m\\), the mosquito (tiny mass) experiences an enormous acceleration, while the bus (huge mass) experiences a negligible acceleration. Same force, vastly different accelerations.'
                }
            ]
        },

        // ===== Section 1: Identifying pairs =====
        {
            id: 'identifying-pairs',
            title: 'Identifying Third-Law Pairs',
            content: `
<h2>How to Spot a Third-Law Pair</h2>

<p>Many students confuse Third-Law pairs with "balanced forces." They are completely different concepts. Here is a reliable test:</p>

<div class="env-block definition">
<strong>Third-Law Pair Test</strong><br>
Two forces form a Third-Law pair if and only if:
<ol>
<li>They act on <strong>different</strong> objects.</li>
<li>They are the <strong>same type</strong> of force (both gravitational, both contact, both tension, etc.).</li>
<li>If you name one force "A pushes B," the partner is "B pushes A."</li>
</ol>
</div>

<h3>Example: A Book on a Table</h3>

<p>A book sits on a table. Let us identify all the forces and their Third-Law partners.</p>

<p><strong>Forces on the book:</strong></p>
<ul>
<li>Weight \\(W\\): the Earth pulls the book down (gravitational).</li>
<li>Normal force \\(N\\): the table pushes the book up (contact).</li>
</ul>

<p>Are \\(W\\) and \\(N\\) a Third-Law pair? <strong>NO!</strong> They are both forces acting on the <em>same</em> object (the book). They happen to be equal and opposite because the book is in equilibrium, but that is Newton's Second Law (\\(F_{\\text{net}} = 0\\) because \\(a = 0\\)), not the Third Law.</p>

<div class="env-block warning">
<strong>The Most Common Confusion</strong><br>
The weight of the book and the normal force from the table are NOT a Third-Law pair. They are balanced forces on the same object. Their equality follows from \\(F_{\\text{net}} = 0\\), not from the Third Law.
</div>

<p><strong>The actual Third-Law pairs:</strong></p>
<ul>
<li>Earth pulls book down \\(\\leftrightarrow\\) Book pulls Earth up (both gravitational). The book pulls the Earth up with the same force! The Earth just doesn't noticeably accelerate because its mass is \\(\\sim 6 \\times 10^{24}\\,\\text{kg}\\).</li>
<li>Table pushes book up \\(\\leftrightarrow\\) Book pushes table down (both contact). The book pushes down on the table with the same normal force.</li>
</ul>

<div class="env-block intuition">
<strong>The sentence trick</strong><br>
To find the Third-Law partner, reverse the sentence: "A pushes B" becomes "B pushes A." If the Earth pulls the book, the partner is the book pulls the Earth. If the table pushes the book, the partner is the book pushes the table. This always works.
</div>

<h3>Example: Tug of War</h3>

<p>Two teams pull on a rope. Team A pulls with \\(500\\,\\text{N}\\) to the left; team B pulls with \\(500\\,\\text{N}\\) to the right. The rope doesn't move. Where are the Third-Law pairs?</p>

<p>The Third-Law pairs are: Team A pulls rope left \\(\\leftrightarrow\\) rope pulls team A right. Team B pulls rope right \\(\\leftrightarrow\\) rope pulls team B left. The two forces that teams exert on the rope (\\(500\\,\\text{N}\\) each way) are NOT a Third-Law pair; they are two separate forces on the same object (the rope), balanced because the rope has zero acceleration.</p>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'A person stands on the ground. Identify all forces on the person and find the Third-Law partner of each.',
                    hint: 'There are two forces on the person. For each, reverse the sentence to find the partner.',
                    solution: 'Forces on the person: (1) Weight: Earth pulls person down. Third-Law partner: person pulls Earth up (gravitational). (2) Normal force: ground pushes person up. Third-Law partner: person pushes ground down (contact). The weight and normal force on the person are balanced forces, not a Third-Law pair.'
                },
                {
                    question: 'A car\'s engine makes the wheels spin. The friction from the road pushes the car forward. What is the Third-Law partner of this friction force?',
                    hint: 'The road pushes the car forward by friction. Reverse the sentence.',
                    solution: 'The car\'s tires push the road backward by friction. This is why a car on ice (no friction) cannot accelerate: the road cannot push the car forward if the car cannot push the road backward. In formula: road-pushes-car-forward = car-pushes-road-backward.'
                }
            ]
        },

        // ===== Section 2: Why don't they cancel? =====
        {
            id: 'why-no-cancel',
            title: "Why Don't They Cancel?",
            content: `
<h2>The Deepest Confusion in Newton's Laws</h2>

<p>If every force has an equal and opposite partner, why does anything ever accelerate? If I push on a box with \\(10\\,\\text{N}\\) and the box pushes back on me with \\(10\\,\\text{N}\\), don't the forces cancel?</p>

<p><strong>No.</strong> And here is the key insight:</p>

<div class="env-block theorem">
<strong>Third-Law forces act on different objects. Forces cancel only when they act on the same object.</strong><br>
Newton's Second Law says \\(\\vec{F}_{\\text{net}} = m\\vec{a}\\), where \\(\\vec{F}_{\\text{net}}\\) is the sum of all forces <em>on that one object</em>. You never include forces that the object exerts on other things.
</div>

<p>When you push a box:</p>
<ul>
<li><strong>Your force on the box:</strong> \\(10\\,\\text{N}\\) to the right. This goes into the box's free-body diagram.</li>
<li><strong>The box's force on you:</strong> \\(10\\,\\text{N}\\) to the left. This goes into YOUR free-body diagram, not the box's.</li>
</ul>

<p>The box accelerates because the only horizontal force on the box is your \\(10\\,\\text{N}\\) push (assuming no friction). The box does not include the force it exerts on you, because that force acts on you, not on the box.</p>

<div class="env-block intuition">
<strong>Think of it this way</strong><br>
Each object has its own separate "balance sheet" of forces (its free-body diagram). Third-Law partners always appear on <em>different</em> balance sheets. You never add a Third-Law pair together, because you never put them on the same diagram.
</div>

<h3>A Worked Example</h3>

<p>A \\(2\\,\\text{kg}\\) box sits on a frictionless surface. You push it with \\(10\\,\\text{N}\\) to the right.</p>

<p><strong>Box's free-body diagram:</strong> \\(F_{\\text{you} \\to \\text{box}} = 10\\,\\text{N}\\) right. (Plus weight down and normal force up, which cancel.) Net horizontal force = \\(10\\,\\text{N}\\). So \\(a_{\\text{box}} = 10/2 = 5\\,\\text{m/s}^2\\) to the right.</p>

<p><strong>Your free-body diagram:</strong> \\(F_{\\text{box} \\to \\text{you}} = 10\\,\\text{N}\\) left. But also, friction from the floor pushes your feet to the right (this is what keeps you from sliding backward). If the friction is large enough, you don't accelerate. You stay in place while the box slides away.</p>

<div class="env-block remark">
<strong>Summary</strong><br>
Third-Law forces never cancel because they act on different objects. Only forces on the <em>same</em> object can cancel. This distinction is the key to every free-body diagram you will ever draw.
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'A truck collides with a small car. Which vehicle experiences the greater force? Which experiences the greater acceleration? Explain.',
                    hint: 'Third Law for force, Second Law for acceleration.',
                    solution: 'By the Third Law, the forces are equal in magnitude. By the Second Law, \\(a = F/m\\). The car has less mass, so it experiences a much greater acceleration (and deceleration). This is why small-car occupants are at greater risk in collisions with trucks: same force, but the smaller mass means far more violent deceleration.'
                }
            ]
        },

        // ===== Section 3: Horse-and-cart paradox =====
        {
            id: 'horse-cart-paradox',
            title: 'The Horse-and-Cart Paradox',
            content: `
<h2>If the Cart Pulls Back Equally, How Can the Horse Move?</h2>

<p>This is the most famous "paradox" associated with Newton's Third Law, and resolving it is a rite of passage for every physics student.</p>

<h3>The Apparent Paradox</h3>

<p>A horse pulls a cart forward with tension \\(T\\). By the Third Law, the cart pulls the horse backward with the same tension \\(T\\). The forces are equal and opposite. So how can the system accelerate?</p>

<h3>The Resolution</h3>

<p>The paradox dissolves once you draw separate free-body diagrams for the horse and the cart.</p>

<p><strong>Cart's free-body diagram (horizontal forces only):</strong></p>
<ul>
<li>Tension \\(T\\) forward (from the horse, via the rope)</li>
<li>Friction \\(f_c\\) backward (from the ground on the cart's wheels)</li>
</ul>
<p>The cart accelerates if \\(T > f_c\\).</p>

<p><strong>Horse's free-body diagram (horizontal forces only):</strong></p>
<ul>
<li>Tension \\(T\\) backward (from the cart, via the rope)</li>
<li>Friction \\(F_h\\) forward (from the ground on the horse's hooves)</li>
</ul>
<p>The horse accelerates if \\(F_h > T\\).</p>

<div class="env-block theorem">
<strong>Resolution of the Horse-Cart Paradox</strong><br>
The horse accelerates because the friction from the ground on its hooves exceeds the backward pull from the cart. The cart accelerates because the forward tension exceeds the friction on its wheels. The Third-Law pair (horse-pulls-cart, cart-pulls-horse) acts on <em>different objects</em> and does not cancel.
</div>

<p>For the system as a whole: the net external force is \\(F_h - f_c\\) (the ground's total friction). Internal forces (the tension in the rope) cancel within the system. The system accelerates at \\(a = (F_h - f_c)/(m_{\\text{horse}} + m_{\\text{cart}})\\).</p>

<div class="viz-placeholder" data-viz="ch08-horse-cart"></div>
`,
            visualizations: [
                {
                    id: 'ch08-horse-cart',
                    title: 'Horse and Cart: All Forces Revealed',
                    description: 'See every force on the horse and cart separately. Adjust the ground friction on the horse to see when the system accelerates.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { height: 340, originX: 80, originY: 240, scale: 25 });

                        var Fh = 200;   // max friction horse can exert on ground (ground pushes horse forward)
                        var fc = 50;    // friction on cart wheels
                        var mHorse = 400;
                        var mCart = 300;
                        var running = false;
                        var pos = 0;
                        var vel = 0;

                        VizEngine.createSlider(controls, 'Horse push (N)', 0, 400, Fh, 10, function(v) { Fh = v; });
                        VizEngine.createSlider(controls, 'Cart friction (N)', 0, 300, fc, 10, function(v) { fc = v; });
                        var playBtn = VizEngine.createButton(controls, 'Play', function() { running = !running; playBtn.textContent = running ? 'Pause' : 'Play'; });
                        VizEngine.createButton(controls, 'Reset', function() { running = false; pos = 0; vel = 0; playBtn.textContent = 'Play'; });

                        var dt = 1 / 60;

                        viz.animate(function(t) {
                            // The tension in the rope is determined by the constraint
                            // For the cart: T - fc = mCart * a
                            // For the horse: Fh - T = mHorse * a
                            // Adding: Fh - fc = (mHorse + mCart) * a
                            var totalM = mHorse + mCart;
                            var accel = Math.max(0, (Fh - fc) / totalM);
                            var T = fc + mCart * accel;  // tension from cart equation
                            if (Fh <= fc) { accel = 0; T = Fh; } // static: tension equals horse's push

                            if (running && accel > 0) {
                                vel += accel * dt;
                                pos += vel * dt;
                                if (pos > 16) { pos = -2; vel = 0; }
                            }

                            viz.clear();
                            viz.drawGround(0, viz.colors.text);

                            var ctx = viz.ctx;
                            var horseX = pos;
                            var cartX = pos + 4.5;

                            // Cart body
                            var cw = 2.2, ch = 1.2;
                            var cs = viz.toScreen(cartX, ch);
                            ctx.save();
                            ctx.shadowColor = viz.colors.purple;
                            ctx.shadowBlur = 12;
                            var gCart = ctx.createLinearGradient(cs[0] - cw * viz.scale, cs[1], cs[0] + cw * viz.scale, cs[1]);
                            gCart.addColorStop(0, '#4a235a');
                            gCart.addColorStop(0.5, '#7d3c98');
                            gCart.addColorStop(1, '#4a235a');
                            ctx.fillStyle = gCart;
                            ctx.fillRect(cs[0] - cw * viz.scale, cs[1] - ch * viz.scale, cw * 2 * viz.scale, ch * 2 * viz.scale);
                            ctx.strokeStyle = viz.colors.purple;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(cs[0] - cw * viz.scale, cs[1] - ch * viz.scale, cw * 2 * viz.scale, ch * 2 * viz.scale);
                            ctx.restore();
                            viz.screenText('Cart', cs[0], cs[1] - 8, viz.colors.white, 12);
                            viz.screenText(mCart + ' kg', cs[0], cs[1] + 10, viz.colors.text, 10);

                            // Cart wheels
                            var wheelR = 8;
                            ctx.fillStyle = '#333';
                            ctx.strokeStyle = viz.colors.text;
                            ctx.lineWidth = 2;
                            var wheelY = viz.toScreen(0, 0)[1] - 2;
                            ctx.beginPath(); ctx.arc(cs[0] - cw * viz.scale * 0.5, wheelY, wheelR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                            ctx.beginPath(); ctx.arc(cs[0] + cw * viz.scale * 0.5, wheelY, wheelR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

                            // Horse body (simplified ellipse)
                            var hs = viz.toScreen(horseX, 1.5);
                            ctx.save();
                            ctx.shadowColor = viz.colors.orange;
                            ctx.shadowBlur = 14;
                            var gHorse = ctx.createRadialGradient(hs[0], hs[1], 10, hs[0], hs[1], 50);
                            gHorse.addColorStop(0, '#d35400');
                            gHorse.addColorStop(1, '#7e3517');
                            ctx.fillStyle = gHorse;
                            ctx.beginPath();
                            ctx.ellipse(hs[0], hs[1], 45, 28, 0, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.restore();
                            // Horse head
                            ctx.save();
                            ctx.shadowColor = viz.colors.orange;
                            ctx.shadowBlur = 8;
                            ctx.fillStyle = '#c0392b';
                            ctx.beginPath();
                            ctx.ellipse(hs[0] - 42, hs[1] - 18, 18, 12, -0.4, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.restore();
                            // Horse legs
                            ctx.strokeStyle = '#8B4513';
                            ctx.lineWidth = 3;
                            var legY = viz.toScreen(0, 0)[1] - 2;
                            ctx.beginPath(); ctx.moveTo(hs[0] - 25, hs[1] + 20); ctx.lineTo(hs[0] - 28, legY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(hs[0] - 10, hs[1] + 22); ctx.lineTo(hs[0] - 12, legY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(hs[0] + 15, hs[1] + 22); ctx.lineTo(hs[0] + 13, legY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(hs[0] + 30, hs[1] + 20); ctx.lineTo(hs[0] + 28, legY); ctx.stroke();

                            viz.screenText('Horse', hs[0], hs[1] - 35, viz.colors.white, 11);

                            // Rope
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            ctx.moveTo(hs[0] + 45, hs[1]);
                            ctx.lineTo(cs[0] - cw * viz.scale, cs[1]);
                            ctx.stroke();

                            // === FORCE ARROWS ===
                            var arrowY = 3.5;

                            // Horse: ground friction FORWARD (green, to the left since horse faces left visually)
                            // The horse faces left in our drawing, moves to the right
                            var fhScale = Fh / 100;
                            viz.drawVector(horseX - 1, arrowY, -fhScale * 2, 0, viz.colors.green, 'Ground\u2192Horse: ' + Fh.toFixed(0) + 'N', 2.5, 10);
                            // Actually let's draw movement to the right
                            // Horse moves to the right. Ground pushes horse forward = to the right
                            // Let me fix: horse is at horseX, cart is at cartX (to the right of horse).
                            // System moves right. Ground friction on horse = forward = right direction.

                            // Actually re-do: let's place horse to the LEFT of cart, facing right.
                            // Ground pushes horse to the RIGHT (forward)
                            viz.drawVector(horseX, arrowY, fhScale * 1.8, 0, viz.colors.green, '', 2.5, 10);
                            viz.screenText('Ground\u2192Horse = ' + Fh.toFixed(0) + ' N', viz.toScreen(horseX, arrowY + 0.7)[0], viz.toScreen(horseX, arrowY + 0.7)[1], viz.colors.green, 10, 'left');

                            // Horse: rope tension pulling BACKWARD (to the left, from cart)
                            viz.drawVector(horseX + 1.5, arrowY - 1.2, -(T / 100) * 1.8, 0, viz.colors.red, '', 2.5, 10);
                            viz.screenText('Cart\u2192Horse (T) = ' + T.toFixed(0) + ' N', viz.toScreen(horseX, arrowY - 1.8)[0], viz.toScreen(horseX, arrowY - 1.8)[1], viz.colors.red, 10, 'left');

                            // Cart: tension pulling FORWARD (to the right, from horse via rope)
                            viz.drawVector(cartX - 1, arrowY, (T / 100) * 1.8, 0, viz.colors.teal, '', 2.5, 10);
                            viz.screenText('Horse\u2192Cart (T) = ' + T.toFixed(0) + ' N', viz.toScreen(cartX, arrowY + 0.7)[0], viz.toScreen(cartX, arrowY + 0.7)[1], viz.colors.teal, 10, 'left');

                            // Cart: friction BACKWARD (to the left)
                            viz.drawVector(cartX + 1, arrowY - 1.2, -(fc / 100) * 1.8, 0, viz.colors.yellow, '', 2.5, 10);
                            viz.screenText('Ground friction = ' + fc.toFixed(0) + ' N', viz.toScreen(cartX, arrowY - 1.8)[0], viz.toScreen(cartX, arrowY - 1.8)[1], viz.colors.yellow, 10, 'left');

                            // Info panel
                            ctx.fillStyle = '#0c0c20dd';
                            ctx.fillRect(8, 8, 260, 65);
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.strokeRect(8, 8, 260, 65);
                            var netF = Fh - fc;
                            viz.screenText('Net external force = ' + Fh.toFixed(0) + ' \u2212 ' + fc.toFixed(0) + ' = ' + netF.toFixed(0) + ' N', 138, 24, viz.colors.gold, 12);
                            viz.screenText('a = ' + (netF > 0 ? accel.toFixed(2) : '0.00') + ' m/s\u00b2', 138, 44, viz.colors.green, 13);
                            viz.screenText(netF > 0 ? 'System accelerates!' : 'System stationary', 138, 62, netF > 0 ? viz.colors.cyan : viz.colors.red, 12);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A horse exerts a maximum friction force of \\(600\\,\\text{N}\\) on the ground. The cart has rolling friction of \\(100\\,\\text{N}\\). Horse mass is \\(500\\,\\text{kg}\\), cart mass is \\(300\\,\\text{kg}\\). Find the system acceleration and the rope tension.',
                    hint: 'System: \\(a = (F_h - f_c)/(m_h + m_c)\\). Then find \\(T\\) from either the horse or cart equation.',
                    solution: '\\(a = (600 - 100)/(500 + 300) = 500/800 = 0.625\\,\\text{m/s}^2\\). From the cart: \\(T - f_c = m_c a\\), so \\(T = 100 + 300 \\times 0.625 = 287.5\\,\\text{N}\\). Check with horse: \\(F_h - T = m_h a\\), so \\(600 - 287.5 = 312.5\\) and \\(m_h a = 500 \\times 0.625 = 312.5\\). Consistent.'
                }
            ]
        },

        // ===== Section 4: Rocket propulsion =====
        {
            id: 'rocket-propulsion',
            title: 'Rocket Propulsion',
            content: `
<h2>How Rockets Move in Empty Space</h2>

<p>Rockets provide the most dramatic illustration of Newton's Third Law. There is no road to push against, no air to swim through. How does a rocket accelerate in the vacuum of space?</p>

<h3>The Third Law Explanation</h3>

<p>The rocket engine pushes exhaust gases backward at high speed. By the Third Law, the exhaust gases push the rocket forward. That is the entire explanation. Nothing else is needed.</p>

<div class="env-block theorem">
<strong>Rocket Propulsion via Newton's Third Law</strong><br>
The rocket exerts a force on the exhaust (pushing it backward). The exhaust exerts an equal and opposite force on the rocket (pushing it forward). This forward force is called <strong>thrust</strong>.
</div>

<p>The common misconception is that the exhaust needs something to "push against" (like the ground or the atmosphere). It does not. The Third Law is between the rocket and its exhaust, not between the exhaust and anything else.</p>

<h3>Thrust and Mass Flow</h3>

<p>The thrust \\(F\\) depends on how fast the exhaust is expelled and how much exhaust is expelled per second:</p>

\\[F = v_e \\cdot \\dot{m}\\]

<p>where \\(v_e\\) is the exhaust velocity (relative to the rocket) and \\(\\dot{m} = dm/dt\\) is the mass flow rate (kg of exhaust per second). A rocket burning \\(100\\,\\text{kg/s}\\) of fuel at an exhaust velocity of \\(3000\\,\\text{m/s}\\) produces a thrust of \\(300{,}000\\,\\text{N}\\).</p>

<div class="env-block remark">
<strong>Continuous Third Law</strong><br>
A rocket is a continuous application of the Third Law: every tiny bit of exhaust pushed backward corresponds to a tiny bit of forward push on the rocket. The sum of all these tiny pushes over time is what accelerates the rocket. This is also the foundation of the <em>rocket equation</em> (Tsiolkovsky's equation), which we will explore in a later chapter.
</div>

<div class="viz-placeholder" data-viz="ch08-rocket"></div>
`,
            visualizations: [
                {
                    id: 'ch08-rocket',
                    title: 'Rocket Propulsion',
                    description: 'A rocket expels glowing exhaust particles downward and accelerates upward. Adjust thrust and see the force vectors. Watch the beautiful trail.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { height: 420, originX: 300, originY: 380, scale: 25 });

                        var thrust = 120;
                        var rocketMass = 50;
                        var g = 9.8;
                        var rocketY = 0;
                        var rocketVel = 0;
                        var running = false;
                        var time = 0;
                        var particles = [];
                        var trail = [];

                        VizEngine.createSlider(controls, 'Thrust (N)', 0, 1500, thrust, 50, function(v) { thrust = v; });
                        VizEngine.createSlider(controls, 'Mass (kg)', 10, 200, rocketMass, 5, function(v) { rocketMass = v; });
                        var playBtn = VizEngine.createButton(controls, 'Launch', function() {
                            if (!running) { rocketY = 0; rocketVel = 0; time = 0; particles = []; trail = []; }
                            running = !running;
                            playBtn.textContent = running ? 'Pause' : 'Resume';
                        });
                        VizEngine.createButton(controls, 'Reset', function() {
                            running = false; rocketY = 0; rocketVel = 0; time = 0; particles = []; trail = [];
                            playBtn.textContent = 'Launch';
                        });

                        var dt = 1 / 60;

                        viz.animate(function(t) {
                            var accel = (thrust - rocketMass * g) / rocketMass;

                            if (running) {
                                rocketVel += accel * dt;
                                rocketY += rocketVel * dt;
                                time += dt;
                                if (rocketY < 0) { rocketY = 0; rocketVel = Math.max(0, rocketVel); }

                                trail.push([0, rocketY]);
                                if (trail.length > 300) trail.shift();

                                // Emit exhaust particles
                                if (thrust > 0) {
                                    for (var p = 0; p < 3; p++) {
                                        particles.push({
                                            x: (Math.random() - 0.5) * 0.4,
                                            y: rocketY - 0.8,
                                            vx: (Math.random() - 0.5) * 2,
                                            vy: -3 - Math.random() * 4 - rocketVel * 0.3,
                                            life: 1.0,
                                            hue: 20 + Math.random() * 30,
                                            size: 2 + Math.random() * 3
                                        });
                                    }
                                }

                                // Update particles
                                for (var i = particles.length - 1; i >= 0; i--) {
                                    var pp = particles[i];
                                    pp.x += pp.vx * dt;
                                    pp.y += pp.vy * dt;
                                    pp.vy -= g * 0.3 * dt;
                                    pp.life -= dt * 1.2;
                                    if (pp.life <= 0) particles.splice(i, 1);
                                }
                            }

                            viz.clear();
                            var ctx = viz.ctx;

                            // Stars background
                            ctx.save();
                            var starSeed = 42;
                            for (var s = 0; s < 60; s++) {
                                starSeed = (starSeed * 1103515245 + 12345) & 0x7fffffff;
                                var sx = (starSeed % viz.width);
                                starSeed = (starSeed * 1103515245 + 12345) & 0x7fffffff;
                                var sy = (starSeed % viz.height);
                                var brightness = 0.3 + 0.7 * ((starSeed % 100) / 100);
                                ctx.fillStyle = 'rgba(255,255,255,' + brightness * (0.5 + 0.5 * Math.sin(t * 0.002 + s)) + ')';
                                ctx.beginPath();
                                ctx.arc(sx, sy, 1 + (starSeed % 2), 0, Math.PI * 2);
                                ctx.fill();
                            }
                            ctx.restore();

                            // Ground
                            if (rocketY < 12) {
                                viz.drawGround(0, viz.colors.text);
                            }

                            // Camera follows rocket when high
                            var camY = 0;
                            if (rocketY > 8) camY = rocketY - 8;
                            var savedOY = viz.originY;
                            viz.originY = savedOY + camY * viz.scale;

                            // Exhaust particles
                            for (var j = 0; j < particles.length; j++) {
                                var pp2 = particles[j];
                                var alpha = pp2.life;
                                var ps = viz.toScreen(pp2.x, pp2.y);
                                ctx.save();
                                ctx.globalAlpha = alpha;
                                var pgr = ctx.createRadialGradient(ps[0], ps[1], 0, ps[0], ps[1], pp2.size * 3);
                                pgr.addColorStop(0, VizEngine.hsl(pp2.hue, 100, 70));
                                pgr.addColorStop(0.5, VizEngine.hsl(pp2.hue, 100, 50));
                                pgr.addColorStop(1, 'transparent');
                                ctx.fillStyle = pgr;
                                ctx.beginPath();
                                ctx.arc(ps[0], ps[1], pp2.size * 3, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.restore();
                            }

                            // Trail
                            if (trail.length > 1) viz.drawTrail(trail, viz.colors.orange, 0.25);

                            // Rocket body
                            var rs = viz.toScreen(0, rocketY);
                            ctx.save();
                            ctx.shadowColor = viz.colors.cyan;
                            ctx.shadowBlur = 20;
                            // Body
                            var rw = 14, rh = 40;
                            var rGrad = ctx.createLinearGradient(rs[0] - rw, rs[1], rs[0] + rw, rs[1]);
                            rGrad.addColorStop(0, '#1a3c5e');
                            rGrad.addColorStop(0.3, '#4a90d9');
                            rGrad.addColorStop(0.7, '#4a90d9');
                            rGrad.addColorStop(1, '#1a3c5e');
                            ctx.fillStyle = rGrad;
                            ctx.fillRect(rs[0] - rw, rs[1] - rh, rw * 2, rh * 2);
                            // Nose cone
                            ctx.fillStyle = '#e74c3c';
                            ctx.beginPath();
                            ctx.moveTo(rs[0], rs[1] - rh - 22);
                            ctx.lineTo(rs[0] - rw, rs[1] - rh);
                            ctx.lineTo(rs[0] + rw, rs[1] - rh);
                            ctx.closePath();
                            ctx.fill();
                            // Fins
                            ctx.fillStyle = '#c0392b';
                            ctx.beginPath();
                            ctx.moveTo(rs[0] - rw, rs[1] + rh);
                            ctx.lineTo(rs[0] - rw - 10, rs[1] + rh + 12);
                            ctx.lineTo(rs[0] - rw, rs[1] + rh - 5);
                            ctx.closePath();
                            ctx.fill();
                            ctx.beginPath();
                            ctx.moveTo(rs[0] + rw, rs[1] + rh);
                            ctx.lineTo(rs[0] + rw + 10, rs[1] + rh + 12);
                            ctx.lineTo(rs[0] + rw, rs[1] + rh - 5);
                            ctx.closePath();
                            ctx.fill();
                            ctx.restore();

                            // Force vectors
                            if (thrust > 10) {
                                // Thrust UP
                                var tLen = thrust / 80;
                                viz.drawVector(0, rocketY, 0, tLen, viz.colors.green, 'Thrust', 3, 12);
                                // Exhaust force DOWN (on exhaust)
                                viz.drawVector(0, rocketY - 1.2, 0, -tLen * 0.6, viz.colors.red, 'F on exhaust', 2, 9);
                            }
                            // Weight DOWN
                            var wLen = rocketMass * g / 80;
                            viz.drawVector(0.8, rocketY, 0, -wLen, viz.colors.orange, 'mg', 2, 9);

                            viz.originY = savedOY;

                            // Info panel (screen space, doesn't move with camera)
                            ctx.fillStyle = '#0c0c20dd';
                            ctx.fillRect(10, 10, 200, 100);
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.strokeRect(10, 10, 200, 100);
                            viz.screenText('Thrust = ' + thrust.toFixed(0) + ' N', 110, 28, viz.colors.green, 12);
                            viz.screenText('Weight = ' + (rocketMass * g).toFixed(0) + ' N', 110, 46, viz.colors.orange, 12);
                            viz.screenText('a = ' + accel.toFixed(2) + ' m/s\u00b2', 110, 64, viz.colors.cyan, 13);
                            viz.screenText('v = ' + rocketVel.toFixed(1) + ' m/s', 110, 82, viz.colors.teal, 12);
                            viz.screenText('h = ' + rocketY.toFixed(1) + ' m', 110, 98, viz.colors.blue, 12);

                            // Third law label
                            if (thrust > 10 && running) {
                                var pulse2 = 0.6 + 0.4 * Math.sin(t * 0.005);
                                ctx.save();
                                ctx.globalAlpha = pulse2;
                                viz.screenText('3rd Law: Rocket pushes exhaust down, exhaust pushes rocket up', viz.width / 2, viz.height - 12, viz.colors.gold, 11);
                                ctx.restore();
                            }
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A rocket in deep space (no gravity) has mass \\(1000\\,\\text{kg}\\) and a thrust of \\(5000\\,\\text{N}\\). What is its acceleration?',
                    hint: 'No gravity means the only force is thrust.',
                    solution: '\\(a = F/m = 5000/1000 = 5\\,\\text{m/s}^2\\). In deep space, there is no weight to overcome, so all thrust goes to acceleration.'
                },
                {
                    question: 'The same rocket near Earth\'s surface: what is the minimum thrust needed to lift off? What is the acceleration if thrust is \\(12{,}000\\,\\text{N}\\)?',
                    hint: 'For liftoff, thrust must exceed weight. Then use \\(F_{\\text{net}} = F_{\\text{thrust}} - mg\\).',
                    solution: 'Minimum thrust for liftoff: \\(F > mg = 1000 \\times 9.8 = 9800\\,\\text{N}\\). With \\(F = 12{,}000\\,\\text{N}\\): \\(a = (12{,}000 - 9{,}800)/1000 = 2.2\\,\\text{m/s}^2\\) upward.'
                },
                {
                    question: 'If a rocket works by pushing exhaust backward, does it work in a vacuum (like space)? Explain using the Third Law.',
                    hint: 'Does the Third Law require any medium?',
                    solution: 'Yes. The Third Law is between the rocket and its exhaust, not between the exhaust and any surrounding medium. The exhaust does not need air or ground to push against. The interaction is purely between the rocket body and the expelled gas. This is why rockets work in space, and it is one of the most common misconceptions to think they need atmosphere.'
                }
            ]
        }
    ]
});
})();
