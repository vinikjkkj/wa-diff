__d(
  "CTXDefaultingStoreUtils",
  [
    "AdCampaignDestination",
    "AdsAPIBidStrategies",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsEngagementDefaultRelevancyStoreUtils",
    "AdsPageStore",
    "enumUtils",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    function u(e, t, n, a, i) {
      var l, s;
      if (
        a != null &&
        (a === r("AdsAPIBidStrategies").COST_CAP ||
          a === r("AdsAPIBidStrategies").LOWEST_COST_WITH_MIN_ROAS)
      )
        return null;
      var u =
        n != null
          ? (l = r("AdsPageStore").getLoadObject(n)) == null
            ? void 0
            : l.getValue()
          : null;
      if (u == null || e == null || t == null) return null;
      var c = (s = u.ctx_default_optimization_goal_configs) != null ? s : [],
        d = c.find(function (n) {
          return (
            e ===
              o("enumUtils").coerceNullable(
                n.objective,
                r("AdsAPIObjectives"),
              ) &&
            t ===
              o("enumUtils").coerceNullable(
                n.destination_type,
                r("AdCampaignDestination"),
              )
          );
        }),
        m = o("enumUtils").coerceNullable(
          d == null ? void 0 : d.optimization_goal,
          r("AdsAPIOptimizationGoals"),
        ),
        p = u.ctwa_po_everywhere_defaulting_population;
      if (
        i != null &&
        p != null &&
        t === r("AdCampaignDestination").WHATSAPP &&
        (e === r("AdsAPIObjectives").OUTCOME_SALES ||
          e === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT) &&
        (m == null || m === r("AdsAPIOptimizationGoals").LEAD_GENERATION) &&
        (i === "read" ||
          (i.campaignIDs.length > 0 &&
            i.campaignIDs.every(function (e) {
              return o(
                "AdsEngagementDefaultRelevancyStoreUtils",
              ).isUnpublishedCreation(e);
            })))
      ) {
        var _ = i === "read";
        switch (p) {
          case "ZERO_OUTCOME": {
            var f = _ ? r("qex")._("808") : r("qex")._("2360");
            if (f === !0 && r("qex")._("2361") === !0)
              return [
                r("AdsAPIOptimizationGoals").MESSAGING_PURCHASE_CONVERSION,
                "ctwa_po_everywhere_zero_outcome_defaulting",
              ];
            break;
          }
          case "LOW_SIGNAL": {
            var g = _ ? r("qex")._("3016") : r("qex")._("3462");
            if (g === !0)
              return [
                r("AdsAPIOptimizationGoals").MESSAGING_PURCHASE_CONVERSION,
                "ctwa_po_low_signal_defaulting",
              ];
            break;
          }
          default:
            break;
        }
      }
      return m == null || d == null ? null : [m, d.defaulting_source];
    }
    var c = [
        (e = r("AdCampaignDestination")).MESSENGER,
        e.WHATSAPP,
        e.INSTAGRAM_DIRECT,
        e.MESSAGING_INSTAGRAM_DIRECT_MESSENGER,
      ],
      d = [
        (s = r("AdsAPIOptimizationGoals")).MESSAGING_PURCHASE_CONVERSION,
        s.VALUE,
        s.LEAD_GENERATION,
        s.MESSAGING_DEEP_CONVERSATION_AND_FOLLOW,
      ];
    function m(e, t) {
      return d.includes(e) && t != null && c.includes(t);
    }
    ((l.getDefaultOptimizationGoalByObjectiveAndPageID = u),
      (l.isMaybeCTXDFOCampaign = m));
  },
  98,
);
