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
      C = 0.37,
      b = 3,
      v = 15,
      S = 1e3,
      R = 50,
      L = 96,
      E = 0.0075,
      k = 6;
    function I(e, t, n) {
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
    function T(e, t, n) {
      (e.copyWithin(0, t, 2 * t),
        e.copyWithin((n - 1) * t, (n - 2) * t, (n - 1) * t));
      for (var r = 0; r < e.length; r += t)
        ((e[r] = e[r + 1]), (e[r + t - 1] = e[r + t - 2]));
    }
    function D(e, t, n) {
      for (var r = t.length, o = 0, a = 0; o < r; o++, a += 4)
        ((n[o] = e[a] / 255),
          (n[r + o] = (e[a + 1] / 255 - 0.5) * c),
          (n[2 * r + o] = (e[a + 2] / 255 - 0.5) * d));
      n.set(t, 3 * r);
    }
    var x = (function () {
      function e(e, t) {
        ((this.$3 = null), (this.$4 = !1), (this.$1 = e), (this.$2 = t));
      }
      e.create = async function (n, r) {
        var t = await Promise.all([U(n.modelUrl), V(n, r)]),
          o = t[0],
          a = t[1];
        return new e(a, a.Module.load(o));
      };
      var t = e.prototype;
      return (
        (t.warmUp = function (t, n) {
          if (((this.$4 = !1), t < 1))
            throw r("err")("background segmenter: a warm-up needs a timed run");
          for (
            var e = this.$5(I(1280, 720, n)),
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
          this.$4 = !1;
          var e = this.$3;
          e != null &&
            (e.tracking.fill(0),
            (e.hasHistory = !1),
            (e.steadyAtMs = null),
            (e.consecStillSkips = 0),
            (e.settledFrames = 0));
        }),
        (t.didLastSegmentSkip = function () {
          return this.$4;
        }),
        (t.segment = function (t, n) {
          this.$4 = !1;
          var e = this.$5(n),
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
          var l = self.performance.now(),
            s = e.steadyAtMs != null && !M(e, t);
          if (!s && $(e, l))
            return (e.consecStillSkips++, (this.$4 = !0), e.steadyMask);
          D(t, e.tracking, e.tensor.data);
          var u = this.$2.forward([e.tensor]);
          try {
            var c,
              d = (c = u[0]) == null ? void 0 : c.data;
            if (d == null || d.length !== i) {
              var m;
              throw r("err")(
                "background segmenter: " +
                  ((m = d == null ? void 0 : d.length) != null ? m : 0) +
                  " mask values for " +
                  a +
                  "x" +
                  o,
              );
            }
            e.tracking.set(d);
          } finally {
            u.forEach(function (e) {
              return e.delete();
            });
          }
          var p = e.consecStillSkips > 0;
          return (
            (e.consecStillSkips = 0),
            (e.settledFrames = s ? 0 : e.settledFrames + 1),
            w(e),
            A(e, t, l, p, p && !s)
          );
        }),
        (t.close = function () {
          (this.$6(), this.$2.delete());
        }),
        (t.$5 = function (t) {
          var e = this.$3;
          if (e != null && P(e.framing, t)) return e;
          this.$6();
          var n = t.contentHeight,
            r = t.contentWidth,
            o = t.height,
            a = t.width,
            i = a * o,
            l = {
              change: new Float32Array(i),
              changeRowSums: new Float32Array(i),
              consecStillSkips: 0,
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
              settledFrames: 0,
              steadyAtMs: null,
              steadyMask: new Float32Array(r * n),
              tensor: this.$1.Tensor.zeros([1, 4, o, a]),
              tracking: new Float32Array(i),
            };
          return ((this.$3 = l), l);
        }),
        (t.$6 = function () {
          this.$4 = !1;
          var e = this.$3;
          ((this.$3 = null), e == null || e.tensor.delete());
        }),
        e
      );
    })();
    function $(e, t) {
      var n = e.steadyAtMs;
      return (
        n != null && e.settledFrames >= b && e.consecStillSkips < v && t - n < S
      );
    }
    function P(e, t) {
      return (
        e.width === t.width &&
        e.height === t.height &&
        e.contentWidth === t.contentWidth &&
        e.contentHeight === t.contentHeight &&
        e.offsetX === t.offsetX &&
        e.offsetY === t.offsetY
      );
    }
    function N(e, t) {
      for (
        var n = e.framing,
          r = e.previousPixels,
          o = n.contentHeight,
          a = n.contentWidth,
          i = n.offsetX,
          l = n.offsetY,
          s = n.width,
          u = Math.floor(o / 4) * 4,
          c = Math.floor(a / 4) * 4,
          d = 0,
          m = 0,
          p = 2;
        p < u;
        p += 4
      )
        for (var _ = (p + l) * s + i, f = 2; f < c; f += 4) {
          var g = (_ + f) * 4;
          ((d += t[g] - r[g]), m++);
        }
      var h = m > 0 ? Math.round(d / m) : 0;
      return Math.max(-k, Math.min(k, h));
    }
    function M(e, t) {
      var n = e.framing,
        r = e.previousPixels,
        o = n.contentHeight,
        a = n.contentWidth,
        i = n.offsetX,
        l = n.offsetY,
        s = n.width,
        u = Math.floor(a / 4),
        c = Math.floor(o / 4),
        d = u * c;
      if (d === 0) return !1;
      for (
        var m = N(e, t) * 16,
          p = Math.max(1, Math.floor(d * E)),
          _ = s * 4,
          f = 0,
          g = 0;
        g < c * 4;
        g += 4
      )
        for (
          var h = ((g + l) * s + i) * 4, y = h + _, C = y + _, b = C + _, v = 0;
          v < u * 4;
          v += 4
        ) {
          var S = v * 4,
            R = h + S,
            k = y + S,
            I = C + S,
            T = b + S,
            D =
              t[R] +
              t[R + 4] +
              t[R + 8] +
              t[R + 12] +
              t[k] +
              t[k + 4] +
              t[k + 8] +
              t[k + 12] +
              t[I] +
              t[I + 4] +
              t[I + 8] +
              t[I + 12] +
              t[T] +
              t[T + 4] +
              t[T + 8] +
              t[T + 12] -
              (r[R] +
                r[R + 4] +
                r[R + 8] +
                r[R + 12] +
                r[k] +
                r[k + 4] +
                r[k + 8] +
                r[k + 12] +
                r[I] +
                r[I + 4] +
                r[I + 8] +
                r[I + 12] +
                r[T] +
                r[T + 4] +
                r[T + 8] +
                r[T + 12]);
          if (Math.abs(D - m) > L) {
            if ((f++, f >= p)) return !1;
            continue;
          }
          var x =
            t[R + 1] +
            t[R + 5] +
            t[R + 9] +
            t[R + 13] +
            t[k + 1] +
            t[k + 5] +
            t[k + 9] +
            t[k + 13] +
            t[I + 1] +
            t[I + 5] +
            t[I + 9] +
            t[I + 13] +
            t[T + 1] +
            t[T + 5] +
            t[T + 9] +
            t[T + 13] -
            (r[R + 1] +
              r[R + 5] +
              r[R + 9] +
              r[R + 13] +
              r[k + 1] +
              r[k + 5] +
              r[k + 9] +
              r[k + 13] +
              r[I + 1] +
              r[I + 5] +
              r[I + 9] +
              r[I + 13] +
              r[T + 1] +
              r[T + 5] +
              r[T + 9] +
              r[T + 13]);
          if (Math.abs(x) > L) {
            if ((f++, f >= p)) return !1;
            continue;
          }
          var $ =
            t[R + 2] +
            t[R + 6] +
            t[R + 10] +
            t[R + 14] +
            t[k + 2] +
            t[k + 6] +
            t[k + 10] +
            t[k + 14] +
            t[I + 2] +
            t[I + 6] +
            t[I + 10] +
            t[I + 14] +
            t[T + 2] +
            t[T + 6] +
            t[T + 10] +
            t[T + 14] -
            (r[R + 2] +
              r[R + 6] +
              r[R + 10] +
              r[R + 14] +
              r[k + 2] +
              r[k + 6] +
              r[k + 10] +
              r[k + 14] +
              r[I + 2] +
              r[I + 6] +
              r[I + 10] +
              r[I + 14] +
              r[T + 2] +
              r[T + 6] +
              r[T + 10] +
              r[T + 14]);
          if (Math.abs($) > L && (f++, f >= p)) return !1;
        }
      return !0;
    }
    function w(e) {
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
        T(f, c, l),
        e.hasHistory ||
          (r[(d + 1) % 3].set(f), r[(d + 2) % 3].set(f), (e.hasHistory = !0)),
        (e.newest = d));
      for (var g = r[(d + 2) % 3], h = r[(d + 1) % 3], y = 0; y < a; y++)
        for (var C = (y + u) * c + s, b = y * i, v = 0; v < i; v++) {
          var S = C + v;
          n[b + v] = m * f[S] + p * g[S] + _ * h[S];
        }
      return n;
    }
    function A(e, t, n, r, o) {
      var a = e.change,
        i = e.framing,
        l = e.mask,
        s = e.previousPixels,
        u = e.steadyMask,
        c = e.steadyAtMs;
      if (((e.steadyAtMs = n), c == null)) return (u.set(l), s.set(t), u);
      var d = i.contentHeight,
        m = i.contentWidth,
        p = i.offsetX,
        _ = i.offsetY,
        b = i.width,
        v = o ? N(e, t) : 0;
      (O(e, t, v), s.set(t));
      for (
        var S = Math.max(0, n - c),
          L = r ? Math.min(S, R) : S,
          E = 1 - Math.exp(-L / f),
          k = 0;
        k < d;
        k++
      )
        for (var I = (k + _) * b + p, T = k * m, D = 0; D < m; D++) {
          var x = T + D,
            $ = l[x] - u[x],
            P = Math.max(F(a[I + D], g, h), F(Math.abs($), y, C));
          u[x] += (E + (1 - E) * P) * $;
        }
      return u;
    }
    function F(e, t, n) {
      return Math.min(1, Math.max(0, (e - t) / (n - t)));
    }
    function O(e, t, n) {
      for (
        var r = e.change,
          o = e.changeRowSums,
          a = e.framing,
          i = e.previousPixels,
          l = a.height,
          s = a.width,
          u = 0,
          c = 0;
        u < r.length;
        u++, c += 4
      ) {
        var d = Math.min(255, Math.max(0, i[c] + n));
        r[u] = Math.max(
          Math.abs(t[c] - d),
          Math.abs(t[c + 1] - i[c + 1]),
          Math.abs(t[c + 2] - i[c + 2]),
        );
      }
      for (var m = 0; m < l; m++)
        for (var p = m * s, _ = 0; _ < s; _++)
          o[p + _] =
            r[p + Math.max(_ - 1, 0)] +
            r[p + _] +
            r[p + Math.min(_ + 1, s - 1)];
      for (var f = 0; f < l; f++)
        for (
          var g = Math.max(f - 1, 0) * s,
            h = f * s,
            y = Math.min(f + 1, l - 1) * s,
            C = 0;
          C < s;
          C++
        )
          r[h + C] = (o[g + C] + o[h + C] + o[y + C]) / 9;
    }
    var B = 500;
    function W() {
      return new Promise(function (e) {
        self.setTimeout(e, B);
      });
    }
    async function q(e, t) {
      var n;
      try {
        n = await self.fetch(e);
      } catch (n) {
        if (!t) throw n;
        return (await W(), q(e, !1));
      }
      if (!n.ok) {
        if (n.status >= 500 && t) return (await W(), q(e, !1));
        throw r("err")("background segmenter: model fetch failed: " + n.status);
      }
      try {
        return await n.arrayBuffer();
      } catch (n) {
        if (!t) throw n;
        return (await W(), q(e, !1));
      }
    }
    async function U(t) {
      var n = await q(t, !0),
        o = new Uint8Array(await self.crypto.subtle.digest("SHA-256", n)),
        a = Array.from(o, function (e) {
          return e.toString(16).padStart(2, "0");
        }).join("");
      if (a !== e)
        throw r("err")("background segmenter: unexpected model SHA-256 " + a);
      return new Uint8Array(n);
    }
    async function V(e, t) {
      if (self.createWAWebVoipSegmentationRuntime == null)
        try {
          self.importScripts(e.wasmLoaderUrl);
        } catch (t) {
          (await W(), self.importScripts(e.wasmLoaderUrl));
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
      (l.getModelFraming = I),
      (l.fixBorder = T),
      (l.fillModelInput = D),
      (l.WAWebVoipBackgroundSegmenter = x));
  },
  98,
);
