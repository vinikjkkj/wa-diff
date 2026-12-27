__d(
  "SignalsBusinessGKDataManager",
  ["AsyncTypedRequest", "XAdsEventsManagerBusinessGKControllerRouteBuilder"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = r("XAdsEventsManagerBusinessGKControllerRouteBuilder").buildUri({
        biz_id: e,
        gk_name: t,
        should_log_exposure: !0,
      });
      return new (r("AsyncTypedRequest"))(n).promisePayload();
    }
    l.checkBusinessGK = e;
  },
  98,
);
