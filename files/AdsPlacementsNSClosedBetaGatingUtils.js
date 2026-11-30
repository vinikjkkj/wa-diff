__d(
  "AdsPlacementsNSClosedBetaGatingUtils",
  [
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsBuyingTypes",
    "AdsRegulatedCategoryUtils",
    "AdsSensitiveVerticalUtils",
    "ClickToMessageAdDestinationUtils",
    "enumUtils",
    "gkx",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = [
        (e = r("AdsAPIObjectives")).OUTCOME_SALES,
        e.CONVERSIONS,
        e.WEBSITE_CONVERSIONS,
        e.PRODUCT_CATALOG_SALES,
        e.XPLATFORM_SALES,
        e.OUTCOME_LEADS,
        e.LEAD_GENERATION,
        e.APP_INSTALLS,
        e.MOBILE_APP_INSTALLS,
        e.CANVAS_APP_INSTALLS,
        e.OUTCOME_ENGAGEMENT,
        e.POST_ENGAGEMENT,
        e.PAGE_LIKES,
        e.EVENT_RESPONSES,
        e.VIDEO_VIEWS,
        e.MESSAGES,
      ],
      u = [
        e.OUTCOME_AWARENESS,
        e.OUTCOME_TRAFFIC,
        e.BRAND_AWARENESS,
        e.REACH,
        e.LINK_CLICKS,
      ];
    function c(e) {
      return o(
        "ClickToMessageAdDestinationUtils",
      ).isClickToMessageAdDestination(
        o("enumUtils").coerceNullable(e, r("AdCampaignDestination")),
      );
    }
    var d = new Set(s);
    function m(e) {
      return d.has(e);
    }
    function p(e, t) {
      return e !== r("AdsAPIObjectives").OUTCOME_ENGAGEMENT
        ? !1
        : t
          ? r("qex")._("4616") === !0
          : r("qex")._("4258") === !0;
    }
    function _(e) {
      return (
        e !== r("AdsBuyingTypes").RESERVED && e !== r("AdsBuyingTypes").MIXED
      );
    }
    function f(e, t) {
      return _(t) && m(e);
    }
    function g(e) {
      return (
        r("justknobx")._("4127") &&
        (e === !0 ||
          o("AdsSensitiveVerticalUtils").isAccountInSensitiveVerticals())
      );
    }
    function h(e) {
      return e.some(function (e) {
        return o("AdsRegulatedCategoryUtils").isAdsRegulatedCategory({
          special_ad_categories: e.special_ad_categories,
        });
      });
    }
    function y() {
      return r("gkx")("23358");
    }
    function C(e, t) {
      return !m(e) || g(t) ? !1 : r("gkx")("5560");
    }
    function b(e, t) {
      return C(e, t);
    }
    function v(e, t, n) {
      var o;
      if (!f(e, t) || !C(e, n)) return !1;
      if (y()) {
        var a;
        return (a = r("qex")._("692")) != null ? a : !1;
      }
      var i = (o = r("qex")._("2724")) != null ? o : !1,
        l = p(e);
      return i && !l;
    }
    function S(e) {
      return c(e) ? R() : !1;
    }
    function R() {
      return y() ? !1 : r("qex")._("2727") === !0;
    }
    function L(e) {
      return E(e) && R();
    }
    function E(e) {
      return e.length > 0 && e.every(c);
    }
    function k(e, t) {
      return e != null ? e : r("justknobx")._("6573") && t;
    }
    function I(e) {
      var t = e.buyingType,
        n = e.destinationType,
        r = e.isCurrentlyAdvantagePlusPlacement,
        o = e.isNewCampaign,
        a = e.isSpecialAdCategory,
        i = e.objective,
        l = e.wasPublishedWithAutomaticPlacement;
      return t != null && v(i, t, a) && (o ? r : k(l, r)) && !S(n);
    }
    function T() {
      return y() ? !0 : r("gkx")("8108") ? r("qex")._("2733") === !1 : !1;
    }
    function D(e) {
      return I(e) && T();
    }
    function x(e) {
      var t = e.buyingType,
        n = e.destinationType,
        r = e.isSpecialAdCategory,
        o = e.objective;
      return t != null && v(o, t, r) && !S(n);
    }
    function $(e, t, n) {
      return !f(e, t) || g(n) ? !1 : r("gkx")("5587");
    }
    function P(e, t) {
      return !f(e, t) || g() ? !1 : r("gkx")("10178");
    }
    function N(e, t) {
      return P(e, t) ? (y() ? !0 : !p(e, "silent")) : !1;
    }
    function M(e, t) {
      var n;
      if (!P(e, t)) return !1;
      if (y()) {
        var o;
        return (o = r("qex")._("922")) != null ? o : !1;
      }
      var a = (n = r("qex")._("2753")) != null ? n : !1,
        i = p(e);
      return a && !i;
    }
    function w(e, t) {
      return M(e, t) !== !0
        ? !1
        : y()
          ? r("qex")._("1364") === !1
          : r("qex")._("2965") === !1;
    }
    function A() {
      return y() ? !1 : r("qex")._("5080") === !0;
    }
    function F(e, t, n) {
      return M(e, t) && E(n) && A();
    }
    function O(e) {
      return e ? r("gkx")("13804") : r("gkx")("8994");
    }
    function B(e, t) {
      var n;
      if (!P(e, t) || !O()) return !1;
      var o = (n = r("qex")._("1579")) != null ? n : !1;
      if (y()) return o;
      var a = p(e);
      return o && !a;
    }
    ((l.ELIGIBLE_OBJECTIVES = s),
      (l.INELIGIBLE_OBJECTIVES = u),
      (l.isNSEligibleObjective = m),
      (l.isNSEligibleBuyingType = _),
      (l.isAnyNSSpecialAdCategoryCampaignGroup = h),
      (l.isAdAccountInNSClosedBetaCohort = y),
      (l.isMaybeEligibleForNSClosedBetaL2Changes = b),
      (l.isAdAccountEligibleForNSClosedBetaL2Changes = v),
      (l.isNSCTXCampaignExcluded = S),
      (l.isNSCTXCarveOutEnabled = R),
      (l.areNSCTXCampaignsExcluded = L),
      (l.resolveWasPublishedWithAutomaticPlacement = k),
      (l.shouldHideNSClosedBetaL2PlacementControls = I),
      (l.isNSDeviceControlsRelaxed = T),
      (l.shouldHideNSDeviceControls = D),
      (l.shouldHideNSPlacementsABTest = x),
      (l.isAdAccountEligibleForNSClosedBetaL2ChangesBanner = $),
      (l.isAdAccountEligibleForNSClosedBetaL1Changes = N),
      (l.isAdAccountEligibleForNSClosedBetaL1ChangesWithQE = M),
      (l.isAdAccountEligibleForNSClosedBetaMMFullExclusion = w),
      (l.isNSCTXMMFullExclusionEnabled = A),
      (l.isAdAccountEligibleForNSCTXMMFullExclusion = F),
      (l.isAdAccountInNSPartnershipAdsOrganicCohort = O),
      (l.isAdAccountEligibleForNSPartnershipAdsOrganic = B));
  },
  98,
);
