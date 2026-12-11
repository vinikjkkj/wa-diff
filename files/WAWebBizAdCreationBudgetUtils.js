__d(
  "WAWebBizAdCreationBudgetUtils",
  [
    "FBLogger",
    "TWAWebBizAdCreationSpec",
    "WAWebBizAdCreationContinuousDurationUtils",
    "WAWebBizAdCreationCurrencyUtils",
    "WAWebBizAdCreationEntryMode",
    "WAWebBizNativeAdsGatingUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if (e == null) return null;
      var t = Number(e);
      return Number.isFinite(t) && t > 0 ? t : null;
    }
    var s = "WA_SMB_BUDGET_REC_MODEL_V1";
    function u(t, n) {
      var r = t != null && t === s;
      return !o(
        "WAWebBizNativeAdsGatingUtils",
      ).ctwaBudgetRecommendationEnabled() && !r
        ? null
        : e(n);
    }
    var c = "ctwa_web_currency_refetch_existing_ad";
    function d(e, t) {
      return {
        ad_account_id: t,
        client_spec_override:
          e.entryMode === r("WAWebBizAdCreationEntryMode").NEW
            ? null
            : btoa(JSON.stringify({ entry_point: c })),
        flow_id: e.flowID,
        page_id: e.pageID,
        product: e.product,
      };
    }
    function m(e, t, n) {
      return Math.min(Math.max(e, t != null ? t : 0), n != null ? n : 1 / 0);
    }
    function p(e) {
      if (e == null)
        throw r("FBLogger")("wa_ctwa_web").mustfixThrow(
          "Budget options are missing for the boosted component",
        );
      return e;
    }
    function _(e, t) {
      var n,
        r,
        o = Number((n = e.offsetAmount) != null ? n : 0),
        a = e.budgetOptions
          .map(function (e) {
            var t;
            return Number((t = e.offsetAmount) != null ? t : 0);
          })
          .sort(function (e, t) {
            return e - t;
          }),
        i = e.minBudget != null ? Number(e.minBudget) : void 0,
        l = e.maxBudget != null ? Number(e.maxBudget) : void 0,
        s = (r = e.recommendation) != null ? r : null,
        u = i !== void 0 ? { minBudget: i } : {},
        c = l !== void 0 ? { maxBudget: l } : {},
        d = babelHelpers.extends(
          { budget: o, budgetOptions: a, defaultBudget: o },
          u,
          c,
        );
      return (
        s != null && (d.recommendedBudget = s),
        (t == null ? void 0 : t.setInitialDefault) === !0 &&
          (d.initialDefaultBudget = o),
        d
      );
    }
    function f(e, t, n) {
      var a = r("WAWebBizAdCreationCurrencyUtils").getCurrencyOffset(n);
      if (a === 0) return null;
      var i = o(
          "WAWebBizAdCreationContinuousDurationUtils",
        ).isContinuousDurationActive(t),
        l = i ? e : e * t;
      return { amount: (l / a).toString(), currency: n };
    }
    function g(e, t, n) {
      var r = t === o("TWAWebBizAdCreationSpec").CONTINUOUS_DURATION;
      return {
        boost_duration_in_days: r ? null : t,
        budget: f(e, t, n),
        daily_budget_payment_amount: f(e, 1, n),
      };
    }
    ((l.selectBudgetRecommendation = u),
      (l.getBudgetRefetchQueryInput = d),
      (l.clampBudget = m),
      (l.requireBudgetWrapperData = p),
      (l.createBudgetSpec = _),
      (l.getBudgetForBillingApi = f),
      (l.getBillingInfoQueryArgs = g));
  },
  98,
);
