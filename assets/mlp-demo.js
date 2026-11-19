/* MLP 训练演示：纯手写，不依赖任何库 */
(function () {
  var cvB = document.getElementById('cv-boundary');
  var cvL = document.getElementById('cv-loss');
  if (!cvB || !cvL) return;
  var gB = cvB.getContext('2d');
  var gL = cvL.getContext('2d');

  /* ---------- 可复现的随机数 ---------- */
  var seed = 20261119;
  function rnd() {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  function gauss() {
    var u = 1 - rnd(), v = rnd();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  /* ---------- 双月数据集 ---------- */
  var N = 240, X = [], Y = [];
  (function buildData() {
    var half = N / 2;
    for (var i = 0; i < half; i++) {
      var th = Math.PI * i / (half - 1);
      X.push([Math.cos(th) + gauss() * 0.09, Math.sin(th) + gauss() * 0.09]); Y.push(1);
      X.push([1 - Math.cos(th) + gauss() * 0.09, 0.5 - Math.sin(th) + gauss() * 0.09]); Y.push(0);
    }
  })();

  /* ---------- 网络 ---------- */
  var H = 16, lr = 0.15;
  var W1, b1, W2, b2, lossHist, epoch, acc;

  function uniform(n, s) {
    var a = new Array(n);
    for (var i = 0; i < n; i++) a[i] = gauss() * s;
    return a;
  }

  function reset(keep) {
    var s1 = Math.sqrt(2 / 2), s2 = Math.sqrt(2 / H);
    W1 = uniform(2 * H, s1); b1 = new Array(H).fill(0);
    W2 = uniform(H, s2); b2 = [0];
    lossHist = [];
    epoch = 0;
    if (!keep) { drawBoundary(); drawLoss(); }
  }

  function forward(x) {
    var h = new Array(H), z2 = 0;
    for (var j = 0; j < H; j++) {
      h[j] = Math.tanh(W1[2 * j] * x[0] + W1[2 * j + 1] * x[1] + b1[j]);
      z2 += W2[j] * h[j];
    }
    z2 += b2[0];
    return { h: h, p: 1 / (1 + Math.exp(-z2)) };
  }

  function trainStep() {
    var dW1 = new Array(2 * H).fill(0), db1 = new Array(H).fill(0);
    var dW2 = new Array(H).fill(0), db2 = 0, L = 0;
    var n = X.length;
    for (var i = 0; i < n; i++) {
      var o = forward(X[i]), y = Y[i], p = o.p;
      p = Math.min(Math.max(p, 1e-7), 1 - 1e-7);
      L += -(y * Math.log(p) + (1 - y) * Math.log(1 - p));
      var dz2 = (p - y) / n;
      db2 += dz2;
      for (var j = 0; j < H; j++) {
        dW2[j] += dz2 * o.h[j];
        var dz1 = dz2 * W2[j] * (1 - o.h[j] * o.h[j]);
        db1[j] += dz1;
        dW1[2 * j] += dz1 * X[i][0];
        dW1[2 * j + 1] += dz1 * X[i][1];
      }
    }
    for (var k = 0; k < H; k++) {
      W2[k] -= lr * dW2[k];
      b2[0] -= lr * db2;
      b1[k] -= lr * db1[k];
      W1[2 * k] -= lr * dW1[2 * k];
      W1[2 * k + 1] -= lr * dW1[2 * k + 1];
    }
    epoch++;
    lossHist.push(L / n);
    if (lossHist.length > 400) lossHist.shift();
  }

  /* ---------- 坐标系 ---------- */
  var BX = [-0.7, 2.0], BY = [-0.6, 1.35];
  function toPix(x, y, w, h) {
    return [ (x - BX[0]) / (BX[1] - BX[0]) * w,
             h - (y - BY[0]) / (BY[1] - BY[0]) * h ];
  }

  function fitCanvas(cv, ctx) {
    var r = window.devicePixelRatio || 1;
    var w = cv.clientWidth, h = cv.clientHeight;
    if (cv.width !== w * r || cv.height !== h * r) { cv.width = w * r; cv.height = h * r; }
    ctx.setTransform(r, 0, 0, r, 0, 0);
    return [w, h];
  }

  function drawBoundary() {
    var d = fitCanvas(cvB, gB), w = d[0], h = d[1];
    var step = 6, cell = 2;
    gB.clearRect(0, 0, w, h);
    for (var px = 0; px < w; px += step) {
      for (var py = 0; py < h; py += step) {
        var x = BX[0] + (px + step / 2) / w * (BX[1] - BX[0]);
        var yy = BY[0] + (h - py - step / 2) / h * (BY[1] - BY[0]);
        var p = forward([x, yy]).p;
        var t = Math.min(Math.max((p - 0.5) * 2.4 + 0.5, 0), 1);
        var r = Math.round(54 + t * 190), gg = Math.round(120 - Math.abs(t - 0.5) * 60), b = Math.round(220 - t * 150);
        gB.fillStyle = 'rgba(' + r + ',' + gg + ',' + b + ',' + (0.10 + Math.abs(t - 0.5) * 0.55) + ')';
        gB.fillRect(px, py, step, step);
      }
    }
    for (var i = 0; i < X.length; i++) {
      var q = toPix(X[i][0], X[i][1], w, h);
      gB.beginPath();
      gB.arc(q[0], q[1], 2.8, 0, 6.2832);
      gB.fillStyle = Y[i] ? 'rgba(235,240,255,.92)' : 'rgba(255,190,120,.92)';
      gB.fill();
    }
    var a = 0, c = 0;
    for (var k = 0; k < X.length; k++) {
      var pred = forward(X[k]).p > 0.5 ? 1 : 0;
      if (pred === Y[k]) c++;
      a++;
    }
    acc = c / a;
  }

  function drawLoss() {
    var d = fitCanvas(cvL, gL), w = d[0], h = d[1];
    gL.clearRect(0, 0, w, h);
    var pad = 26;
    var maxL = Math.max(0.02, Math.max.apply(null, lossHist.concat([0.05])) * 1.15);
    gL.strokeStyle = 'rgba(128,140,155,.22)';
    gL.lineWidth = 1;
    for (var i = 0; i <= 3; i++) {
      var gy = pad + (h - pad * 1.6) * i / 3;
      gL.beginPath(); gL.moveTo(pad, gy); gL.lineTo(w - 8, gy); gL.stroke();
    }
    gL.fillStyle = 'rgba(150,160,175,.85)';
    gL.font = '10px ui-monospace,Consolas,monospace';
    gL.fillText(maxL.toFixed(2), 4, pad + 4);
    gL.fillText('0', 4, h - pad * 0.9);
    if (lossHist.length > 1) {
      gL.beginPath();
      for (var k = 0; k < lossHist.length; k++) {
        var px = pad + (w - pad - 8) * k / (lossHist.length - 1);
        var py = h - pad * 0.8 - (h - pad * 1.8) * (lossHist[k] / maxL);
        k ? gL.lineTo(px, py) : gL.moveTo(px, py);
      }
      gL.strokeStyle = '#57b7a3';
      gL.lineWidth = 2;
      gL.lineJoin = 'round';
      gL.stroke();
    }
    var out = document.getElementById('mlp-stat');
    if (out) {
      out.textContent = 'epoch ' + epoch + '　loss ' + (lossHist.length ? lossHist[lossHist.length - 1].toFixed(3) : '—') + '　acc ' + (acc ? (acc * 100).toFixed(1) + '%' : '—');
    }
  }

  /* ---------- 循环 ---------- */
  var running = true, raf = null;
  function loop() {
    if (running) {
      trainStep();
      drawBoundary();
      drawLoss();
      if (epoch > 400 && lossHist.length && lossHist[lossHist.length - 1] < 0.012) {
        running = false;
        if (btn) btn.textContent = '继续';
      }
    }
    raf = requestAnimationFrame(loop);
  }

  var btn = document.getElementById('mlp-toggle');
  if (btn) btn.addEventListener('click', function () {
    running = !running;
    btn.textContent = running ? '暂停' : '继续';
  });
  var rb = document.getElementById('mlp-reset');
  if (rb) rb.addEventListener('click', function () {
    reset(false);
    running = true;
    if (btn) btn.textContent = '暂停';
  });
  var lrIn = document.getElementById('mlp-lr');
  if (lrIn) lrIn.addEventListener('input', function () {
    lr = parseFloat(lrIn.value);
    var o = document.getElementById('mlp-lr-val');
    if (o) o.textContent = lr.toFixed(2);
  });
  var hIn = document.getElementById('mlp-h');
  if (hIn) hIn.addEventListener('change', function () {
    H = parseInt(hIn.value, 10);
    reset(false);
    running = true;
    if (btn) btn.textContent = '暂停';
  });

  reset(false);
  drawBoundary();
  drawLoss();
  raf = requestAnimationFrame(loop);
  window.addEventListener('resize', function () { drawBoundary(); drawLoss(); });
})();
