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
    function c(t, n, a) {
      if (
        ((s || (s = r("AdsDataAtom"))).waitFor(
          (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens(u),
        ),
        o("AdsCFCampaignUtils").shouldRegenerateCampaign(n.type))
      ) {
        var i = p(t);
        return f(i);
      }
      if (o("AdsCFCampaignUtils").isChangeCreationModeAction(n.type))
        return d(t);
      switch (n.type) {
        case o("AdsCreationAddCampaignIDsDataActionFlux").actionType:
          return m(t);
        case o("AdsCreationCampaignGroupSetPromotedObjectDataActionFlux")
          .actionType:
          return f(t);
      }
      if (n.type === r("AdsFullFunnelCFChangeObjectiveActionFlux").actionType) {
        var l = h(
          p(t),
          r("adsCFActiveCampaignIDSelector")().ids,
          n.fullfunnel_objective,
        );
        return f(l);
      }
      return t;
    }
    function d(e) {
      var t = r("adsCFActiveCampaignIDSelector")().ids.filter(function (t) {
        return !e.has(t) && o("AdsCFCampaignUtils").isNewID(t);
      });
      if (t.isEmpty()) return e;
      var n = _(e, t);
      return g(n, t);
    }
    function m(e) {
      var t = r("adsCFActiveCampaignIDSelector")().ids.filter(function (t) {
        return !e.has(t) && o("AdsCFCampaignUtils").isNewID(t);
      });
      if (t.isEmpty()) return e;
      var n = _(e, t);
      return g(n, t);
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
    function f(e) {
      return g(e, r("adsCFActiveCampaignIDSelector")().ids);
    }
    function g(t, n) {
      (s || (s = r("AdsDataAtom"))).waitFor(
        (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens([
          r("adsCFCampaignGroupRecordSelector"),
        ]),
      );
      var a = r("adsCFCampaignGroupRecordSelector")(),
        i = +a.daily_budget,
        l = +a.lifetime_budget;
      return o("AdsMutators").mutateEach(t, n, function (e) {
        var t,
          n,
          s = r("adsCFGetAccountAPIState_HACK")();
        o(
          "adsCommonTargetingAlternativeCountriesCache",
        ).fetchAlternativeCountriesForAccount(s);
        var u = {
            account: s,
            alternativeCountries: o(
              "adsCommonTargetingAlternativeCountriesCache",
            ).getAlternativeCountries(),
            buyingType: r("adsCFGetBuyingType_HACK")(),
            campaignGroupDailyBudget: i,
            campaignGroupLifetimeBudget: l,
            campaignGroupPageID:
              (t = a.promoted_object) == null ? void 0 : t.page_id,
            objective: a.objective,
            safrConfig: {},
          },
          c = o(
            "AdsSmartDefaultConversionLocationUtils",
          ).setSmartDefaultingField(e, a, s),
          d = r("adsCFGetCampaignPlugin")(a, c).mergeStaticDefaults(c, u);
        d = o("AdsL3BiddingUtils").maybeInheritCampaignGroupBidConstraintSource(
          d,
          a,
        );
        var m = r("first")((n = a.frequency_control_specs) != null ? n : []);
        if (m != null && l > 0) {
          var p = r("DateTime").now(s.timezone_id),
            _ = p.addDays(1).startOfDay();
          m.get("type") === "TARGET" &&
            (d = r("AdsCampaignRecordAccessors").start_time.set(
              _.toDate().toISOString(),
              d,
            ));
          var f = r("AdsCampaignRecordAccessors").end_time.get(d);
          f == null &&
            (d = r("AdsCampaignRecordAccessors").end_time.set(
              _.addDays(
                o("AdsReservationInAuctionConstants")
                  .DEFAULT_TARGET_FREQUENCY_END_DATE_DURATION,
              )
                .toDate()
                .toISOString(),
              d,
            ));
        }
        var g = d.lifetime_budget != null ? Number(d.lifetime_budget) : null;
        a.objective === r("AdsAPIObjectives").OUTCOME_AWARENESS &&
          g != null &&
          g > 0 &&
          (d = o(
            "adsTargetFrequencyInAuctionMutationUtils",
          ).maybeDefaultScheduleForTargetFrequencyAuction(d, s.timezone_id));
        var h = o("AdsAPICampaignRecordUtils").getDestinationType(d),
          y = r("adsCampaignGetBudgetMode")(d.daily_budget, d.lifetime_budget),
          C =
            i > 0
              ? o("AdsDeliveryUIConstants").BulkBudgetMode.DAILY
              : l > 0
                ? o("AdsDeliveryUIConstants").BulkBudgetMode.LIFETIME
                : o("AdsDeliveryUIConstants").BulkBudgetMode.UNKNOWN,
          b = y != null ? y : C,
          v = Number(a.budget_strategy) === 3;
        return o(
          "LeadAdsUpsellNuxUtils",
        ).maybeSetCallAdsBusinessHourAdScheduleForCampaign(d, h, b, v);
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
