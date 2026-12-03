__d(
  "adsCFCampaignDefaultSpecReducer",
  [
    "AdsAPICampaignGroupRecordUtils",
    "AdsAPICampaignRecord",
    "AdsAPICampaignRecordUtils",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsCFCampaignUtils",
    "AdsCampaignRecordAccessors",
    "AdsCreationAddCampaignIDsDataActionFlux",
    "AdsCreationCampaignGroupSetPromotedObjectDataActionFlux",
    "AdsDataAtom",
    "AdsDeliveryUIConstants",
    "AdsFullFunnelCFChangeObjectiveActionFlux",
    "AdsL3BiddingUtils",
    "AdsMutators",
    "AdsReservationInAuctionConstants",
    "AdsSelectorUtils",
    "AdsSmartDefaultConversionLocationUtils",
    "DateTime",
    "LeadAdsUpsellNuxUtils",
    "LoadObject",
    "adsCFActiveCampaignIDSelector",
    "adsCFCampaignCreationModeSelector",
    "adsCFCampaignGroupRecordSelector",
    "adsCFGetAccountAPIState_HACK",
    "adsCFGetBuyingType_HACK",
    "adsCFGetCampaignPlugin",
    "adsCampaignGetBudgetMode",
    "adsCommonTargetingAlternativeCountriesCache",
    "adsTargetFrequencyInAuctionMutationUtils",
    "first",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = [
        r("adsCFActiveCampaignIDSelector"),
        r("adsCFCampaignCreationModeSelector"),
      ];
    function c(t, n, a, i) {
      if (
        ((s || (s = r("AdsDataAtom"))).waitFor(
          (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens(u),
        ),
        o("AdsCFCampaignUtils").shouldRegenerateCampaign(n.type))
      ) {
        var l = p(t);
        return f(l, i);
      }
      if (o("AdsCFCampaignUtils").isChangeCreationModeAction(n.type))
        return d(t, i);
      switch (n.type) {
        case o("AdsCreationAddCampaignIDsDataActionFlux").actionType:
          return m(t, i);
        case o("AdsCreationCampaignGroupSetPromotedObjectDataActionFlux")
          .actionType:
          return f(t, i);
      }
      if (n.type === r("AdsFullFunnelCFChangeObjectiveActionFlux").actionType) {
        var c = h(
          p(t),
          r("adsCFActiveCampaignIDSelector")().ids,
          n.fullfunnel_objective,
        );
        return f(c, i);
      }
      return t;
    }
    function d(e, t) {
      var n = r("adsCFActiveCampaignIDSelector")().ids.filter(function (t) {
        return !e.has(t) && o("AdsCFCampaignUtils").isNewID(t);
      });
      if (n.isEmpty()) return e;
      var a = _(e, n);
      return g(a, n, t);
    }
    function m(e, t) {
      var n = r("adsCFActiveCampaignIDSelector")().ids.filter(function (t) {
        return !e.has(t) && o("AdsCFCampaignUtils").isNewID(t);
      });
      if (n.isEmpty()) return e;
      var a = _(e, n);
      return g(a, n, t);
    }
    function p(e) {
      return _(e, r("adsCFActiveCampaignIDSelector")().ids);
    }
    function _(t, n) {
      (s || (s = r("AdsDataAtom"))).waitFor(
        (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens([
          r("adsCFCampaignGroupRecordSelector"),
        ]),
      );
      var a = r("adsCFCampaignGroupRecordSelector")(),
        l = o("AdsAPICampaignGroupRecordUtils").isNewCampaignGroup(a),
        u = l ? void 0 : o("AdsAPICampaignGroupRecordUtils").getID(a);
      return t.withMutations(function (e) {
        for (var t of n) {
          var o;
          e.set(
            t,
            r("LoadObject").withValue(
              new (r("AdsAPICampaignRecord"))(
                ((o = {}), (o.id = t), (o.campaign_id = u), o),
              ),
              { creatorModuleID: i.id },
            ),
          );
        }
      });
    }
    function f(e, t) {
      return g(e, r("adsCFActiveCampaignIDSelector")().ids, t);
    }
    function g(t, n, a) {
      (s || (s = r("AdsDataAtom"))).waitFor(
        (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens([
          r("adsCFCampaignGroupRecordSelector"),
        ]),
      );
      var i = r("adsCFCampaignGroupRecordSelector")(),
        l = +i.daily_budget,
        u = +i.lifetime_budget;
      return o("AdsMutators").mutateEach(t, n, function (e) {
        var t,
          n,
          s = r("adsCFGetAccountAPIState_HACK")();
        o(
          "adsCommonTargetingAlternativeCountriesCache",
        ).fetchAlternativeCountriesForAccount(s);
        var c = {
            account: s,
            alternativeCountries: o(
              "adsCommonTargetingAlternativeCountriesCache",
            ).getAlternativeCountries(),
            buyingType: r("adsCFGetBuyingType_HACK")(),
            campaignGroupDailyBudget: l,
            campaignGroupLifetimeBudget: u,
            campaignGroupPageID:
              (t = i.promoted_object) == null ? void 0 : t.page_id,
            objective: i.objective,
            safrConfig: {},
          },
          d = o(
            "AdsSmartDefaultConversionLocationUtils",
          ).setSmartDefaultingField(e, i, s, a),
          m = r("adsCFGetCampaignPlugin")(i, d).mergeStaticDefaults(d, c);
        m = o("AdsL3BiddingUtils").maybeInheritCampaignGroupBidConstraintSource(
          m,
          i,
        );
        var p = r("first")((n = i.frequency_control_specs) != null ? n : []);
        if (p != null && u > 0) {
          var _ = r("DateTime").now(s.timezone_id),
            f = _.addDays(1).startOfDay();
          p.get("type") === "TARGET" &&
            (m = r("AdsCampaignRecordAccessors").start_time.set(
              f.toDate().toISOString(),
              m,
            ));
          var g = r("AdsCampaignRecordAccessors").end_time.get(m);
          g == null &&
            (m = r("AdsCampaignRecordAccessors").end_time.set(
              f
                .addDays(
                  o("AdsReservationInAuctionConstants")
                    .DEFAULT_TARGET_FREQUENCY_END_DATE_DURATION,
                )
                .toDate()
                .toISOString(),
              m,
            ));
        }
        var h = m.lifetime_budget != null ? Number(m.lifetime_budget) : null;
        i.objective === r("AdsAPIObjectives").OUTCOME_AWARENESS &&
          h != null &&
          h > 0 &&
          (m = o(
            "adsTargetFrequencyInAuctionMutationUtils",
          ).maybeDefaultScheduleForTargetFrequencyAuction(m, s.timezone_id));
        var y = o("AdsAPICampaignRecordUtils").getDestinationType(m),
          C = r("adsCampaignGetBudgetMode")(m.daily_budget, m.lifetime_budget),
          b =
            l > 0
              ? o("AdsDeliveryUIConstants").BulkBudgetMode.DAILY
              : u > 0
                ? o("AdsDeliveryUIConstants").BulkBudgetMode.LIFETIME
                : o("AdsDeliveryUIConstants").BulkBudgetMode.UNKNOWN,
          v = C != null ? C : b,
          S = Number(i.budget_strategy) === 3;
        return o(
          "LeadAdsUpsellNuxUtils",
        ).maybeSetCallAdsBusinessHourAdScheduleForCampaign(m, y, v, S);
      });
    }
    function h(t, n, a) {
      switch (
        ((s || (s = r("AdsDataAtom"))).waitFor(
          (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens([
            r("adsCFCampaignGroupRecordSelector"),
            r("adsCFActiveCampaignIDSelector"),
          ]),
        ),
        a)
      ) {
        case r("AdsAPIObjectives").OUTCOME_AWARENESS:
          return o("AdsMutators").mutateEach(
            t,
            n,
            o("AdsMutators").chain(
              function (e) {
                return r("AdsCampaignRecordAccessors").promoted_object.set(
                  null,
                  e,
                );
              },
              function (e) {
                return r(
                  "AdsCampaignRecordAccessors",
                ).promoted_object.full_funnel_objective.set(
                  r("AdsAPIObjectives").OUTCOME_AWARENESS,
                  e,
                );
              },
              function (e) {
                return r("AdsCampaignRecordAccessors").optimization_goal.set(
                  r("AdsAPIOptimizationGoals").REACH,
                  e,
                );
              },
              function (e) {
                return r("AdsCampaignRecordAccessors").conversion_locations.set(
                  null,
                  e,
                );
              },
              function (e) {
                return r("AdsCampaignRecordAccessors").destination_type.set(
                  null,
                  e,
                );
              },
            ),
          );
      }
      return t;
    }
    l.default = c;
  },
  98,
);
