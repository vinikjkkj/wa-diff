__d(
  "adsCampaignGetDefaultDailyBudget",
  [
    "AdsProfileVisitSABRCreationUtils",
    "AdsSeasonalityAutomaticDefaultBudgets",
    "AdsZeroOutcomeBudgetDefaultUtils",
    "AdsZeroOutcomeBudgetisAffectedByZeroOutcomeDefaultAllObjectiveExperiment",
    "URIInitDataUtil",
    "WebApiApplication",
    "adsCampaignConvertUSDBudgetToCurrency",
    "ifRequired",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 100,
      s = 1e4;
    function u(e, t, n, r, a, i, l) {
      var s = c(e, t, n, r, a, i, l);
      return (
        i !== !0 &&
          o("URIInitDataUtil").getDailyBudget() == null &&
          o(
            "AdsSeasonalityAutomaticDefaultBudgets",
          ).recordAutomaticDefaultDailyBudget(n, !1, s),
        s
      );
    }
    function c(t, n, a, i, l, u, c) {
      var d;
      l != null &&
        c != null &&
        u !== !0 &&
        r("ifRequired")("AdsLWIBudgetCohesionPublishLogger", function (e) {
          return e.clearBudgetCohesionStateForCampaign(l.account_id, c);
        });
      var m = n.getDefaultDailyBudgetUSD(
          (d = o("WebApiApplication").getClientID()) != null ? d : "",
          t,
          a,
          i,
          l,
          u,
        ),
        p = o("URIInitDataUtil").getDailyBudget();
      if (
        (p != null && p >= e && p <= s && (m = p),
        l &&
          o(
            "AdsZeroOutcomeBudgetisAffectedByZeroOutcomeDefaultAllObjectiveExperiment",
          ).isAffectedByZeroOutcomeDefaultAllObjectiveExperiment(a, i, !0))
      )
        return o("AdsZeroOutcomeBudgetDefaultUtils").roundUpToNearestFive(
          o("AdsZeroOutcomeBudgetDefaultUtils").convertUSDToAccountCurrency(
            l.account_currency_ratio_to_usd,
            m,
            l.currency,
          ),
          l.currency,
        );
      if (
        l &&
        o("AdsProfileVisitSABRCreationUtils").getIsProfileVisitSABREnabled(
          l.account_id,
          a,
          n.pivots.promotedObjectType,
          !1,
          "adsCampaignGetDefaultDailyBudget",
        )
      )
        return o("AdsZeroOutcomeBudgetDefaultUtils").roundUpToNearestOne(
          o("AdsZeroOutcomeBudgetDefaultUtils").convertUSDToAccountCurrency(
            l.account_currency_ratio_to_usd,
            m,
            l.currency,
          ),
          l.currency,
        );
      if (l != null && u !== !0 && a !== "OUTCOME_ENGAGEMENT") {
        var _ = r("ifRequired")("AdsLWIBudgetCohesionReader", function (e) {
          return e.getLWIBudgetRecommendationInLocalCurrency(l, a);
        });
        if (_ != null) {
          var f = r("adsCampaignConvertUSDBudgetToCurrency")(t, m);
          if (_ > f) {
            var g = r("ifRequired")("AdsLWIBudgetCohesionUtils", function (e) {
              return e.isLWIBudgetCohesionEnabled(!0);
            });
            if (g != null) {
              var h = Math.round(g ? _ : f);
              if (
                (r("ifRequired")(
                  "AdsLWIBudgetCohesionPublishLogger",
                  function (e) {
                    return e.recordBudgetCohesionExposure({
                      accountID: l.account_id,
                      campaignID: c != null ? c : null,
                      currency: l.currency,
                      defaultBudget: f,
                      initialBudget: h,
                      recommendedBudget: Math.round(_),
                      isTreatment: g,
                      objective: a != null ? a : "",
                      budgetSource: g ? "OWN_SPEND" : "STATIC_DEFAULT",
                    });
                  },
                ),
                g)
              )
                return h;
            }
          }
        }
      }
      return r("adsCampaignConvertUSDBudgetToCurrency")(t, m);
    }
    l.default = u;
  },
  98,
);
