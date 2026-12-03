__d(
  "AdsUEditorCampaignClearPromotedObjectFromOptimizationGoalChangeReducerPlugin",
  [
    "AdsAPICampaignRecordUtils",
    "AdsAPIOptimizationGoals",
    "AdsCampaignRecordAccessors",
    "AdsMutators",
    "AdsPromotedObjectTypes",
    "AdsUEditorCampaignClearPromotedObjectFromOptimizationGoalChangeActionFlux",
    "AdsUEditorCampaignLeadAdsCLOMutators",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectors",
    "AdsWebsiteOptimizationUtil",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = o("AdsUEditorCampaignSelectors").adObjectsList.mapTransform(
        function (e) {
          var t = e.campaignGroup;
          return t;
        },
      ),
      s = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          { campaignGroupsByCampaignID: e },
          function (e, t, n) {
            return o("AdsMutators").mutateEach(
              e,
              t.campaignIDs,
              function (e, a) {
                var i = n.campaignGroupsByCampaignID,
                  l = i.get(a),
                  s = l.objective,
                  u = o("AdsAPICampaignRecordUtils").getPromotedObjectType(
                    s,
                    e,
                  ),
                  c = o("AdsAPICampaignRecordUtils").getOptimizationGoal(e);
                return t.priorOptimizationGoal ===
                  r("AdsAPIOptimizationGoals").QUALITY_LEAD &&
                  t.optimizationGoal ===
                    r("AdsAPIOptimizationGoals").LEAD_GENERATION
                  ? o("AdsMutators").chain(
                      o("AdsWebsiteOptimizationUtil")
                        .resetPixelOptimizationFields,
                      r("AdsCampaignRecordAccessors").promoted_object
                        .custom_event_str.delete,
                      r("AdsCampaignRecordAccessors").promoted_object
                        .ads_signal_source_type.delete,
                      o("AdsUEditorCampaignLeadAdsCLOMutators")
                        .clearLeadAdsCLOConversionFields,
                    )(e)
                  : u === r("AdsPromotedObjectTypes").LIVE_VIDEO ||
                      c === r("AdsAPIOptimizationGoals").QUALITY_LEAD
                    ? o(
                        "AdsWebsiteOptimizationUtil",
                      ).resetPixelOptimizationFields(e)
                    : r("AdsCampaignRecordAccessors").promoted_object.delete(e);
              },
            );
          },
          o(
            "AdsUEditorCampaignClearPromotedObjectFromOptimizationGoalChangeActionFlux",
          ).actionType,
        ),
      },
      u = s;
    l.default = u;
  },
  98,
);
