__d(
  "WAWebPendingEmailInvitesNavigationFailure",
  ["react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e || (e = o("react"))).useSyncExternalStore,
      u = new WeakMap(),
      c = new Set();
    function d(e, t) {
      var n,
        r = (n = u.get(e)) != null ? n : new Set();
      for (var o of r) o() || r.delete(o);
      return (
        r.add(t),
        u.set(e, r),
        _(),
        function () {
          r.delete(t) && _();
        }
      );
    }
    function m(e) {
      return s(p, function () {
        for (var t of (n = u.get(e)) != null ? n : []) {
          var n;
          if (t()) return !0;
        }
        return !1;
      });
    }
    function p(e) {
      return (
        c.add(e),
        function () {
          c.delete(e);
        }
      );
    }
    function _() {
      c.forEach(function (e) {
        return e();
      });
    }
    ((l.registerPendingEmailInvitesNavigationFailure = d),
      (l.usePendingEmailInvitesNavigationFailed = m));
  },
  98,
);
