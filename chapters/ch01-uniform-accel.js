// === Chapter 1: Uniform Acceleration ===
(function() {
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch01',
    number: 1,
    title: 'Uniform Acceleration',
    subtitle: 'The kinematic equations and the art of predicting motion',
    sections: [
        // ===== Section 0: The Equations of Motion =====
        {
            id: 'equations-of-motion',
            title: 'The Equations of Motion',
            content: `
<h2>Four Equations That Describe Almost Everything</h2>

<p>When acceleration is constant (uniform), the motion of an object is completely determined by four quantities: initial position \\(x_0\\), initial velocity \\(v_0\\), acceleration \\(a\\), and time \\(t\\). From these, you can find the final velocity and final position at any moment. The relationships are captured by four kinematic equations.</p>

<div class="env-block theorem">
<strong>The Kinematic Equations (constant acceleration)</strong><br>
\\[
v = v_0 + at \\tag{1}
\\]
\\[
x = x_0 + v_0 t + \\tfrac{1}{2}a t^2 \\tag{2}
\\]
\\[
v^2 = v_0^2 + 2a(x - x_0) \\tag{3}
\\]
\\[
x = x_0 + \\tfrac{1}{2}(v_0 + v)t \\tag{4}
\\]
These hold <em>only</em> when acceleration \\(a\\) is constant. If \\(a\\) changes with time, you need calculus (or numerical methods).
</div>

<p>Each equation is useful when one variable is unknown. The beauty is that any one of the four equations can be derived from the others. They are not independent; they are four faces of the same diamond.</p>

<h3>Which Equation to Use?</h3>

<p>A practical approach: look at what you know and what you want. Each equation involves a specific set of five variables (\\(x\\), \\(x_0\\), \\(v\\), \\(v_0\\), \\(a\\), \\(t\\)):</p>

<table style="width:100%;margin:10px 0;">
<tr style="color:#8b949e;border-bottom:1px solid #30363d;"><th>Equation</th><th>Variables involved</th><th>Missing variable</th></tr>
<tr><td>(1) \\(v = v_0 + at\\)</td><td>\\(v, v_0, a, t\\)</td><td>\\(x\\)</td></tr>
<tr><td>(2) \\(x = x_0 + v_0 t + \\frac{1}{2}at^2\\)</td><td>\\(x, x_0, v_0, a, t\\)</td><td>\\(v\\)</td></tr>
<tr><td>(3) \\(v^2 = v_0^2 + 2a(x - x_0)\\)</td><td>\\(v, v_0, a, x, x_0\\)</td><td>\\(t\\)</td></tr>
<tr><td>(4) \\(x = x_0 + \\frac{1}{2}(v_0 + v)t\\)</td><td>\\(x, x_0, v_0, v, t\\)</td><td>\\(a\\)</td></tr>
</table>

<div class="env-block intuition">
<strong>The "missing variable" trick</strong><br>
Identify which variable is neither given nor asked for. That is the "missing" variable. Use the equation that does not contain it. For example, if you know \\(v_0\\), \\(a\\), \\(t\\) and want \\(x\\), but do not know \\(v\\), use equation (2).
</div>

<div class="env-block example">
<strong>Example: Speeding Car</strong><br>
A car starts from rest (\\(v_0 = 0\\)) and accelerates at \\(a = 3\\) m/s\\(^2\\). How far does it travel in 5 seconds?<br><br>
Known: \\(v_0 = 0\\), \\(a = 3\\), \\(t = 5\\), \\(x_0 = 0\\). Want: \\(x\\). Missing: \\(v\\).<br>
Use equation (2): \\(x = 0 + 0 \\cdot 5 + \\frac{1}{2}(3)(25) = 37.5\\) m.
</div>

<div class="viz-placeholder" data-viz="ch01-kinematic-sim"></div>
`,
            visualizations: [
                {
                    id: 'ch01-kinematic-sim',
                    title: 'Interactive Kinematic Simulator',
                    description: 'Set initial velocity \\(v_0\\) and acceleration \\(a\\), then watch the particle move with a glowing trail while x-t and v-t graphs update in real time.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0 });
                        var w = viz.width, h = viz.height;
                        var ctx = viz.ctx;

                        var v0 = 2, acc = 1.5;
                        var time = 0, paused = false;
                        var histX = [], histV = [];
                        var trail = [];
                        var maxT = 8;

                        VizEngine.createSlider(controls, 'v\u2080 (m/s)', -5, 8, 2, 0.5, function(val) { v0 = val; reset(); });
                        VizEngine.createSlider(controls, 'a (m/s\u00B2)', -4, 4, 1.5, 0.25, function(val) { acc = val; reset(); });
                        VizEngine.createButton(controls, 'Reset', reset);
                        VizEngine.createButton(controls, 'Pause/Play', function() { paused = !paused; });

                        function reset() { time = 0; histX = []; histV = []; trail = []; }

                        // Layout
                        var stripH = 70;
                        var graphAreaTop = stripH + 5;
                        var graphH = (h - graphAreaTop - 20) / 2;
                        var gL = 70, gR = w - 20, gW = gR - gL;

                        function getX(t) { return v0 * t + 0.5 * acc * t * t; }
                        function getV(t) { return v0 + acc * t; }

                        // Find sensible y range
                        function getRange() {
                            var xVals = [0];
                            var vVals = [v0];
                            for (var ti = 0; ti <= maxT; ti += 0.5) {
                                xVals.push(getX(ti));
                                vVals.push(getV(ti));
                            }
                            var xMin = Math.min.apply(null, xVals);
                            var xMax = Math.max.apply(null, xVals);
                            var vMin = Math.min.apply(null, vVals);
                            var vMax = Math.max.apply(null, vVals);
                            if (xMax - xMin < 2) { xMax = xMin + 2; }
                            if (vMax - vMin < 2) { vMax = vMin + 2; }
                            return { xMin: xMin - (xMax - xMin) * 0.1, xMax: xMax + (xMax - xMin) * 0.1,
                                     vMin: vMin - (vMax - vMin) * 0.1, vMax: vMax + (vMax - vMin) * 0.1 };
                        }

                        function drawGraph(y0, gHeight, data, yMin, yMax, color, label) {
                            var range = yMax - yMin || 1;
                            // Background
                            ctx.fillStyle = '#0a0a1a';
                            ctx.fillRect(gL - 2, y0, gW + 4, gHeight);
                            // Grid
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var gi = 1; gi < 4; gi++) {
                                var gy2 = y0 + gHeight * gi / 4;
                                ctx.beginPath(); ctx.moveTo(gL, gy2); ctx.lineTo(gR, gy2); ctx.stroke();
                            }
                            // Zero line
                            if (yMin < 0 && yMax > 0) {
                                var zy = y0 + gHeight - (-yMin / range) * gHeight;
                                ctx.strokeStyle = viz.colors.axis + '55'; ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.moveTo(gL, zy); ctx.lineTo(gR, zy); ctx.stroke();
                            }
                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(gL, y0 + gHeight); ctx.lineTo(gR, y0 + gHeight); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(gL, y0); ctx.lineTo(gL, y0 + gHeight); ctx.stroke();
                            // Y labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            ctx.fillText(yMax.toFixed(1), gL - 4, y0 + 8);
                            ctx.fillText(yMin.toFixed(1), gL - 4, y0 + gHeight - 4);
                            // Label
                            ctx.fillStyle = color; ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText(label, gL + 5, y0 + 3);
                            // T ticks
                            ctx.fillStyle = viz.colors.text; ctx.font = '9px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            for (var tt = 0; tt <= maxT; tt += 2) {
                                var tx2 = gL + (tt / maxT) * gW;
                                ctx.fillText(tt + 's', tx2, y0 + gHeight + 3);
                            }
                            // Data line
                            if (data.length < 2) return;
                            ctx.strokeStyle = color; ctx.lineWidth = 2.5;
                            ctx.shadowColor = color; ctx.shadowBlur = 6;
                            ctx.beginPath();
                            for (var i = 0; i < data.length; i++) {
                                var px = gL + (data[i][0] / maxT) * gW;
                                var py = y0 + gHeight - ((data[i][1] - yMin) / range) * gHeight;
                                py = VizEngine.clamp(py, y0, y0 + gHeight);
                                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            ctx.shadowBlur = 0;
                            // Current dot
                            var last = data[data.length - 1];
                            var lpx = gL + (last[0] / maxT) * gW;
                            var lpy = y0 + gHeight - ((last[1] - yMin) / range) * gHeight;
                            lpy = VizEngine.clamp(lpy, y0, y0 + gHeight);
                            ctx.fillStyle = '#ffffff';
                            ctx.beginPath(); ctx.arc(lpx, lpy, 4, 0, Math.PI * 2); ctx.fill();
                        }

                        function draw() {
                            if (!paused && time <= maxT) {
                                time += 0.04;
                                if (time > maxT) time = maxT;
                                var xNow = getX(time);
                                var vNow = getV(time);
                                histX.push([time, xNow]);
                                histV.push([time, vNow]);
                                trail.push(xNow);
                                if (trail.length > 600) trail.shift();
                            }

                            viz.clear();
                            var m = { x: getX(time), v: getV(time) };
                            var r = getRange();

                            // Top strip: moving ball
                            ctx.fillStyle = '#0e0e25';
                            ctx.fillRect(0, 0, w, stripH);

                            // Ground
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(gL, stripH - 10); ctx.lineTo(gR, stripH - 10); ctx.stroke();

                            // Map x to strip
                            var xRange = r.xMax - r.xMin || 1;
                            var ballSx = gL + ((m.x - r.xMin) / xRange) * gW;
                            ballSx = VizEngine.clamp(ballSx, gL + 10, gR - 10);
                            var ballSy = stripH / 2 - 5;

                            // Trail on strip
                            if (trail.length > 1) {
                                ctx.globalAlpha = 0.4;
                                for (var ti = 1; ti < trail.length; ti++) {
                                    var alpha = ti / trail.length;
                                    var sx1 = gL + ((trail[ti - 1] - r.xMin) / xRange) * gW;
                                    var sx2 = gL + ((trail[ti] - r.xMin) / xRange) * gW;
                                    sx1 = VizEngine.clamp(sx1, gL, gR);
                                    sx2 = VizEngine.clamp(sx2, gL, gR);
                                    ctx.strokeStyle = viz.colors.cyan;
                                    ctx.globalAlpha = alpha * 0.4;
                                    ctx.lineWidth = 1 + alpha * 2;
                                    ctx.beginPath(); ctx.moveTo(sx1, ballSy); ctx.lineTo(sx2, ballSy); ctx.stroke();
                                }
                                ctx.globalAlpha = 1;
                            }

                            // Ball glow
                            var grad = ctx.createRadialGradient(ballSx, ballSy, 4, ballSx, ballSy, 25);
                            grad.addColorStop(0, viz.colors.cyan + '88');
                            grad.addColorStop(1, viz.colors.cyan + '00');
                            ctx.fillStyle = grad;
                            ctx.beginPath(); ctx.arc(ballSx, ballSy, 25, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = viz.colors.cyan;
                            ctx.beginPath(); ctx.arc(ballSx, ballSy, 8, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = '#ffffff55';
                            ctx.beginPath(); ctx.arc(ballSx - 2, ballSy - 2, 3, 0, Math.PI * 2); ctx.fill();

                            // Velocity arrow
                            if (Math.abs(m.v) > 0.2) {
                                var arrowScale = 5;
                                var aLen = m.v * arrowScale;
                                aLen = VizEngine.clamp(aLen, -80, 80);
                                ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2.5;
                                ctx.shadowColor = viz.colors.green; ctx.shadowBlur = 5;
                                ctx.beginPath(); ctx.moveTo(ballSx, ballSy); ctx.lineTo(ballSx + aLen, ballSy); ctx.stroke();
                                var dir = aLen > 0 ? 1 : -1;
                                ctx.fillStyle = viz.colors.green;
                                ctx.beginPath();
                                ctx.moveTo(ballSx + aLen, ballSy);
                                ctx.lineTo(ballSx + aLen - dir * 8, ballSy - 5);
                                ctx.lineTo(ballSx + aLen - dir * 8, ballSy + 5);
                                ctx.closePath(); ctx.fill();
                                ctx.shadowBlur = 0;
                            }

                            // Info text
                            viz.screenText('x = ' + m.x.toFixed(1) + ' m   v = ' + m.v.toFixed(1) + ' m/s   t = ' + time.toFixed(1) + ' s', w / 2, stripH - 2, viz.colors.text, 11);

                            // Graphs
                            drawGraph(graphAreaTop, graphH - 5, histX, r.xMin, r.xMax, viz.colors.cyan, 'x(t)');
                            drawGraph(graphAreaTop + graphH + 5, graphH - 5, histV, r.vMin, r.vMax, viz.colors.green, 'v(t)');

                            // Area under v-t (displacement shading)
                            if (histV.length > 1) {
                                var vy0 = graphAreaTop + graphH + 5;
                                var vgh = graphH - 5;
                                var vRange = r.vMax - r.vMin || 1;
                                var zeroLine = vy0 + vgh - ((0 - r.vMin) / vRange) * vgh;
                                ctx.globalAlpha = 0.12;
                                ctx.fillStyle = viz.colors.green;
                                ctx.beginPath();
                                ctx.moveTo(gL, zeroLine);
                                for (var j = 0; j < histV.length; j++) {
                                    var ppx = gL + (histV[j][0] / maxT) * gW;
                                    var ppy = vy0 + vgh - ((histV[j][1] - r.vMin) / vRange) * vgh;
                                    ppy = VizEngine.clamp(ppy, vy0, vy0 + vgh);
                                    ctx.lineTo(ppx, ppy);
                                }
                                var lastPx = gL + (histV[histV.length - 1][0] / maxT) * gW;
                                ctx.lineTo(lastPx, zeroLine);
                                ctx.closePath(); ctx.fill();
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
                    question: 'A train starts from rest and accelerates uniformly at 0.5 m/s\\(^2\\). How fast is it going after 20 seconds? How far has it traveled?',
                    hint: 'Use equations (1) and (2) with \\(v_0 = 0\\).',
                    solution: '\\(v = 0 + 0.5 \\times 20 = 10\\) m/s.<br>\\(x = 0 + 0 + \\frac{1}{2}(0.5)(400) = 100\\) m.'
                },
                {
                    question: 'A car moving at 25 m/s brakes with acceleration \\(-5\\) m/s\\(^2\\). How far does it travel before stopping?',
                    hint: 'Final velocity is 0. You don\'t know time. Which equation avoids \\(t\\)?',
                    solution: 'Use equation (3): \\(0 = 25^2 + 2(-5)(x)\\). Solving: \\(x = 625/10 = 62.5\\) m.'
                },
                {
                    question: 'An object has initial velocity 10 m/s and travels 40 m in 5 s with constant acceleration. Find the acceleration.',
                    hint: 'Use equation (2) with \\(x_0 = 0\\).',
                    solution: '\\(40 = 10(5) + \\frac{1}{2}a(25)\\). So \\(40 = 50 + 12.5a\\), giving \\(a = -10/12.5 = -0.8\\) m/s\\(^2\\).'
                }
            ]
        },

        // ===== Section 1: Deriving the Equations =====
        {
            id: 'deriving-equations',
            title: 'Deriving the Equations',
            content: `
<h2>Where Do the Equations Come From?</h2>

<p>You could memorize the four kinematic equations, but understanding where they come from is far more powerful. If you forget one on an exam, you can re-derive it in seconds.</p>

<h3>Starting from the definition of acceleration</h3>

<p>If acceleration is constant, then by definition:</p>
\\[
a = \\frac{v - v_0}{t} \\implies v = v_0 + at \\quad \\text{(Equation 1)}
\\]

<p>That was straightforward. Equation (1) just says: your final velocity equals your initial velocity plus whatever acceleration added over time.</p>

<h3>Position from average velocity</h3>

<p>When acceleration is constant, velocity changes linearly from \\(v_0\\) to \\(v\\). The average velocity during this interval is:</p>
\\[
\\bar{v} = \\frac{v_0 + v}{2}
\\]

<p>And since displacement = average velocity times time:</p>
\\[
x - x_0 = \\bar{v} \\cdot t = \\frac{v_0 + v}{2} \\cdot t \\quad \\text{(Equation 4)}
\\]

<h3>Substituting to eliminate \\(v\\)</h3>

<p>Replace \\(v\\) in equation (4) using equation (1):</p>
\\[
x - x_0 = \\frac{v_0 + (v_0 + at)}{2} \\cdot t = \\frac{2v_0 + at}{2} \\cdot t = v_0 t + \\tfrac{1}{2}at^2 \\quad \\text{(Equation 2)}
\\]

<h3>Eliminating time</h3>

<p>From equation (1), \\(t = (v - v_0)/a\\). Substitute into equation (4):</p>
\\[
x - x_0 = \\frac{v_0 + v}{2} \\cdot \\frac{v - v_0}{a} = \\frac{v^2 - v_0^2}{2a}
\\]
<p>Rearranging:</p>
\\[
v^2 = v_0^2 + 2a(x - x_0) \\quad \\text{(Equation 3)}
\\]

<div class="env-block intuition">
<strong>The logic chain</strong><br>
Definition of constant \\(a\\) \\(\\to\\) Equation (1). Average velocity \\(\\to\\) Equation (4). Substituting (1) into (4) \\(\\to\\) Equation (2). Eliminating \\(t\\) \\(\\to\\) Equation (3). That is the entire derivation. Four equations from one definition and one idea (average velocity). The whole thing fits on half a page.
</div>

<h3>The Calculus Route (Optional)</h3>

<p>If you know calculus, the derivations are even more direct:</p>
\\[
a = \\frac{dv}{dt} = \\text{const} \\implies v = v_0 + at
\\]
\\[
v = \\frac{dx}{dt} \\implies x = x_0 + \\int_0^t (v_0 + a\\tau)\\,d\\tau = x_0 + v_0 t + \\tfrac{1}{2}at^2
\\]

<p>And equation (3) follows from the chain rule: \\(a = \\frac{dv}{dt} = \\frac{dv}{dx}\\frac{dx}{dt} = v\\frac{dv}{dx}\\), so \\(a\\,dx = v\\,dv\\), which integrates to \\(v^2 = v_0^2 + 2a(x - x_0)\\).</p>

<div class="env-block remark">
<strong>Why bother deriving?</strong><br>
Because understanding beats memorization. If you understand the derivation, you can adapt the equations. What if acceleration is not constant? You go back to the integral. What if you are in 2D? You apply the same logic separately to each component. Derivation is the master key.
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Derive equation (3) starting from equations (1) and (2) without using equation (4).',
                    hint: 'From equation (1): \\(t = (v - v_0)/a\\). Substitute this into equation (2).',
                    solution: 'From (1): \\(t = (v - v_0)/a\\). Into (2): \\(x - x_0 = v_0 \\cdot \\frac{v - v_0}{a} + \\frac{1}{2}a \\cdot \\frac{(v-v_0)^2}{a^2}\\).<br>Simplifying: \\(x - x_0 = \\frac{v_0 v - v_0^2}{a} + \\frac{(v-v_0)^2}{2a} = \\frac{2v_0 v - 2v_0^2 + v^2 - 2v v_0 + v_0^2}{2a} = \\frac{v^2 - v_0^2}{2a}\\).<br>Therefore \\(v^2 = v_0^2 + 2a(x - x_0)\\).'
                },
                {
                    question: 'Using calculus, show that \\(a = v \\frac{dv}{dx}\\) and use it to derive equation (3).',
                    hint: 'Apply the chain rule to \\(a = dv/dt\\).',
                    solution: '\\(a = \\frac{dv}{dt} = \\frac{dv}{dx}\\frac{dx}{dt} = v \\frac{dv}{dx}\\).<br>So \\(a\\,dx = v\\,dv\\). Integrating both sides from \\(x_0\\) to \\(x\\) (left) and \\(v_0\\) to \\(v\\) (right):<br>\\(a(x - x_0) = \\frac{1}{2}v^2 - \\frac{1}{2}v_0^2\\), giving \\(v^2 = v_0^2 + 2a(x - x_0)\\).'
                }
            ]
        },

        // ===== Section 2: Graphical Relationships =====
        {
            id: 'graphical-relationships',
            title: 'Graphical Relationships',
            content: `
<h2>Seeing the Equations in Pictures</h2>

<p>The kinematic equations are algebraic. But graphs tell the same story visually and often more intuitively. For uniform acceleration, the graphs have very specific shapes.</p>

<h3>v-t Graph: A Straight Line</h3>

<p>Since \\(v = v_0 + at\\), velocity is a linear function of time. The v-t graph is a straight line with slope \\(a\\) and y-intercept \\(v_0\\).</p>

<ul>
<li>Slope = acceleration (positive slope = speeding up in the positive direction)</li>
<li>y-intercept = initial velocity</li>
<li><strong>Area under the line = displacement</strong></li>
</ul>

<h3>x-t Graph: A Parabola</h3>

<p>Since \\(x = x_0 + v_0 t + \\frac{1}{2}at^2\\), position is a quadratic function of time. The x-t graph is a parabola:</p>

<ul>
<li>Opens upward if \\(a &gt; 0\\), downward if \\(a &lt; 0\\)</li>
<li>The slope at any point = instantaneous velocity</li>
<li>The vertex (turning point) is where velocity = 0</li>
</ul>

<h3>a-t Graph: A Horizontal Line</h3>

<p>Since acceleration is constant, the a-t graph is simply a flat line at height \\(a\\). The area under it gives the change in velocity: \\(\\Delta v = a \\cdot \\Delta t\\).</p>

<div class="env-block theorem">
<strong>The Three-Graph Chain</strong><br>
\\[
\\text{a-t graph} \\xrightarrow{\\text{area}} \\text{v-t graph} \\xrightarrow{\\text{area}} \\text{x-t graph}
\\]
\\[
\\text{x-t graph} \\xrightarrow{\\text{slope}} \\text{v-t graph} \\xrightarrow{\\text{slope}} \\text{a-t graph}
\\]
Slopes go "down" (position to velocity to acceleration). Areas go "up" (acceleration to velocity to position). This chain works even when acceleration is not constant.
</div>

<div class="viz-placeholder" data-viz="ch01-area-under-vt"></div>

<div class="env-block example">
<strong>Example: Reading displacement from a v-t graph</strong><br>
A v-t graph shows velocity rising linearly from 0 to 12 m/s over 6 seconds.<br><br>
The area under this line is a triangle: \\(\\frac{1}{2} \\times 6 \\times 12 = 36\\) m. So the object displaced 36 m in 6 seconds.<br><br>
Check with the formula: \\(a = 12/6 = 2\\) m/s\\(^2\\). \\(x = 0 + 0 + \\frac{1}{2}(2)(36) = 36\\) m. Consistent.
</div>
`,
            visualizations: [
                {
                    id: 'ch01-area-under-vt',
                    title: 'Area Under the v-t Graph = Displacement',
                    description: 'Drag the time slider and watch the shaded area accumulate. The displacement readout shows the geometric area in real time.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0 });
                        var w = viz.width, h = viz.height;
                        var ctx = viz.ctx;

                        var v0 = 2, acc = 1.5;
                        var tSlide = 5;

                        VizEngine.createSlider(controls, 'v\u2080 (m/s)', -3, 6, 2, 0.5, function(val) { v0 = val; });
                        VizEngine.createSlider(controls, 'a (m/s\u00B2)', -3, 3, 1.5, 0.25, function(val) { acc = val; });
                        VizEngine.createSlider(controls, 'Time t (s)', 0, 8, 5, 0.1, function(val) { tSlide = val; });

                        var gL = 70, gR = w - 30, gW = gR - gL;
                        var gTop = 30, gBot = h - 50, gH = gBot - gTop;
                        var tMax = 8;

                        function draw() {
                            viz.clear();

                            // Compute v range
                            var vVals = [];
                            for (var ti = 0; ti <= tMax; ti += 0.5) { vVals.push(v0 + acc * ti); }
                            var vMin2 = Math.min.apply(null, vVals);
                            var vMax2 = Math.max.apply(null, vVals);
                            var pad = Math.max((vMax2 - vMin2) * 0.15, 1);
                            vMin2 -= pad; vMax2 += pad;
                            var vRange = vMax2 - vMin2 || 1;

                            function toSy(v) { return gBot - ((v - vMin2) / vRange) * gH; }
                            function toSx(t) { return gL + (t / tMax) * gW; }

                            // Grid
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var gi = 0; gi <= 4; gi++) {
                                var gy = gTop + gH * gi / 4;
                                ctx.beginPath(); ctx.moveTo(gL, gy); ctx.lineTo(gR, gy); ctx.stroke();
                            }
                            for (var gj = 0; gj <= tMax; gj += 2) {
                                var gx = toSx(gj);
                                ctx.beginPath(); ctx.moveTo(gx, gTop); ctx.lineTo(gx, gBot); ctx.stroke();
                            }

                            // Zero line
                            if (vMin2 < 0 && vMax2 > 0) {
                                ctx.strokeStyle = viz.colors.axis + '88'; ctx.lineWidth = 1.5;
                                var zy = toSy(0);
                                ctx.beginPath(); ctx.moveTo(gL, zy); ctx.lineTo(gR, zy); ctx.stroke();
                            }

                            // Shaded area under v-t up to tSlide
                            var zeroY = toSy(0);
                            var steps = 80;
                            ctx.beginPath();
                            ctx.moveTo(toSx(0), zeroY);
                            for (var s = 0; s <= steps; s++) {
                                var tt = (s / steps) * tSlide;
                                var vv = v0 + acc * tt;
                                ctx.lineTo(toSx(tt), toSy(vv));
                            }
                            ctx.lineTo(toSx(tSlide), zeroY);
                            ctx.closePath();
                            // Positive area = green, negative area handled by color
                            var disp = v0 * tSlide + 0.5 * acc * tSlide * tSlide;
                            ctx.fillStyle = disp >= 0 ? viz.colors.green + '33' : viz.colors.red + '33';
                            ctx.fill();
                            ctx.strokeStyle = disp >= 0 ? viz.colors.green + '88' : viz.colors.red + '88';
                            ctx.lineWidth = 1; ctx.stroke();

                            // v-t line (full range)
                            ctx.strokeStyle = viz.colors.cyan; ctx.lineWidth = 2.5;
                            ctx.shadowColor = viz.colors.cyan; ctx.shadowBlur = 5;
                            ctx.beginPath();
                            for (var i = 0; i <= 100; i++) {
                                var t2 = (i / 100) * tMax;
                                var v2 = v0 + acc * t2;
                                var px = toSx(t2), py = toSy(v2);
                                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            ctx.shadowBlur = 0;

                            // Time marker
                            ctx.strokeStyle = viz.colors.yellow; ctx.lineWidth = 1.5;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath(); ctx.moveTo(toSx(tSlide), gTop); ctx.lineTo(toSx(tSlide), gBot); ctx.stroke();
                            ctx.setLineDash([]);

                            // Current point
                            var cvNow = v0 + acc * tSlide;
                            ctx.fillStyle = viz.colors.white;
                            ctx.beginPath(); ctx.arc(toSx(tSlide), toSy(cvNow), 5, 0, Math.PI * 2); ctx.fill();

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(gL, gBot); ctx.lineTo(gR, gBot); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(gL, gTop); ctx.lineTo(gL, gBot); ctx.stroke();

                            // Axis labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            for (var lt = 0; lt <= tMax; lt += 2) {
                                ctx.fillText(lt + '', toSx(lt), gBot + 14);
                            }
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            ctx.fillText(vMax2.toFixed(1), gL - 6, gTop + 8);
                            ctx.fillText(vMin2.toFixed(1), gL - 6, gBot - 4);
                            viz.screenText('t (s)', gR - 10, gBot + 14, viz.colors.text, 11, 'left');
                            viz.screenText('v (m/s)', gL + 30, gTop - 5, viz.colors.cyan, 12);

                            // Info panel
                            viz.drawScreenRect(w - 200, 10, 185, 85, 'rgba(12,12,32,0.92)');
                            ctx.strokeStyle = viz.colors.grid; ctx.strokeRect(w - 200, 10, 185, 85);
                            viz.screenText('t = ' + tSlide.toFixed(1) + ' s', w - 108, 30, viz.colors.yellow, 12);
                            viz.screenText('v(t) = ' + cvNow.toFixed(2) + ' m/s', w - 108, 48, viz.colors.cyan, 12);
                            viz.screenText('Area = \u0394x = ' + disp.toFixed(2) + ' m', w - 108, 66, disp >= 0 ? viz.colors.green : viz.colors.red, 12);
                            viz.screenText('(shaded region)', w - 108, 82, viz.colors.text, 10);

                            // Trapezoid/triangle decomposition label
                            if (tSlide > 0.5) {
                                var midT = tSlide / 2;
                                var midV = v0 + acc * midT;
                                var midSx = toSx(midT);
                                var midSy = (toSy(midV) + zeroY) / 2;
                                viz.screenText('\u0394x', midSx, midSy, viz.colors.white + 'aa', 14, 'center', 'middle');
                            }
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A v-t graph shows velocity starting at 6 m/s and decreasing linearly to 0 over 3 seconds, then continuing to \\(-4\\) m/s over the next 2 seconds. Find displacement and distance for the whole 5-second interval.',
                    hint: 'Split into positive and negative areas. The line crosses zero at \\(t = 3\\) s.',
                    solution: 'Area 0 to 3 s: triangle = \\(\\frac{1}{2}(3)(6) = 9\\) m (positive).<br>Area 3 to 5 s: triangle = \\(\\frac{1}{2}(2)(4) = 4\\) m (negative since v is negative).<br>Displacement = \\(9 - 4 = 5\\) m. Distance = \\(9 + 4 = 13\\) m.'
                },
                {
                    question: 'On an x-t graph for uniform acceleration, the curve is a parabola opening downward with vertex at \\(t = 3\\) s. What is true about the velocity at \\(t = 3\\) s?',
                    hint: 'The vertex of a parabola is where the slope is zero.',
                    solution: 'At the vertex, the slope of the x-t graph is zero, so \\(v = 0\\). The object is momentarily at rest. Before \\(t = 3\\), the slope is positive (moving forward); after \\(t = 3\\), the slope is negative (moving backward).'
                },
                {
                    question: 'The a-t graph shows \\(a = 3\\) m/s\\(^2\\) from \\(t = 0\\) to \\(t = 4\\) s. If \\(v_0 = -2\\) m/s, find \\(v\\) at \\(t = 4\\) s. At what time does the object stop?',
                    hint: 'Area under a-t = \\(\\Delta v\\). Set \\(v = 0\\) and solve for \\(t\\).',
                    solution: '\\(\\Delta v = 3 \\times 4 = 12\\) m/s, so \\(v = -2 + 12 = 10\\) m/s.<br>Object stops when \\(0 = -2 + 3t\\), giving \\(t = 2/3 \\approx 0.67\\) s.'
                }
            ]
        },

        // ===== Section 3: Problem-Solving Strategies =====
        {
            id: 'problem-solving',
            title: 'Problem-Solving Strategies',
            content: `
<h2>A Systematic Approach to Kinematics Problems</h2>

<p>Many students find kinematics problems stressful, not because the physics is hard, but because they do not have a reliable method. Here is one that works almost every time.</p>

<div class="env-block theorem">
<strong>The Five-Step Method</strong><br>
<ol>
<li><strong>Draw a diagram.</strong> Sketch the situation. Mark positions, velocities, and the positive direction.</li>
<li><strong>List knowns and unknowns.</strong> Write down every given quantity with correct signs. Identify what you need to find.</li>
<li><strong>Choose equations.</strong> Use the "missing variable" trick. Identify which of \\(x, v, v_0, a, t\\) is neither given nor asked for, and pick the equation that does not include it.</li>
<li><strong>Solve algebraically first.</strong> Rearrange the equation symbolically before plugging in numbers. This avoids rounding errors and lets you check units.</li>
<li><strong>Check your answer.</strong> Does the sign make sense? Is the magnitude reasonable? Do the units work out?</li>
</ol>
</div>

<div class="env-block example">
<strong>Example: Emergency Braking</strong><br>
A car moves at 30 m/s. The driver sees an obstacle 80 m ahead and brakes. What deceleration is needed to stop just in time?<br><br>
<strong>Step 1</strong>: Car moves right. \\(x_0 = 0\\), \\(x = 80\\) m.<br>
<strong>Step 2</strong>: \\(v_0 = 30\\) m/s, \\(v = 0\\), \\(\\Delta x = 80\\) m. Find \\(a\\). Missing: \\(t\\).<br>
<strong>Step 3</strong>: Use equation (3): \\(v^2 = v_0^2 + 2a \\Delta x\\).<br>
<strong>Step 4</strong>: \\(0 = 900 + 2a(80)\\). So \\(a = -900/160 = -5.625\\) m/s\\(^2\\).<br>
<strong>Step 5</strong>: Negative makes sense (braking). About \\(0.57g\\), a hard but realistic braking deceleration.
</div>

<h3>Common Pitfalls</h3>

<div class="env-block warning">
<strong>Sign errors are the #1 killer</strong><br>
If you define "up" as positive and the object is thrown downward, then \\(v_0\\) is negative. If gravity points downward, then \\(a = -9.8\\) m/s\\(^2\\) (not positive). Getting signs wrong will give you nonsensical answers. Always set up the sign convention explicitly at the start.
</div>

<ul>
<li><strong>Using the wrong equation</strong>: If you use an equation containing a variable you do not know (and do not need), you have an extra unknown and cannot solve the problem with one equation.</li>
<li><strong>Forgetting initial conditions</strong>: \\(x_0 = 0\\) and \\(v_0 = 0\\) only when explicitly stated. "Starts from rest" means \\(v_0 = 0\\). "Starts from the origin" means \\(x_0 = 0\\).</li>
<li><strong>Mixing up speed and velocity</strong>: "The car is going at 60 km/h" is speed (positive). But if the car is moving leftward in your coordinate system, \\(v = -60\\) km/h.</li>
</ul>

<div class="env-block remark">
<strong>The "two-equation" approach</strong><br>
Sometimes a problem has two unknowns. Then you need two equations. This is common in problems where both the displacement and final velocity are unknown, or where time and acceleration are both unknown. Set up two equations and solve the system.
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'A ball is launched straight up at 20 m/s from a cliff 45 m high. How long until it hits the ground below? (Use \\(g = 10\\) m/s\\(^2\\), define up as positive.)',
                    hint: 'The ball starts at \\(x_0 = 45\\) m (cliff height) and ends at \\(x = 0\\) (ground). Use equation (2) and solve the quadratic.',
                    solution: '\\(0 = 45 + 20t - 5t^2\\), or \\(5t^2 - 20t - 45 = 0\\), or \\(t^2 - 4t - 9 = 0\\).<br>Using the quadratic formula: \\(t = \\frac{4 \\pm \\sqrt{16 + 36}}{2} = \\frac{4 \\pm \\sqrt{52}}{2}\\).<br>\\(t = \\frac{4 + 7.21}{2} \\approx 5.6\\) s. (We discard the negative root.)'
                },
                {
                    question: 'Two cars start from the same point. Car A starts from rest with acceleration 3 m/s\\(^2\\). Car B starts 2 seconds later with acceleration 5 m/s\\(^2\\) (also from rest). When and where does B catch A?',
                    hint: 'Let \\(t\\) be the time since A started. Then B has been moving for \\(t - 2\\) seconds. Set \\(x_A = x_B\\).',
                    solution: '\\(x_A = \\frac{1}{2}(3)t^2 = 1.5t^2\\).<br>\\(x_B = \\frac{1}{2}(5)(t-2)^2 = 2.5(t-2)^2\\) for \\(t \\geq 2\\).<br>Setting equal: \\(1.5t^2 = 2.5(t^2 - 4t + 4)\\).<br>\\(1.5t^2 = 2.5t^2 - 10t + 10\\). So \\(t^2 - 10t + 10 = 0\\).<br>\\(t = \\frac{10 \\pm \\sqrt{60}}{2} = 5 \\pm \\sqrt{15}\\).<br>\\(t \\approx 5 + 3.87 = 8.87\\) s. \\(x \\approx 1.5(8.87)^2 \\approx 118\\) m.'
                }
            ]
        },

        // ===== Section 4: Multi-Stage Motion =====
        {
            id: 'multi-stage',
            title: 'Multi-Stage Motion',
            content: `
<h2>When Motion Changes Character</h2>

<p>Real-world motion rarely involves a single constant acceleration from start to finish. A car accelerates, cruises, then brakes. A rocket burns fuel, coasts, and re-enters. Each phase has its own acceleration, and you solve each phase separately, using the end of one phase as the start of the next.</p>

<div class="env-block theorem">
<strong>Chaining Phases</strong><br>
For multi-stage motion with constant acceleration in each stage:
<ol>
<li>Solve each stage using the kinematic equations.</li>
<li>The final velocity and position of stage \\(n\\) become the initial velocity and position of stage \\(n+1\\).</li>
<li>Keep track of accumulated time, position, and velocity.</li>
</ol>
</div>

<div class="env-block example">
<strong>Example: Three-Stage Journey</strong><br>
A car starts from rest, accelerates at 2 m/s\\(^2\\) for 10 s, then cruises for 30 s, then brakes at \\(-4\\) m/s\\(^2\\) until stopping.<br><br>
<strong>Stage 1</strong> (accelerate): \\(v_1 = 0 + 2(10) = 20\\) m/s. \\(x_1 = \\frac{1}{2}(2)(100) = 100\\) m.<br>
<strong>Stage 2</strong> (cruise): \\(v_2 = 20\\) m/s. \\(x_2 = 20 \\times 30 = 600\\) m. Total position: 700 m.<br>
<strong>Stage 3</strong> (brake): \\(0 = 20^2 + 2(-4) \\Delta x\\), so \\(\\Delta x = 400/8 = 50\\) m. Time: \\(t = (0 - 20)/(-4) = 5\\) s.<br><br>
Total: 750 m in 45 s. Average speed = \\(750/45 \\approx 16.7\\) m/s.
</div>

<div class="viz-placeholder" data-viz="ch01-multi-stage-sim"></div>

<div class="env-block intuition">
<strong>The v-t graph makes multi-stage problems easy</strong><br>
Draw the v-t graph for the entire journey. Each stage is a line segment (constant acceleration = straight line). The total displacement is the total area under the graph. This geometric approach often gives the answer faster than algebra.
</div>

<h3>Reaction Time Problems</h3>

<p>A common multi-stage problem involves reaction time. When a driver sees an obstacle, there is a delay (typically 0.5 to 1.5 seconds) before they start braking. During this reaction time, the car moves at constant velocity. Only after the reaction time does braking begin.</p>

<div class="env-block example">
<strong>Example: Stopping Distance with Reaction Time</strong><br>
A car moving at 25 m/s has a reaction time of 0.8 s and braking deceleration of 6 m/s\\(^2\\).<br><br>
<strong>Stage 1</strong> (reaction): \\(d_1 = 25 \\times 0.8 = 20\\) m.<br>
<strong>Stage 2</strong> (braking): \\(0 = 25^2 + 2(-6) d_2\\), so \\(d_2 = 625/12 \\approx 52.1\\) m.<br>
Total stopping distance: \\(20 + 52.1 = 72.1\\) m. This is why tailgating is dangerous.
</div>

<div class="env-block warning">
<strong>Do not apply a single kinematic equation across two different acceleration stages!</strong><br>
Each equation assumes \\(a\\) is constant. If acceleration changes at some time \\(t_1\\), you must break the problem at \\(t_1\\) and use separate equations for each piece.
</div>
`,
            visualizations: [
                {
                    id: 'ch01-multi-stage-sim',
                    title: 'Multi-Stage Motion Simulator',
                    description: 'Configure a three-stage journey (accelerate, cruise, brake). Watch the particle traverse all stages with synchronized v-t graph and displacement accumulation.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { scale: 1, originX: 0, originY: 0 });
                        var w = viz.width, h = viz.height;
                        var ctx = viz.ctx;

                        var a1 = 3, tAccel = 6, tCruise = 4, aBrake = -6;
                        var time = 0, paused = false;

                        VizEngine.createSlider(controls, 'Accel (m/s\u00B2)', 1, 6, 3, 0.5, function(v) { a1 = v; reset(); });
                        VizEngine.createSlider(controls, 'Cruise time (s)', 1, 10, 4, 0.5, function(v) { tCruise = v; reset(); });
                        VizEngine.createButton(controls, 'Reset', reset);
                        VizEngine.createButton(controls, 'Pause/Play', function() { paused = !paused; });

                        function reset() { time = 0; }

                        function getState(t) {
                            // Stage 1: accelerate
                            var v1End = a1 * tAccel;
                            var x1End = 0.5 * a1 * tAccel * tAccel;
                            var t1End = tAccel;

                            if (t <= t1End) {
                                return { x: 0.5 * a1 * t * t, v: a1 * t, a: a1, stage: 1 };
                            }
                            // Stage 2: cruise
                            var t2End = t1End + tCruise;
                            var x2End = x1End + v1End * tCruise;
                            if (t <= t2End) {
                                var dt = t - t1End;
                                return { x: x1End + v1End * dt, v: v1End, a: 0, stage: 2 };
                            }
                            // Stage 3: brake
                            var tBrake = -v1End / aBrake;
                            var t3End = t2End + tBrake;
                            if (t <= t3End) {
                                var dt2 = t - t2End;
                                return {
                                    x: x2End + v1End * dt2 + 0.5 * aBrake * dt2 * dt2,
                                    v: v1End + aBrake * dt2,
                                    a: aBrake,
                                    stage: 3
                                };
                            }
                            var x3End = x2End + v1End * tBrake + 0.5 * aBrake * tBrake * tBrake;
                            return { x: x3End, v: 0, a: 0, stage: 4 };
                        }

                        function getTotalTime() {
                            var v1End = a1 * tAccel;
                            var tBrake = -v1End / aBrake;
                            return tAccel + tCruise + tBrake;
                        }

                        // Layout
                        var stripH = 65;
                        var gTop = stripH + 10, gBot = h - 35;
                        var gH = gBot - gTop;
                        var gL = 65, gR = w - 25, gW = gR - gL;

                        function draw() {
                            var totalT = getTotalTime();
                            var tMax = totalT + 1;
                            if (!paused && time <= totalT + 0.5) {
                                time += 0.04;
                            }

                            viz.clear();
                            var st = getState(time);
                            var finalState = getState(totalT);

                            // Ball strip
                            ctx.fillStyle = '#0e0e25';
                            ctx.fillRect(0, 0, w, stripH);

                            // Ground in strip
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(gL, stripH - 8); ctx.lineTo(gR, stripH - 8); ctx.stroke();

                            // Phase markers
                            var t1px = gL + (tAccel / tMax) * gW;
                            var t2px = gL + ((tAccel + tCruise) / tMax) * gW;
                            var t3px = gL + (totalT / tMax) * gW;

                            // Phase colors on strip
                            ctx.globalAlpha = 0.08;
                            ctx.fillStyle = viz.colors.green; ctx.fillRect(gL, 0, t1px - gL, stripH);
                            ctx.fillStyle = viz.colors.blue; ctx.fillRect(t1px, 0, t2px - t1px, stripH);
                            ctx.fillStyle = viz.colors.red; ctx.fillRect(t2px, 0, t3px - t2px, stripH);
                            ctx.globalAlpha = 1;

                            // Phase labels
                            ctx.font = '9px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillStyle = viz.colors.green; ctx.fillText('Accelerate', (gL + t1px) / 2, 12);
                            ctx.fillStyle = viz.colors.blue; ctx.fillText('Cruise', (t1px + t2px) / 2, 12);
                            ctx.fillStyle = viz.colors.red; ctx.fillText('Brake', (t2px + t3px) / 2, 12);

                            // Ball
                            var xMax = finalState.x;
                            var ballSx = gL + (st.x / (xMax || 1)) * (gW * 0.9);
                            ballSx = VizEngine.clamp(ballSx, gL + 10, gR - 10);
                            var ballSy = stripH / 2 + 5;

                            // Glow
                            var grad = ctx.createRadialGradient(ballSx, ballSy, 4, ballSx, ballSy, 22);
                            var stageColor = st.stage === 1 ? viz.colors.green : (st.stage === 2 ? viz.colors.blue : (st.stage === 3 ? viz.colors.red : viz.colors.text));
                            grad.addColorStop(0, stageColor + '88');
                            grad.addColorStop(1, stageColor + '00');
                            ctx.fillStyle = grad;
                            ctx.beginPath(); ctx.arc(ballSx, ballSy, 22, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = stageColor;
                            ctx.beginPath(); ctx.arc(ballSx, ballSy, 7, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = '#ffffff44';
                            ctx.beginPath(); ctx.arc(ballSx - 2, ballSy - 2, 2.5, 0, Math.PI * 2); ctx.fill();

                            // Info
                            viz.screenText('x=' + st.x.toFixed(1) + 'm  v=' + st.v.toFixed(1) + 'm/s  t=' + time.toFixed(1) + 's', w / 2, stripH - 2, viz.colors.text, 10);

                            // v-t graph
                            var vMax = a1 * tAccel;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(gL, gBot); ctx.lineTo(gR, gBot); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(gL, gTop); ctx.lineTo(gL, gBot); ctx.stroke();

                            // Grid
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var gi = 1; gi < 5; gi++) {
                                var gy = gTop + gH * gi / 5;
                                ctx.beginPath(); ctx.moveTo(gL, gy); ctx.lineTo(gR, gy); ctx.stroke();
                            }

                            // Y labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            ctx.fillText(vMax.toFixed(0), gL - 4, gTop + 8);
                            ctx.fillText('0', gL - 4, gBot - 2);
                            viz.screenText('v (m/s)', gL + 30, gTop - 6, viz.colors.green, 11);
                            viz.screenText('t (s)', gR - 10, gBot + 14, viz.colors.text, 10);

                            // T axis labels
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var tl = 0; tl <= Math.ceil(tMax); tl += 2) {
                                ctx.fillText(tl + '', gL + (tl / tMax) * gW, gBot + 3);
                            }

                            // Draw v-t line (full)
                            function vToSy(v) { return gBot - (v / (vMax * 1.15)) * gH; }
                            function tToSx(t) { return gL + (t / tMax) * gW; }

                            // Shaded area up to current time
                            var steps = 120;
                            ctx.beginPath();
                            ctx.moveTo(tToSx(0), gBot);
                            for (var s = 0; s <= steps; s++) {
                                var tt = (s / steps) * Math.min(time, totalT);
                                var ss = getState(tt);
                                ctx.lineTo(tToSx(tt), vToSy(ss.v));
                            }
                            ctx.lineTo(tToSx(Math.min(time, totalT)), gBot);
                            ctx.closePath();
                            ctx.fillStyle = viz.colors.green + '22'; ctx.fill();

                            // Full v-t profile
                            ctx.strokeStyle = viz.colors.cyan + '44'; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            for (var i = 0; i <= 100; i++) {
                                var t2 = (i / 100) * totalT;
                                var s2 = getState(t2);
                                var px = tToSx(t2), py = vToSy(s2.v);
                                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Highlighted v-t line up to current time
                            ctx.strokeStyle = viz.colors.cyan; ctx.lineWidth = 2.5;
                            ctx.shadowColor = viz.colors.cyan; ctx.shadowBlur = 5;
                            ctx.beginPath();
                            for (var j = 0; j <= steps; j++) {
                                var t3 = (j / steps) * Math.min(time, totalT);
                                var s3 = getState(t3);
                                var px2 = tToSx(t3), py2 = vToSy(s3.v);
                                if (j === 0) ctx.moveTo(px2, py2); else ctx.lineTo(px2, py2);
                            }
                            ctx.stroke();
                            ctx.shadowBlur = 0;

                            // Current point
                            ctx.fillStyle = viz.colors.white;
                            ctx.beginPath(); ctx.arc(tToSx(Math.min(time, totalT)), vToSy(st.v), 5, 0, Math.PI * 2); ctx.fill();

                            // Phase boundaries
                            ctx.strokeStyle = viz.colors.text + '44'; ctx.lineWidth = 1;
                            ctx.setLineDash([3, 3]);
                            [tAccel, tAccel + tCruise].forEach(function(tb) {
                                var tx2 = tToSx(tb);
                                ctx.beginPath(); ctx.moveTo(tx2, gTop); ctx.lineTo(tx2, gBot); ctx.stroke();
                            });
                            ctx.setLineDash([]);

                            // Displacement readout
                            viz.drawScreenRect(w - 180, gTop, 165, 45, 'rgba(12,12,32,0.9)');
                            ctx.strokeStyle = viz.colors.grid; ctx.strokeRect(w - 180, gTop, 165, 45);
                            viz.screenText('Displacement (area)', w - 98, gTop + 14, viz.colors.text, 10);
                            viz.screenText('\u0394x = ' + st.x.toFixed(1) + ' m', w - 98, gTop + 34, viz.colors.green, 13);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A car accelerates from rest at 2.5 m/s\\(^2\\) for 8 s, then cruises for 12 s, then decelerates at 5 m/s\\(^2\\) until it stops. Find the total distance traveled.',
                    hint: 'Solve each stage separately. The cruising speed equals the speed at the end of stage 1.',
                    solution: '<strong>Stage 1:</strong> \\(v_1 = 2.5 \\times 8 = 20\\) m/s. \\(d_1 = \\frac{1}{2}(2.5)(64) = 80\\) m.<br><strong>Stage 2:</strong> \\(d_2 = 20 \\times 12 = 240\\) m.<br><strong>Stage 3:</strong> \\(0 = 400 + 2(-5)d_3\\), so \\(d_3 = 40\\) m.<br>Total: \\(80 + 240 + 40 = 360\\) m.'
                },
                {
                    question: 'A driver moving at 28 m/s has a reaction time of 1.2 s. After reacting, they brake at 7 m/s\\(^2\\). What is the total stopping distance?',
                    hint: 'Stage 1: constant velocity for 1.2 s. Stage 2: deceleration until \\(v = 0\\).',
                    solution: '\\(d_1 = 28 \\times 1.2 = 33.6\\) m.<br>\\(0 = 28^2 + 2(-7)d_2 \\Rightarrow d_2 = 784/14 = 56\\) m.<br>Total: \\(33.6 + 56 = 89.6\\) m.'
                },
                {
                    question: 'An elevator accelerates upward at 1.2 m/s\\(^2\\) for 5 s, cruises for 10 s, then decelerates at 1.2 m/s\\(^2\\) until stopped. How high does it travel?',
                    hint: 'The motion is symmetric: acceleration and deceleration phases are mirror images.',
                    solution: '\\(v_{\\max} = 1.2 \\times 5 = 6\\) m/s.<br>\\(d_1 = \\frac{1}{2}(1.2)(25) = 15\\) m. \\(d_2 = 6 \\times 10 = 60\\) m. \\(d_3 = 15\\) m (symmetric).<br>Total height: \\(15 + 60 + 15 = 90\\) m.'
                }
            ]
        }
    ]
});
})();
