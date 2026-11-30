__d(
  "AdsAccountCatalogSearchUtils",
  [
    "AdAccountDpaEligibleProductCatalogListStore_RELAY",
    "AdsApplicationIDs",
    "CatalogBusinessEventsLoggerHelper",
    "adsDynamicCampaignIsManualCatalog",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return /^[1-9]\d*$/.test(e);
    }
    function s(e) {
      var t;
      return !!(
        (t = e.commerce_merchant_settings) != null &&
        (t = t.shop_ads_capabilities) != null &&
        t.includes("ONSITE_CHECKOUT_ENABLED")
      );
    }
    function u(e) {
      var t;
      return !!(
        (t = e.commerce_merchant_settings) != null &&
        (t = t.shop_ads_capabilities) != null &&
        t.includes("OFFSITE_IAB_CHECKOUT_ENABLED")
      );
    }
    var c = function (t, n) {
        r("CatalogBusinessEventsLoggerHelper")
          .getAdsCreationLogger()
          .setEvent("catalog_selector_fetch_dynamically")
          .setAdAccountID(t)
          .setActionData(n)
          .log();
      },
      d = function (t, n) {
        var e = n.toLowerCase();
        return t.filter(function (t) {
          return (
            t.getTitle().toLowerCase().includes(e) ||
            t.getUniqueID().toLowerCase().includes(e)
          );
        });
      },
      m = function (t) {
        return t.find(function (e) {
          return !r("adsDynamicCampaignIsManualCatalog")(e);
        });
      };
    function p(e, t, n) {
      return r("AdAccountDpaEligibleProductCatalogListStore_RELAY")
        .loadWithFilter(e, { id: t })
        .then(function (e) {
          return n ? m(e) : e[0];
        });
    }
    function _(e, t) {
      var n = e.filter(function (e) {
        var t;
        return (
          e.name.toLowerCase() !== "Manually Added Products".toLowerCase() ||
          ((t = e.source_app) == null ? void 0 : t.id) !==
            r("AdsApplicationIDs").ADS_POWER_EDITOR
        );
      });
      return (
        (n = n
          .sort(function (e, n) {
            var r = t == null ? void 0 : t.get(e.id),
              o = t == null ? void 0 : t.get(n.id);
            return (o != null ? o : 0) - (r != null ? r : 0);
          })
          .filter(s)
          .concat(
            n.filter(function (e) {
              var t;
              return !(
                (t = e.commerce_merchant_settings) != null &&
                (t = t.shop_ads_capabilities) != null &&
                t.includes("ONSITE_CHECKOUT_ENABLED")
              );
            }),
          )),
        (n = n.filter(u).concat(
          n.filter(function (e) {
            return !u(e);
          }),
        )),
        n
      );
    }
    var f = function (t) {
        return t.reduce(function (e, t) {
          if (t.business) {
            var n,
              r = t.business.id;
            (e[r] ||
              (e[r] = {
                uniqueID: r,
                title: t.business.name,
                children: [],
                subtitle: "",
              }),
              (n = e[r].children) == null ||
                n.push({ uniqueID: t.id, title: t.name, item: t }));
          }
          return e;
        }, {});
      },
      g = function (t) {
        var e = new Set();
        return (
          t.some(function (t) {
            if (t.business && (e.add(t.business.id), e.size > 1)) return !0;
          }),
          e.size > 1
        );
      };
    ((l.isPositiveInteger = e),
      (l.logAdAccountCatalogSelectorDynamicSearch = c),
      (l.filterAdsAccountCatalogSelectorSearchEntries = d),
      (l.createDynamicSearchCatalogFetchPromise = p),
      (l.filterAndSortCatalogsForAdsAccountCatalogSelectorComponent = _),
      (l.groupCatalogsByBusiness = f),
      (l.hasMultipleBusinessInCatalogs = g));
  },
  98,
);
