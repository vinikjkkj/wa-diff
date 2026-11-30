__d(
  "AdsPEFilterClearAction",
  ["Laminar", "ifRequired_FOR_LAMINAR_CODEGEN"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [];
      },
      function () {
        return [
          n("ifRequired_FOR_LAMINAR_CODEGEN")(
            "AdsCreativeTablePerfScenarioLoggerPlugins",
            function (e) {
              return n("Laminar").__createLogger(
                "AdsCreativeTablePerfScenarioLoggerPlugins.AdsCreativeTableAbandonLoggerPlugin",
                e.AdsCreativeTableAbandonLoggerPlugin,
                {},
                ["AdsCreativeReportingRegistry"],
              );
            },
          ),
          n("ifRequired_FOR_LAMINAR_CODEGEN")(
            "AdsPEFilterClearActionLoggerPlugin",
            function (e) {
              return n("Laminar").__createLogger(
                "AdsPEFilterClearActionLoggerPlugin",
                e,
                {},
                ["AdsMgmtRegistry"],
              );
            },
          ),
        ];
      },
      "PowerEditor.FILTER.CLEAR",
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
