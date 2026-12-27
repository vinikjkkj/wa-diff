__d(
  "SignalsGatewayLoggingUtil",
  [
    "$InternalEnum",
    "AdsApplicationUtils",
    "FBLogger",
    "ODS",
    "geoIPMGatingUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = n("$InternalEnum")({ WWW: "obc.www.all", WWW_DEBUG: "www-debug" }),
      u = s.WWW,
      c = "sgw_ods_logging_error",
      d = "em",
      m = "am",
      p = "msite",
      _ = "unknown";
    function f(t, n, a) {
      var i = a != null ? a : 1,
        l = n == null ? u : n,
        s = _;
      o("geoIPMGatingUtils").isAdsManagerTool()
        ? (s = m)
        : o("AdsApplicationUtils").isEventsManager()
          ? (s = d)
          : o("AdsApplicationUtils").isSignalsGateway() && (s = p);
      try {
        (e || (e = o("ODS"))).bumpEntityKey(8450, l, t + "_" + s, i);
      } catch (e) {
        r("FBLogger")(c)
          .catching(r("getErrorSafe")(e))
          .warn("Got an issue logging SGW event to ODS");
      }
    }
    function g(e, t, n) {
      f(e, t, n);
    }
    function h(e, t, n) {
      f(e, t, n);
    }
    ((l.SGWCategoryODS = s), (l.sgwLogODS = g), (l.sgwLogODSCustomEvent = h));
  },
  98,
);
