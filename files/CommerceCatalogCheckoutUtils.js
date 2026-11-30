__d(
  "CommerceCatalogCheckoutUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t) {
      var n, r;
      if (
        (n = e.commerce_merchant_settings) != null &&
        (n = n.shop_ads_capabilities) != null &&
        n.includes("ONSITE_CHECKOUT_ENABLED")
      )
        return !0;
      if (t != null && t.length > 0) {
        var o, a;
        return l(
          (o =
            (a = e.commerce_merchant_settings) == null
              ? void 0
              : a.offsite_iab_checkout_enabled_countries) != null
            ? o
            : [],
          t,
        );
      }
      return !!(
        (r = e.commerce_merchant_settings) != null &&
        (r = r.shop_ads_capabilities) != null &&
        r.includes("OFFSITE_IAB_CHECKOUT_ENABLED")
      );
    }
    function l(e, t) {
      var n = e.some(function (e) {
        return t == null ? void 0 : t.includes(e);
      });
      return n;
    }
    ((i.checkIfCommerceCatalogCheckoutIsEnabled = e),
      (i.isCommerceCatalogCheckoutIsEnabledForOffsiteShopAds = l));
  },
  66,
);
