__d(
  "maybeReevaluateWAMOStatusForValueOptimization",
  [
    "AdsAPIOptimizationGoals",
    "AdsDataAtom",
    "AdsUEditorCampaignWAMOStatusFromUpstreamChangeAction",
    "WAMOStatusAdsManagerUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t, n, a) {
      !o("WAMOStatusAdsManagerUtils").isAdAccountEligibleForWAMOStatus() ||
        !n.some(function (e) {
          var n;
          return (
            ((n = t.get(e)) == null || (n = n.getValue()) == null
              ? void 0
              : n.optimization_goal) === r("AdsAPIOptimizationGoals").VALUE
          );
        }) ||
        (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(function () {
          r("AdsUEditorCampaignWAMOStatusFromUpstreamChangeAction").dispatch(
            { campaignIDs: n, hostID: a },
            {
              line: "37",
              module: "maybeReevaluateWAMOStatusForValueOptimization.js",
              moduleID: i.id,
            },
          );
        });
    }
    l.default = s;
  },
  98,
);
