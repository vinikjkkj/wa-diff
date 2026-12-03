__d(
  "WAWebContactProximityScorer",
  ["WATimeUtils"],
  function (t, n, r, o, a, i, l) {
    var e = {
        affinity: 1,
        decayHalfLifeDays: 60,
        longevity: 1,
        longevityCapMonths: 24,
        reciprocityFloor: 0.5,
        volume: 1,
      },
      s = o("WATimeUtils").DAY_SECONDS * 30.436875;
    function u(t) {
      var n = t.maxOutgoingMessageCount,
        r = t.nowTs,
        o = t.signals,
        a = t.weights,
        i = a === void 0 ? e : a,
        l = c(o.outgoingMessageCount, n),
        s = d(o, i, r),
        u = m(o, i),
        f = p(o, i, r),
        g = i.volume + i.longevity,
        h = g > 0 ? (i.volume * l + i.longevity * s) / g : 0,
        y = _(h * u * f, 0, 1);
      return {
        affinity: y,
        decay: f,
        longevity: s,
        reciprocity: u,
        total: y * i.affinity,
        volume: l,
      };
    }
    function c(e, t) {
      return t > 0 && e > 0 ? _(Math.log1p(e) / Math.log1p(t), 0, 1) : 0;
    }
    function d(e, t, n) {
      var r = e.firstMessageTs,
        o = t.longevityCapMonths;
      if (!(o > 0) || r == null) return 0;
      var a = (n - r) / s;
      return _(a / o, 0, 1);
    }
    function m(e, t) {
      var n = e.incomingMessageCount,
        r = e.outgoingMessageCount,
        o = t.reciprocityFloor,
        a = _(o, 0, 1),
        i = Math.max(0, r),
        l = Math.max(0, n),
        s = Math.max(i, l);
      return s <= 0 ? a : a + (1 - a) * (Math.min(i, l) / s);
    }
    function p(e, t, n) {
      var r = e.lastMessageTs,
        a = t.decayHalfLifeDays;
      if (r == null) return 0;
      if (!(a > 0)) return 1;
      var i = Math.max(0, n - r) / o("WATimeUtils").DAY_SECONDS;
      return Math.pow(0.5, i / a);
    }
    function _(e, t, n) {
      return Math.min(n, Math.max(t, e));
    }
    ((l.DEFAULT_PROXIMITY_WEIGHTS = e), (l.scoreContactProximity = u));
  },
  98,
);
