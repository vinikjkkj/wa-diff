__d(
  "AdsAdgroupShoppingExperienceDefaultOptInMutator",
  [
    "AdsAPIAdgroupRecordUtils",
    "AdsAdgroupRecordAccessors",
    "NativeCommerceExperienceAdsUtils",
    "NativeCommerceExperienceLoggingUtils",
    "ProductBrowsingAdsUtils",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, a, i, l) {
      if (
        !r("gkx")("8978") ||
        o("NativeCommerceExperienceAdsUtils").hasLegacyNCESpec(e)
      )
        return e;
      var s =
        o(
          "ProductBrowsingAdsUtils",
        ).isAdAccountEligibleForProductBrowsingCTADOI() &&
        t != null &&
        n != null &&
        o(
          "ProductBrowsingAdsUtils",
        ).isEligibleToSeeProductBrowsingToggleOutsideExistingPosts(
          { adgroup: e, campaign: n, campaignGroup: t },
          i,
        );
      return o("ProductBrowsingAdsUtils").resolveAndApplyDefaultProductBrowsing(
        e,
        { isEligible: s, reason: s ? null : "shopping_experience_ineligible" },
        t,
        n,
        a,
        r("AdsAdgroupRecordAccessors").creative.destination_spec
          .native_commerce_experience.shopping_experience,
        o("NativeCommerceExperienceLoggingUtils").NativeCommerceExperienceType
          .SHOPPING_EXPERIENCE,
        null,
        {
          isAdPublished: l,
          isExistingPost: o(
            "ProductBrowsingAdsUtils",
          ).getIsExistingPostForLogging(
            e,
            o("AdsAPIAdgroupRecordUtils").isExistingPostAd(e),
          ),
        },
      );
    }
    l.maybeDefaultShoppingExperienceSpec = e;
  },
  98,
);
