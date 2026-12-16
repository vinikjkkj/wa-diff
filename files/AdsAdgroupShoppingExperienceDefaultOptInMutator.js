__d(
  "AdsAdgroupShoppingExperienceDefaultOptInMutator",
  [
    "AdsAdgroupLegacyNCESpecMutators",
    "AdsAdgroupRecordAccessors",
    "AdsMutators",
    "NativeCommerceExperienceAdsUtils",
    "NativeCommerceExperienceLoggingUtils",
    "ProductBrowsingAdsUtils",
    "ShoppingExperienceAccountStoreUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, a, i, l, u) {
      if (
        !o("ShoppingExperienceAccountStoreUtils").isShoppingExperienceAccount()
      )
        return e;
      var c = o(
          "ProductBrowsingAdsUtils",
        ).getProductBrowsingCTADefaultOptInInputs(e, t, n, i, l, u),
        d = c.ctaExistingPost,
        m = c.eligibility,
        p = c.logContext,
        _ = o("NativeCommerceExperienceAdsUtils").hasLegacyNCESpec(e);
      if (_ && !m.isEligible) return e;
      var f = o(
        "ProductBrowsingAdsUtils",
      ).resolveAndApplyDefaultProductBrowsing(
        _ ? s(e) : e,
        m,
        t,
        n,
        a,
        r("AdsAdgroupRecordAccessors").creative.destination_spec
          .native_commerce_experience.shopping_experience,
        o("NativeCommerceExperienceLoggingUtils").NativeCommerceExperienceType
          .SHOPPING_EXPERIENCE,
        d,
        p,
      );
      return _
        ? o("AdsAdgroupLegacyNCESpecMutators").clearLegacyNCESpecs(f)
        : f;
    }
    function s(e) {
      var t = r("AdsAdgroupRecordAccessors").creative.destination_spec
          .native_commerce_experience,
        n = t.product_browsing.enroll_status.get(e);
      return t.product_browsing.action_metadata.type.get(e) !== "MANUAL" ||
        n == null
        ? e
        : o("AdsMutators").chain(
            t.shopping_experience.enroll_status.set(n),
            t.shopping_experience.action_metadata.type.set("MANUAL"),
          )(e);
    }
    l.maybeDefaultShoppingExperienceSpec = e;
  },
  98,
);
