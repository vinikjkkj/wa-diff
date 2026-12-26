__d(
  "AdsInsightsCreateColumnPresetAction",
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
            "AdsInsightsColumnPresetActionLoggerPlugins",
            function (e) {
              return n("Laminar").__createLogger(
                "AdsInsightsColumnPresetActionLoggerPlugins.AdsInsightsCreateColumnPresetActionLoggerPlugin",
                e.AdsInsightsCreateColumnPresetActionLoggerPlugin,
                {},
                ["AdsMgmtRegistry"],
              );
            },
          ),
        ];
      },
      "ADS_INSIGHTS_CREATE_COLUMN_PRESET",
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
