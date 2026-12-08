__d(
  "AdsNonEcommDlpLandingPagePreviewGating",
  ["gkx", "justknobx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("gkx")("15578") === !0;
    }
    function s() {
      return r("gkx")("20246") === !0;
    }
    function u() {
      return !1;
    }
    function c() {
      return r("gkx")("10115") === !0;
    }
    function d() {
      return r("justknobx")._("9091");
    }
    ((l.isLandingPagePreviewSurfaceEnabled = e),
      (l.countLandingPagePreviewExposure = s),
      (l.isLandingPageSectionsDefaultOnEnabled = u),
      (l.isLandingPageSectionsDefaultOnGKEnabled = c),
      (l.isLandingPageRenderabilityGateEnabled = d));
  },
  98,
);
