__d(
  "CatalogSearchAuxiliaryData",
  ["MarketplaceCapabilityUtil", "catalogSegmentIsCatalogSegment"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t;
      return (t = e.commerce_merchant_settings) == null ? void 0 : t.id;
    }
    function s(e) {
      var t;
      return (t = e.business) == null ? void 0 : t.id;
    }
    var u = function (n) {
      return {
        catalogItemType: n.catalog_item_type,
        vertical: n.vertical,
        isMarketplace:
          o("MarketplaceCapabilityUtil").isMarketplaceListingCapabilityEnabled(
            n.capabilities,
          ) ||
          o("MarketplaceCapabilityUtil").isB2CMarketplaceCapabilityEnabled(
            n.capabilities,
          ),
        isCollaborativeAdsCatalogSegment: r("catalogSegmentIsCatalogSegment")(
          n,
        ),
        linkedCommerceAccountID: e(n),
        ownerBusinessID: s(n),
        catalog: n,
      };
    };
    l.buildCatalogSearchAuxiliaryData = u;
  },
  98,
);
