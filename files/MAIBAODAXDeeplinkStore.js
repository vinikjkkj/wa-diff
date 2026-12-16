__d(
  "MAIBAODAXDeeplinkStore",
  ["Promise", "promiseDone"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = null,
      u = new WeakMap();
    function c(e) {
      s = e;
    }
    function d(e) {
      var t;
      return ((t = s) == null ? void 0 : t.adAccountID) === e ? s : null;
    }
    function m(e) {
      var t;
      u.set(e, ((t = u.get(e)) != null ? t : 0) + 1);
    }
    function p(t) {
      var o;
      (u.set(t, Math.max(0, ((o = u.get(t)) != null ? o : 0) - 1)),
        r("promiseDone")(
          (e || (e = n("Promise"))).resolve().then(function () {
            u.get(t) === 0 && s === t && (s = null);
          }),
        ));
    }
    function _(e) {
      s === e && (s = null);
    }
    function f() {
      s = null;
    }
    ((l.setODAXDeeplink = c),
      (l.getODAXDeeplink = d),
      (l.retainODAXDeeplink = m),
      (l.releaseODAXDeeplink = p),
      (l.consumeODAXDeeplink = _),
      (l.clearODAXDeeplink = f));
  },
  98,
);
