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
      s = {
        activeDays: 2,
        affinity: 0.75,
        closeMemberAffinity: 1,
        decayHalfLifeDays: 21,
        longevity: 0.5,
        longevityCapMonths: 6,
        volume: 1.5,
      },
      u = 3,
      c = {
        activeDays: 0,
        affinity: 0,
        closeMemberAffinity: 0,
        decay: 0,
        longevity: 0,
        total: 0,
        volume: 0,
      },
      d = o("WATimeUtils").DAY_SECONDS * 30.436875;
    function m(t) {
      var n = t.maxOutgoingMessageCount,
        r = t.nowTs,
        o = t.signals,
        a = t.weights,
        i = a === void 0 ? e : a,
        l = f(o.outgoingMessageCount, n),
        s = g(o, i, r),
        u = y(o, i),
        c = C(o, i, r),
        d = i.volume + i.longevity,
        m = d > 0 ? (i.volume * l + i.longevity * s) / d : 0,
        p = R(m * u * c, 0, 1);
      return {
        affinity: p,
        decay: c,
        longevity: s,
        reciprocity: u,
        total: p * i.affinity,
        volume: l,
      };
    }
    function p(e) {
      var t = e.maxActiveDayCount,
        n = e.maxOutgoingMessageCount,
        r = e.nowTs,
        o = e.signals,
        a = e.weights,
        i = a === void 0 ? s : a;
      if (
        o.firstOwnMessageTs == null ||
        o.lastOwnMessageTs == null ||
        !Number.isFinite(r)
      )
        return c;
      var l = f(o.outgoingMessageCount, n),
        u = f(o.activeDayCount, t),
        d = h(o.firstOwnMessageTs, i.longevityCapMonths, r),
        m = S(o.closeMemberAffinity, 0, 1),
        p = b(o.lastOwnMessageTs, i.decayHalfLifeDays, r),
        _ = v(i.volume),
        g = v(i.activeDays),
        y = v(i.longevity),
        C = v(i.closeMemberAffinity),
        R = _ + g + y + C,
        L = R > 0 ? (_ * l + g * u + y * d + C * m) / R : 0,
        E = S(L * p, 0, 1);
      return {
        activeDays: u,
        affinity: E,
        closeMemberAffinity: m,
        decay: p,
        longevity: d,
        total: E * v(i.affinity),
        volume: l,
      };
    }
    function _(e, t) {
      if ((t === void 0 && (t = u), !(t > 0) || e.length === 0)) return 0;
      var n = e
        .filter(function (e) {
          return Number.isFinite(e) && e > 0;
        })
        .map(function (e) {
          return R(e, 0, 1);
        })
        .sort(function (e, t) {
          return t - e;
        })
        .slice(0, Math.floor(t));
      if (n.length === 0) return 0;
      var r = n.reduce(function (e, t) {
        return e + t;
      }, 0);
      return S(r / n.length, 0, 1);
    }
    function f(e, t) {
      return !Number.isFinite(e) || !Number.isFinite(t) || !(t > 0 && e > 0)
        ? 0
        : R(Math.log1p(e) / Math.log1p(t), 0, 1);
    }
    function g(e, t, n) {
      var r = e.firstMessageTs,
        o = t.longevityCapMonths;
      return h(r, o, n);
    }
    function h(e, t, n) {
      if (!Number.isFinite(t) || !(t > 0) || e == null || !Number.isFinite(e))
        return 0;
      var r = (n - e) / d;
      return S(r / t, 0, 1);
    }
    function y(e, t) {
      var n = e.incomingMessageCount,
        r = e.outgoingMessageCount,
        o = t.reciprocityFloor,
        a = R(o, 0, 1),
        i = Math.max(0, r),
        l = Math.max(0, n),
        s = Math.max(i, l);
      return s <= 0 ? a : a + (1 - a) * (Math.min(i, l) / s);
    }
    function C(e, t, n) {
      var r = e.lastMessageTs,
        o = t.decayHalfLifeDays;
      return b(r, o, n);
    }
    function b(e, t, n) {
      if (e == null || !Number.isFinite(e)) return 0;
      if (!Number.isFinite(t) || !(t > 0)) return 1;
      var r = Math.max(0, n - e) / o("WATimeUtils").DAY_SECONDS;
      return S(Math.pow(0.5, r / t), 0, 1);
    }
    function v(e) {
      return Number.isFinite(e) && e > 0 ? e : 0;
    }
    function S(e, t, n) {
      return Number.isFinite(e) ? R(e, t, n) : t;
    }
    function R(e, t, n) {
      return Math.min(n, Math.max(t, e));
    }
    ((l.DEFAULT_PROXIMITY_WEIGHTS = e),
      (l.DEFAULT_GROUP_PROXIMITY_WEIGHTS = s),
      (l.scoreContactProximity = m),
      (l.scoreGroupProximity = p),
      (l.computeTopCloseMemberAffinity = _));
  },
  98,
);
