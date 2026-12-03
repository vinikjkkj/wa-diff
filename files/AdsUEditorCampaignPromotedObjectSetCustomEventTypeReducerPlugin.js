__d(
  "AdsUEditorCampaignPromotedObjectSetCustomEventTypeReducerPlugin",
  [
    "AdsAPIBidConstraints",
    "AdsAPIBidStrategies",
    "AdsAPICampaignGroupRecordUtils",
    "AdsAppCustomConversionIdentityUtils",
    "AdsBidConstraintsUtils",
    "AdsCampaignRecordAccessors",
    "AdsCboAppIaaRoasDraftUtils",
    "AdsCboAppIaaRoasSelectedAppSelector",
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
            campaignIDToCampaignGroupMap: o(
              "AdsUEditorCampaignSelectors",
            ).adObjectsList.mapTransform(
              o("AdsUEditorCampaignGroupAdObjectsUtils").getCampaignGroup,
            ),
            selectedApp: r("AdsCboAppIaaRoasSelectedAppSelector"),
          },
          function (e, t, n) {
            var a = n.campaignIDToCampaignGroupMap,
              i = n.selectedApp,
              l = o("AdsCboAppIaaRoasDraftUtils").iaaRoasDraftMutations,
              s = o(
                "AdsRecommendationIaaExperimentUtils",
              ).shouldEnableIaaRoasGuidance();
            return l != null &&
              s &&
              t.customEventType === "AD_IMPRESSION" &&
              t.campaignIDs.some(function (t) {
                var n,
                  r = (n = e.get(t)) == null ? void 0 : n.getValue();
                return (
                  r == null || !l.canApplyInAppAdImpressionNow(r, a.get(t), i)
                );
              })
              ? e
              : o("AdsMutators").mutateEach(e, t.campaignIDs, function (e, n) {
                  var u = a.get(n),
                    c = e.getIn([
                      "bid_constraints",
                      r("AdsAPIBidConstraints").ROAS_AVERAGE_FLOOR,
                    ]),
                    d = r(
                      "AdsCampaignRecordAccessors",
                    ).promoted_object.custom_event_type.set(
                      t.customEventType,
                      e,
                    );
                  (o(
                    "AdsAppCustomConversionIdentityUtils",
                  ).hasAppCustomConversionRecordTarget(e) &&
                    (d = r(
                      "AdsCampaignRecordAccessors",
                    ).promoted_object.custom_conversion_id.set(null, d)),
                    t.customEventType !== "OTHER" &&
                    (t.customEventStr !== void 0 ||
                      e.getIn(["promoted_object", "custom_event_str"]) !==
                        void 0)
                      ? (d = r(
                          "AdsCampaignRecordAccessors",
                        ).promoted_object.custom_event_str.set(null, d))
                      : t.customEventType === "OTHER" &&
                        t.customEventStr !== void 0 &&
                        (d = r(
                          "AdsCampaignRecordAccessors",
                        ).promoted_object.custom_event_str.set(
                          t.customEventStr,
                          d,
                        )));
                  var m =
                    l == null ? void 0 : l.clearGoalForExplicitEvent(d, u, i);
                  if (m != null) return m;
                  if (
                    s &&
                    u != null &&
                    !o(
                      "AdsAPICampaignGroupRecordUtils",
                    ).isBidStrategyOwnedByCampaignGroup(u) &&
                    r("IsAppAdUtils").isInAppAdsCampaignBySpec(
                      o("AdsUEditorCampaignGroupAdObjectsUtils").getObjective({
                        campaign: e,
                        campaignGroup: u,
                      }),
                      e.optimization_goal,
                      t.customEventType,
                    ) &&
                    o("AdsBidConstraintsUtils").hasEffectiveROASGoal(
                      [e.bid_strategy],
                      [typeof c == "number" ? c : null],
                    )
                  ) {
                    var p,
                      _ = o("AdsMutators").chain(
                        (p = r("AdsCampaignRecordAccessors")).bid_constraints
                          .roas_average_floor.delete,
                        p.bid_strategy.set(
                          r("AdsAPIBidStrategies").LOWEST_COST_WITHOUT_CAP,
                        ),
                        p.is_autobid.set(!0),
                        p.is_average_price_pacing.set(!1),
                      )(d);
                    return r(
                      "AdsCampaignRecordAccessors",
                    ).cost_bidding_mode.get(_) != null
                      ? r("AdsCampaignRecordAccessors").cost_bidding_mode.set(
                          null,
                          _,
                        )
                      : _;
                  }
                  return d;
                });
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
