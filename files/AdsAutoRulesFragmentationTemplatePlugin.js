__d(
  "AdsAutoRulesFragmentationTemplatePlugin",
  [
    "fbt",
    "invariant",
    "ix",
    "AdRuleEvaluationType",
    "AdsLearnMore.react",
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
      m = "2720085414702598",
      p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ ""),
      f = s._(/*BTDS*/ ""),
      g = function () {
        return d.jsx(r("AdsLearnMore.react"), {
          cmsID: "380468733452428",
          dialogWidth: 1200,
          label: _,
        });
      },
      h = {
        type: "rules/templates",
        key: "fragmentation",
        urlKey: "fragmentation",
        enabledLevels: r("immutable").Set(["CAMPAIGN", "CAMPAIGN_GROUP"]),
        createDialogTitle: s._(/*BTDS*/ "", [s._param("description text", f)]),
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
          s._param("help link", g()),
        ]),
        heading: f,
        subHeading: s._(/*BTDS*/ ""),
        evaluationType: r("AdRuleEvaluationType").FRAGMENTATION,
        evaluationFilterField: "is_affected_by_fragmentation",
        isAccountLevelRule: !0,
        hideConditionBlock: !0,
        hideTimeRangeBlock: !0,
        getIcon: function () {
          return d.jsx(r("IPB4BImage.react"), { src: c("164184") });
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
                o("AdsRuleActionItemsUtils").AUDIENCE_CONSOLIDATION_ITEM,
                o("AdsRuleActionItemsUtils").NOTIFICATION_ITEM,
              ];
            case o("AdsRuleFlowTypes").ImpactedObjectType.ADGROUP:
              u(0, 54104);
          }
        },
        getActionValidity: function (t, n) {
          if (n === o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN)
            switch (t) {
              case "NOTIFICATION":
                return { enabled: !0, info: s._(/*BTDS*/ "") };
              default:
                break;
            }
          return null;
        },
        ruleInputConfig: {
          defaultAction: "DYNAMIC",
          defaultScheduleType: o("AdsRuleFlowTypes").ScheduleType.DAILY,
          defaultSelection: { level: "CAMPAIGN", campaigns: [] },
          impactedObjectType: o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN,
          ruleDefaultName: f,
        },
        isSupportedForAdAccount: function (t) {
          return !1;
        },
      },
      y = h;
    l.default = y;
  },
  226,
);
