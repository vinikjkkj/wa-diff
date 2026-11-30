__d(
  "AdsUEditorCampaignUnknownAgeFromSoftOptOutChangeReducerPlugin",
  [
    "AdsDataAtom",
    "AdsMutators",
    "AdsUEditorCampaignMMOnlyUnknownAgeSoftOptOutChangeActionFlux",
    "AdsUEditorCampaignReducerUtils",
    "AdsWAMMUnknownAgeModalShowAction",
    "WAMOStatusAdsManagerUtils",
    "setUserAgeUnknownMutator",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {},
          function (t, n) {
            var a = 0,
              l = o("AdsMutators").mutateEach(t, n.campaignIDs, function (e) {
                return e.targeting.user_age_unknown !== !0 ||
                  !o(
                    "WAMOStatusAdsManagerUtils",
                  ).isOnlyMarketingMessagesSelectedFromCampaign(e) ||
                  !o("WAMOStatusAdsManagerUtils").isSoftOptOutConfigured(
                    e.placement_soft_opt_out,
                  )
                  ? e
                  : (a++, r("setUserAgeUnknownMutator")(e, null));
              });
            return (
              a > 0 &&
                (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(
                  function () {
                    r("AdsWAMMUnknownAgeModalShowAction").dispatch(
                      { isVisible: !1 },
                      {
                        line: "60",
                        module:
                          "AdsUEditorCampaignUnknownAgeFromSoftOptOutChangeReducerPlugin.js",
                        moduleID: i.id,
                      },
                    );
                  },
                ),
              l
            );
          },
          o("AdsUEditorCampaignMMOnlyUnknownAgeSoftOptOutChangeActionFlux")
            .actionType,
        ),
      },
      u = s;
    l.default = u;
  },
  98,
);
