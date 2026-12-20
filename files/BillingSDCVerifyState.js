__d(
  "BillingSDCVerifyState",
  [
    "fbt",
    "BillingDSLBoostConstants",
    "BillingGeneratedPaymentRiskMAIBABridgeResource",
    "BillingHelpCenterConstants",
    "BillingNotifyAdminSuccessIcon",
    "BillingPaymentRiskRoutingQueryEligibility",
    "BillingPaymentRiskRoutingRefresh.react",
    "BillingPaymentRiskSupportPlaceholder",
    "BillingRiskCheckUtils",
    "BillingRiskVerificationConstants",
    "BillingSDCAttemptsExceededConstants",
    "BillingSDCVerifyScreen.react",
    "BillingWizardDisplayState",
    "RelayHooks",
    "XMDSImage.react",
    "getURLForBillingWizard",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = "&wizard_name=PAYMENT_SUPPORT&support_topic=VERIFY_PM_FAILED",
      d = (function (e) {
        function t() {
          for (var t, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
            r[a] = arguments[a];
          return (
            (t = e.call.apply(e, [this].concat(r)) || this),
            (t.name = "sdc_verify_state_display"),
            (t.paymentRiskRoutingQueryRef = null),
            (t.terminalRoutingQueryRef = null),
            (t.mapPropsToQuery = function (e) {
              var t = e.paymentAccountID,
                n = e.paymentMethodID;
              return { paymentAccountID: t, paymentMethodID: n };
            }),
            (t.query = o("BillingSDCVerifyScreen.react").query),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.onEnter = async function (t, n) {
            var e,
              a,
              i = n.platform,
              l = n.qe,
              s = n.relay.environment;
            return (
              (e = this.paymentRiskRoutingQueryRef) == null || e.dispose(),
              (a = this.terminalRoutingQueryRef) == null || a.dispose(),
              (this.terminalRoutingQueryRef = null),
              (this.paymentRiskRoutingQueryRef =
                !o("BillingRiskCheckUtils").isCVCOVerificationRedesignOn(
                  l,
                  t.verificationIntent,
                ) &&
                o(
                  "BillingPaymentRiskRoutingQueryEligibility",
                ).shouldIncludeBillingPaymentRiskRouting(l, i)
                  ? o("RelayHooks").loadQuery(
                      s,
                      o("BillingPaymentRiskRoutingRefresh.react")
                        .BillingPaymentRiskRoutingRefreshQuery,
                      { paymentAccountID: t.paymentAccountID },
                      { fetchPolicy: "network-only" },
                    )
                  : null),
              (t.verificationIntent == null ||
                t.verificationIntent === "SFI" ||
                t.verificationIntent === "PROACTIVE_CVCO") &&
                o(
                  "BillingPaymentRiskSupportPlaceholder",
                ).getBillingPaymentRiskSupportPlaceholder(l, i) != null &&
                r("BillingGeneratedPaymentRiskMAIBABridgeResource").preload(),
              (this.contactSupportPath =
                r("getURLForBillingWizard")(
                  "PAYMENT_SETTINGS",
                  t.paymentAccountID,
                ) + c),
              { newProps: t }
            );
          }),
          (n.onDisplay = function (t, n, a) {
            var e = this,
              i = a.platform,
              l = a.qe,
              c = a.relay.environment,
              d = o("BillingRiskCheckUtils").isCVCOVerificationRedesignOn(
                l,
                t.verificationIntent,
              ),
              m = function () {
                return t.verificationIntent === "PROACTIVE_CVCO"
                  ? n("onVerifyNextPM", {
                      paymentMethodID: void 0,
                      skipAuthScreen: !1,
                    })
                  : t.verificationIntent === "ACCOUNT_DSL"
                    ? n("onSinglePMSubmit", {
                        status: {
                          body: r("BillingRiskVerificationConstants")
                            .accountDslSuccessBody,
                          headline: r("BillingRiskVerificationConstants")
                            .allVerifiedHeader,
                          overridePrimaryButton: {
                            action: function () {
                              return n("onClose");
                            },
                          },
                          title: r("BillingRiskVerificationConstants").header,
                          type: "SUCCESS",
                        },
                      })
                    : n("onNext", {
                        isSinglePMFlow: t.isSinglePMFlow,
                        verifiedWithHoldCredentialID: t.paymentMethodID,
                      });
              },
              p = function (o) {
                var e;
                return (
                  t.verificationIntent === "CAMPAIGN_DSL"
                    ? (e = r(
                        "BillingRiskVerificationConstants",
                      ).campaignDSLSuccessBody)
                    : t.verificationIntent === "PROACTIVE_CVCO"
                      ? (e = r(
                          "BillingRiskVerificationConstants",
                        ).proactiveCvcoSuccessBody)
                      : t.verificationIntent === "ACCOUNT_DSL"
                        ? (e = r(
                            "BillingRiskVerificationConstants",
                          ).accountDslSuccessBody)
                        : (e = r(
                            "BillingRiskVerificationConstants",
                          ).successBodyOnePM),
                  n("onSinglePMSubmit", {
                    status: babelHelpers.extends(
                      {
                        body: d
                          ? r("BillingRiskVerificationConstants")
                              .successBodyVerifiedWithHold
                          : e,
                        headline: d
                          ? r(
                              "BillingRiskVerificationConstants",
                            ).successHeadlineVerified(o)
                          : r(
                              "BillingRiskVerificationConstants",
                            ).successHeadline(o),
                      },
                      d
                        ? {
                            bodyColor: "secondary",
                            buttonSize: "medium",
                            overrideIcon: u.jsx(
                              r("XMDSImage.react"),
                              babelHelpers.extends(
                                { isDecorative: !0 },
                                r("BillingNotifyAdminSuccessIcon"),
                              ),
                            ),
                          }
                        : {},
                      {
                        overridePrimaryButton: {
                          action: function () {
                            return n("onClose");
                          },
                        },
                        title: r("BillingRiskVerificationConstants").header,
                        type: "SUCCESS",
                      },
                    ),
                  })
                );
              },
              _ = function (r) {
                return n("onSinglePMDone", {
                  cardVerified: !0,
                  verifiedCredentialID: t.paymentMethodID,
                });
              },
              f = function (o) {
                return n("onDSLBoost", {
                  cardVerified: !0,
                  status: {
                    body: r("BillingDSLBoostConstants")
                      .pmVerifiedSuccessBannerV2,
                    headline: r(
                      "BillingDSLBoostConstants",
                    ).pmVerifiedSuccessHeaderV2(o),
                    overridePrimaryButton: {
                      action: function () {
                        return n("onClose");
                      },
                    },
                    title: r("BillingDSLBoostConstants").pmVerifiedSuccessTitle,
                    type: "SUCCESS",
                  },
                  verifiedCredentialID: t.paymentMethodID,
                });
              },
              g = function (u) {
                var a, d;
                if (t.verificationIntent === "DSL_BOOST") return n("onError");
                if (t.verificationIntent === "PROACTIVE_CVCO") {
                  var m;
                  (m = e.terminalRoutingQueryRef) == null || m.dispose();
                  var p = o(
                    "BillingPaymentRiskRoutingQueryEligibility",
                  ).shouldIncludeBillingPaymentRiskRouting(l, i)
                    ? o("RelayHooks").loadQuery(
                        c,
                        o("BillingPaymentRiskRoutingRefresh.react")
                          .BillingPaymentRiskRoutingRefreshQuery,
                        { paymentAccountID: t.paymentAccountID },
                        { fetchPolicy: "network-only" },
                      )
                    : null;
                  return (
                    (e.terminalRoutingQueryRef = p),
                    n("onExceeded", {
                      status: babelHelpers.extends(
                        {
                          body: r("BillingRiskVerificationConstants")
                            .proactiveCvcoFailureBody,
                          headline: r(
                            "BillingSDCAttemptsExceededConstants",
                          ).attemptsExceededHeader(u),
                          overridePrimaryButton: {
                            action: function () {
                              return n("onDone");
                            },
                            label: s._(/*BTDS*/ ""),
                          },
                        },
                        o(
                          "BillingPaymentRiskRoutingQueryEligibility",
                        ).isBillingCVCOSupportSurface(i)
                          ? {
                              paymentRiskRoutingDecision: { status: "UNKNOWN" },
                              paymentRiskRoutingQueryRef: p,
                              paymentRiskSupportContext: {
                                cardReference: u.toString(),
                                errorStatus: null,
                                restrictionType: "SDC",
                                terminalState:
                                  "PROACTIVE_CVCO_ATTEMPTS_EXCEEDED",
                                verificationIntent: t.verificationIntent,
                              },
                            }
                          : {},
                        {
                          paymentRiskSupportPlacement: "ADD_NEXT_AVAILABLE",
                          title: r("BillingRiskVerificationConstants").header,
                          type: "ERROR",
                        },
                      ),
                    })
                  );
                }
                var _ =
                  t.verificationIntent == null || t.verificationIntent === "SFI"
                    ? "REPLACE_SECONDARY"
                    : null;
                (a = e.terminalRoutingQueryRef) == null || a.dispose();
                var f =
                  _ != null &&
                  o(
                    "BillingPaymentRiskRoutingQueryEligibility",
                  ).shouldIncludeBillingPaymentRiskRouting(l, i)
                    ? o("RelayHooks").loadQuery(
                        c,
                        o("BillingPaymentRiskRoutingRefresh.react")
                          .BillingPaymentRiskRoutingRefreshQuery,
                        { paymentAccountID: t.paymentAccountID },
                        { fetchPolicy: "network-only" },
                      )
                    : null;
                e.terminalRoutingQueryRef = f;
                var g = {
                  href: (d = e.contactSupportPath) != null ? d : "",
                  label: r("BillingHelpCenterConstants")
                    .contactSupportButtonLabel,
                };
                return n("onExceeded", {
                  status: babelHelpers.extends(
                    {
                      body: r("BillingSDCAttemptsExceededConstants")
                        .attemptsExceededBodyNew,
                      headline: r(
                        "BillingSDCAttemptsExceededConstants",
                      ).attemptsExceededHeader(u),
                      overrideSecondaryButton: g,
                    },
                    _ == null
                      ? {}
                      : o(
                            "BillingPaymentRiskRoutingQueryEligibility",
                          ).isBillingCVCOSupportSurface(i)
                        ? {
                            paymentRiskLegacySupportButton: g,
                            paymentRiskRoutingDecision: { status: "UNKNOWN" },
                            paymentRiskRoutingQueryRef: f,
                            paymentRiskSupportContext: {
                              cardReference: u.toString(),
                              errorStatus: null,
                              restrictionType: "SDC",
                              terminalState: "VERIFICATION_ATTEMPTS_EXCEEDED",
                              verificationIntent: t.verificationIntent,
                            },
                            paymentRiskSupportPlacement: _,
                          }
                        : { paymentRiskSupportPlacement: _ },
                    {
                      title: r("BillingRiskVerificationConstants").header,
                      type: "ERROR",
                    },
                  ),
                });
              };
            return u.jsx(
              o("BillingSDCVerifyScreen.react").BillingSDCVerifyScreen,
              {
                attemptedRiskVerifyCredential: t.attemptedRiskVerifyCredential,
                handleSubmit: m,
                handleSubmitForDSLBoost: f,
                handleSubmitForSinglePMFlow: p,
                handleSubmitForSinglePMFlowDone: _,
                isSinglePMFlow: t.isSinglePMFlow,
                onExceeded: g,
                paymentAccountID: t.paymentAccountID,
                paymentIntent: t.paymentIntent,
                paymentMethodID: t.paymentMethodID,
                paymentRiskRoutingQueryRef: this.paymentRiskRoutingQueryRef,
                preloadedQuery: t.preloadedQuery,
                skipAuthScreen: t.skipAuthScreen,
                verificationIntent: t.verificationIntent,
                wrapperProps: t.wrapperProps,
              },
            );
          }),
          t
        );
      })(o("BillingWizardDisplayState").DisplayState);
    l.default = d;
  },
  226,
);
