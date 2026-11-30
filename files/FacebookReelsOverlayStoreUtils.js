__d(
  "FacebookReelsOverlayStoreUtils",
  [
    "fbt",
    "AdsPlacementCopyStrings",
    "AdsPlacementPositionLabelConstant",
    "AdsPlacementPositionLabelWithPlatformConstant",
    "gkx",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e() {
      return r("gkx")("11211");
    }
    function u() {
      return r("gkx")("22876");
    }
    function c() {
      return r("gkx")("16064");
    }
    function d() {
      return r("gkx")("22955");
    }
    function m() {
      return r("gkx")("22974");
    }
    function p() {
      return m()
        ? r("AdsPlacementPositionLabelConstant").facebook_reels_overlay
        : d()
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
    }
    function _() {
      return m()
        ? r("AdsPlacementPositionLabelWithPlatformConstant").facebook
            .facebook_reels_overlay
        : d()
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
    }
    function f(e, t) {
      return (
        e === void 0 && (e = s._(/*BTDS*/ "")),
        t === void 0 && (t = !1),
        m()
          ? r("AdsPlacementPositionLabelConstant").instream_video
          : d()
            ? t
              ? s._(/*BTDS*/ "")
              : s._(/*BTDS*/ "")
            : e
      );
    }
    function g() {
      return m()
        ? r("AdsPlacementPositionLabelWithPlatformConstant").facebook
            .instream_video
        : d()
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
    }
    function h() {
      return d()
        ? o("AdsPlacementCopyStrings").PLACEMENT_POSITION_GROUPS.INSTREAM
        : o("AdsPlacementCopyStrings").PLACEMENT_POSITION_GROUPS
            .STREAM_AND_REELS_VU;
    }
    ((l.incontentPreviewsDemandV2 = e),
      (l.incontentCreativeGuideExperiment = u),
      (l.reelsBannerBrandVideoExperiment = c),
      (l.incontentDemandV2LabelsExperiment = d),
      (l.getReelOverlayPositionFbt = p),
      (l.getReelOverlayPlatformPositionFbt = _),
      (l.getReelInstreamPositionFbt = f),
      (l.getReelInstreamPlatformPositionFbt = g),
      (l.getInstreamPositionGroupFbt = h));
  },
  226,
);
