__d(
  "AdsPlacementsNSGatingUtils",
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
    function p(e) {
      return (
        e !== r("AdsBuyingTypes").RESERVED && e !== r("AdsBuyingTypes").MIXED
      );
    }
    function _(e, t) {
      return p(t) && m(e);
    }
    function f(e) {
      return (
        r("justknobx")._("4127") &&
        (e === !0 ||
          o("AdsSensitiveVerticalUtils").isAccountInSensitiveVerticals())
      );
    }
    function g(e) {
      return e.some(function (e) {
        return o("AdsRegulatedCategoryUtils").isAdsRegulatedCategory({
          special_ad_categories: e.special_ad_categories,
        });
      });
    }
    function h() {
      return f() ? !1 : r("gkx")("10178");
    }
    function y(e, t) {
      return !m(e) || f(t) ? !1 : r("gkx")("5560");
    }
    function C(e, t) {
      return y(e, t);
    }
    function b(e, t, n) {
      return !_(e, t) || !y(e, n)
        ? !1
        : e !== r("AdsAPIObjectives").OUTCOME_ENGAGEMENT;
    }
    function v(e) {
      return c(e) ? S() : !1;
    }
    function S() {
      return !1;
    }
    function R(e) {
      return L(e) && S();
    }
    function L(e) {
      return e.length > 0 && e.every(c);
    }
    function E(e, t) {
      return e != null ? e : r("justknobx")._("6573") && t;
    }
    function k(e) {
      var t = e.buyingType,
        n = e.destinationType,
        r = e.isCurrentlyAdvantagePlusPlacement,
        o = e.isNewCampaign,
        a = e.isSpecialAdCategory,
        i = e.objective,
        l = e.wasPublishedWithAutomaticPlacement;
      return t != null && b(i, t, a) && (o ? r : E(l, r)) && !v(n);
    }
    function I() {
      return !1;
    }
    function T(e) {
      return k(e) && I();
    }
    function D(e) {
      var t = e.buyingType,
        n = e.destinationType,
        r = e.isSpecialAdCategory,
        o = e.objective;
      return t != null && b(o, t, r) && !v(n);
    }
    function x(e, t, n) {
      return !_(e, t) || f(n) ? !1 : r("gkx")("5587");
    }
    function $(e, t) {
      return !_(e, t) || f() ? !1 : r("gkx")("10178");
    }
    function P(e, t) {
      return $(e, t) ? e !== r("AdsAPIObjectives").OUTCOME_ENGAGEMENT : !1;
    }
    function N(e, t) {
      return P(e, t);
    }
    function M(e, t) {
      return !1;
    }
    function w() {
      return !0;
    }
    function A(e, t, n) {
      return N(e, t) && L(n) && w();
    }
    function F(e) {
      return e ? r("gkx")("30860") : r("gkx")("10178");
    }
    function O(e, t) {
      return $(e, t) ? e !== r("AdsAPIObjectives").OUTCOME_ENGAGEMENT : !1;
    }
    ((l.ELIGIBLE_OBJECTIVES = s),
      (l.INELIGIBLE_OBJECTIVES = u),
      (l.isNSEligibleObjective = m),
      (l.isNSEligibleBuyingType = p),
      (l.isAnyNSSpecialAdCategoryCampaignGroup = g),
      (l.isAdAccountInNSL1Cohort = h),
      (l.isMaybeEligibleForNSL2Changes = C),
      (l.isAdAccountEligibleForNSL2Changes = b),
      (l.isNSCTXCampaignExcluded = v),
      (l.isNSCTXCarveOutEnabled = S),
      (l.areNSCTXCampaignsExcluded = R),
      (l.resolveWasPublishedWithAutomaticPlacement = E),
      (l.shouldHideNSL2PlacementControls = k),
      (l.isNSDeviceControlsRelaxed = I),
      (l.shouldHideNSDeviceControls = T),
      (l.shouldHideNSPlacementsABTest = D),
      (l.isAdAccountEligibleForNSL2ChangesBanner = x),
      (l.isAdAccountEligibleForNSL1Changes = P),
      (l.isAdAccountEligibleForNSL1PerMediaChanges = N),
      (l.isAdAccountEligibleForNSMMFullExclusion = M),
      (l.isNSCTXMMFullExclusionEnabled = w),
      (l.isAdAccountEligibleForNSCTXMMFullExclusion = A),
      (l.isAdAccountInNSPartnershipAdsOrganicCohort = F),
      (l.isAdAccountEligibleForNSPartnershipAdsOrganic = O));
  },
  98,
);
