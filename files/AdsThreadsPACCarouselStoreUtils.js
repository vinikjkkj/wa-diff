__d(
  "AdsThreadsPACCarouselStoreUtils",
  ["gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t;
      return (
        (e == null ||
        (t = e.threads_stream) == null ||
        (t = t.pac_carousel_enabled) == null
          ? void 0
          : t.value) === !0
      );
    }
    function s(t) {
      return e(t) || r("gkx")("2333");
    }
    ((l.isThreadsPACCarouselEnabledInConfig = e),
      (l.isThreadsPACCarouselMenuEnabled = s));
  },
  98,
);
