__d(
  "AdsRuleRuleEditErrorAction",
  [
    "AdsRuleAutomationEditDialogProvider",
    "AdsRuleDialogProvider",
    "AdsRuleDialogReducerPlugins",
    "AdsRuleRuleEditErrorReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsRuleDialogReducerPlugins").AdsRuleRuleEditErrorReducerPlugin,
            n("AdsRuleDialogProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsRuleRuleEditErrorReducerPlugin"),
            n("AdsRuleAutomationEditDialogProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsRuleActionTypes.RULE.EDIT_ERROR",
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
