__d(
  "adsReachFrequencyAdFormatsGetTypeCheckboxUpdatedAdFormats",
  [
    "invariant",
    "AdsReachFrequencyAdFormatsConstants",
    "AdsReachFrequencyAdFormatsPlugins",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t) {
      var n = r("AdsReachFrequencyAdFormatsPlugins")
          .getArray()
          .find(function (t) {
            return t.adFormatType === e;
          }),
        o = r("AdsReachFrequencyAdFormatsPlugins")
          .getArray()
          .find(function (e) {
            return e.adFormatType === t;
          });
      return (
        (n && o) || s(0, 1414),
        n.getMutuallyExclusiveAdFormats
          ? n.getMutuallyExclusiveAdFormats().includes(o.adFormatType)
          : !1
      );
    }
    function u(t, n, r) {
      var a = t
        .filter(function (e) {
          return e.formatType !== n;
        })
        .filter(function (t) {
          return !e(t.formatType, n);
        });
      return (
        r &&
          (n === "video"
            ? a.push(
                o("AdsReachFrequencyAdFormatsConstants")
                  .DEFAULT_VIDEO_AD_FORMAT,
              )
            : a.push({
                categories: [
                  o("AdsReachFrequencyAdFormatsConstants").DEFAULT_CATEGORIES,
                ],
                details: [
                  o("AdsReachFrequencyAdFormatsConstants")
                    .DEFAULT_NON_VIDEO_DETAILS,
                ],
                formatType: n,
              })),
        a
      );
    }
    l.default = u;
  },
  98,
);
