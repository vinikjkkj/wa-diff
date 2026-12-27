__d(
  "SignalsBusinessQEDataManager",
  ["AsyncTypedRequest", "XAdsEventsManagerBusinessQEControllerRouteBuilder"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.businessID,
        n = e.nonBizRolloutGK,
        o = e.parameter,
        a = e.universeName,
        i = r("XAdsEventsManagerBusinessQEControllerRouteBuilder").buildUri({
          business_id: t != null ? t : void 0,
          param: o,
          rollout_gk: n,
          universe: a,
        });
      return new (r("AsyncTypedRequest"))(i).promisePayload();
    }
    l.checkBusinessQE = e;
  },
  98,
);
