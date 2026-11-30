__d(
  "SignalsAdAccountWebAppMCMEConversionsDataProviderPlugin",
  [
    "SignalsLaminarHelpers",
    "SignalsMCMEConversionDataManager",
    "SignalsWebAppMCMEConversionsDataLoadedAction",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("immutable").Record({
        adAccountID: null,
        includeArchived: !1,
        mcmeConversionID: null,
      }),
      s = {
        initialState: o("SignalsLaminarHelpers").createLoadObjectMap(
          o("SignalsMCMEConversionDataManager")
            .loadWebAppMCMEConversionsByAdAccount,
          function (t) {
            return e(t);
          },
          function () {
            r("SignalsWebAppMCMEConversionsDataLoadedAction").dispatch(
              {},
              {
                line: "46",
                module:
                  "SignalsAdAccountWebAppMCMEConversionsDataProviderPlugin.js",
                moduleID: i.id,
              },
            );
          },
        ),
      },
      u = s;
    l.default = u;
  },
  98,
);
