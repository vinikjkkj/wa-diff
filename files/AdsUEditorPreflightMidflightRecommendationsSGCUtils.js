__d(
  "AdsUEditorPreflightMidflightRecommendationsSGCUtils",
  ["AdsDeliveryScaleGoodCampaignUtils", "adsCampaignGroupGetBudgetType"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return e == null ? void 0 : e.goodCampaignDataList;
    }
    function s(e, t, n) {
      var r, a;
      if (t == null || t.length === 0 || t[0] == null) return null;
      var i = t[0],
        l =
          i == null || (r = i.published_object) == null
            ? void 0
            : r.override_daily_budget,
        s =
          i == null || (a = i.published_object) == null
            ? void 0
            : a.override_lifetime_budget,
        u = null;
      if (
        (e === "lifetime" ? (u = s) : e === "daily" && (u = l),
        u == null || typeof u != "number")
      )
        return null;
      var c = o(
          "AdsDeliveryScaleGoodCampaignUtils",
        ).getRecBudgetForGoodCampaignGroup(n),
        d = (c == null ? void 0 : c.value) != null ? Math.round(c.value) : 0;
      return u + d;
    }
    function u(e, t) {
      if (e == null || e.length === 0 || e[0] == null) return !1;
      var n = e[0],
        o = n == null ? void 0 : n.daily_budget,
        a = n == null ? void 0 : n.lifetime_budget,
        i = r("adsCampaignGroupGetBudgetType")(o, a);
      if (i == null) return !1;
      var l = null;
      if (i === "daily") {
        var u = n.daily_budget;
        u != null && (l = parseFloat(u));
      } else i === "lifetime" && (l = n.lifetime_budget);
      if (l == null || isNaN(l)) return !1;
      var c = s(i, e, t);
      return c == null ? !1 : l >= c;
    }
    function c(e, t) {
      if (e == null || t == null || t.length === 0 || t[0] == null) return null;
      var n = t[0],
        o = n == null ? void 0 : n.daily_budget,
        a = n == null ? void 0 : n.lifetime_budget,
        i = r("adsCampaignGroupGetBudgetType")(o, a);
      if (i == null) return null;
      var l = s(i, t, e);
      return l == null
        ? null
        : { budgetTypeEnum: i, totalRecommendedBudget: l };
    }
    function d(e, t, n) {
      var r,
        o,
        a,
        i,
        l,
        s,
        u,
        c,
        d,
        m =
          (r = e.scale_good_campaign_extra_data) == null
            ? void 0
            : r.good_campaign_budget_mappings;
      if (m == null) return null;
      var p = m.find(function (e) {
        return e.campaign_group_id === t;
      });
      if (p == null) return null;
      var _ = null,
        f = null;
      if (n != null && n.length > 0 && n[0] != null) {
        var g,
          h,
          y = n[0],
          C =
            (g = y.published_object) == null ? void 0 : g.override_daily_budget;
        C != null && typeof C == "number" && (_ = C);
        var b =
          (h = y.published_object) == null
            ? void 0
            : h.override_lifetime_budget;
        b != null && typeof b == "number" && (f = b);
      }
      var v = _ != null && _ > 0 ? _ : null,
        S = f != null && f > 0 ? f : null,
        R = ((o = p.budget_recommendation_options) != null ? o : []).map(
          function (e) {
            var t, n, r;
            return {
              additionalBudgetPercent:
                (t = e.additional_budget_percent) != null ? t : 0,
              estimatedConvLift: (n = e.estimated_conv_lift) != null ? n : 0,
              isRecommended: (r = e.is_recommended) != null ? r : !1,
            };
          },
        ),
        L = {
          budgetRecommendationOptions: R,
          campaignGroupID: t,
          campaignID: (a = p.campaign_id) != null ? a : "",
          goodCampaignDuration: void 0,
          hasCTA: (i = p.has_cta) != null ? i : !1,
          isCBO: (l = p.is_acb) != null ? l : !1,
          isCTX: !1,
          isOneToNACB: (s = p.is_one_to_n_acb) != null ? s : !1,
          isWebToWA: !1,
          liveDailyBudget: v,
          liveLifetimeBudget: S,
          optimizationEvent: null,
          optimizationGoal: null,
          rank: (u = p.rank) != null ? u : 0,
          versions: p.version != null ? [p.version] : [],
        },
        E = {
          campaignGroupID: t,
          effectiveStatus: null,
          goodCampaigns: [L],
          isCBO: (c = p.is_acb) != null ? c : !1,
          isODAXCampaignGroup: null,
          isOneToNACB: (d = p.is_one_to_n_acb) != null ? d : !1,
          liveDailyBudget: v,
          liveLifetimeBudget: S,
          name: null,
          objective: null,
          smartPromotionType: null,
        };
      return E;
    }
    function m(e, t, n) {
      var r,
        o,
        a,
        i,
        l,
        s,
        u,
        c =
          (r = e.scale_good_campaign_extra_data) == null
            ? void 0
            : r.good_campaign_budget_mappings;
      if (c == null) return null;
      var d = c.find(function (e) {
        var n;
        return e.campaign_id === t && !((n = e.is_acb) != null && n);
      });
      if (d == null) return null;
      var m =
          n == null
            ? void 0
            : n.find(function (e) {
                return (e == null ? void 0 : e.ad_object_id) === t;
              }),
        p =
          m == null || (o = m.published_object) == null
            ? void 0
            : o.override_daily_budget,
        _ =
          m == null || (a = m.published_object) == null
            ? void 0
            : a.override_lifetime_budget,
        f = p != null && p > 0 ? p : null,
        g = _ != null && _ > 0 ? _ : null,
        h = ((i = d.budget_recommendation_options) != null ? i : []).map(
          function (e) {
            var t, n, r;
            return {
              additionalBudgetPercent:
                (t = e.additional_budget_percent) != null ? t : 0,
              estimatedConvLift: (n = e.estimated_conv_lift) != null ? n : 0,
              isRecommended: (r = e.is_recommended) != null ? r : !1,
            };
          },
        ),
        y = {
          budgetRecommendationOptions: h,
          campaignGroupID: (l = d.campaign_group_id) != null ? l : "",
          campaignID: t,
          goodCampaignDuration: void 0,
          hasCTA: (s = d.has_cta) != null ? s : !1,
          isCBO: !1,
          isCTX: !1,
          isOneToNACB: !1,
          isWebToWA: !1,
          liveDailyBudget: f,
          liveLifetimeBudget: g,
          optimizationEvent: null,
          optimizationGoal: null,
          rank: (u = d.rank) != null ? u : 0,
          versions: d.version != null ? [d.version] : [],
        };
      return y;
    }
    function p(e) {
      if (e == null) return null;
      var t = e.budgetRecommendationOptions.find(function (e) {
        return e.isRecommended;
      });
      if (t == null) return null;
      var n =
        e.liveDailyBudget != null && e.liveDailyBudget > 0
          ? e.liveDailyBudget
          : e.liveLifetimeBudget;
      if (n == null) return null;
      var r = t.additionalBudgetPercent,
        o = r * n;
      return { value: o };
    }
    function _(e, t, n, r) {
      var o, a;
      if (t == null || t.length === 0) return null;
      var i = t.find(function (e) {
        return (e == null ? void 0 : e.ad_object_id) === r;
      });
      if (i == null) return null;
      var l =
          (o = i.published_object) == null ? void 0 : o.override_daily_budget,
        s =
          (a = i.published_object) == null
            ? void 0
            : a.override_lifetime_budget,
        u = null;
      if ((e === "lifetime" ? (u = s) : e === "daily" && (u = l), u == null))
        return null;
      var c = p(n),
        d = (c == null ? void 0 : c.value) != null ? Math.round(c.value) : 0;
      return u + d;
    }
    function f(e, t, n) {
      if (e == null || e.length === 0 || t == null) return !1;
      var r = e.find(function (e) {
        return (e == null ? void 0 : e.ad_object_id) === n;
      });
      if (r == null) return !1;
      var o = r.daily_budget,
        a = r.lifetime_budget,
        i =
          o != null && o > 0 ? "daily" : a != null && a > 0 ? "lifetime" : null;
      if (i == null) return !1;
      var l = null;
      if (
        (i === "daily" ? (l = o) : i === "lifetime" && (l = a),
        l == null || isNaN(l))
      )
        return !1;
      var s = _(i, e, t, n);
      return s == null ? !1 : l >= s;
    }
    function g(e, t, n) {
      if (e == null || t == null || t.length === 0) return null;
      var r = t.find(function (e) {
        return (e == null ? void 0 : e.ad_object_id) === n;
      });
      if (r == null) return null;
      var o = r.daily_budget,
        a = r.lifetime_budget,
        i =
          o != null && o > 0 ? "daily" : a != null && a > 0 ? "lifetime" : null;
      if (i == null) return null;
      var l = _(i, t, e, n);
      return l == null
        ? null
        : { budgetTypeEnum: i, totalRecommendedBudget: l };
    }
    ((l.getGoodCampaignDataList = e),
      (l.isSGCRecommendationApplied = u),
      (l.calculateSGCBudgetData = c),
      (l.buildGoodCampaignGroupDataFromRecommendation = d),
      (l.buildGoodCampaignDataFromRecommendation = m),
      (l.isSGCRecommendationAppliedForCampaign = f),
      (l.calculateSGCBudgetDataForCampaign = g));
  },
  98,
);
