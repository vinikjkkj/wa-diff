__d(
  "AdsRuleDialogOpenViewActiveRulesAction",
  [
    "AdsRuleDialogActiveRulesReducerPlugins",
    "AdsRuleDialogProvider",
    "AdsRuleDialogReducerPlugins",
    "AdsRuleViewActiveRulesDialogProvider",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsRuleDialogActiveRulesReducerPlugins")
              .AdsRuleDialogOpenViewActiveRulesReducerPlugin,
            n("AdsRuleViewActiveRulesDialogProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsRuleDialogReducerPlugins")
              .AdsRuleDialogOpenViewActiveRulesReducerPlugin,
            n("AdsRuleDialogProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsRuleActionTypes.DIALOG.OPEN_ACTIVE_RULES",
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
