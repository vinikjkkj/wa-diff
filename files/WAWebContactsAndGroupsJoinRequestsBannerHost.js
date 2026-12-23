__d(
  "WAWebContactsAndGroupsJoinRequestsBannerHost",
  ["react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e || (e = o("react"))).useSyncExternalStore,
      u = null,
      c = new Set();
    function d(e) {
      e !== u &&
        ((u = e),
        c.forEach(function (e) {
          return e();
        }));
    }
    function m() {
      return s(p, _);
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
      return u;
    }
    ((l.hostJoinRequestsBanner = d),
      (l.useWAWebContactsAndGroupsHostedJoinRequestsBanner = m));
  },
  98,
);
