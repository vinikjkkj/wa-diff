__d(
  "ProductsSiteIdentifier.brands",
  [
    "AdsAPIObjectives",
    "AdsApplicationUtils",
    "BizSiteIdentifier.brands",
    "CommerceManagerUtils",
    "ProductFeedConstants",
    "URI",
    "XAdsCMControllerRouteBuilder",
    "XCommerceManagerEventsPageControllerRouteBuilder",
    "XCommerceManagerEventsSourcePageControllerRouteBuilder",
    "XCommerceManagerLaunchpadPageControllerRouteBuilder",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t) {
      return new (e || (e = r("URI")))(
        r("ProductFeedConstants").UPLOAD_PRODUCT_FEED_URI,
      )
        .setSubdomain("business")
        .setQueryData({ business_id: t })
        .setSecure(!0);
    }
    function u(t) {
      var n = o("BizSiteIdentifier.brands").createBusinessURL(
        new (e || (e = r("URI")))(
          r("XCommerceManagerLaunchpadPageControllerRouteBuilder").buildUri({
            business_id: t != null ? t : void 0,
          }),
        ),
      );
      return n;
    }
    function c(t) {
      var n = o("BizSiteIdentifier.brands").createBusinessURL(
        new (e || (e = r("URI")))(
          r("XCommerceManagerEventsPageControllerRouteBuilder").buildUri({
            catalog_id: t,
          }),
        ),
      );
      return n;
    }
    function d(t, n, a) {
      var i = o("BizSiteIdentifier.brands").createBusinessURL(
        new (e || (e = r("URI")))(
          r("XCommerceManagerEventsSourcePageControllerRouteBuilder").buildUri({
            catalog_id: t,
            eventType: a != null ? a : void 0,
            source_id: n,
          }),
        ),
      );
      return i;
    }
    function m(t, n, o) {
      var a = new (e || (e = r("URI")))(
          "/commerce/catalogs/" + t + "/" + (n != null ? n : ""),
        ),
        i = R(),
        l = o != null ? o : {};
      return (
        i && (l.nav_source = i),
        a.setQueryData(l),
        a.setSubdomain("business"),
        a
      );
    }
    function p(e) {
      return m(e, "products");
    }
    function _(e) {
      return m(e, "feeds");
    }
    function f(e) {
      return m(e, "sets", { layer: "createProductSet" });
    }
    function g(e) {
      return m(e, "home");
    }
    function h(e) {
      return m(e, "products");
    }
    function y(e) {
      return m(e, "data_sources");
    }
    function C(e) {
      return m(e, "settings");
    }
    function b(e, t) {
      return o("BizSiteIdentifier.brands").createBusinessURL(
        "/settings/product-catalogs/" + e,
        t,
      );
    }
    function v(t, n, o, a, i, l, s, u) {
      var c,
        d =
          ((c = {}),
          (c.page = "creation"),
          (c.objective = r("AdsAPIObjectives").OUTCOME_SALES),
          (c.tab = "creation"),
          (c.nav_source = "unknown"),
          (c.nav_entry_point = l != null ? l : "lep_172"),
          c);
      (t != null && (d.business_id = t),
        n != null && (d.act = n),
        o != null && (d.catalog_id = o),
        a != null && (d.product_set_id = a),
        i != null && (d.destination = i),
        s != null && (d.help_cms_id = s),
        u != null && (d.cpas_merchant_business_id = u));
      var m = new (e || (e = r("URI")))(
        r("XAdsCMControllerRouteBuilder").buildUri(d),
      );
      return (t != null && (m = m.setSubdomain("business")), m);
    }
    function S() {
      return new (e || (e = r("URI")))(
        "https://www.facebook.com/business/help/2284463181837648",
      );
    }
    function R() {
      if (o("AdsApplicationUtils").isPowerEditor()) return "power_editor";
      if (o("AdsApplicationUtils").isCampaignManager()) return "ads_manager";
      if (o("AdsApplicationUtils").isDynamicInstantAds())
        return "dynamic_instant_ads";
      if (o("CommerceManagerUtils").isCommerceManager()) return "seller_hub";
      var t =
          (e || (e = r("URI"))).getRequestURI().getPath() === "/" &&
          (e || (e = r("URI"))).getRequestURI().getSubdomain() === "business",
        n =
          (e || (e = r("URI"))).getRequestURI().getPath() ===
          "/settings/product-catalogs";
      return t || n ? "business_manager" : null;
    }
    function L(t, n, o, a) {
      var i,
        l = new (e || (e = r("URI")))("/adsmanager/creation").addQueryData(
          ((i = {
            act: t,
            app_referrer: "catalog_manager",
            catalog_id: n,
            objective: "OUTCOME_SALES",
          }),
          (i.nav_source = "unknown"),
          (i.nav_entry_point = a),
          i),
        );
      if (o != null) {
        var s;
        l.addQueryData(((s = {}), (s.product_set_id = o), s));
      }
      return l.toString();
    }
    function E(e, t, n, r, a) {
      return o("BizSiteIdentifier.brands")
        .createBusinessURL(L(e, n, r, a), t)
        .setPath("/adsmanager/manage/campaigns")
        .addQueryData({ external_creation_from_url: "true" })
        .setSubdomain("adsmanager")
        .toString();
    }
    function k(e, t) {
      return m(e, "data_sources/website/" + t + "/products");
    }
    ((l.getUploadUri = s),
      (l.getCommerceManagerHomeLandingPageUri = u),
      (l.getProductsEventsSourcesURI = c),
      (l.getProductsEventsSourceURI = d),
      (l.getProductsUri = p),
      (l.getProductFeedsUri = _),
      (l.getAddNewProductSetUri = f),
      (l.getHomeUri = g),
      (l.getCatalogUri = h),
      (l.getCatalogDataSourceUri = y),
      (l.getSettingsUri = C),
      (l.getCatalogSettingUri = b),
      (l.getCreateFlowSalesCampaignUri = v),
      (l.getCatalogSetupScheduledFetchesDocumentationUri = S),
      (l.generateCreateSalesAdURL = L),
      (l.generateCreateSalesAdDirectURL = E),
      (l.getWebsiteDataSourceUri = k));
  },
  98,
);
