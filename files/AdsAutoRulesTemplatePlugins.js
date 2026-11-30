__d(
  "AdsAutoRulesTemplatePlugins",
  [
    "AdsAutoRulesAdvantagePlusCreativeTemplatePlugin",
    "AdsAutoRulesAuctionOverlapTemplatePlugin",
    "AdsAutoRulesCreativeOptimizeTemplatePlugin",
    "AdsAutoRulesCustomRuleTemplatePlugin",
    "AdsAutoRulesFragmentationTemplatePlugin",
    "adsPluginsFactory",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("adsPluginsFactory")(function () {
      return [
        n("AdsAutoRulesCustomRuleTemplatePlugin"),
        n("AdsAutoRulesAdvantagePlusCreativeTemplatePlugin"),
        n("AdsAutoRulesAuctionOverlapTemplatePlugin"),
        n("AdsAutoRulesCreativeOptimizeTemplatePlugin"),
        n("AdsAutoRulesFragmentationTemplatePlugin"),
      ];
    });
    a.exports = e;
  },
  null,
);
