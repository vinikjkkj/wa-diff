__d(
  "SignalsAdAccountWebAppMCMEConversionsStatsDataProviderPlugin",
  [
    "SignalsLaminarHelpers",
    "SignalsMCMEConversionDataManager",
    "SignalsWebAppMCMEConversionsDataLoadedAction",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        initialState: o("SignalsLaminarHelpers").createLoadObjectMap(
          o("SignalsMCMEConversionDataManager")
            .loadWebAppMCMEConversionsStatsByAdAccount,
          function (e) {
            return e;
          },
          function () {
            r("SignalsWebAppMCMEConversionsDataLoadedAction").dispatch(
              {},
              {
                line: "35",
                module:
                  "SignalsAdAccountWebAppMCMEConversionsStatsDataProviderPlugin.js",
                moduleID: i.id,
              },
            );
          },
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
