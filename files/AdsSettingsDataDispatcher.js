__d(
  "AdsSettingsDataDispatcher",
  [
    "AdsSettingsAdsSettingsLoadErrorAction",
    "AdsSettingsAdsSettingsLoadedAction",
    "AdsSettingsAdsSettingsUpdateErrorAction",
    "AdsSettingsAdsSettingsUpdatedAction",
    "AdsSettingsDataLoader",
    "SYDLandingPageOptInQPL",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function () {
        function e() {}
        var t = e.prototype;
        return (
          (t.loadSettings = function (t, n) {
            r("promiseDone")(
              o("AdsSettingsDataLoader").loadSettings(t, n),
              function (e) {
                return r("AdsSettingsAdsSettingsLoadedAction").dispatch(
                  { data: { settings: e, accountID: t } },
                  {
                    line: "28",
                    module: "AdsSettingsDataDispatcher.js",
                    moduleID: i.id,
                  },
                );
              },
              function (e) {
                return r("AdsSettingsAdsSettingsLoadErrorAction").dispatch(
                  { data: { accountID: t, apiFields: n } },
                  {
                    line: "32",
                    module: "AdsSettingsDataDispatcher.js",
                    moduleID: i.id,
                  },
                );
              },
            );
          }),
          (t.updateSettings = function (t, n) {
            r("promiseDone")(
              o("AdsSettingsDataLoader").updateSettings(t, n),
              function (e) {
                (r("AdsSettingsAdsSettingsUpdatedAction").dispatch(
                  { data: { accountID: t, settings: n } },
                  {
                    line: "42",
                    module: "AdsSettingsDataDispatcher.js",
                    moduleID: i.id,
                  },
                ),
                  o(
                    "SYDLandingPageOptInQPL",
                  ).endSYDLandingPageOptInForSettingsWrite(n));
              },
              function (e) {
                (r("AdsSettingsAdsSettingsUpdateErrorAction").dispatch(
                  { data: { accountID: t, settings: n } },
                  {
                    line: "48",
                    module: "AdsSettingsDataDispatcher.js",
                    moduleID: i.id,
                  },
                ),
                  o(
                    "SYDLandingPageOptInQPL",
                  ).endSYDLandingPageOptInForSettingsWriteError(n, e));
              },
            );
          }),
          e
        );
      })(),
      s = new e(),
      u = s;
    l.default = u;
  },
  98,
);
