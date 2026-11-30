__d(
  "AdsUEditorCampaignSetDeliveryReducerPlugin",
  [
    "AdsAPICampaignPaths",
    "AdsAPICampaignRecordUtils",
    "AdsBudgetScalingMutationUtils",
    "AdsCampaignDraftFragmentStore",
    "AdsCampaignGroupBudgetMutationUtils",
    "AdsCampaignRecordAccessors",
    "AdsDeliveryPaths",
    "AdsEmptyValue",
    "AdsMixedValue",
    "AdsMutators",
    "AdsPCAConsolidationUtils",
    "AdsPersonaFidelityAudienceDefaults",
    "AdsUECampaignIncrementalAttributionUtils",
    "AdsUEditorCampaignGroupAdObjectsUtils",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectors",
    "AdsUEditorCampaignSetDeliveryActionFlux",
    "AdsUniformValue",
    "areEqual",
    "getByPath",
    "shouldShowVARFieldOnCampaign",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "id",
      u = "objective",
      c = "optimization_goal",
      d = "pacing_type",
      m = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {
            campaignGroups: o(
              "AdsUEditorCampaignSelectors",
            ).adObjectsList.mapTransform(
              o("AdsUEditorCampaignGroupAdObjectsUtils").getCampaignGroup,
            ),
          },
          function (t, n, a) {
            var i = n.campaignIDs,
              l = n.campaignIDsToUpdate,
              m = n.deliverySpec,
              _ = n.oldBulkSpec;
            if (!m || !i || !l || !_) return t;
            var f = m[s].getValues().reduce(function (e, t, n) {
                return e.set(t, m[d] != null ? m[d].getValueForIndex(n) : null);
              }, new Map()),
              g = m[s].getValues().filter(function (e, n) {
                var r = t.get(e);
                if (!r || r.isLoading()) return !1;
                var a = m[u].getValueForIndex(n),
                  i = m[c].getValueForIndex(n),
                  l = o("AdsAPICampaignRecordUtils").getPromotedObjectType(
                    a,
                    r == null ? void 0 : r.getValue(),
                  ),
                  s = o(
                    "AdsAPICampaignRecordUtils",
                  ).getDerivedPromotedObjectTypeWithVariation(
                    r == null ? void 0 : r.getValue(),
                  );
                return !o(
                  "shouldShowVARFieldOnCampaign",
                ).shouldShowVARFieldOnCampaign(a, l, s, i, !1);
              }),
              h = m[s].getValues().filter(function (e, t) {
                return !o("AdsPCAConsolidationUtils")
                  .getEligibleOptimizationGoalsForOmnichannel()
                  .includes(m[c].getValueForIndex(t));
              }),
              y = o("AdsMutators").mutateEach(t, l, function (t) {
                var n,
                  i,
                  l,
                  s,
                  u = t;
                r("AdsDeliveryPaths").forEach(function (t) {
                  var n;
                  if (t !== r("AdsAPICampaignPaths").PACING_TYPE) {
                    var o =
                        r("getByPath")(m, t) || r("AdsEmptyValue").instance(),
                      a = r("getByPath")(_, t) || r("AdsEmptyValue").instance();
                    if (
                      o instanceof r("AdsUniformValue") &&
                      !(
                        !(a instanceof r("AdsMixedValue")) &&
                        (e || (e = r("areEqual")))(a.getValue(), o.getValue())
                      )
                    ) {
                      var i = (n = o.getValue()) != null ? n : null;
                      u = u.setIn(t, i);
                    }
                  }
                });
                var c = m[d];
                if (c instanceof r("AdsUniformValue")) {
                  var p,
                    y = (p = c.getValue()) != null ? p : null;
                  u = r("AdsCampaignRecordAccessors").pacing_type.set(y, u);
                } else
                  c instanceof r("AdsMixedValue") &&
                    (u = r("AdsCampaignRecordAccessors").pacing_type.set(
                      f.get(u.id),
                      u,
                    ));
                (g.includes(u.id) &&
                  ((u = r(
                    "AdsCampaignRecordAccessors",
                  ).value_rule_set_id.delete(u)),
                  (u = r(
                    "AdsCampaignRecordAccessors",
                  ).value_adjustment_rule_collection_id.delete(u)),
                  (u = r(
                    "AdsCampaignRecordAccessors",
                  ).value_rules_entry_point.delete(u))),
                  h.includes(u.id) &&
                    ((n = u.promoted_object) == null
                      ? void 0
                      : n.omnichannel_object) != null &&
                    u.promoted_object.variation ===
                      "PRODUCT_SET_AND_OMNICHANNEL" &&
                    (u = o("AdsMutators").chain(
                      r("AdsCampaignRecordAccessors").promoted_object
                        .omnichannel_object.delete,
                    )(u)));
                var C = r("AdsCampaignDraftFragmentStore").isNew(u.id);
                if (u.is_incremental_attribution_enabled) {
                  var b,
                    v,
                    S =
                      (b = a.campaignGroups.get(u.id)) == null
                        ? void 0
                        : b.bid_strategy,
                    R = o(
                      "AdsUECampaignIncrementalAttributionUtils",
                    ).isValidBidForIncrementalAttribution(
                      u.bid_amount,
                      (v = u.bid_strategy) != null ? v : S,
                    ),
                    L = o(
                      "AdsUECampaignIncrementalAttributionUtils",
                    ).isValidOptimizationGoalForIncrementalAttribution(
                      u.optimization_goal,
                    );
                  C &&
                    (!R || !L) &&
                    (u = r(
                      "AdsCampaignRecordAccessors",
                    ).is_incremental_attribution_enabled.set(!1, u));
                }
                u = o(
                  "AdsBudgetScalingMutationUtils",
                ).maybeClearCampaignBudgetScalingForBidStrategy(
                  u,
                  (i = u.bid_strategy) != null
                    ? i
                    : (l = a.campaignGroups.get(u.id)) == null
                      ? void 0
                      : l.bid_strategy,
                );
                var E = a.campaignGroups.get(u.id);
                return E != null
                  ? o(
                      "AdsPersonaFidelityAudienceDefaults",
                    ).defaultPersonaFidelityAudience(
                      u,
                      (s = E.special_ad_categories) == null
                        ? void 0
                        : s.toArray(),
                      t.optimization_goal,
                    )
                  : u;
              });
            return ((y = p(y, a, _, m, i, l)), y);
          },
          [o("AdsUEditorCampaignSetDeliveryActionFlux").actionType],
        ),
      },
      p = function (t, n, a, i, l, s) {
        var e = n.campaignGroups,
          u = i[c],
          d = a[c];
        return l.length === s.length ||
          !(u instanceof r("AdsUniformValue")) ||
          (!(d instanceof r("AdsMixedValue")) && d.getValue() === u.getValue())
          ? t
          : o("AdsMutators").mutateEach(t, l, function (t, n) {
              var r = e.get(n);
              return r == null || t.bid_strategy != null
                ? t
                : o(
                    "AdsCampaignGroupBudgetMutationUtils",
                  ).updateBiddingFieldsWhenCampaignBudgetEnabled(t);
            });
      },
      _ = m;
    l.default = _;
  },
  98,
);
