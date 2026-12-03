__d(
  "WAWebMp4AacConfig",
  ["WAWebMp4Boxes", "WAWebMp4HiddenTrackBoxes"],
  function (t, n, r, o, a, i, l) {
    var e = 1937011556,
      s = 1836069985,
      u = 1702061171,
      c = 28,
      d = 3,
      m = 4,
      p = 5,
      _ = 13,
      f = 1024,
      g = [
        96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025,
        8e3, 7350,
      ],
      h = 15,
      y = 96e3,
      C = new Set([1, 2, 4, 5, 29]),
      b = new Set([64, 102, 103, 104]);
    function v(t, n, r) {
      var a = S(t, o("WAWebMp4Boxes").findOnlyBox(n, e)),
        i = a != null ? R(t, a) : null;
      if (a == null || i == null) return null;
      var l = o("WAWebMp4Boxes").readBoxes(t, i, a.end),
        s = l != null ? o("WAWebMp4Boxes").findOnlyBox(l, u) : null;
      if (
        l == null ||
        o("WAWebMp4HiddenTrackBoxes").hidesTrackBox(
          t,
          l.filter(function (e) {
            return e !== s;
          }),
        )
      )
        return null;
      var c = s != null ? L(t, s) : null;
      return c != null ? (r * f * 1e3) / c : null;
    }
    function S(e, t) {
      if (
        t == null ||
        t.start + 8 > t.end ||
        e.getUint32(t.start + 4, !1) !== 1
      )
        return null;
      var n = o("WAWebMp4Boxes").readBoxes(e, t.start + 8, t.end);
      return (n == null ? void 0 : n.length) === 1
        ? o("WAWebMp4Boxes").findOnlyBox(n, s)
        : null;
    }
    function R(e, t) {
      if (t.start + c > t.end) return null;
      var n = (function (e) {
          return e === 0 ? 0 : e === 1 ? 16 : e === 2 ? 36 : null;
        })(e.getUint16(t.start + 8, !1)),
        r = n != null ? t.start + c + n : null;
      return r != null && r <= t.end ? r : null;
    }
    function L(e, t) {
      var n = k(e, t.start + 4, t.end, d),
        r = n != null ? E(e, n) : null,
        o = n != null && r != null ? k(e, r, n.end, m) : null,
        a =
          o != null && o.start < o.end && b.has(e.getUint8(o.start))
            ? k(e, o.start + _, o.end, p)
            : null;
      return a != null ? I(e, a) : null;
    }
    function E(e, t) {
      if (t.start + 3 > t.end) return null;
      var n = e.getUint8(t.start + 2),
        r = t.start + 3;
      return (
        D(n, 128) && (r += 2),
        D(n, 64) && (r += r < t.end ? 1 + e.getUint8(r) : 1),
        D(n, 32) && (r += 2),
        r <= t.end ? r : null
      );
    }
    function k(e, t, n, r) {
      if (t >= n || e.getUint8(t) !== r) return null;
      for (var o = 0, a = t + 1, i = 0; i < 4; i++) {
        if (a >= n) return null;
        var l = e.getUint8(a++);
        if (((o = o * 128 + (l % 128)), !D(l, 128)))
          return a + o <= n ? { type: r, start: a, end: a + o } : null;
      }
      return null;
    }
    function I(e, t) {
      var n = new T(e, t.start, t.end),
        r = n.read(5);
      if (r == null || !C.has(r)) return null;
      var o = n.read(4);
      if (o === h) {
        var a = n.read(24);
        return a != null && a > 0 && a <= y ? a : null;
      }
      return o != null ? g[o] : null;
    }
    var T = (function () {
      function e(e, t, n) {
        ((this.$1 = e), (this.$2 = t * 8), (this.$3 = n * 8));
      }
      var t = e.prototype;
      return (
        (t.read = function (t) {
          if (this.$2 + t > this.$3) return ((this.$2 = this.$3), null);
          for (var e = 0, n = 0; n < t; n++, this.$2++) {
            var r = this.$1.getUint8(Math.floor(this.$2 / 8));
            e = e * 2 + (D(r, Math.pow(2, 7 - (this.$2 % 8))) ? 1 : 0);
          }
          return e;
        }),
        e
      );
    })();
    function D(e, t) {
      return Math.floor(e / t) % 2 === 1;
    }
    l.readAacFramesDurationMs = v;
  },
  98,
);
