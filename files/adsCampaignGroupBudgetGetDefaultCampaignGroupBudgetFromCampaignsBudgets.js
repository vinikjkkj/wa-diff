__d(
  "adsCampaignGroupBudgetGetDefaultCampaignGroupBudgetFromCampaignsBudgets",
  [
    "AdsAPICampaignRecordUtils",
    "AdsBudgetUsabilityGKUtils",
    "AdsCampaignBudgetConstants.experimental",
    "AdsClickToMessageBudgetGuidanceInCBOFlowStoreUtils",
    "AdsDFOBudgetGuidanceUtils",
    "AdsDFOCBOBudgetDefaultingUtils",
    "AdsEditingCampaignEditorContext",
    "AdsMessagesCampaignBudgetPluginEndDateCommon",
    "AdsWebToWhatsAppBudgetRecommendationUtils",
    "ClickToMessageCTMAdoptionFeatureGating",
    "ClickToMessageCTWAFeatureGating",
    "ClickToMessagingAdsAdoptionLoggingFalcoEvent",
    "LifetimeDefaultDurationUtils",
    "adsCampaignConvertUSDBudgetToCurrency",
    "adsCampaignGroupBudgetGetCampaignsBudgetMode",
    "adsCampaignIsCampaignActive",
    "adsCampaignIsCampaignDeleted",
    "adsCampaignIsCampaignPaused",
    "adsUEditorCampaignCTXBudgetDurationRecommendationSelectors",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, a) {
      var i,
        l =
          (i = r("adsCampaignGroupBudgetGetCampaignsBudgetMode")(e)) != null
            ? i
            : n,
        c = e.some(function (e) {
          return (
            r("adsCampaignIsCampaignActive")(e) &&
            o("AdsAPICampaignRecordUtils").getBudgetValue(e) > 0
          );
        }),
        d = o(
          "AdsBudgetUsabilityGKUtils",
        ).isEligibleForCBOEnableBudgetConsistency(!1),
        m = !1,
        p = function (t, n) {
          return t <= n
            ? !1
            : (o(
                "AdsBudgetUsabilityGKUtils",
              ).isEligibleForCBOEnableBudgetConsistency(),
              (m = !0),
              d);
        },
        _ = 0;
      l === "lifetime" && (_ = u(e));
      var f = o("LifetimeDefaultDurationUtils").shouldUseSevenDayLifetimeBudget(
          t,
          l,
        ),
        g = o(
          "AdsClickToMessageBudgetGuidanceInCBOFlowStoreUtils",
        ).getIsCTXDestinationInEngagementObjective(e, t),
        h = e
          .filter(function (e) {
            return r("adsCampaignIsCampaignActive")(e);
          })
          .map(function (e) {
            var n = s(e, l, f, p),
              i = o(
                "adsUEditorCampaignCTXBudgetDurationRecommendationSelectors",
              ).shouldEnableCTXBudgetDurationDefaultQEParamsSelector(
                r("AdsEditingCampaignEditorContext"),
              ),
              u = i.account,
              c = i.endTime,
              d = i.isCreationPackageEnabled,
              m = i.pageID,
              _ = i.startTime,
              h = o(
                "ClickToMessageCTWAFeatureGating",
              ).isEligibleForCTXOptimizationGoal(t, e.optimization_goal),
              y = !1;
            if (g || h) {
              var C,
                b = o(
                  "AdsClickToMessageBudgetGuidanceInCBOFlowStoreUtils",
                ).setCTXDefaultBudgetAtCBOEditing(
                  u,
                  m,
                  t,
                  l,
                  _,
                  c,
                  e.optimization_goal,
                  a,
                  e.id,
                ),
                v =
                  (C = b == null ? void 0 : b.ctxZORecommendation) != null
                    ? C
                    : null;
              v != null && (p(n, v) || ((n = v), (y = !0)));
            }
            var S = o(
              "AdsWebToWhatsAppBudgetRecommendationUtils",
            ).isEligibleCampaignForWTWASABRZO(
              e.destination_type,
              e.optimization_goal,
            );
            if (!y && S) {
              var R = o(
                "AdsClickToMessageBudgetGuidanceInCBOFlowStoreUtils",
              ).setWTWADefaultBudgetAtCBOEditing(
                u,
                m,
                e.destination_type,
                e.optimization_goal,
                l,
                _,
                c,
              );
              r("isTruthy")(R) &&
                o(
                  "AdsWebToWhatsAppBudgetRecommendationUtils",
                ).isWTWABudgetRecommendationBiggerThanDefaultBudget(R, l) &&
                (p(n, R) || ((n = R), (y = !0)));
            }
            var L = o(
              "ClickToMessageCTMAdoptionFeatureGating",
            ).eligibleCTXAMSABRZOCombinedBudgetGuidance(
              !1,
              e.destination_type,
              e.optimization_goal,
            );
            if (
              !y &&
              r("isTruthy")(t) &&
              L &&
              (d
                ? o(
                    "ClickToMessageCTMAdoptionFeatureGating",
                  ).enableCTXAMSABRZOWithWACombinedBudgetGuidanceCreationPackagesQE(
                    !1,
                  )
                : o(
                    "ClickToMessageCTMAdoptionFeatureGating",
                  ).enableCTXAMSABRZOWithWACombinedBudgetGuidanceQE(
                    !1,
                    "CTXAMSABRZOCombinedBudgetGuidance",
                    "adsCampaignGroupBudgetGetDefaultCampaignGroupBudgetFromCampaignsBudgets",
                  ))
            ) {
              var E = r("adsCampaignConvertUSDBudgetToCurrency")(
                  u.currency,
                  o("AdsMessagesCampaignBudgetPluginEndDateCommon")
                    .DEFAULT_LIFETIME_BUDGET,
                ),
                k = r("adsCampaignConvertUSDBudgetToCurrency")(
                  u.currency,
                  o("AdsMessagesCampaignBudgetPluginEndDateCommon")
                    .DEFAULT_DAILY_BUDGET,
                ),
                I = l === "daily" ? k : E;
              p(n, I) || (n = I);
            }
            if (
              o("AdsDFOBudgetGuidanceUtils").isEligibleCampaignForDFOSABRZO(
                e.destination_type,
                e.optimization_goal,
              )
            ) {
              var T = o(
                "AdsDFOCBOBudgetDefaultingUtils",
              ).getDFODefaultBudgetAtCBOEditing(
                u,
                m,
                e.destination_type,
                e.optimization_goal,
                l,
                _,
                c,
              );
              if (T != null) {
                var D = o("AdsDFOBudgetGuidanceUtils").enableDFOSabrZoCBOQE(
                  e.destination_type,
                  e.optimization_goal,
                  !0,
                );
                (o("AdsDFOBudgetGuidanceUtils").logDFOSabrZoCBOExposureDebug(
                  "campaigns_budgets",
                  e.destination_type,
                  e.optimization_goal,
                  T,
                  n,
                  D,
                  m,
                ),
                  T > n && D && (n = T));
              } else
                o("AdsDFOBudgetGuidanceUtils").logDFOSabrZoCBOExposureDebug(
                  "campaigns_budgets",
                  e.destination_type,
                  e.optimization_goal,
                  null,
                  n,
                  null,
                  m,
                );
            }
            return n;
          })
          .reduce(function (e, t) {
            return (t != null ? t : 0) + e;
          }, 0),
        y = l === "daily" ? 2e3 : 35e3,
        C = h + _ === 0,
        b = C ? y : h + _;
      return (
        r("ClickToMessagingAdsAdoptionLoggingFalcoEvent").log(function () {
          return {
            event: "ctx_budget_consistency_eligibility_check",
            extra_data: {
              source: "budget_consistency_cbo_enable_gk",
              campaign_group_id: a != null ? String(a) : "null",
              objective: t != null ? t : "null",
              optimization_goal:
                e.length > 0
                  ? e
                      .map(function (e) {
                        var t;
                        return (t = e.optimization_goal) != null ? t : "null";
                      })
                      .join(",")
                  : "null",
              budget_mode: l != null ? l : "unknown",
              computed_budget: String(b),
              has_active_saved_budget: String(c),
              active_budget_sum: String(h),
              active_adset_count: String(
                e.filter(function (e) {
                  return r("adsCampaignIsCampaignActive")(e);
                }).length,
              ),
              uses_default_fallback: String(C),
              did_expose: String(m),
              is_enabled: String(d),
            },
          };
        }),
        b
      );
    }
    function s(e, t, n, r) {
      var a,
        i,
        l,
        s =
          t === "lifetime"
            ? (a = e.lifetime_budget) != null
              ? a
              : o("AdsMessagesCampaignBudgetPluginEndDateCommon")
                  .DEFAULT_LIFETIME_BUDGET
            : (i = e.daily_budget) != null
              ? i
              : o("AdsMessagesCampaignBudgetPluginEndDateCommon")
                  .DEFAULT_DAILY_BUDGET;
      if (!n || t !== "lifetime") return s;
      var u =
        ((l = e.daily_budget) != null
          ? l
          : o("AdsMessagesCampaignBudgetPluginEndDateCommon")
              .DEFAULT_DAILY_BUDGET) * 7;
      return r(s, u) ? s : u;
    }
    function u(e) {
      var t = e
          .filter(function (e) {
            return r("adsCampaignIsCampaignPaused")(e);
          })
          .map(function (e) {
            var t;
            return +((t = e.lifetime_spent) != null ? t : 0);
          })
          .reduce(function (e, t) {
            return t + e;
          }, 0),
        n = e
          .filter(function (e) {
            return r("adsCampaignIsCampaignDeleted")(e);
          })
          .map(function (e) {
            var t;
            return +((t = e.lifetime_spent) != null ? t : 0);
          })
          .reduce(function (e, t) {
            return t + e;
          }, 0);
      return Math.floor(
        t * r("AdsCampaignBudgetConstants.experimental").CURRENT_SPEND_COEF + n,
      );
    }
    l.default = e;
  },
  98,
);
