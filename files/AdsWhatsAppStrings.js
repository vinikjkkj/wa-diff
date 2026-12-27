__d(
  "AdsWhatsAppStrings",
  ["fbt", "AdsClickToMessageBudgetGuidanceUtils", "AdsCurrencyFormatter"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t) {
      return (
        t === void 0 && (t = !0),
        e ? s._(/*BTDS*/ "") : t ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "")
      );
    }
    var u = s._(/*BTDS*/ ""),
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ "");
    function p() {
      return s._(/*BTDS*/ "");
    }
    function _() {
      return s._(/*BTDS*/ "");
    }
    var f = function (t) {
      return t ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    };
    function g() {
      return s._(/*BTDS*/ "");
    }
    var h = s._(/*BTDS*/ ""),
      y = s._(/*BTDS*/ ""),
      C = s._(/*BTDS*/ ""),
      b = s._(/*BTDS*/ ""),
      v = s._(/*BTDS*/ "");
    function S(e, t) {
      var n = function (n) {
        return r("AdsCurrencyFormatter").formatCurrency(t, n);
      };
      return s._(/*BTDS*/ "", [s._param("budget", n(e))]);
    }
    function R(e, t) {
      var n = function (n) {
        return r("AdsCurrencyFormatter").formatCurrency(t, n);
      };
      return s._(/*BTDS*/ "", [s._param("budget", n(e))]);
    }
    function L(e, t, n, a) {
      if (a) {
        var i = o(
            "AdsClickToMessageBudgetGuidanceUtils",
          ).getFormattedBudgetRange(e, n),
          l = i.formattedLower,
          u = i.formattedUpper;
        return s._(/*BTDS*/ "", [
          s._param("lowerBudget", l),
          s._param("upperBudget", u),
          s._param("optimalConversations", t),
        ]);
      }
      var c = r("AdsCurrencyFormatter").formatCurrency(n, e);
      return s._(/*BTDS*/ "", [
        s._param("optimalBudget", c),
        s._param("optimalConversations", t),
      ]);
    }
    function E(e, t, n, a) {
      if (a) {
        var i = o(
            "AdsClickToMessageBudgetGuidanceUtils",
          ).getFormattedBudgetRange(e, n),
          l = i.formattedLower,
          u = i.formattedUpper;
        return s._(/*BTDS*/ "", [
          s._param("lowerBudget", l),
          s._param("upperBudget", u),
          s._param("optimalConversations", t),
        ]);
      }
      var c = r("AdsCurrencyFormatter").formatCurrency(n, e);
      return s._(/*BTDS*/ "", [
        s._param("optimalBudget", c),
        s._param("optimalConversations", t),
      ]);
    }
    function k() {
      return s._(/*BTDS*/ "");
    }
    function I() {
      return s._(/*BTDS*/ "");
    }
    var T = s._(/*BTDS*/ ""),
      D = s._(/*BTDS*/ ""),
      x = s._(/*BTDS*/ ""),
      $ = s._(/*BTDS*/ ""),
      P = s._(/*BTDS*/ ""),
      N = s._(/*BTDS*/ ""),
      M = s._(/*BTDS*/ ""),
      w = s._(/*BTDS*/ ""),
      A = s._(/*BTDS*/ ""),
      F = s._(/*BTDS*/ ""),
      O = s._(/*BTDS*/ ""),
      B = s._(/*BTDS*/ ""),
      W = s._(/*BTDS*/ ""),
      q = s._(/*BTDS*/ ""),
      U = s._(/*BTDS*/ "");
    ((l.getConnectToWhatsAppLabel = e),
      (l.getConnectAccountLabel = u),
      (l.getConnectLabel = c),
      (l.getConnectButtonLabelPageMultiNumber = d),
      (l.getConnectAccountLabelPagelessMultiNumber = m),
      (l.getPageOrProfileNotConnectedPopoverWhatsAppBusinessLabel = p),
      (l.getPageOrProfileNotConnectedPopoverWhatsAppNumberLabel = _),
      (l.pageNotConnectedToWhatsAppSubtitle = f),
      (l.getWhatsAppLabel = g),
      (l.getErrorMessageForConnectingWhatsAppInCreativeHub = h),
      (l.whatsAppNumberHiddenGuidanceCardHeader = y),
      (l.whatsAppNumberHiddenGuidanceCardBody = C),
      (l.whatsAppNumberHiddenStackDescriptionText = b),
      (l.whatsAppNumberHiddenDropDownItemText = v),
      (l.getBudgetWarningContent = S),
      (l.getZOBudgetWarningContentForWTWA = R),
      (l.getWTWASABRRecommendationForDailyBudget = L),
      (l.getWTWASABRRecommendationForLifetimeBudget = E),
      (l.getWtwaZoSabrBudgetWarningContent = k),
      (l.getZoSabrBudgetWarningContent = I),
      (l.suggestedPostsSectionTitle = T),
      (l.otherSuggestedPostsSectionTitle = D),
      (l.adSetupCreateAdDescription = x),
      (l.adSetupUseExistingPostDescription = $),
      (l.adSetupUseCreativeHubMockupDescription = P),
      (l.WHATSAPP_THIRD_PARTY_DATA_SHARING_GUIDANCE_PHONE_LINKED_BODY = N),
      (l.WHATSAPP_THIRD_PARTY_DATA_SHARING_GUIDANCE_BUSINESS_LINKED_BODY = M),
      (l.WHATSAPP_THIRD_PARTY_DATA_SHARING_GUIDANCE_SEND_MESSAGE_LINK = w),
      (l.WHATSAPP_THIRD_PARTY_DATA_SHARING_GUIDANCE_IN_PLACE_AM_TEXT = A),
      (l.HIDE_OPTIONS_TEXT = F),
      (l.MORE_OPTIONS_TEXT = O),
      (l.DEFAULT_POST_HEADER = B),
      (l.DEFAULT_POST_DESCRIPTION = W),
      (l.DEFAULT_POST_WITH_MULTIPOST_HEADER = q),
      (l.DEFAULT_POST_WITH_MULTIPOST_DESCRIPTION = U));
  },
  226,
);
