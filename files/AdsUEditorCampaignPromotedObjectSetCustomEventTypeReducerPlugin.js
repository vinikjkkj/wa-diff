__d(
  "AdsUEditorCampaignPromotedObjectSetCustomEventTypeReducerPlugin",
  [
    "AdsAPIBidConstraints",
    "AdsAPIBidStrategies",
    "AdsAppCustomConversionIdentityUtils",
    "AdsBidConstraintsUtils",
    "AdsCampaignRecordAccessors",
    "AdsMutators",
    "AdsRecommendationIaaExperimentUtils",
    "AdsUEditorCampaignGroupAdObjectsUtils",
    "AdsUEditorCampaignPromotedObjectSetCustomEventTypeDataActionFlux",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectors",
    "IsAppAdUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {
            objectives: o(
              "AdsUEditorCampaignSelectors",
            ).adObjectsList.mapTransform(
              o("AdsUEditorCampaignGroupAdObjectsUtils").getObjective,
            ),
          },
          function (e, t, n) {
            var a = n.objectives;
            return o("AdsMutators").mutateEach(
              e,
              t.campaignIDs,
              function (e, n) {
                var i = e.getIn([
                    "bid_constraints",
                    r("AdsAPIBidConstraints").ROAS_AVERAGE_FLOOR,
                  ]),
                  l = r(
                    "AdsCampaignRecordAccessors",
                  ).promoted_object.custom_event_type.set(t.customEventType, e);
                if (
                  (o(
                    "AdsAppCustomConversionIdentityUtils",
                  ).hasAppCustomConversionRecordTarget(e) &&
                    (l = r(
                      "AdsCampaignRecordAccessors",
                    ).promoted_object.custom_conversion_id.set(null, l)),
                  t.customEventType !== "OTHER" &&
                  (t.customEventStr !== void 0 ||
                    e.getIn(["promoted_object", "custom_event_str"]) !== void 0)
                    ? (l = r(
                        "AdsCampaignRecordAccessors",
                      ).promoted_object.custom_event_str.set(null, l))
                    : t.customEventType === "OTHER" &&
                      t.customEventStr !== void 0 &&
                      (l = r(
                        "AdsCampaignRecordAccessors",
                      ).promoted_object.custom_event_str.set(
                        t.customEventStr,
                        l,
                      )),
                  o(
                    "AdsRecommendationIaaExperimentUtils",
                  ).shouldEnableIaaRoasGuidance() &&
                    r("IsAppAdUtils").isInAppAdsCampaignBySpec(
                      a.get(n),
                      e.optimization_goal,
                      t.customEventType,
                    ) &&
                    o("AdsBidConstraintsUtils").hasEffectiveROASGoal(
                      [e.bid_strategy],
                      [typeof i == "number" ? i : null],
                    ))
                ) {
                  var s,
                    u = o("AdsMutators").chain(
                      (s = r("AdsCampaignRecordAccessors")).bid_constraints
                        .roas_average_floor.delete,
                      s.bid_strategy.set(
                        r("AdsAPIBidStrategies").LOWEST_COST_WITHOUT_CAP,
                      ),
                      s.is_autobid.set(!0),
                      s.is_average_price_pacing.set(!1),
                    )(l);
                  return r("AdsCampaignRecordAccessors").cost_bidding_mode.get(
                    u,
                  ) != null
                    ? r("AdsCampaignRecordAccessors").cost_bidding_mode.set(
                        null,
                        u,
                      )
                    : u;
                }
                return l;
              },
            );
          },
          o("AdsUEditorCampaignPromotedObjectSetCustomEventTypeDataActionFlux")
            .actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
