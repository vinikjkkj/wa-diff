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
    function L(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function E(e) {
      return s._(/*BTDS*/ "", [s._param("count", e)]);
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
    function O() {
      return s._(/*BTDS*/ "");
    }
    function B(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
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
    function K() {
      return s._(/*BTDS*/ "");
    }
    function Q(e) {
      return s._(/*BTDS*/ "", [s._param("count", e)]);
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
    function re() {
      return s._(/*BTDS*/ "");
    }
    function oe(e) {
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
          ? ne()
          : u
            ? s._(/*BTDS*/ "")
            : i
              ? r < 2
                ? s._(/*BTDS*/ "")
                : r > d
                  ? s._(/*BTDS*/ "", [s._param("recipientLimit", d)])
                  : a
                    ? te()
                    : c
                      ? re()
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
      (l.getAddAudienceLabel = h),
      (l.getCreateAudienceLabel = y),
      (l.getNewAudienceLabel = C),
      (l.getImportAudienceLabel = b),
      (l.getExistingAudiencesLabel = v),
      (l.getAudienceSectionSubtitle = S),
      (l.getSelectedAudiencesAriaLabel = R),
      (l.getAudienceRecipientCountLabel = L),
      (l.getOverlappingRecipientsWarning = E),
      (l.getImportedLabel = k),
      (l.getAudienceImportedToastLabel = I),
      (l.getAudienceCreatedToastLabel = T),
      (l.getAudienceUpdatedToastLabel = D),
      (l.getMessageSectionTitle = x),
      (l.getAttachmentSectionTitle = $),
      (l.getAttachmentSectionSubtitle = P),
      (l.getOptionalLabel = N),
      (l.getEditMediaAriaLabel = M),
      (l.getRemoveMediaAriaLabel = w),
      (l.getDefaultCatalogLabel = A),
      (l.getPreviewSectionTitle = F),
      (l.getPreviewMessagePlaceholder = O),
      (l.getDocumentPreviewPagesCount = B),
      (l.getDetailsSectionTitle = W),
      (l.getBillingSummarySectionTitle = q),
      (l.getTotalRecipientsLabel = U),
      (l.getEstimatedCostLabel = V),
      (l.getEstimatedTaxLabel = H),
      (l.getEstimatedTotalLabel = G),
      (l.getCreditsUsedLabel = z),
      (l.getAvailableCreditsLabel = j),
      (l.getExistingAudiencesDialogTitle = K),
      (l.getExistingAudienceRecipientsLabel = Q),
      (l.getExistingAudiencesSaveButtonLabel = X),
      (l.getBroadcastAudienceInfoLabel = Y),
      (l.getExitConfirmationTitle = J),
      (l.getExitConfirmationBody = Z),
      (l.getExitConfirmationContinueButton = ee),
      (l.getPaymentPendingDisabledReason = te),
      (l.getChooseAudienceDisabledReason = ne),
      (l.getMessageEmptyDisabledReason = re),
      (l.getSendNowButtonDisabledReason = oe));
  },
  226,
);
