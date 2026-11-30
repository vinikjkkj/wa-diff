__d(
  "AdsRuleRuleEditErrorReducerPlugin",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            ruleID: n.ruleID,
            error: n.error,
          });
        },
      },
      l = e;
    i.default = l;
  },
  66,
);
