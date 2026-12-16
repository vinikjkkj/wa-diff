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
    function v() {
      return s._(/*BTDS*/ "");
    }
    function S() {
      return s._(/*BTDS*/ "");
    }
    function R(e) {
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
    function L(e, t) {
      var n = R(t);
      return n == null
        ? e
        : String(
            s._(/*BTDS*/ "", [
              s._param("object name", e),
              s._param("object type", n),
            ]),
          );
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
    function w(e) {
      return s._(/*BTDS*/ "", [s._param("number", e, [0])]);
    }
    function A(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("page", e, [0]),
        s._param("page count", t, [0]),
      ]);
    }
    function F() {
      return s._(/*BTDS*/ "");
    }
    function O(e, t, n) {
      return n == null
        ? s._(/*BTDS*/ "", [s._param("action", e), s._param("target", t)])
        : s._(/*BTDS*/ "", [
            s._param("action", e),
            s._param("target", t),
            s._param("changes", n),
          ]);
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
    function V(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("step", e, [0]),
        s._param("step count", t, [0]),
      ]);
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
    function Y() {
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
      (l.verificationCodeNeeded = g),
      (l.wrongInstagramAccount = h),
      (l.securityCheckNotCompleted = y),
      (l.decisionFailed = C),
      (l.approveLabel = b),
      (l.cancelLabel = v),
      (l.openReviewLabel = S),
      (l.formatTargetCaption = L),
      (l.expiredStepTitle = E),
      (l.appliedStepTitle = k),
      (l.applyingStepTitle = I),
      (l.notAppliedStepTitle = T),
      (l.staleStepTitle = D),
      (l.failedStepTitle = x),
      (l.outcomeUnknownStepTitle = $),
      (l.unknownOutcomeError = P),
      (l.blockedStepTitle = N),
      (l.reviewStepTitle = M),
      (l.seeMoreRows = w),
      (l.collectionPage = A),
      (l.prepareNewReviewLabel = F),
      (l.prepareNewReviewMessage = O),
      (l.reviewSelectionLabel = B),
      (l.chatMoreLabel = W),
      (l.openFullPreviewLabel = q),
      (l.waitingForPreviousStatus = U),
      (l.sequenceStep = V),
      (l.itemReadyStatus = H),
      (l.itemUpdatedStatus = G),
      (l.itemCreatedStatus = z),
      (l.itemSentStatus = j),
      (l.itemUnconfirmedStatus = K),
      (l.itemUnchangedStatus = Q),
      (l.itemFailedStatus = X),
      (l.legalDisclaimer = Y));
  },
  226,
);
