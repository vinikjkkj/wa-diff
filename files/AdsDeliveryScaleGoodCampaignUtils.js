__d(
  "AdsDeliveryScaleGoodCampaignUtils",
  [
    "fbt",
    "AdsAPIOptimizationGoals",
    "AdsCurrencyFormatter",
    "AdsDeliveryMidFlightScaleGoodCampaignHoverCardConstants",
    "AdsDeliveryScaleGoodCampaignProductionVersions",
    "AdsDeliveryScaleGoodCampaignRawDataUtils",
    "AdsObjectTypes",
    "AdsOptimizationGoalStrings",
    "DateTime",
    "adsGetObjectiveName",
    "err",
    "isStringNullOrEmpty",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t, n) {
      var r = o(
        "AdsDeliveryScaleGoodCampaignRawDataUtils",
      ).extractGoodCampaignRawDataListFromRec(e);
      return (
        n.every(function (e) {
          return r.some(function (t) {
            return t.campaignID === e;
          });
        }) &&
        t.every(function (e) {
          return r.some(function (t) {
            return t.campaignGroupID === e;
          });
        })
      );
    }
    function u(e, t, n) {
      var a,
        i =
          (a = o(
            "AdsDeliveryScaleGoodCampaignRawDataUtils",
          ).extractGoodCampaignRawDataListFromRec(e, n)) != null
            ? a
            : [],
        l = {};
      return (
        t.forEach(function (e) {
          var t = i.find(function (t) {
              return [t.campaignID, t.campaignGroupID].includes(e);
            }),
            n =
              (t == null ? void 0 : t.campaignGroupID) === e
                ? r("AdsObjectTypes").CAMPAIGN_GROUP
                : r("AdsObjectTypes").CAMPAIGN;
          l[e] = n;
        }),
        l
      );
    }
    function c(e) {
      return (e == null ? void 0 : e.isOneToNACB) === !0 ||
        (e == null ? void 0 : e.hasCTA) !== !0 ||
        W(e == null ? void 0 : e.budgetRecommendationOptions)
        ? null
        : k(e == null ? void 0 : e.liveDailyBudget)
          ? {
              type: "daily",
              value: m(
                e == null ? void 0 : e.liveDailyBudget,
                e == null ? void 0 : e.budgetRecommendationOptions,
              ),
            }
          : {
              type: "lifetime",
              value: m(
                e == null ? void 0 : e.liveLifetimeBudget,
                e == null ? void 0 : e.budgetRecommendationOptions,
              ),
            };
    }
    function d(e) {
      var t = ((e == null ? void 0 : e.goodCampaigns) || []).filter(
        function (e) {
          return e.hasCTA && !W(e.budgetRecommendationOptions);
        },
      );
      if (t.length === 1) {
        var n = t[0];
        return k(n.liveDailyBudget)
          ? {
              type: "daily",
              value: m(n.liveDailyBudget, n.budgetRecommendationOptions),
            }
          : {
              type: "lifetime",
              value: m(n.liveLifetimeBudget, n.budgetRecommendationOptions),
            };
      }
      return null;
    }
    function m(e, t) {
      if (e == null) return null;
      var n = (t != null ? t : []).find(function (e) {
        return e.isRecommended;
      });
      if (n == null) return null;
      var r = n.additionalBudgetPercent;
      return e * r;
    }
    function p(e, t, n) {
      var r = m(t, n);
      return r == null
        ? null
        : o("AdsCurrencyFormatter").formatCurrencyFullFormat(e, r, !1, !0);
    }
    function _(e) {
      var t = g(e);
      return t == null ? null : B(t);
    }
    function f(e) {
      var t = ((e == null ? void 0 : e.goodCampaigns) || []).filter(
          function (e) {
            return e.hasCTA && !W(e.budgetRecommendationOptions);
          },
        ),
        n = t
          .map(function (e) {
            return g(e.budgetRecommendationOptions);
          })
          .filter(Boolean);
      return n.length === 0
        ? null
        : n.reduce(function (e, t) {
            return e + t;
          }, 0) / n.length;
    }
    function g(e) {
      var t = (e != null ? e : []).find(function (e) {
        return e.isRecommended;
      });
      return t == null ? void 0 : t.estimatedConvLift;
    }
    function h(e) {
      var t;
      return o("AdsOptimizationGoalStrings").getResultTypeString(
        (t = e == null ? void 0 : e.optimizationGoal) != null
          ? t
          : r("AdsAPIOptimizationGoals").NONE,
        "plural",
        e == null ? void 0 : e.optimizationEvent,
        !1,
      );
    }
    function y(e) {
      if ((e == null ? void 0 : e.isOneToNACB) === !0) {
        var t;
        return r("adsGetObjectiveName")(
          (t = e == null ? void 0 : e.objective) != null ? t : "conversions",
        );
      }
      var n = new Set(
        ((e == null ? void 0 : e.goodCampaigns) || [])
          .filter(function (e) {
            return e.hasCTA;
          })
          .map(function (e) {
            var t;
            return o("AdsOptimizationGoalStrings").getResultTypeString(
              (t = e.optimizationGoal) != null
                ? t
                : r("AdsAPIOptimizationGoals").NONE,
              "plural",
              e.optimizationEvent,
              !1,
            );
          }),
      );
      return n.size === 1
        ? Array.from(n)[0]
        : r("adsGetObjectiveName")("conversions");
    }
    function C(e, t, n, r) {
      if (n <= 0 || r <= 0) return { lowerBound: null, upperBound: null };
      for (
        var a = null,
          i = null,
          l = t.sort(function (e, t) {
            return e.additionalBudgetPercent - t.additionalBudgetPercent;
          }),
          s = 0;
        s < l.length;
        s++
      ) {
        var u = l[s],
          c = u.additionalBudgetPercent,
          d = u.additionalConvPercent,
          m =
            o("AdsCurrencyFormatter").formatCurrencyFullFormat(
              e,
              c * n,
              !1,
              !0,
            ) ===
            o("AdsCurrencyFormatter").formatCurrencyFullFormat(e, r, !1, !0);
        if (m) {
          ((a = d), (i = d));
          break;
        } else if (c * n > r) {
          i = d;
          break;
        } else a = d;
      }
      return { lowerBound: a, upperBound: i };
    }
    function b(e, t) {
      if (t <= 0) return { lowerBound: null, upperBound: null };
      for (
        var n = null,
          r = null,
          o = e
            .filter(function (e) {
              return e.additionalDurationInDays > 0;
            })
            .sort(function (e, t) {
              return e.additionalDurationInDays - t.additionalDurationInDays;
            }),
          a = 0;
        a < o.length;
        a++
      ) {
        var i = o[a],
          l = i.additionalDurationInDays,
          s = i.estimated_conv_lift;
        if (l === t) {
          ((n = s), (r = s));
          break;
        } else if (l > t) {
          r = s;
          break;
        } else n = s;
      }
      return { lowerBound: n, upperBound: r };
    }
    function v(e) {
      var t = e.ofsLiftRange;
      return t == null
        ? null
        : { lower: Math.max(B(t.lower), 0), upper: Math.max(B(t.upper), 0) };
    }
    function S(e, t) {
      if (t <= 0) return null;
      var n = e.find(function (e) {
        return e.additionalDurationInDays === t;
      });
      return n != null ? v(n) : null;
    }
    function R(e, t) {
      var n = e.filter(function (e) {
        return e.additionalDurationInDays > 0;
      });
      return n.length === 0
        ? null
        : n.reduce(function (e, n) {
            return Math.abs(n.additionalDurationInDays - t) <
              Math.abs(e.additionalDurationInDays - t)
              ? n
              : e;
          });
    }
    function L(e) {
      return e == null || e === "0" ? null : parseInt(e, 10);
    }
    function E(e) {
      return e == null || e === 0 ? null : e;
    }
    function k(e) {
      return e != null && e > 0;
    }
    function I(e, t) {
      var n = k(e);
      return { isDailyBudget: n, budget: n ? e : t };
    }
    function T(e, t, n) {
      return {
        startTime: r("isStringNullOrEmpty")(e)
          ? null
          : r("DateTime").fromISOString(e, n),
        endTime: r("isStringNullOrEmpty")(t)
          ? null
          : r("DateTime").fromISOString(t, n),
      };
    }
    function D(e, t) {
      var n = e.dailyBudget,
        o = e.lifetimeBudget,
        a = t.liveDailyBudget,
        i = t.liveLifetimeBudget;
      return k(n) && k(a)
        ? r("nullthrows")(a) <= n
        : k(o) && k(i)
          ? r("nullthrows")(i) <= o
          : !1;
    }
    function x(e, t, n) {
      return e === r("AdsObjectTypes").CAMPAIGN_GROUP
        ? ((n == null ? void 0 : n.goodCampaigns) || []).some(function (e) {
            return e.hasCTA;
          })
        : e === r("AdsObjectTypes").CAMPAIGN
          ? (t == null ? void 0 : t.hasCTA) === !0
          : !1;
    }
    function $(e, t, n) {
      var o;
      if (e === r("AdsObjectTypes").CAMPAIGN)
        return (t == null ? void 0 : t.isCTX) === !0;
      if ((n == null ? void 0 : n.isOneToNACB) === !0) return !1;
      var a = (
        (o = n == null ? void 0 : n.goodCampaigns) != null ? o : []
      ).filter(function (e) {
        return e.hasCTA;
      });
      return a.length === 0
        ? !1
        : a.every(function (e) {
            return e.isCTX === !0;
          });
    }
    function P(e) {
      var t = new Map(),
        n = new Map();
      e.forEach(function (e) {
        var r,
          o = e.campaignID,
          a = e.version,
          i = (r = t.get(o)) != null ? r : new Set();
        (i.add(a), t.set(o, i));
        var l = n.get(o);
        (l == null || M(a) < M(l)) && n.set(o, a);
      });
      var r = e.filter(function (e) {
        var t,
          r = e.campaignID,
          o = e.version,
          a = (t = n.get(r)) != null ? t : "v1";
        return o === a;
      });
      return { dedupedRawDataArray: r, goodCampaignIDToVersionsMap: t };
    }
    function N(e, t, n) {
      var a = { showProminentColorForHasCTATag: !1, showTag: !1 },
        i = o(
          "AdsDeliveryScaleGoodCampaignProductionVersions",
        ).getProductionVersions();
      if (e === r("AdsObjectTypes").CAMPAIGN) {
        if (t == null || t.isOneToNACB) return a;
        var l = t.versions,
          s = l.some(function (e) {
            return i.includes(e);
          }),
          u = l.length > 0 && !s;
        return w(u, s, t.hasCTA);
      }
      if (e === r("AdsObjectTypes").CAMPAIGN_GROUP) {
        if (n == null) return a;
        var c = !1,
          d = !1,
          m = !1,
          p = !1;
        return (
          n.goodCampaigns.forEach(function (e) {
            var t = e.hasCTA,
              n = e.isCTX,
              r = e.versions;
            ((c =
              c ||
              (r.length > 0 &&
                r.every(function (e) {
                  return !i.includes(e);
                }))),
              (d =
                d ||
                r.some(function (e) {
                  return i.includes(e);
                })),
              (m = m || t),
              (p = p || n));
          }),
          w(c, d, m)
        );
      }
      return a;
    }
    function M(e) {
      switch (e) {
        case "v1":
          return 1;
        case "v2":
          return 2;
        case "v3":
          return 3;
        default:
          throw r("err")("unsupported SGC eligibility version!");
      }
    }
    function w(e, t, n) {
      return e
        ? { showProminentColorForHasCTATag: !0, showTag: !0 }
        : n
          ? { showProminentColorForHasCTATag: !0, showTag: t }
          : { showProminentColorForHasCTATag: !1, showTag: t };
    }
    function A(e, t, n) {
      if (e == null || t == null) return !1;
      var r = e.goodCampaignDataMap,
        o = e.goodCampaignGroupDataMap;
      if (n) {
        var a = r.get(t);
        return a != null && !a.isOneToNACB;
      }
      return o.has(t);
    }
    function F(e, t) {
      return (t === void 0 && (t = !1), t ? !1 : e !== "TAIL");
    }
    function O(e) {
      switch (e) {
        case "guidance_hub_v3":
        case "account_overview":
          return "start_your_day";
        case "performance_summary":
          return "performance_summary";
        default:
          return "ads_manager_table";
      }
    }
    function B(e) {
      return Math.round(e * 100);
    }
    function W(e) {
      return e == null || e.length === 0;
    }
    function q(e, t, n, r, a, i) {
      i === void 0 && (i = !1);
      var l = null,
        u = H(t, a),
        m = u.length,
        p = V(t, r, a),
        _ = U(p, t);
      if (i)
        if (t === !0) {
          var f,
            g = I(
              r == null ? void 0 : r.liveDailyBudget,
              r == null ? void 0 : r.liveLifetimeBudget,
            ),
            h =
              g.budget != null
                ? o("AdsCurrencyFormatter").formatCurrencyFullFormat(
                    e,
                    g.budget,
                    !1,
                    !0,
                  )
                : null,
            y = g.isDailyBudget ? "daily" : "lifetime";
          l = o(
            "AdsDeliveryMidFlightScaleGoodCampaignHoverCardConstants",
          ).getNewExperienceCampaignTabActionText(
            h,
            y,
            (f = r == null ? void 0 : r.isCBO) != null ? f : !1,
          );
        } else {
          var C,
            b = null,
            v = null;
          if (m === 1 || (a == null ? void 0 : a.isOneToNACB) === !0) {
            var S = u[0];
            if (S != null) {
              var R = I(S.liveDailyBudget, S.liveLifetimeBudget);
              ((b =
                R.budget != null
                  ? o("AdsCurrencyFormatter").formatCurrencyFullFormat(
                      e,
                      R.budget,
                      !1,
                      !0,
                    )
                  : null),
                (v = R.isDailyBudget ? "daily" : "lifetime"));
            }
          }
          l = o(
            "AdsDeliveryMidFlightScaleGoodCampaignHoverCardConstants",
          ).getNewExperienceCampaignGroupTabActionText(
            b,
            v,
            (C = a == null ? void 0 : a.isCBO) != null ? C : !1,
            m,
          );
        }
      else if (t === !0) {
        var L,
          E = c(r),
          k =
            (E == null ? void 0 : E.value) != null
              ? o("AdsCurrencyFormatter").formatCurrencyFullFormat(
                  e,
                  E == null ? void 0 : E.value,
                  !1,
                  !0,
                )
              : null;
        l = o(
          "AdsDeliveryMidFlightScaleGoodCampaignHoverCardConstants",
        ).getCampaignTabActionText(
          k,
          E == null ? void 0 : E.type,
          (L = r == null ? void 0 : r.isCBO) != null ? L : !1,
        );
      } else {
        var T,
          D = d(a),
          x =
            (D == null ? void 0 : D.value) != null
              ? o("AdsCurrencyFormatter").formatCurrencyFullFormat(
                  e,
                  D == null ? void 0 : D.value,
                  !1,
                  !0,
                )
              : null;
        l = o(
          "AdsDeliveryMidFlightScaleGoodCampaignHoverCardConstants",
        ).getCampaignGroupTabActionText(
          x,
          D == null ? void 0 : D.type,
          (T = a == null ? void 0 : a.isCBO) != null ? T : !1,
          m,
        );
      }
      var $ = F(n);
      return (
        $
          ? (l = s._(/*BTDS*/ "", [
              s._param("action text", l),
              s._param(
                "cpr disclaimer text",
                o("AdsDeliveryMidFlightScaleGoodCampaignHoverCardConstants")
                  .MODEL_PREDICTION_COST_PER_RESULT_DISCLAIMER,
              ),
              s._param("learning phase text", _),
            ]))
          : (l = s._(/*BTDS*/ "", [
              s._param("action text", l),
              s._param(
                "cpr disclaimer text",
                o("AdsDeliveryMidFlightScaleGoodCampaignHoverCardConstants")
                  .MODEL_PREDICTION_COST_PER_RESULT_DISCLAIMER,
              ),
            ])),
        l
      );
    }
    function U(e, t) {
      return !e || t
        ? o("AdsDeliveryMidFlightScaleGoodCampaignHoverCardConstants")
            .NOT_REENTER_LEARNING_PHASE_CAMPAIGNS
        : o("AdsDeliveryMidFlightScaleGoodCampaignHoverCardConstants")
            .NOT_REENTER_LEARNING_PHASE_CAMPAIGN_GROUPS;
    }
    function V(e, t, n) {
      return !!(e ? t != null && t.isCBO : n != null && n.isCBO);
    }
    function H(e, t) {
      var n;
      return e
        ? []
        : (n =
              t == null
                ? void 0
                : t.goodCampaigns.filter(function (e) {
                    return e.hasCTA;
                  })) != null
          ? n
          : [];
    }
    ((l.extractGoodCampaignRawDataListFromRec = o(
      "AdsDeliveryScaleGoodCampaignRawDataUtils",
    ).extractGoodCampaignRawDataListFromRec),
      (l.isValidAccountStrengthResolutionFlowForScaleGoodCampaign = e),
      (l.getAdObjectIDToLevelMapFromRec = u),
      (l.getRecBudgetForGoodCampaign = c),
      (l.getRecBudgetForGoodCampaignGroup = d),
      (l.getFormattedAdditionalBudget = p),
      (l.getEstimatedConvLiftPercent = _),
      (l.getLiftEstimationForGoodCampaignGroup = f),
      (l.getOutcomeTypeForGoodCampaign = h),
      (l.getOutcomeTypeForGoodCampaignGroup = y),
      (l.getDynamicLiftEstimation = C),
      (l.getDynamicDurationLiftEstimation = b),
      (l.getDurationOptionLiftPercentRange = v),
      (l.getDurationLiftPercentRangeForDays = S),
      (l.getNearestDurationOption = R),
      (l.convertBudgetStringToNumber = L),
      (l.convertBudgetNumberToNullIfZero = E),
      (l.isValidBudgetNumber = k),
      (l.getFormattedBudget = I),
      (l.getFormattedDuration = T),
      (l.getHasCTAForGoodCampaign = D),
      (l.hasCTAForGoodCampaignOrCampaignGroup = x),
      (l.isCTXGoodCampainOrCampaignGroup = $),
      (l.getDedupedGoodCampaignRawDataArrayByVersion = P),
      (l.showGoodCampaignTag = N),
      (l.isAdObjectSGC = A),
      (l.shouldShowLearningPhaseTip = F),
      (l.getResolutionFlowChannelFromRecommendationSource = O),
      (l.formatPercentage = B),
      (l.getActionText = q),
      (l.getIsCBO = V),
      (l.getGoodCampaignsWithCTA = H));
  },
  226,
);
