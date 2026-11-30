__d(
  "AdsRuleRuleBatchLoadErrorAction",
  ["AdsRuleProvider", "AdsRuleReducerPlugins", "Laminar"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsRuleReducerPlugins").AdsRuleRuleBatchLoadErrorReducerPlugin,
            n("AdsRuleProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsRuleActionTypes.RULE.BATCH_LOAD_ERROR",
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
