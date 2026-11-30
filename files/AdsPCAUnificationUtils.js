__d(
  "AdsPCAUnificationUtils",
  [
    "AdsAPIObjectives",
    "AdsCampaignGroupPromotedObject.flow",
    "AdsPCAUnificationDuplicationContentUtils",
    "AdsPECreationMode",
    "gkx",
    "isFalsey",
    "isTruthy",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("gkx")("15937");
    }
    function s(e) {
      return (
        e === void 0 && (e = !0),
        e === !0 ? r("gkx")("10960") : r("gkx")("10965")
      );
    }
    function u(e) {
      return (
        e === void 0 && (e = !1),
        e === !0 ? r("gkx")("25514") : r("gkx")("25515")
      );
    }
    function c() {
      return r("gkx")("20014");
    }
    function d(e) {
      return (
        e === void 0 && (e = !1),
        e === !0
          ? r("qex")._("151") === "test_creation_only"
          : r("qex")._("352") === "test_creation_only"
      );
    }
    function m(e) {
      return (
        e === void 0 && (e = !1),
        e === !0
          ? r("qex")._("151") === "test_creation_and_duplication"
          : r("qex")._("352") === "test_creation_and_duplication"
      );
    }
    function p(e) {
      return (e === void 0 && (e = !1), d(e) || m(e));
    }
    function _() {
      return s(!0) && r("gkx")("1905");
    }
    function f() {
      return s();
    }
    function g(t) {
      return y(t) && e();
    }
    function h(e, t) {
      return (t === void 0 && (t = !1), y(e) && s(t));
    }
    function y(e) {
      switch (e) {
        case r("AdsAPIObjectives").OUTCOME_SALES:
          return !0;
        default:
          return !1;
      }
    }
    function C(e) {
      return r("isTruthy")(e == null ? void 0 : e.is_pca_unified);
    }
    function b(e) {
      var t, n;
      return e == null
        ? null
        : C(e.campaignGroup)
          ? (t = e.adgroup.creative) == null
            ? void 0
            : t.product_set_id
          : (n = e.campaign.promoted_object) == null
            ? void 0
            : n.product_set_id;
    }
    function v(e) {
      var t;
      return (
        r("isTruthy")(e == null ? void 0 : e.is_pca_unified) &&
        r("isTruthy")(
          e == null || (t = e.promoted_object) == null
            ? void 0
            : t.product_catalog_id,
        )
      );
    }
    function S(e) {
      var t;
      return (
        r("isTruthy")(e == null ? void 0 : e.is_pca_unified) &&
        r("isFalsey")(
          (t = e.promoted_object) == null ? void 0 : t.product_catalog_id,
        )
      );
    }
    function R(e) {
      var t;
      return (
        r("isFalsey")(e == null ? void 0 : e.is_pca_unified) &&
        r("isFalsey")(
          e == null || (t = e.promoted_object) == null
            ? void 0
            : t.product_catalog_id,
        )
      );
    }
    function L(e) {
      var t;
      return (
        r("isTruthy")(e == null ? void 0 : e.collaborative_ads_partner_info) &&
        r("isTruthy")(
          e == null || (t = e.promoted_object) == null
            ? void 0
            : t.product_catalog_id,
        )
      );
    }
    function E(e) {
      var t;
      return (
        r("isTruthy")(e == null ? void 0 : e.is_pca_unified) &&
        r("isTruthy")(e == null ? void 0 : e.collaborative_ads_partner_info) &&
        r("isTruthy")(
          e == null || (t = e.promoted_object) == null
            ? void 0
            : t.product_catalog_id,
        )
      );
    }
    function k(e, t, n, a) {
      var i = a === r("AdsPECreationMode").DuplicateCampaigns;
      if (s()) {
        if (n != null) {
          var l;
          if (n.isOriginCampaignGroupPcaUnified === !0 && e === !1) {
            if (!r("justknobx")._("5998"))
              return o(
                "AdsPCAUnificationDuplicationContentUtils",
              ).adsPCAUnificationDisableNonUnifiedToUnifiedReparentingTooltip(
                i,
              );
          } else if (n.isOriginCampaignGroupPcaUnified === !1 && e === !0) {
            var u = a === r("AdsPECreationMode").DuplicateCampaigns,
              c = a === r("AdsPECreationMode").DuplicateAdgroups,
              d = !1;
            if (u) {
              var m = n.isL2PcaUnifiableWithCatalog,
                p = m != null && (m.catalog_id == null || m.catalog_id === t);
              d = r("justknobx")._("4808") && s() && p;
            } else if (c) {
              var _,
                f = (_ = n.l1CatalogId) != null ? _ : null,
                g = f == null || f === (t != null ? t : null);
              d = s() && r("justknobx")._("4808") && g;
            }
            if (!d)
              return o(
                "AdsPCAUnificationDuplicationContentUtils",
              ).adsPCAUnificationDisableNonUnifiedToUnifiedReparentingTooltip(
                i,
              );
          } else if (
            n.isOriginCampaignGroupPcaUnified &&
            e === !0 &&
            (t != null ? t : null) !==
              ((l = n.originCampaignGroupCatalogId) != null ? l : null)
          )
            return o(
              "AdsPCAUnificationDuplicationContentUtils",
            ).adsPCAUnificationDisableUnifiedToDifferentCatalogReparentingTooltip();
        }
      } else if (e === !0)
        return o(
          "AdsPCAUnificationDuplicationContentUtils",
        ).adsPCAUnificationDisableNonUnifiedToUnifiedReparentingLegacyTooltip();
    }
    function I(e, t) {
      return babelHelpers.extends(
        {},
        e != null
          ? e
          : o("AdsCampaignGroupPromotedObject.flow")
              .DEFAULT_CAMPAIGN_GROUP_PROMOTED_OBJECT,
        { product_catalog_id: t },
      );
    }
    function T(e, t) {
      return (
        r("isFalsey")(e) && r("AdsAPIObjectives").OUTCOME_SALES === t && s(!0)
      );
    }
    function D(e, t, n, o, a) {
      var i = e === "ad_set",
        l = e === "ad";
      if (!i && !l) return !1;
      var s = i ? t != null : r("isTruthy")(a);
      return s && T(n, o);
    }
    function x(e, t, n) {
      if (e === "ad_set") {
        var r;
        return (r = t == null ? void 0 : t.catalog_id) != null ? r : null;
      }
      return e === "ad" ? n : null;
    }
    function $(e, t, n, o) {
      return e !== "ad" ? !1 : r("isTruthy")(o) && T(t, n);
    }
    function P(e) {
      if (e.promoted_object == null || !r("justknobx")._("196")) return e;
      var t = babelHelpers.extends({}, e.promoted_object);
      return (
        r("isTruthy")(t.boosted_product_set_id) &&
          delete t.boosted_product_set_id,
        r("isTruthy")(t.product_set_id) && delete t.product_set_id,
        r("isTruthy")(t.variation) && delete t.variation,
        babelHelpers.extends({}, e, { promoted_object: t })
      );
    }
    ((l.AdsIsPcaUnificationWs1GKEnabled = e),
      (l.AdsIsPcaUnificationWs1BetaGKEnabled = s),
      (l.AdsIsPcaUnificationWs1BetaWithMandatoryCatalogGKEnabled = u),
      (l.AdsIsPcaUnificationWs1BetaMandatoryCatalogOverrideGKEnabled = c),
      (l.AdsIsPcaUnificationWs1ScaledAlphaV2CreationOnlyQEEnabled = d),
      (l.AdsIsPcaUnificationWs1ScaledAlphaV2CreationAndDuplicationQEEnabled =
        m),
      (l.AdsIsPcaUnificationWs1ScaledAlphaV2QEEnabled = p),
      (l.AdsIsPCAUWs1BetaL3DAHeavy = _),
      (l.AdsIsCollaborativeAdsGKEnabledForPCAUnification = f),
      (l.getIsEligibleForPCAUnificationAlphaRT = g),
      (l.getIsEligibleForPCAUnificationBeta = h),
      (l.isObjectiveEligibleForPCAUnification = y),
      (l.isPcaUnificationEnabled = C),
      (l.getProductSetIDForAdObject = b),
      (l.isPcaUnificationEnabledAndL3CatalogSelected = v),
      (l.isPcaUnificationEnabledAndL3CatalogNotSelected = S),
      (l.isPcaUnificationDisabledAndL3CatalogNotSelected = R),
      (l.isCpasEnabledAndL3CatalogSegmentSelected = L),
      (l.isPcaUnifiedCollaborativeAd = E),
      (l.getDisableDuplicationReparentingForPcaUnificationText = k),
      (l.addProductCatalogToPromotedObject = I),
      (l.shouldTransformNewL3ToPCAUnified = D),
      (l.getCatalogForPCAUTransformation = x),
      (l.shouldTransformNewL2ToPCAUnified = $),
      (l.cleanL2SpecForPCAUnification = P));
  },
  98,
);
