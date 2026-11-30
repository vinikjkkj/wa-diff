__d(
  "AdsCampaignGroupBudgetRecoveryErrorPresentation",
  [
    "AdsAPICampaignGroupPaths",
    "AdsCampaignGroupBudgetRecoveryLogging",
    "AdsErrorsCTAStrings",
    "AdsStackedErrorsCardUtils",
    "AdsUEditorCampaignBudgetFocusAction",
    "AdsUEditorHostIDs",
    "adsOpenCampaignGroupBudgetSection",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = function (t) {
        var e,
          n,
          a =
            (e = t.campaignGroupID) != null
              ? e
              : (n = t.campaignGroup) == null
                ? void 0
                : n.id;
        (a != null &&
          o(
            "AdsCampaignGroupBudgetRecoveryLogging",
          ).logCampaignGroupBudgetRecoveryCTAClick({
            accountID: t.accountID,
            campaignGroupID: a,
            ctaSurface: "right_hand_rail",
            errorKey: o("AdsCampaignGroupBudgetRecoveryLogging")
              .CAMPAIGN_GROUP_BUDGET_TOO_LOW_ERROR_KEY,
          }),
          r("adsOpenCampaignGroupBudgetSection")(t),
          r("AdsUEditorCampaignBudgetFocusAction").dispatch(
            { focus: !0, hostID: r("AdsUEditorHostIDs").EDITING },
            {
              line: "46",
              module: "AdsCampaignGroupBudgetRecoveryErrorPresentation.js",
              moduleID: i.id,
            },
          ));
      },
      s = {
        cta: r("AdsErrorsCTAStrings").REVIEW_BUDGET_CTA,
        customCTA: e,
        customCTAType: o("AdsStackedErrorsCardUtils").AdsErrorCustomCTAType
          .LINK,
        helpCenterID: "203183363050448",
        path: r("AdsAPICampaignGroupPaths").DAILY_BUDGET,
      },
      u = s;
    l.default = u;
  },
  98,
);
