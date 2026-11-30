__d(
  "AdsUEditorPreflightMidflightRecommendationsUtils",
  [
    "AdsCapigDualSetupCampaignEditHubGate",
    "AdsCurrencyFormatter",
    "AdsDeliveryColumnMFRsQEUtils",
    "AdsDeliveryScaleGoodCampaignUtils",
    "AdsObjectTypes",
    "AdsUEditorPreflightMidflightRecommendationsConstants",
    "AdsUEditorPreflightMidflightRecommendationsSGCUtils",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if (e == null) return null;
      var t = e.getValue(),
        n = t == null ? void 0 : t.recommendations;
      return n != null ? Array.from(n) : null;
    }
    function s(e, t, n, a) {
      if (t == null) return e;
      var i = t.campaignGroupSGCData,
        l = t.campaignSGCDataList,
        s = !1;
      if (i != null) {
        var u = i.goodCampaignGroupData;
        if (u != null) {
          var c = o(
              "AdsDeliveryScaleGoodCampaignUtils",
            ).hasCTAForGoodCampaignOrCampaignGroup(
              r("AdsObjectTypes").CAMPAIGN_GROUP,
              null,
              u,
            ),
            d = o("AdsDeliveryScaleGoodCampaignUtils").getIsCBO(!1, null, u),
            m = o(
              "AdsUEditorPreflightMidflightRecommendationsSGCUtils",
            ).isSGCRecommendationApplied(n, u);
          s = c && d && !m;
        }
      }
      var p = !1;
      if (l != null && l.length > 0 && a != null)
        for (var _ of l) {
          var f = _.campaignID,
            g = _.goodCampaignData;
          if (g != null) {
            var h = o(
                "AdsDeliveryScaleGoodCampaignUtils",
              ).hasCTAForGoodCampaignOrCampaignGroup(
                r("AdsObjectTypes").CAMPAIGN,
                g,
                null,
              ),
              y = o(
                "AdsUEditorPreflightMidflightRecommendationsSGCUtils",
              ).isSGCRecommendationAppliedForCampaign(a, g, f);
            if (h && !y) {
              p = !0;
              break;
            }
          }
        }
      return !s && !p
        ? e.filter(function (e) {
            return e.recommendation_type !== "scale_good_campaign";
          })
        : e;
    }
    function u(e, t, n, r, a) {
      return e
        .filter(function (e) {
          return c(e) || !m(e, t);
        })
        .filter(function (e) {
          return p(e, n, r, a);
        })
        .filter(function (e) {
          return o(
            "AdsUEditorPreflightMidflightRecommendationsConstants",
          ).DELIVERY_DEPENDENT_RECOMMENDATIONS_TO_SHOW_ON_PFR_HUB.includes(
            y(e.recommendation_type),
          );
        })
        .filter(function (e) {
          return (
            !c(e) ||
            o(
              "AdsCapigDualSetupCampaignEditHubGate",
            ).isCapigDualSetupCampaignEditRecommendationInHub(d(e))
          );
        });
    }
    function c(e) {
      return e.recommendation_type === "capi_event_coverage";
    }
    function d(e) {
      var t,
        n = (t = e.extra_data) == null ? void 0 : t.capi_event_coverage;
      return n == null
        ? null
        : {
            businessId: n.business_id,
            canOnboardAccountPixel: n.can_onboard_account_pixel_dual_setup,
            isAccountOwnedPixel: n.is_account_owned_pixel,
            isCapigDualSetupEligible: n.is_capig_dual_setup_eligible,
            pixelId: n.pixel_id,
          };
    }
    function m(e, t) {
      var n = o(
        "AdsDeliveryColumnMFRsQEUtils",
      ).getExperimentalExcludedRecommendations(t, [e]);
      return n.includes(e.recommendation_type);
    }
    function p(e, t, n, r) {
      var o = e.ad_object_ids;
      return o == null
        ? !1
        : o.some(function (e) {
            return (
              t.some(function (t) {
                return t.id === e;
              }) ||
              n.some(function (t) {
                return t.id === e;
              }) ||
              r.some(function (t) {
                return t.id === e;
              })
            );
          });
    }
    function _(e, t, n, r) {
      var o = null,
        a = e
          .map(function (e) {
            if (e.recommendation_type === "budget_limited") {
              var a = v(t, n, r, e),
                i = a.budgetLimitedMapping,
                l = a.recommendation;
              return (i != null && (o = i), l);
            }
            return e;
          })
          .filter(Boolean);
      return { processedRecommendations: a, updatedBudgetLimitedMapping: o };
    }
    function f(e) {
      return e.slice().sort(function (e, t) {
        var n,
          r,
          o = (n = e.scoreLiftData) == null ? void 0 : n.recLift,
          a = (r = t.scoreLiftData) == null ? void 0 : r.recLift;
        return o != null && a != null ? a - o : 0;
      });
    }
    function g(e, t, n, r, o, a, i, l, c) {
      var d = s(t, e, i, l),
        m = new Map();
      d.forEach(function (e) {
        var t = e.recommendation_type;
        if (t != null) {
          var n, r;
          m.set(
            t,
            (n = (r = e.scoreLiftData) == null ? void 0 : r.recLift) != null
              ? n
              : 0,
          );
        }
      });
      var p = u(d, n, r, o, a),
        g = _(p, i, l, c),
        h = g.processedRecommendations,
        y = g.updatedBudgetLimitedMapping,
        C = f(h);
      return {
        allEligibleMFRs: p,
        sortedAndFilteredMidflightRecsForPFRHub: C,
        updatedBudgetLimitedMapping: y,
        recommendationTypeToL4ScoreMap: m,
      };
    }
    var h = function (t, n, r, a, i, l, s, u, c, m) {
      var e = new Map(t);
      r.forEach(function (t) {
        var n = y(t.recommendation_type),
          r = Array.from(t.ad_object_ids);
        if (n === "scale_good_campaign") {
          var o,
            a,
            l,
            s,
            u =
              (o =
                (a = t.campaign_group_ids) == null || (a = a.nodes) == null
                  ? void 0
                  : a
                      .map(function (e) {
                        return e == null ? void 0 : e.id;
                      })
                      .filter(Boolean)) != null
                ? o
                : [],
            c =
              (l =
                (s = t.ad_object_ids) == null
                  ? void 0
                  : s.filter(function (e) {
                      var t;
                      return (t = m == null ? void 0 : m.includes(e)) != null
                        ? t
                        : !1;
                    })) != null
                ? l
                : [];
          r = [i].concat(u, c);
        }
        n != null && e.set(n, r);
      });
      var p = new Map(n);
      return (
        r.forEach(function (e) {
          var t,
            n =
              a != null
                ? a
                : e == null ||
                    (t = e.extra_data) == null ||
                    (t = t.budget_limited) == null
                  ? void 0
                  : t.budget_limited_mapping,
            r = y(e.recommendation_type);
          if (r != null) {
            if (r === "scale_good_campaign") {
              var _ = o(
                  "AdsUEditorPreflightMidflightRecommendationsSGCUtils",
                ).buildGoodCampaignGroupDataFromRecommendation(e, i, l),
                f = o(
                  "AdsUEditorPreflightMidflightRecommendationsSGCUtils",
                ).calculateSGCBudgetData(_, l),
                g = [],
                h = [];
              if (
                (m != null &&
                  c != null &&
                  m.forEach(function (t) {
                    var n = o(
                      "AdsUEditorPreflightMidflightRecommendationsSGCUtils",
                    ).buildGoodCampaignDataFromRecommendation(e, t, c);
                    if (n != null) {
                      g.push(n);
                      var r = o(
                        "AdsUEditorPreflightMidflightRecommendationsSGCUtils",
                      ).calculateSGCBudgetDataForCampaign(n, c, t);
                      r != null &&
                        h.push({
                          totalRecommendedBudget: r.totalRecommendedBudget,
                          budgetType: r.budgetTypeEnum,
                          campaignID: t,
                        });
                    }
                  }),
                f != null || g.length > 0)
              ) {
                var C = {
                  extra_data: [].concat(
                    f != null
                      ? [
                          {
                            totalRecommendedBudget: f.totalRecommendedBudget,
                            budgetType: f.budgetTypeEnum,
                          },
                        ]
                      : [],
                    h,
                  ),
                  currency: s,
                  goodCampaignGroupData: _,
                  goodCampaignDataList: g.length > 0 ? g : null,
                  segment: u,
                };
                p.set(r, C);
              }
            }
            if (
              (r === "budget_limited" &&
                n != null &&
                p.set(r, { budgetLimitedMapping: n }),
              r === "capi_event_coverage")
            ) {
              var b = d(e);
              b != null && p.set(r, b);
            }
          }
        }),
        {
          guidanceWithMFRPluginKeyToEligibleAdObjectIDsMap: e,
          guidanceWithMFRPluginKeyToGuidanceExtraDataMap: p,
        }
      );
    };
    function y(e) {
      switch (e) {
        case "scale_good_campaign":
          return "scale_good_campaign";
        case "creative_fatigue":
          return "creative_fatigue";
        case "budget_limited":
          return "budget_limited";
        case "creative_limited":
          return "delivery_dependent_creative_limited";
        case "capi_event_coverage":
          return "capi_event_coverage";
        default:
          return null;
      }
    }
    function C(e) {
      switch (e) {
        case "delivery_dependent_creative_limited":
          return "creative_limited";
        default:
          return e;
      }
    }
    function b(e, t, n) {
      if (t == null || n == null) return !1;
      var r = o("AdsCurrencyFormatter").formatCurrencyNoSymbol(
          e != null ? e : "",
          parseFloat(String(t)),
        ),
        a = o("AdsCurrencyFormatter").formatCurrencyNoSymbol(
          e != null ? e : "",
          n,
        ),
        i = parseFloat(r),
        l = parseFloat(a);
      return isNaN(i) || isNaN(l) ? !1 : i - l >= 1;
    }
    function v(e, t, n, r) {
      var o;
      if (r == null)
        return { recommendation: null, budgetLimitedMapping: null };
      var a =
        (o = r.extra_data) == null || (o = o.budget_limited) == null
          ? void 0
          : o.budget_limited_mapping;
      if (a == null)
        return { recommendation: null, budgetLimitedMapping: null };
      var i =
          (e == null
            ? void 0
            : e.some(function (e) {
                return (
                  (e == null ? void 0 : e.budget_strategy) ===
                  "CAMPAIGN_FLEX_BUDGET"
                );
              })) === !0,
        l = a
          .map(function (r) {
            var o,
              a,
              l,
              s = r.campaign_group_id,
              u = r.campaign_id,
              c = i === !0 ? !1 : (o = r.is_acb) != null ? o : !1,
              d = i === !0 ? babelHelpers.extends({}, r, { is_acb: !1 }) : r;
            if (c) {
              var m,
                p,
                _ =
                  e == null
                    ? void 0
                    : e.find(function (e) {
                        return (e == null ? void 0 : e.ad_object_id) === s;
                      });
              if (
                b(
                  n,
                  _ == null ? void 0 : _.daily_budget,
                  _ == null || (m = _.published_object) == null
                    ? void 0
                    : m.override_daily_budget,
                ) ||
                b(
                  n,
                  _ == null ? void 0 : _.lifetime_budget,
                  _ == null || (p = _.published_object) == null
                    ? void 0
                    : p.override_lifetime_budget,
                )
              )
                return null;
            }
            var f =
              t == null
                ? void 0
                : t.find(function (e) {
                    return (e == null ? void 0 : e.ad_object_id) === u;
                  });
            return b(
              n,
              f == null ? void 0 : f.daily_budget,
              f == null || (a = f.published_object) == null
                ? void 0
                : a.override_daily_budget,
            ) ||
              b(
                n,
                f == null ? void 0 : f.lifetime_budget,
                f == null || (l = f.published_object) == null
                  ? void 0
                  : l.override_lifetime_budget,
              )
              ? null
              : d;
          })
          .filter(Boolean);
      return l.length === 0
        ? { recommendation: null, budgetLimitedMapping: null }
        : {
            recommendation: babelHelpers.extends({}, r, {
              ad_object_ids: l.map(function (e) {
                var t;
                return (t = e.campaign_id) != null ? t : "";
              }),
            }),
            budgetLimitedMapping: l,
          };
    }
    function S(t, n, r, a, i, l, s, u, c) {
      var d = e(t);
      if (d == null)
        return {
          allEligibleMFRs: [],
          campaignGroupSGCData: null,
          recommendationTypeToL4ScoreMap: new Map(),
          recommendationTypeToFeedbackServiceDataMap: new Map(),
          sortedAndFilteredMidflightRecsForPFRHub: [],
          updatedBudgetLimitedMapping: null,
        };
      var m = new Map();
      d.forEach(function (e) {
        e.feedback_service_data != null &&
          e.feedback_service_data.length > 0 &&
          m.set(e.recommendation_type, e.feedback_service_data);
      });
      var p = d.find(function (e) {
          return e.recommendation_type === "scale_good_campaign";
        }),
        _ =
          p != null
            ? o(
                "AdsUEditorPreflightMidflightRecommendationsSGCUtils",
              ).buildGoodCampaignGroupDataFromRecommendation(p, l, s)
            : null,
        f = p != null ? { goodCampaignGroupData: _, rec: p } : null,
        h =
          p != null && u != null
            ? u
                .map(function (e) {
                  if ((e == null ? void 0 : e.ad_object_id) == null)
                    return null;
                  var t = e.ad_object_id,
                    n = o(
                      "AdsUEditorPreflightMidflightRecommendationsSGCUtils",
                    ).buildGoodCampaignDataFromRecommendation(p, t, u);
                  return n == null
                    ? null
                    : { campaignID: t, goodCampaignData: n, rec: p };
                })
                .filter(Boolean)
            : null,
        y =
          f != null || (h != null && h.length > 0)
            ? { campaignGroupSGCData: f, campaignSGCDataList: h }
            : null,
        C = g(y, d, n, r, a, i, s, u, c),
        b = C.allEligibleMFRs,
        v = C.recommendationTypeToL4ScoreMap,
        S = C.sortedAndFilteredMidflightRecsForPFRHub,
        R = C.updatedBudgetLimitedMapping,
        L = b.find(function (e) {
          return e.recommendation_type === "scale_good_campaign";
        }),
        E = L != null ? f : null;
      return {
        allEligibleMFRs: b,
        campaignGroupSGCData: E,
        sortedAndFilteredMidflightRecsForPFRHub: S,
        updatedBudgetLimitedMapping: R,
        recommendationTypeToL4ScoreMap: v,
        recommendationTypeToFeedbackServiceDataMap: m,
      };
    }
    function R(e, t, n, o) {
      var a, i;
      if (e.key !== "budget_limited") return null;
      var l =
          (a =
            (i = n.get("budget_limited")) == null
              ? void 0
              : i.budgetLimitedMapping) != null
            ? a
            : [],
        s = new Map(
          l.map(function (e) {
            return [e.campaign_id, e];
          }),
        ),
        u = new Set();
      for (var c of t) {
        var d = s.get(c.id);
        if (!d) return null;
        r("isTruthy")(d.is_acb)
          ? o("campaign").forEach(function (e) {
              u.add(e);
            })
          : u.add(c);
      }
      var m = Array.from(u);
      return {
        newEligibleAdObjectIDs: m.map(function (e) {
          return e.id;
        }),
        newEligibleAdObjectSpecs: m,
      };
    }
    function L(e) {
      return e === r("AdsObjectTypes").CAMPAIGN_GROUP
        ? "campaign"
        : e === r("AdsObjectTypes").CAMPAIGN
          ? "ad_set"
          : e === r("AdsObjectTypes").ADGROUP
            ? "ad"
            : "campaign";
    }
    function E(e, t) {
      var n = t.find(function (t) {
        return t.id === e;
      });
      return n == null ? null : L(n.objectType);
    }
    function k(e) {
      if (e == null) return !1;
      switch (e) {
        case "budget_limited":
        case "creative_fatigue":
        case "creative_limited":
          return !0;
        default:
          return !1;
      }
    }
    function I(e, t, n, r) {
      var o,
        a = (o = t.get(e.key)) != null ? o : [],
        i = r(e.getAdObjectLevel()).filter(function (e) {
          return a.includes(e.id);
        });
      if (e.key === "scale_good_campaign") {
        var l = n.get("scale_good_campaign"),
          s = l == null ? void 0 : l.goodCampaignDataList;
        if (s != null && s.length > 0) {
          var u = r("ad_set").filter(function (e) {
            return a.includes(e.id);
          });
          u.length > 0 && (i = u);
        } else if (i.length === 0) {
          var c = r("ad_set").filter(function (e) {
            return a.includes(e.id);
          });
          c.length > 0 && (i = c);
        }
      }
      var d = R(e, i, n, r),
        m = d ? d.newEligibleAdObjectIDs : a,
        p = d ? d.newEligibleAdObjectSpecs : i;
      return { eligibleAdObjectIDs: m, eligibleAdObjectSpecs: p };
    }
    function T(e, t, n, r, o) {
      return e.filter(function (e) {
        if (e.recommendationTypeForLogging === "scale_good_campaign") {
          var a = o.some(function (e) {
            return e.recommendation_type === "scale_good_campaign";
          });
          if (!a) return !1;
        }
        if (e.key === "budget_limited") {
          var i = I(e, t, n, r),
            l = i.eligibleAdObjectSpecs,
            s = l == null || l.length === 0;
          return !s;
        }
        return !0;
      });
    }
    function D(e) {
      if (e == null) return !1;
      switch (e) {
        case "advantage_plus_audience":
        case "advantage_plus_creative":
        case "automatic_placements":
        case "mixed_formats":
        case "advanced_campaign_budget":
        case "scale_good_campaign":
        case "capi_event_coverage":
          return !0;
        default:
          return !1;
      }
    }
    ((l.addMidflightRecommendationsToGuidanceMap = h),
      (l.mapPFRKeytoMFRKey = C),
      (l.getMidflightRecommendationDataForPFRHub = S),
      (l.getAdObjectLevelFromObjectType = L),
      (l.getAdObjectLevelToNavigateTo = E),
      (l.shouldUsePluginContent = k),
      (l.processPluginEligibleAdObjects = I),
      (l.filterOrganicallyAppliedPlugins = T),
      (l.shouldShowL4ScoreForGuidance = D));
  },
  98,
);
