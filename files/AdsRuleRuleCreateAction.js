__d(
  "AdsRuleRuleCreateAction",
  [
    "AdsRuleActiveRulesProvider",
    "AdsRuleActiveRulesResetDataReducerPlugin",
    "AdsRuleDialogProvider",
    "AdsRuleDialogReducerPlugins",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsRuleActiveRulesResetDataReducerPlugin"),
            n("AdsRuleActiveRulesProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsRuleDialogReducerPlugins")
              .AdsRuleRuleCreateActionReducerPlugin,
            n("AdsRuleDialogProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsRuleActionTypes.RULE.CREATE",
      void 0,
      void 0,
      function (e) {
        return function (n, r) {
          e(n, r);
        };
      },
    );
    a.exports = e;
  },
  null,
);
