__d(
  "signalsConversionsAPIServerEventConfigSelector",
  [
    "SignalsConversionsAPIEventParameterConfigDataProvider",
    "adsCreateSelector",
    "adsEventsManagerDataSourceIDSelectorEnforced",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r(
        "SignalsConversionsAPIEventParameterConfigDataProvider",
      ).toFluxSelector(),
      s = r("adsCreateSelector")(
        [r("adsEventsManagerDataSourceIDSelectorEnforced"), e],
        function (t, n) {
          return n.get(t).map(function (e) {
            var t = r("immutable").Map(),
              n = e.event_parameter_config;
            return (
              n != null &&
                n.map(function (e) {
                  var n,
                    o,
                    a,
                    i = {
                      customDataParameters: r("immutable").Set(
                        e.parameters.customDataParameters,
                      ),
                      eventID: (n = e.parameters.eventID) != null ? n : 0,
                      eventName: e.eventName,
                      eventSourceURL:
                        (o = e.parameters.eventSourceURL) != null ? o : 0,
                      optOut: (a = e.parameters.optOut) != null ? a : 0,
                      userDataParameters: r("immutable").Set(
                        e.parameters.userDataParameters,
                      ),
                    };
                  t = t.set(e.eventName, i);
                }),
              t
            );
          });
        },
        { name: i.id + ".signalsConversionsAPIServerEventConfigSelector" },
      ),
      u = s;
    l.default = u;
  },
  98,
);
