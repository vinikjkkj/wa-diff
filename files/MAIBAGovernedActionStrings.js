__d(
  "MAIBAGovernedActionStrings",
  ["fbt"],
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
    function v(e) {
      return e === "CUSTOM_AUDIENCE"
        ? s._(/*BTDS*/ "")
        : e === "PRODUCT_CATALOG"
          ? s._(/*BTDS*/ "")
          : e === "BUSINESS"
            ? s._(/*BTDS*/ "")
            : e === "AD_ACCOUNT"
              ? s._(/*BTDS*/ "")
              : e === "PAGE"
                ? s._(/*BTDS*/ "")
                : null;
    }
    function S(e, t) {
      var n = v(t);
      return n == null
        ? e
        : String(
            s._(/*BTDS*/ "", [
              s._param("object name", e),
              s._param("object type", n),
            ]),
          );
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
    function N(e) {
      return s._(/*BTDS*/ "", [s._param("number", e, [0])]);
    }
    function M(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("page", e, [0]),
        s._param("page count", t, [0]),
      ]);
    }
    function w() {
      return s._(/*BTDS*/ "");
    }
    function A(e, t, n) {
      return n == null
        ? s._(/*BTDS*/ "", [s._param("action", e), s._param("target", t)])
        : s._(/*BTDS*/ "", [
            s._param("action", e),
            s._param("target", t),
            s._param("changes", n),
          ]);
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
    function q(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("step", e, [0]),
        s._param("step count", t, [0]),
      ]);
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
    ((l.applyingStatus = e),
      (l.appliedStatus = u),
      (l.notAppliedStatus = c),
      (l.staleStatus = d),
      (l.expiredStatus = m),
      (l.failedStatus = p),
      (l.reviewUnavailable = _),
      (l.instagramLoginNeeded = f),
      (l.wrongInstagramAccount = g),
      (l.decisionFailed = h),
      (l.approveLabel = y),
      (l.cancelLabel = C),
      (l.openReviewLabel = b),
      (l.formatTargetCaption = S),
      (l.expiredStepTitle = R),
      (l.appliedStepTitle = L),
      (l.applyingStepTitle = E),
      (l.notAppliedStepTitle = k),
      (l.staleStepTitle = I),
      (l.failedStepTitle = T),
      (l.outcomeUnknownStepTitle = D),
      (l.unknownOutcomeError = x),
      (l.blockedStepTitle = $),
      (l.reviewStepTitle = P),
      (l.seeMoreRows = N),
      (l.collectionPage = M),
      (l.prepareNewReviewLabel = w),
      (l.prepareNewReviewMessage = A),
      (l.reviewSelectionLabel = F),
      (l.chatMoreLabel = O),
      (l.openFullPreviewLabel = B),
      (l.waitingForPreviousStatus = W),
      (l.sequenceStep = q),
      (l.itemReadyStatus = U),
      (l.itemUpdatedStatus = V),
      (l.itemCreatedStatus = H),
      (l.itemSentStatus = G),
      (l.itemUnconfirmedStatus = z),
      (l.itemUnchangedStatus = j),
      (l.itemFailedStatus = K),
      (l.legalDisclaimer = Q));
  },
  226,
);
