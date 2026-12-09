__d(
  "AdsAdgroupShoppingExperienceDefaultOptInMutator",
  [
    "AdsAdgroupRecordAccessors",
    "NativeCommerceExperienceAdsUtils",
    "NativeCommerceExperienceLoggingUtils",
    "ProductBrowsingAdsUtils",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, a, i, l, s) {
      if (
        !r("gkx")("8978") ||
        o("NativeCommerceExperienceAdsUtils").hasLegacyNCESpec(e)
      )
        return e;
      var u = o(
          "ProductBrowsingAdsUtils",
        ).getProductBrowsingCTADefaultOptInInputs(e, t, n, i, l, s),
        c = u.ctaExistingPost,
        d = u.eligibility,
        m = u.logContext;
      return o("ProductBrowsingAdsUtils").resolveAndApplyDefaultProductBrowsing(
        e,
        d,
        t,
        n,
        a,
        r("AdsAdgroupRecordAccessors").creative.destination_spec
          .native_commerce_experience.shopping_experience,
        o("NativeCommerceExperienceLoggingUtils").NativeCommerceExperienceType
          .SHOPPING_EXPERIENCE,
        c,
        m,
      );
    }
    l.maybeDefaultShoppingExperienceSpec = e;
  },
  98,
);
