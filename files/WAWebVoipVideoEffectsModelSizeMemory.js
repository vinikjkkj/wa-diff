__d(
  "WAWebVoipVideoEffectsModelSizeMemory",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebUserPrefsVoip",
    "WAWebVoipBackgroundSegmentationSize",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    function u() {
      var e = d();
      if (e == null || !m(e.shortSide)) return null;
      var t = o("WATimeUtils").unixTime() - e.at;
      return t >= 0 && t <= o("WATimeUtils").WEEK_SECONDS ? e.shortSide : null;
    }
    function c(t) {
      if (m(t))
        try {
          o("WAWebUserPrefsVoip").setVideoEffectsModelSizeRecord(t);
        } catch (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [effects] could not store the model size",
                ])),
            )
            .catching(r("getErrorSafe")(t));
        }
    }
    function d() {
      try {
        return o("WAWebUserPrefsVoip").getVideoEffectsModelSizeRecord();
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [effects] could not read the model size",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      }
    }
    function m(e) {
      return (
        o("WAWebVoipBackgroundSegmentationSize").isValidSegmentationSize(e) &&
        e < o("WAWebVoipBackgroundSegmentationSize").FULL_SHORT_SIDE
      );
    }
    ((l.getRememberedModelSize = u), (l.rememberModelSize = c));
  },
  98,
);
