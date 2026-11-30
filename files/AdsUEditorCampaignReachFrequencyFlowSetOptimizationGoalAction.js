__d(
  "AdsUEditorCampaignReachFrequencyFlowSetOptimizationGoalAction",
  [
    "AdsCFCampaignProvider",
    "AdsUEditorCampaignReachFrequencyFlowSetOptimizationGoalReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n(
              "AdsUEditorCampaignReachFrequencyFlowSetOptimizationGoalReducerPlugin",
            ),
            n("AdsCFCampaignProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsReachFrequencyFlow.SET_OPTIMIZATION_GOAL",
      void 0,
      void 0,
      function (e) {
        return function (n, r) {
          e(n, r);
        };
      },
    );
    a.exports = e;
  },
  null,
);
