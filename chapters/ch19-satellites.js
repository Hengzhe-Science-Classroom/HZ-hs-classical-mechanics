// === Chapter 19: Escape Velocity & Satellites ===
(function () {
    window.CHAPTERS = window.CHAPTERS || [];

    window.CHAPTERS.push({
        id: 'ch19',
        number: 19,
        title: 'Escape Velocity & Satellites',
        subtitle: 'From orbit to infinity and beyond',
        file: 'ch19-satellites',

        sections: [
            // ============================================================
            // Section 1: Orbital Velocity
            // ============================================================
            {
                id: 'orbital-velocity',
                title: 'Orbital Velocity',
                content: `
<h2>How Fast Must a Satellite Go?</h2>

<p>For a satellite in circular orbit at radius \\(r\\) from the center of a planet of mass \\(M\\), gravitational force provides centripetal acceleration:</p>

\\[\\frac{GMm}{r^2} = \\frac{mv^2}{r}\\]

<div class="env-block theorem">
<div class="env-title">Circular orbital velocity</div>
<div class="env-body">
\\[v_{\\text{orbit}} = \\sqrt{\\frac{GM}{r}}\\]
<p>The orbital speed depends only on the central mass and the orbital radius, not on the satellite's mass. A grain of sand and a space station at the same altitude orbit at the same speed.</p>
</div>
</div>

<p>At Earth's surface (\\(r = R_E\\)):</p>

\\[v_{\\text{orbit}} = \\sqrt{gR_E} = \\sqrt{9.81 \\times 6.37 \\times 10^6} \\approx 7.9\\,\\text{km/s}\\]

<p>That is about 28,400 km/h, or Mach 23. The ISS, orbiting at about 400 km altitude, moves at 7.66 km/s and circles the Earth every 92 minutes.</p>

<div class="env-block intuition">
<div class="env-title">Newton's cannonball</div>
<div class="env-body">
<p>Newton imagined a cannon on a very tall mountain. Fire the ball slowly and it falls to Earth. Fire faster and it lands farther away. Fire at just the right speed and the ball's rate of falling exactly matches the curvature of the Earth: it falls around the Earth in a circle. This thought experiment, drawn in Newton's <em>Principia</em>, is the conceptual foundation of orbital mechanics.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-orbital-speed"></div>

<div class="env-block example">
<div class="env-title">Example: ISS orbital speed</div>
<div class="env-body">
<p>The ISS orbits at altitude \\(h = 408\\,\\text{km}\\), so \\(r = R_E + h = 6.778 \\times 10^6\\,\\text{m}\\):</p>
\\[v = \\sqrt{\\frac{3.986 \\times 10^{14}}{6.778 \\times 10^6}} = \\sqrt{5.88 \\times 10^7} \\approx 7660\\,\\text{m/s} \\approx 7.66\\,\\text{km/s}\\]
<p>Period: \\(T = 2\\pi r/v = 2\\pi(6.778 \\times 10^6)/7660 \\approx 5560\\,\\text{s} \\approx 92.6\\,\\text{min}\\).</p>
</div>
</div>

<div class="env-block remark">
<div class="env-title">Higher orbits are slower</div>
<div class="env-body">
<p>Since \\(v \\propto 1/\\sqrt{r}\\), satellites in higher orbits move slower. This is counterintuitive: to reach a higher orbit you must fire rockets forward (speeding up), but you end up in an orbit where you travel more slowly. The energy you added went into gravitational potential energy, not kinetic energy.</p>
</div>
</div>
`,
                visualizations: [
                    {
                        id: 'viz-orbital-speed',
                        title: "Newton's Cannonball: Launch Speed Explorer",
                        description: 'Adjust the launch speed to see trajectories change from suborbital (falls back) to circular orbit to elliptical orbit. Earth is drawn to scale (relative to the canvas). Watch the cannonball trace its path!',
                        setup: function (body, controls) {
                            var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                            var ctx = viz.ctx;
                            var w = viz.width, h = viz.height;

                            var launchSpeed = 0.7; // fraction of orbital velocity
                            var trail = [];
                            var simTime = 0;
                            var needsReset = true;

                            VizEngine.createSlider(controls, 'v / v_orbit', 0.3, 1.3, 0.7, 0.01, function (v) {
                                launchSpeed = v;
                                needsReset = true;
                            });
                            VizEngine.createButton(controls, 'Reset', function () { needsReset = true; });

                            // Physics setup
                            var earthCx = w / 2, earthCy = h / 2;
                            var earthR = Math.min(w, h) * 0.22;
                            var GM = earthR * earthR * 2; // So v_orbit at surface = sqrt(GM/R) = R*sqrt(2)
                            var vOrbit = Math.sqrt(GM / earthR);

                            var state = [0, 0, 0, 0]; // x, y, vx, vy

                            function resetSim() {
                                var launchX = earthCx;
                                var launchY = earthCy - earthR - 5;
                                var vx = launchSpeed * vOrbit;
                                var vy = 0;
                                state = [launchX, launchY, vx, vy];
                                trail = [[launchX, launchY]];
                                simTime = 0;
                                needsReset = false;
                            }

                            function derivs(s) {
                                var dx = s[0] - earthCx, dy = s[1] - earthCy;
                                var r2 = dx * dx + dy * dy;
                                var r = Math.sqrt(r2);
                                if (r < earthR * 0.5) return [0, 0, 0, 0];
                                var a = -GM / r2;
                                return [s[2], s[3], a * dx / r, a * dy / r];
                            }

                            function rk4Step(s, dt) {
                                var k1 = derivs(s);
                                var s2 = s.map(function (v, i) { return v + 0.5 * dt * k1[i]; });
                                var k2 = derivs(s2);
                                var s3 = s.map(function (v, i) { return v + 0.5 * dt * k2[i]; });
                                var k3 = derivs(s3);
                                var s4 = s.map(function (v, i) { return v + dt * k3[i]; });
                                var k4 = derivs(s4);
                                return s.map(function (v, i) {
                                    return v + (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
                                });
                            }

                            function draw() {
                                if (needsReset) resetSim();

                                // Physics step
                                var dt = 0.15;
                                var stepsPerFrame = 4;
                                for (var si = 0; si < stepsPerFrame; si++) {
                                    state = rk4Step(state, dt);
                                    simTime += dt;

                                    var dx = state[0] - earthCx, dy = state[1] - earthCy;
                                    var r = Math.sqrt(dx * dx + dy * dy);
                                    if (r < earthR) {
                                        // Hit the ground
                                        break;
                                    }
                                    if (r > Math.max(w, h) * 1.5) break;

                                    if (trail.length < 3000) {
                                        trail.push([state[0], state[1]]);
                                    }
                                }

                                viz.clear();

                                // Starfield
                                var seed = 99887;
                                for (var i = 0; i < 50; i++) {
                                    seed = (seed * 16807) % 2147483647;
                                    var sx = seed % w;
                                    seed = (seed * 16807) % 2147483647;
                                    var sy = seed % h;
                                    ctx.fillStyle = 'rgba(200,220,255,0.15)';
                                    ctx.beginPath();
                                    ctx.arc(sx, sy, 0.6, 0, Math.PI * 2);
                                    ctx.fill();
                                }

                                // Earth atmosphere glow
                                var atmoGlow = ctx.createRadialGradient(earthCx, earthCy, earthR, earthCx, earthCy, earthR * 1.15);
                                atmoGlow.addColorStop(0, 'rgba(100,180,255,0.2)');
                                atmoGlow.addColorStop(1, 'rgba(100,180,255,0)');
                                ctx.fillStyle = atmoGlow;
                                ctx.beginPath();
                                ctx.arc(earthCx, earthCy, earthR * 1.15, 0, Math.PI * 2);
                                ctx.fill();

                                // Earth
                                var eGrad = ctx.createRadialGradient(earthCx - earthR * 0.3, earthCy - earthR * 0.3, earthR * 0.1, earthCx, earthCy, earthR);
                                eGrad.addColorStop(0, '#7ec8e3');
                                eGrad.addColorStop(0.4, '#3a86c8');
                                eGrad.addColorStop(0.8, '#1a4a6c');
                                eGrad.addColorStop(1, '#0d2a3c');
                                ctx.fillStyle = eGrad;
                                ctx.beginPath();
                                ctx.arc(earthCx, earthCy, earthR, 0, Math.PI * 2);
                                ctx.fill();

                                // Land masses (decorative)
                                ctx.fillStyle = '#3a8a3a33';
                                ctx.beginPath();
                                ctx.arc(earthCx + earthR * 0.2, earthCy - earthR * 0.2, earthR * 0.3, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.beginPath();
                                ctx.arc(earthCx - earthR * 0.3, earthCy + earthR * 0.25, earthR * 0.2, 0, Math.PI * 2);
                                ctx.fill();

                                // Mountain / launch point
                                var mountX = earthCx, mountY = earthCy - earthR;
                                ctx.fillStyle = '#666';
                                ctx.beginPath();
                                ctx.moveTo(mountX - 8, mountY + 2);
                                ctx.lineTo(mountX, mountY - 8);
                                ctx.lineTo(mountX + 8, mountY + 2);
                                ctx.closePath();
                                ctx.fill();

                                // Trajectory trail with speed-dependent color
                                if (trail.length > 1) {
                                    for (var ti = 1; ti < trail.length; ti++) {
                                        var alpha = VizEngine.clamp(ti / trail.length, 0.05, 0.8);
                                        var dx2 = trail[ti][0] - earthCx, dy2 = trail[ti][1] - earthCy;
                                        var distFromCenter = Math.sqrt(dx2 * dx2 + dy2 * dy2);
                                        var speed = distFromCenter / earthR;
                                        var hue = VizEngine.lerp(0, 200, VizEngine.clamp(speed - 0.8, 0, 1) * 2);
                                        ctx.strokeStyle = VizEngine.hsl(hue, 80, 55);
                                        ctx.globalAlpha = alpha;
                                        ctx.lineWidth = 2;
                                        ctx.beginPath();
                                        ctx.moveTo(trail[ti - 1][0], trail[ti - 1][1]);
                                        ctx.lineTo(trail[ti][0], trail[ti][1]);
                                        ctx.stroke();
                                    }
                                    ctx.globalAlpha = 1;
                                }

                                // Cannonball
                                if (trail.length > 0) {
                                    var lastP = trail[trail.length - 1];
                                    var cbGlow = ctx.createRadialGradient(lastP[0], lastP[1], 1, lastP[0], lastP[1], 10);
                                    cbGlow.addColorStop(0, 'rgba(255,200,50,0.5)');
                                    cbGlow.addColorStop(1, 'rgba(255,200,50,0)');
                                    ctx.fillStyle = cbGlow;
                                    ctx.beginPath();
                                    ctx.arc(lastP[0], lastP[1], 10, 0, Math.PI * 2);
                                    ctx.fill();
                                    ctx.fillStyle = viz.colors.gold;
                                    ctx.beginPath();
                                    ctx.arc(lastP[0], lastP[1], 3.5, 0, Math.PI * 2);
                                    ctx.fill();
                                }

                                // Speed indicator
                                var label = launchSpeed < 0.95 ? 'Suborbital' : launchSpeed < 1.05 ? 'Circular orbit!' : 'Elliptical orbit';
                                var labelCol = launchSpeed < 0.95 ? viz.colors.red : launchSpeed < 1.05 ? viz.colors.green : viz.colors.blue;
                                viz.screenText(label, w / 2, 18, labelCol, 14, 'center');
                                viz.screenText('v = ' + (launchSpeed * 7.9).toFixed(1) + ' km/s (' + (launchSpeed * 100).toFixed(0) + '% of v_orbit)', w / 2, 36, viz.colors.text, 11);
                            }

                            viz.animate(draw);
                            return viz;
                        }
                    }
                ],
                exercises: [
                    {
                        question: 'A satellite orbits Earth at an altitude of 200 km. What is its orbital speed and period?',
                        hint: 'Use \\(v = \\sqrt{GM/r}\\) with \\(r = R_E + h\\) and \\(GM = 3.986 \\times 10^{14}\\,\\text{m}^3/\\text{s}^2\\).',
                        solution: '\\(r = 6.37 \\times 10^6 + 2 \\times 10^5 = 6.57 \\times 10^6\\,\\text{m}\\). \\(v = \\sqrt{3.986 \\times 10^{14} / 6.57 \\times 10^6} = \\sqrt{6.07 \\times 10^7} \\approx 7790\\,\\text{m/s} = 7.79\\,\\text{km/s}\\). Period: \\(T = 2\\pi r / v \\approx 5300\\,\\text{s} \\approx 88\\,\\text{min}\\).'
                    }
                ]
            },

            // ============================================================
            // Section 2: Geostationary Orbits
            // ============================================================
            {
                id: 'geostationary',
                title: 'Geostationary Orbits',
                content: `
<h2>Satellites That Stay Put</h2>

<p>A <strong>geostationary orbit</strong> is a circular orbit in the equatorial plane where the satellite's period exactly matches Earth's rotation period (23 hours, 56 minutes). From the ground, the satellite appears motionless in the sky.</p>

<div class="env-block theorem">
<div class="env-title">Geostationary orbit radius</div>
<div class="env-body">
<p>From Kepler's third law, \\(T^2 = 4\\pi^2 r^3 / (GM)\\), solving for \\(r\\):</p>
\\[r_{\\text{GEO}} = \\left(\\frac{GMT^2}{4\\pi^2}\\right)^{1/3}\\]
<p>With \\(T = 86164\\,\\text{s}\\): \\(r_{\\text{GEO}} \\approx 42,164\\,\\text{km}\\) from Earth's center, or about 35,786 km altitude. The orbital speed is about 3.07 km/s.</p>
</div>
</div>

<p>Geostationary satellites are used for:</p>
<ul>
    <li><strong>Communication:</strong> TV broadcasting, internet relay</li>
    <li><strong>Weather monitoring:</strong> continuous view of the same hemisphere</li>
    <li><strong>Navigation support:</strong> augmenting GPS</li>
</ul>

<div class="viz-placeholder" data-viz="viz-orbit-types-display"></div>

<div class="env-block remark">
<div class="env-title">The "Clarke orbit"</div>
<div class="env-body">
<p>The geostationary orbit is also called the Clarke orbit, after science fiction writer Arthur C. Clarke, who first proposed using this orbit for communication satellites in a 1945 paper. He suggested three satellites spaced 120 degrees apart could provide global coverage. Today, there are hundreds of satellites in this orbit, making it a crowded neighborhood.</p>
</div>
</div>

<h3>Other important orbits</h3>

<ul>
    <li><strong>Low Earth Orbit (LEO):</strong> 200-2000 km altitude. ISS, most Earth observation satellites, Starlink. Period: 90-130 minutes.</li>
    <li><strong>Medium Earth Orbit (MEO):</strong> 2000-35,786 km. GPS satellites orbit at about 20,200 km (period 12 hours).</li>
    <li><strong>Sun-synchronous orbit:</strong> a polar LEO that precesses to always cross the equator at the same local solar time.</li>
    <li><strong>Highly elliptical orbit (HEO):</strong> Molniya orbits provide coverage at high latitudes where geostationary satellites are too low on the horizon.</li>
</ul>

<div class="env-block warning">
<div class="env-title">Space debris</div>
<div class="env-body">
<p>There are over 30,000 tracked pieces of debris in orbit, plus millions of smaller fragments. At orbital speeds, even a 1 cm flake of paint can hit with the energy of a bullet. The "Kessler syndrome" is a feared scenario where cascading collisions produce so much debris that entire orbital zones become unusable.</p>
</div>
</div>
`,
                visualizations: [
                    {
                        id: 'viz-orbit-types-display',
                        title: 'Orbits of Earth: LEO, MEO, GEO, and the Moon',
                        description: 'Multiple orbits shown to scale (approximately). Each colored ring represents a different orbital zone. Satellites orbit at their correct relative speeds: low orbits are faster, high orbits are slower.',
                        setup: function (body, controls) {
                            var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                            var ctx = viz.ctx;
                            var w = viz.width, h = viz.height;
                            var t = 0;

                            // Radii in units where Earth R = 1
                            // LEO ~1.06R, GPS ~4.16R, GEO ~6.63R, Moon ~60.3R
                            // For display, we compress severely
                            var earthCx = w / 2, earthCy = h / 2;
                            var earthR = Math.min(w, h) * 0.08;

                            var orbits = [
                                { name: 'LEO (ISS)', rFactor: 1.8, color: '#3fb950', period: 1.5, satR: 2, nSats: 3 },
                                { name: 'MEO (GPS)', rFactor: 3.5, color: '#58a6ff', period: 4, satR: 2.5, nSats: 4 },
                                { name: 'GEO', rFactor: 5.5, color: '#f0883e', period: 8, satR: 3, nSats: 3 },
                                { name: 'Moon', rFactor: 8.5, color: '#c8c8d0', period: 45, satR: 5, nSats: 1 }
                            ];

                            function draw(ts) {
                                t = ts * 0.001;
                                viz.clear();

                                // Starfield
                                var seed = 77766;
                                for (var si = 0; si < 70; si++) {
                                    seed = (seed * 16807) % 2147483647;
                                    var sx = seed % w;
                                    seed = (seed * 16807) % 2147483647;
                                    var sy = seed % h;
                                    var bright = 0.1 + (seed % 40) / 200;
                                    ctx.fillStyle = 'rgba(200,220,255,' + bright + ')';
                                    ctx.beginPath();
                                    ctx.arc(sx, sy, 0.6, 0, Math.PI * 2);
                                    ctx.fill();
                                }

                                // Orbit rings and satellites
                                for (var oi = orbits.length - 1; oi >= 0; oi--) {
                                    var orb = orbits[oi];
                                    var orbitR = earthR * orb.rFactor;

                                    // Orbit ring
                                    ctx.strokeStyle = orb.color + '33';
                                    ctx.lineWidth = 1;
                                    ctx.beginPath();
                                    ctx.arc(earthCx, earthCy, orbitR, 0, Math.PI * 2);
                                    ctx.stroke();

                                    // Satellites
                                    var angSpeed = 2 * Math.PI / orb.period;
                                    for (var ns = 0; ns < orb.nSats; ns++) {
                                        var angle = t * angSpeed + (ns / orb.nSats) * 2 * Math.PI;
                                        var satX = earthCx + orbitR * Math.cos(angle);
                                        var satY = earthCy + orbitR * Math.sin(angle);

                                        // Trail
                                        ctx.strokeStyle = orb.color + '22';
                                        ctx.lineWidth = 1.5;
                                        ctx.beginPath();
                                        ctx.arc(earthCx, earthCy, orbitR, angle - 0.6, angle);
                                        ctx.stroke();

                                        // Sat glow
                                        var satGlow = ctx.createRadialGradient(satX, satY, orb.satR * 0.3, satX, satY, orb.satR * 4);
                                        satGlow.addColorStop(0, orb.color + '44');
                                        satGlow.addColorStop(1, orb.color + '00');
                                        ctx.fillStyle = satGlow;
                                        ctx.beginPath();
                                        ctx.arc(satX, satY, orb.satR * 4, 0, Math.PI * 2);
                                        ctx.fill();

                                        // Satellite body
                                        if (oi === 3) {
                                            // Moon: draw as a sphere
                                            var mGrad = ctx.createRadialGradient(satX - 1, satY - 1, 1, satX, satY, orb.satR);
                                            mGrad.addColorStop(0, '#eee');
                                            mGrad.addColorStop(1, '#777');
                                            ctx.fillStyle = mGrad;
                                        } else {
                                            ctx.fillStyle = orb.color;
                                        }
                                        ctx.beginPath();
                                        ctx.arc(satX, satY, orb.satR, 0, Math.PI * 2);
                                        ctx.fill();
                                    }

                                    // Label
                                    viz.screenText(orb.name, earthCx + orbitR + 8, earthCy - 8 - oi * 3, orb.color, 9, 'left');
                                }

                                // Earth atmosphere
                                var atmoGlow = ctx.createRadialGradient(earthCx, earthCy, earthR, earthCx, earthCy, earthR * 1.2);
                                atmoGlow.addColorStop(0, 'rgba(100,180,255,0.25)');
                                atmoGlow.addColorStop(1, 'rgba(100,180,255,0)');
                                ctx.fillStyle = atmoGlow;
                                ctx.beginPath();
                                ctx.arc(earthCx, earthCy, earthR * 1.2, 0, Math.PI * 2);
                                ctx.fill();

                                // Earth
                                var eGrad = ctx.createRadialGradient(earthCx - earthR * 0.3, earthCy - earthR * 0.3, earthR * 0.1, earthCx, earthCy, earthR);
                                eGrad.addColorStop(0, '#90d0f0');
                                eGrad.addColorStop(0.5, '#3a86c8');
                                eGrad.addColorStop(1, '#1a3a5c');
                                ctx.fillStyle = eGrad;
                                ctx.beginPath();
                                ctx.arc(earthCx, earthCy, earthR, 0, Math.PI * 2);
                                ctx.fill();
                                // continents
                                ctx.fillStyle = '#4aad4a22';
                                ctx.beginPath();
                                ctx.arc(earthCx + earthR * 0.2, earthCy - earthR * 0.1, earthR * 0.35, 0, Math.PI * 2);
                                ctx.fill();

                                viz.screenText('Earth', earthCx, earthCy + earthR + 12, viz.colors.blue, 10);

                                // Info panel
                                var panelX = 10, panelY = h - 90;
                                ctx.fillStyle = 'rgba(12,12,32,0.8)';
                                ctx.beginPath();
                                ctx.roundRect(panelX, panelY, 200, 80, 6);
                                ctx.fill();
                                var info = [
                                    ['LEO: 200\u20132000 km, T\u224890 min', viz.colors.green],
                                    ['MEO/GPS: ~20,200 km, T=12 hr', viz.colors.blue],
                                    ['GEO: 35,786 km, T=24 hr', viz.colors.orange],
                                    ['Moon: 384,400 km, T=27.3 d', viz.colors.white]
                                ];
                                for (var ii = 0; ii < info.length; ii++) {
                                    viz.screenText(info[ii][0], panelX + 8, panelY + 14 + ii * 17, info[ii][1], 9, 'left');
                                }

                                viz.screenText('Not to scale \u2014 Moon would be 60R away', w / 2, 14, viz.colors.text, 9);
                            }

                            viz.animate(draw);
                            return viz;
                        }
                    }
                ],
                exercises: [
                    {
                        question: 'Calculate the altitude of a geostationary orbit. Use \\(GM = 3.986 \\times 10^{14}\\,\\text{m}^3/\\text{s}^2\\) and \\(T = 86164\\,\\text{s}\\).',
                        hint: 'Use \\(r = (GMT^2/(4\\pi^2))^{1/3}\\), then subtract \\(R_E\\) to get altitude.',
                        solution: '\\(r = ((3.986 \\times 10^{14})(86164)^2 / (4\\pi^2))^{1/3} = (7.496 \\times 10^{22} / 39.48)^{1/3} = (1.899 \\times 10^{21})^{1/3} \\approx 4.216 \\times 10^7\\,\\text{m} = 42,160\\,\\text{km}\\). Altitude: \\(42160 - 6371 = 35,789\\,\\text{km}\\).'
                    }
                ]
            },

            // ============================================================
            // Section 3: Escape Velocity
            // ============================================================
            {
                id: 'escape-velocity',
                title: 'Escape Velocity',
                content: `
<h2>Breaking Free from Gravity</h2>

<p>How fast must you launch an object so it never falls back? This is the <strong>escape velocity</strong>, the minimum speed needed to escape a gravitational field entirely.</p>

<p>At the escape velocity, the object has just enough kinetic energy to overcome the gravitational potential well. It reaches infinity with zero residual speed. Setting total energy to zero:</p>

\\[\\frac{1}{2}mv_{\\text{esc}}^2 - \\frac{GMm}{r} = 0\\]

<div class="env-block theorem">
<div class="env-title">Escape velocity</div>
<div class="env-body">
\\[v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}} = \\sqrt{2}\\, v_{\\text{orbit}}\\]
<p>The escape velocity is exactly \\(\\sqrt{2} \\approx 1.414\\) times the circular orbital velocity at the same radius.</p>
</div>
</div>

<p>For Earth's surface:</p>

\\[v_{\\text{esc}} = \\sqrt{2gR_E} = \\sqrt{2 \\times 9.81 \\times 6.37 \\times 10^6} \\approx 11.2\\,\\text{km/s}\\]

<div class="env-block example">
<div class="env-title">Example: Escape velocities across the solar system</div>
<div class="env-body">
<ul>
    <li>Moon: 2.4 km/s (easy to escape, which is why it has no atmosphere)</li>
    <li>Mars: 5.0 km/s</li>
    <li>Earth: 11.2 km/s</li>
    <li>Jupiter: 59.5 km/s (enormous; it captures passing objects)</li>
    <li>Sun (from surface): 618 km/s</li>
</ul>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-escape-velocity"></div>

<div class="env-block warning">
<div class="env-title">Escape velocity vs. launch speed</div>
<div class="env-body">
<p>Escape velocity assumes a single instantaneous impulse (no further thrust). Real rockets do not need to reach escape velocity at the surface; they accelerate continuously. However, the energy calculation still tells us the minimum total energy required.</p>
</div>
</div>

<div class="env-block remark">
<div class="env-title">Black holes</div>
<div class="env-body">
<p>A black hole is an object so dense that its escape velocity exceeds the speed of light \\(c = 3 \\times 10^8\\,\\text{m/s}\\). Setting \\(v_{\\text{esc}} = c\\) and solving for \\(r\\) gives the Schwarzschild radius: \\(r_s = 2GM/c^2\\). For the Sun, this is about 3 km; for Earth, about 9 mm. Compress all the mass inside this radius and nothing, not even light, can escape.</p>
</div>
</div>
`,
                visualizations: [
                    {
                        id: 'viz-escape-velocity',
                        title: 'Escape Velocity: Energy Diagram',
                        description: 'The curve shows gravitational potential energy U(r) = -GMm/r. Adjust the total energy E to see how the orbit type changes. When E < 0, the object is trapped in the potential well. When E = 0, it just barely escapes. When E > 0, it escapes with kinetic energy to spare.',
                        setup: function (body, controls) {
                            var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                            var ctx = viz.ctx;
                            var w = viz.width, h = viz.height;

                            var totalEnergy = -0.3;
                            VizEngine.createSlider(controls, 'E (total)', -1.0, 0.5, -0.3, 0.01, function (v) { totalEnergy = v; });

                            function draw() {
                                viz.clear();

                                // Graph area
                                var graphX = 60, graphY = h - 40;
                                var graphW = w - 90, graphH = h - 80;

                                // Axes
                                ctx.strokeStyle = viz.colors.axis;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.moveTo(graphX, graphY);
                                ctx.lineTo(graphX, graphY - graphH);
                                ctx.stroke();
                                ctx.beginPath();
                                ctx.moveTo(graphX, graphY - graphH * 0.5);
                                ctx.lineTo(graphX + graphW, graphY - graphH * 0.5);
                                ctx.stroke();

                                viz.screenText('r', graphX + graphW + 10, graphY - graphH * 0.5, viz.colors.text, 12, 'left');
                                viz.screenText('Energy', graphX - 10, graphY - graphH + 5, viz.colors.text, 11, 'right');
                                viz.screenText('0', graphX - 8, graphY - graphH * 0.5, viz.colors.text, 9, 'right');

                                var zeroY = graphY - graphH * 0.5;

                                // Potential energy curve U(r) = -1/r
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 2.5;
                                ctx.shadowColor = viz.colors.blue;
                                ctx.shadowBlur = 6;
                                ctx.beginPath();
                                var started = false;
                                for (var xi = 1; xi <= graphW; xi++) {
                                    var rVal = 0.3 + (xi / graphW) * 8;
                                    var U = -1 / rVal;
                                    var py = zeroY - U * graphH * 0.45;
                                    if (py > graphY) py = graphY;
                                    if (py < graphY - graphH) { started = false; continue; }
                                    if (!started) { ctx.moveTo(graphX + xi, py); started = true; }
                                    else ctx.lineTo(graphX + xi, py);
                                }
                                ctx.stroke();
                                ctx.shadowBlur = 0;
                                viz.screenText('U(r) = \u2212GMm/r', graphX + graphW * 0.6, graphY - graphH * 0.88, viz.colors.blue, 10);

                                // Effective potential (with angular momentum) U_eff = -1/r + L^2/(2r^2)
                                var L2 = 0.5;
                                ctx.strokeStyle = viz.colors.purple;
                                ctx.lineWidth = 2;
                                ctx.shadowColor = viz.colors.purple;
                                ctx.shadowBlur = 4;
                                ctx.beginPath();
                                started = false;
                                for (var xi2 = 1; xi2 <= graphW; xi2++) {
                                    var rVal2 = 0.3 + (xi2 / graphW) * 8;
                                    var Ueff = -1 / rVal2 + L2 / (2 * rVal2 * rVal2);
                                    var py2 = zeroY - Ueff * graphH * 0.45;
                                    if (py2 > graphY || py2 < graphY - graphH) { started = false; continue; }
                                    if (!started) { ctx.moveTo(graphX + xi2, py2); started = true; }
                                    else ctx.lineTo(graphX + xi2, py2);
                                }
                                ctx.stroke();
                                ctx.shadowBlur = 0;
                                viz.screenText('U_eff (with L)', graphX + 30, graphY - graphH * 0.75, viz.colors.purple, 9, 'left');

                                // Total energy line
                                var eY = zeroY - totalEnergy * graphH * 0.45;
                                if (eY > graphY - graphH && eY < graphY) {
                                    ctx.strokeStyle = totalEnergy < -0.01 ? viz.colors.green : totalEnergy < 0.01 ? viz.colors.orange : viz.colors.red;
                                    ctx.lineWidth = 2;
                                    ctx.setLineDash([6, 4]);
                                    ctx.beginPath();
                                    ctx.moveTo(graphX, eY);
                                    ctx.lineTo(graphX + graphW, eY);
                                    ctx.stroke();
                                    ctx.setLineDash([]);

                                    var eTxt = totalEnergy < -0.01 ? 'E < 0: Bound orbit' : totalEnergy < 0.01 ? 'E = 0: Escape (parabola)' : 'E > 0: Unbound (hyperbola)';
                                    var eCol = totalEnergy < -0.01 ? viz.colors.green : totalEnergy < 0.01 ? viz.colors.orange : viz.colors.red;
                                    viz.screenText(eTxt, graphX + graphW - 5, eY - 10, eCol, 11, 'right');
                                    viz.screenText('E = ' + totalEnergy.toFixed(2), graphX + graphW - 5, eY + 14, eCol, 10, 'right');
                                }

                                // Turning points (where E = U_eff)
                                if (totalEnergy < 0) {
                                    // Find inner and outer turning points
                                    var rMin = null, rMax = null;
                                    for (var ri = 1; ri < 1000; ri++) {
                                        var r = 0.3 + ri * 0.008;
                                        var Ue = -1 / r + L2 / (2 * r * r);
                                        if (rMin === null && Ue <= totalEnergy) rMin = r;
                                        if (rMin !== null && Ue > totalEnergy && rMax === null) rMax = r;
                                    }
                                    if (rMin && rMax) {
                                        // Shade bound region
                                        var rMinPx = graphX + ((rMin - 0.3) / 8) * graphW;
                                        var rMaxPx = graphX + ((rMax - 0.3) / 8) * graphW;
                                        ctx.fillStyle = (totalEnergy < -0.01 ? viz.colors.green : viz.colors.orange) + '15';
                                        ctx.fillRect(rMinPx, graphY - graphH, rMaxPx - rMinPx, graphH);

                                        // Markers
                                        ctx.fillStyle = viz.colors.gold;
                                        ctx.beginPath();
                                        ctx.arc(rMinPx, eY, 5, 0, Math.PI * 2);
                                        ctx.fill();
                                        ctx.beginPath();
                                        ctx.arc(rMaxPx, eY, 5, 0, Math.PI * 2);
                                        ctx.fill();
                                        viz.screenText('r_min', rMinPx, eY + 16, viz.colors.gold, 8);
                                        viz.screenText('r_max', rMaxPx, eY + 16, viz.colors.gold, 8);
                                    }
                                }

                                // KE region annotation
                                if (totalEnergy < 0) {
                                    var annotR = 1.5;
                                    var annotUeff = -1 / annotR + L2 / (2 * annotR * annotR);
                                    var annotUeffY = zeroY - annotUeff * graphH * 0.45;
                                    var annotRPx = graphX + ((annotR - 0.3) / 8) * graphW;
                                    if (annotUeffY > eY && annotRPx > graphX && annotRPx < graphX + graphW) {
                                        // KE arrow
                                        ctx.strokeStyle = viz.colors.orange + '88';
                                        ctx.lineWidth = 1.5;
                                        ctx.beginPath();
                                        ctx.moveTo(annotRPx, eY + 2);
                                        ctx.lineTo(annotRPx, annotUeffY - 2);
                                        ctx.stroke();
                                        ctx.fillStyle = viz.colors.orange;
                                        ctx.beginPath();
                                        ctx.moveTo(annotRPx, eY + 2);
                                        ctx.lineTo(annotRPx - 3, eY + 8);
                                        ctx.lineTo(annotRPx + 3, eY + 8);
                                        ctx.closePath();
                                        ctx.fill();
                                        viz.screenText('KE', annotRPx + 10, (eY + annotUeffY) / 2, viz.colors.orange, 9, 'left');
                                    }
                                }

                                viz.screenText('KE = E \u2212 U_eff \u2265 0 determines allowed region', w / 2, h - 8, viz.colors.text, 9);
                            }

                            viz.animate(draw);
                            return viz;
                        }
                    }
                ],
                exercises: [
                    {
                        question: 'What is the escape velocity from the surface of Mars? (\\(M_{\\text{Mars}} = 6.42 \\times 10^{23}\\,\\text{kg}\\), \\(R_{\\text{Mars}} = 3.39 \\times 10^6\\,\\text{m}\\))',
                        hint: 'Use \\(v_{\\text{esc}} = \\sqrt{2GM/R}\\).',
                        solution: '\\(v_{\\text{esc}} = \\sqrt{2(6.674 \\times 10^{-11})(6.42 \\times 10^{23})/(3.39 \\times 10^6)} = \\sqrt{2.526 \\times 10^7} \\approx 5026\\,\\text{m/s} \\approx 5.0\\,\\text{km/s}\\).'
                    },
                    {
                        question: 'Show that \\(v_{\\text{esc}} = \\sqrt{2}\\, v_{\\text{orbit}}\\) at any radius.',
                        hint: 'Write out both formulas and compare.',
                        solution: '\\(v_{\\text{orbit}} = \\sqrt{GM/r}\\) and \\(v_{\\text{esc}} = \\sqrt{2GM/r} = \\sqrt{2} \\cdot \\sqrt{GM/r} = \\sqrt{2}\\, v_{\\text{orbit}}\\). This holds at any radius \\(r\\), not just at the surface.'
                    }
                ]
            },

            // ============================================================
            // Section 4: Types of Trajectories
            // ============================================================
            {
                id: 'trajectory-types',
                title: 'Types of Trajectories',
                content: `
<h2>From Falling Back to Flying Away</h2>

<p>When you launch a projectile from a planet's surface, its trajectory depends entirely on its launch speed relative to the orbital and escape velocities:</p>

<div class="env-block theorem">
<div class="env-title">Classification of trajectories</div>
<div class="env-body">
<ul>
    <li>\\(v < v_{\\text{orbit}}\\): <strong>Suborbital</strong> (ballistic arc, falls back to surface)</li>
    <li>\\(v = v_{\\text{orbit}}\\): <strong>Circular orbit</strong></li>
    <li>\\(v_{\\text{orbit}} < v < v_{\\text{esc}}\\): <strong>Elliptical orbit</strong> (bound, does not return to launch point if tangential)</li>
    <li>\\(v = v_{\\text{esc}} = \\sqrt{2}\\,v_{\\text{orbit}}\\): <strong>Parabolic escape</strong> (just barely escapes)</li>
    <li>\\(v > v_{\\text{esc}}\\): <strong>Hyperbolic escape</strong> (escapes with residual velocity)</li>
</ul>
</div>
</div>

<p>All these trajectories are conic sections (circle, ellipse, parabola, hyperbola) with the planet at one focus. The conic section is the unique signature of an inverse-square force law.</p>

<div class="viz-placeholder" data-viz="viz-trajectory-launcher"></div>

<div class="env-block intuition">
<div class="env-title">The smooth transition</div>
<div class="env-body">
<p>As you gradually increase the launch speed, the trajectory smoothly morphs: the ballistic arc stretches to the other side of the planet, becomes a highly eccentric ellipse, grows rounder, passes through a circle, elongates into a wider ellipse, then opens up into a parabola, and finally broadens into a hyperbola. There are no sudden jumps; nature is continuous.</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example: How fast to reach Mars?</div>
<div class="env-body">
<p>To leave Earth's orbit, a spacecraft needs \\(v_{\\text{esc}} \\approx 11.2\\) km/s. But it also needs to enter a transfer orbit to Mars (Hohmann transfer), which requires about 11.6 km/s from Earth's surface. That extra 0.4 km/s, beyond escape velocity, is what puts you on a Mars-bound trajectory. The difference between "barely escaping" and "going to Mars" is surprisingly small in speed but vast in destination.</p>
</div>
</div>
`,
                visualizations: [
                    {
                        id: 'viz-trajectory-launcher',
                        title: 'THE GRAND FINALE: Satellite Launcher',
                        description: 'Adjust launch speed and watch the trajectory morph from suborbital to circular to elliptical to escape! The Earth glows with atmosphere, and the satellite leaves a colored trail. This is the complete picture of orbital mechanics in one visualization.',
                        setup: function (body, controls) {
                            var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                            var ctx = viz.ctx;
                            var w = viz.width, h = viz.height;

                            var launchFrac = 0.85;
                            var trail = [];
                            var state = [0, 0, 0, 0];
                            var needsReset = true;
                            var simDone = false;
                            var simTime = 0;

                            var earthCx = w * 0.35, earthCy = h * 0.52;
                            var earthR = Math.min(w, h) * 0.15;
                            var GM = earthR * 50;
                            var vOrbit = Math.sqrt(GM / earthR);
                            var vEsc = vOrbit * Math.sqrt(2);

                            var speedSlider = VizEngine.createSlider(controls, 'v/v_esc', 0.3, 1.3, 0.6, 0.01, function (v) {
                                launchFrac = v;
                                needsReset = true;
                            });
                            VizEngine.createButton(controls, 'Launch!', function () { needsReset = true; });

                            function resetSim() {
                                var launchX = earthCx;
                                var launchY = earthCy - earthR - 3;
                                var vLaunch = launchFrac * vEsc;
                                state = [launchX, launchY, vLaunch, 0];
                                trail = [];
                                simTime = 0;
                                simDone = false;
                                needsReset = false;
                            }

                            function derivs(s) {
                                var dx = s[0] - earthCx, dy = s[1] - earthCy;
                                var r2 = dx * dx + dy * dy;
                                var r = Math.sqrt(r2);
                                if (r < 1) return [0, 0, 0, 0];
                                var a = -GM / r2;
                                return [s[2], s[3], a * dx / r, a * dy / r];
                            }

                            function rk4Step(s, dt) {
                                var k1 = derivs(s);
                                var s2 = s.map(function (v, i) { return v + 0.5 * dt * k1[i]; });
                                var k2 = derivs(s2);
                                var s3 = s.map(function (v, i) { return v + 0.5 * dt * k2[i]; });
                                var k3 = derivs(s3);
                                var s4 = s.map(function (v, i) { return v + dt * k3[i]; });
                                var k4 = derivs(s4);
                                return s.map(function (v, i) {
                                    return v + (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
                                });
                            }

                            function draw() {
                                if (needsReset) resetSim();

                                // Simulation steps
                                if (!simDone) {
                                    var dt = 0.08;
                                    var steps = 6;
                                    for (var si = 0; si < steps; si++) {
                                        state = rk4Step(state, dt);
                                        simTime += dt;
                                        var dx = state[0] - earthCx, dy = state[1] - earthCy;
                                        var r = Math.sqrt(dx * dx + dy * dy);
                                        var speed = Math.sqrt(state[2] * state[2] + state[3] * state[3]);
                                        trail.push([state[0], state[1], speed]);

                                        if (r < earthR * 0.95) { simDone = true; break; }
                                        if (r > Math.max(w, h) * 2) { simDone = true; break; }
                                        if (trail.length > 8000) { simDone = true; break; }
                                    }
                                }

                                viz.clear();

                                // Starfield
                                var seed = 11223;
                                for (var i = 0; i < 80; i++) {
                                    seed = (seed * 16807) % 2147483647;
                                    var sx = seed % w;
                                    seed = (seed * 16807) % 2147483647;
                                    var sy = seed % h;
                                    var bright = 0.1 + (seed % 50) / 250;
                                    var twinkle = 0.8 + 0.2 * Math.sin(simTime * 0.3 + i);
                                    ctx.fillStyle = 'rgba(200,220,255,' + (bright * twinkle) + ')';
                                    ctx.beginPath();
                                    ctx.arc(sx, sy, 0.7, 0, Math.PI * 2);
                                    ctx.fill();
                                }

                                // Earth atmosphere layers
                                for (var al = 3; al >= 1; al--) {
                                    var atR = earthR * (1 + al * 0.06);
                                    var atAlpha = 0.04 * (4 - al);
                                    ctx.strokeStyle = 'rgba(100,180,255,' + atAlpha + ')';
                                    ctx.lineWidth = 2;
                                    ctx.beginPath();
                                    ctx.arc(earthCx, earthCy, atR, 0, Math.PI * 2);
                                    ctx.stroke();
                                }

                                // Earth glow
                                var atmoGlow = ctx.createRadialGradient(earthCx, earthCy, earthR * 0.8, earthCx, earthCy, earthR * 1.4);
                                atmoGlow.addColorStop(0, 'rgba(60,140,255,0.15)');
                                atmoGlow.addColorStop(1, 'rgba(60,140,255,0)');
                                ctx.fillStyle = atmoGlow;
                                ctx.beginPath();
                                ctx.arc(earthCx, earthCy, earthR * 1.4, 0, Math.PI * 2);
                                ctx.fill();

                                // Earth body
                                var eGrad = ctx.createRadialGradient(earthCx - earthR * 0.3, earthCy - earthR * 0.3, earthR * 0.1, earthCx, earthCy, earthR);
                                eGrad.addColorStop(0, '#90d8f0');
                                eGrad.addColorStop(0.35, '#4a9ecc');
                                eGrad.addColorStop(0.7, '#2a6a9c');
                                eGrad.addColorStop(1, '#0d2a3c');
                                ctx.fillStyle = eGrad;
                                ctx.beginPath();
                                ctx.arc(earthCx, earthCy, earthR, 0, Math.PI * 2);
                                ctx.fill();

                                // Continents
                                ctx.fillStyle = '#3a9a4a22';
                                ctx.beginPath();
                                ctx.arc(earthCx + earthR * 0.15, earthCy - earthR * 0.2, earthR * 0.35, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.beginPath();
                                ctx.arc(earthCx - earthR * 0.3, earthCy + earthR * 0.3, earthR * 0.22, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.beginPath();
                                ctx.arc(earthCx + earthR * 0.35, earthCy + earthR * 0.25, earthR * 0.18, 0, Math.PI * 2);
                                ctx.fill();

                                // Ice caps
                                ctx.fillStyle = 'rgba(255,255,255,0.15)';
                                ctx.beginPath();
                                ctx.arc(earthCx, earthCy - earthR * 0.85, earthR * 0.25, 0, Math.PI * 2);
                                ctx.fill();

                                // Trajectory trail
                                if (trail.length > 1) {
                                    var maxSpeed = vEsc * 1.3;
                                    for (var ti = 1; ti < trail.length; ti++) {
                                        var alpha = VizEngine.clamp(0.1 + (ti / trail.length) * 0.7, 0.05, 0.85);
                                        var speedNorm = trail[ti][2] / maxSpeed;
                                        var hue = VizEngine.lerp(180, 0, VizEngine.clamp(speedNorm, 0, 1));
                                        var lum = 40 + speedNorm * 25;
                                        ctx.strokeStyle = VizEngine.hsl(hue, 85, lum);
                                        ctx.globalAlpha = alpha;
                                        ctx.lineWidth = 1.5 + speedNorm;
                                        ctx.beginPath();
                                        ctx.moveTo(trail[ti - 1][0], trail[ti - 1][1]);
                                        ctx.lineTo(trail[ti][0], trail[ti][1]);
                                        ctx.stroke();
                                    }
                                    ctx.globalAlpha = 1;

                                    // Satellite at current position
                                    var last = trail[trail.length - 1];
                                    var satGlow = ctx.createRadialGradient(last[0], last[1], 1, last[0], last[1], 12);
                                    satGlow.addColorStop(0, 'rgba(255,215,0,0.6)');
                                    satGlow.addColorStop(1, 'rgba(255,215,0,0)');
                                    ctx.fillStyle = satGlow;
                                    ctx.beginPath();
                                    ctx.arc(last[0], last[1], 12, 0, Math.PI * 2);
                                    ctx.fill();
                                    ctx.fillStyle = viz.colors.gold;
                                    ctx.beginPath();
                                    ctx.arc(last[0], last[1], 3, 0, Math.PI * 2);
                                    ctx.fill();
                                }

                                // Launch point marker
                                ctx.fillStyle = viz.colors.red;
                                ctx.beginPath();
                                ctx.moveTo(earthCx - 5, earthCy - earthR - 2);
                                ctx.lineTo(earthCx, earthCy - earthR - 10);
                                ctx.lineTo(earthCx + 5, earthCy - earthR - 2);
                                ctx.closePath();
                                ctx.fill();

                                // Classification
                                var vLaunch = launchFrac * vEsc;
                                var vOrbitRatio = vLaunch / vOrbit;
                                var trajType, trajCol;
                                if (vOrbitRatio < 0.95) { trajType = 'SUBORBITAL'; trajCol = viz.colors.red; }
                                else if (vOrbitRatio < 1.05) { trajType = 'CIRCULAR ORBIT'; trajCol = viz.colors.green; }
                                else if (launchFrac < 0.98) { trajType = 'ELLIPTICAL ORBIT'; trajCol = viz.colors.blue; }
                                else if (launchFrac < 1.02) { trajType = 'PARABOLIC ESCAPE'; trajCol = viz.colors.orange; }
                                else { trajType = 'HYPERBOLIC ESCAPE'; trajCol = viz.colors.purple; }

                                // Info panel (right)
                                var panelX = w * 0.65, panelY = 20;
                                var panelW = w * 0.33, panelH = h - 40;
                                ctx.fillStyle = 'rgba(12,12,32,0.85)';
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.roundRect(panelX, panelY, panelW, panelH, 8);
                                ctx.fill();
                                ctx.stroke();

                                viz.screenText(trajType, panelX + panelW / 2, panelY + 22, trajCol, 14, 'center');

                                // Speed gauge
                                var gaugeY = panelY + 50;
                                var gaugeW = panelW - 30;
                                var gaugeX = panelX + 15;
                                var gaugeH = 12;

                                // Background bar
                                ctx.fillStyle = 'rgba(30,30,60,0.8)';
                                ctx.fillRect(gaugeX, gaugeY, gaugeW, gaugeH);

                                // Sections
                                var orbFrac = 1 / (Math.sqrt(2) * 1.3);
                                var escFrac = 1 / 1.3;
                                ctx.fillStyle = viz.colors.red + '44';
                                ctx.fillRect(gaugeX, gaugeY, gaugeW * orbFrac, gaugeH);
                                ctx.fillStyle = viz.colors.green + '44';
                                ctx.fillRect(gaugeX + gaugeW * orbFrac, gaugeY, gaugeW * 0.005, gaugeH);
                                ctx.fillStyle = viz.colors.blue + '44';
                                ctx.fillRect(gaugeX + gaugeW * orbFrac, gaugeY, gaugeW * (escFrac - orbFrac), gaugeH);
                                ctx.fillStyle = viz.colors.purple + '44';
                                ctx.fillRect(gaugeX + gaugeW * escFrac, gaugeY, gaugeW * (1 - escFrac), gaugeH);

                                // Markers
                                var orbMarkerX = gaugeX + gaugeW * orbFrac;
                                var escMarkerX = gaugeX + gaugeW * escFrac;
                                ctx.strokeStyle = viz.colors.green;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.moveTo(orbMarkerX, gaugeY - 2);
                                ctx.lineTo(orbMarkerX, gaugeY + gaugeH + 2);
                                ctx.stroke();
                                viz.screenText('v_orb', orbMarkerX, gaugeY + gaugeH + 12, viz.colors.green, 8, 'center');

                                ctx.strokeStyle = viz.colors.orange;
                                ctx.beginPath();
                                ctx.moveTo(escMarkerX, gaugeY - 2);
                                ctx.lineTo(escMarkerX, gaugeY + gaugeH + 2);
                                ctx.stroke();
                                viz.screenText('v_esc', escMarkerX, gaugeY + gaugeH + 12, viz.colors.orange, 8, 'center');

                                // Current speed indicator
                                var curX = gaugeX + (launchFrac / 1.3) * gaugeW;
                                ctx.fillStyle = viz.colors.gold;
                                ctx.beginPath();
                                ctx.moveTo(curX, gaugeY - 5);
                                ctx.lineTo(curX - 4, gaugeY - 10);
                                ctx.lineTo(curX + 4, gaugeY - 10);
                                ctx.closePath();
                                ctx.fill();

                                // Speed numbers
                                var speedKmS = launchFrac * 11.2;
                                viz.screenText('v = ' + speedKmS.toFixed(1) + ' km/s', panelX + panelW / 2, gaugeY + gaugeH + 30, viz.colors.white, 12, 'center');
                                viz.screenText('v/v_esc = ' + launchFrac.toFixed(2), panelX + panelW / 2, gaugeY + gaugeH + 48, viz.colors.text, 10, 'center');
                                viz.screenText('v/v_orb = ' + (launchFrac * Math.sqrt(2)).toFixed(2), panelX + panelW / 2, gaugeY + gaugeH + 64, viz.colors.text, 10, 'center');

                                // Classification legend
                                var legY = gaugeY + gaugeH + 90;
                                var legItems = [
                                    ['\u25CF Suborbital: v < v_orb', viz.colors.red],
                                    ['\u25CF Circular: v = v_orb', viz.colors.green],
                                    ['\u25CF Elliptical: v_orb < v < v_esc', viz.colors.blue],
                                    ['\u25CF Parabolic: v = v_esc', viz.colors.orange],
                                    ['\u25CF Hyperbolic: v > v_esc', viz.colors.purple]
                                ];
                                for (var li = 0; li < legItems.length; li++) {
                                    viz.screenText(legItems[li][0], panelX + 15, legY + li * 18, legItems[li][1], 10, 'left');
                                }

                                // Energy info
                                var ke = 0.5 * vLaunch * vLaunch;
                                var pe = -GM / earthR;
                                var totalE = ke + pe;
                                var eSign = totalE < 0 ? '' : '+';
                                viz.screenText('Energy at launch:', panelX + panelW / 2, legY + 110, viz.colors.gold, 11, 'center');
                                viz.screenText('KE = ' + ke.toFixed(0), panelX + panelW / 2, legY + 128, viz.colors.orange, 10, 'center');
                                viz.screenText('PE = ' + pe.toFixed(0), panelX + panelW / 2, legY + 144, viz.colors.blue, 10, 'center');
                                viz.screenText('E = ' + eSign + totalE.toFixed(0), panelX + panelW / 2, legY + 162, totalE < 0 ? viz.colors.green : viz.colors.red, 11, 'center');
                            }

                            viz.animate(draw);
                            return viz;
                        }
                    }
                ],
                exercises: [
                    {
                        question: 'A satellite is launched horizontally from Earth\'s surface at 9.0 km/s. Is it in a circular orbit, elliptical orbit, or does it escape? (\\(v_{\\text{orbit}} \\approx 7.9\\) km/s, \\(v_{\\text{esc}} \\approx 11.2\\) km/s)',
                        hint: 'Compare the launch speed to the orbital and escape velocities.',
                        solution: 'Since \\(7.9 < 9.0 < 11.2\\), we have \\(v_{\\text{orbit}} < v < v_{\\text{esc}}\\). The satellite enters an elliptical orbit. It is bound to Earth but does not follow a circular path.'
                    }
                ]
            },

            // ============================================================
            // Section 5: Space Exploration
            // ============================================================
            {
                id: 'space-exploration',
                title: 'Space Exploration',
                content: `
<h2>Reaching the Stars</h2>

<p>Everything we have learned comes together in the engineering of space missions. Launching a spacecraft is the ultimate application of Newtonian gravity.</p>

<h3>Hohmann transfer orbits</h3>

<p>The most fuel-efficient way to move between two circular orbits is the <strong>Hohmann transfer</strong>: an elliptical orbit that is tangent to both the initial and final circles.</p>

<div class="env-block theorem">
<div class="env-title">Hohmann transfer</div>
<div class="env-body">
<p>To transfer from circular orbit of radius \\(r_1\\) to \\(r_2\\), the transfer ellipse has semi-major axis \\(a_t = (r_1 + r_2)/2\\). Two burns are needed:</p>
<ol>
    <li>At \\(r_1\\): increase speed from \\(v_1 = \\sqrt{GM/r_1}\\) to \\(v_{t1} = \\sqrt{GM(2/r_1 - 1/a_t)}\\)</li>
    <li>At \\(r_2\\): increase speed from \\(v_{t2} = \\sqrt{GM(2/r_2 - 1/a_t)}\\) to \\(v_2 = \\sqrt{GM/r_2}\\)</li>
</ol>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-hohmann"></div>

<h3>Gravity assists</h3>

<p>A spacecraft can gain (or lose) speed by flying close to a planet, using the planet's gravity as a "slingshot." The Voyager probes used gravity assists from Jupiter and Saturn to reach speeds high enough to leave the solar system.</p>

<div class="env-block intuition">
<div class="env-title">Why gravity assists work</div>
<div class="env-body">
<p>In the planet's reference frame, the spacecraft enters and exits with the same speed (energy is conserved). But the planet is moving, so in the Sun's frame, the exit velocity can be very different from the entry velocity. It is like bouncing a tennis ball off an oncoming truck: the ball picks up the truck's speed. The planet barely notices (its mass is enormous), but the spacecraft gets a significant boost.</p>
</div>
</div>

<h3>The rocket equation</h3>

<p>The Tsiolkovsky rocket equation relates the velocity change \\(\\Delta v\\) to the exhaust velocity \\(v_e\\) and the mass ratio:</p>

\\[\\Delta v = v_e \\ln\\frac{m_0}{m_f}\\]

<p>where \\(m_0\\) is the initial mass and \\(m_f\\) is the final mass after burning fuel. This equation reveals the "tyranny of the rocket equation": because of the logarithm, achieving large \\(\\Delta v\\) requires exponentially more fuel.</p>

<div class="env-block example">
<div class="env-title">Example: Reaching LEO</div>
<div class="env-body">
<p>To reach low Earth orbit requires \\(\\Delta v \\approx 9.4\\) km/s (including gravity and drag losses). With a typical exhaust velocity of \\(v_e = 3.5\\) km/s (RP-1/LOX), the mass ratio must be \\(m_0/m_f = e^{9.4/3.5} \\approx 14.7\\). Over 93% of the initial mass must be fuel! This is why rockets are mostly fuel tanks with a tiny payload on top.</p>
</div>
</div>

<div class="env-block remark">
<div class="env-title">The future</div>
<div class="env-body">
<p>The laws of gravity that Newton discovered over 300 years ago are the same laws that guide every spacecraft we launch today. From calculating the Moon's orbit to planning the trajectory to Mars, from GPS satellites to interstellar probes, universal gravitation remains one of humanity's most powerful and far-reaching intellectual achievements.</p>
</div>
</div>
`,
                visualizations: [
                    {
                        id: 'viz-hohmann',
                        title: 'Hohmann Transfer Orbit',
                        description: 'Watch a spacecraft perform a Hohmann transfer between two circular orbits. Two engine burns (shown as flashes) propel the spacecraft from the inner orbit to the outer orbit along an efficient elliptical path.',
                        setup: function (body, controls) {
                            var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0 });
                            var ctx = viz.ctx;
                            var w = viz.width, h = viz.height;
                            var t = 0;

                            var innerR = Math.min(w, h) * 0.15;
                            var outerFactor = 2.5;
                            var cx = w * 0.45, cy = h * 0.5;
                            var outerR = innerR * outerFactor;

                            VizEngine.createSlider(controls, 'Outer/Inner', 1.5, 4, 2.5, 0.1, function (v) { outerFactor = v; outerR = innerR * v; });

                            function draw(ts) {
                                t = ts * 0.001;
                                viz.clear();

                                // Starfield
                                var seed = 44455;
                                for (var si = 0; si < 50; si++) {
                                    seed = (seed * 16807) % 2147483647;
                                    var sx = seed % w;
                                    seed = (seed * 16807) % 2147483647;
                                    var sy = seed % h;
                                    ctx.fillStyle = 'rgba(200,220,255,0.12)';
                                    ctx.beginPath();
                                    ctx.arc(sx, sy, 0.6, 0, Math.PI * 2);
                                    ctx.fill();
                                }

                                // Central body (sun/planet)
                                var sunGlow = ctx.createRadialGradient(cx, cy, 3, cx, cy, 25);
                                sunGlow.addColorStop(0, 'rgba(255,220,100,0.5)');
                                sunGlow.addColorStop(1, 'rgba(255,150,30,0)');
                                ctx.fillStyle = sunGlow;
                                ctx.beginPath();
                                ctx.arc(cx, cy, 25, 0, Math.PI * 2);
                                ctx.fill();

                                var sGrad = ctx.createRadialGradient(cx - 2, cy - 2, 1, cx, cy, 8);
                                sGrad.addColorStop(0, '#fff');
                                sGrad.addColorStop(0.5, '#ffd700');
                                sGrad.addColorStop(1, '#cc8800');
                                ctx.fillStyle = sGrad;
                                ctx.beginPath();
                                ctx.arc(cx, cy, 8, 0, Math.PI * 2);
                                ctx.fill();

                                // Inner orbit
                                ctx.strokeStyle = viz.colors.green + '55';
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
                                ctx.stroke();

                                // Outer orbit
                                ctx.strokeStyle = viz.colors.blue + '55';
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
                                ctx.stroke();

                                // Transfer ellipse
                                var transferA = (innerR + outerR) / 2;
                                var transferC = transferA - innerR;
                                var transferB = Math.sqrt(transferA * transferA - transferC * transferC);
                                var ellCx = cx + transferC;

                                // Only draw the upper half of the transfer ellipse
                                ctx.strokeStyle = viz.colors.orange + '66';
                                ctx.lineWidth = 1.5;
                                ctx.setLineDash([5, 5]);
                                ctx.beginPath();
                                ctx.ellipse(ellCx, cy, transferA, transferB, 0, Math.PI, 0);
                                ctx.stroke();
                                ctx.setLineDash([]);

                                // Animation cycle
                                var cyclePeriod = 12;
                                var phase = (t % cyclePeriod) / cyclePeriod;
                                // Phase 0-0.3: orbiting inner
                                // Phase 0.3-0.65: transfer
                                // Phase 0.65-1: orbiting outer

                                var satX, satY, satColor;
                                var innerAngSpeed = 2 * Math.PI / 3;
                                var outerAngSpeed = 2 * Math.PI / (3 * Math.pow(outerFactor, 1.5));

                                if (phase < 0.3) {
                                    // Inner orbit
                                    var angle = t * innerAngSpeed;
                                    satX = cx + innerR * Math.cos(angle);
                                    satY = cy + innerR * Math.sin(angle);
                                    satColor = viz.colors.green;

                                    // Trail on inner orbit
                                    ctx.strokeStyle = viz.colors.green + '44';
                                    ctx.lineWidth = 2;
                                    ctx.beginPath();
                                    ctx.arc(cx, cy, innerR, angle - 1.0, angle);
                                    ctx.stroke();
                                } else if (phase < 0.65) {
                                    // Transfer orbit (parametric along half-ellipse)
                                    var tp = (phase - 0.3) / 0.35;
                                    var tAngle = Math.PI - tp * Math.PI;
                                    satX = ellCx + transferA * Math.cos(tAngle);
                                    satY = cy + transferB * Math.sin(tAngle);
                                    satColor = viz.colors.orange;

                                    // Draw transfer trail
                                    ctx.strokeStyle = viz.colors.orange;
                                    ctx.lineWidth = 2.5;
                                    ctx.shadowColor = viz.colors.orange;
                                    ctx.shadowBlur = 6;
                                    ctx.beginPath();
                                    var trailSteps = 60;
                                    for (var tsi = 0; tsi <= trailSteps; tsi++) {
                                        var ttp = tsi / trailSteps * tp;
                                        var ttAngle = Math.PI - ttp * Math.PI;
                                        var ttx = ellCx + transferA * Math.cos(ttAngle);
                                        var tty = cy + transferB * Math.sin(ttAngle);
                                        if (tsi === 0) ctx.moveTo(ttx, tty);
                                        else ctx.lineTo(ttx, tty);
                                    }
                                    ctx.stroke();
                                    ctx.shadowBlur = 0;

                                    // Burn flash at start
                                    if (tp < 0.1) {
                                        var burnFlash = (1 - tp / 0.1);
                                        ctx.fillStyle = 'rgba(255,200,50,' + burnFlash * 0.5 + ')';
                                        ctx.beginPath();
                                        ctx.arc(cx + innerR, cy, 15 * burnFlash, 0, Math.PI * 2);
                                        ctx.fill();
                                        viz.screenText('\u0394v\u2081 BURN!', cx + innerR + 20, cy - 15, viz.colors.gold, 12, 'left');
                                    }
                                } else {
                                    // Outer orbit
                                    var baseAngle = 0;
                                    var outerPhase = (phase - 0.65) / 0.35;
                                    var angle2 = baseAngle + outerPhase * 2 * Math.PI * 0.3;
                                    satX = cx + outerR * Math.cos(angle2);
                                    satY = cy - outerR * Math.sin(angle2);
                                    satColor = viz.colors.blue;

                                    // Trail on outer orbit
                                    ctx.strokeStyle = viz.colors.blue + '44';
                                    ctx.lineWidth = 2;
                                    ctx.beginPath();
                                    ctx.arc(cx, cy, outerR, -angle2, -(angle2 - 0.8));
                                    ctx.stroke();

                                    // Show full transfer path
                                    ctx.strokeStyle = viz.colors.orange + '33';
                                    ctx.lineWidth = 1.5;
                                    ctx.beginPath();
                                    ctx.ellipse(ellCx, cy, transferA, transferB, 0, Math.PI, 0);
                                    ctx.stroke();

                                    // Burn flash at arrival
                                    if (outerPhase < 0.1) {
                                        var burnFlash2 = (1 - outerPhase / 0.1);
                                        ctx.fillStyle = 'rgba(255,200,50,' + burnFlash2 * 0.5 + ')';
                                        ctx.beginPath();
                                        ctx.arc(cx - outerR, cy, 15 * burnFlash2, 0, Math.PI * 2);
                                        ctx.fill();
                                        viz.screenText('\u0394v\u2082 BURN!', cx - outerR - 20, cy - 15, viz.colors.gold, 12, 'right');
                                    }
                                }

                                // Satellite
                                var satGlow = ctx.createRadialGradient(satX, satY, 1, satX, satY, 14);
                                satGlow.addColorStop(0, satColor + '66');
                                satGlow.addColorStop(1, satColor + '00');
                                ctx.fillStyle = satGlow;
                                ctx.beginPath();
                                ctx.arc(satX, satY, 14, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.fillStyle = satColor;
                                ctx.beginPath();
                                ctx.arc(satX, satY, 4, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.fillStyle = 'rgba(255,255,255,0.3)';
                                ctx.beginPath();
                                ctx.arc(satX - 1, satY - 1, 1.5, 0, Math.PI * 2);
                                ctx.fill();

                                // Labels
                                viz.screenText('Inner orbit (r\u2081)', cx, cy + innerR + 14, viz.colors.green, 9);
                                viz.screenText('Outer orbit (r\u2082)', cx, cy + outerR + 14, viz.colors.blue, 9);
                                viz.screenText('Transfer: a = (r\u2081+r\u2082)/2', cx - transferA * 0.3, cy - transferB - 10, viz.colors.orange, 9);
                                viz.screenText('r\u2082/r\u2081 = ' + outerFactor.toFixed(1), 15, 18, viz.colors.white, 11, 'left');

                                // Hohmann info
                                viz.screenText('Hohmann Transfer: minimum-energy path between circular orbits', w / 2, h - 12, viz.colors.text, 9);
                            }

                            viz.animate(draw);
                            return viz;
                        }
                    }
                ],
                exercises: [
                    {
                        question: 'A spacecraft in LEO (\\(r_1 = 6600\\) km) wants to transfer to GEO (\\(r_2 = 42000\\) km). What is the semi-major axis of the Hohmann transfer ellipse?',
                        hint: 'The transfer ellipse is tangent to both orbits.',
                        solution: '\\(a_t = (r_1 + r_2)/2 = (6600 + 42000)/2 = 24300\\,\\text{km}\\).'
                    },
                    {
                        question: 'Why can\'t a rocket with exhaust velocity 3 km/s and mass ratio \\(m_0/m_f = 5\\) reach escape velocity from Earth?',
                        hint: 'Use the Tsiolkovsky equation: \\(\\Delta v = v_e \\ln(m_0/m_f)\\).',
                        solution: '\\(\\Delta v = 3 \\times \\ln(5) = 3 \\times 1.609 = 4.83\\,\\text{km/s}\\). This is far less than the \\(\\approx 11.2\\) km/s needed to escape Earth. Even accounting for orbital mechanics (launch from equator into orbit first), it falls well short. Multistage rockets or higher exhaust velocities are needed.'
                    }
                ]
            }
        ]
    });
})();
