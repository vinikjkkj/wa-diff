__d(
  "AdsRuleActionItemsUtils",
  ["AdsRuleFlowTypes"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = { type: "item", key: "PAUSE" },
      s = { type: "item", key: "UNPAUSE" },
      u = { type: "item", key: "NOTIFICATION" },
      c = { type: "item", key: "ENABLE_AUTOFLOW" },
      d = { type: "item", key: "ENABLE_ADVANTAGE_PLUS_CREATIVE" },
      m = {
        type: "item",
        key: "ADJUST_BUDGET_IN_REMAINING_CAMPAIGNS_AND_TURN_OFF",
      },
      p = { type: "item", key: "INCREASE_DAILY_BUDGET" },
      _ = { type: "item", key: "INCREASE_LIFETIME_BUDGET" },
      f = { type: "item", key: "INCREASE_BID" },
      g = { type: "item", key: "AUDIENCE_CONSOLIDATION" },
      h = [
        p,
        { type: "item", key: "DECREASE_DAILY_BUDGET" },
        _,
        { type: "item", key: "DECREASE_LIFETIME_BUDGET" },
      ],
      y = [
        { type: "item", key: "SCALE_DAILY_BUDGET" },
        { type: "item", key: "SCALE_LIFETIME_BUDGET" },
      ],
      C = [
        f,
        { type: "item", key: "DECREASE_BID" },
        { type: "item", key: "SCALE_BID" },
      ],
      b = [{ type: "group", key: "#BID", children: C }],
      v = [e, s, u];
    function S(e, t) {
      switch (e) {
        case o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN_GROUP:
          if (
            t ===
              o("AdsRuleFlowTypes").SelectedAdObjectBudgetType
                .ALL_CAMPAIGN_GROUP_BUDGET ||
            t ===
              o("AdsRuleFlowTypes").SelectedAdObjectBudgetType
                .HAS_CAMPAIGN_GROUP_BUDGET ||
            t === o("AdsRuleFlowTypes").SelectedAdObjectBudgetType.UNKNOWN
          ) {
            var n = [{ type: "group", key: "#BUDGET", children: h }];
            return v.concat(n);
          }
          return v;
        case o("AdsRuleFlowTypes").ImpactedObjectType.CAMPAIGN:
          if (
            t ===
              o("AdsRuleFlowTypes").SelectedAdObjectBudgetType
                .ALL_CAMPAIGN_BUDGET ||
            t ===
              o("AdsRuleFlowTypes").SelectedAdObjectBudgetType
                .HAS_CAMPAIGN_GROUP_BUDGET ||
            t === o("AdsRuleFlowTypes").SelectedAdObjectBudgetType.UNKNOWN
          ) {
            var r = [{ type: "group", key: "#BUDGET", children: h.concat(y) }];
            return [].concat(v, r, b);
          }
          return [].concat(v, b);
        case o("AdsRuleFlowTypes").ImpactedObjectType.ADGROUP:
          return v;
      }
    }
    ((l.PAUSE_ITEM = e),
      (l.NOTIFICATION_ITEM = u),
      (l.ENABLE_AUTOFLOW_ITEM = c),
      (l.ENABLE_ADVANTAGE_PLUS_CREATIVE_ITEM = d),
      (l.ADJUST_BUDGET_IN_REMAINING_CAMPAIGNS_AND_TURN_OFF = m),
      (l.AUDIENCE_CONSOLIDATION_ITEM = g),
      (l.getCustomRuleActionMenuConfig = S));
  },
  98,
);
