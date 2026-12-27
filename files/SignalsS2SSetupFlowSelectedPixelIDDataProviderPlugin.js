__d(
  "SignalsS2SSetupFlowSelectedPixelIDDataProviderPlugin",
  ["AdsMgmtPixelIDProvider", "adsEventsManagerMaybeDataSourceIDSelector"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("AdsMgmtPixelIDProvider").toFluxSelector(),
      u = s(),
      c = u.pixelID,
      d = {
        initialState:
          (e = r("adsEventsManagerMaybeDataSourceIDSelector")()) != null
            ? e
            : c,
      },
      m = d;
    l.default = m;
  },
  98,
);
