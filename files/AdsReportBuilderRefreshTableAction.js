__d(
  "AdsReportBuilderRefreshTableAction",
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
            "AdsReportBuilderViewReportPerfScenariosLoggerPlugins",
            function (e) {
              return n("Laminar").__createLogger(
                "AdsReportBuilderViewReportPerfScenariosLoggerPlugins.AbandonViewReportInitialPageLoadLoggerPlugin",
                e.AbandonViewReportInitialPageLoadLoggerPlugin,
                {},
                ["AdsReportBuilderRoutingRegistry"],
              );
            },
          ),
        ];
      },
      "PowerEditor.REPORT_BUILDER.REFRESH_TABLE",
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
