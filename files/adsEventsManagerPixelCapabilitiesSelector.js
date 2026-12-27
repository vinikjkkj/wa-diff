__d(
  "adsEventsManagerPixelCapabilitiesSelector",
  [
    "SignalsCapabilityDataProvider",
    "adsCreateSelector",
    "adsEventsManagerDataSourceIDSelectorEnforced",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("SignalsCapabilityDataProvider").toFluxSelector(),
      s = r("adsCreateSelector")(
        [r("adsEventsManagerDataSourceIDSelectorEnforced"), e],
        function (t, n) {
          return n.get(t);
        },
        { name: i.id + ".adsEventsManagerPixelCapabilitiesSelector" },
      ),
      u = s;
    l.default = u;
  },
  98,
);
