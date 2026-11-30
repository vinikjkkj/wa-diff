__d(
  "AdsRuleValidationUtils",
  [
    "AdRuleEvaluationType",
    "AdRuleExecutionType",
    "AdsAutoApplyConfig",
    "AdsRuleAPIExecutionOptionsUtils",
    "AdsRuleAttributionWindowUtils",
    "AdsRuleFlowTypes",
    "AdsRuleUtils",
    "isTruthy",
    "memoize",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("memoize")(function () {
        var e;
        return new Set([
          (e = r("AdRuleExecutionType")).CHANGE_BID,
          e.CHANGE_BUDGET,
          e.NOTIFICATION,
          e.PAUSE,
          e.UNPAUSE,
          e.CHANGE_CAMPAIGN_BUDGET,
          e.REBALANCE_BUDGET,
          e.AUDIENCE_CONSOLIDATION,
          e.ENABLE_AUTOFLOW,
          e.ENABLE_ADVANTAGE_PLUS_CREATIVE,
          e.ENABLE_GEN_UNCROP,
          e.ENABLE_ADVANTAGE_PLUS_PLACEMENTS,
          e.AD_RECOMMENDATION_APPLY,
        ]);
      }),
      s = r("memoize")(function () {
        var e;
        return new Set([
          (e = r("AdRuleEvaluationType")).SCHEDULE,
          e.AUCTION_OVERLAP,
          e.LEARNING_LIMITED,
          e.FRAGMENTATION,
          e.ADVANTAGE_PLUS_CREATIVE,
        ]);
      });
    function u(e) {
      return e.filter(c);
    }
    function c(t) {
      if (!t.is_for_account) return !1;
      var n = t.execution_spec.execution_type;
      if (!e().has(n)) return !1;
      var r = t.evaluation_spec.evaluation_type;
      if (
        !(
          s().has(r) ||
          o("AdsAutoApplyConfig").getAutoApplyEvaluationActionMap(r) != null
        ) ||
        !t.schedule_spec ||
        !t.schedule_spec.schedule_type
      )
        return !1;
      var a = o(
        "AdsRuleAPIExecutionOptionsUtils",
      ).getValueFromExecutionOptionsOrNull(
        "alert_preferences",
        t.execution_spec.execution_options,
      );
      if (a) {
        var i = a.instant,
          l = a.summary;
        if (i && i.trigger !== "CHANGE") return !1;
        if (l && l.trigger !== "CHANGE") return !1;
      }
      return !0;
    }
    function d(e) {
      var t = e.name,
        n = !!t && t.trim().length > 0;
      if (!n) return !1;
      var a = e.action,
        i = e.impactedObjectType,
        l = o("AdsRuleUtils").getChangeMoneyActionOrNull(a);
      if (l) {
        if (i === o("AdsRuleFlowTypes").ImpactedObjectType.ADGROUP) return !1;
        var s = l.change_spec;
        if (s.amount === 0 || (s.limit == null && s.target_field == null))
          return !1;
        var u = s.limit;
        if (r("isTruthy")(u) && Array.isArray(u) && u[0] > u[1]) return !1;
      }
      var c = o("AdsRuleAttributionWindowUtils").getErrorMessage(
        e.attributionWindow,
      );
      if (r("isTruthy")(c)) return !1;
      var d = e.subscribers,
        p = !!d && d.length > 0;
      return !(!p || !m(e.schedule));
    }
    function m(e) {
      var t = e.schedule_type;
      switch (t) {
        case o("AdsRuleFlowTypes").ScheduleType.DAILY:
        case o("AdsRuleFlowTypes").ScheduleType.SEMI_HOURLY:
        case o("AdsRuleFlowTypes").ScheduleType.HOURLY:
        case o("AdsRuleFlowTypes").ScheduleType.API_CUSTOM:
          return !0;
        case o("AdsRuleFlowTypes").ScheduleType.CUSTOM: {
          var n = e.detailed_daily_schedule;
          if (
            !n ||
            n.filter(function (e) {
              return e.enabled;
            }).length === 0
          )
            return !1;
          break;
        }
      }
      return !0;
    }
    function p(e) {
      return (
        e.action.action_type === "PAUSE" ||
        e.action.action_type === "UNPAUSE" ||
        e.action.action_type === "NOTIFICATION"
      );
    }
    function _(e, t) {
      var n = e.template === "a_custom_rule",
        r =
          t ===
            o("AdsRuleFlowTypes").SelectedAdObjectBudgetType
              .ALL_CAMPAIGN_GROUP_BUDGET ||
          t ===
            o("AdsRuleFlowTypes").SelectedAdObjectBudgetType
              .HAS_CAMPAIGN_GROUP_BUDGET;
      return n && r && p(e);
    }
    function f(e, t, n) {
      var r = !1;
      if (e.selection.level === "CAMPAIGN") r = _(e, t);
      else if (e.selection.level === "ADGROUP") r = _(e, t);
      else if (
        e.selection.level === "NONE" &&
        e.impactedObjectType !==
          o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN_GROUP
      ) {
        var a;
        r = (a = p(e) && n) != null ? a : !1;
      }
      return r;
    }
    ((l.filterForTable = u),
      (l.shouldRuleBeVisible = c),
      (l.isValidRule = d),
      (l.isValidSchedule = m),
      (l.isRuleHarmfulForCBO = f));
  },
  98,
);
