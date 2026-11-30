__d(
  "AdsRuleDialogActiveRulesReducerPlugins",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, { selection: n.selection });
        },
      },
      l = {
        reduce: function (t) {
          return babelHelpers.extends({}, t, { selection: { level: "NONE" } });
        },
      };
    ((i.AdsRuleDialogOpenViewActiveRulesReducerPlugin = e),
      (i.AdsRuleDialogCloseViewActiveRulesReducerPlugin = l));
  },
  66,
);
