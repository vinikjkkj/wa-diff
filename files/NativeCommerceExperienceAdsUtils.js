__d(
  "NativeCommerceExperienceAdsUtils",
  [
    "$InternalEnum",
    "AdsPCAConsolidationUtils",
    "ShopsAdsOffsiteCheckoutAdsUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n = (t = e.creative) == null ? void 0 : t.destination_spec,
        r = n == null ? void 0 : n.native_commerce_experience;
      return (
        (r == null ? void 0 : r.shopping_experience) == null &&
        ((r == null ? void 0 : r.product_browsing) != null ||
          (r == null ? void 0 : r.shop) != null ||
          (n == null ? void 0 : n.destination_type) === "WEBSITE_AND_SHOP")
      );
    }
    var s = n("$InternalEnum").Mirrored([
      "OFFSITE_IAB_CHECKOUT",
      "CATALOG_NOT_MATCHING",
      "CATALOG_NOT_SELECTED",
      "CATALOG_NOT_SELECTED_NOR_FO_ENABLED",
    ]);
    function u(e) {
      return o("AdsPCAConsolidationUtils").isPCAVariation(e)
        ? o("AdsPCAConsolidationUtils").isPCAWebsiteCampaign(e)
        : o("ShopsAdsOffsiteCheckoutAdsUtils").isWebsiteDestinationType(
            e.destination_type,
          );
    }
    ((l.hasLegacyNCESpec = e),
      (l.NativeCommerceExperienceOptinIneligibilityReason = s),
      (l.isWebsiteCampaign = u));
  },
  98,
);
