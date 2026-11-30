__d(
  "AdsClickToMessageBudgetGuidanceInCBOFlowStoreUtils",
  [
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsCampaignBudgetPluginResolver",
    "AdsClickToMessageSABRBudgetDefaultStoreUtils",
    "AdsDefaultPageDataProvider",
    "AdsEditingCampaignEditorContext",
    "AdsEditorCtxDynamicBudgetUtils",
    "AdsInterfacesLogger",
    "AdsPageStore",
    "AdsPromotedObjectTypes",
    "AdsUEditorMessagingDestinationUtils",
    "AdsWebToWhatsAppBudgetRecommendationUtils",
    "ClickToMessageCTMAdoptionFeatureGating",
    "ClickToMessageCTWAFeatureGating",
    "ClickToWhatsAppFeatureGating",
    "CtxSabrOutcomeRangeExperimentUtils",
    "Currency",
    "DateTime",
    "JSResource",
    "SABRBudgetRoundDownMarketingAdoptionUtils",
    "WebToXFeatureGating",
    "adsCampaignGetCampaignDayCount",
    "adsCampaignGetDefaultEndDate",
    "adsCampaignGetISODateTimeString",
    "filterNulls",
    "gkx",
    "isFalsey",
    "isTruthy",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")(
        "AdsMessagesCampaignCTXDynamicBudgetQueryUtilCommon",
      ).__setRef("AdsClickToMessageBudgetGuidanceInCBOFlowStoreUtils"),
      s = r("requireDeferred")(
        "adsUEditorCampaignCTXBudgetDurationRecommendationSelectors",
      ).__setRef("AdsClickToMessageBudgetGuidanceInCBOFlowStoreUtils"),
      u,
      c = !1;
    function d(t, n) {
      (async function () {
        var a = await Promise.all([s.load(), e.load()]),
          i = a[0],
          l = a[1],
          d = i.shouldEnableCTXBudgetDurationDefaultQEParamsSelector,
          m = l.ctxDynamicBudgetSelector,
          p = l.fetchCTXDynamicBudgetRecommendation,
          _ = d(r("AdsEditingCampaignEditorContext")),
          f = _.account,
          g = _.destinationType,
          h = _.objective,
          y = _.optimizationGoal,
          C = _.pageID,
          b = m(r("AdsEditingCampaignEditorContext")),
          v = b.attribution_spec,
          S = b.bidStrategy,
          R = b.placement,
          L = b.promoted_object,
          E = b.target_spec;
        p(C != null ? C : "", f, !0, g, y, h, v, S, R, L, E)
          .then(function (e) {
            ((u = e),
              r("isTruthy")(u) &&
                !c &&
                ((c = !0),
                o(
                  "AdsEditorCtxDynamicBudgetUtils",
                ).logExposureForCTXDynamicZOGreaterThanSABR(u, !0, t, n)));
          })
          .catch(function (e) {});
      })();
    }
    var m = r("JSResource")("AdsCTXBudgetRecommendationPrefetchUtils").__setRef(
      "AdsClickToMessageBudgetGuidanceInCBOFlowStoreUtils",
    );
    function p(e, t, n, r) {
      var o = m.getModuleIfRequireable();
      return o == null
        ? (m.load(),
          { dfo: void 0, isApplicable: !1, sabr: void 0, zo: void 0 })
        : o.getCTXCBOBudgetRecommendationOverrides(e, t, n, r);
    }
    function _(e, t, n, o, a, i, l, s, u, c) {
      var d;
      if (
        (l === void 0 && (l = r("AdsAPIOptimizationGoals").CONVERSATIONS),
        c === void 0 && (c = !1),
        e == null)
      )
        return null;
      var m =
        t != null
          ? t
          : (d = r("AdsDefaultPageDataProvider")()
                .get(e.account_id)
                .getValue()) == null
            ? void 0
            : d.pageID;
      if (o === "daily") return g(e, m, n, s, u, l, c);
      if (o === "lifetime") {
        var p = T(a, i, e, n);
        return h(e, m, n, p, l, c);
      }
      return null;
    }
    function f(e, t, n, o, a, i, l, s) {
      var u;
      if (
        (o === void 0 && (o = r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS),
        s === void 0 && (s = !1),
        e == null)
      )
        return null;
      var c =
        t != null
          ? t
          : (u = r("AdsDefaultPageDataProvider")()
                .get(e.account_id)
                .getValue()) == null
            ? void 0
            : u.pageID;
      if (a === "daily") return C(e, c, n, o, s);
      if (a === "lifetime") {
        var d = T(i, l, e);
        return y(e, c, d, n, o, s);
      }
      return null;
    }
    function g(e, t, n, a, i, l, s) {
      s === void 0 && (s = !1);
      var c = o(
          "ClickToMessageCTMAdoptionFeatureGating",
        ).eligibleCTXAMCBOBudgetGuidance(n, l),
        m = o(
          "ClickToMessageCTWAFeatureGating",
        ).isEligibleForCTXOptimizationGoalTrafficAndSales(n, l),
        _ = c || m ? p(e.account_id, t, null, l) : null,
        f = R(t, l, !1, _ == null ? void 0 : _.sabr),
        g = b(t, l, _ == null ? void 0 : _.zo),
        h =
          m &&
          !s &&
          o(
            "CtxSabrOutcomeRangeExperimentUtils",
          ).isInCtxSabrOutcomeRangeTestGroup(),
        y =
          (c || m) &&
          o(
            "ClickToMessageCTMAdoptionFeatureGating",
          ).enableCTXDynamicBudgetRecommendationCBO(
            !1,
            "CTXDynamicZOEligibility",
          );
      if (
        ((c || m) && d(t, l),
        r("isTruthy")(u) &&
          o(
            "ClickToMessageCTWAFeatureGating",
          ).isEligibleForCTXOptimizationGoalTrafficAndSales(n, l) &&
          o(
            "ClickToMessageCTMAdoptionFeatureGating",
          ).enableCTXDynamicBudgetRecommendationCBO(
            !1,
            "CTXDynamicZOEligibilityTrafficSales",
          ))
      ) {
        var C = Math.ceil(k(e, Number(u)) / 100) * 100;
        return { ctxZORecommendation: C, isCTXDynamicZOEligible: !0 };
      }
      if (
        o(
          "ClickToMessageCTWAFeatureGating",
        ).isEligibleForCTXOptimizationGoalTrafficAndSales(n, l) &&
        !h
      )
        return { ctxZORecommendation: null, isCTXDynamicZOEligible: !1 };
      var S = !1;
      (c || y || h) &&
        (w(
          e,
          t,
          a,
          i,
          f == null ? void 0 : f.budget,
          g,
          o(
            "ClickToMessageCTMAdoptionFeatureGating",
          ).enableCTXCBOBudgetGuidanceQE(!1),
        ),
        r("isTruthy")(u) &&
          o(
            "ClickToMessageCTMAdoptionFeatureGating",
          ).enableCTXDynamicBudgetRecommendationCBO(
            !1,
            "CTXDynamicZOEligibility",
          ) &&
          ((S = !0), (g = u)));
      var L = null;
      return (
        c &&
          o(
            "ClickToWhatsAppFeatureGating",
          ).shouldEnableCTXZOConsolidationTest(),
        r("isTruthy")(g) &&
          c &&
          (o(
            "ClickToMessageCTMAdoptionFeatureGating",
          ).enableCTXCBOBudgetGuidanceQE(!0) ||
            o(
              "ClickToMessageCTMAdoptionFeatureGating",
            ).enableCTXDynamicBudgetRecommendationCBO(
              !1,
              "CTXDynamicZOEligibility",
            )) &&
          (L = Math.ceil(k(e, g) / 100) * 100),
        ((c &&
          (o(
            "ClickToMessageCTMAdoptionFeatureGating",
          ).enableCTXCBOBudgetGuidanceQE(!1) ||
            o(
              "ClickToMessageCTMAdoptionFeatureGating",
            ).enableCTXDynamicBudgetRecommendationCBO(
              !1,
              "CTXDynamicZOCBOReturnDefault",
            ))) ||
          h) &&
        !s
          ? {
              ctxZORecommendation: v(
                e,
                t,
                L != null ? L : 0,
                l,
                _ == null ? void 0 : _.sabr,
              ),
              isCTXDynamicZOEligible: S,
            }
          : { ctxZORecommendation: L, isCTXDynamicZOEligible: S }
      );
    }
    function h(e, t, n, a, i, l) {
      var s, u;
      l === void 0 && (l = !1);
      var c = a;
      c === 0 && (c = 1);
      var d = g(e, t, n, null, null, i, l),
        m = (s = d == null ? void 0 : d.ctxZORecommendation) != null ? s : null,
        p =
          (u = d == null ? void 0 : d.isCTXDynamicZOEligible) != null ? u : !1;
      if (r("isFalsey")(m))
        return { ctxZORecommendation: null, isCTXDynamicZOEligible: p };
      var _ = Math.round(m / 100) * 100,
        f = null;
      if (r("isTruthy")(m) && r("isTruthy")(c)) {
        if (
          _ !== m &&
          o(
            "SABRBudgetRoundDownMarketingAdoptionUtils",
          ).isInSabrBudgetRoundDownMarketingAdoption(!0)
        )
          return {
            ctxZORecommendation: o(
              "SABRBudgetRoundDownMarketingAdoptionUtils",
            ).applyMarketingRoundDown(_ * c),
            isCTXDynamicZOEligible: p,
          };
        f = m * c;
      }
      return { ctxZORecommendation: f, isCTXDynamicZOEligible: p };
    }
    function y(e, t, n, o, a, i) {
      i === void 0 && (i = !1);
      var l = n;
      l === 0 && (l = 1);
      var s = C(e, t, o, a, i);
      if (s === null) return null;
      var u = null;
      return (r("isTruthy")(s) && r("isTruthy")(l) && (u = s * l), u);
    }
    function C(e, t, n, a, i) {
      i === void 0 && (i = !1);
      var l = o(
          "AdsWebToWhatsAppBudgetRecommendationUtils",
        ).getWTWAZOBudgetRecommendationInCBOFlow(t),
        s = o(
          "AdsWebToWhatsAppBudgetRecommendationUtils",
        ).getWtwaSabrCboBudgetAndConversionForExperiment(t, !1).budget,
        u = null;
      r("isTruthy")(l) &&
        o(
          "AdsWebToWhatsAppBudgetRecommendationUtils",
        ).checkEligibleForWTWAZOBudgetCBOEditingFlow(e, n, a) &&
        o("WebToXFeatureGating").enableWTWAZOBudgetDefaultInCBOFlow(n, a, !0) &&
        (u = l);
      var c = !1,
        d =
          r("isTruthy")(s) && (r("isFalsey")(l) || (r("isTruthy")(l) && s > l));
      o(
        "AdsWebToWhatsAppBudgetRecommendationUtils",
      ).isEligibleCampaignForWTWASABRZO(n, a) &&
        !i &&
        d &&
        o("WebToXFeatureGating").enableWTWASABRBudgeInCBOFlowQE(!0) &&
        ((u = s != null ? s : null), (c = !0));
      var m = r("isTruthy")(u) ? Math.ceil(k(e, u) / 100) * 100 : null;
      return (
        c &&
          m != null &&
          o(
            "SABRBudgetRoundDownMarketingAdoptionUtils",
          ).isInSabrBudgetRoundDownMarketingAdoption(!0) &&
          (m = o(
            "SABRBudgetRoundDownMarketingAdoptionUtils",
          ).applyMarketingRoundDown(m)),
        m
      );
    }
    function b(e, t, n) {
      if (r("isFalsey")(e) && r("gkx")("5855")) return 800;
      if (n !== void 0) return n;
      var o = e != null ? r("AdsPageStore").get(e) : null;
      return t === r("AdsAPIOptimizationGoals").MESSAGING_PURCHASE_CONVERSION
        ? o == null
          ? void 0
          : o.ctx_cbo_zero_outcome_budget_recommendation_purchase_optimization
        : o == null
          ? void 0
          : o.ctx_cbo_zero_outcome_budget_recommendation;
    }
    function v(e, t, n, a, i) {
      var l = R(t, a, !1, i).budget,
        s = null;
      return (
        r("isTruthy")(l) &&
          ((s = Math.ceil(k(e, l) / 100) * 100),
          o(
            "SABRBudgetRoundDownMarketingAdoptionUtils",
          ).isInSabrBudgetRoundDownMarketingAdoption(!0) &&
            (s = o(
              "SABRBudgetRoundDownMarketingAdoptionUtils",
            ).applyMarketingRoundDown(s))),
        (s != null ? s : 0) > n ? s : n
      );
    }
    function S(e, t, n) {
      if (r("isFalsey")(e)) return null;
      if (n !== void 0) return n;
      var o = e != null ? r("AdsPageStore").get(e) : null;
      return t === r("AdsAPIOptimizationGoals").MESSAGING_PURCHASE_CONVERSION
        ? o == null
          ? void 0
          : o.ctx_cbo_similar_advertiser_budget_recommendation_purchase_optimization
        : o == null
          ? void 0
          : o.ctx_cbo_similar_advertiser_budget_recommendation;
    }
    function R(e, t, n, r) {
      n === void 0 && (n = !1);
      var a = S(e, t, r);
      return o(
        "AdsClickToMessageSABRBudgetDefaultStoreUtils",
      ).getSabrBudgetAndConversionForExperiment(a, n);
    }
    function L(e, t, n, a, i) {
      var l = null;
      if (n === "lifetime") {
        if (((l = E(e, t, i, a)), r("isTruthy")(l))) {
          var s = Math.round(l / 100) * 100;
          s !== l &&
            o(
              "SABRBudgetRoundDownMarketingAdoptionUtils",
            ).isInSabrBudgetRoundDownMarketingAdoption(!0) &&
            (l = o(
              "SABRBudgetRoundDownMarketingAdoptionUtils",
            ).applyMarketingRoundDown(s));
        }
      } else {
        var u = R(t, i).budget;
        r("isTruthy")(u) &&
          ((l = Math.ceil(k(e, u) / 100) * 100),
          o(
            "SABRBudgetRoundDownMarketingAdoptionUtils",
          ).isInSabrBudgetRoundDownMarketingAdoption(!0) &&
            (l = o(
              "SABRBudgetRoundDownMarketingAdoptionUtils",
            ).applyMarketingRoundDown(l)));
      }
      return l;
    }
    function E(e, t, n, a) {
      var i = R(t, n).budget,
        l = null;
      return (
        r("isTruthy")(i) &&
          ((l = Math.ceil(k(e, i) / 100) * 100),
          o(
            "SABRBudgetRoundDownMarketingAdoptionUtils",
          ).isInSabrBudgetRoundDownMarketingAdoption(!0) &&
            (l = o(
              "SABRBudgetRoundDownMarketingAdoptionUtils",
            ).applyMarketingRoundDown(l))),
        r("isTruthy")(l) && r("isTruthy")(a) ? l * a : null
      );
    }
    function k(e, t) {
      var n = e == null ? void 0 : e.currency,
        r = o("Currency").getOffset(n) / o("Currency").getOffset("USD"),
        a = (e == null ? void 0 : e.account_currency_ratio_to_usd) * r,
        i = t * a;
      return i;
    }
    function I(e, t, n, r, o) {
      if (t == null || t <= 0 || o <= 0) return null;
      var a = Math.ceil(k(e, t) / 100) * 100;
      if (n) {
        var i = r === 0 ? 1 : r;
        return i == null || i <= 0 ? null : a * i * o;
      }
      return a * o;
    }
    function T(e, t, n, o) {
      if (r("isFalsey")(n)) return null;
      var a;
      e != null && (a = new Date(e));
      var i;
      if ((t != null && (i = new Date(t)), a && i))
        return Math.floor(r("adsCampaignGetCampaignDayCount")(a, i));
      var l = r("DateTime").now(n.timezone_id),
        s = n.timezone_offset_hours_utc,
        u = r("adsCampaignGetDefaultEndDate")(
          l.toDate(),
          null,
          r("AdsCampaignBudgetPluginResolver").resolve({
            objective: r("AdsAPIObjectives").NONE,
            promotedObjectType: r("AdsPromotedObjectTypes").NONE,
          }),
          o,
          !0,
        );
      return (
        (a = new Date(r("adsCampaignGetISODateTimeString")(l.toDate(), s))),
        (i = new Date(r("adsCampaignGetISODateTimeString")(u, s))),
        Math.floor(r("adsCampaignGetCampaignDayCount")(a, i))
      );
    }
    function D(e, t, n, o, a, i, l, s, u, c, d) {
      var m,
        p,
        f = s.every(function (e) {
          var t = u.get(e);
          return P(t, o);
        });
      if (!f) return null;
      var g = _(e, l, o, n, a, i, c, null, null, !0),
        h = (m = g == null ? void 0 : g.ctxZORecommendation) != null ? m : null,
        y =
          (p = g == null ? void 0 : g.isCTXDynamicZOEligible) != null ? p : !1,
        C = Math.max.apply(Math, t.getValues());
      if (r("isTruthy")(C) && r("isTruthy")(h)) {
        var b = s.map(function (e) {
            var t = u.get(e);
            if (t != null) return t.length * h;
          }),
          v = Math.min.apply(Math, r("filterNulls")(b));
        return (
          M(e, s, n, C, d, v, C < v, e.currency, o),
          {
            shouldShowLowerBudgetWarning: !y && C < v,
            ctxZORecommendedBudget: v,
          }
        );
      }
      return null;
    }
    function x(e, t, n, o, a, i, l, s, u, c) {
      if (o == null) {
        var d = F(s, u);
        if (d === !1) return null;
      }
      var m = f(
          e,
          l,
          o,
          c != null ? c : r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS,
          n,
          a,
          i,
          !0,
        ),
        p = Math.max.apply(Math, t.getValues());
      if (r("isTruthy")(p) && r("isTruthy")(m)) {
        var _ = s.map(function (e) {
            var t = u.get(e);
            if (t != null) return t.length * m;
          }),
          g = Math.min.apply(Math, r("filterNulls")(_));
        return {
          shouldShowWTWALowerBudgetWarning: p < g,
          wtwaZORecommendedBudget: g,
        };
      }
      return null;
    }
    function $(e, t, n, o, a, i, l, s, u, c, d) {
      var m,
        p,
        f,
        g = u.every(function (e) {
          var t = c.get(e);
          return P(t, a);
        });
      if (!g) return null;
      var h =
          s != null
            ? s
            : (m = r("AdsDefaultPageDataProvider")()
                  .get(e.account_id)
                  .getValue()) == null
              ? void 0
              : m.pageID,
        y = _(e, h, a, n, i, l, d, null, null, !0),
        C = (p = y == null ? void 0 : y.ctxZORecommendation) != null ? p : null,
        b =
          (f = y == null ? void 0 : y.isCTXDynamicZOEligible) != null ? f : !1;
      if (b) return null;
      var v = L(e, h, n, o, d);
      if (r("isFalsey")(v)) return null;
      var S = R(h, d).reported_conversion;
      if (r("isTruthy")(C) && C >= v) return null;
      var E = Math.max.apply(Math, t.getValues());
      if (r("isTruthy")(E)) {
        var k,
          I = u.map(function (e) {
            var t = c.get(e);
            if (t != null) return t.length * v;
          }),
          T = Math.min.apply(Math, r("filterNulls")(I)),
          D = u.map(function (e) {
            var t = c.get(e);
            if (t != null && r("isTruthy")(S)) return t.length * S;
          }),
          x = Math.min.apply(Math, r("filterNulls")(D));
        return r("isTruthy")(E) && E === T
          ? null
          : (r("AdsInterfacesLogger").log({
              eventName: "ctx_am_cbo_sabr_budget_recommendation_num_of_ad_sets",
              data:
                ((k = {}),
                (k.ad_account_id = e.account_id),
                (k.new_value = T),
                (k.number_of_ad_sets = Math.floor(T / v)),
                (k.campaign_budget_type = n),
                k),
            }),
            {
              ctxSABRRecommendedBudget: T,
              reportedConversions: x,
              shouldShowSABR: E <= T,
            });
      }
      return null;
    }
    function P(e, t) {
      if (r("isFalsey")(e) || t !== r("AdsAPIObjectives").OUTCOME_ENGAGEMENT)
        return !1;
      var n = e.every(function (e) {
        return (
          r("isFalsey")(e.destination_type) ||
          o(
            "AdsUEditorMessagingDestinationUtils",
          ).isClickToMessageAdDestination(e.destination_type)
        );
      });
      return n;
    }
    function N(e) {
      if (r("isFalsey")(e)) return !1;
      var t = e.every(function (e) {
        return (
          r("isFalsey")(e.destination_type) ||
          o(
            "AdsWebToWhatsAppBudgetRecommendationUtils",
          ).isEligibleCampaignForWTWAZO(e.destination_type)
        );
      });
      return t;
    }
    function M(e, t, n, o, a, i, l, s, u) {
      t.forEach(function (t) {
        var c;
        r("AdsInterfacesLogger").log({
          eventName: "ctx_am_cbo_zo_budget_recommendation",
          data:
            ((c = {}),
            (c.ad_account_id = e.account_id),
            (c.account_country = e.business_country_code),
            (c.campaign_group_id = t),
            (c.bulk_edit_value = o),
            (c.old_value = i),
            (c.new_value = a),
            (c.is_enabled = l),
            (c.campaign_budget_type = n),
            (c.current_target_currency = s),
            (c.objective = u),
            c),
        });
      });
    }
    function w(e, t, n, o, a, i, l) {
      var s;
      r("AdsInterfacesLogger").log({
        eventName: "ctx_am_cbo_sabr_budget_recommendation",
        data:
          ((s = {}),
          (s.facebook_page_id = t),
          (s.ad_account_id = e.account_id),
          (s.account_country = e.business_country_code),
          (s.campaign_group_id = n),
          (s.campaign_id = o),
          (s.bulk_edit_value = a),
          (s.old_value = i),
          (s.campaign_budget_type = "daily"),
          (s.current_target_currency = e.currency),
          (s.is_enabled = l),
          s),
      });
    }
    function A(e, t, n) {
      var r = e.every(function (e) {
        var r = t.get(e);
        return P(r, n);
      });
      return r;
    }
    function F(e, t) {
      var n = e.every(function (e) {
        var n = t.get(e);
        return N(n);
      });
      return n;
    }
    ((l.getCTXCBOBudgetRecommendationOverridesIfLoaded = p),
      (l.setCTXDefaultBudgetAtCBOEditing = _),
      (l.setWTWADefaultBudgetAtCBOEditing = f),
      (l.getZONewModelBudgetRecommendationInCBOFlow = b),
      (l.getSABRBudgetRecommendationInCBOFlow = S),
      (l.getSabrCboBudgetAndConversionForExperiment = R),
      (l.setBudgetNumberInLocalCurrency = k),
      (l.getRecommendedGroupBudget = I),
      (l.getDurationFromCampaign = T),
      (l.shouldShowCTXLowerBudgetWarningInCBO = D),
      (l.shouldShowWTWALowerBudgetWarningInCBO = x),
      (l.shouldShowCTXSimilarAdvertiserBudgetRecommendationInCBO = $),
      (l.getIsCTXDestinationInEngagementObjective = P),
      (l.getIsCampaignGroupCTXDestinationInEngagementObjective = A),
      (l.getIsCampaignGroupWTWADestination = F));
  },
  98,
);
