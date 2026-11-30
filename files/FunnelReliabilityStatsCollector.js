__d(
  "FunnelReliabilityStatsCollector",
  ["FunnelReliabilityWhitelist", "WebStorage", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = !1,
      u,
      c = "fas_reliability_lib_stats_overall",
      d = "fas_reliability_funnel_stats_overall",
      m = 1800,
      p = "fas_reliability_lib_stats_wl",
      _ = "fas_reliability_funnel_stats_wl",
      f = 0,
      g = {};
    function h() {
      return !!r("gkx")("20977");
    }
    function y() {
      return (
        s || ((s = !0), (u = (e || (e = r("WebStorage"))).getLocalStorage())),
        u
      );
    }
    function C() {
      var e = y();
      if (!e) return null;
      var t = e.getItem(d);
      if (t != null && t !== "") return JSON.parse(t);
      var n = Math.floor(Date.now() / 1e3);
      return {
        startCount: 0,
        endCount: 0,
        cancelCount: 0,
        prevCount: 0,
        lastFlushTimestamp: n,
      };
    }
    function b(e) {
      var t = y();
      if (!t) return null;
      var n = t.getItem(_);
      if (n != null && n !== "") return JSON.parse(n);
      var r = {};
      return (
        (r[e] = { startCount: 0, endCount: 0, cancelCount: 0, prevCount: 0 }),
        r
      );
    }
    function v() {
      var e = y();
      if (!e) return null;
      var t = e.getItem(_);
      return t != null && t !== "" ? JSON.parse(t) : null;
    }
    function S(t) {
      var n = C();
      n &&
        ((f += 1),
        n.startCount
          ? (n.startCount = parseInt(String(n.startCount), 10) + 1)
          : (n.startCount = 1),
        (e || (e = r("WebStorage"))).setItemGuarded(
          localStorage,
          d,
          JSON.stringify(n),
        ),
        R(t));
    }
    function R(t) {
      var n = b(t);
      if (!(!n || !r("FunnelReliabilityWhitelist").includes(t))) {
        var o = g[t] ? g[t] + 1 : 1;
        g[t] = o;
        var a = n[t];
        (a
          ? a.startCount
            ? (a.startCount = parseInt(String(a.startCount), 10) + 1)
            : (a.startCount = 1)
          : (a = { startCount: 1, prevCount: 0, cancelCount: 0, endCount: 0 }),
          (n[t] = a),
          (e || (e = r("WebStorage"))).setItemGuarded(
            localStorage,
            _,
            JSON.stringify(n),
          ));
      }
    }
    function L(t) {
      var n = C();
      n &&
        ((f -= 1),
        n.cancelCount
          ? (n.cancelCount = parseInt(String(n.cancelCount), 10) + 1)
          : (n.cancelCount = 1),
        (e || (e = r("WebStorage"))).setItemGuarded(
          localStorage,
          d,
          JSON.stringify(n),
        ),
        E(t));
    }
    function E(t) {
      var n = b(t);
      if (!(!n || !r("FunnelReliabilityWhitelist").includes(t))) {
        var o = g[t] ? g[t] - 1 : 0;
        g[t] = o;
        var a = n[t];
        (a
          ? a.cancelCount
            ? (a.cancelCount = parseInt(String(a.cancelCount), 10) + 1)
            : (a.cancelCount = 1)
          : (a = { startCount: 0, prevCount: 0, cancelCount: 1, endCount: 0 }),
          (n[t] = a),
          (e || (e = r("WebStorage"))).setItemGuarded(
            localStorage,
            _,
            JSON.stringify(n),
          ));
      }
    }
    function k(t) {
      var n = C();
      n &&
        ((f -= 1),
        n.endCount
          ? (n.endCount = parseInt(String(n.endCount), 10) + 1)
          : (n.endCount = 1),
        (e || (e = r("WebStorage"))).setItemGuarded(
          localStorage,
          d,
          JSON.stringify(n),
        ),
        I(t));
    }
    function I(t) {
      var n = b(t);
      if (!(!n || !r("FunnelReliabilityWhitelist").includes(t))) {
        var o = g[t] ? g[t] - 1 : 0;
        g[t] = o;
        var a = n[t];
        (a
          ? a.endCount
            ? (a.endCount = parseInt(String(a.endCount), 10) + 1)
            : (a.endCount = 1)
          : (a = { startCount: 0, prevCount: 0, cancelCount: 0, endCount: 1 }),
          (n[t] = a),
          (e || (e = r("WebStorage"))).setItemGuarded(
            localStorage,
            _,
            JSON.stringify(n),
          ));
      }
    }
    function T() {
      var e = C();
      if (!e) return !1;
      if (e.lastFlushTimestamp) {
        var t = Math.floor(Date.now() / 1e3);
        return t - parseInt(String(e.lastFlushTimestamp), 10) >= m;
      }
      return !1;
    }
    function D(t) {
      var n = y();
      if (n) {
        var o = Math.floor(Date.now() / 1e3),
          a = {
            startCount: 0,
            endCount: 0,
            cancelCount: 0,
            prevCount: t,
            lastFlushTimestamp: o,
          };
        (e || (e = r("WebStorage"))).setItemGuarded(n, d, JSON.stringify(a));
      }
    }
    function x(t, n) {
      var o = y();
      if (!(!o || !t || Object.keys(t).length === 0)) {
        var a = {};
        for (var i in t) {
          var l = n[i],
            s = {
              startCount: 0,
              endCount: 0,
              cancelCount: 0,
              prevCount: l || 0,
            };
          a[i] = s;
        }
        (e || (e = r("WebStorage"))).setItemGuarded(o, _, JSON.stringify(a));
      }
    }
    function $() {
      if (T()) {
        var e = C();
        if (e) {
          D(f);
          var t = v();
          t && x(t, g);
        }
      }
    }
    function P() {
      var t = y();
      if (!t) return null;
      var n = t.getItem(c),
        o = n != null && n !== "" ? JSON.parse(n) : {},
        a = o.counter,
        i = o.session;
      return (
        a
          ? ((a = parseInt(a, 10) + 1), (i = parseInt(String(o.session), 10)))
          : ((a = 1), (i = Math.floor(Math.random() * 65536))),
        (e || (e = r("WebStorage"))).setItemGuarded(
          t,
          c,
          JSON.stringify({ counter: a, session: i }),
        ),
        [i, a]
      );
    }
    function N(t) {
      if (!r("FunnelReliabilityWhitelist").includes(t)) return null;
      var n = y();
      if (!n) return null;
      var o = n.getItem(p),
        a = void 0,
        i = {};
      o != null && o !== "" && ((i = JSON.parse(o)), (a = i[t]));
      var l = a ? a.counter : void 0,
        s = a ? a.session : void 0;
      l != null
        ? ((l = parseInt(String(l), 10) + 1), (s = parseInt(String(s), 10)))
        : ((l = 1), (s = Math.floor(Math.random() * 65536)));
      var u = {};
      return (
        o != null && o !== ""
          ? ((i[t] = { counter: l, session: s }), (u = i))
          : (u[t] = { counter: l, session: s }),
        (e || (e = r("WebStorage"))).setItemGuarded(n, p, JSON.stringify(u)),
        [s, l]
      );
    }
    ((l.passFunnelLevelStatsRolloutGK = h),
      (l.onFunnelStart = S),
      (l.onFunnelCancel = L),
      (l.onFunnelEnd = k),
      (l.maybeFlushFunnelLevelStats = $),
      (l.increaseAndGetLibLevelStats = P),
      (l.maybeIncreaseAndGetLibLevelStatsForCurFunnel = N));
  },
  98,
);
