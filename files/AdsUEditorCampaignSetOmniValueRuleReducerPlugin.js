__d(
  "AdsUEditorCampaignSetOmniValueRuleReducerPlugin",
  [
    "AdsAPIOptimizationGoals",
    "AdsCampaignRecordAccessors",
    "AdsMutators",
    "AdsOmniSteerUtils",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSetOmniValueRuleActionFlux",
    "gkx",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {},
          function (e, t) {
            return o("AdsMutators").mutateEach(e, t.campaignIDs, function (e) {
              if (t.clear === !0 || t.conversion_value_expression_spec == null)
                return r(
                  "AdsCampaignRecordAccessors",
                ).conversion_value_expression_spec.delete(e);
              var n = t.conversion_value_expression_spec,
                a = [n],
                i = r(
                  "AdsCampaignRecordAccessors",
                ).conversion_value_expression_spec.set(
                  r("immutable").fromJS(a),
                  e,
                ),
                l =
                  o("AdsOmniSteerUtils").getOmniSteerFromRule(
                    n.adjustment_sign,
                    n.adjustment_weight,
                  ) !== o("AdsOmniSteerUtils").OmniSteer.STEER_BALANCED,
                s =
                  l &&
                  i.optimization_goal === r("AdsAPIOptimizationGoals").VALUE
                    ? r("AdsCampaignRecordAccessors").optimization_goal.set(
                        r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS,
                        i,
                      )
                    : i;
              return l &&
                s.is_incremental_attribution_enabled === !0 &&
                !r("gkx")("28005")
                ? r(
                    "AdsCampaignRecordAccessors",
                  ).is_incremental_attribution_enabled.set(!1, s)
                : s;
            });
          },
          r("AdsUEditorCampaignSetOmniValueRuleActionFlux").actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
