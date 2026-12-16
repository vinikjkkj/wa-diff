__d(
  "WAWebVoipVideoEffectsCallStats",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 0,
      l = 0,
      s = 0,
      u = 0,
      c = 0,
      d = 0,
      m = null,
      p = null,
      _ = null;
    function f(e, t, n) {
      if ((C(t, n), e && t !== "off")) {
        var r = _ != null ? _ : b();
        t === "on" && !r.wasEnabled && ((r.wasEnabled = !0), s++);
      }
      e || v();
    }
    function g() {
      var e = _ != null ? _ : b();
      ((e.hasFailed = !0), u++);
    }
    function h(t) {
      L(t);
      var n = {
        arEffectAttemptedCount: e,
        arEffectCanceledCount: l,
        arEffectDurationT: Math.round(d),
        arEffectEnabledCount: s,
        arEffectFailedCount: u,
        arEffectLoadingT: Math.round(c),
      };
      return (E(), n);
    }
    function y(e) {
      if ((L(e), E(), (_ = null), m != null || p != null)) {
        var t = b();
        p != null && ((t.wasEnabled = !0), s++);
      }
    }
    function C(e, t) {
      (e !== "starting" ? S(t) : m == null && (m = t),
        e !== "on" ? R(t) : p == null && (p = t));
    }
    function b() {
      var t = { hasFailed: !1, wasEnabled: !1 };
      return ((_ = t), e++, t);
    }
    function v() {
      _ != null && (!_.wasEnabled && !_.hasFailed && l++, (_ = null));
    }
    function S(e) {
      m != null && ((c += e - m), (m = null));
    }
    function R(e) {
      p != null && ((d += e - p), (p = null));
    }
    function L(e) {
      (m != null && (S(e), (m = e)), p != null && (R(e), (p = e)));
    }
    function E() {
      ((e = 0), (l = 0), (s = 0), (u = 0), (c = 0), (d = 0));
    }
    ((i.recordVideoEffectsCallState = f),
      (i.recordVideoEffectsCallStop = g),
      (i.consumeVideoEffectsCallStats = h),
      (i.resetVideoEffectsCallStatsForNewCall = y));
  },
  66,
);
