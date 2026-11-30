__d(
  "AdsAutoRulesAuctionOverlapTemplatePlugin",
  [
    "fbt",
    "invariant",
    "ix",
    "AdRuleEvaluationType",
    "AdsAutomateRulesCommonConstants",
    "AdsRuleActionItemsUtils",
    "AdsRuleFlowTypes",
    "IPB4BImage.react",
    "immutable",
    "react",
  ],
  function (t, n, r, o, a, i, l, s, u, c) {
    "use strict";
    var e,
      d = e || (e = o("react")),
      m = "537699989762051",
      p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ ""),
      f = {
        type: "rules/templates",
        key: "auction_overlap",
        urlKey: "auction_overlap",
        enabledLevels: r("immutable").Set(["CAMPAIGN", "CAMPAIGN_GROUP"]),
        createDialogTitle: s._(/*BTDS*/ "", [s._param("description text", _)]),
        templateRuleName: s._(/*BTDS*/ ""),
        rulePreviewConditionText: s._(/*BTDS*/ ""),
        conditionText: s._(/*BTDS*/ ""),
        getCreateDialogRuleDescription: function () {
          return s._(/*BTDS*/ "");
        },
        quickCreationEnabled: !0,
        learnMoreLabel: s._(/*BTDS*/ ""),
        learnMoreCmsID: m,
        actionSubheaderText: s._(/*BTDS*/ "", [
          s._param("description text", p),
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
        heading: _,
        subHeading: s._(/*BTDS*/ ""),
        hideConditionBlock: !0,
        hideTimeRangeBlock: !0,
        isAccountLevelRule: !0,
        evaluationType: r("AdRuleEvaluationType").AUCTION_OVERLAP,
        evaluationFilterField: "is_affected_by_auction_overlap",
        getIcon: function () {
          return d.jsx(r("IPB4BImage.react"), { src: c("13041") });
        },
        scheduleTypes: [
          o("AdsRuleFlowTypes").ScheduleType.DAILY,
          o("AdsRuleFlowTypes").ScheduleType.CUSTOM,
        ],
        getDefaultApplyToGroupType: function () {
          return o("AdsRuleFlowTypes").RuleApplyToGroupOption.ALL_L2;
        },
        allowedApplyToGroup: function () {
          return [];
        },
        getActionMenuConfig: function (t, n) {
          switch (t) {
            case o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN_GROUP:
            case o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN:
              return [
                o("AdsRuleActionItemsUtils")
                  .ADJUST_BUDGET_IN_REMAINING_CAMPAIGNS_AND_TURN_OFF,
                o("AdsRuleActionItemsUtils").PAUSE_ITEM,
                o("AdsRuleActionItemsUtils").NOTIFICATION_ITEM,
              ];
            case o("AdsRuleFlowTypes").ImpactedObjectType.ADGROUP:
              u(0, 54105);
          }
        },
        getActionSelectorText: function (t, n) {
          if (n === o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN)
            switch (t) {
              case "PAUSE":
                return s._(/*BTDS*/ "");
              default:
                break;
            }
          return null;
        },
        getActionValidity: function (t, n) {
          if (n === o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN)
            switch (t) {
              case "PAUSE":
                return { enabled: !0, info: s._(/*BTDS*/ "") };
              case "NOTIFICATION":
                return { enabled: !0, info: s._(/*BTDS*/ "") };
              default:
                break;
            }
          return null;
        },
        ruleInputConfig: {
          ruleDefaultName: _,
          defaultAction: "PAUSE",
          defaultScheduleType: o("AdsRuleFlowTypes").ScheduleType.DAILY,
          defaultSelection: { level: "CAMPAIGN", campaigns: [] },
          impactedObjectType: o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN,
        },
        isSupportedForAdAccount: function (t) {
          return !1;
        },
      },
      g = f;
    l.default = g;
  },
  226,
);
