__d(
  "S2SEngChecklistActions",
  [
    "AsyncTypedRequest",
    "FBLogger",
    "Promise",
    "XS2SEngChecklistStateControllerRouteBuilder",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = function (o) {
        return new (e || (e = n("Promise")))(function (e, t) {
          var n = r("XS2SEngChecklistStateControllerRouteBuilder").buildUri({
            pixel_id: o,
          });
          new (r("AsyncTypedRequest"))(n)
            .setPayloadHandler(function (t) {
              e(t);
            })
            .setErrorHandler(function (e) {
              (r("FBLogger")("ads_signals_s2s").warn(
                "Failed to load eng checklist state for pixel %s",
                o,
              ),
                t(e));
            })
            .send();
        });
      };
    l.loadEngChecklistStateForPixel = s;
  },
  98,
);
