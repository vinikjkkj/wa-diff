__d(
  "WAWebVoipBackgroundSegmenter",
  ["err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "c875cf6f142676c611849b11272178e902231c60abdc0026700cf828468b2caf",
      s = 16,
      u = 432,
      c = 0.872,
      d = 1.23,
      m = 0.5625,
      p = 0.3125,
      _ = 0.125,
      f = 400,
      g = 4,
      h = 12,
      y = 0.12,
      C = 0.37;
    function b(e, t, n) {
      var r = Math.max(1, e),
        o = Math.max(1, t);
      (o >= r && r > n
        ? ((o = Math.floor((o * n) / r)), (r = n))
        : r >= o && o > n && ((r = Math.floor((r * n) / o)), (o = n)),
        (r = Math.min(r, u)),
        (o = Math.min(o, u)));
      var a = Math.ceil(r / s) * s,
        i = Math.ceil(o / s) * s;
      return {
        contentHeight: o,
        contentWidth: r,
        height: i,
        offsetX: Math.floor((a - r) / 2),
        offsetY: Math.floor((i - o) / 2),
        width: a,
      };
    }
    function v(e, t, n) {
      (e.copyWithin(0, t, 2 * t),
        e.copyWithin((n - 1) * t, (n - 2) * t, (n - 1) * t));
      for (var r = 0; r < e.length; r += t)
        ((e[r] = e[r + 1]), (e[r + t - 1] = e[r + t - 2]));
    }
    function S(e, t, n) {
      for (var r = t.length, o = 0, a = 0; o < r; o++, a += 4)
        ((n[o] = e[a] / 255),
          (n[r + o] = (e[a + 1] / 255 - 0.5) * c),
          (n[2 * r + o] = (e[a + 2] / 255 - 0.5) * d));
      n.set(t, 3 * r);
    }
    var R = (function () {
      function e(e, t) {
        ((this.$3 = null), (this.$1 = e), (this.$2 = t));
      }
      e.create = async function (n, r) {
        var t = await Promise.all([P(n.modelUrl), N(n, r)]),
          o = t[0],
          a = t[1];
        return new e(a, a.Module.load(o));
      };
      var t = e.prototype;
      return (
        (t.warmUp = function (t, n) {
          if (t < 1)
            throw r("err")("background segmenter: a warm-up needs a timed run");
          for (
            var e = this.$4(b(1280, 720, n)),
              o = e.framing,
              a = e.tensor,
              i = 1 / 0,
              l = 0;
            l <= t;
            l++
          ) {
            var s = self.performance.now(),
              u = this.$2.forward([a]),
              c = self.performance.now() - s;
            try {
              var d;
              if (
                ((d = u[0]) == null ? void 0 : d.data.length) !==
                o.width * o.height
              )
                return null;
            } finally {
              u.forEach(function (e) {
                return e.delete();
              });
            }
            l > 0 && (i = Math.min(i, c));
          }
          return i;
        }),
        (t.resetTracking = function () {
          var e = this.$3;
          e != null &&
            (e.tracking.fill(0), (e.hasHistory = !1), (e.steadyAtMs = null));
        }),
        (t.segment = function (t, n) {
          var e = this.$4(n),
            o = n.height,
            a = n.width,
            i = a * o;
          if (t.length !== 4 * i)
            throw r("err")(
              "background segmenter: " +
                t.length +
                " input bytes for " +
                a +
                "x" +
                o,
            );
          S(t, e.tracking, e.tensor.data);
          var l = this.$2.forward([e.tensor]);
          try {
            var s,
              u = (s = l[0]) == null ? void 0 : s.data;
            if (u == null || u.length !== i) {
              var c;
              throw r("err")(
                "background segmenter: " +
                  ((c = u == null ? void 0 : u.length) != null ? c : 0) +
                  " mask values for " +
                  a +
                  "x" +
                  o,
              );
            }
            e.tracking.set(u);
          } finally {
            l.forEach(function (e) {
              return e.delete();
            });
          }
          return (E(e), k(e, t, self.performance.now()));
        }),
        (t.close = function () {
          (this.$5(), this.$2.delete());
        }),
        (t.$4 = function (t) {
          var e = this.$3;
          if (e != null && L(e.framing, t)) return e;
          this.$5();
          var n = t.contentHeight,
            r = t.contentWidth,
            o = t.height,
            a = t.width,
            i = a * o,
            l = {
              change: new Float32Array(i),
              changeRowSums: new Float32Array(i),
              framing: t,
              hasHistory: !1,
              mask: new Float32Array(r * n),
              newest: 0,
              recent: [
                new Float32Array(i),
                new Float32Array(i),
                new Float32Array(i),
              ],
              previousPixels: new Uint8Array(4 * i),
              steadyAtMs: null,
              steadyMask: new Float32Array(r * n),
              tensor: this.$1.Tensor.zeros([1, 4, o, a]),
              tracking: new Float32Array(i),
            };
          return ((this.$3 = l), l);
        }),
        (t.$5 = function () {
          var e = this.$3;
          ((this.$3 = null), e == null || e.tensor.delete());
        }),
        e
      );
    })();
    function L(e, t) {
      return (
        e.width === t.width &&
        e.height === t.height &&
        e.contentWidth === t.contentWidth &&
        e.contentHeight === t.contentHeight &&
        e.offsetX === t.offsetX &&
        e.offsetY === t.offsetY
      );
    }
    function E(e) {
      var t = e.framing,
        n = e.mask,
        r = e.recent,
        o = e.tracking,
        a = t.contentHeight,
        i = t.contentWidth,
        l = t.height,
        s = t.offsetX,
        u = t.offsetY,
        c = t.width,
        d = (e.newest + 1) % 3,
        f = r[d];
      (f.set(o),
        v(f, c, l),
        e.hasHistory ||
          (r[(d + 1) % 3].set(f), r[(d + 2) % 3].set(f), (e.hasHistory = !0)),
        (e.newest = d));
      for (var g = r[(d + 2) % 3], h = r[(d + 1) % 3], y = 0; y < a; y++)
        for (var C = (y + u) * c + s, b = y * i, S = 0; S < i; S++) {
          var R = C + S;
          n[b + S] = m * f[R] + p * g[R] + _ * h[R];
        }
      return n;
    }
    function k(e, t, n) {
      var r = e.change,
        o = e.framing,
        a = e.mask,
        i = e.previousPixels,
        l = e.steadyMask,
        s = e.steadyAtMs;
      if (((e.steadyAtMs = n), s == null)) return (l.set(a), i.set(t), l);
      var u = o.contentHeight,
        c = o.contentWidth,
        d = o.offsetX,
        m = o.offsetY,
        p = o.width;
      (T(e, t), i.set(t));
      for (var _ = 1 - Math.exp(-Math.max(0, n - s) / f), b = 0; b < u; b++)
        for (var v = (b + m) * p + d, S = b * c, R = 0; R < c; R++) {
          var L = S + R,
            E = a[L] - l[L],
            k = Math.max(I(r[v + R], g, h), I(Math.abs(E), y, C));
          l[L] += (_ + (1 - _) * k) * E;
        }
      return l;
    }
    function I(e, t, n) {
      return Math.min(1, Math.max(0, (e - t) / (n - t)));
    }
    function T(e, t) {
      for (
        var n = e.change,
          r = e.changeRowSums,
          o = e.framing,
          a = e.previousPixels,
          i = o.height,
          l = o.width,
          s = 0,
          u = 0;
        s < n.length;
        s++, u += 4
      )
        n[s] = Math.max(
          Math.abs(t[u] - a[u]),
          Math.abs(t[u + 1] - a[u + 1]),
          Math.abs(t[u + 2] - a[u + 2]),
        );
      for (var c = 0; c < i; c++)
        for (var d = c * l, m = 0; m < l; m++)
          r[d + m] =
            n[d + Math.max(m - 1, 0)] +
            n[d + m] +
            n[d + Math.min(m + 1, l - 1)];
      for (var p = 0; p < i; p++)
        for (
          var _ = Math.max(p - 1, 0) * l,
            f = p * l,
            g = Math.min(p + 1, i - 1) * l,
            h = 0;
          h < l;
          h++
        )
          n[f + h] = (r[_ + h] + r[f + h] + r[g + h]) / 9;
    }
    var D = 500;
    function x() {
      return new Promise(function (e) {
        self.setTimeout(e, D);
      });
    }
    async function $(e, t) {
      var n;
      try {
        n = await self.fetch(e);
      } catch (n) {
        if (!t) throw n;
        return (await x(), $(e, !1));
      }
      if (!n.ok) {
        if (n.status >= 500 && t) return (await x(), $(e, !1));
        throw r("err")("background segmenter: model fetch failed: " + n.status);
      }
      try {
        return await n.arrayBuffer();
      } catch (n) {
        if (!t) throw n;
        return (await x(), $(e, !1));
      }
    }
    async function P(t) {
      var n = await $(t, !0),
        o = new Uint8Array(await self.crypto.subtle.digest("SHA-256", n)),
        a = Array.from(o, function (e) {
          return e.toString(16).padStart(2, "0");
        }).join("");
      if (a !== e)
        throw r("err")("background segmenter: unexpected model SHA-256 " + a);
      return new Uint8Array(n);
    }
    async function N(e, t) {
      if (self.createWAWebVoipSegmentationRuntime == null)
        try {
          self.importScripts(e.wasmLoaderUrl);
        } catch (t) {
          (await x(), self.importScripts(e.wasmLoaderUrl));
        }
      var n = self.createWAWebVoipSegmentationRuntime;
      if (typeof n != "function")
        throw r("err")(
          "background segmenter: the runtime script defined no factory",
        );
      return await n({
        locateFile: function (n) {
          return n.endsWith(".wasm") ? e.wasmBinaryUrl : n;
        },
        printErr: t,
      });
    }
    ((l.MODEL_SHA256 = e),
      (l.getModelFraming = b),
      (l.fixBorder = v),
      (l.fillModelInput = S),
      (l.WAWebVoipBackgroundSegmenter = R));
  },
  98,
);
