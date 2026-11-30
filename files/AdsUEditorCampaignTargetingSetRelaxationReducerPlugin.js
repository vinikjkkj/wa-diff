__d(
  "AdsUEditorCampaignTargetingSetRelaxationReducerPlugin",
  [
    "AdsCampaignRecordAccessors",
    "AdsMutators",
    "AdsUEditorCampaignTargetingReducerUtils",
    "AdsUEditorCampaignTargetingSetRelaxationActionFlux",
    "adsObserveRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignTargetingReducerUtils").createReducer(
          {},
          function (e, t) {
            var n = t.campaignIDs;
            if (n == null || t.hostID == null) return e;
            var a = o("AdsMutators").mutateEach(e, n, function (e) {
              var n;
              o("adsObserveRuntimeType").adsObserveRuntimeType(
                "any_type:targeting_relaxation_types",
                "?AdsTargetingRelaxationType",
                (n = e.targeting) == null
                  ? void 0
                  : n.targeting_relaxation_types,
              );
              var a;
              t &&
              t.targetingRelaxationTypes &&
              t.targetingRelaxationTypes.custom_audience != null
                ? (a = r(
                    "AdsCampaignRecordAccessors",
                  ).targeting.targeting_relaxation_types.custom_audience.set(
                    t.targetingRelaxationTypes.custom_audience,
                  ))
                : (a = r("AdsCampaignRecordAccessors").targeting
                    .targeting_relaxation_types.custom_audience.delete);
              var i;
              t &&
              t.targetingRelaxationTypes &&
              t.targetingRelaxationTypes.lookalike != null
                ? (i = r(
                    "AdsCampaignRecordAccessors",
                  ).targeting.targeting_relaxation_types.lookalike.set(
                    t.targetingRelaxationTypes.lookalike,
                  ))
                : (i = r("AdsCampaignRecordAccessors").targeting
                    .targeting_relaxation_types.lookalike.delete);
              var l;
              t &&
              t.targetingRelaxationTypes &&
              t.targetingRelaxationTypes.detailed_targeting != null
                ? (l = r(
                    "AdsCampaignRecordAccessors",
                  ).targeting.targeting_relaxation_types.detailed_targeting.set(
                    t.targetingRelaxationTypes.detailed_targeting,
                  ))
                : (l = r("AdsCampaignRecordAccessors").targeting
                    .targeting_relaxation_types.detailed_targeting.delete);
              var s;
              return (
                t &&
                t.targetingRelaxationTypes &&
                t.targetingRelaxationTypes.user_selection_is_cae_overriden !=
                  null
                  ? (s = r(
                      "AdsCampaignRecordAccessors",
                    ).targeting.targeting_relaxation_types.user_selection_is_cae_overriden.set(
                      t.targetingRelaxationTypes
                        .user_selection_is_cae_overriden,
                    ))
                  : (s = r("AdsCampaignRecordAccessors").targeting
                      .targeting_relaxation_types
                      .user_selection_is_cae_overriden.delete),
                o("AdsMutators").chain(a, i, l, s)(e)
              );
            });
            return a;
          },
          r("AdsUEditorCampaignTargetingSetRelaxationActionFlux").actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
