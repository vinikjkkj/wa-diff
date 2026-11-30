__d(
  "updateValueAdjustmentRuleCollectionIDForCampaigns",
  ["AdsCampaignRecordAccessors", "AdsMutators"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = function (t, n, a) {
      var e;
      return o("AdsMutators").chain(
        (e = r("AdsCampaignRecordAccessors")).value_rules_applied.set(
          n != null,
        ),
        e.value_rule_set_id.set(n),
        e.value_adjustment_rule_collection_id.set(n),
        e.value_rules_entry_point.set(n != null && a != null ? a : null),
      )(t);
    };
    l.updateValueAdjustmentRuleCollectionIDForCampaignRecord = e;
  },
  98,
);
