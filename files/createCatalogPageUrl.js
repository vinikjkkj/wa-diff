__d(
  "createCatalogPageUrl",
  [
    "URI",
    "XCommerceManagerCatalogSettingsPageControllerRouteBuilder",
    "XCommerceManagerDataSourcesWebsiteProductsPageControllerRouteBuilder",
    "XCommerceManagerItemsPageControllerRouteBuilder",
    "XCommerceManagerLaunchpadPageControllerRouteBuilder",
    "XCommerceManagerOverviewCatalogHomePageControllerRouteBuilder",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e, t, n) {
      var o = r("XCommerceManagerLaunchpadPageControllerRouteBuilder").buildUri(
          {
            nav_source: t,
            business_id: e != null ? e : void 0,
            ad_account_id: n != null ? n : void 0,
          },
        ),
        a = o.setSubDomain("business");
      return a != null ? a.toString() : o.toString();
    }
    function u(t, n, o) {
      var a = r("XCommerceManagerOverviewCatalogHomePageControllerRouteBuilder")
        .buildUri({
          catalog_or_cms_id: t,
          nav_source: o,
          business_id: n != null ? n : void 0,
        })
        .setSubDomain("business");
      return new (e || (e = r("URI")))(a == null ? void 0 : a.toString());
    }
    function c(t) {
      var n = r("XCommerceManagerCatalogSettingsPageControllerRouteBuilder")
        .buildUri({ catalog_or_cms_id: t, settings_sub_tab: "assets" })
        .setSubDomain("business");
      return new (e || (e = r("URI")))(n == null ? void 0 : n.toString());
    }
    function d(t, n, o, a) {
      var i = new (e || (e = r("URI")))(
        r(
          "XCommerceManagerDataSourcesWebsiteProductsPageControllerRouteBuilder",
        )
          .buildUri({ business_id: n, catalog_id: t, data_source_id: o })
          .setSubDomain("business"),
      ).addQueryData("nav_source", a);
      return i == null ? null : new e(i.toString());
    }
    function m(t, n, o) {
      var a = r("XCommerceManagerOverviewCatalogHomePageControllerRouteBuilder")
        .buildUri({
          catalog_or_cms_id: t,
          nav_source: o,
          business_id: n,
          layer: "autocatSelectionEnhancementsPreview",
        })
        .setSubDomain("business");
      return a == null ? null : new (e || (e = r("URI")))(a.toString());
    }
    function p(t, n, o) {
      var a = r("XCommerceManagerItemsPageControllerRouteBuilder")
        .buildUri({ catalog_id: t, business_id: n, nav_source: o })
        .setSubDomain("business");
      return new (e || (e = r("URI")))(a == null ? void 0 : a.toString());
    }
    ((l.createCatalogPageUrl = s),
      (l.createCatalogOverviewPageUrl = u),
      (l.createCatalogSettingsAssetsPageUrl = c),
      (l.createCatalogAutocatProductsPageUrl = d),
      (l.createCatalogAutocatEnhancementsProductsPreviewPageUrl = m),
      (l.createCatalogProductPageURI = p));
  },
  98,
);
