__d(
  "AdsRuleConditionPlugins",
  ["AdsRuleConditionUtils", "AdsRuleDefaultConditionPlugin"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = e.filterSet,
        r = o("AdsRuleConditionUtils").transformClauses(n, function (e) {
          var r = o("AdsRuleDefaultConditionPlugin").getTooltipForClause(
            e,
            n,
            t,
          );
          return r ? o("AdsRuleConditionUtils").addTooltipToClause(e, r) : e;
        });
      return { filterSet: r };
    }
    l.decorateConditionWithTooltips = e;
  },
  98,
);
