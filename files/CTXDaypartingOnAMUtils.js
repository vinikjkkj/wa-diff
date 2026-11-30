__d(
  "CTXDaypartingOnAMUtils",
  [
    "fbt",
    "$InternalEnum",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsApiScheduleObjectFields",
    "AdsAutomatedAdSpecMutationReason",
    "AdsAutomatedAdSpecMutationUseCaseName",
    "AdsCampaignRecordAccessors",
    "AdsDataAtom",
    "AdsInterfacesLogger",
    "AdsMutators",
    "AdsUEditorCTXBusinessHourDaypartingUtils",
    "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
    "AdsUEditorCampaignDeliveryChangeCampaignScheduleAction",
    "AdsUEditorCampaignGroupToggleDayPartingAction",
    "AdsUEditorHostIDs",
    "DateConsts",
    "DateTime",
    "GeoGuidanceCard.react",
    "GeoGuidanceCardContent.react",
    "GeoGuidanceCardHeader.react",
    "GeoLink.react",
    "URI",
    "adsAutomatedAdSpecMutation",
    "immutable",
    "qex",
    "react",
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
      f = _ || (_ = o("react")),
      g = n("$InternalEnum")({
        BUSINESS_HOURS: "business_hours",
        SUGGESTED_HOURS: "suggested_hours",
        MON_FRI: "mon_fri",
        MON_SAT: "mon_sat",
        DAILY: "daily",
      }),
      h = 480,
      y = 1260,
      C =
        ((c = {}),
        (c[g.MON_FRI] = {
          label: s._(/*BTDS*/ "", [
            s._param("startTime", v(h)),
            s._param("endTime", v(y)),
          ]),
          schedule: [
            ((e = {}),
            (e[o("AdsApiScheduleObjectFields").START_MINUTE] = h),
            (e[o("AdsApiScheduleObjectFields").END_MINUTE] = y),
            (e[o("AdsApiScheduleObjectFields").DAYS] = [1, 2, 3, 4, 5]),
            (e[o("AdsApiScheduleObjectFields").TIMEZONE_TYPE] = "ADVERTISER"),
            e),
          ],
        }),
        (c[g.MON_SAT] = {
          label: s._(/*BTDS*/ "", [
            s._param("startTime", v(h)),
            s._param("endTime", v(y)),
          ]),
          schedule: [
            ((u = {}),
            (u[o("AdsApiScheduleObjectFields").START_MINUTE] = h),
            (u[o("AdsApiScheduleObjectFields").END_MINUTE] = y),
            (u[o("AdsApiScheduleObjectFields").DAYS] = [1, 2, 3, 4, 5, 6]),
            (u[o("AdsApiScheduleObjectFields").TIMEZONE_TYPE] = "ADVERTISER"),
            u),
          ],
        }),
        (c[g.DAILY] = {
          label: s._(/*BTDS*/ "", [
            s._param("startTime", v(h)),
            s._param("endTime", v(y)),
          ]),
          schedule: o("AdsUEditorCTXBusinessHourDaypartingUtils")
            .CTX_DAILY_PRESET_AD_SCHEDULE,
        }),
        c),
      b = [
        s._(/*BTDS*/ ""),
        s._(/*BTDS*/ ""),
        s._(/*BTDS*/ ""),
        s._(/*BTDS*/ ""),
        s._(/*BTDS*/ ""),
        s._(/*BTDS*/ ""),
        s._(/*BTDS*/ ""),
      ];
    function v(e) {
      var t = Math.floor(e / 60),
        n = t === 0 ? 12 : t > 12 ? t - 12 : t;
      return t >= 12
        ? s._(/*BTDS*/ "", [s._param("hour", n)])
        : s._(/*BTDS*/ "", [s._param("hour", n)]);
    }
    function S(e) {
      return e === 0 ? 7 : e;
    }
    function R(e) {
      return e.sort(function (e, t) {
        return S(e) - S(t);
      });
    }
    function L(e) {
      if (e.length === 7) return s._(/*BTDS*/ "");
      var t = e.map(S);
      return t.length > 1 && t[t.length - 1] - t[0] === t.length - 1
        ? s._(/*BTDS*/ "", [
            s._param("startDay", b[e[0]]),
            s._param("endDay", b[e[e.length - 1]]),
          ])
        : e
            .map(function (e) {
              return b[e];
            })
            .join(", ");
    }
    function E(e) {
      if (e.length === 0) return "";
      var t = new Map();
      for (var n of e) {
        var r,
          a,
          i = Number(n[o("AdsApiScheduleObjectFields").START_MINUTE]),
          l = Number(n[o("AdsApiScheduleObjectFields").END_MINUTE]),
          u = i + "-" + l,
          c = (r = n[o("AdsApiScheduleObjectFields").DAYS]) != null ? r : [],
          d = (a = t.get(u)) != null ? a : [];
        (d.push.apply(d, c), t.set(u, d));
      }
      var m = [];
      return (
        t.forEach(function (e, t) {
          var n = R(e),
            r = t.split("-").map(Number),
            o = r[0],
            a = r[1];
          m.push(
            s._(/*BTDS*/ "", [
              s._param("dayRange", L(n)),
              s._param("startTime", v(o)),
              s._param("endTime", v(a)),
            ]),
          );
        }),
        m.join(", ")
      );
    }
    function k(e) {
      return e.length === 0
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "", [s._param("scheduleRange", E(e))]);
    }
    function I(e) {
      return e != null && e.length > 0 ? e : null;
    }
    function T(e, t) {
      var n = [],
        r = $(g.BUSINESS_HOURS, e);
      r != null && n.push({ value: g.BUSINESS_HOURS, label: s._(/*BTDS*/ "") });
      var o = I(t);
      return (
        o != null && n.push({ value: g.SUGGESTED_HOURS, label: k(o) }),
        n.push(
          { value: g.MON_FRI, label: C[g.MON_FRI].label },
          { value: g.MON_SAT, label: C[g.MON_SAT].label },
          { value: g.DAILY, label: C[g.DAILY].label },
        ),
        n
      );
    }
    function D(e, t) {
      return o(
        "AdsUEditorCTXBusinessHourDaypartingUtils",
      ).getCTXBusinessHourAdSchedule(e) != null
        ? g.BUSINESS_HOURS
        : I(t) != null
          ? g.SUGGESTED_HOURS
          : g.MON_SAT;
    }
    function x(e, t, n, r) {
      t === void 0 && (t = "ADVERTISER");
      var a;
      if (e === g.BUSINESS_HOURS) {
        var i;
        a =
          (i = o(
            "AdsUEditorCTXBusinessHourDaypartingUtils",
          ).getCTXBusinessHourAdSchedule(n)) != null
            ? i
            : null;
      } else if (e === g.SUGGESTED_HOURS) a = I(r);
      else {
        var l, s;
        a = (l = (s = C[e]) == null ? void 0 : s.schedule) != null ? l : null;
      }
      return a == null
        ? null
        : a.map(function (e) {
            var n;
            return babelHelpers.extends(
              {},
              e,
              ((n = {}),
              (n[o("AdsApiScheduleObjectFields").TIMEZONE_TYPE] = t),
              n),
            );
          });
    }
    function $(e, t, n) {
      var r, a;
      if (e === g.BUSINESS_HOURS) {
        var i;
        return (i = o(
          "AdsUEditorCTXBusinessHourDaypartingUtils",
        ).getCTXBusinessHourAdSchedule(t)) != null
          ? i
          : null;
      }
      return e === g.SUGGESTED_HOURS
        ? I(n)
        : (r = (a = C[e]) == null ? void 0 : a.schedule) != null
          ? r
          : null;
    }
    function P(e, t) {
      if ((e === void 0 && (e = !1), t === void 0 && (t = "unknown"), e)) {
        var n,
          o = r("qex")._("3272") === !0;
        return (
          r("AdsInterfacesLogger").log({
            eventName: "ctx_dayparting_on_am_exposure_event",
            data:
              ((n = {}),
              (n.new_value = t),
              (n.old_value = o ? "test" : "control"),
              (n.is_active = e),
              n),
          }),
          o
        );
      }
      return r("qex")._("3431") === !0;
    }
    function N(e, t) {
      var n =
        e === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT ||
        e === r("AdsAPIObjectives").OUTCOME_SALES ||
        e === r("AdsAPIObjectives").LINK_CLICKS;
      return n && t === r("AdsAPIOptimizationGoals").CONVERSATIONS;
    }
    function M(e, t) {
      var n =
        e === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT ||
        e === r("AdsAPIObjectives").OUTCOME_SALES ||
        e === r("AdsAPIObjectives").LINK_CLICKS;
      return (
        P(!1) &&
        n &&
        r("qex")._("5260") === !0 &&
        t === r("AdsAPIOptimizationGoals").CONVERSATIONS
      );
    }
    function w(e, t, n) {
      return e !== "daily" ? !1 : t != null && n != null ? N(t, n) : !0;
    }
    function A(e, t, n) {
      return e != null && e !== "unknown"
        ? { effectiveBudgetMode: e, isCBO: !1 }
        : t != null && Number(t) > 0
          ? { effectiveBudgetMode: "daily", isCBO: !0 }
          : n != null && Number(n) > 0
            ? { effectiveBudgetMode: "lifetime", isCBO: !0 }
            : { effectiveBudgetMode: e, isCBO: !1 };
    }
    var F = [
      ((d = {}),
      (d[o("AdsApiScheduleObjectFields").START_MINUTE] = 0),
      (d[o("AdsApiScheduleObjectFields").END_MINUTE] = 1440),
      (d[o("AdsApiScheduleObjectFields").DAYS] = [0, 1, 2, 3, 4, 5, 6]),
      (d[o("AdsApiScheduleObjectFields").TIMEZONE_TYPE] = "ADVERTISER"),
      d),
    ];
    function O(e, t, n) {
      if (e == null || e.length === 0) return null;
      var r = [];
      for (var a of e) a != null && r.push(a);
      if (r.length === 0) return null;
      var i = n != null ? n : "ADVERTISER";
      for (var l of g.members()) {
        var s = x(l, i, t);
        if (
          s != null &&
          o("AdsUEditorCTXBusinessHourDaypartingUtils").compareDayPartArrays(
            r,
            s,
          )
        )
          return l;
      }
      return null;
    }
    function B(e, t, n, a) {
      var i,
        l,
        s =
          (i = r("AdsCampaignRecordAccessors").adset_schedule.get(e)) == null
            ? void 0
            : i.toJS();
      if (s == null || s.length === 0) return e;
      var u = r("AdsCampaignRecordAccessors").optimization_goal.get(e),
        c = r("AdsCampaignRecordAccessors").daily_budget.get(e),
        d = n == null ? void 0 : n.daily_budget,
        m = d != null && Number(d) > 0,
        p = (c != null && Number(c) > 0) || m,
        _ = (n == null ? void 0 : n.budget_strategy) === "CAMPAIGN_FLEX_BUDGET",
        f = p && !q(s) && !N(t, u),
        g =
          _ &&
          !(
            o(
              "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
            ).enableCTXAMBusinessHourDaypartingOrganicHours(!1) &&
            o(
              "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
            ).eligibleForCTXAMBusinessHourDaypartingForL2(
              t,
              !1,
              "lifetime",
              e.destination_type,
              (l = e.promoted_object) == null ? void 0 : l.page_id,
              u,
            )
          );
      return !f && !g
        ? e
        : (W(n, e.id, a),
          o("AdsMutators").chain(
            r("AdsCampaignRecordAccessors").adset_schedule.set(
              r("immutable").List(),
            ),
            r("AdsCampaignRecordAccessors").pacing_type.set(
              r("immutable").List(["standard"]),
            ),
          )(e));
    }
    function W(e, t, n) {
      var o,
        a = e == null ? void 0 : e.id,
        i = e == null ? void 0 : e.daily_budget,
        l =
          (i != null && Number(i) > 0) ||
          (e == null ? void 0 : e.budget_strategy) === "CAMPAIGN_FLEX_BUDGET";
      !l ||
        a == null ||
        t == null ||
        n == null ||
        (e == null || (o = e.pacing_type) == null
          ? void 0
          : o.includes("day_parting")) !== !0 ||
        (m || (m = r("AdsDataAtom"))).addPostDispatchCallback(function () {
          return V([a], [t], n, !1);
        });
    }
    function q(e) {
      if (e == null || e.length !== 1) return !1;
      var t = e[0];
      if (t == null) return !1;
      var n = t,
        r = n[o("AdsApiScheduleObjectFields").START_MINUTE],
        a = n[o("AdsApiScheduleObjectFields").END_MINUTE],
        i = n[o("AdsApiScheduleObjectFields").DAYS];
      return r === 0 && a === 1440 && Array.isArray(i) && i.length === 7;
    }
    function U(e, t, n, a, l, s) {
      o("adsAutomatedAdSpecMutation").maybeHandleAutomatedAdSpecMutation(!0, {
        useCaseName: r("AdsAutomatedAdSpecMutationUseCaseName")
          .ADS_CAMPAIGN_DELIVERY_CHANGE_SCHEDULE_CTX_DAYPARTING_UTILS,
        campaignIDs: e,
        mutationFn: function () {
          r("AdsUEditorCampaignDeliveryChangeCampaignScheduleAction").dispatch(
            {
              campaignIDs: e,
              hostID: t,
              adsetSchedule: n,
              onlyForOptimizationGoal: s,
              pacingType: a,
              timezoneID: l != null ? l : null,
            },
            {
              line: "722",
              module: "CTXDaypartingOnAMUtils.js",
              moduleID: i.id,
            },
          );
        },
        reasons: new Set([
          r("AdsAutomatedAdSpecMutationReason").MISSING_TRIGGER,
        ]),
      });
    }
    function V(e, t, n, a) {
      o("adsAutomatedAdSpecMutation").maybeHandleAutomatedAdSpecMutation(!0, {
        useCaseName: r("AdsAutomatedAdSpecMutationUseCaseName")
          .ADS_CAMPAIGN_GROUP_TOGGLE_DAY_PARTING_CTX_DAYPARTING_UTILS,
        campaignGroupIDs: e,
        campaignIDs: t,
        mutationFn: function () {
          r("AdsUEditorCampaignGroupToggleDayPartingAction").dispatch(
            {
              campaignGroupIDs: e,
              campaignIDs: t,
              hostID: n,
              useDayParting: a,
            },
            {
              line: "752",
              module: "CTXDaypartingOnAMUtils.js",
              moduleID: i.id,
            },
          );
        },
        reasons: new Set([
          r("AdsAutomatedAdSpecMutationReason").MISSING_TRIGGER,
        ]),
      });
    }
    function H(e, t, n, r, o) {
      o === void 0 && (o = !1);
      var a = o ? T(n)[0].value : D(n),
        i = x(a, void 0, n);
      U(e, t, i != null ? i : [], r);
    }
    function G(e, t, n, a, i, l, s) {
      if (!w(n, t, i)) return !1;
      var u = o(
          "AdsUEditorCTXBusinessHourDaypartingUtils",
        ).getCTXBusinessHourAdSchedule(a),
        c = o(
          "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
        ).enableCTXAMBusinessHourDaypartingPipelineEligibleDefaulting(
          !0,
          "applyCTXBusinessHourAdScheduleForDailyBudget",
        ),
        d =
          u != null ||
          o(
            "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
          ).isInCTXAMBusinessHourDaypartingDefaultingSegments()
            ? o(
                "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
              ).enableCTXAMBusinessHourDaypartingVerticalDefaulting(
                !0,
                "applyCTXBusinessHourAdScheduleForDailyBudget",
              )
            : !1;
      if (!c && !d) return !1;
      var m = u != null ? g.BUSINESS_HOURS : g.DAILY,
        p = x(m, void 0, a, s);
      if (p == null) return !1;
      if (
        (U(
          [].concat(e),
          r("AdsUEditorHostIDs").EDITING,
          p,
          ["day_parting"],
          null,
          r("AdsAPIOptimizationGoals").CONVERSATIONS,
        ),
        l == null)
      )
        return !0;
      for (var _ of l)
        (_.siblingIDsWithoutSchedule.length > 0 &&
          U(
            [].concat(_.siblingIDsWithoutSchedule),
            r("AdsUEditorHostIDs").EDITING,
            F,
            ["day_parting"],
          ),
          V(
            [_.campaignGroupID],
            [].concat(_.campaignIDs),
            r("AdsUEditorHostIDs").EDITING,
            !0,
          ));
      return !0;
    }
    function z(e, t) {
      var n = D(e, t);
      return j(n);
    }
    function j(e) {
      return e === g.BUSINESS_HOURS
        ? "business_hours"
        : e === g.SUGGESTED_HOURS
          ? "suggested_hours"
          : "fallback";
    }
    function K(e) {
      return new (p || (p = r("URI")))(
        "/profile.php?id=" +
          String(e != null ? e : "") +
          "&sk=directory_basic_info",
      );
    }
    function Q(e, t) {
      var n = null;
      if (e === "business_hours") {
        var r;
        n =
          (r = o(
            "AdsUEditorCTXBusinessHourDaypartingUtils",
          ).getCTXBusinessHourAdSchedule(t)) != null
            ? r
            : null;
      }
      return n != null && n.length > 0 ? E(n) : "";
    }
    function X() {
      try {
        return !0;
      } catch (e) {
        return !1;
      }
    }
    function Y(e, t, n) {
      var a = new Set([0, 1, 2, 3, 4, 5, 6]);
      if (!(e > 0) || !(t > 0)) return a;
      var i = r("DateTime")
          .fromLegacyArgs(e * o("DateConsts").MS_PER_SEC, n)
          .startOfDay(),
        l = r("DateTime")
          .fromLegacyArgs(t * o("DateConsts").MS_PER_SEC, n)
          .startOfDay(),
        s = l.getUnixTimestampSeconds() - i.getUnixTimestampSeconds(),
        u = s / o("DateConsts").SEC_PER_DAY;
      if (u >= o("DateConsts").DAYS_PER_WEEK) return a;
      for (
        var c = l.addDays(1).startOfDay(), d = new Set(), m = i;
        m.getUnixTimestampSeconds() < c.getUnixTimestampSeconds();
      )
        (d.add(m.getDayOfWeek()), (m = m.addDays(1)));
      return d;
    }
    function J(e, t) {
      if (e == null) return null;
      var n = [];
      for (var r of e) {
        var a;
        if (r != null) {
          var i = r[o("AdsApiScheduleObjectFields").DAYS];
          if (i != null) {
            var l = i.filter(function (e) {
              return t.has(e);
            });
            l.length !== 0 &&
              n.push(
                babelHelpers.extends(
                  {},
                  r,
                  ((a = {}), (a[o("AdsApiScheduleObjectFields").DAYS] = l), a),
                ),
              );
          }
        }
      }
      return n;
    }
    function Z(e, t, n, r) {
      return t.size >= 7
        ? [].concat(e)
        : e.filter(function (e) {
            var a = $(e.value, n, r);
            return a == null
              ? !1
              : a.some(function (e) {
                  var n = e[o("AdsApiScheduleObjectFields").DAYS];
                  return (
                    n != null &&
                    n.some(function (e) {
                      return t.has(e);
                    })
                  );
                });
          });
    }
    function ee(e) {
      var t = e.pageID,
        n = e.scheduleTier,
        o = K(t),
        a = Q(n, t),
        i = "active-feedback",
        l =
          n === "business_hours"
            ? s._(/*BTDS*/ "")
            : n === "suggested_hours"
              ? s._(/*BTDS*/ "")
              : s._(/*BTDS*/ ""),
        u =
          n === "business_hours"
            ? s._(/*BTDS*/ "", [
                s._param(
                  "pageLink",
                  f.jsx(r("GeoLink.react"), {
                    href: o,
                    target: "_blank",
                    children: s._(/*BTDS*/ ""),
                  }),
                ),
                s._param("scheduleDescription", a),
              ])
            : n === "suggested_hours"
              ? s._(/*BTDS*/ "", [
                  s._param("scheduleDescription", a),
                  s._param(
                    "setHoursLink",
                    f.jsx(r("GeoLink.react"), {
                      href: o,
                      target: "_blank",
                      children: s._(/*BTDS*/ ""),
                    }),
                  ),
                ])
              : s._(/*BTDS*/ "", [
                  s._param(
                    "setHoursLink",
                    f.jsx(r("GeoLink.react"), {
                      href: o,
                      target: "_blank",
                      children: s._(/*BTDS*/ ""),
                    }),
                  ),
                ]);
      return f.jsx(r("GeoGuidanceCard.react"), {
        header: f.jsx(r("GeoGuidanceCardHeader.react"), { heading: l }),
        status: i,
        children: f.jsx(r("GeoGuidanceCardContent.react"), {
          children: f.jsx("span", { children: u }),
        }),
      });
    }
    ee.displayName = ee.name + " [from " + i.id + "]";
    function te(e, t) {
      var n = [],
        r = oe(g.BUSINESS_HOURS, e);
      r != null && n.push({ value: g.BUSINESS_HOURS, label: s._(/*BTDS*/ "") });
      var o = I(t);
      return (
        o != null && n.push({ value: g.SUGGESTED_HOURS, label: k(o) }),
        n.push(
          { value: g.MON_FRI, label: C[g.MON_FRI].label },
          { value: g.MON_SAT, label: C[g.MON_SAT].label },
          { value: g.DAILY, label: C[g.DAILY].label },
        ),
        n
      );
    }
    function ne(e, t) {
      return e != null
        ? g.BUSINESS_HOURS
        : I(t) != null
          ? g.SUGGESTED_HOURS
          : g.MON_SAT;
    }
    function re(e, t, n, r) {
      t === void 0 && (t = "ADVERTISER");
      var a;
      if (e === g.BUSINESS_HOURS) a = n != null ? n : null;
      else if (e === g.SUGGESTED_HOURS) a = I(r);
      else {
        var i, l;
        a = (i = (l = C[e]) == null ? void 0 : l.schedule) != null ? i : null;
      }
      return a == null
        ? null
        : a.map(function (e) {
            var n;
            return babelHelpers.extends(
              {},
              e,
              ((n = {}),
              (n[o("AdsApiScheduleObjectFields").TIMEZONE_TYPE] = t),
              n),
            );
          });
    }
    function oe(e, t, n) {
      var r, o;
      return e === g.BUSINESS_HOURS
        ? t != null
          ? t
          : null
        : e === g.SUGGESTED_HOURS
          ? I(n)
          : (r = (o = C[e]) == null ? void 0 : o.schedule) != null
            ? r
            : null;
    }
    function ae(e, t, n) {
      if (e == null || e.length === 0) return null;
      var r = [];
      for (var a of e) a != null && r.push(a);
      if (r.length === 0) return null;
      var i = n != null ? n : "ADVERTISER";
      for (var l of g.members()) {
        var s = re(l, i, t);
        if (
          s != null &&
          o("AdsUEditorCTXBusinessHourDaypartingUtils").compareDayPartArrays(
            r,
            s,
          )
        )
          return l;
      }
      return null;
    }
    function ie(e, t, n, r, o) {
      o === void 0 && (o = !1);
      var a = o ? te(n)[0].value : ne(n),
        i = re(a, void 0, n);
      U(e, t, i != null ? i : [], r);
    }
    function le(e, t, n, a, i, l, s) {
      if (!w(n, t, i)) return !1;
      var u = o(
          "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
        ).enableCTXAMBusinessHourDaypartingPipelineEligibleDefaulting(
          !0,
          "applyCTXBusinessHourAdScheduleForDailyBudget",
        ),
        c =
          a != null ||
          o(
            "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
          ).isInCTXAMBusinessHourDaypartingDefaultingSegments()
            ? o(
                "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
              ).enableCTXAMBusinessHourDaypartingVerticalDefaulting(
                !0,
                "applyCTXBusinessHourAdScheduleForDailyBudget",
              )
            : !1;
      if (!u && !c) return !1;
      var d = a != null ? g.BUSINESS_HOURS : g.DAILY,
        m = re(d, void 0, a, s);
      if (m == null) return !1;
      if (
        (U(
          [].concat(e),
          r("AdsUEditorHostIDs").EDITING,
          m,
          ["day_parting"],
          null,
          r("AdsAPIOptimizationGoals").CONVERSATIONS,
        ),
        l == null)
      )
        return !0;
      for (var p of l)
        (p.siblingIDsWithoutSchedule.length > 0 &&
          U(
            [].concat(p.siblingIDsWithoutSchedule),
            r("AdsUEditorHostIDs").EDITING,
            F,
            ["day_parting"],
          ),
          V(
            [p.campaignGroupID],
            [].concat(p.campaignIDs),
            r("AdsUEditorHostIDs").EDITING,
            !0,
          ));
      return !0;
    }
    function se(e, t) {
      var n = ne(e, t);
      return j(n);
    }
    function ue(e, t) {
      var n = null;
      return (
        e === "business_hours" && (n = t != null ? t : null),
        n != null && n.length > 0 ? E(n) : ""
      );
    }
    function ce(e, t, n, r) {
      return t.size >= 7
        ? [].concat(e)
        : e.filter(function (e) {
            var a = oe(e.value, n, r);
            return a == null
              ? !1
              : a.some(function (e) {
                  var n = e[o("AdsApiScheduleObjectFields").DAYS];
                  return (
                    n != null &&
                    n.some(function (e) {
                      return t.has(e);
                    })
                  );
                });
          });
    }
    function de(e) {
      var t = e.businessHoursSchedule,
        n = e.pageID,
        o = e.scheduleTier,
        a = K(n),
        i = ue(o, t),
        l = "active-feedback",
        u =
          o === "business_hours"
            ? s._(/*BTDS*/ "")
            : o === "suggested_hours"
              ? s._(/*BTDS*/ "")
              : s._(/*BTDS*/ ""),
        c =
          o === "business_hours"
            ? s._(/*BTDS*/ "", [
                s._param(
                  "pageLink",
                  f.jsx(r("GeoLink.react"), {
                    href: a,
                    target: "_blank",
                    children: s._(/*BTDS*/ ""),
                  }),
                ),
                s._param("scheduleDescription", i),
              ])
            : o === "suggested_hours"
              ? s._(/*BTDS*/ "", [
                  s._param("scheduleDescription", i),
                  s._param(
                    "setHoursLink",
                    f.jsx(r("GeoLink.react"), {
                      href: a,
                      target: "_blank",
                      children: s._(/*BTDS*/ ""),
                    }),
                  ),
                ])
              : s._(/*BTDS*/ "", [
                  s._param(
                    "setHoursLink",
                    f.jsx(r("GeoLink.react"), {
                      href: a,
                      target: "_blank",
                      children: s._(/*BTDS*/ ""),
                    }),
                  ),
                ]);
      return f.jsx(r("GeoGuidanceCard.react"), {
        header: f.jsx(r("GeoGuidanceCardHeader.react"), { heading: u }),
        status: l,
        children: f.jsx(r("GeoGuidanceCardContent.react"), {
          children: f.jsx("span", { children: c }),
        }),
      });
    }
    ((de.displayName = de.name + " [from " + i.id + "]"),
      (l.PresetSchedule = g),
      (l.formatScheduleRange = E),
      (l.getCTXPresetScheduleOptions = T),
      (l.getDefaultScheduleTier = D),
      (l.getCTXScheduleForPreset = x),
      (l.getScheduleForPreset = $),
      (l.isInCTXDaypartingOnAMQE = P),
      (l.isEligibleForCTXDaypartingOnAM = N),
      (l.shouldShowCTXDaypartingPFR = M),
      (l.isEligibleForCampaignSchedulingDailyBudget = w),
      (l.getEffectiveBudgetMode = A),
      (l.FULL_DAY_SCHEDULE = F),
      (l.matchPresetFromSchedule = O),
      (l.clearCTXDaypartingForIneligibleGoal = B),
      (l.turnOffCampaignGroupDayPartingAfterDispatch = W),
      (l.isFullDaySchedule = q),
      (l.dispatchCampaignScheduleChange = U),
      (l.dispatchCampaignGroupToggleDayParting = V),
      (l.setCTXDefaultScheduleForDailyBudget = H),
      (l.applyCTXBusinessHourAdScheduleForDailyBudget = G),
      (l.getScheduleTier = z),
      (l.getScheduleTierForPreset = j),
      (l.isScheduleTrimmingEnabled = X),
      (l.getCampaignDateRangeDays = Y),
      (l.trimScheduleToCampaignDays = J),
      (l.filterPresetOptionsByCampaignDays = Z),
      (l.CTXDaypartingInfoBanner = ee),
      (l.getCTXPresetScheduleOptionsWithBusinessHours = te),
      (l.getDefaultScheduleTierWithBusinessHours = ne),
      (l.getCTXScheduleForPresetWithBusinessHours = re),
      (l.getScheduleForPresetWithBusinessHours = oe),
      (l.matchPresetFromScheduleWithBusinessHours = ae),
      (l.setCTXDefaultScheduleForDailyBudgetWithBusinessHours = ie),
      (l.applyCTXBusinessHourAdScheduleForDailyBudgetWithBusinessHours = le),
      (l.getScheduleTierWithBusinessHours = se),
      (l.filterPresetOptionsByCampaignDaysWithBusinessHours = ce),
      (l.CTXDaypartingInfoBannerWithBusinessHours = de));
  },
  226,
);
