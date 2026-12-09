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
    function S(e) {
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
    function R(e, t) {
      var n = S(t);
      return n == null
        ? e
        : String(
            s._(/*BTDS*/ "", [
              s._param("object name", e),
              s._param("object type", n),
            ]),
          );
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
    function N() {
      return s._(/*BTDS*/ "");
    }
    function M(e) {
      return s._(/*BTDS*/ "", [s._param("number", e, [0])]);
    }
    function w(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("page", e, [0]),
        s._param("page count", t, [0]),
      ]);
    }
    function A() {
      return s._(/*BTDS*/ "");
    }
    function F(e, t, n) {
      return n == null
        ? s._(/*BTDS*/ "", [s._param("action", e), s._param("target", t)])
        : s._(/*BTDS*/ "", [
            s._param("action", e),
            s._param("target", t),
            s._param("changes", n),
          ]);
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
    function q() {
      return s._(/*BTDS*/ "");
    }
    function U(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("step", e, [0]),
        s._param("step count", t, [0]),
      ]);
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
    ((l.applyingStatus = e),
      (l.appliedStatus = u),
      (l.notAppliedStatus = c),
      (l.staleStatus = d),
      (l.expiredStatus = m),
      (l.failedStatus = p),
      (l.reviewUnavailable = _),
      (l.instagramLoginNeeded = f),
      (l.wrongInstagramAccount = g),
      (l.securityCheckNotCompleted = h),
      (l.decisionFailed = y),
      (l.approveLabel = C),
      (l.cancelLabel = b),
      (l.openReviewLabel = v),
      (l.formatTargetCaption = R),
      (l.expiredStepTitle = L),
      (l.appliedStepTitle = E),
      (l.applyingStepTitle = k),
      (l.notAppliedStepTitle = I),
      (l.staleStepTitle = T),
      (l.failedStepTitle = D),
      (l.outcomeUnknownStepTitle = x),
      (l.unknownOutcomeError = $),
      (l.blockedStepTitle = P),
      (l.reviewStepTitle = N),
      (l.seeMoreRows = M),
      (l.collectionPage = w),
      (l.prepareNewReviewLabel = A),
      (l.prepareNewReviewMessage = F),
      (l.reviewSelectionLabel = O),
      (l.chatMoreLabel = B),
      (l.openFullPreviewLabel = W),
      (l.waitingForPreviousStatus = q),
      (l.sequenceStep = U),
      (l.itemReadyStatus = V),
      (l.itemUpdatedStatus = H),
      (l.itemCreatedStatus = G),
      (l.itemSentStatus = z),
      (l.itemUnconfirmedStatus = j),
      (l.itemUnchangedStatus = K),
      (l.itemFailedStatus = Q),
      (l.legalDisclaimer = X));
  },
  226,
);
