__d(
  "BillingSDCErrorStatusState",
  [
    "fbt",
    "BillingCurrencyAmount",
    "BillingDSLBoostConstants",
    "BillingPaymentMethodDisplayUtils",
    "BillingPaymentRiskRoutingQueryEligibility",
    "BillingPaymentRiskRoutingRefresh.react",
    "BillingRiskUtils",
    "BillingRiskVerificationConstants",
    "BillingSDCErrorStatusStateQuery.graphql",
    "BillingWizardStatusState",
    "RelayHooks",
    "XCometPaymentsCareAdsPaymentsSupportControllerRouteBuilder",
    "getURLForBillingWizard",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e !== void 0 ? e : (e = n("BillingSDCErrorStatusStateQuery.graphql")),
      c = (function (e) {
        function t() {
          for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++)
            r[o] = arguments[o];
          return (
            (t = e.call.apply(e, [this].concat(r)) || this),
            (t.name = "sdc_error_status_state_display"),
            (t.paymentRiskRoutingDecision = { status: "UNKNOWN" }),
            (t.paymentRiskRoutingQueryRef = null),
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
              i,
              l = n.platform,
              s = n.qe,
              c = n.relay,
              d = c.environment,
              m = c.fetchQuery;
            (e = this.paymentRiskRoutingQueryRef) == null || e.dispose();
            var p =
              t.verificationIntent == null ||
              t.verificationIntent === "SFI" ||
              t.verificationIntent === "PROACTIVE_CVCO";
            this.paymentRiskRoutingQueryRef =
              p &&
              o(
                "BillingPaymentRiskRoutingQueryEligibility",
              ).shouldIncludeBillingPaymentRiskRouting(s, l)
                ? o("RelayHooks").loadQuery(
                    d,
                    o("BillingPaymentRiskRoutingRefresh.react")
                      .BillingPaymentRiskRoutingRefreshQuery,
                    { paymentAccountID: t.paymentAccountID },
                    { fetchPolicy: "network-only" },
                  )
                : null;
            var _ = await m({
              query: u,
              queryName: u.params.name,
              variables: { paymentMethodID: t.paymentMethodID },
            });
            this.boostAmount = (
              (a = o("BillingCurrencyAmount").getFromPECurrencyAmountFragment(
                (i = _.node) == null || (i = i.dsl_boost_eligibility) == null
                  ? void 0
                  : i.eligible_boost,
              )) != null
                ? a
                : o("BillingCurrencyAmount").createZero("USD")
            ).toString();
            var f =
              "&wizard_name=PAYMENT_SUPPORT&support_topic=DSL_REQUEST_INCREASE";
            ((this.contactSupportPath =
              r("getURLForBillingWizard")(
                "PAYMENT_SETTINGS",
                t.paymentAccountID,
              ) + f),
              (this.paymentMethodDisplay = o(
                "BillingPaymentMethodDisplayUtils",
              ).getPaymentMethodDisplayFromFragment(_.node)));
            var g = o("BillingRiskUtils").getSDCErrorInfo(_.node);
            return (
              (this.cardAssociationName = g.cardAssociationName),
              (this.lastFour = g.lastFour),
              { newProps: t }
            );
          }),
          (n.generateStatus = function (t, n, a) {
            var e = this,
              i,
              l,
              u,
              c = a.platform,
              d = o(
                "BillingPaymentRiskRoutingQueryEligibility",
              ).isBillingCVCOSupportSurface(c),
              m = function () {
                return n("onEditPM");
              },
              p = function () {
                return n("onAddPM");
              },
              _ = function (r) {
                var n, a, i;
                return {
                  cardReference:
                    (n =
                      (a = e.paymentMethodDisplay) == null
                        ? void 0
                        : a.toString()) != null
                      ? n
                      : null,
                  errorStatus:
                    t.errorStatus ===
                    o("BillingRiskUtils").SDCErrorStatus.UNVERIFIABLE
                      ? "UNVERIFIABLE"
                      : null,
                  restrictionType: "SDC",
                  terminalState: r,
                  verificationIntent:
                    (i = t.verificationIntent) != null ? i : "SFI",
                };
              },
              f = {
                href: r(
                  "XCometPaymentsCareAdsPaymentsSupportControllerRouteBuilder",
                )
                  .buildURL({
                    ad_account_id: t.paymentAccountID,
                    support_topic: "INACTIONABLE_RISK_DISABLED",
                  })
                  .toString(),
                label: (u = r("BillingRiskVerificationConstants"))
                  .contactSupport,
              },
              g = {
                body: u.sdcErrorStatusBody(
                  this.cardAssociationName,
                  this.lastFour,
                ),
                headline: u.sdcErrorStatusHeadline,
                overridePrimaryButton: f,
                overrideSecondaryButton: {
                  action: p,
                  label: u.sdcErrorStatusSecondaryButtonLabel,
                },
                title: u.header,
                type: "ERROR",
              },
              h = {
                body: u.sdcUnverifiableStatusBody(this.paymentMethodDisplay),
                headline: u.sdcUnverifiableStatusHeadline,
                overridePrimaryButton: {
                  action: m,
                  label: u.sdcUnverifiableStatusPrimaryButtonLabel,
                },
                overrideSecondaryButton: f,
                title: u.sdcUnverifiableStatusTitle,
                type: "ERROR",
              },
              y = babelHelpers.extends(
                {
                  body: u.proactiveCvcoFailureBody,
                  headline: u.errorUnverifiedHeadline(
                    (i = this.paymentMethodDisplay) != null ? i : "",
                  ),
                  overridePrimaryButton: {
                    action: function () {
                      return n("onDone");
                    },
                    label: s._(/*BTDS*/ ""),
                  },
                  paymentRiskSupportContext: _("VERIFICATION_CODE_SEND_FAILED"),
                },
                d
                  ? {
                      paymentRiskRoutingDecision:
                        this.paymentRiskRoutingDecision,
                      paymentRiskRoutingQueryRef:
                        this.paymentRiskRoutingQueryRef,
                      paymentRiskSupportPlacement: "ADD_NEXT_AVAILABLE",
                    }
                  : {
                      paymentRiskSupportPlacement: "REPLACE_PRIMARY",
                      paymentRiskSupportSecondaryButton: {
                        action: p,
                        label: r("BillingRiskVerificationConstants")
                          .sdcErrorStatusSecondaryButtonLabel,
                      },
                    },
                {
                  title: r("BillingRiskVerificationConstants").header,
                  type: "ERROR",
                },
              ),
              C = d
                ? {
                    paymentRiskLegacySupportButton: f,
                    paymentRiskRoutingDecision: this.paymentRiskRoutingDecision,
                    paymentRiskRoutingQueryRef: this.paymentRiskRoutingQueryRef,
                  }
                : {};
            switch (t.verificationIntent) {
              case "DSL_BOOST":
                return {
                  body: r("BillingDSLBoostConstants").pmVerifiedFailureBody,
                  headline: r("BillingDSLBoostConstants")
                    .pmVerifiedFailureHeader,
                  overridePrimaryButton: {
                    href: (l = this.contactSupportPath) != null ? l : "",
                    label: r("BillingDSLBoostConstants").requestIncrease,
                  },
                  overrideSecondaryButton: {
                    action: function () {
                      return n("onDone");
                    },
                    label: s._(/*BTDS*/ ""),
                  },
                  type: "ERROR",
                };
              case "CAMPAIGN_DSL":
                return g;
              case "PROACTIVE_CVCO":
                return y;
              default: {
                var b =
                    t.errorStatus ===
                    o("BillingRiskUtils").SDCErrorStatus.UNVERIFIABLE
                      ? h
                      : g,
                  v = (function (e) {
                    return ((typeof e == "object" && e !== null) ||
                      typeof e == "function") &&
                      e.isSFI === !0 &&
                      e.isUnverifiable === !0
                      ? "REPLACE_SECONDARY"
                      : ((typeof e == "object" && e !== null) ||
                            typeof e == "function") &&
                          e.isSFI === !0
                        ? "REPLACE_PRIMARY"
                        : null;
                  })({
                    isSFI:
                      t.verificationIntent == null ||
                      t.verificationIntent === "SFI",
                    isUnverifiable:
                      t.errorStatus ===
                      o("BillingRiskUtils").SDCErrorStatus.UNVERIFIABLE,
                  });
                return v == null
                  ? b
                  : t.errorStatus ===
                      o("BillingRiskUtils").SDCErrorStatus.UNVERIFIABLE
                    ? babelHelpers.extends({}, b, C, {
                        paymentRiskSupportContext: _(
                          "PAYMENT_METHOD_UNVERIFIABLE",
                        ),
                        paymentRiskSupportPlacement: v,
                      })
                    : babelHelpers.extends({}, b, C, {
                        paymentRiskSupportContext: _(
                          "VERIFICATION_CODE_SEND_FAILED",
                        ),
                        paymentRiskSupportPlacement: v,
                      });
              }
            }
          }),
          t
        );
      })(o("BillingWizardStatusState").StatusState);
    l.default = c;
  },
  226,
);
