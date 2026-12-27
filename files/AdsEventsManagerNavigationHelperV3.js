__d(
  "AdsEventsManagerNavigationHelperV3",
  [
    "AdsEventsManagerURIHelper",
    "CurrentBusinessUser",
    "URI",
    "XAdsEventsManagerHomeControllerRouteBuilder",
    "getBusinessIDWithFallback",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t, n) {
      var a = r("CurrentBusinessUser").isFacebookWorkAccount;
      if (a && r("gkx")("11462")) {
        var i = r("getBusinessIDWithFallback")(),
          l = o("AdsEventsManagerURIHelper").getDataSourceURI(
            t,
            babelHelpers.extends({}, n, { businessID: i }),
          );
        (i != null && l.setSubdomain("business"),
          (e || (e = r("URI"))).goURIOnNewWindow(l));
      } else {
        var s = o("AdsEventsManagerURIHelper").getDataSourceURI(t, n);
        (e || (e = r("URI"))).goURIOnNewWindow(s);
      }
    }
    function u(t, n, o) {
      var a = {
          business_id: n != null ? n : "",
          data_source_id: t,
          nav_source: o,
        },
        i = r("XAdsEventsManagerHomeControllerRouteBuilder").buildExtraURL(
          "/events_manager2/implementation_instructions/{data_source_id}/",
          a,
        );
      (e || (e = r("URI"))).goURIOnWindow(i);
    }
    ((l.goToDataSourceOverviewPage = s), (l.goToEngCheckListPage = u));
  },
  98,
);
