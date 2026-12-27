__d(
  "signalsConversionsAPIExistingBrowserPixelSetupSelector",
  [
    "AdsLoadObjectUtils",
    "ConversionsAPIMarketerOnboardingFlowAssets",
    "SignalsAspectStatsDos",
    "SignalsPixelStatsProvider",
    "adsCreateSelector",
    "adsCreateStructuredSelector",
    "adsEventsManagerDataSourceIDSelectorEnforced",
    "adsEventsManagerPixelCapabilitiesSelector",
    "immutable",
    "nullthrows",
    "signalsConversionsAPIBrowserPixelParametersSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [r("adsEventsManagerPixelCapabilitiesSelector")],
        function (t) {
          return t.map(function (e) {
            return e.includes("AUTOMATIC_ADVANCED_MATCHING");
          });
        },
        { name: i.id + ".shouldCheckMatchStatsSelector" },
      ),
      s = r("adsCreateStructuredSelector")(
        {
          pixelID: r("adsEventsManagerDataSourceIDSelectorEnforced"),
          shouldCheckMatchStats: e,
          statsLoadObjectMap: r("SignalsPixelStatsProvider").toFluxSelector(),
        },
        i.id + ".statsArgsSelector",
      ),
      u = r("adsCreateSelector")(
        [s],
        function (t) {
          var e = t.pixelID,
            n = t.shouldCheckMatchStats,
            o = t.statsLoadObjectMap;
          return n.map(function (t) {
            return t
              ? o.get({ pixelID: e, queryType: "MATCH_KEYS_HOURLY" })
              : new (r("SignalsAspectStatsDos"))([], { keyNames: [] });
          });
        },
        { name: i.id + ".matchKeyStatsSelector" },
      ),
      c = function (t) {
        var e,
          n = t.query({
            selectKeys:
              ((e = {}),
              (e.CONNECTION_METHOD = "WEB_ONLY"),
              (e.EVENT_NAME = r("SignalsAspectStatsDos").ANY_VALUE),
              (e.MATCH_KEY = r("SignalsAspectStatsDos").ANY_VALUE),
              e),
          }),
          o = n.getValuesForKeyName("EVENT_NAME");
        return o != null
          ? o.map(function (e) {
              var t,
                o,
                a,
                i = n.query({
                  selectKeys:
                    ((t = {}),
                    (t.EVENT_NAME = e),
                    (t.MATCH_KEY = r("SignalsAspectStatsDos").ANY_VALUE),
                    t),
                }),
                l =
                  (o =
                    (a = i.getValuesForKeyName("MATCH_KEY")) == null
                      ? void 0
                      : a.filter(function (e) {
                          return e.length > 0;
                        })) != null
                    ? o
                    : [];
              return { event: e, piiKeys: l };
            })
          : [];
      },
      d = function (t) {
        var e = [];
        return (
          t.piiKeys.map(function (t) {
            var n = o(
              "ConversionsAPIMarketerOnboardingFlowAssets",
            ).getUserDataParameter(t);
            n !== null && e.push(r("nullthrows")(n));
          }),
          r("immutable").Set(e)
        );
      },
      m = r("adsCreateSelector")(
        [u, r("signalsConversionsAPIBrowserPixelParametersSelector")],
        function (t, n) {
          return o("AdsLoadObjectUtils")
            .all([t, n])
            .map(function (e) {
              var t = e[0],
                n = e[1],
                o = c(t),
                a = n;
              return (
                o.map(function (e) {
                  if (a.has(e.event)) {
                    var t = n.get(e.event);
                    if (t != null) {
                      var o = {
                        customDataParameters: t.customDataParameters,
                        eventID: t.eventID,
                        eventName: t.eventName,
                        eventSourceURL: t.eventSourceURL,
                        optOut: t.optOut,
                        userDataParameters: d(e),
                      };
                      a = a.set(e.event, o);
                    }
                  } else
                    a = a.set(e.event, {
                      customDataParameters: r("immutable").Set(),
                      eventID: 1,
                      eventName: e.event,
                      eventSourceURL: 1,
                      optOut: 1,
                      userDataParameters: d(e),
                    });
                }),
                a
              );
            });
        },
        {
          name:
            i.id + ".signalsConversionsAPIExistingBrowserPixelSetupSelector",
        },
      ),
      p = m;
    l.default = p;
  },
  98,
);
