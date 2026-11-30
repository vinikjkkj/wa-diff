__d(
  "AdsRegulatedCategoryUtils",
  ["AdsRegulatedCategory"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t;
      return !(
        e.special_ad_categories == null ||
        e.special_ad_categories.size === 0 ||
        (Array.isArray(e.special_ad_categories) &&
          e.special_ad_categories.length === 0) ||
        ((t = e.special_ad_categories) != null &&
          t.includes(r("AdsRegulatedCategory").NONE))
      );
    }
    l.isAdsRegulatedCategory = e;
  },
  98,
);
