__d(
  "AdsRuleConversionUtils",
  [
    "invariant",
    "AdLimitResetPeriod",
    "AdRuleEvaluationType",
    "AdRuleExecutionType",
    "AdRuleTimePreset",
    "AdsAutoApplyConfig",
    "AdsAutoRulesTemplatePlugins",
    "AdsCMFilter",
    "AdsCMFilterFieldConfig",
    "AdsCMFilterSet",
    "AdsCMFilterSetUtil",
    "AdsCMFilterValueConfig",
    "AdsGenericFilterFieldConfigUtil",
    "AdsGenericFilterOperatorConfig",
    "AdsObjectTypes",
    "AdsRuleAPIExecutionOptionsUtils",
    "AdsRuleAttributionWindowUtils",
    "AdsRuleConditionPlugins",
    "AdsRuleConditionUtils",
    "AdsRuleFilterFieldUtils",
    "AdsRuleFlowTypes",
    "AdsRuleScheduleUtils",
    "AdsRuleUtils",
    "AdsRuleValidationUtils",
    "distinctArray",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d = new Map([
        [
          o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN,
          (c = r("AdRuleExecutionType")).CHANGE_BUDGET,
        ],
        [
          o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN_GROUP,
          c.CHANGE_CAMPAIGN_BUDGET,
        ],
      ]),
      m = new Map([
        ["ENABLE_AUTOFLOW", c.ENABLE_AUTOFLOW],
        ["ENABLE_ADVANTAGE_PLUS_CREATIVE", c.ENABLE_ADVANTAGE_PLUS_CREATIVE],
      ]);
    function p(e) {
      var t;
      return (t = r("AdsAutoRulesTemplatePlugins")
        .getArray()
        .find(function (t) {
          return t.evaluationType === e.evaluation_type;
        })) == null
        ? void 0
        : t.key;
    }
    function _(e) {
      return r("AdsAutoRulesTemplatePlugins")
        .getArray()
        .find(function (t) {
          return t.key === e;
        });
    }
    function f(e, t) {
      for (var n = 0; n < t.length; n++)
        if (t[n].field === e) return t[n].value;
      return null;
    }
    function g(e, t) {
      var n = o(
        "AdsRuleAPIExecutionOptionsUtils",
      ).getValueFromExecutionOptionsOrNull(e, t);
      return (n || s(0, 3672), n);
    }
    function h(e) {
      var t = [
        "attribution_window",
        "automated_ads_type",
        "entity_type",
        "id_blocks",
        "time_preset",
      ];
      return e.filter(function (e) {
        return !t.includes(e.field);
      });
    }
    function y(e, t) {
      var n = e.filters,
        a = h(n),
        i = e.evaluation_type;
      if (i === r("AdRuleEvaluationType").SCHEDULE && a.length) {
        var l = a.map(function (e) {
            var t = r("AdsGenericFilterFieldConfigUtil").parsePrefixedField(
              r("AdsCMFilterFieldConfig"),
              e.field,
            );
            if (!t) return [];
            var n = t[t.length - 1];
            return (
              n && (e.field = n),
              t.length > 1 ? t.slice(0, t.length - 1) : []
            );
          }),
          s = a
            .map(function (e, t) {
              return [e, l[t]];
            })
            .filter(function (e) {
              return o("AdsRuleFilterFieldUtils").isMetricField(e[0].field);
            }),
          u = s.map(function (e) {
            return e[0];
          });
        l = s.map(function (e) {
          return e[1];
        });
        var c = b(e.filters, t),
          d = r("AdsCMFilterSetUtil").fromAPI(u, String(c));
        if (d) {
          var m = d.values.map(function (e, t) {
            return new (r("AdsCMFilter"))(
              e.field,
              e.operator,
              e.value,
              e.extraRenderingProps,
              l[t],
            );
          });
          d = new (r("AdsCMFilterSet"))(m);
        }
        return { filterSet: d };
      }
      return { filterSet: null };
    }
    function C(e, t) {
      if (e) {
        for (var n of t) {
          if (o("AdsRuleConditionUtils").getCampaignGroupIDField() === n.field)
            return n.operator === "EQUAL"
              ? { level: "CAMPAIGN_GROUP", campaign_groups: ["" + n.value] }
              : {
                  level: "CAMPAIGN_GROUP",
                  campaign_groups: n.value.map(function (e) {
                    return "" + e;
                  }),
                };
          if (o("AdsRuleConditionUtils").getCampaignIDField() === n.field)
            return n.operator === "EQUAL"
              ? { level: "CAMPAIGN", campaigns: ["" + n.value] }
              : {
                  level: "CAMPAIGN",
                  campaigns: n.value.map(function (e) {
                    return "" + e;
                  }),
                };
          if (o("AdsRuleConditionUtils").getAdgroupIDField() === n.field)
            return n.operator === "EQUAL"
              ? { level: "ADGROUP", adgroups: ["" + n.value] }
              : {
                  level: "ADGROUP",
                  adgroups: n.value.map(function (e) {
                    return "" + e;
                  }),
                };
        }
        return { level: "NONE" };
      }
      return s(!1, "we shouldn't have rule that are not account level");
    }
    function b(e, t) {
      return M(t || f("entity_type", e));
    }
    function v(e) {
      var t = o("AdsRuleValidationUtils").shouldRuleBeVisible(e);
      if (!t) return null;
      e.schedule_spec || s(0, 53854);
      var n = o("AdsRuleScheduleUtils").getScheduleSpecFromAPI(e.schedule_spec),
        r = e.evaluation_spec,
        a = e.execution_spec,
        i = p(r),
        l = T(
          o(
            "AdsRuleAPIExecutionOptionsUtils",
          ).getValueFromExecutionOptionsOrNull(
            "alert_preferences",
            a.execution_options,
          ),
          o(
            "AdsRuleAPIExecutionOptionsUtils",
          ).getValueFromExecutionOptionsOrNull("user_ids", a.execution_options),
        ),
        u = f("attribution_window", r.filters),
        c = D(u ? u.toLowerCase() : null),
        d = f("time_preset", r.filters),
        m = b(e.evaluation_spec.filters, e.entity_type),
        _ = y(e.evaluation_spec, e.entity_type);
      return {
        action: k(e.execution_spec, e.evaluation_spec),
        alertTypes: l,
        attributionWindow: c,
        createdBy: e.created_by,
        createdTime: e.created_time,
        disableErrorCode: e.disable_error_code,
        id: e.id,
        impactedObjectType: m,
        filter: _,
        loadState: null,
        name: e.name,
        schedule: n,
        selection: C(e.is_for_account, e.evaluation_spec.filters),
        status: e.status,
        timePreset: d,
        template: i,
      };
    }
    function S(e) {
      for (var t of e)
        if (
          t.field === "budget_reset_period" ||
          o("AdsRuleConditionUtils").getBudgetResetPeriodField() === t.field ||
          o("AdsRuleConditionUtils").getCampaignBudgetResetPeriodField() ===
            t.field
        )
          return t.value.length !== 1 ? null : t.value[0];
      return null;
    }
    function R(e, t, n) {
      var o = n.target_field;
      return e === r("AdLimitResetPeriod").DAY
        ? o
          ? "SCALE_DAILY_BUDGET"
          : t.amount >= 0
            ? "INCREASE_DAILY_BUDGET"
            : "DECREASE_DAILY_BUDGET"
        : o
          ? "SCALE_LIFETIME_BUDGET"
          : t.amount >= 0
            ? "INCREASE_LIFETIME_BUDGET"
            : "DECREASE_LIFETIME_BUDGET";
    }
    function L(e, t) {
      return t.target_field
        ? "SCALE_BID"
        : e.amount >= 0
          ? "INCREASE_BID"
          : "DECREASE_BID";
    }
    var E =
      ((e = {}),
      (e[c.AUDIENCE_CONSOLIDATION] = "AUDIENCE_CONSOLIDATION"),
      (e[c.ENABLE_AUTOFLOW] = "ENABLE_AUTOFLOW"),
      (e[c.ENABLE_ADVANTAGE_PLUS_CREATIVE] = "ENABLE_ADVANTAGE_PLUS_CREATIVE"),
      (e[c.UPDATE_AA_BUDGET] = "UPDATE_AA_BUDGET"),
      (e[c.PING_ENDPOINT] = "PING_ENDPOINT"),
      (e[c.PAUSE] = "PAUSE"),
      (e[c.UNPAUSE] = "UNPAUSE"),
      (e[c.ROTATION] = "ROTATION"),
      (e[c.PAUSE_AND_DUPLICATE] = "PAUSE_AND_DUPLICATE"),
      (e[c.MOVE_BUDGET] = "MOVE_BUDGET"),
      (e[c.ACTIVATE_CREATIVE_REFRESH] = "ACTIVATE_CREATIVE_REFRESH"),
      (e[c.DEACTIVATE_CREATIVE_REFRESH] = "DEACTIVATE_CREATIVE_REFRESH"),
      (e[c.NOTIFICATION] = "NOTIFICATION"),
      (e[c.ENABLE_GEN_UNCROP] = "ENABLE_GEN_UNCROP"),
      e);
    function k(e, t) {
      var n = {},
        a = t.evaluation_type,
        i = e.execution_type,
        l = o(
          "AdsRuleAPIExecutionOptionsUtils",
        ).getValueFromExecutionOptionsOrNull("user_ids", e.execution_options);
      l && (n.user_ids = l);
      var u = o(
        "AdsRuleAPIExecutionOptionsUtils",
      ).getValueFromExecutionOptionsOrNull(
        "action_frequency",
        e.execution_options,
      );
      if (
        (u && (n.action_frequency = Number(u)),
        i === r("AdRuleExecutionType").CHANGE_BUDGET ||
          i === r("AdRuleExecutionType").CHANGE_CAMPAIGN_BUDGET)
      ) {
        var c = S(t.filters),
          d = o(
            "AdsRuleAPIExecutionOptionsUtils",
          ).getValueFromExecutionOptionsOrNull(
            "change_spec",
            e.execution_options,
          ),
          m = I(d);
        return babelHelpers.extends({ action_type: R(c, d, m) }, n, {
          change_spec: m,
        });
      } else {
        if (i === r("AdRuleExecutionType").REBALANCE_BUDGET)
          return babelHelpers.extends(
            {
              action_type: "ADJUST_BUDGET_IN_REMAINING_CAMPAIGNS_AND_TURN_OFF",
            },
            n,
          );
        if (i === r("AdRuleExecutionType").CHANGE_BID) {
          var p = o(
              "AdsRuleAPIExecutionOptionsUtils",
            ).getValueFromExecutionOptionsOrNull(
              "change_spec",
              e.execution_options,
            ),
            _ = I(p);
          return babelHelpers.extends({ action_type: L(p, _) }, n, {
            change_spec: _,
          });
        }
      }
      var f = E[i];
      if (f != null) return babelHelpers.extends({ action_type: f }, n);
      var g = o("AdsAutoApplyConfig").getAutoApplyEvaluationActionMap(a);
      return g != null
        ? babelHelpers.extends({ action_type: g }, n)
        : s(!1, "unsupported api action type %s", i);
    }
    function I(e) {
      var t = e.amount,
        n = e.limit,
        r = e.target_field,
        o = e.unit;
      if (((t = Number(t)), t < 0 && (t = -t), n && typeof n != "number"))
        if (typeof n == "string") n = parseFloat(n);
        else {
          var a = Object.values(n),
            i = a[0];
          typeof i != "number" && (i = parseFloat(i));
          var l = a[1];
          (typeof l != "number" && (l = parseFloat(l)), (n = [i, l]));
        }
      return { amount: t, limit: n, unit: o, target_field: r };
    }
    function T(e, t) {
      var n = ["instant"];
      t && t.length > 0 && n.push("summary");
      var r = e != null && Object.keys(e).length > 0 ? Object.keys(e) : null;
      return new Set(r || n);
    }
    function D(e) {
      if (!e || x(e))
        return o("AdsRuleAttributionWindowUtils").getDefaultAttributionWindow();
      var t = $(e),
        n = P(e);
      return {
        clickAttributionWindow: t,
        viewAttributionWindow: n,
        useDefault: !1,
      };
    }
    function x(e) {
      return e == "account_default" || e == "inline";
    }
    function $(e) {
      switch (e) {
        case "1d_view":
        case "7d_view":
        case "28d_view":
          return "none_click";
        case "1d_click":
        case "1d_view_1d_click":
        case "7d_view_1d_click":
        case "28d_view_1d_click":
          return "1d_click";
        case "7d_click":
        case "1d_view_7d_click":
        case "7d_view_7d_click":
        case "28d_view_7d_click":
          return "7d_click";
        case "28d_click":
        case "default":
        case "7d_view_28d_click":
        case "28d_view_28d_click":
          return "28d_click";
      }
      return s(!1, "unsupported api attribution window %s", e);
    }
    function P(e) {
      switch (e) {
        case "1d_click":
        case "7d_click":
        case "28d_click":
          return "none_view";
        case "1d_view":
        case "1d_view_1d_click":
        case "1d_view_7d_click":
        case "default":
          return "1d_view";
        case "7d_view":
        case "7d_view_1d_click":
        case "7d_view_7d_click":
        case "7d_view_28d_click":
          return "7d_view";
        case "28d_view":
        case "28d_view_7d_click":
        case "28d_view_1d_click":
        case "28d_view_28d_click":
          return "28d_view";
      }
      return s(!1, "unsupported api attribution window %s", e);
    }
    function N(e) {
      switch (e) {
        case o("AdsRuleFlowTypes").ImpactedObjectType.ADGROUP:
          return "AD";
        case o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN:
          return "ADSET";
        case o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN_GROUP:
          return "CAMPAIGN";
      }
      return s(!1, "unexpected ImpactedObjectType %s", e);
    }
    function M(e) {
      switch (e) {
        case "AD":
          return o("AdsRuleFlowTypes").ImpactedObjectType.ADGROUP;
        case "ADSET":
          return o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN;
        case "CAMPAIGN":
          return o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN_GROUP;
      }
      return s(!1, "No impacted object type for entity_type %s", e);
    }
    function w(e) {
      var t = e.clickAttributionWindow,
        n = e.useDefault,
        r = e.viewAttributionWindow;
      if (n) return "account_default";
      var o = {
        "1d_click": {
          none_view: "1d_click",
          "1d_view": "1d_view_1d_click",
          "7d_view": "7d_view_1d_click",
          "28d_view": "28d_view_1d_click",
        },
        "7d_click": {
          none_view: "7d_click",
          "1d_view": "1d_view_7d_click",
          "7d_view": "7d_view_7d_click",
          "28d_view": "28d_view_7d_click",
        },
        "28d_click": {
          none_view: "28d_click",
          "1d_view": "default",
          "7d_view": "7d_view_28d_click",
          "28d_view": "28d_view_28d_click",
        },
        none_click: {
          "1d_view": "1d_view",
          "7d_view": "7d_view",
          "28d_view": "28d_view",
        },
      };
      return o[t][r]
        ? o[t][r]
        : s(
            !1,
            "invalid clickAttributionWindow: %s and viewAttributionWindow: %s pair",
            t,
            r,
          );
    }
    function A(e) {
      var t = {};
      for (var n of e) t[n] = { trigger: "CHANGE" };
      return t;
    }
    function F(e, t) {
      var n = O(e, t);
      return babelHelpers.extends({ status: "ENABLED" }, n);
    }
    function O(e, t) {
      var n = e.action,
        a = e.alertTypes,
        i = e.impactedObjectType,
        l = e.subscribers,
        s = B(n, a, i, l),
        u = [],
        c = U(e.filter, i, e.selection, e.action.action_type, "MATCHING");
      c && (u = u.concat(c.toAPI()));
      var d = _(e.template) || {},
        m = d.evaluationFilterField,
        p = d.evaluationType;
      m && u.push({ field: m, value: "true", operator: "EQUAL" });
      var f = p || r("AdRuleEvaluationType").SCHEDULE,
        g = N(e.impactedObjectType);
      (u.push({ field: "entity_type", value: g, operator: "EQUAL" }),
        u.push({
          field: "time_preset",
          value: e.timePreset,
          operator: "EQUAL",
        }),
        t !== "web_launch" &&
          u.push({
            field: "attribution_window",
            value: w(e.attributionWindow),
            operator: "EQUAL",
          }));
      var h = o("AdsRuleScheduleUtils").getAPIScheduleSpecFromUI(e.schedule);
      return h
        ? {
            execution_spec: s,
            evaluation_spec: { evaluation_type: f, filters: u },
            schedule_spec: h,
            name: e.name,
          }
        : {
            execution_spec: s,
            evaluation_spec: { evaluation_type: f, filters: u },
            name: e.name,
          };
    }
    function B(e, t, n, r) {
      var o = W(e.action_type, n),
        a = [];
      return (
        r &&
          r.length > 0 &&
          a.push({ field: "user_ids", value: r, operator: "EQUAL" }),
        e.action_frequency &&
          a.push({
            field: "action_frequency",
            value: e.action_frequency,
            operator: "EQUAL",
          }),
        t &&
          t.size > 0 &&
          a.push({
            field: "alert_preferences",
            value: A(t),
            operator: "EQUAL",
          }),
        e.action_type === "INCREASE_LIFETIME_BUDGET" ||
        e.action_type === "INCREASE_DAILY_BUDGET" ||
        e.action_type === "DECREASE_LIFETIME_BUDGET" ||
        e.action_type === "DECREASE_DAILY_BUDGET" ||
        e.action_type === "SCALE_LIFETIME_BUDGET" ||
        e.action_type === "SCALE_DAILY_BUDGET" ||
        e.action_type === "INCREASE_BID" ||
        e.action_type === "DECREASE_BID" ||
        e.action_type === "SCALE_BID"
          ? a.push({
              field: "change_spec",
              value: q(e.action_type, e.change_spec),
              operator: "EQUAL",
            })
          : e.action_type ===
              "ADJUST_BUDGET_IN_REMAINING_CAMPAIGNS_AND_TURN_OFF"
            ? a.push({
                field: "rebalance_spec",
                value: { type: "EVEN" },
                operator: "EQUAL",
              })
            : e.action_type === "MOVE_BUDGET_TO_BEST_PERF_CAMPAIGN_AND_TURN_OFF"
              ? a.push({
                  field: "rebalance_spec",
                  value: {
                    type: "PROPORTIONAL",
                    target_field: "",
                    target_count: 1,
                  },
                  operator: "EQUAL",
                })
              : e.action_type === "AUDIENCE_CONSOLIDATION" &&
                a.push({
                  field: "rebalance_spec",
                  value: { type: "EVEN" },
                  operator: "EQUAL",
                }),
        { execution_type: o, execution_options: a }
      );
    }
    function W(e, t) {
      var n = null;
      return (
        e === "INCREASE_LIFETIME_BUDGET" ||
        e === "INCREASE_DAILY_BUDGET" ||
        e === "DECREASE_LIFETIME_BUDGET" ||
        e === "DECREASE_DAILY_BUDGET"
          ? (n = d.get(t))
          : e === "SCALE_LIFETIME_BUDGET" || e === "SCALE_DAILY_BUDGET"
            ? (n = r("AdRuleExecutionType").CHANGE_BUDGET)
            : e === "INCREASE_BID" || e === "DECREASE_BID" || e === "SCALE_BID"
              ? (n = r("AdRuleExecutionType").CHANGE_BID)
              : e === "ADJUST_BUDGET_IN_REMAINING_CAMPAIGNS_AND_TURN_OFF" ||
                  e === "MOVE_BUDGET_TO_BEST_PERF_CAMPAIGN_AND_TURN_OFF"
                ? (n = r("AdRuleExecutionType").REBALANCE_BUDGET)
                : e === "AUDIENCE_CONSOLIDATION"
                  ? (n = r("AdRuleExecutionType").AUDIENCE_CONSOLIDATION)
                  : e === "ENABLE_AUTOFLOW" ||
                      e === "ENABLE_ADVANTAGE_PLUS_CREATIVE"
                    ? (n = m.get(e))
                    : e === "NOTIFICATION"
                      ? (n = r("AdRuleExecutionType").NOTIFICATION)
                      : e === "PING_ENDPOINT"
                        ? (n = r("AdRuleExecutionType").PING_ENDPOINT)
                        : e === "PAUSE"
                          ? (n = r("AdRuleExecutionType").PAUSE)
                          : e === "UNPAUSE"
                            ? (n = r("AdRuleExecutionType").UNPAUSE)
                            : e === "ROTATION"
                              ? (n = r("AdRuleExecutionType").ROTATION)
                              : e === "PAUSE_AND_DUPLICATE"
                                ? (n = r(
                                    "AdRuleExecutionType",
                                  ).PAUSE_AND_DUPLICATE)
                                : e === "ACTIVATE_CREATIVE_REFRESH"
                                  ? (n = r(
                                      "AdRuleExecutionType",
                                    ).ACTIVATE_CREATIVE_REFRESH)
                                  : e === "MOVE_BUDGET"
                                    ? (n = r("AdRuleExecutionType").MOVE_BUDGET)
                                    : e === "UPDATE_AA_BUDGET"
                                      ? (n = r(
                                          "AdRuleExecutionType",
                                        ).UPDATE_AA_BUDGET)
                                      : e === "DEACTIVATE_CREATIVE_REFRESH"
                                        ? (n = r(
                                            "AdRuleExecutionType",
                                          ).DEACTIVATE_CREATIVE_REFRESH)
                                        : s(0, 3673, e),
        r("nullthrows")(n)
      );
    }
    function q(e, t) {
      var n = t.amount,
        r = t.limit,
        o = t.target_field,
        a = t.unit;
      switch (e) {
        case "DECREASE_BID":
        case "DECREASE_DAILY_BUDGET":
        case "DECREASE_LIFETIME_BUDGET":
          n = -n;
          break;
        default:
          break;
      }
      return { amount: n, limit: r, unit: a, target_field: o };
    }
    function U(e, t, n, a, i) {
      var l = [];
      i === "MATCHING" &&
        (l = e.filterSet ? [].concat(e.filterSet.values) : []);
      var s = o("AdsRuleUtils").getObjectTypeFromSelection(n);
      if (s && !o("AdsRuleUtils").isEmptySelection(n)) {
        var u = o("AdsRuleUtils").getIDsFromSelection(n);
        l.push(
          new (r("AdsCMFilter"))(
            r("nullthrows")(
              r("AdsCMFilterSetUtil").objectTypeToNavigationIDFilterConfig(s),
            ).field,
            r("AdsGenericFilterOperatorConfig").IN.operator,
            u,
          ),
        );
      }
      return (
        a === "INCREASE_DAILY_BUDGET" ||
        a === "DECREASE_DAILY_BUDGET" ||
        a === "SCALE_DAILY_BUDGET"
          ? t === o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN
            ? l.push(
                new (r("AdsCMFilter"))(
                  r("AdsCMFilterFieldConfig").BUDGET_RESET_PERIOD.field,
                  r("AdsGenericFilterOperatorConfig").IN.operator,
                  [r("AdLimitResetPeriod").DAY],
                ),
              )
            : t === o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN_GROUP &&
              l.push(
                new (r("AdsCMFilter"))(
                  r("AdsCMFilterFieldConfig").CAMPAIGN_BUDGET_RESET_PERIOD
                    .field,
                  r("AdsGenericFilterOperatorConfig").IN.operator,
                  [r("AdLimitResetPeriod").DAY],
                ),
              )
          : a === "INCREASE_LIFETIME_BUDGET" ||
              a === "DECREASE_LIFETIME_BUDGET" ||
              a === "SCALE_LIFETIME_BUDGET"
            ? t === o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN
              ? l.push(
                  new (r("AdsCMFilter"))(
                    r("AdsCMFilterFieldConfig").BUDGET_RESET_PERIOD.field,
                    r("AdsGenericFilterOperatorConfig").IN.operator,
                    [r("AdLimitResetPeriod").LIFETIME],
                  ),
                )
              : t === o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN_GROUP &&
                l.push(
                  new (r("AdsCMFilter"))(
                    r("AdsCMFilterFieldConfig").CAMPAIGN_BUDGET_RESET_PERIOD
                      .field,
                    r("AdsGenericFilterOperatorConfig").IN.operator,
                    [r("AdLimitResetPeriod").LIFETIME],
                  ),
                )
            : (a === "INCREASE_BID" ||
                a === "DECREASE_BID" ||
                a === "SCALE_BID") &&
              l.push(
                new (r("AdsCMFilter"))(
                  r("AdsCMFilterFieldConfig").IS_AUTOBID.field,
                  r("AdsGenericFilterOperatorConfig").IN.operator,
                  [r("AdsCMFilterValueConfig").IS_NOT_AUTOBID.value],
                ),
              ),
        l.length ? new (r("AdsCMFilterSet"))(l) : null
      );
    }
    function V(e) {
      switch (e) {
        case o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN_GROUP:
          return "campaign";
        case o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN:
          return "ad_set";
        case o("AdsRuleFlowTypes").ImpactedObjectType.ADGROUP:
          return "ad";
      }
      return s(!1, "invalid impacted object type: %s provided", e);
    }
    function H(e) {
      switch (e) {
        case "CAMPAIGN_GROUP":
          return "campaign";
        case "CAMPAIGN":
          return "ad_set";
        case "ADGROUP":
          return "ad";
      }
      return s(!1, "selected impacted object type: %s provided", e);
    }
    function G(e) {
      switch (e) {
        case o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN_GROUP:
          return r("AdsObjectTypes").CAMPAIGN_GROUP;
        case o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN:
          return r("AdsObjectTypes").CAMPAIGN;
        case o("AdsRuleFlowTypes").ImpactedObjectType.ADGROUP:
          return r("AdsObjectTypes").ADGROUP;
      }
      return s(!1, "invalid impacted object type: %s provided", e);
    }
    function z(e, t, n, a) {
      var i = e.action.user_ids || [],
        l = o("AdsRuleConditionPlugins").decorateConditionWithTooltips(
          e.filter,
          n,
        ),
        s = e.selection;
      if (a && a.level === e.selection.level && a.level !== "NONE") {
        var c = o("AdsRuleUtils")
          .getIDsFromSelection(s)
          .concat(o("AdsRuleUtils").getIDsFromSelection(a));
        s = o("AdsRuleUtils").getSelectionFromTypeAndIDs(
          a.level,
          (u || (u = r("distinctArray")))(c),
        );
      }
      var d =
        e.timePreset === r("AdRuleTimePreset").LIFETIME
          ? r("AdRuleTimePreset").MAXIMUM
          : e.timePreset;
      return {
        action: e.action,
        alertTypes: e.alertTypes,
        attributionWindow: e.attributionWindow,
        filter: l,
        impactedObjectType: e.impactedObjectType,
        inputSelection: s,
        name: e.name,
        originalRule: e,
        schedule: e.schedule,
        selection: s,
        subscribers: i,
        timePreset: d,
        template: e.template,
      };
    }
    ((l.getValueFromEvaluationFiltersOrNull = f),
      (l.getValueFromExecutionOptions = g),
      (l.getFilteredFilterListFromAPI = h),
      (l.getFilterFromAPI = y),
      (l.getSelectionFromAPI = C),
      (l.getImpactedObjectTypeFromAPI = b),
      (l.fromAPI = v),
      (l.getBudgetResetPeriodIfPresentFromFilters = S),
      (l.getUIActionSpecFromAPI = k),
      (l.getUIChangeSpecFromAPI = I),
      (l.getAlertTypesFromAPI = T),
      (l.getAttributionWindowFromAPI = D),
      (l.isDefaultAttributionWindow = x),
      (l.getClickAttributionWindowFromAPI = $),
      (l.getViewAttributionWindowFromAPI = P),
      (l.getEntityTypeFromUI = N),
      (l.getImpactedObjectType = M),
      (l.getApiAttributionWindowFromUI = w),
      (l.alertTypesToAlertPreferences = A),
      (l.ruleInputToAPICreate = F),
      (l.ruleInputToAPIEdit = O),
      (l.getAPIExecutionSpecFromUI = B),
      (l.uiActionTypeToExecutionType = W),
      (l.getAPIChangeSpecFromUI = q),
      (l.getOverallAdsCMFilterSetFromUI = U),
      (l.getAdObjectLevelFromImpactedObjectType = V),
      (l.getAdObjectLevelFromSelectedObjectType = H),
      (l.getAdsObjectTypeFromImpactedObjectType = G),
      (l.ruleToInputSpecForEdit = z));
  },
  98,
);
