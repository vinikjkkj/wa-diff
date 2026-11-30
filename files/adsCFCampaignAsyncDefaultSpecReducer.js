__d(
  "adsCFCampaignAsyncDefaultSpecReducer",
  [
    "AdsCFCampaignStateUtils",
    "AdsCFCampaignUtils",
    "AdsCampaignRecordAccessors",
    "AdsDataAtom",
    "AdsMutators",
    "AdsSelectorUtils",
    "AdsTargetingLookalikeAsASignalUtils",
    "AdsTargetingRelaxationFactory",
    "adsCFGetActiveCampaignIDState_HACK",
    "adsCFGetCampaignPlugin",
    "adsCFMaybeCampaignGroupRecordSelector",
    "adsCFSelectedObjectiveSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    function u(e, t) {
      var n = e.getAsyncDefaultSpecGenerationActions();
      return o("AdsCFCampaignUtils").shouldRegenerateCampaign(t) || n.has(t);
    }
    function c(t, n) {
      (s || (s = r("AdsDataAtom"))).waitFor(
        (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens([
          r("adsCFSelectedObjectiveSelector"),
          r("adsCFMaybeCampaignGroupRecordSelector"),
        ]),
      );
      var a = r("adsCFMaybeCampaignGroupRecordSelector")();
      return o("AdsMutators").mutateEach(
        t,
        o("AdsCFCampaignStateUtils").getActiveCampaignIDs(
          r("adsCFGetActiveCampaignIDState_HACK")(),
        ),
        function (e) {
          var t, i;
          if (a == null || !o("AdsCFCampaignUtils").isNew(e)) return e;
          var l = r("adsCFGetCampaignPlugin")(a, e);
          if (u(l, n.type))
            return l.mergeDependenciesToCampaign(
              e,
              l.calculateDependencies(e, a, n),
            );
          var s = o(
              "AdsTargetingRelaxationFactory",
            ).AdsTargetingRelaxationFactory({
              objective: a.objective,
              optimizationGoal: e.optimization_goal,
              regulatedCategories:
                (t = a.special_ad_categories) == null ? void 0 : t.toArray(),
            }),
            c = s.isDTaaS(),
            m = o(
              "AdsTargetingLookalikeAsASignalUtils",
            ).isCampaignLALaaSForTargetingSignalAction(
              a.objective,
              (i = a.special_ad_categories) == null ? void 0 : i.toArray(),
              e.optimization_goal,
            ),
            p = d(c, m);
          if (s.isDTEDefaultOptedIn()) {
            var _ = r(
              "AdsCampaignRecordAccessors",
            ).targeting.targeting_optimization.set("expansion_all", e);
            return p === 1
              ? r("AdsCampaignRecordAccessors").targeting_as_signal.set(0, _)
              : p === 3
                ? r("AdsCampaignRecordAccessors").targeting_as_signal.set(2, _)
                : _;
          }
          if (p === 0) return e;
          if (p === 1 || p === 3) {
            var f = r(
              "AdsCampaignRecordAccessors",
            ).targeting.targeting_optimization.delete(e);
            return r("AdsCampaignRecordAccessors").targeting_as_signal.set(
              p,
              f,
            );
          } else
            return r("AdsCampaignRecordAccessors").targeting_as_signal.set(
              p,
              e,
            );
        },
      );
    }
    function d(e, t) {
      return e && t ? 3 : t ? 2 : e ? 1 : 0;
    }
    l.default = c;
  },
  98,
);
