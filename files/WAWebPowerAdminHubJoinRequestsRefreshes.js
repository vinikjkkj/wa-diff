__d(
  "WAWebPowerAdminHubJoinRequestsRefreshes",
  ["Promise", "WAWebGroupAdminPendingRequestsAction"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Map(),
      u = new Map();
    function c(e) {
      return d(
        e,
        o(
          "WAWebGroupAdminPendingRequestsAction",
        ).refreshGroupPendingRequestsWithResult(e),
      );
    }
    function d(t, r) {
      var o = t.toString(),
        a = (e || (e = n("Promise"))).resolve(r),
        i = s.get(o),
        l = i == null ? a : (e || (e = n("Promise"))).all([i, a]);
      return (
        _(o),
        s.set(o, l),
        a.finally(function () {
          return _(o);
        }),
        l.finally(function () {
          s.get(o) === l && s.delete(o);
        }),
        a
      );
    }
    function m(e) {
      return s.get(e.toString());
    }
    function p(e) {
      var t;
      return (t = u.get(e.toString())) != null ? t : 0;
    }
    function _(e) {
      var t;
      u.set(e, ((t = u.get(e)) != null ? t : 0) + 1);
    }
    ((l.fetchJoinRequestsSnapshot = c),
      (l.trackJoinRequestsFetch = d),
      (l.getJoinRequestsRefreshInFlight = m),
      (l.getJoinRequestsRefreshVersion = p));
  },
  98,
);
