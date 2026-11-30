__d(
  "AdsIGLegacyMediaWarningGating",
  ["AdsInstagramMediaSpecs", "AdsVideoSpecs", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 0.5625,
      s = 60;
    function u() {
      return r("gkx")("19860");
    }
    function c(e, t) {
      return e === t ? e : u() ? t : e;
    }
    function d(t) {
      return t
        ? babelHelpers.extends({}, r("AdsVideoSpecs").INSTAGRAM_STREAM, {
            minWarningAspectRatio: e,
          })
        : r("AdsVideoSpecs").INSTAGRAM_STREAM;
    }
    function m(e) {
      return e
        ? babelHelpers.extends({}, r("AdsVideoSpecs").INSTAGRAM_STORY, {
            minWarningAspectRatio: void 0,
            maxWarningAspectRatio: r("AdsInstagramMediaSpecs")
              .MAX_STREAM_ASPECT_RATIO,
          })
        : null;
    }
    function p(e) {
      var t = Math.floor(e);
      return (
        t >= 0 &&
        c(t <= r("AdsInstagramMediaSpecs").MAX_VIDEO_DURATION_WITH_SR, t <= s)
      );
    }
    function _(e, t, n) {
      return n && Math.floor(e) <= s
        ? r("AdsInstagramMediaSpecs").MIN_VIDEO_WIDTH_WITH_SR_FOR_IG
        : t;
    }
    ((l.shouldRemoveLegacyIGMediaWarnings = u),
      (l.pickIGLegacyOrRelaxedResult = c),
      (l.getIGFeedVideoSpec = d),
      (l.getIGSingleStoryVideoSpec = m),
      (l.isWithinIGSRMaxVideoDuration = p),
      (l.getIGMinVideoWidth = _));
  },
  98,
);
