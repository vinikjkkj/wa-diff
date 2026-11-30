__d(
  "AdsCampaignSearchAppsAction",
  [
    "AdsCampaignSearchAppsReducerPlugin",
    "AdsSearchAppsTypeaheadProvider",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsCampaignSearchAppsReducerPlugin"),
            n("AdsSearchAppsTypeaheadProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "CAMPAIGN.SEARCH_APPS",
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
