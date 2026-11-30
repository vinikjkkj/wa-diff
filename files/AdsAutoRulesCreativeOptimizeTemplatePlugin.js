__d(
  "AdsAutoRulesCreativeOptimizeTemplatePlugin",
  [
    "fbt",
    "ix",
    "AdRuleEvaluationType",
    "AdsAutoflowGuidanceConstants",
    "AdsAutomateRulesCommonConstants",
    "AdsCreativeAutomatedRulesConstants",
    "AdsRuleActionItemsUtils",
    "AdsRuleFlowTypes",
    "IPB4BImage.react",
    "immutable",
    "react",
    "vulture",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e,
      c = e || (e = o("react")),
      d = {
        type: "rules/templates",
        key: "creative_optimization",
        urlKey: "creative_optimization",
        enabledLevels: r("immutable").Set([
          "CAMPAIGN",
          "CAMPAIGN_GROUP",
          "ADGROUP",
        ]),
        createDialogTitle: o("AdsCreativeAutomatedRulesConstants")
          .CREATE_DIALOG_TITLE,
        templateRuleName: o("AdsCreativeAutomatedRulesConstants")
          .TEMPLATE_RULE_NAME,
        conditionText: o("AdsCreativeAutomatedRulesConstants")
          .TURN_ON_AUTOFLOW_CONDITION_TEXT,
        rulePreviewConditionText: o("AdsCreativeAutomatedRulesConstants")
          .RULES_PREVIEW_CONDITION_TEXT,
        getCreateDialogRuleDescription: function () {
          return o("AdsCreativeAutomatedRulesConstants")
            .CREATIVE_DIALOG_RULE_DESCRIPTION;
        },
        quickCreationEnabled: !0,
        learnMoreLabel: o("AdsCreativeAutomatedRulesConstants")
          .ACTION_SUBHEADER_LEARN_MORE_CONTEXT,
        learnMoreCmsID: o("AdsAutoflowGuidanceConstants")
          .AUTOFLOW_GUIDANCE_LEARN_MORE_CMS_ID,
        actionSubheaderText: s._(/*BTDS*/ "", [
          s._param(
            "description text",
            o("AdsCreativeAutomatedRulesConstants").ACTION_SUB_HEADER_TEXT,
          ),
          s._param(
            "help link",
            o("AdsAutomateRulesCommonConstants").getLearnMoreLink(
              o("AdsAutomateRulesCommonConstants")
                .ACTION_SUBHEADER_LEARN_MORE_CONTEXT,
              o("AdsAutomateRulesCommonConstants")
                .ACTION_SUBHEADER_LEARN_MORE_CMS_ID,
            ),
          ),
        ]),
        heading: o("AdsCreativeAutomatedRulesConstants").CREATE_DIALOG_HEADING,
        subHeading: o("AdsCreativeAutomatedRulesConstants")
          .CREATE_DIALOG_SUB_HEADING,
        evaluationType: r("AdRuleEvaluationType").AUTOFLOW,
        evaluationFilterField: "can_adopt_autoflow",
        isAccountLevelRule: !0,
        hideConditionBlock: !0,
        hideTimeRangeBlock: !0,
        getIcon: function () {
          return c.jsx(r("IPB4BImage.react"), { src: u("267770") });
        },
        scheduleTypes: [
          o("AdsRuleFlowTypes").ScheduleType.DAILY,
          o("AdsRuleFlowTypes").ScheduleType.CUSTOM,
        ],
        getDefaultApplyToGroupType: function () {
          return o("AdsRuleFlowTypes").RuleApplyToGroupOption.ALL_L1;
        },
        allowedApplyToGroup: function () {
          return [];
        },
        getActionMenuConfig: function (t, n) {
          switch ((r("vulture")("93XJ_arfsw8DlpMMjy3ZJ9oCn3E="), t)) {
            case o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN_GROUP:
            case o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN:
            case o("AdsRuleFlowTypes").ImpactedObjectType.ADGROUP:
              return [
                o("AdsRuleActionItemsUtils").ENABLE_AUTOFLOW_ITEM,
                o("AdsRuleActionItemsUtils").NOTIFICATION_ITEM,
              ];
          }
        },
        getActionSelectorText: function (t, n) {
          switch (t) {
            case "ENABLE_AUTOFLOW":
              return o("AdsCreativeAutomatedRulesConstants")
                .TURN_ON_AUTOFLOW_LEARN_ACTION_CONTENT;
            case "NOTIFICATION":
              return o("AdsCreativeAutomatedRulesConstants")
                .NOTIFICATION_ACTION_LABEL;
          }
          return null;
        },
        getActionValidity: function (t, n) {
          switch (t) {
            case "NOTIFICATION":
              return {
                enabled: !0,
                info: o("AdsCreativeAutomatedRulesConstants")
                  .NOTIFICATION_TOOLTIP_CONTENT,
              };
            case "ENABLE_AUTOFLOW":
              return {
                enabled: !0,
                info: s._(/*BTDS*/ "", [
                  s._param(
                    "description text",
                    o("AdsCreativeAutomatedRulesConstants")
                      .ACTION_ITEM_ENABLE_AUTOFLOW_TOOLTIP,
                  ),
                  s._param(
                    "help link",
                    o("AdsAutomateRulesCommonConstants").getLearnMoreLink(
                      o("AdsCreativeAutomatedRulesConstants")
                        .TURN_ON_AUTOFLOW_LEARN_MORE_LABEL,
                      o("AdsAutoflowGuidanceConstants")
                        .AUTOFLOW_GUIDANCE_LEARN_MORE_CMS_ID,
                    ),
                  ),
                ]),
              };
            default:
              break;
          }
          return null;
        },
        ruleInputConfig: {
          defaultAction: "DYNAMIC",
          defaultScheduleType: o("AdsRuleFlowTypes").ScheduleType.SEMI_HOURLY,
          defaultSelection: { level: "ADGROUP", adgroups: [] },
          impactedObjectType: o("AdsRuleFlowTypes").ImpactedObjectType.ADGROUP,
          ruleDefaultName: o("AdsCreativeAutomatedRulesConstants")
            .CREATE_DIALOG_HEADING,
        },
        isSupportedForAdAccount: function (t) {
          return !1;
        },
      },
      m = d;
    l.default = m;
  },
  226,
);
