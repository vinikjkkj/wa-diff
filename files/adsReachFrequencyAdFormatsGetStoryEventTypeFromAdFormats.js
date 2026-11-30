__d(
  "adsReachFrequencyAdFormatsGetStoryEventTypeFromAdFormats",
  [
    "AdsReachFrequencyAdFormatsConstants",
    "adsReachFrequencyAdFormatsUtilsGetHasNonCanvasAdFormats",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.reduce(function (e, t) {
        return (
          e |
          o("AdsReachFrequencyAdFormatsConstants")
            .AD_FORMATS_TO_RESTRICTED_FORMATS_MAP[t.formatType]
        );
      }, 0);
      return r("adsReachFrequencyAdFormatsUtilsGetHasNonCanvasAdFormats")(e)
        ? t
        : t | 256;
    }
    l.default = e;
  },
  98,
);
