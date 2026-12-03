__d(
  "WAWebCallRandomIdStore",
  ["WARandomHex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 64,
      s = new Map();
    function u(e) {
      if (e == null || e === "") return null;
      var t = s.get(e);
      if (t != null) return (m(e, t), t);
      var n = o("WARandomHex").randomHex(16);
      return (s.set(e, n), p(), n);
    }
    function c(e) {
      if (e == null || e === "") return null;
      var t = s.get(e);
      return t == null ? null : (m(e, t), t);
    }
    function d(e, t) {
      var n = c(e);
      n == null || s.has(t) || (s.set(t, n), p());
    }
    function m(e, t) {
      (s.delete(e), s.set(e, t));
    }
    function p() {
      if (!(s.size <= e)) {
        var t = s.keys().next();
        t.done !== !0 && s.delete(t.value);
      }
    }
    var _ = null;
    function f(e) {
      _ = e;
    }
    function g() {
      return _;
    }
    function h() {
      _ = null;
    }
    ((l.getOrCreateCallRandomId = u),
      (l.getCallRandomIdForCall = c),
      (l.adoptCallRandomIdFromRootCall = d),
      (l.setCurrentCallRandomId = f),
      (l.getCurrentCallRandomId = g),
      (l.clearCurrentCallRandomId = h));
  },
  98,
);
