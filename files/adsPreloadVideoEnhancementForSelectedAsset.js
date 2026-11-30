__d(
  "adsPreloadVideoEnhancementForSelectedAsset",
  [
    "AdsManagerRelayEnvironment",
    "AdsVideoEnhancementUtils",
    "CurrentAdAccount",
    "adsPreloadVideoEnhancementData",
    "adsVideoPaddingLogger",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var a,
        i = r("CurrentAdAccount").getID();
      if (i != null) {
        var l =
          (a = o("AdsVideoEnhancementUtils").getVideoPaddingIneligibleReason({
            hasPlacementSpecificMedia: n.hasPlacementSpecificMedia,
            isInstagramVideoSeed: n.isInstagramVideoSeed,
            isSourceAtTargetRatio: o(
              "AdsVideoEnhancementUtils",
            ).isVideoSourceAtPaddingTargetRatio(n.sourceVideo),
          })) != null
            ? a
            : o("AdsVideoEnhancementUtils").isVideoEnhancementCropStepEnabled({
                  silent: !0,
                })
              ? null
              : "not_in_experiment";
        if (l != null) {
          if (
            o("AdsVideoEnhancementUtils").isInVideoPaddingExperimentSilently()
          ) {
            var s,
              u,
              c = (s = n.sourceVideo) == null ? void 0 : s.width,
              d = (u = n.sourceVideo) == null ? void 0 : u.height;
            o("adsVideoPaddingLogger").logVideoPaddingRequestSkipped({
              adAccountID: i,
              reason: l,
              sourceAspectRatioBucket:
                c != null && d != null && d > 0
                  ? o("AdsVideoEnhancementUtils").getVideoAspectRatioBucket(
                      c / d,
                    )
                  : null,
              trigger: t.trigger,
              videoID: String(e),
            });
          }
          return;
        }
        r("adsPreloadVideoEnhancementData")(
          r("AdsManagerRelayEnvironment"),
          i,
          e,
          t,
        );
      }
    }
    l.default = e;
  },
  98,
);
