__d(
  "AdsAutoRulesCustomRuleTemplatePlugin",
  [
    "fbt",
    "ix",
    "AdRuleEvaluationType",
    "AdsAutoRulesTemplateStrings",
    "AdsRuleActionItemsUtils",
    "AdsRuleFlowTypes",
    "IPB4BImage.react",
    "immutable",
    "react",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e,
      c = e || (e = o("react")),
      d = "1694779440789213",
      m = {
        type: "rules/templates",
        key: "a_custom_rule",
        urlKey: "custom_rule",
        enabledLevels: r("immutable").Set([
          "ADGROUP",
          "CAMPAIGN",
          "CAMPAIGN_GROUP",
          "NONE",
        ]),
        createDialogTitle: s._(/*BTDS*/ ""),
        getCreateDialogRuleDescription: o("AdsAutoRulesTemplateStrings")
          .getCreateRuleDescription,
        learnMoreCmsID: d,
        heading: s._(/*BTDS*/ ""),
        subHeading: s._(/*BTDS*/ ""),
        evaluationType: r("AdRuleEvaluationType").SCHEDULE,
        isAccountLevelRule: !1,
        getIcon: function () {
          return c.jsx(r("IPB4BImage.react"), { src: u("13040") });
        },
        scheduleTypes: [
          o("AdsRuleFlowTypes").ScheduleType.SEMI_HOURLY,
          o("AdsRuleFlowTypes").ScheduleType.DAILY,
          o("AdsRuleFlowTypes").ScheduleType.CUSTOM,
        ],
        allowedApplyToGroup: function () {
          var e;
          return [
            (e = o("AdsRuleFlowTypes")).RuleApplyToGroupOption.ALL_L3,
            e.RuleApplyToGroupOption.ALL_L2,
            e.RuleApplyToGroupOption.ALL_L1,
            e.RuleApplyToGroupOption.SELECTED_L3,
            e.RuleApplyToGroupOption.SELECTED_L2,
            e.RuleApplyToGroupOption.SELECTED_L1,
            e.RuleApplyToGroupOption.ALL_L2_WITHIN_L3,
            e.RuleApplyToGroupOption.ALL_L1_WITHIN_L3,
            e.RuleApplyToGroupOption.ALL_L1_WITHIN_L2,
            e.RuleApplyToGroupOption.PAUSED_L3,
            e.RuleApplyToGroupOption.PAUSED_L2,
            e.RuleApplyToGroupOption.PAUSED_L1,
            e.RuleApplyToGroupOption.PAUSED_L2_WITHIN_L3,
            e.RuleApplyToGroupOption.PAUSED_L1_WITHIN_L3,
            e.RuleApplyToGroupOption.PAUSED_L1_WITHIN_L2,
          ];
        },
        getActionMenuConfig: function (t, n) {
          return o("AdsRuleActionItemsUtils").getCustomRuleActionMenuConfig(
            t,
            n,
          );
        },
        ruleInputConfig: {
          defaultAction: "DYNAMIC",
          defaultScheduleType: o("AdsRuleFlowTypes").ScheduleType.SEMI_HOURLY,
          defaultSelection: { level: "NONE" },
        },
        isSupportedForAdAccount: function (t) {
          return !0;
        },
      },
      p = m;
    l.default = p;
  },
  226,
);
