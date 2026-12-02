/* Heaving box, left half WAMIT (linear), right half OpenFOAM (nonlinear, viscous). Exaggerated, no controls. */
function startBoxBackground(cv) {
  var c = cv.getContext('2d');
  var B = 6, D = 1.5, Hb = 3, lam = 18.8, T = 3.47, Xh = 26;
  var w = 2 * Math.PI / T, k = 2 * Math.PI / lam, cg = lam / T / 2;
  var a = 0.075 * B;            /* heave amplitude, a/B = 0.075 */
  var ZW = 0.78, ZO = 0.69;     /* wave amplitude over a, WAMIT and OpenFOAM */
  var V = 7, E = 16;            /* vertical exaggeration, second order exaggeration */
  var DPH = -16.4 * Math.PI / 180, LD = 28; /* phase lag and decay length (m) */
  var W, H, s, cx, wy, t = 0, last = null, vort = [], lastHalf = null;
  function resize() {
    var r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    W = r.width; H = r.height; cv.width = Math.round(W * d); cv.height = Math.round(H * d); c.setTransform(d, 0, 0, d, 0, 0);
    s = W / (2 * Xh); cx = W / 2; wy = H * 0.86;
  }
  window.addEventListener('resize', resize); resize();
  function light() { return document.documentElement.classList.contains('light'); }
  function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function env(d) { return sm((cg * t - Math.max(d, 0)) / (0.6 * lam)); }
  function ramp() { var r = Math.min(1, t / (3 * T)); return 0.5 * (1 - Math.cos(Math.PI * r)); }
  function eta(kind, d) {
    d = Math.max(d, 0); var e = env(d);
    if (kind === 'W') return e * a * ZW * Math.cos(w * t - k * d);
    var A = a * ZO * Math.exp(-d / LD), th = w * t - k * d - DPH;
    return e * (A * Math.cos(th) + E * 0.5 * A * A * k * Math.cos(2 * th));
  }
  function Y(m) { return wy - m * s * V; }
  function cols() { return light() ? ['#14708f', '#c4651a'] : ['#6cbad3', '#f08a3c']; }
  function frame(ts) {
    if (last === null) last = ts;
    var dt = Math.min(0.05, (ts - last) / 1000) * 0.6; last = ts; t += dt;
    var half = Math.floor((w * t - Math.PI / 2) / Math.PI);
    if (lastHalf !== null && half !== lastHalf && ramp() > 0.25) vort.push({ age: 0, sign: half % 2 ? -1 : 1, R: 22 });
    lastHalf = half;
    vort.forEach(function (v) { v.age += dt; }); vort = vort.filter(function (v) { return v.age < 1.4 * T; });
    var cl = cols(), x, xm, d, kind;
    c.clearRect(0, 0, W, H);
    /* water */
    var g = c.createLinearGradient(0, wy - 60, 0, H);
    g.addColorStop(0, light() ? 'rgba(20,112,143,0.28)' : 'rgba(44,130,180,0.40)'); g.addColorStop(1, light() ? 'rgba(20,112,143,0.05)' : 'rgba(14,44,70,0.10)');
    c.beginPath(); c.moveTo(0, H);
    for (x = 0; x <= W + 1; x += 3) { xm = (x - cx) / s; d = Math.abs(xm) - B / 2; c.lineTo(x, Y(eta(xm < 0 ? 'W' : 'O', d))); }
    c.lineTo(W, H); c.closePath(); c.fillStyle = g; c.fill();
    [[0, cx, 'W', cl[0]], [cx, W, 'O', cl[1]]].forEach(function (q) {
      c.beginPath();
      for (x = q[0]; x <= q[1]; x += 3) { xm = (x - cx) / s; d = Math.abs(xm) - B / 2; var y = Y(eta(q[2], d)); x === q[0] ? c.moveTo(x, y) : c.lineTo(x, y); }
      c.strokeStyle = q[3]; c.lineWidth = 3; c.lineJoin = 'round'; c.stroke();
    });
    /* box */
    var heave = a * Math.cos(w * t) * ramp(), by = Y(heave), bw = B * s, bd = D * s, bh = Hb * s, left = cx - bw / 2, top = by + bd - bh;
    c.fillStyle = light() ? 'rgba(20,112,143,0.22)' : 'rgba(108,186,211,0.22)'; c.fillRect(left, top, bw / 2, bh);
    c.fillStyle = light() ? 'rgba(196,101,26,0.22)' : 'rgba(240,138,60,0.22)'; c.fillRect(cx, top, bw / 2, bh);
    c.lineWidth = 3; c.strokeStyle = cl[0]; c.beginPath(); c.moveTo(cx, top); c.lineTo(left, top); c.lineTo(left, top + bh); c.lineTo(cx, top + bh); c.stroke();
    c.strokeStyle = cl[1]; c.beginPath(); c.moveTo(cx, top); c.lineTo(left + bw, top); c.lineTo(left + bw, top + bh); c.lineTo(cx, top + bh); c.stroke();
    /* vortices at the right corner */
    vort.forEach(function (v) {
      var life = v.age / (1.4 * T), al = Math.sin(Math.PI * Math.min(1, life * 1.1)), r = v.R * (0.4 + 0.9 * life);
      var hv = a * Math.cos(w * (t - v.age)) * ramp();
      c.save(); c.translate(cx + (B / 2 + 0.6 * v.age) * s, Y(hv) + (D + 0.35 * v.age) * s); c.rotate(v.sign * v.age * 3.2); c.beginPath();
      for (var q = 0; q <= 60; q++) { var th = q / 60 * 3.2 * Math.PI, rr = r * q / 60; c.lineTo(rr * Math.cos(th), rr * Math.sin(th)); }
      c.strokeStyle = cl[1]; c.globalAlpha = al; c.lineWidth = 2.2; c.stroke(); c.restore(); c.globalAlpha = 1;
    });
    /* small labels */
    c.font = '600 15px system-ui, sans-serif'; c.textAlign = 'left'; c.fillStyle = cl[0]; c.fillText("WAMIT: linear, first order", 90, H - 22);
    c.textAlign = 'right'; c.fillStyle = cl[1]; c.fillText("OpenFOAM: nonlinear and viscous", W - 170, H - 22);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
