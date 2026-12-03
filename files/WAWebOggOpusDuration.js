__d(
  "WAWebOggOpusDuration",
  [],
  function (t, n, r, o, a, i) {
    var e = 1332176723,
      l = 27,
      s = 22,
      u = 1,
      c = 79764919,
      d = 1332770163,
      m = 1214603620,
      p = 19,
      _ = 2,
      f = 48,
      g = [480, 960, 1920, 2880],
      h = [480, 960],
      y = [120, 240, 480, 960],
      C = 5760,
      b = 255,
      v = -1,
      S = 4294967296,
      R = 4294967295,
      L = 2097151,
      E = null;
    function k(e) {
      var t = $(e, 0),
        n = t != null ? N(e, t) : null;
      if (t == null || n == null) return null;
      var r = I(e, t);
      if (r == null) return null;
      var o =
        (r.audioSamples - C > r.lastGranule ? r.audioSamples : r.lastGranule) -
        n;
      return o > 0 ? Math.floor(o / f) : null;
    }
    function I(e, t) {
      for (var n = new D(e), r = Math.max(t.granule, 0), o = t, a = 0; ; a++) {
        if (!T(o, t, a, n.isPacketOpen())) return null;
        if ((n.add(o), o.end >= e.byteLength)) break;
        var i = $(e, o.end);
        if (i == null || (i.granule !== v && i.granule < r)) return null;
        ((r = Math.max(r, i.granule)), (o = i));
      }
      return n.isPacketOpen()
        ? null
        : { audioSamples: n.audioSamples, lastGranule: r };
    }
    function T(e, t, n, r) {
      return (
        e.serial === t.serial &&
        e.sequence === t.sequence + n &&
        e.continued === r
      );
    }
    var D = (function () {
      function e(e) {
        ((this.audioSamples = 0),
          (this.$2 = 0),
          (this.$3 = 0),
          (this.$4 = 0),
          (this.$5 = 0),
          (this.$1 = e));
      }
      var t = e.prototype;
      return (
        (t.isPacketOpen = function () {
          return this.$3 > 0;
        }),
        (t.add = function (t) {
          for (var e = t.payloadStart, n = 0; n < t.segmentCount; n++) {
            var r = this.$1.getUint8(t.lacingStart + n);
            (this.$6(e, r), (this.$3 += r), (e += r), r < b && this.$7());
          }
        }),
        (t.$6 = function (t, n) {
          n !== 0 &&
            (this.$3 === 0 && (this.$4 = this.$1.getUint8(t)),
            this.$3 <= 1 &&
              this.$3 + n > 1 &&
              (this.$5 = this.$1.getUint8(t + 1 - this.$3)));
        }),
        (t.$7 = function () {
          (this.$2 >= _ &&
            this.$3 > 0 &&
            (this.audioSamples += Math.min(x(this.$4) * this.$8(), C)),
            this.$2++,
            (this.$3 = 0));
        }),
        (t.$8 = function () {
          var e = this;
          return (function (t) {
            return t === 0
              ? 1
              : t === 1 || t === 2
                ? 2
                : e.$3 > 1
                  ? e.$5 & 63
                  : 0;
          })(this.$4 & 3);
        }),
        e
      );
    })();
    function x(e) {
      var t = e >> 3;
      return t < 12
        ? g[t % g.length]
        : t < 16
          ? h[t % h.length]
          : y[t % y.length];
    }
    function $(t, n) {
      if (
        n + l > t.byteLength ||
        t.getUint32(n, !1) !== e ||
        t.getUint8(n + 4) !== 0
      )
        return null;
      var r = t.getUint8(n + 26),
        o = n + l,
        a = o + r;
      if (a > t.byteLength) return null;
      for (var i = a, c = 0; c < r; c++) i += t.getUint8(o + c);
      var d = P(t, n + 6);
      return i > t.byteLength ||
        d == null ||
        M(t, n, i) !== t.getUint32(n + s, !0)
        ? null
        : {
            serial: t.getUint32(n + 14, !0),
            sequence: t.getUint32(n + 18, !0),
            continued: (t.getUint8(n + 5) & u) !== 0,
            granule: d,
            payloadStart: a,
            end: i,
            lacingStart: o,
            segmentCount: r,
          };
    }
    function P(e, t) {
      var n = e.getUint32(t, !0),
        r = e.getUint32(t + 4, !0);
      return n === R && r === R ? v : r > L ? null : r * S + n;
    }
    function N(e, t) {
      var n = t.payloadStart;
      return n + p > t.end ||
        e.getUint32(n, !1) !== d ||
        e.getUint32(n + 4, !1) !== m
        ? null
        : e.getUint16(n + 10, !0);
    }
    function M(e, t, n) {
      for (var r = w(), o = t + s, a = 0, i = t; i < n; i++) {
        var l = i >= o && i < o + 4 ? 0 : e.getUint8(i);
        a = ((a << 8) ^ r[((a >>> 24) ^ l) & 255]) >>> 0;
      }
      return a;
    }
    function w() {
      if (E == null) {
        for (var e = new Uint32Array(256), t = 0; t < 256; t++) {
          for (var n = t << 24, r = 0; r < 8; r++)
            n = (n & 2147483648) !== 0 ? (n << 1) ^ c : n << 1;
          e[t] = n >>> 0;
        }
        E = e;
      }
      return E;
    }
    i.readOggOpusDurationMs = k;
  },
  66,
);
