__d(
  "AdsVideoEnhancementUtils",
  [
    "$InternalEnum",
    "AdsImageAspectRatioUtils",
    "AdsVideoAspectRatioUtils",
    "gkx",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["90x160"],
      s = n("$InternalEnum")({ ADJUSTED: "adjusted", CROPPED: "cropped" }),
      u = "pac_video_enhancement";
    function c(e) {
      return r("gkx")("539")
        ? e != null && e.silent
          ? r("qex")._("976") === !0
          : r("qex")._("1588") === !0
        : !1;
    }
    function d() {
      return (
        r("justknobx")._("6658") &&
        r("gkx")("19400") &&
        c({ silent: !0 }) &&
        r("gkx")("19354")
      );
    }
    function m(t) {
      var n = o("AdsImageAspectRatioUtils").getCropKeyFromAspectRatioType(t);
      return n != null && e.includes(n.toString());
    }
    function p(e) {
      return e.isInstagramVideoSeed
        ? "instagram_seed"
        : e.isSourceAtTargetRatio
          ? "source_at_target_ratio"
          : e.hasPlacementSpecificMedia
            ? "placement_specific_media"
            : null;
    }
    function _(e) {
      return (
        e != null &&
        o("AdsVideoAspectRatioUtils").getAspectRatioTypeFromVideo(e) ===
          "FULLSCREEN_VERTICAL"
      );
    }
    function f(e, t) {
      if ((e == null ? void 0 : e.type) !== "video") return !1;
      var n = t.get("FULLSCREEN_VERTICAL");
      return (n == null ? void 0 : n.type) === "video" && n.id !== e.id;
    }
    var g = {
      playableURL: "",
      status: "processing",
      thumbnailURL: "",
      videoID: "",
      previewPlayableURL: "",
      previewStatus: "processing",
      previewVideoID: "",
      shouldDefaultOn: null,
    };
    function h(e, t, n) {
      if ((t == null ? void 0 : t[e]) !== "adjusted") return null;
      var r = n == null ? void 0 : n.get(e);
      return r != null &&
        r.status === "success" &&
        r.videoID != null &&
        r.videoID !== ""
        ? r
        : null;
    }
    function y(e) {
      return (
        e != null && (e.status === "success" || e.previewStatus === "success")
      );
    }
    function C(e, t) {
      return (e == null ? void 0 : e.type) !== "video" || e.id !== t;
    }
    function b() {
      return {
        qeParamValue: r("qex")._("976"),
        targetingGKOn: r("gkx")("539"),
      };
    }
    function v() {
      var e = b(),
        t = e.qeParamValue,
        n = e.targetingGKOn;
      return n && t != null;
    }
    function S(e) {
      return e < 0.6
        ? "9_16"
        : e < 0.85
          ? "4_5"
          : e < 1.15
            ? "1_1"
            : e < 1.5
              ? "4_3"
              : e < 1.9
                ? "16_9"
                : "wide";
    }
    ((l.PAC_BAU_VIDEO_ENHANCEMENT_TARGET_CROP_KEYS = e),
      (l.VideoEnhancementTab = s),
      (l.PAC_VIDEO_ENHANCEMENT_FUNNEL_LABEL = u),
      (l.isVideoEnhancementCropStepEnabled = c),
      (l.shouldDefaultOnVideoPaddingWithoutCropStep = d),
      (l.isVideoEnhancementEnabledForAspectRatio = m),
      (l.getVideoPaddingIneligibleReason = p),
      (l.isVideoSourceAtPaddingTargetRatio = _),
      (l.hasVideoPaddingPlacementSpecificMedia = f),
      (l.PENDING_PADDED_VIDEO_DATA = g),
      (l.getAdoptedPaddedVideo = h),
      (l.isPaddingChoiceRecordable = y),
      (l.isVideoEnhancementResultStale = C),
      (l.readVideoEnhancementExperimentStateSilently = b),
      (l.isInVideoPaddingExperimentSilently = v),
      (l.getVideoAspectRatioBucket = S));
  },
  98,
);
