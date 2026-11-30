__d(
  "AdsSetVideoEnhancementResultsReducerPlugin",
  ["AdsVideoEnhancementUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          return o("AdsVideoEnhancementUtils").isVideoEnhancementResultStale(
            t.selectedBaseAssetID,
            n.videoID,
          )
            ? t
            : babelHelpers.extends({}, t, {
                videoEnhancementResults: n.paddingResults.reduce(function (
                  e,
                  t,
                  n,
                ) {
                  var r;
                  return e.set(
                    n,
                    babelHelpers.extends(
                      {},
                      (r = e.get(n)) != null
                        ? r
                        : o("AdsVideoEnhancementUtils")
                            .PENDING_PADDED_VIDEO_DATA,
                      t,
                    ),
                  );
                }, t.videoEnhancementResults),
              });
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
