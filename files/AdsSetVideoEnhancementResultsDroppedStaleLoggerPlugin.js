__d(
  "AdsSetVideoEnhancementResultsDroppedStaleLoggerPlugin",
  ["AdsVideoEnhancementUtils", "adsVideoPaddingLogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        log: function (t, n) {
          var e = n.mediaPickerState,
            r = e.selectedBaseAssetID;
          if (
            o("AdsVideoEnhancementUtils").isVideoEnhancementResultStale(
              r,
              t.videoID,
            )
          ) {
            var a = t.paddingResults.get("FULLSCREEN_VERTICAL"),
              i = t.track === "preview",
              l = i
                ? a == null
                  ? void 0
                  : a.previewPlayableURL
                : a == null
                  ? void 0
                  : a.playableURL;
            o("adsVideoPaddingLogger").logVideoPaddingDroppedStale(
              babelHelpers.extends({}, t.requestFields, {
                attempt: t.attempt,
                currentBaseID: r == null ? null : String(r.id),
                currentBaseType: r == null ? void 0 : r.type,
                hadPlayableURL: l != null && l !== "",
                responseVideoID: String(t.videoID),
                variantStatus: i
                  ? a == null
                    ? void 0
                    : a.previewStatus
                  : a == null
                    ? void 0
                    : a.status,
              }),
            );
          }
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
