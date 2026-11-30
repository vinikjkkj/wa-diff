__d(
  "AdsRuleRuleCreateErrorAction",
  [
    "AdsRuleDialogProvider",
    "AdsRuleDialogReducerPlugins",
    "Laminar",
    "ifRequired_FOR_LAMINAR_CODEGEN",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("ifRequired_FOR_LAMINAR_CODEGEN")(
            "AdsRuleCreateDialogReducerPlugins",
            function (e) {
              return n("ifRequired_FOR_LAMINAR_CODEGEN")(
                "AdsRuleCreateDialogProvider",
                function (t) {
                  return n("Laminar").__createReducer(
                    e.AdsRuleRuleCreateErrorReducerPlugin,
                    t,
                    {},
                    "",
                  );
                },
              );
            },
          ),
          n("Laminar").__createReducer(
            n("AdsRuleDialogReducerPlugins")
              .AdsRuleRuleCreateErrorReducerPlugin,
            n("AdsRuleDialogProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsRuleActionTypes.RULE.CREATE_ERROR",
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
