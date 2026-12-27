__d(
  "SignalsConversionsAPIBrowserPixelSetupProviderPlugin",
  ["SignalsConversionsAPIOnboardingFlowDataManager", "SignalsLaminarHelpers"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        initialState: o("SignalsLaminarHelpers").createLoadObjectMap(
          function (e) {
            return o(
              "SignalsConversionsAPIOnboardingFlowDataManager",
            ).getBrowserPixelSetup(e);
          },
          function (e) {
            return e;
          },
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
