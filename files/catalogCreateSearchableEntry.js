__d(
  "catalogCreateSearchableEntry",
  [
    "fbt",
    "CatalogSearchAuxiliaryData",
    "CommerceCatalogCheckoutUtils",
    "HierarchicalTreeSearchableEntry",
    "SearchableEntry",
    "getByPath",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = function (t) {
        var e, n;
        return (e = t.commerce_merchant_settings) != null &&
          (e = e.shop_ads_capabilities) != null &&
          e.includes("ONSITE_CHECKOUT_ENABLED")
          ? s._(/*BTDS*/ "")
          : (n = t.commerce_merchant_settings) != null &&
              (n = n.shop_ads_capabilities) != null &&
              n.includes("OFFSITE_IAB_CHECKOUT_ENABLED")
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "");
      },
      u = function (n, o, a, i, l) {
        var t =
            o === !0
              ? s._(/*BTDS*/ "", [s._param("catalog id", n.id)])
              : s._(/*BTDS*/ "", [s._param("catalog id", n.id)]),
          u = r("getByPath")(n, ["business", "name"]);
        n.parent_catalog_id &&
          u &&
          (t =
            a === !0
              ? s._(/*BTDS*/ "", [s._param("catalog segment id", n.id)])
              : s._(/*BTDS*/ "", [s._param("business name", u)]));
        var c = null,
          d = null;
        return (
          a === !0
            ? (c =
                n.catalog_segment_type === "child_catalog"
                  ? s._(/*BTDS*/ "")
                  : s._(/*BTDS*/ ""))
            : i && ((c = e(n)), (d = l)),
          { subtitle: t, catalogType: c, order: d }
        );
      };
    function c(e, t, n, a, i, l) {
      var s = o(
          "CommerceCatalogCheckoutUtils",
        ).checkIfCommerceCatalogCheckoutIsEnabled(e, i),
        c = l != null ? l : new Array(0),
        d = u(e, s, a, t, n),
        m = d.catalogType,
        p = d.order,
        _ = d.subtitle;
      return new (r("HierarchicalTreeSearchableEntry"))({
        auxiliaryData: o(
          "CatalogSearchAuxiliaryData",
        ).buildCatalogSearchAuxiliaryData(e),
        uniqueID: e.id,
        title: e.name,
        subtitle: _,
        type: m != null ? m : void 0,
        order: p != null ? p : void 0,
        keywordString: e.id,
        pathFromRoot: c,
      });
    }
    function d(e, t, n, a, i) {
      var l = o(
          "CommerceCatalogCheckoutUtils",
        ).checkIfCommerceCatalogCheckoutIsEnabled(e, i),
        s = u(e, l, a, t, n),
        c = s.catalogType,
        d = s.order,
        m = s.subtitle;
      return new (r("SearchableEntry"))({
        auxiliaryData: o(
          "CatalogSearchAuxiliaryData",
        ).buildCatalogSearchAuxiliaryData(e),
        uniqueID: e.id,
        title: e.name,
        subtitle: m,
        type: c != null ? c : void 0,
        order: d != null ? d : void 0,
        keywordString: e.id,
      });
    }
    ((l.catalogCreateHierarchicalTreeSearchableEntry = c),
      (l.catalogCreateSearchableEntry = d));
  },
  226,
);
