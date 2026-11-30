__d(
  "AdsAPlusCStandardEnhancementsGranularControlUtils",
  ["AdsAutomaticFlowUtils", "AdsUEditorAdgroupMusicExistingPostUtils", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [
      "imageTemplate",
      "imageTouchup",
      "textOptimization",
      "videoAutoCrop",
      "inlineComment",
    ];
    function s(e) {
      return e == null ? !1 : r("gkx")("1179");
    }
    function u() {
      return !0;
    }
    function c(e, t) {
      switch (e) {
        case "textOptimization":
          return t.filter(function (e) {
            return e.adCreativeOptimizationCategory === "text_combinations";
          });
        default:
          return t;
      }
    }
    function d(e, t, n) {
      return n == null || n.length < 1
        ? !1
        : n.every(function (n) {
            var a = o(
                "AdsAutomaticFlowUtils",
              ).isEligibleForAPlusCUseExistingPost(e, t, n),
              i = h(n),
              l =
                n != null && o("AdsAutomaticFlowUtils").isFBPostPhotoAlbumAd(n);
            return a && i && (!l || r("gkx")("12517"));
          });
    }
    function m(e, t, n) {
      if (n == null || n.length !== 1) return !1;
      var r = n[0],
        a = o("AdsAutomaticFlowUtils").isEligibleForAPlusCUseExistingPost(
          e,
          t,
          r,
        ),
        i = h(r);
      return a && i;
    }
    function p(e, t, n) {
      return n == null || n.length < 1
        ? !1
        : n.every(function (n) {
            var r = o(
                "AdsAutomaticFlowUtils",
              ).isEligibleForAPlusCUseExistingPost(e, t, n),
              a = y(n);
            return r && a;
          });
    }
    function _(e, t, n) {
      return n == null || n.length < 1
        ? !1
        : n.every(function (n) {
            var a = o(
                "AdsAutomaticFlowUtils",
              ).isEligibleForAPlusCUseExistingPost(e, t, n),
              i =
                n != null && o("AdsAutomaticFlowUtils").isFBPostPhotoAlbumAd(n);
            return a && (!i || r("gkx")("12518"));
          });
    }
    function f(e, t, n) {
      return n == null || n.length < 1
        ? !1
        : n.every(function (n) {
            var r = y(n),
              a = o("AdsAutomaticFlowUtils").isEligibleForAPlusCUseExistingPost(
                e,
                t,
                n,
              );
            return r && a;
          });
    }
    function g(e, t, n) {
      return n == null || n.length < 1
        ? !1
        : n.every(function (n) {
            var r = y(n),
              a = o("AdsAutomaticFlowUtils").isEligibleForAPlusCUseExistingPost(
                e,
                t,
                n,
              );
            return r && a;
          });
    }
    function h(e) {
      var t = C(e);
      return t === "photo";
    }
    function y(e) {
      var t = C(e);
      return t.startsWith("video");
    }
    function C(e) {
      var t,
        n = (t = e.is_instagram_post) != null ? t : !1;
      return o("AdsUEditorAdgroupMusicExistingPostUtils").getByPathForFBIGPost(
        e,
        n,
      );
    }
    function b() {
      return r("gkx")("17857");
    }
    ((l.STANDARD_ENHANCEMENTS_SUB_FEATURES = e),
      (l.passImageEnhancementGlobalishBackendGK = s),
      (l.shouldShowLaunchedNotificationImprovements = u),
      (l.getSubFeaturePreviewSpecs = c),
      (l.isEligibleForImageTouchupsUseExistingPost = d),
      (l.isEligibleForImageAnimationUseExistingPost = m),
      (l.isEligibleForVideoAutoCropUseExistingPost = p),
      (l.isEligibleForTextOptimizationsUseExistingPost = _),
      (l.isEligibleForVideoUncropUseExistingPost = f),
      (l.isEligibleForVideoFilteringUseExistingPost = g),
      (l.isAPlusCGenAIFeatureSensitiveVertical = b));
  },
  98,
);
