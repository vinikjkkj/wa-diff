__d(
  "adsSignalsSingleDefaultableWebAppMCMEConversionSelector",
  [
    "AdsALCustomEvent",
    "AdsPixelStatusEnum",
    "UsabilityFlow63Utils",
    "adsCreateSelector",
    "adsSelectAllOptimizableWebAppMCMEConversions",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        !e.isArchived &&
        e.eventActivityStatus.getStatus() === r("AdsPixelStatusEnum").ACTIVE
      );
    }
    var s = r("adsCreateSelector")(
        [r("adsSelectAllOptimizableWebAppMCMEConversions")],
        function (n) {
          var t = n.getValue();
          if (t == null) return null;
          var r = t.valueSeq().filter(e).toArray();
          if (
            t.size !== 0 &&
            o("UsabilityFlow63Utils").is3COConversionEventDefaultingEnabled(!0)
          ) {
            var a, i, l;
            o("AdsALCustomEvent").AdsALCustomEventLogger.logOnce(
              "destination_conversion_event_default",
              {
                int:
                  ((i = {}),
                  (i["destination:conversion_event_count"] = String(t.size)),
                  (i["destination:active_conversion_event_count"] = String(
                    r.length,
                  )),
                  (i["destination:conversion_event_max_volume"] = String(
                    (a = t
                      .valueSeq()
                      .filter(function (e) {
                        return !e.isArchived;
                      })
                      .map(function (e) {
                        return e.eventVolume;
                      })
                      .max()) != null
                      ? a
                      : 0,
                  )),
                  i),
                string:
                  ((l = {}),
                  (l["destination:conversion_event_default_result"] =
                    r.length === 0
                      ? "no_active_event"
                      : r.length === 1
                        ? "unambiguous"
                        : "ambiguous"),
                  l),
              },
            );
          }
          return r.length === 1 ? r[0] : null;
        },
        {
          name:
            i.id + ".adsSignalsSingleDefaultableWebAppMCMEConversionSelector",
        },
      ),
      u = s;
    l.default = u;
  },
  98,
);
