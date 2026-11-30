__d(
  "AdsShopsAdsCountryUtils",
  ["fbt", "AdsUEditorCampaignSAIPLocationUtils", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react"));
    function c() {
      return o(
        "AdsUEditorCampaignSAIPLocationUtils",
      ).isEligibleForSAIPi18nExpansion()
        ? s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m0",
              u.jsx("strong", { children: s._(/*BTDS*/ "") }),
            ),
            s._implicitParam(
              "=m2",
              u.jsx("strong", { children: s._(/*BTDS*/ "") }),
            ),
          ])
        : s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m1",
              u.jsx("strong", { children: s._(/*BTDS*/ "") }),
            ),
          ]);
    }
    function d() {
      return o(
        "AdsUEditorCampaignSAIPLocationUtils",
      ).isEligibleForSAIPi18nExpansion()
        ? s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m1",
              u.jsx("strong", { children: s._(/*BTDS*/ "") }),
            ),
            s._implicitParam(
              "=m4",
              u.jsx("strong", { children: s._(/*BTDS*/ "") }),
            ),
          ])
        : s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m0",
              u.jsx("strong", { children: s._(/*BTDS*/ "") }),
            ),
          ]);
    }
    function m(e, t) {
      if (
        !o(
          "AdsUEditorCampaignSAIPLocationUtils",
        ).isEligibleForSAIPi18nExpansion()
      )
        return null;
      var n = t.filter(function (e) {
        return o("AdsUEditorCampaignSAIPLocationUtils").isCountrySAIPSupported(
          e,
        );
      });
      return n.length === 0
        ? "TARGETING_COUNTRIES_NOT_SUPPORTED"
        : n.filter(function (t) {
              return e.indexOf(t) > -1;
            }).length === 0
          ? "NO_SELECTABLE_ONSITE_CHECKOUT_SHOP_COUNTRIES_MATCH_TARGETING_COUNTRIES"
          : null;
    }
    function p(e, t) {
      if (
        !o(
          "AdsUEditorCampaignSAIPLocationUtils",
        ).isEligibleForSAIPi18nExpansion()
      )
        return e;
      var n = t.filter(function (e) {
        return o("AdsUEditorCampaignSAIPLocationUtils").isCountrySAIPSupported(
          e,
        );
      });
      if (n.length === 0) return e;
      var r = n.filter(function (t) {
        return e.indexOf(t) > -1;
      });
      return r.length > 0 ? r : e;
    }
    ((l.getSimpleShopsAdsSupportedCountriesConcatenated = c),
      (l.getShopsAdsSupportedCountriesConcatenatedForShopifyStoreContext = d),
      (l.renderShopOnsiteCheckoutCountryNoticeReason = m),
      (l.getOnsiteCheckoutCountriesToFilter = p));
  },
  226,
);
