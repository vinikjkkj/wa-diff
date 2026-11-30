__d(
  "AdsCreativeFeaturesEligibilityDataProviderPlugin",
  [
    "AdsCreativeFeaturesEligibilityDataLoadedAction",
    "AdsCreativeFeaturesEligibilityKeyUtils",
    "SignalsLaminarHelpers",
    "loadAdsCreativeFeaturesEligibilityMap",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        initialState: o("SignalsLaminarHelpers").createLoadObjectMap(
          r("loadAdsCreativeFeaturesEligibilityMap"),
          o("AdsCreativeFeaturesEligibilityKeyUtils")
            .creativeFeaturesEligibilityKeyToHash,
          function () {
            r("AdsCreativeFeaturesEligibilityDataLoadedAction").dispatch(
              {},
              {
                line: "42",
                module: "AdsCreativeFeaturesEligibilityDataProviderPlugin.js",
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
