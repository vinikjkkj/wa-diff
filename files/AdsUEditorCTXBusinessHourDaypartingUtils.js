__d(
  "AdsUEditorCTXBusinessHourDaypartingUtils",
  [
    "fbt",
    "AdsAPICampaignGroupRecordUtils",
    "AdsAPICampaignRecordUtils",
    "AdsApiScheduleObjectFields",
    "AdsDayPartingInterval",
    "AdsOptimizationStrings",
    "AdsPageStore",
    "AdsUEditorCTXBusinessHourDaypartingUtilsQuery.graphql",
    "AdsUEditorCTXBusinessHourDaypartingUtils_page.graphql",
    "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
    "AdsUEditorCampaignDeliveryChangeCampaignScheduleAction",
    "AdsUEditorCampaignGroupToggleDayPartingAction",
    "AdsUEditorHostIDs",
    "DayPartingUtils",
    "FBLogger",
    "Promise",
    "RelayHooks",
    "adsCampaignGetBudgetMode",
    "getErrorSafe",
    "immutable",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d,
      m,
      p,
      _,
      f = [
        "sun_1_open",
        "mon_1_open",
        "tue_1_open",
        "wed_1_open",
        "thu_1_open",
        "fri_1_open",
        "sat_1_open",
      ],
      g = [
        "sun_1_close",
        "mon_1_close",
        "tue_1_close",
        "wed_1_close",
        "thu_1_close",
        "fri_1_close",
        "sat_1_close",
      ],
      h = [
        "sun_2_close",
        "mon_2_close",
        "tue_2_close",
        "wed_2_close",
        "thu_2_close",
        "fri_2_close",
        "sat_2_close",
      ],
      y = 8 * o("DayPartingUtils").MINUTES_IN_HOUR,
      C = 21 * o("DayPartingUtils").MINUTES_IN_HOUR,
      b = 22 * o("DayPartingUtils").MINUTES_IN_HOUR,
      v = 4,
      S = [
        ((c = {}),
        (c[(_ = o("AdsApiScheduleObjectFields")).START_MINUTE] = y),
        (c[_.END_MINUTE] = b),
        (c[_.DAYS] = [0, 6]),
        (c[_.TIMEZONE_TYPE] = "ADVERTISER"),
        c),
        ((d = {}),
        (d[_.START_MINUTE] = y),
        (d[_.END_MINUTE] = C),
        (d[_.DAYS] = [1, 2, 3, 4, 5]),
        (d[_.TIMEZONE_TYPE] = "ADVERTISER"),
        d),
      ],
      R = [
        ((m = {}),
        (m[_.START_MINUTE] = y),
        (m[_.END_MINUTE] = C),
        (m[_.DAYS] = [0, 1, 2, 3, 4, 5, 6]),
        (m[_.TIMEZONE_TYPE] = "ADVERTISER"),
        m),
      ],
      L = s._(/*BTDS*/ "", [
        s._param(
          "daypart label",
          o("AdsOptimizationStrings").getDayPartingLabel(),
        ),
      ]),
      E = s._(/*BTDS*/ "");
    function k(e) {
      var t;
      return (
        e === void 0 && (e = !0),
        e ? !1 : (t = r("qex")._("4951")) != null ? t : !1
      );
    }
    function I(e, t, n, a, l, s, u, c) {
      if (
        o(
          "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
        ).eligibleForCTXAMBusinessHourDaypartingForL2(t, !n, a, l, s, u)
      ) {
        var d = T(s, "setCTXBusinessHourAdScheduleForL2SpecifiedHours");
        d != null &&
          (c != null &&
            c.length > 0 &&
            r("AdsUEditorCampaignGroupToggleDayPartingAction").dispatch(
              {
                campaignGroupIDs: Array.from(c),
                campaignIDs: e,
                hostID: r("AdsUEditorHostIDs").EDITING,
                useDayParting: !0,
              },
              {
                line: "176",
                module: "AdsUEditorCTXBusinessHourDaypartingUtils.js",
                moduleID: i.id,
              },
            ),
          r("AdsUEditorCampaignDeliveryChangeCampaignScheduleAction").dispatch(
            {
              campaignIDs: e,
              hostID: r("AdsUEditorHostIDs").EDITING,
              adsetSchedule: d,
              pacingType: ["day_parting"],
            },
            {
              line: "183",
              module: "AdsUEditorCTXBusinessHourDaypartingUtils.js",
              moduleID: i.id,
            },
          ));
      }
    }
    function T(e, t) {
      var n = A(e),
        r = o(
          "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
        ).enableCTXAMBusinessHourDaypartingPipelineEligibleDefaulting(!0, t);
      if (
        n == null &&
        !o(
          "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
        ).isInCTXAMBusinessHourDaypartingDefaultingSegments()
      )
        return r ? R : null;
      var a = o(
        "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
      ).enableCTXAMBusinessHourDaypartingVerticalDefaulting(!0, t);
      return r || a ? (n != null ? n : R) : null;
    }
    function D(e, t) {
      var n,
        a = new Map(
          e.map(function (e) {
            return [e.campaign.id, e];
          }),
        ),
        i = t.flatMap(function (e) {
          var t = a.get(e);
          return t == null ? [] : [t];
        });
      if (i.length === 0 || i.length !== t.length) return null;
      var l = i[0].campaign,
        s = (n = l.promoted_object) == null ? void 0 : n.page_id,
        u = l.pacing_type;
      if (
        i.some(function (e) {
          var t,
            n,
            a = e.campaign,
            i = e.campaignGroup,
            l = r("adsCampaignGetBudgetMode")(
              a.daily_budget,
              a.lifetime_budget,
            ),
            c = i.budget_strategy === "CAMPAIGN_FLEX_BUDGET";
          return (
            l == null ||
            (a.adset_schedule != null && a.adset_schedule.size > 0) ||
            !r("immutable").is(a.pacing_type, u) ||
            ((t = a.promoted_object) == null ? void 0 : t.page_id) !== s ||
            !o(
              "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
            ).eligibleForCTXAMBusinessHourDaypartingForL2(
              i.objective,
              !c && o("AdsAPICampaignGroupRecordUtils").hasBudget_LEGACY(i),
              l,
              o("AdsAPICampaignRecordUtils").getDestinationType(a),
              (n = a.promoted_object) == null ? void 0 : n.page_id,
              a.optimization_goal,
            )
          );
        })
      )
        return null;
      var c = T(s, "getCTXBusinessHourCreationDefault");
      return c == null
        ? null
        : {
            adsetSchedule: c,
            campaignIDs: Array.from(t),
            campaignGroupIDs: Array.from(
              new Set(
                i.flatMap(function (e) {
                  var t = e.campaignGroup;
                  return t.budget_strategy === "CAMPAIGN_FLEX_BUDGET"
                    ? [t.id]
                    : [];
                }),
              ),
            ),
          };
    }
    function x(e, t, n, a, l, s, u) {
      o(
        "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
      ).eligibleForCTXAMBusinessHourDaypartingForL2(t, !n, a, l, s, u) &&
        k(!0) &&
        r("AdsUEditorCampaignDeliveryChangeCampaignScheduleAction").dispatch(
          {
            campaignIDs: e,
            hostID: r("AdsUEditorHostIDs").EDITING,
            adsetSchedule: S,
            pacingType: ["day_parting"],
          },
          {
            line: "319",
            module: "AdsUEditorCTXBusinessHourDaypartingUtils.js",
            moduleID: i.id,
          },
        );
    }
    function $(e, t, n, a, l, s, u, c) {
      if (
        o(
          "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
        ).eligibleForCTXAMBusinessHourDaypartingForL2(t, !n, a, l, s, c)
      ) {
        var d = A(s);
        d != null &&
          d.length > 0 &&
          o(
            "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
          ).enableCTXAMBusinessHourDaypartingOrganicHours(!0) &&
          (u != null &&
            r("AdsUEditorCampaignGroupToggleDayPartingAction").dispatch(
              {
                campaignGroupIDs: u,
                campaignIDs: e,
                hostID: r("AdsUEditorHostIDs").EDITING,
                useDayParting: !0,
              },
              {
                line: "359",
                module: "AdsUEditorCTXBusinessHourDaypartingUtils.js",
                moduleID: i.id,
              },
            ),
          r("AdsUEditorCampaignDeliveryChangeCampaignScheduleAction").dispatch(
            {
              campaignIDs: e,
              hostID: r("AdsUEditorHostIDs").EDITING,
              adsetSchedule: d,
              pacingType: ["day_parting"],
            },
            {
              line: "366",
              module: "AdsUEditorCTXBusinessHourDaypartingUtils.js",
              moduleID: i.id,
            },
          ));
      }
    }
    function P(e, t, n, r, a, i, l, s) {
      if (
        !o(
          "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
        ).eligibleForCTXAMBusinessHourDaypartingForL2(e, !t, n, r, a, s)
      )
        return !1;
      var u = l != null && l.length > 0 ? l : A(a);
      return u == null || u.length === 0 || i == null ? !1 : j(u, i);
    }
    function N(e, t) {
      var n = f[e],
        r = g[e],
        o = h[e];
      return W(n, r, o, t);
    }
    function M(e) {
      var t;
      if (e == null) return null;
      var n = r("AdsPageStore").get(e);
      return (t = n.hours) != null ? t : null;
    }
    function w(e) {
      for (
        var t = o("DayPartingUtils").createArray(7, function () {
            return [];
          }),
          n = 0;
        n < 7;
        n++
      ) {
        var r = N(n, e);
        r != null && t[n].push(r);
      }
      return t;
    }
    function A(e) {
      var t = M(e);
      if (t == null) return null;
      var n = w(t),
        r = n.filter(function (e) {
          return e.length > 0;
        }).length;
      return r < v ? null : o("DayPartingUtils").mergeDays(n, "ADVERTISER");
    }
    function F(e) {
      if (e == null) return null;
      var t = e.split(":").map(Number),
        n = t[0],
        r = t[1];
      return n * 60 + r;
    }
    function O(e, t) {
      return t != null ? t : e;
    }
    function B(e, t) {
      return Math.abs(e - t) >= 1;
    }
    function W(e, t, n, o) {
      var a = F(o[e]),
        i = F(o[t]),
        l = F(o[n]),
        s = O(i, l);
      if (a == null || s == null) return null;
      var u = q(a, s),
        c = U(a),
        d = U(u, !0);
      return B(c, d) ? new (r("AdsDayPartingInterval"))(c, d) : null;
    }
    function q(e, t) {
      return t <= e
        ? o("DayPartingUtils").HOURS_IN_DAY *
            o("DayPartingUtils").MINUTES_IN_HOUR
        : t;
    }
    function U(e, t) {
      return t === !0 && e === 0 ? 24 : Math.ceil(e / 60);
    }
    function V(e, t, n, r, a, i, l) {
      if (
        !o(
          "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
        ).eligibleForCTXAMBusinessHourDaypartingForL2(e, !t, n, r, a, l)
      )
        return !1;
      var s = A(a);
      return s == null || i == null ? !1 : j(s, i);
    }
    function H(e, t, n, r, a, i, l) {
      return (
        o(
          "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
        ).eligibleForCTXAMBusinessHourDaypartingForL2(e, !t, n, r, a, l) &&
        i != null &&
        j(S, i)
      );
    }
    function G(e, t, n, r, a, i, l) {
      return (
        o(
          "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
        ).eligibleForCTXAMBusinessHourDaypartingForL2(e, !t, n, r, a, l) &&
        i != null &&
        j(R, i)
      );
    }
    function z(e, t) {
      var n, r;
      return (
        ((n = e.days) == null ? void 0 : n.toLocaleString()) ===
          ((r = t.days) == null ? void 0 : r.toLocaleString()) &&
        e.end_minute === t.end_minute &&
        e.start_minute === t.start_minute &&
        e.timezone_type === t.timezone_type
      );
    }
    function j(e, t) {
      return e.length !== t.length
        ? !1
        : e.every(function (e, n) {
            return z(e, t[n]);
          });
    }
    function K() {
      return r("justknobx")._("4284");
    }
    function Q(e) {
      if (e == null) return null;
      var t = w(e),
        n = t.filter(function (e) {
          return e.length > 0;
        }).length;
      return n < v ? null : o("DayPartingUtils").mergeDays(t, "ADVERTISER");
    }
    function X(t) {
      if (t == null) return null;
      var r = o("RelayHooks").readInlineData(
          e !== void 0
            ? e
            : (e = n("AdsUEditorCTXBusinessHourDaypartingUtils_page.graphql")),
          t,
        ),
        a = r.ads_hours;
      return a == null
        ? null
        : Q({
            sun_1_open: a.sun_1_open,
            sun_1_close: a.sun_1_close,
            sun_2_close: a.sun_2_close,
            mon_1_open: a.mon_1_open,
            mon_1_close: a.mon_1_close,
            mon_2_close: a.mon_2_close,
            tue_1_open: a.tue_1_open,
            tue_1_close: a.tue_1_close,
            tue_2_close: a.tue_2_close,
            wed_1_open: a.wed_1_open,
            wed_1_close: a.wed_1_close,
            wed_2_close: a.wed_2_close,
            thu_1_open: a.thu_1_open,
            thu_1_close: a.thu_1_close,
            thu_2_close: a.thu_2_close,
            fri_1_open: a.fri_1_open,
            fri_1_close: a.fri_1_close,
            fri_2_close: a.fri_2_close,
            sat_1_open: a.sat_1_open,
            sat_1_close: a.sat_1_close,
            sat_2_close: a.sat_2_close,
          });
    }
    function Y(e, t) {
      return e == null || t == null
        ? (p || (p = n("Promise"))).resolve(null)
        : o("RelayHooks")
            .fetchQuery(
              e,
              u !== void 0
                ? u
                : (u = n(
                    "AdsUEditorCTXBusinessHourDaypartingUtilsQuery.graphql",
                  )),
              { page_id: t },
              { fetchPolicy: "store-or-network" },
            )
            .toPromise()
            .then(
              function (e) {
                return X(e == null ? void 0 : e.page);
              },
              function (e) {
                return (
                  r("FBLogger")("ads_dayparting", "ctx_business_hours_fetch")
                    .catching(r("getErrorSafe")(e))
                    .warn("Failed to fetch the page business hours"),
                  null
                );
              },
            );
    }
    function J(e, t, n, r, a, i, l, s, u) {
      if (
        !o(
          "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
        ).eligibleForCTXAMBusinessHourDaypartingForL2(e, !t, n, r, a, u)
      )
        return !1;
      var c = l != null && l.length > 0 ? l : s;
      return c == null || c.length === 0 || i == null ? !1 : j(c, i);
    }
    function Z(e, t, n, r, a, i, l, s) {
      return !o(
        "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
      ).eligibleForCTXAMBusinessHourDaypartingForL2(e, !t, n, r, a, s) ||
        l == null ||
        i == null
        ? !1
        : j(l, i);
    }
    function ee(e, t, n, a, l, s, u, c, d) {
      if (
        o(
          "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
        ).eligibleForCTXAMBusinessHourDaypartingForL2(t, !n, a, l, s, c)
      ) {
        var m = te(u, "setCTXBusinessHourAdScheduleForL2SpecifiedHours");
        m != null &&
          (d != null &&
            d.length > 0 &&
            r("AdsUEditorCampaignGroupToggleDayPartingAction").dispatch(
              {
                campaignGroupIDs: Array.from(d),
                campaignIDs: e,
                hostID: r("AdsUEditorHostIDs").EDITING,
                useDayParting: !0,
              },
              {
                line: "863",
                module: "AdsUEditorCTXBusinessHourDaypartingUtils.js",
                moduleID: i.id,
              },
            ),
          r("AdsUEditorCampaignDeliveryChangeCampaignScheduleAction").dispatch(
            {
              campaignIDs: e,
              hostID: r("AdsUEditorHostIDs").EDITING,
              adsetSchedule: m,
              pacingType: ["day_parting"],
            },
            {
              line: "870",
              module: "AdsUEditorCTXBusinessHourDaypartingUtils.js",
              moduleID: i.id,
            },
          ));
      }
    }
    function te(e, t) {
      var n = o(
        "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
      ).enableCTXAMBusinessHourDaypartingPipelineEligibleDefaulting(!0, t);
      if (
        e == null &&
        !o(
          "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
        ).isInCTXAMBusinessHourDaypartingDefaultingSegments()
      )
        return n ? R : null;
      var r = o(
        "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
      ).enableCTXAMBusinessHourDaypartingVerticalDefaulting(!0, t);
      return n || r ? (e != null ? e : R) : null;
    }
    function ne(e, t, n) {
      var a,
        i = new Map(
          e.map(function (e) {
            return [e.campaign.id, e];
          }),
        ),
        l = t.flatMap(function (e) {
          var t = i.get(e);
          return t == null ? [] : [t];
        });
      if (l.length === 0 || l.length !== t.length) return null;
      var s = l[0].campaign,
        u = (a = s.promoted_object) == null ? void 0 : a.page_id,
        c = s.pacing_type;
      if (
        l.some(function (e) {
          var t,
            n,
            a = e.campaign,
            i = e.campaignGroup,
            l = r("adsCampaignGetBudgetMode")(
              a.daily_budget,
              a.lifetime_budget,
            ),
            s = i.budget_strategy === "CAMPAIGN_FLEX_BUDGET";
          return (
            l == null ||
            (a.adset_schedule != null && a.adset_schedule.size > 0) ||
            !r("immutable").is(a.pacing_type, c) ||
            ((t = a.promoted_object) == null ? void 0 : t.page_id) !== u ||
            !o(
              "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
            ).eligibleForCTXAMBusinessHourDaypartingForL2(
              i.objective,
              !s && o("AdsAPICampaignGroupRecordUtils").hasBudget_LEGACY(i),
              l,
              o("AdsAPICampaignRecordUtils").getDestinationType(a),
              (n = a.promoted_object) == null ? void 0 : n.page_id,
              a.optimization_goal,
            )
          );
        })
      )
        return null;
      var d = te(n, "getCTXBusinessHourCreationDefault");
      return d == null
        ? null
        : {
            adsetSchedule: d,
            campaignIDs: Array.from(t),
            campaignGroupIDs: Array.from(
              new Set(
                l.flatMap(function (e) {
                  var t = e.campaignGroup;
                  return t.budget_strategy === "CAMPAIGN_FLEX_BUDGET"
                    ? [t.id]
                    : [];
                }),
              ),
            ),
          };
    }
    function re(e, t, n, a, l, s, u, c, d) {
      o(
        "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
      ).eligibleForCTXAMBusinessHourDaypartingForL2(t, !n, a, l, s, d) &&
        u != null &&
        u.length > 0 &&
        o(
          "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
        ).enableCTXAMBusinessHourDaypartingOrganicHours(!0) &&
        (c != null &&
          r("AdsUEditorCampaignGroupToggleDayPartingAction").dispatch(
            {
              campaignGroupIDs: c,
              campaignIDs: e,
              hostID: r("AdsUEditorHostIDs").EDITING,
              useDayParting: !0,
            },
            {
              line: "1005",
              module: "AdsUEditorCTXBusinessHourDaypartingUtils.js",
              moduleID: i.id,
            },
          ),
        r("AdsUEditorCampaignDeliveryChangeCampaignScheduleAction").dispatch(
          {
            campaignIDs: e,
            hostID: r("AdsUEditorHostIDs").EDITING,
            adsetSchedule: u,
            pacingType: ["day_parting"],
          },
          {
            line: "1012",
            module: "AdsUEditorCTXBusinessHourDaypartingUtils.js",
            moduleID: i.id,
          },
        ));
    }
    ((l.CTX_DAILY_PRESET_AD_SCHEDULE = R),
      (l.AD_SCHEDULING_CTX_BUSINESS_HOUR_DAYPARTING_TITLE = L),
      (l.AD_SCHEDULING_CTX_BUSINESS_HOUR_DAYPARTING_FALLBACK_HOURS_NOTICE = E),
      (l.enableCTXAMBusinessHourDaypartingFallbackHours = k),
      (l.setCTXBusinessHourAdScheduleForL2SpecifiedHours = I),
      (l.getCTXBusinessHourCreationDefault = D),
      (l.setCTXBusinessHourAdScheduleForL2FallbackHours = x),
      (l.setCTXBusinessHourAdScheduleForL2OrganicHours = $),
      (l.isDefaultedToCTXOrganicHours = P),
      (l.getCTXBusinessHourAdSchedule = A),
      (l.getDayPartingInterval = W),
      (l.isDefaultedToCTXBusinessHours = V),
      (l.isDefaultedToCTXFallbackHours = H),
      (l.isDefaultedToCTXDailyPresetSchedule = G),
      (l.compareDayPartArrays = j),
      (l.isCTXBusinessHoursRelayE2EEnabled = K),
      (l.getCTXBusinessHourAdScheduleFromPageHours = Q),
      (l.getCTXBusinessHourAdScheduleFromPage = X),
      (l.fetchCTXBusinessHourAdSchedule = Y),
      (l.isDefaultedToCTXOrganicHoursWithBusinessHours = J),
      (l.isDefaultedToCTXBusinessHoursWithBusinessHours = Z),
      (l.setCTXBusinessHourAdScheduleForL2SpecifiedHoursWithBusinessHours = ee),
      (l.getCTXBusinessHourCreationDefaultWithBusinessHours = ne),
      (l.setCTXBusinessHourAdScheduleForL2OrganicHoursWithBusinessHours = re));
  },
  226,
);
