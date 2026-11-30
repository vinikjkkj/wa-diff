__d(
  "AdsBudgetValidationUtils",
  [
    "invariant",
    "AdsAPIBillingEvents",
    "AdsAPIObjectives",
    "AdsAppUtilsShared",
    "AdsBuyingTypes",
    "AdsCTXCampaignBudgetValidationUtils",
    "AdsCampaignBudgetConstants.experimental",
    "AdsCampaignDerivedUtils",
    "AdsDPEMinBudgetExperiment2026H1ExpansionSitevarConfig",
    "AdsMinBudgetExperimentCohort",
    "ClickToMessageCTDFeatureGating",
    "Currency",
    "DateTime",
    "TypeCoercionUtils",
    "adsCampaignConvertUSDBudgetToCurrency",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t) {
      var n = e.min_live_boosting_budget;
      if (n == null) return null;
      var a = t.daily_budget,
        i = t.lifetime_budget;
      r("isTruthy")(a) || r("isTruthy")(i) || s(0, 5534);
      var l = o("AdsCampaignDerivedUtils").getRemainingCampaignDurationInDays(
          t,
        ),
        u = r("isTruthy")(i) && !!l;
      return u ? n * l : n;
    }
    function u(e, t, n, o, a, i, l, u) {
      u === void 0 && (u = !1);
      var d = a.daily_budget,
        m = a.lifetime_budget;
      r("isTruthy")(d) || r("isTruthy")(m) || s(0, 5534);
      var p = r("isTruthy")(d) ? "daily" : "lifetime";
      return c(e, t, n, o, a, p, !1, !0, i, l, u);
    }
    function c(e, t, n, r, a, i, l, s, u, c, m) {
      (s === void 0 && (s = !1),
        u === void 0 && (u = null),
        m === void 0 && (m = !1));
      var p = o("TypeCoercionUtils").coerceMaybeStringToNumber(
          c == null ? void 0 : c.budget_remaining,
        ),
        _ = c == null ? void 0 : c.lifetime_budget,
        f = c == null ? void 0 : c.lifetime_spent;
      return d(
        e,
        t,
        n,
        r,
        a,
        i,
        l,
        s,
        u,
        { budget_remaining: p, lifetime_budget: _, lifetime_spent: f },
        m,
      );
    }
    function d(e, t, n, r, a, i, l, s, u, c, d) {
      (s === void 0 && (s = !1),
        u === void 0 && (u = null),
        d === void 0 && (d = !1));
      var p = o("AdsCampaignDerivedUtils").getRemainingCampaignDurationInDays(
          a,
        ),
        f = r.min_daily_budget,
        y = g(r, n, s, u),
        C = y.isControlGroup,
        b = y.minBudgetExperimental,
        v = y.shouldMaybeExposeQE,
        S = b != null && !C;
      if (b != null && !C) f = b;
      else {
        var R = o(
          "AdsCTXCampaignBudgetValidationUtils",
        ).getCTXCampaignDailyMinimumBudget(r, a);
        R != null &&
          o("ClickToMessageCTDFeatureGating").enableCTXMinBudgetAMQE(!0) &&
          (f = R);
      }
      var L = r.currency,
        E = a.bid_amount || 0,
        k = m(e, a.billing_event, l),
        I = E * k,
        T = _(e, t, L, a.billing_event, f);
      I < T && (I = T);
      var D = !f || f < I;
      if (i === "lifetime" && p)
        if (D) {
          var x = h(c);
          return {
            minBudget: I * p + x,
            minBudgetExperimental: null,
            shouldMaybeExposeQE: !1,
            isMinBudgetExperimentTreatment: S,
            durationInDays: p,
          };
        } else
          return {
            minBudget: f * p + (d ? h(c) : 0),
            minBudgetExperimental: b != null ? b * p : null,
            shouldMaybeExposeQE: v,
            isMinBudgetExperimentTreatment: S,
            durationInDays: p,
          };
      else
        return D
          ? {
              minBudget: I,
              minBudgetExperimental: null,
              shouldMaybeExposeQE: !1,
              isMinBudgetExperimentTreatment: S,
              durationInDays: 0,
            }
          : {
              minBudget: f,
              minBudgetExperimental: b,
              shouldMaybeExposeQE: v,
              isMinBudgetExperimentTreatment: S,
              durationInDays: 0,
            };
    }
    function m(e, t, n) {
      return e !== r("AdsBuyingTypes").AUCTION ||
        t === r("AdsAPIBillingEvents").IMPRESSIONS
        ? 0
        : n
          ? r("AdsCampaignBudgetConstants.experimental")
              .BID_INFO_MULTIPLIER_FOR_L2_SPEND_CAP_CPC_CPA
          : r("AdsCampaignBudgetConstants.experimental")
              .BID_INFO_MULTIPLIER_FOR_CPC_CPA;
    }
    function p(e, t, n) {
      return e !== r("AdsBuyingTypes").AUCTION ||
        n === r("AdsAPIBillingEvents").IMPRESSIONS
        ? null
        : t === r("AdsAPIObjectives").VIDEO_VIEWS
          ? r("AdsCampaignBudgetConstants.experimental")
              .MIN_BUDGET_FOR_VIDEO_VIEWS_CPA
          : o("AdsAppUtilsShared").isAppInstall(t)
            ? r("AdsCampaignBudgetConstants.experimental")
                .MIN_BUDGET_FOR_LOW_FREQUENCY_CPA
            : r("AdsCampaignBudgetConstants.experimental")
                .MIN_BUDGET_FOR_CPC_CPA;
    }
    function _(e, t, n, o, a) {
      var i = p(e, t, o),
        l = i != null ? r("adsCampaignConvertUSDBudgetToCurrency")(n, i) : a,
        s = r(
          "AdsCampaignBudgetConstants.experimental",
        ).ADS_RESTRICTED_CURRENCIES_FOR_L2_BUDGET.includes(n),
        u = s
          ? r("AdsCampaignBudgetConstants.experimental").STRICT_MULTIPLIER
          : r("AdsCampaignBudgetConstants.experimental").LOOSE_MULTIPLIER;
      return u * l;
    }
    function f(e, t) {
      var n = e.account_currency_ratio_to_usd;
      if (n == null || n <= 0)
        return r("adsCampaignConvertUSDBudgetToCurrency")(e.currency, t);
      var a =
        o("Currency").getOffset("USD") / o("Currency").getOffset(e.currency);
      return Math.ceil(t * (n / a));
    }
    function g(e, t, n, a) {
      var i,
        l = r("AdsDPEMinBudgetExperiment2026H1ExpansionSitevarConfig"),
        s = {
          minBudgetExperimental: null,
          shouldMaybeExposeQE: !1,
          isControlGroup: !1,
        },
        u = e.tax_country;
      if (u == null || u === "") return s;
      if (n && a != null) {
        var c,
          d = e.timezone_id,
          m = r("DateTime").fromISOString(a, d).getUnixTimestampSeconds();
        if (m < ((c = l.midflight_edit_allowance_time) != null ? c : 0))
          return s;
      }
      var p = ((i = l.country_enabled) == null ? void 0 : i[u]) === !0,
        _ = l.country_to_min_budget_thresholds_by_cpm[u],
        g = p && _ != null;
      if (!g) return s;
      var h =
          t === r("AdsAPIObjectives").OUTCOME_LEADS ||
          t === r("AdsAPIObjectives").OUTCOME_SALES,
        y = h ? _.high_cpm : _.default,
        C = o("AdsMinBudgetExperimentCohort").getMinBudgetExperimentCohort(!1);
      if (C === "control")
        return {
          minBudgetExperimental: f(e, y.recommended),
          shouldMaybeExposeQE: g,
          isControlGroup: !0,
        };
      var b = {
          aggressive: y.aggressive,
          conservative: y.conservative,
          recommended: y.recommended,
        },
        v = C == null ? null : b[C];
      if (v == null) return s;
      var S = f(e, v);
      return {
        minBudgetExperimental: S,
        shouldMaybeExposeQE: g,
        isControlGroup: !1,
      };
    }
    function h(e) {
      return y({
        budget_remaining: o("TypeCoercionUtils").coerceMaybeStringToNumber(
          e == null ? void 0 : e.budget_remaining,
        ),
        lifetime_budget: e == null ? void 0 : e.lifetime_budget,
        lifetime_spent: e == null ? void 0 : e.lifetime_spent,
      });
    }
    function y(e) {
      var t,
        n,
        r = (t = e == null ? void 0 : e.lifetime_budget) != null ? t : 0;
      if (r === 0) {
        var o;
        return +((o = e == null ? void 0 : e.lifetime_spent) != null ? o : 0);
      }
      var a = (n = e == null ? void 0 : e.budget_remaining) != null ? n : r;
      return r - a;
    }
    function C(e, t) {
      var n,
        r,
        o =
          (n =
            t === "daily"
              ? e.daily_min_spend_target
              : e.lifetime_min_spend_target) != null
            ? n
            : 0,
        a = t === "daily" ? 0 : (r = e.lifetime_spent) != null ? r : 0;
      return Math.max(+o, +a);
    }
    ((l.getMinimumLiveBoostingBudget = e),
      (l.getMinimumBudget = u),
      (l.getMinimumBudgetByBudgetType = c),
      (l.getMinimumBudgetByBudgetTypeV2 = d),
      (l.getCampaignOccupiedSpend = C));
  },
  98,
);
