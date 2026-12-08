__d(
  "WAWebHatchBrowserTaskCompletionSafety",
  ["WAWebHatchBrowserTaskState"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 256,
      s = { byTaskID: new Map(), evicted: null },
      u = { byTaskID: new Map(), evicted: null },
      c = new Map(),
      d = new Map(),
      m = new WeakMap(),
      p = new WeakMap(),
      _ = new WeakMap(),
      f = 0;
    function g(e, t, n, r, a) {
      return r == null
        ? "none"
        : n != null || W(t, r)
          ? "own"
          : U(a, r) ||
              U(
                q(
                  o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e),
                  t,
                ),
                r,
              )
            ? "borrowed"
            : "refused";
    }
    function h(e, t) {
      A(s, e, t);
    }
    function y(e, t) {
      if (
        t == null ||
        t ===
          u.byTaskID.get(
            o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e),
          )
      ) {
        F(u, e);
        return;
      }
      A(u, e, t);
    }
    function C(e) {
      return u.byTaskID.get(
        o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e),
      );
    }
    function b(e) {
      var t = o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e);
      return v(
        v(s.byTaskID.get(t), s.evicted),
        v(u.byTaskID.get(t), u.evicted),
      );
    }
    function v(e, t) {
      return e == null ? t : t == null || e >= t ? e : t;
    }
    function S() {
      (O(s), G());
    }
    var R = null;
    function L(e) {
      R !== e && ((R = e), E());
    }
    function E() {
      (O(s), O(u), c.clear(), (p = new WeakMap()), (_ = new WeakMap()), G());
    }
    function k(e, t) {
      var n = p.get(e);
      t != null && (n == null || t > n) && p.set(e, t);
    }
    function I(e, t, n) {
      var r = o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e),
        a = c.get(r);
      (a == null && ((a = new Map()), c.set(r, a)), a.set(t, n), H(r));
    }
    function T(e, t) {
      var n = o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e),
        r = c.get(n);
      r == null || !r.delete(t) || (r.size === 0 && c.delete(n), H(n));
    }
    function D(e, t) {
      var n = c.get(o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e));
      if (n == null) return null;
      var r = null;
      for (var a of n) {
        var i = a[0],
          l = a[1];
        i !== t && (r == null || V(r.version, l.version)) && (r = l);
      }
      return r;
    }
    function x() {
      return f;
    }
    function $(e, t) {
      var n = o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e),
        r = d.get(n);
      return (
        r == null && ((r = new Set()), d.set(n, r)),
        r.add(t),
        function () {
          var e = d.get(n);
          e != null && e.delete(t) && e.size === 0 && d.delete(n);
        }
      );
    }
    function P(e, t) {
      _.set(e, t);
    }
    function N(e) {
      _.delete(e);
    }
    function M(e) {
      var t;
      m.set(e, ((t = m.get(e)) != null ? t : 0) + 1);
    }
    function w(e) {
      var t,
        n = ((t = m.get(e)) != null ? t : 1) - 1;
      (m.set(e, n),
        !(n > 0) &&
          queueMicrotask(function () {
            var t;
            ((t = m.get(e)) != null ? t : 0) <= 0 && _.delete(e);
          }));
    }
    function A(e, t, n) {
      var r = o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(t),
        a = e.byTaskID.get(r);
      if (!(n == null || (a != null && a >= n))) {
        if ((e.byTaskID.delete(r), e.byTaskID.set(r, n), B(e))) {
          G();
          return;
        }
        H(r);
      }
    }
    function F(e, t) {
      var n = o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(t),
        r = e.byTaskID.get(n);
      r != null && (e.byTaskID.delete(n), e.byTaskID.set(n, r));
    }
    function O(e) {
      (e.byTaskID.clear(), (e.evicted = null));
    }
    function B(t) {
      for (var n = !1; t.byTaskID.size > e; ) {
        var r = t.byTaskID.keys().next();
        if (r.done === !0) return n;
        var o = t.byTaskID.get(r.value);
        (t.byTaskID.delete(r.value),
          o != null &&
            (t.evicted == null || o > t.evicted) &&
            ((t.evicted = o), (n = !0)));
      }
      return n;
    }
    function W(e, t) {
      var n = e != null ? p.get(e) : null;
      return n != null && !V(t.version, n);
    }
    function q(e, t) {
      var n = t != null ? _.get(t) : null;
      if (n == null) return null;
      var r = b(e);
      return r != null && (n.version == null || r > n.version) ? null : n;
    }
    function U(e, t) {
      return e != null && e.state === t.state && !V(e.version, t.version);
    }
    function V(e, t) {
      return e != null && t != null && e < t;
    }
    function H(e) {
      (f++, z(d.get(e)));
    }
    function G() {
      f++;
      for (var e of Array.from(d.values())) z(e);
    }
    function z(e) {
      if (e != null) for (var t of Array.from(e)) t();
    }
    ((l.browserTaskCompletionAuthority = g),
      (l.raiseBrowserTaskVersionHighWater = h),
      (l.raisePushedBrowserTaskVersionHighWater = y),
      (l.getPushedBrowserTaskVersion = C),
      (l.getBrowserTaskVersionHighWater = b),
      (l.clearBrowserTaskVersionHighWater = S),
      (l.resetBrowserTaskCompletionSafetyForAccount = L),
      (l.resetBrowserTaskCompletionSafety = E),
      (l.markBrowserTaskOccurrenceObserved = k),
      (l.retainBrowserTaskCompletionSource = I),
      (l.releaseBrowserTaskCompletionSource = T),
      (l.getBrowserTaskCompletionSource = D),
      (l.getBrowserTaskLendingVersion = x),
      (l.subscribeToBrowserTaskCompletionSources = $),
      (l.latchBrowserTaskCompletion = P),
      (l.releaseBrowserTaskCompletion = N),
      (l.retainBrowserTaskTarget = M),
      (l.releaseBrowserTaskTarget = w));
  },
  98,
);
