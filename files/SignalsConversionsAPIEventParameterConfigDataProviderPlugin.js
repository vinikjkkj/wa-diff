__d(
  "SignalsConversionsAPIEventParameterConfigDataProviderPlugin",
  ["SignalsConversionsAPIOnboardingFlowDataManager", "SignalsLaminarHelpers"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        initialState: o("SignalsLaminarHelpers").createLoadObjectMap(
          function (e) {
            return o(
              "SignalsConversionsAPIOnboardingFlowDataManager",
            ).getEventParameterConfigForPixel(e);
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
