__d(
  "AdsAccountCatalogSelectorUtils",
  [
    "fbt",
    "AdsAccountCatalogSearchUtils",
    "AdsProductCatalogComplexSearchSource",
    "AdsProductCatalogLowEventMatchRateNoticeContainer.react",
    "AdsProductCatalogSearchSource",
    "AdsShopsAdsCountryUtils",
    "AdsUEditorAdgroupShopFilterUtils",
    "GeoGuidanceCard.react",
    "GeoGuidanceCardContent.react",
    "GeoGuidanceCardHeader.react",
    "GeoStatusIndicator.react",
    "ProductsSiteIdentifier.brands",
    "Surface.react",
    "URI",
    "createCatalogPageUrl",
    "geoMargin",
    "gkx",
    "nullthrows",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = u || (u = o("react"));
    function d(e) {
      var t = e == null ? void 0 : e.catalog_issues_for_da;
      return (
        t != null &&
        t.length > 0 &&
        t.every(function (e) {
          return e.type === "INSUFFICIENT_ITEMS";
        })
      );
    }
    function m(e) {
      return d(e) && r("gkx")("16943");
    }
    function p(e, t) {
      return m(e)
        ? c.jsx(r("GeoStatusIndicator.react"), {
            "data-testid": void 0,
            status: "warning",
          })
        : (e == null ? void 0 : e.has_issues) === !0
          ? c.jsx(r("GeoStatusIndicator.react"), {
              "data-testid": void 0,
              status: "error",
            })
          : (t == null ? void 0 : t.is_duplicated_catalog) === !0
            ? c.jsx(r("GeoStatusIndicator.react"), {
                "data-testid": void 0,
                status: "warning",
              })
            : c.jsx(r("GeoStatusIndicator.react"), {
                "data-testid": void 0,
                status: "active",
              });
    }
    p.displayName = p.name + " [from " + i.id + "]";
    var _ = function (t) {
        return (t == null ? void 0 : t.has_issues) === !0;
      },
      f = function (t, n) {
        return n == null || t == null
          ? -1
          : t.findIndex(function (e) {
              return e.id === n;
            });
      };
    function g(e, t, n, a) {
      var i,
        l,
        s,
        u,
        c,
        d,
        m,
        p,
        _ = r("nullthrows")(
          r("AdsProductCatalogSearchSource").getSearchSource(
            e,
            a.enableNoneOption === !0,
            a.shouldShowNotConnected === !0,
            a.enableManualUploadOption,
            (i = a.account) == null ? void 0 : i.account_id,
            t,
            a.shopLevelActivationCatalogCouponInfo,
            n,
            (l = a.targetingCountries) != null ? l : [],
            (s = a.isPCAUnificationEnabled) != null ? s : !1,
            (u = a.hasAnyCatalogs) != null ? u : !1,
            a.noneOptionSubtitle,
          ),
        ),
        f = o("AdsAccountCatalogSearchUtils").hasMultipleBusinessInCatalogs(
          [].concat(e),
        ),
        g = f
          ? r("nullthrows")(
              r("AdsProductCatalogComplexSearchSource").getSearchSource(
                e,
                a.enableNoneOption === !0,
                a.shouldShowNotConnected === !0,
                a.enableManualUploadOption,
                (c = a.account) == null ? void 0 : c.account_id,
                t,
                a.shopLevelActivationCatalogCouponInfo,
                n,
                (d = a.targetingCountries) != null ? d : [],
                (m = a.isPCAUnificationEnabled) != null ? m : !1,
                (p = a.hasAnyCatalogs) != null ? p : !1,
                a.noneOptionSubtitle,
              ),
            )
          : null;
      return {
        searchSource: _,
        complexSearchSource: g,
        showMultipleBusinessSelector: f,
      };
    }
    function h(e, t, n, o) {
      return c.jsx(c.Fragment, {
        children:
          e != null
            ? c.jsx(
                r("AdsProductCatalogLowEventMatchRateNoticeContainer.react"),
                {
                  isCatalogOnByDefault: o,
                  isShownOnCampaignGroupLevel: n,
                  noticeType: t,
                  productCatalogID: e,
                },
              )
            : null,
      });
    }
    h.displayName = h.name + " [from " + i.id + "]";
    function y(e, t, n) {
      n === void 0 && (n = null);
      var r = o("AdsShopsAdsCountryUtils").getOnsiteCheckoutCountriesToFilter(
          e
            .flatMap(function (e) {
              var t;
              return e == null || (t = e.commerce_merchant_settings) == null
                ? void 0
                : t.onsite_checkout_enabled_countries;
            })
            .filter(Boolean),
          t != null ? t : [],
        ),
        a = o("AdsUEditorAdgroupShopFilterUtils").filterOnsiteCheckoutCountries(
          r,
        );
      return e.filter(function (e) {
        var t = a(e);
        return t || (n != null && e.id === n);
      });
    }
    function C(e, t) {
      return e !== !0 || t === !0
        ? null
        : c.jsx(r("Surface.react"), {
            surface: "catalog_guidance_governance_catalog_segment_explanation",
            children: c.jsx(r("GeoGuidanceCard.react"), {
              header: c.jsx(r("GeoGuidanceCardHeader.react"), {
                heading: s._(/*BTDS*/ ""),
              }),
              status: "active-feedback",
              xstyle: r("geoMargin").top16,
              children: c.jsx(r("GeoGuidanceCardContent.react"), {
                children: s._(/*BTDS*/ ""),
              }),
            }),
          });
    }
    C.displayName = C.name + " [from " + i.id + "]";
    function b(e) {
      if (e == null) return null;
      switch (e) {
        case "product_extension":
        case "creative_product_enhancement":
        case "ueditor_l1":
          return "ads_manager_l1";
        default:
          return "ads_manager_l3";
      }
    }
    function v(t, n, a) {
      return t == null
        ? new (e || (e = r("URI")))("#")
        : n == null
          ? o("ProductsSiteIdentifier.brands").getProductsUri(t)
          : o("createCatalogPageUrl").createCatalogProductPageURI(
              t,
              n,
              a != null ? a : "ads_manager_l3",
            );
    }
    function S(e) {
      var t,
        n,
        r = e.catalogs,
        a = e.previousSelectedCatalogID,
        i = e.selectedCatalogID,
        l = e.shopLevelActivationCatalogCouponInfo,
        s = r.find(function (e) {
          return e.id === i;
        }),
        u = r.find(function (e) {
          return e.id === a;
        }),
        c = s == null || (t = s.business) == null ? void 0 : t.id,
        d = u == null || (n = u.business) == null ? void 0 : n.id,
        m = new Set();
      r.forEach(function (e) {
        e.business != null && m.add(e.business.id);
      });
      var p = m.size,
        _ = p > 1,
        f =
          c != null
            ? r.filter(function (e) {
                var t;
                return ((t = e.business) == null ? void 0 : t.id) === c;
              }).length
            : 0,
        g =
          d != null
            ? r.filter(function (e) {
                var t;
                return ((t = e.business) == null ? void 0 : t.id) === d;
              }).length
            : 0,
        h = o(
          "AdsAccountCatalogSearchUtils",
        ).filterAndSortCatalogsForAdsAccountCatalogSelectorComponent(
          r,
          l != null ? l : void 0,
        ),
        y = [],
        C = new Set();
      h.forEach(function (e) {
        var t = e.business;
        t != null && !C.has(t.id) && (C.add(t.id), y.push(t.id));
      });
      var b = c != null ? y.indexOf(c) : -1,
        v = d != null ? y.indexOf(d) : -1;
      return {
        catalogs_in_previous_selected_business_count: String(g),
        catalogs_in_selected_business_count: String(f),
        is_grouped_by_business_view: String(_),
        previous_business_index: String(v),
        previous_catalog_business_id: String(d),
        selected_business_index: String(b),
        selected_catalog_business_id: String(c),
        total_businesses_count: String(p),
      };
    }
    ((l.shouldShowProductCountWarning = m),
      (l.getGeoStatusIndicator = p),
      (l.getShouldShowSetupErrorsWithExposure = _),
      (l.getSelectedCatalogIndex = f),
      (l.getSearchSourceConfiguration = g),
      (l.lowMatchRateContainer = h),
      (l.getSelectableCatalogs = y),
      (l.getNoticeForNoCatalogSegmentAvailable = C),
      (l.renderingSurfaceToNavSource = b),
      (l.getCatalogProductURL = v),
      (l.getCatalogSelectionBusinessContext = S));
  },
  226,
);
