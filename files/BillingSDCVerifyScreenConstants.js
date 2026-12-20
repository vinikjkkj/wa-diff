__d(
  "BillingSDCVerifyScreenConstants",
  ["fbt", "BillingRiskVerificationConstants"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = {
        codeDidNotMatchError: function (t) {
          return s._(/*BTDS*/ "", [
            s._plural(t),
            s._param("retryAttemptsLeft", t),
          ]);
        },
        enterCodeDescription: function (t, n) {
          return s._(/*BTDS*/ "", [
            s._param("Auth amount", t),
            s._param("card", n),
          ]);
        },
        enterCodeDescriptionDirect: function (t) {
          return s._(/*BTDS*/ "", [s._param("Auth amount", t)]);
        },
        enterCodeHeader: s._(/*BTDS*/ ""),
        getCodeScreenCopy: function (n, o, a) {
          return n
            ? {
                body: e.enterCodeDescriptionDirect(o),
                headline: r(
                  "BillingRiskVerificationConstants",
                ).verifyOptionsHeader(a),
              }
            : {
                body: e.enterCodeDescription(o, a),
                headline: e.enterCodeHeader,
              };
        },
        getSupport: s._(/*BTDS*/ ""),
        helpFindVerificationCode: s._(/*BTDS*/ ""),
        incorrectCodeError: function (t) {
          return s._(/*BTDS*/ "", [
            s._plural(t),
            s._param("retryAttemptsLeft", t),
          ]);
        },
        needHelpWithYourCode: s._(/*BTDS*/ ""),
        noCodePrompt: s._(/*BTDS*/ ""),
        noCodeReceived: s._(/*BTDS*/ ""),
        openingMetaAIChat: s._(/*BTDS*/ ""),
        primaryButtonLabel: s._(/*BTDS*/ ""),
        sdcDescriptorPrefix: "METAPAY",
        sdcSupportLink: "https://www.facebook.com/help/contact/391647094929792",
        shortVerificationCodeError: s._(/*BTDS*/ ""),
        verificationCodeMissingPrompt: s._(/*BTDS*/ ""),
        verificationCodeText: s._(/*BTDS*/ ""),
        verifyCardButtonLabel: s._(/*BTDS*/ ""),
        verifyFirstStep: function (t) {
          return s._(/*BTDS*/ "", [s._param("card", t)]);
        },
        verifyHeader: s._(/*BTDS*/ ""),
        verifySecondStepLocalizedAmount: function (t) {
          return s._(/*BTDS*/ "", [s._param("Auth amount", t)]);
        },
        verifyThirdStep: s._(/*BTDS*/ ""),
      },
      u = e;
    l.default = u;
  },
  226,
);
