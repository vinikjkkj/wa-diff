__d(
  "WebToIGDPageStoreUtils",
  ["AdsPageStore", "AdsPageUtils", "WebToXFeatureGating"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = o("AdsPageUtils").getPageID(e),
        n = t != null ? r("AdsPageStore").getLoadObject(t).getValue() : null;
      return o("WebToXFeatureGating").toWebToIGDTargetingPage(n);
    }
    function s(t, n, r, a) {
      return (
        a === void 0 && (a = !0),
        o("WebToXFeatureGating").enableWebToIGD(
          t,
          n,
          r,
          function () {
            return e(r);
          },
          a,
        )
      );
    }
    ((l.getWebToIGDTargetingPageFromStore = e),
      (l.enableWebToIGDWithStorePage = s));
  },
  98,
);
