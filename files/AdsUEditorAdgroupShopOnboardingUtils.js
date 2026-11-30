__d(
  "AdsUEditorAdgroupShopOnboardingUtils",
  [
    "AdsInstagramIdentityUtils",
    "AdsUEditorShopsOnboardingMultibrandsUtils",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, a) {
      if (e == null) return !1;
      var i = n;
      if (!r("isTruthy")(i) && r("isTruthy")(t)) {
        var l;
        i =
          (l = o("AdsInstagramIdentityUtils").getEligibleInstagramAccount(
            !0,
            a(t),
          )) == null
            ? void 0
            : l.id;
      }
      var s = o(
        "AdsUEditorShopsOnboardingMultibrandsUtils",
      ).getShopsOnboardingDataFromAllBrandsData(e, t, i);
      return r("isTruthy")(s);
    }
    l.areShopsOnboardingIdentities = e;
  },
  98,
);
