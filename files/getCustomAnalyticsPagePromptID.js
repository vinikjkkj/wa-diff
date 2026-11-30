__d(
  "getCustomAnalyticsPagePromptID",
  ["ExecutionEnvironment", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "/adsmanager/custom_analytics_configurations",
      u = "custom_analytics_adhoc";
    function c(e) {
      return e === s || e.startsWith(s + "/");
    }
    function d() {
      return !(e || (e = r("ExecutionEnvironment"))).canUseDOM ||
        !c(window.location.pathname) ||
        !(r("gkx")("15922") || r("gkx")("16206"))
        ? null
        : u;
    }
    l.default = d;
  },
  98,
);
