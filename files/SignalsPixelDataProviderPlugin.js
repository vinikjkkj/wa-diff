__d(
  "SignalsPixelDataProviderPlugin",
  ["SignalsLaminarHelpers", "SignalsPixelDataManager", "immutable"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("immutable").Record({ businessID: null, pixelID: null }),
      s = {
        initialState: o("SignalsLaminarHelpers").createLoadObjectMap(
          o("SignalsPixelDataManager").loadPixelDetailsForSettings,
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
