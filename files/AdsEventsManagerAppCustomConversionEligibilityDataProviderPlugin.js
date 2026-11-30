__d(
  "AdsEventsManagerAppCustomConversionEligibilityDataProviderPlugin",
  [
    "AdsEventsManagerAppCustomConversionEligibilityDataManager",
    "SignalsLaminarHelpers",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("immutable").Record({ adAccountID: null, businessID: null }),
      s = {
        initialState: o("SignalsLaminarHelpers").createLoadObjectMap(
          o("AdsEventsManagerAppCustomConversionEligibilityDataManager")
            .loadAppCustomConversionEligibility,
          function (t) {
            return e(t);
          },
        ),
      },
      u = s;
    l.default = u;
  },
  98,
);
