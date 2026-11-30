__d(
  "AdsPreflightRecommendationHubCapiEventCoverageApplied",
  ["react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (e || (e = o("react"))).useSyncExternalStore,
      u = new Set(),
      c = 0,
      d = new Set();
    function m() {
      (c++,
        d.forEach(function (e) {
          return e();
        }));
    }
    function p(e) {
      return (
        d.add(e),
        function () {
          d.delete(e);
        }
      );
    }
    function _(e) {
      return u.has(e);
    }
    function f(e) {
      u.has(e) || (u.add(e), m());
    }
    function g() {
      return s(
        p,
        function () {
          return c;
        },
        function () {
          return 0;
        },
      );
    }
    function h(e) {
      return s(
        p,
        function () {
          return e != null && u.has(e);
        },
        function () {
          return !1;
        },
      );
    }
    ((l.subscribeCapiEventCoverageApplied = p),
      (l.isCapiEventCoverageUpsellApplied = _),
      (l.markCapiEventCoverageUpsellApplied = f),
      (l.useCapiEventCoverageAppliedVersion = g),
      (l.useIsCapiEventCoverageUpsellApplied = h));
  },
  98,
);
