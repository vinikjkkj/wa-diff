__d(
  "shouldShowTestTreatmentWithoutExperiment",
  [
    "AdsApplicationIDs",
    "ExecutionEnvironment",
    "MADAConfirmAssetsResume",
    "WebApiApplication",
    "cr:16559",
    "gkx",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s() {
      if (!r("justknobx")._("6389")) return !1;
      var t = !1,
        a = !1;
      (e || (e = r("ExecutionEnvironment"))).canUseDOM &&
        ((t = (window.location.pathname + "/").includes("adsmanager")),
        (a = window.location.hostname.includes("instagram.com")));
      var i =
          o("WebApiApplication").getClientID() ===
          r("AdsApplicationIDs").ADS_EVENTS_MANAGER,
        l = !t && !a && !i && r("gkx")("12450"),
        s = l
          ? null
          : n("cr:16559") == null
            ? void 0
            : n("cr:16559").getSelectedAccountID();
      return (
        s != null &&
        o("MADAConfirmAssetsResume").wasAdAccountJustUpgradedFromPAA(s)
      );
    }
    l.shouldShowTestTreatmentWithoutExperiment = s;
  },
  98,
);
