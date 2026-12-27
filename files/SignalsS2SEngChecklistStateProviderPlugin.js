__d(
  "SignalsS2SEngChecklistStateProviderPlugin",
  ["S2SEngChecklistActions", "SignalsLaminarHelpers"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        initialState: o("SignalsLaminarHelpers").createLoadObjectMap(
          o("S2SEngChecklistActions").loadEngChecklistStateForPixel,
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
