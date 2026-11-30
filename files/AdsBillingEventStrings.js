__d(
  "AdsBillingEventStrings",
  ["fbt", "AdsAPIBillingEvents", "gkx", "immutable"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      switch (e) {
        case "APP_INSTALLS":
          return s._(/*BTDS*/ "");
        case "CLICKS":
          return s._(/*BTDS*/ "");
        case "IMPRESSIONS":
          return s._(/*BTDS*/ "");
        case "LINK_CLICKS":
          return s._(/*BTDS*/ "");
        case "NONE":
          return s._(/*BTDS*/ "");
        case "OFFER_CLAIMS":
          return s._(/*BTDS*/ "");
        case "PAGE_LIKES":
          return s._(/*BTDS*/ "");
        case "POST_ENGAGEMENT":
          return s._(/*BTDS*/ "");
        case "VIDEO_VIEWS":
          return s._(/*BTDS*/ "");
        case "TWO_SECOND_CONTINUOUS_VIDEO_VIEWS":
          return s._(/*BTDS*/ "");
        case "COMPLETED_VIDEO_VIEWS":
          return s._(/*BTDS*/ "");
        case "THRUPLAY":
          return s._(/*BTDS*/ "");
        case "SIX_SECOND_VIDEO_VIEWS":
          return r("gkx")("16405") ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
        case "LISTING_INTERACTION":
          return r("gkx")("20897") ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
        case "PURCHASE":
          return r("gkx")("20897") ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
        default: {
          var t = new Error("Missing label for AdsAPIBillingEventsType " + e);
          throw (t.stack, t);
        }
      }
    }
    var u = r("immutable").Map([]),
      c = s._(/*BTDS*/ ""),
      d = r("immutable").Map([
        [r("AdsAPIBillingEvents").APP_INSTALLS, s._(/*BTDS*/ "")],
      ]),
      m = r("immutable").Map([
        ["no_sdk", s._(/*BTDS*/ "")],
        ["no_enough_history", s._(/*BTDS*/ "")],
      ]);
    function p(e) {
      return e === "single"
        ? s._(/*BTDS*/ "")
        : e === "all"
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
    }
    function _(e, t) {
      return e === 1
        ? t === "single"
          ? s._(/*BTDS*/ "")
          : t === "some"
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "")
        : t === "single"
          ? s._(/*BTDS*/ "")
          : t === "some"
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "");
    }
    function f(e) {
      return e === "single"
        ? s._(/*BTDS*/ "")
        : e === "some"
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
    }
    function g() {
      return s._(/*BTDS*/ "");
    }
    function h() {
      return s._(/*BTDS*/ "");
    }
    function y() {
      return s._(/*BTDS*/ "");
    }
    function C() {
      return s._(/*BTDS*/ "");
    }
    function b() {
      return s._(/*BTDS*/ "");
    }
    function v() {
      return s._(/*BTDS*/ "");
    }
    function S() {
      return s._(/*BTDS*/ "");
    }
    function R(e) {
      return s._(/*BTDS*/ "", [s._param("billing event", e)]);
    }
    function L(e) {
      switch (e) {
        case r("AdsAPIBillingEvents").LINK_CLICKS:
          return s._(/*BTDS*/ "");
        case r("AdsAPIBillingEvents").TWO_SECOND_CONTINUOUS_VIDEO_VIEWS:
          return s._(/*BTDS*/ "");
        case r("AdsAPIBillingEvents").SIX_SECOND_VIDEO_VIEWS:
          return r("gkx")("16405") ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
        case r("AdsAPIBillingEvents").VIDEO_VIEWS:
          return s._(/*BTDS*/ "");
        case r("AdsAPIBillingEvents").PAGE_LIKES:
          return s._(/*BTDS*/ "");
        default:
          return E(e);
      }
    }
    function E(t) {
      return e(t);
    }
    function k(e) {
      return u.get(e);
    }
    function I(e) {
      return d.get(e);
    }
    function T(e) {
      return m.get(e);
    }
    function D() {
      return s._(/*BTDS*/ "");
    }
    function x() {
      return s._(/*BTDS*/ "");
    }
    ((l.MORE_OPTIONS = c),
      (l.getUpdatedBillingEventDescriptionOnCampaign = p),
      (l.getUpdatedBillingEventDescriptionOnCampaignGroup = _),
      (l.getUpdatedBillingEventErrorOnAdgroup = f),
      (l.getBillingEventErrorTooltipString = g),
      (l.getUpdateBillingEventTooltipString = h),
      (l.getAMBillingEventUpdateNotice = y),
      (l.getAMBillingEventErrorNotice = C),
      (l.getAMBillingEventUpdateHovercardContent = b),
      (l.getAppInstallAvailableForBidCapTooltipString = v),
      (l.getAppInstallAvailableForMaximumBidTooltipString = S),
      (l.getBillingEventDisabledForCostCapTooltipString = R),
      (l.getBillingEventNameForTooltipString = L),
      (l.getLabel = E),
      (l.getDescription = k),
      (l.getIneligibleLabel = I),
      (l.getIneligibelErrorMessage = T),
      (l.getCPABillingDeprecationInlineWarningMessage = D),
      (l.getCPABillingDeprecationInlineErrorMessage = x));
  },
  226,
);
