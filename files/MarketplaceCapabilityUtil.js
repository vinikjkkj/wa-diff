__d(
  "MarketplaceCapabilityUtil",
  ["CatalogCapabilityUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return s(e.capabilities);
    }
    function s(e) {
      return u(e) || d(e);
    }
    function u(e) {
      return o("CatalogCapabilityUtils").isCapabilityEnabled(e, "marketplace");
    }
    function c(e) {
      return o("CatalogCapabilityUtils").isCapabilityEnabled(
        e,
        "b2c_marketplace",
      );
    }
    function d(e) {
      return o("CatalogCapabilityUtils").isCapabilityEnabled(
        e,
        "marketplace_ads_deprecated",
      );
    }
    ((l.productCatalogHasMarketplaceCapability = e),
      (l.isMarketplaceListingCapabilityEnabled = u),
      (l.isB2CMarketplaceCapabilityEnabled = c));
  },
  98,
);
