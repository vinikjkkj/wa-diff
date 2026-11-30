__d(
  "AdsUEditorCampaignSetCBOBudgetToggleReducerPlugin",
  [
    "AdsAutoScaleMutationUtils",
    "AdsBudgetScalingMutationUtils",
    "AdsCampaignGroupBudgetMutationUtils",
    "AdsCampaignRecordAccessors",
    "AdsMutators",
    "AdsTargetFrequencyInAuctionUtils",
    "AdsUEditorCampaignGroupAdObjectsUtils",
    "AdsUEditorCampaignGroupSetBudgetToggleActionFlux",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectors",
    "CTXDaypartingOnAMUtils",
    "adsTargetFrequencyInAuctionMutationUtils",
    "adsUEditorAccountSelector",
    "immutable",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {
            account: r("adsUEditorAccountSelector"),
            campaignGroupMap: o(
              "AdsUEditorCampaignSelectors",
            ).adObjectsList.mapTransform(
              o("AdsUEditorCampaignGroupAdObjectsUtils").getCampaignGroup,
            ),
          },
          function (e, t, n) {
            var a = n.account,
              i = n.campaignGroupMap;
            return o("AdsMutators").mutateEach(
              e,
              t.campaignIDs,
              function (e, n) {
                var l,
                  s,
                  u = r("nullthrows")(i.get(n));
                if (t.isOptedInForCampaignGroupBudget) {
                  var c = o(
                    "AdsCampaignGroupBudgetMutationUtils",
                  ).resetCampaignWhenCampaignGroupBudgetEnabled(a, e, u);
                  return (
                    (c = o(
                      "AdsBudgetScalingMutationUtils",
                    ).clearCampaignBudgetScaling(c)),
                    (c = o(
                      "AdsAutoScaleMutationUtils",
                    ).disableCampaignAutoScale(c)),
                    c
                  );
                }
                var d =
                    (l =
                      (s = t.campaignsByCampaignGroupID) == null ||
                      (s = s.get(u.id)) == null
                        ? void 0
                        : s.length) != null
                      ? l
                      : 1,
                  m =
                    t.previousCampaignGroupDailyBudget != null
                      ? Math.floor(t.previousCampaignGroupDailyBudget / d)
                      : null,
                  p =
                    t.previousCampaignGroupLifetimeBudget != null
                      ? Math.floor(t.previousCampaignGroupLifetimeBudget / d)
                      : null,
                  _ = t.previousCampaignGroupDailyBudget != null,
                  f = o(
                    "AdsTargetFrequencyInAuctionUtils",
                  ).shouldEnableTargetFrequencyByDefaultForCampaign(
                    u.objective,
                    e.optimization_goal,
                  ),
                  g = o(
                    "AdsCampaignGroupBudgetMutationUtils",
                  ).resetCampaignWhenCampaignBudgetEnabled(a, u, e, {
                    hostIDType: t.hostID,
                    isBudgetFlexOn: t.isBudgetFlexOn === !0,
                    numAdSets: d,
                    savedCampaignDailyBudget: m,
                    savedCampaignLifetimeBudget: p,
                    shouldDefaultToLifetimeForTargetFrequency: f,
                    shouldRetainDayparting: _,
                  }),
                  h = r("AdsCampaignRecordAccessors").adset_schedule.get(e);
                return (
                  _ &&
                    t.isBudgetFlexOn !== !0 &&
                    h != null &&
                    h.size > 0 &&
                    (g = o(
                      "CTXDaypartingOnAMUtils",
                    ).isEligibleForCTXDaypartingOnAM(
                      u.objective,
                      g.optimization_goal,
                    )
                      ? o("AdsMutators").chain(
                          r("AdsCampaignRecordAccessors").adset_schedule.set(h),
                          r("AdsCampaignRecordAccessors").pacing_type.set(
                            r("immutable").List(["day_parting"]),
                          ),
                        )(g)
                      : r("AdsCampaignRecordAccessors").adset_schedule.set(
                          r("immutable").List(),
                          g,
                        )),
                  f
                    ? o(
                        "adsTargetFrequencyInAuctionMutationUtils",
                      ).maybeDefaultScheduleForTargetFrequencyAuction(
                        g,
                        a.timezone_id,
                      )
                    : g
                );
              },
            );
          },
          o("AdsUEditorCampaignGroupSetBudgetToggleActionFlux").actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
