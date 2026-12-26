__d(
  "AdsConnectedSourcesCatalogEnrollStatusUtils",
  ["PERelevanceUtils", "gkx", "justknobx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return r("justknobx")._("7724")
        ? {
            isProductExtensionDefaultOptOut:
              e == null ? void 0 : e.isProductExtensionDefaultOptOut,
            isProductExtensionOptOut:
              e == null ? void 0 : e.isProductExtensionOptOut,
          }
        : {};
    }
    function s(t, n) {
      return n == null
        ? t
        : babelHelpers.extends({}, e(t), {
            enrollStatus: "OPT_IN",
            productSetID: n,
            enrollActionType: "DEFAULT",
          });
    }
    function u(e, t, n) {
      return n ? e : s(e, t);
    }
    var c = ["DEFAULT", "DEFAULT_OFF"];
    function d(e, t) {
      var n = e === "OPT_OUT";
      return {
        isProductExtensionDefaultOptOut: n && c.includes(t),
        isProductExtensionOptOut: n,
      };
    }
    function m(e) {
      return (
        (e == null ? void 0 : e.isProductExtensionOptOut) === !0 &&
        !(
          (e == null ? void 0 : e.isProductExtensionDefaultOptOut) === !0 &&
          r("justknobx")._("7724")
        )
      );
    }
    function p(e) {
      return m(e) && r("gkx")("29359");
    }
    function _(e) {
      return m(e) && r("gkx")("25146");
    }
    function f(e, t) {
      var n, r;
      return (
        ((n = e == null || (r = e.catalog) == null ? void 0 : r.enrollStatus) !=
        null
          ? n
          : t
            ? "OPT_IN"
            : "OPT_OUT") === "OPT_IN"
      );
    }
    function g(e) {
      var t, n, r;
      return (e == null || (t = e.ctwaCreateAdX2PProductsCard) == null
        ? void 0
        : t.catalogData) != null &&
        f(e, !1) &&
        (n =
          (r = e.ctwaCreateAdX2PSelectedProducts) == null ? void 0 : r.count) !=
          null
        ? n
        : 0;
    }
    function h(e) {
      return Array.from(
        new Set(
          e.flatMap(function (e) {
            var t,
              n = (t = e.da_display_preview_url) != null ? t : e.image_url;
            return n != null && n !== "" ? [n] : [];
          }),
        ),
      );
    }
    function y(e) {
      return (e == null ? void 0 : e.product_set_id) != null &&
        e.catalog_id != null
        ? { catalogID: String(e.catalog_id), id: String(e.product_set_id) }
        : null;
    }
    function C(e) {
      var t,
        n = e == null ? void 0 : e.catalog,
        o =
          (n == null ? void 0 : n.productData) != null ||
          (n == null ? void 0 : n.productSetID) != null,
        a =
          (n == null ? void 0 : n.isLLMStrategySelected) === !0 ||
          (e == null || (t = e.strategy) == null
            ? void 0
            : t.selectedStrategyID) != null;
      return (
        (!_(n) &&
          (((n == null ? void 0 : n.enrollStatus) === "OPT_IN" && o) || a)) ||
        ((n == null ? void 0 : n.isCarouselPEOptInWithoutCatalogConsent) ===
          !0 &&
          r("gkx")("22153"))
      );
    }
    function b(e) {
      var t;
      return (e == null ? void 0 : e.strategy) != null
        ? e.strategy.selectedStrategyID != null
        : (e == null || (t = e.catalog) == null
            ? void 0
            : t.isLLMStrategySelected) === !0;
    }
    function v(e) {
      var t = e == null ? void 0 : e.catalog;
      return (
        (t == null ? void 0 : t.enrollStatus) === "OPT_IN" &&
        ((t == null ? void 0 : t.productSetID) != null || b(e)) &&
        (t == null ? void 0 : t.enrollActionType) === "DEFAULT" &&
        !p(t)
      );
    }
    function S(e) {
      var t = e == null ? void 0 : e.catalog;
      return (t == null ? void 0 : t.enrollActionType) === "DEFAULT" && p(t);
    }
    function R(e) {
      var t,
        n,
        r,
        a = (t = e.creative) == null ? void 0 : t.creative_sourcing_spec,
        i = a == null ? void 0 : a.ad_extensions_relevancy_spec,
        l = o("PERelevanceUtils").getProductExtensionsSpec(i);
      return (
        (a == null || (n = a.catalog) == null ? void 0 : n.enroll_status) ===
          "OPT_IN" &&
        (a == null || (r = a.catalog) == null || (r = r.action_metadata) == null
          ? void 0
          : r.type) === "DEFAULT" &&
        (a == null ? void 0 : a.associated_product_set_id) == null &&
        (l == null ? void 0 : l.selected_strategy_id) != null &&
        (l == null ? void 0 : l.virtual_pset_id) != null &&
        o("PERelevanceUtils").getLLMStrategySelectionFromRelevancySpec(i) !=
          null
      );
    }
    function L(e) {
      var t,
        n,
        r,
        o,
        a,
        i =
          (t = e.creative) == null || (t = t.creative_sourcing_spec) == null
            ? void 0
            : t.catalog,
        l =
          (n = e.creative) == null ||
          (n = n.degrees_of_freedom_spec) == null ||
          (n = n.creative_features_spec) == null
            ? void 0
            : n.product_extensions;
      return {
        catalog: babelHelpers.extends(
          {
            enrollActionType:
              i == null || (r = i.action_metadata) == null ? void 0 : r.type,
            enrollStatus: i == null ? void 0 : i.enroll_status,
            isLLMStrategySelected: R(e),
          },
          d(
            l == null ? void 0 : l.enroll_status,
            l == null || (o = l.action_metadata) == null ? void 0 : o.type,
          ),
          {
            productSetID:
              (a = e.creative) == null || (a = a.creative_sourcing_spec) == null
                ? void 0
                : a.associated_product_set_id,
          },
        ),
      };
    }
    function E(e) {
      return r("justknobx")._("850")
        ? v(e())
          ? "defaulted_on"
          : "unavailable"
        : "not_required";
    }
    function k(e) {
      var t = e.associatedProductSetID,
        n = e.catalogEnrollStatus,
        r = e.isKnobEnabled,
        o = e.isPcaUnificationWs1BetaEnabled,
        a = e.l3CatalogID,
        i = e.productExtensionsEnrollStatus;
      return (
        r && o && a == null && (i === "OPT_IN" || n === "OPT_IN") && t != null
      );
    }
    ((l.getProductsOptOutFields = e),
      (l.getFirstEligibleCatalog = s),
      (l.getDestinationStepCatalog = u),
      (l.getProductsOptOutFromSpec = d),
      (l.isProductsOptOutKeptOff = m),
      (l.isCatalogHiddenByPEOptOut = _),
      (l.isX2PShowProductsOn = f),
      (l.getCTWACreateAdPickCount = g),
      (l.getCTWACreateAdPickImageURLs = h),
      (l.getX2PCatalogProductSet = y),
      (l.getCatalogEnrollStatus = C),
      (l.hasActiveLLMStrategySelection = b),
      (l.isCatalogDefaultedOn = v),
      (l.isDefaultCatalogWithProductsOff = S),
      (l.getSavedCatalogPluginState = L),
      (l.getSEPEDefaultingState = E),
      (l.shouldShowSavedProductSetForOptOut = k));
  },
  98,
);
