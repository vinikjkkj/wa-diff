__d(
  "AdsCFReachFrequencyUtils",
  [
    "AdsAPICampaignGroupRecordUtils",
    "AdsAccountStore",
    "AdsCFApplicationStore",
    "AdsCampaignRecordAccessors",
    "AdsPlannerSkipPlanCreationInterpolate",
    "AdsReachFrequencyEnvironment",
    "JSResource",
    "Promise",
    "adsCFIsReelsTrendingAdsSelector",
    "adsCFSelectedObjectiveSelector",
    "adsCampaignGetID",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t, a) {
      return new (e || (e = n("Promise")))(function (e, n) {
        if (
          r("AdsCFApplicationStore").isImportingPrediction() ||
          !o("AdsAPICampaignGroupRecordUtils").isReachFrequency(t) ||
          !a
        ) {
          e();
          return;
        }
        var l = a;
        r("JSResource").loadAll(
          [
            r("JSResource")("AdsCreationRfInitNewDataAction").__setRef(
              "AdsCFReachFrequencyUtils",
            ),
            r("JSResource")("AdsReachFrequencyFlowStore").__setRef(
              "AdsCFReachFrequencyUtils",
            ),
            r("JSResource")("AdsReachFrequencyLoggerStore").__setRef(
              "AdsCFReachFrequencyUtils",
            ),
          ],
          function (n) {
            r("AdsReachFrequencyEnvironment").set("cf");
            var o = r("adsCampaignGetID")(l),
              a = r("adsCFSelectedObjectiveSelector")(),
              s = r("AdsAccountStore").getSelectedAccount().getValue(),
              u = r("adsCFIsReelsTrendingAdsSelector")();
            (s != null &&
              n.dispatch(
                {
                  accountInfo: s,
                  campaignGroupID: t.id,
                  campaignID: o,
                  objective: a,
                  context: "cf",
                  adsPlannerPlanCreationSpec: r(
                    "AdsPlannerSkipPlanCreationInterpolate",
                  ),
                  isReelsTrendingAds: u,
                },
                {
                  line: "64",
                  module: "AdsCFReachFrequencyUtils.js",
                  moduleID: i.id,
                },
              ),
              e());
          },
        );
      });
    }
    function u(e) {
      var t = {
        external_bid: void 0,
        daily_budget: void 0,
        lifetime_budget: void 0,
        start_time: void 0,
        end_time: void 0,
        is_autobid: void 0,
        bid_info: void 0,
        bid_type: void 0,
        optimization_goal: void 0,
        billing_event: void 0,
      };
      return babelHelpers.extends({}, e, t);
    }
    function c(e) {
      return e.withMutations(function (e) {
        var t;
        ((t = r("AdsCampaignRecordAccessors")).external_bid.delete(e),
          t.daily_budget.delete(e),
          t.lifetime_budget.delete(e),
          t.start_time.delete(e),
          t.end_time.delete(e),
          t.is_autobid.delete(e),
          t.bid_info.delete(e),
          t.bid_type.delete(e),
          t.optimization_goal.delete(e),
          t.billing_event.delete(e));
      });
    }
    ((l.maybeInitReachFrequency = s),
      (l.deleteNonRFFields = u),
      (l.deleteNonRFFieldsForCampaignRecord = c));
  },
  98,
);
