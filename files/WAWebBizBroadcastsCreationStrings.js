__d(
  "WAWebBizBroadcastsCreationStrings",
  ["fbt", "WAWebBizBroadcastsRecipientUtils"],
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
    function m() {
      return s._(/*BTDS*/ "");
    }
    function p(e) {
      return e ? _() : s._(/*BTDS*/ "");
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
    function R() {
      return s._(/*BTDS*/ "");
    }
    function L() {
      return s._(/*BTDS*/ "");
    }
    function E() {
      return s._(/*BTDS*/ "");
    }
    function k(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function I(e) {
      return s._(/*BTDS*/ "", [s._param("count", e)]);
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
    function O() {
      return s._(/*BTDS*/ "");
    }
    function B() {
      return s._(/*BTDS*/ "");
    }
    function W() {
      return s._(/*BTDS*/ "");
    }
    function q(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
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
    function K() {
      return s._(/*BTDS*/ "");
    }
    function Q() {
      return s._(/*BTDS*/ "");
    }
    function X() {
      return s._(/*BTDS*/ "");
    }
    function Y(e) {
      return s._(/*BTDS*/ "", [s._param("count", e)]);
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
    function re() {
      return s._(/*BTDS*/ "");
    }
    function oe() {
      return s._(/*BTDS*/ "");
    }
    function ae() {
      return s._(/*BTDS*/ "");
    }
    function ie(e) {
      var t = e.broadcastJidIsNull,
        n = e.checkoutFailed,
        r = e.contactsCount,
        a = e.hasPendingBillingAction,
        i = e.hasRequiredBusinessInfo,
        l = e.isCreatingCampaign,
        u = e.isLoadingBusinessInfo,
        c = e.isMessageEmpty,
        d = o("WAWebBizBroadcastsRecipientUtils").getRecipientLimit();
      return l
        ? null
        : t
          ? oe()
          : u
            ? s._(/*BTDS*/ "")
            : i
              ? r < 2
                ? s._(/*BTDS*/ "")
                : r > d
                  ? s._(/*BTDS*/ "", [s._param("recipientLimit", d)])
                  : a
                    ? re()
                    : c
                      ? ae()
                      : n
                        ? s._(/*BTDS*/ "")
                        : null
              : s._(/*BTDS*/ "");
    }
    ((l.getBroadcastInReviewToastMessage = e),
      (l.getNewBroadcastButtonLabel = u),
      (l.getNewBroadcastDrawerTitle = c),
      (l.getCreateBroadcastDrawerTitle = d),
      (l.getDuplicateBroadcastDrawerTitle = m),
      (l.getSendNowButtonLabel = p),
      (l.getSendingBroadcastButtonLabel = _),
      (l.getAudienceSectionTitle = f),
      (l.getChooseAudienceLabel = g),
      (l.getInboxListAudienceAttachError = h),
      (l.getInboxListAudienceReselectNotice = y),
      (l.getAddAudienceLabel = C),
      (l.getCreateAudienceLabel = b),
      (l.getNewAudienceLabel = v),
      (l.getImportAudienceLabel = S),
      (l.getExistingAudiencesLabel = R),
      (l.getAudienceSectionSubtitle = L),
      (l.getSelectedAudiencesAriaLabel = E),
      (l.getAudienceRecipientCountLabel = k),
      (l.getOverlappingRecipientsWarning = I),
      (l.getImportedLabel = T),
      (l.getAudienceImportedToastLabel = D),
      (l.getAudienceCreatedToastLabel = x),
      (l.getAudienceUpdatedToastLabel = $),
      (l.getMessageSectionTitle = P),
      (l.getAttachmentSectionTitle = N),
      (l.getAttachmentSectionSubtitle = M),
      (l.getOptionalLabel = w),
      (l.getEditMediaAriaLabel = A),
      (l.getRemoveMediaAriaLabel = F),
      (l.getDefaultCatalogLabel = O),
      (l.getPreviewSectionTitle = B),
      (l.getPreviewMessagePlaceholder = W),
      (l.getDocumentPreviewPagesCount = q),
      (l.getDetailsSectionTitle = U),
      (l.getBillingSummarySectionTitle = V),
      (l.getTotalRecipientsLabel = H),
      (l.getEstimatedCostLabel = G),
      (l.getEstimatedTaxLabel = z),
      (l.getEstimatedTotalLabel = j),
      (l.getCreditsUsedLabel = K),
      (l.getAvailableCreditsLabel = Q),
      (l.getExistingAudiencesDialogTitle = X),
      (l.getExistingAudienceRecipientsLabel = Y),
      (l.getExistingAudiencesSaveButtonLabel = J),
      (l.getBroadcastAudienceInfoLabel = Z),
      (l.getExitConfirmationTitle = ee),
      (l.getExitConfirmationBody = te),
      (l.getExitConfirmationContinueButton = ne),
      (l.getPaymentPendingDisabledReason = re),
      (l.getChooseAudienceDisabledReason = oe),
      (l.getMessageEmptyDisabledReason = ae),
      (l.getSendNowButtonDisabledReason = ie));
  },
  226,
);
