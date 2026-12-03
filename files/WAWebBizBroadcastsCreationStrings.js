__d(
  "WAWebBizBroadcastsCreationStrings",
  ["fbt", "WAWebBizBroadcastsRecipientUtils", "justknobx"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e() {
      return s._(/*BTDS*/ "");
    }
    function u() {
      return s._(/*BTDS*/ "");
    }
    function c() {
      return s._(/*BTDS*/ "");
    }
    function d() {
      return s._(/*BTDS*/ "");
    }
    function m(e) {
      return e ? p() : s._(/*BTDS*/ "");
    }
    function p() {
      return s._(/*BTDS*/ "");
    }
    function _() {
      return s._(/*BTDS*/ "");
    }
    function f() {
      return s._(/*BTDS*/ "");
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
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function L(e) {
      return s._(/*BTDS*/ "", [s._param("count", e)]);
    }
    function E() {
      return s._(/*BTDS*/ "");
    }
    function k() {
      return s._(/*BTDS*/ "");
    }
    function I() {
      return s._(/*BTDS*/ "");
    }
    function T() {
      return s._(/*BTDS*/ "");
    }
    function D() {
      return s._(/*BTDS*/ "");
    }
    function x() {
      return s._(/*BTDS*/ "");
    }
    function $() {
      return s._(/*BTDS*/ "");
    }
    function P() {
      return s._(/*BTDS*/ "");
    }
    function N() {
      return s._(/*BTDS*/ "");
    }
    function M() {
      return s._(/*BTDS*/ "");
    }
    function w() {
      return s._(/*BTDS*/ "");
    }
    function A() {
      return s._(/*BTDS*/ "");
    }
    function F() {
      return s._(/*BTDS*/ "");
    }
    function O(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function B() {
      return s._(/*BTDS*/ "");
    }
    function W() {
      return s._(/*BTDS*/ "");
    }
    function q() {
      return s._(/*BTDS*/ "");
    }
    function U() {
      return s._(/*BTDS*/ "");
    }
    function V() {
      return s._(/*BTDS*/ "");
    }
    function H() {
      return s._(/*BTDS*/ "");
    }
    function G() {
      return s._(/*BTDS*/ "");
    }
    function z() {
      return s._(/*BTDS*/ "");
    }
    function j() {
      return s._(/*BTDS*/ "");
    }
    function K(e) {
      return s._(/*BTDS*/ "", [s._param("count", e)]);
    }
    function Q() {
      return s._(/*BTDS*/ "");
    }
    function X() {
      return s._(/*BTDS*/ "");
    }
    function Y() {
      return s._(/*BTDS*/ "");
    }
    function J() {
      return s._(/*BTDS*/ "");
    }
    function Z() {
      return s._(/*BTDS*/ "");
    }
    function ee() {
      return s._(/*BTDS*/ "");
    }
    function te() {
      return s._(/*BTDS*/ "");
    }
    function ne() {
      return s._(/*BTDS*/ "");
    }
    function re(e) {
      var t = e.broadcastJidIsNull,
        n = e.checkoutFailed,
        a = e.contactsCount,
        i = e.hasPendingBillingAction,
        l = e.hasRequiredBusinessInfo,
        u = e.isCreatingCampaign,
        c = e.isLoadingBusinessInfo,
        d = e.isMessageEmpty,
        m = o("WAWebBizBroadcastsRecipientUtils").getRecipientLimit();
      return u
        ? null
        : t
          ? te()
          : c
            ? s._(/*BTDS*/ "")
            : l
              ? a < 2
                ? r("justknobx")._("8068")
                  ? s._(/*BTDS*/ "")
                  : s._(/*BTDS*/ "")
                : a > m
                  ? s._(/*BTDS*/ "", [s._param("recipientLimit", m)])
                  : i
                    ? ee()
                    : d
                      ? ne()
                      : n
                        ? r("justknobx")._("8427")
                          ? s._(/*BTDS*/ "")
                          : s._(/*BTDS*/ "")
                        : null
              : s._(/*BTDS*/ "");
    }
    ((l.getNewBroadcastButtonLabel = e),
      (l.getNewBroadcastDrawerTitle = u),
      (l.getCreateBroadcastDrawerTitle = c),
      (l.getDuplicateBroadcastDrawerTitle = d),
      (l.getSendNowButtonLabel = m),
      (l.getSendingBroadcastButtonLabel = p),
      (l.getAudienceSectionTitle = _),
      (l.getChooseAudienceLabel = f),
      (l.getAddAudienceLabel = g),
      (l.getCreateAudienceLabel = h),
      (l.getNewAudienceLabel = y),
      (l.getImportAudienceLabel = C),
      (l.getExistingAudiencesLabel = b),
      (l.getAudienceSectionSubtitle = v),
      (l.getSelectedAudiencesAriaLabel = S),
      (l.getAudienceRecipientCountLabel = R),
      (l.getOverlappingRecipientsWarning = L),
      (l.getImportedLabel = E),
      (l.getAudienceImportedToastLabel = k),
      (l.getAudienceCreatedToastLabel = I),
      (l.getAudienceUpdatedToastLabel = T),
      (l.getMessageSectionTitle = D),
      (l.getAttachmentSectionTitle = x),
      (l.getAttachmentSectionSubtitle = $),
      (l.getOptionalLabel = P),
      (l.getEditMediaAriaLabel = N),
      (l.getRemoveMediaAriaLabel = M),
      (l.getDefaultCatalogLabel = w),
      (l.getPreviewSectionTitle = A),
      (l.getPreviewMessagePlaceholder = F),
      (l.getDocumentPreviewPagesCount = O),
      (l.getDetailsSectionTitle = B),
      (l.getBillingSummarySectionTitle = W),
      (l.getTotalRecipientsLabel = q),
      (l.getEstimatedCostLabel = U),
      (l.getEstimatedTaxLabel = V),
      (l.getEstimatedTotalLabel = H),
      (l.getCreditsUsedLabel = G),
      (l.getAvailableCreditsLabel = z),
      (l.getExistingAudiencesDialogTitle = j),
      (l.getExistingAudienceRecipientsLabel = K),
      (l.getExistingAudiencesSaveButtonLabel = Q),
      (l.getBroadcastAudienceInfoLabel = X),
      (l.getExitConfirmationTitle = Y),
      (l.getExitConfirmationBody = J),
      (l.getExitConfirmationContinueButton = Z),
      (l.getPaymentPendingDisabledReason = ee),
      (l.getChooseAudienceDisabledReason = te),
      (l.getMessageEmptyDisabledReason = ne),
      (l.getSendNowButtonDisabledReason = re));
  },
  226,
);
