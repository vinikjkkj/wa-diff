__d(
  "AdsUEditorShopsOnboardingMultibrandsUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      switch (e) {
        case "NO_SHOP_OPTIMAL_SMA_ONBOARD":
          return 4;
        case "ONSITE_INVISIBLE_NO_SELLER_ENABLED_ASSET":
          return 5;
        case "NO_SHOP_OPTIMAL_ADDITIONAL_BRAND_ASSETS":
          return 6;
        default:
          return null;
      }
    }
    function l(e, t, n) {
      var r = null;
      return (
        e == null ||
          e.forEach(function (e, o) {
            ((t != null && o.includes(t)) || (n != null && o.includes(n))) &&
              (r = e);
          }),
        r
      );
    }
    ((i.convertShopsOnboardingCohortStringToOnboardingState = e),
      (i.getShopsOnboardingDataFromAllBrandsData = l));
  },
  66,
);
