__d(
  "WAWebAeaStallActivity",
  ["WAWebMainThreadStallObservers", "WAWebODS", "WAWebRuntimeEnvironmentUtils"],
  function (t, n, r, o, a, i, l) {
    var e = 4e3,
      s = 32,
      u = 6e4,
      c = (function () {
        function t() {
          ((this.$1 = new Float64Array(s).fill(1 / 0)),
            (this.$2 = new Float64Array(s).fill(-1 / 0)),
            (this.$3 = 0));
        }
        var n = t.prototype;
        return (
          (n.mark = function (n) {
            (n - this.$2[this.$3] > e &&
              ((this.$3 = (this.$3 + 1) % s), (this.$1[this.$3] = n)),
              (this.$2[this.$3] = n));
          }),
          (n.hasMark = function (t, n) {
            var e = this;
            return this.$1.some(function (r, o) {
              return r < n && e.$2[o] >= t;
            });
          }),
          t
        );
      })(),
      d = {
        adv: new c(),
        advFanout: new c(),
        gossip: new c(),
        keyResponse: new c(),
        lookupEffects: new c(),
      },
      m = null,
      p = !1;
    function _() {
      if (!(m != null || o("WAWebRuntimeEnvironmentUtils").isWorker())) {
        ((m = self.performance.now()),
          o("WAWebMainThreadStallObservers").addMainThreadStallObserver(C));
        try {
          r("WAWebODS").incr("web.aea.stall.pages");
        } catch (e) {}
      }
    }
    function f(e) {
      m != null && d[e].mark(self.performance.now());
    }
    var g = 128;
    function h(e) {
      e > g && f("lookupEffects");
    }
    function y(e, t) {
      t > 0 && t % g === 0 && f(e);
    }
    function C(t, n, o) {
      var a = n - t,
        i = m;
      if (!(i == null || a <= e)) {
        var l = !p;
        if (
          ((p = !0),
          r("WAWebODS").incr("web.aea.stall.eligible"),
          l && r("WAWebODS").incr("web.aea.stall.first"),
          t < i || self.performance.now() - n > u)
        ) {
          r("WAWebODS").incr("web.aea.stall.unobserved");
          return;
        }
        var s = R(t, n);
        s && l && r("WAWebODS").incr("web.aea.stall.first_overlap.any");
        var c = b(t, n, l);
        S(t - a, t, o, s, c);
      }
    }
    function b(e, t, n) {
      var o = d.lookupEffects.hasMark(e, t),
        a = d.advFanout.hasMark(e, t);
      return (
        r("WAWebODS").incr("web.aea.stall.fanout.observed"),
        n && r("WAWebODS").incr("web.aea.stall.fanout.first_observed"),
        o && r("WAWebODS").incr("web.aea.stall.fanout.lookup_effects"),
        a && r("WAWebODS").incr("web.aea.stall.fanout.adv_fanout"),
        o || a
          ? (r("WAWebODS").incr("web.aea.stall.fanout.any"),
            n && r("WAWebODS").incr("web.aea.stall.fanout.first_any"),
            !0)
          : !1
      );
    }
    function v(e, t, n) {
      (r("WAWebODS").incr("web.aea.stall.fanout.paired"),
        n && r("WAWebODS").incr("web.aea.stall.fanout.paired.during"),
        (d.lookupEffects.hasMark(e, t) || d.advFanout.hasMark(e, t)) &&
          r("WAWebODS").incr("web.aea.stall.fanout.paired.before"));
    }
    function S(e, t, n, o, a) {
      m != null &&
        e >= Math.max(m, n != null ? n : 0) &&
        (v(e, t, a),
        r("WAWebODS").incr("web.aea.stall.paired"),
        o && r("WAWebODS").incr("web.aea.stall.paired.during"),
        (d.adv.hasMark(e, t) ||
          d.gossip.hasMark(e, t) ||
          d.keyResponse.hasMark(e, t)) &&
          r("WAWebODS").incr("web.aea.stall.paired.before"));
    }
    function R(e, t) {
      var n = d.adv.hasMark(e, t),
        o = d.gossip.hasMark(e, t),
        a = d.keyResponse.hasMark(e, t);
      return (
        n && r("WAWebODS").incr("web.aea.stall.overlap.adv"),
        o && r("WAWebODS").incr("web.aea.stall.overlap.gossip"),
        a && r("WAWebODS").incr("web.aea.stall.overlap.key_response"),
        n || o || a ? (r("WAWebODS").incr("web.aea.stall.overlap.any"), !0) : !1
      );
    }
    ((l.startAeaStallActivityCounters = _),
      (l.markAeaStallActivity = f),
      (l.markAeaLookupFallback = h),
      (l.markAeaFanout = y));
  },
  98,
);
