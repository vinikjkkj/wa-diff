__d(
  "AdsUEditorAdgroupShopFilterUtils",
  [
    "AdsShopsAdsCountryUtils",
    "AdsUEditorAdgroupShopOnboardingUtils",
    "AdsUEditorCampaignSAIPLocationUtils",
    "AdsUEditorCrossChannelShopsAdsCommon",
    "adsUEditorEligibleForNoCMSSelector",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n;
      return (
        (e == null ? void 0 : e.shop_status) === "ACTIVE" &&
        (
          (e == null || (n = e.commerce_merchant_settings) == null
            ? void 0
            : n.shop_ads_capabilities) || []
        ).includes(
          t ? "OFFSITE_IAB_CHECKOUT_ENABLED" : "ONSITE_CHECKOUT_ENABLED",
        )
      );
    }
    function s(e, t) {
      return function (n) {
        var o;
        return (
          (
            (n == null || (o = n.commerce_merchant_settings) == null
              ? void 0
              : o.shop_ads_capabilities) || []
          ).includes(
            t ? "OFFSITE_IAB_CHECKOUT_ENABLED" : "ONSITE_CHECKOUT_ENABLED",
          ) ||
          (r("isTruthy")(e) && r("isTruthy")(n.id) && e.includes(n.id))
        );
      };
    }
    function u(e, t) {
      return function (n) {
        return e && t != null ? n.id === t : !0;
      };
    }
    function c(e, t) {
      return function (n) {
        return e &&
          t != null &&
          o("adsUEditorEligibleForNoCMSSelector").isEligibleForNoCMS({
            logExposureForCMSRemoval: !1,
          })
          ? n.id === t
          : !0;
      };
    }
    function d(e) {
      return function (t) {
        if (e != null) {
          var n;
          return (
            ((n = t.commerce_merchant_settings) == null ? void 0 : n.id) === e
          );
        }
        return !0;
      };
    }
    function m(e) {
      return function (t) {
        var n;
        if (
          !o(
            "AdsUEditorCampaignSAIPLocationUtils",
          ).isEligibleForSAIPi18nExpansion()
        )
          return !0;
        var r =
          (n = t.commerce_merchant_settings) == null
            ? void 0
            : n.onsite_checkout_enabled_countries;
        return r == null
          ? !0
          : r.some(function (t) {
              return e.includes(t);
            });
      };
    }
    function p(e, t, n) {
      var r, a;
      if (
        t == null ||
        n == null ||
        e.find(function (e) {
          return e.id === t;
        })
      )
        return e;
      var i = o(
        "AdsUEditorCrossChannelShopsAdsCommon",
      ).getShopQueryTypeFromStorefrontType(n);
      if (i == null) return e;
      var l = babelHelpers.extends({}, i, {
        cms_id: (r = n.commerce_merchant_settings) == null ? void 0 : r.id,
        disabled_reason: null,
        onsite_checkout_enabled_countries:
          (a = n.commerce_merchant_settings) == null
            ? void 0
            : a.onsite_checkout_enabled_countries,
      });
      return [l].concat(e);
    }
    function _(e, t, n, r, a, i, l, p, _, f) {
      var g = null;
      if (((g = e.hasError() ? null : e.getValue()), g == null || g === void 0))
        return [];
      var h = o("AdsShopsAdsCountryUtils").getOnsiteCheckoutCountriesToFilter(
          g.data
            .flatMap(function (e) {
              var t;
              return e == null || (t = e.commerce_merchant_settings) == null
                ? void 0
                : t.onsite_checkout_enabled_countries;
            })
            .filter(Boolean),
          _,
        ),
        y = g.data
          .filter(s(i, f))
          .filter(u(t, n))
          .filter(c(t, a))
          .filter(d(r))
          .filter(m(h)),
        C = [];
      return (
        y.forEach(function (e) {
          var t,
            n =
              (t = e.commerce_merchant_settings) == null ||
              (t = t.shops) == null
                ? void 0
                : t.data;
          n == null ||
            n.forEach(function (t) {
              var n, r;
              if (
                (t == null || (n = t.fb_sales_channel) == null
                  ? void 0
                  : n.fb_page) != null ||
                (t == null || (r = t.ig_sales_channel) == null
                  ? void 0
                  : r.ig_user) != null
              ) {
                var a,
                  i,
                  s,
                  u,
                  c = o(
                    "AdsUEditorAdgroupShopOnboardingUtils",
                  ).areShopsOnboardingIdentities(
                    l,
                    t == null ||
                      (a = t.fb_sales_channel) == null ||
                      (a = a.fb_page) == null
                      ? void 0
                      : a.id,
                    t == null ||
                      (i = t.ig_sales_channel) == null ||
                      (i = i.ig_user) == null
                      ? void 0
                      : i.legacy_instagram_user_id,
                    p,
                  ),
                  d = null;
                (t == null ? void 0 : t.shop_status) !== "ACTIVE" &&
                  !c &&
                  (d = "INACTIVE_SHOP");
                var m = babelHelpers.extends({}, t, {
                  cms_id:
                    (s = e.commerce_merchant_settings) == null ? void 0 : s.id,
                  onsite_checkout_enabled_countries:
                    (u = e.commerce_merchant_settings) == null
                      ? void 0
                      : u.onsite_checkout_enabled_countries,
                  disabled_reason: d,
                });
                C.push(m);
              }
            });
        }),
        C
      );
    }
    function f(e) {
      var t = e.map(function (e) {
        var t;
        return e == null || (t = e.commerce_merchant_settings) == null
          ? void 0
          : t.id;
      });
      return t.length === 2
        ? t[0] != null
          ? t[1] == null || t[0] === t[1]
          : t[1] != null
        : !1;
    }
    function g(e, t, n) {
      return e == null
        ? void 0
        : e.every(function (e) {
            if ((e == null ? void 0 : e.id) == null) return !0;
            if (n != null) {
              var r;
              return (
                (e == null || (r = e.shop_catalog) == null ? void 0 : r.id) ===
                n
              );
            }
            if (t != null) {
              var a;
              return (
                ((a = e.commerce_merchant_settings) == null ? void 0 : a.id) ===
                t
              );
            }
            return !!o("adsUEditorEligibleForNoCMSSelector").isEligibleForNoCMS(
              { logExposureForCMSRemoval: !1 },
            );
          });
    }
    function h(t, n) {
      var r,
        o,
        a = t
          .filter(function (t) {
            return e(t, n);
          })
          .filter(Boolean);
      return a.length === 2 &&
        ((r = a[0]) == null ? void 0 : r.id) ===
          ((o = a[1]) == null ? void 0 : o.id)
        ? [a[0]]
        : a;
    }
    ((l.filterOnsiteCheckoutCountries = m),
      (l.appendSelectedShops = p),
      (l.getEligibleShopsWithSalesChannel = _),
      (l.hasUniqueCMSIDFromIdentities = f),
      (l.isConnectedToCorrectCatalog = g),
      (l.getUniqueActiveShops = h));
  },
  98,
);
