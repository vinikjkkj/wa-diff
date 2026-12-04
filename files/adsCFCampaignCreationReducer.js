__d(
  "adsCFCampaignCreationReducer",
  [
    "AdsAPICampaignRecord",
    "AdsAPICampaignTargetingRecord",
    "AdsAPIOptimizationGoals",
    "AdsAccountStore",
    "AdsCFCampaignUtils",
    "AdsCFReachFrequencyUtils",
    "AdsCampaignRecordAccessors",
    "AdsCreationCampaignSelectByCombinedStoreAction",
    "AdsCreationCampaignSelectByCombinedStoreActionFlux",
    "AdsCreationExistingPagePostSetPageIdDataAction",
    "AdsCreationSelectExistingCampaignDataActionFlux",
    "AdsCreationSelectNewCampaignActionFlux",
    "AdsDataAtom",
    "AdsMutators",
    "AdsPECampaignSelectors",
    "AdsReachFrequencyDestinationUtils",
    "AdsReachFrequencyFlowImportPredictionActionFlux",
    "AdsReachFrequencyFlowInitExistingAction",
    "AdsReachFrequencyPromiseUtils",
    "AdsReelsTrendingAdsUtils",
    "AdsSelectorUtils",
    "LoadObject",
    "Promise",
    "adsCFCampaignGroupRecordSelector",
    "adsCFGetActiveCampaignIDState_HACK",
    "adsStorePromiseAsyncGetForSyncStore",
    "isFalsey",
    "maybeUpdateCampaignRegulationsSpec",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;
    function c(e) {
      if (!o("AdsCFCampaignUtils").isNewID(e)) {
        (u || (u = r("AdsDataAtom"))).waitFor(
          (s || (s = o("AdsSelectorUtils"))).getStoreDispatchTokens([
            o("AdsPECampaignSelectors").getSelector,
          ]),
        );
        var t = o("AdsPECampaignSelectors").getSelector()(e).getValue();
        t &&
          (u || (u = r("AdsDataAtom"))).addPostDispatchCallback(function () {
            r("AdsCreationCampaignSelectByCombinedStoreAction").dispatch(
              { campaignID: e, fromView: !0 },
              {
                line: "70",
                module: "adsCFCampaignCreationReducer.js",
                moduleID: i.id,
              },
            );
          });
      }
    }
    function d(e) {
      var t = r("adsCFGetActiveCampaignIDState_HACK")()
        .ids.filter(function (t) {
          return e.has(t);
        })
        .first();
      (u || (u = r("AdsDataAtom"))).addPostDispatchCallback(function () {
        var n;
        return o("AdsCFReachFrequencyUtils").maybeInitReachFrequency(
          r("adsCFCampaignGroupRecordSelector")(),
          (n = e.get(t)) == null ? void 0 : n.getValueEnforcing(),
        );
      });
    }
    function m(t, a) {
      var l = a.get(t);
      if (
        !(
          o("AdsCFCampaignUtils").isNewID(t) ||
          l == null ||
          !l.hasValueWithoutError()
        )
      ) {
        var s = l.getValueEnforcing(),
          c = s.rf_prediction_id;
        r("isFalsey")(c) ||
          ((u || (u = r("AdsDataAtom"))).waitFor([
            r("AdsAccountStore").getDispatchToken(),
          ]),
          r("promiseDone")(
            (e || (e = n("Promise"))).all([
              r("adsStorePromiseAsyncGetForSyncStore")(
                r("AdsAccountStore"),
                function () {
                  return r("AdsAccountStore").getSelectedAccount();
                },
              ),
              o("AdsReachFrequencyPromiseUtils").promisePrediction(c),
            ]),
            function (e) {
              var t = e[0],
                n = e[1],
                o = n.is_odax_prediction === !0,
                a = o ? n.odax_objective_name : n.objective_name,
                l = r("adsCFCampaignGroupRecordSelector")();
              (r("AdsReachFrequencyFlowInitExistingAction").dispatch(
                {
                  accountInfo: t.getValueEnforcing(),
                  campaign: s.toJS(),
                  campaignGroupID: s.campaign_id,
                  campaignID: s.id,
                  isMetaMomentMaker: l.is_meta_moment_maker_enabled,
                  objective: a,
                  prediction: n,
                  isMidCampaignEdit: !1,
                  isReelsTrendingAds: l.is_reels_trending_ads_enabled,
                },
                {
                  line: "126",
                  module: "adsCFCampaignCreationReducer.js",
                  moduleID: i.id,
                },
              ),
                r("AdsCreationExistingPagePostSetPageIdDataAction").dispatch(
                  { pageID: n.destination_id },
                  {
                    line: "138",
                    module: "adsCFCampaignCreationReducer.js",
                    moduleID: i.id,
                  },
                ));
            },
          ));
      }
    }
    function p(e, t) {
      var n = e;
      switch (t.type) {
        case o("AdsCreationSelectExistingCampaignDataActionFlux").actionType:
          (c(t.campaignID),
            (n = e.set(
              t.campaignID,
              r("LoadObject")
                .withValue(
                  new (r("AdsAPICampaignRecord"))({
                    id: t.campaignID,
                    name: t.name,
                    targeting: {},
                  }),
                  { creatorModuleID: i.id },
                )
                .loading(),
            )));
          break;
        case o("AdsCreationSelectNewCampaignActionFlux").actionType:
          d(e);
          break;
        case o("AdsCreationCampaignSelectByCombinedStoreActionFlux")
          .actionType: {
          var a = o("AdsPECampaignSelectors").getRecordSelector()(t.campaignID);
          ((n = e.set(t.campaignID, a)), m(t.campaignID, e));
          break;
        }
        case o("AdsReachFrequencyFlowImportPredictionActionFlux").actionType: {
          var l = t.prediction,
            s = l.optimization_goal_name,
            u = l.parsed_target_spec,
            p = t.prediction.destination_id,
            _ =
              t.prediction.is_odax_prediction === !0
                ? t.prediction.odax_objective_name
                : t.prediction.objective_name,
            f =
              p != null &&
              _ != null &&
              o(
                "AdsReachFrequencyDestinationUtils",
              ).isDestinationPromotedObjectPage(_),
            g =
              o("AdsReelsTrendingAdsUtils").getIsReelsTrendingAdsFromPrediction(
                t.prediction,
              ) && s === r("AdsAPIOptimizationGoals").IMPRESSIONS
                ? r("AdsAPIOptimizationGoals").REACH
                : s != null
                  ? s
                  : r("AdsAPIOptimizationGoals").AD_RECALL_LIFT,
            h = t.prediction.brand_safety_config,
            y = r("AdsCampaignRecordAccessors").brand_safety_config;
          return o("AdsMutators").mutateEach(e, [t.campaignID], function (e) {
            return o("AdsMutators").chain.apply(
              void 0,
              [
                r("AdsCampaignRecordAccessors").targeting.set(
                  new (r("AdsAPICampaignTargetingRecord"))(u),
                ),
                function (e) {
                  return r("maybeUpdateCampaignRegulationsSpec")(e, {
                    excludedLocations:
                      u == null ? void 0 : u.excluded_geo_locations,
                    includedLocations: u == null ? void 0 : u.geo_locations,
                  });
                },
                r("AdsCampaignRecordAccessors").optimization_goal.set(g),
              ].concat(
                f
                  ? [
                      r(
                        "AdsCampaignRecordAccessors",
                      ).promoted_object.page_id.set(p),
                    ]
                  : [],
                (h == null ? void 0 : h.comment_moderation_filter) != null
                  ? [
                      y.comment_moderation_filter.set(
                        h.comment_moderation_filter,
                      ),
                    ]
                  : [],
                (h == null ? void 0 : h.fb_comment_moderation_filter) != null
                  ? [
                      y.fb_comment_moderation_filter.set(
                        h.fb_comment_moderation_filter,
                      ),
                    ]
                  : [],
                (h == null ? void 0 : h.ig_comment_moderation_filter) != null
                  ? [
                      y.ig_comment_moderation_filter.set(
                        h.ig_comment_moderation_filter,
                      ),
                    ]
                  : [],
              ),
            )(e);
          });
        }
      }
      return n;
    }
    l.default = p;
  },
  98,
);
