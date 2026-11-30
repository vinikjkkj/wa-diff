__d(
  "AdsLinkClicksWebsiteCampaignOptimizationPlugin",
  [
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsDefaultCampaignOptimizationPlugin",
    "AdsLinkClicksCampaignOptimizationPlugin",
    "AdsPromotedObjectTypes",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = babelHelpers.extends(
        {},
        r("AdsDefaultCampaignOptimizationPlugin"),
        {
          type: "campaign/optimization",
          key: "link_clicks/website",
          pivots: {
            objective: r("AdsAPIObjectives").LINK_CLICKS,
            promotedObjectType: r("AdsPromotedObjectTypes").WEBSITE,
          },
          getSupportedOptimizationGoals: function (t) {
            var e,
              n,
              o =
                (e =
                  r("AdsLinkClicksCampaignOptimizationPlugin")
                    .getSupportedOptimizationGoals == null
                    ? void 0
                    : r(
                        "AdsLinkClicksCampaignOptimizationPlugin",
                      ).getSupportedOptimizationGoals(t)) != null
                  ? e
                  : [];
            return o.includes(r("AdsAPIOptimizationGoals").CONVERSATIONS) &&
              (n = r("qex")._("4206")) != null &&
              n
              ? o.filter(function (e) {
                  return e !== r("AdsAPIOptimizationGoals").CONVERSATIONS;
                })
              : o;
          },
          getDefaultOptimizationGoal: function () {
            return r("AdsAPIOptimizationGoals").LANDING_PAGE_VIEWS;
          },
        },
      ),
      s = e;
    l.default = s;
  },
  98,
);
