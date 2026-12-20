__d(
  "BillingResolveSDCFrictionConfig",
  [
    "BillingAccountDSLAuthState",
    "BillingCampaignDSLAuthState",
    "BillingDSLBoostAuthState",
    "BillingDecideRiskCredentialVerificationState",
    "BillingNfcTapState",
    "BillingProactiveCvcoAuthState",
    "BillingSDCAuthState",
    "BillingSDCErrorStatusState",
    "BillingSDCVerifyState",
    "BillingTrySDCAuthState",
    "BillingWizardStatesEnum",
    "BillingWizardTypes",
    "JSResourceForInteraction",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = {
        entryPoint: "decide_launch",
        isRootConfig: !0,
        logging_context: "billingselfresolution",
        name: "RESOLVE_SDC_FRICTION",
        required: ["paymentAccountID"],
        states: {
          add_pm: new (u = o("BillingWizardTypes")).RootConfigState(
            (e = r("JSResourceForInteraction"))(
              "BillingAddPaymentMethodConfig",
            ).__setRef("BillingResolveSDCFrictionConfig"),
            "BillingAddPaymentMethodConfig",
          ),
          decide_launch: new (r(
            "BillingDecideRiskCredentialVerificationState",
          ))({
            isAccountDSL: "launch_account_dsl_auth",
            isCampaignDSL: "launch_campaign_dsl_auth",
            isCredentialVerificationUse3DS: "launch_risk_verify_credential",
            isCredentialVerificationUseCVV: "launch_verify_cvv",
            isCredentialVerificationUseNfcTap: "launch_nfc_tap",
            isCredentialVerificationUsePayPalLogin:
              "launch_verify_paypal_login",
            isCredentialVerificationUseSDC: "try_sdc_auth",
            isCredentialVerificationUseTopup3DS: "launch_fi_topup_3ds",
            isCredentialVerificationUseTrustly: "launch_verify_trustly",
            isCvcoRequireTopup3DS: "launch_risk_verify_credential",
            isDSLBoost: "launch_dsl_boost_auth",
            isProactiveCvco: "launch_proactive_cvco_auth",
            noRestriction: (s = r("BillingWizardStatesEnum")).DONE,
          }),
          edit_pm: new u.RootConfigState(
            e("BillingEditPrimaryPaymentMethodConfig").__setRef(
              "BillingResolveSDCFrictionConfig",
            ),
            "BillingEditPrimaryPaymentMethodConfig",
          ),
          error_status: new (r("BillingSDCErrorStatusState"))({
            onAddPM: "add_pm",
            onDone: s.EXIT,
            onEditPM: "edit_pm",
          }),
          launch_account_dsl_auth: new (r("BillingAccountDSLAuthState"))({
            onSelect: "decide_launch",
          }),
          launch_campaign_dsl_auth: new (r("BillingCampaignDSLAuthState"))({
            onSelect: "decide_launch",
          }),
          launch_dsl_boost_auth: new (r("BillingDSLBoostAuthState"))({
            onCloseConfirmation: "STATUS",
            onSelect: "decide_launch",
          }),
          launch_fi_topup_3ds: new u.RootConfigState(
            e("BillingResolveFiTopUp3DSConfig").__setRef(
              "BillingResolveSDCFrictionConfig",
            ),
            "BillingResolveFiTopUp3DSConfig",
          ),
          launch_nfc_tap: new (r("BillingNfcTapState"))({
            onFallback: "try_sdc_auth",
            onVerified: s.DONE,
          }),
          launch_proactive_cvco_auth: new (r("BillingProactiveCvcoAuthState"))({
            onSelect: "decide_launch",
          }),
          launch_risk_verify_credential: new u.RootConfigState(
            e("BillingRiskVerifyCredentialConfig").__setRef(
              "BillingResolveSDCFrictionConfig",
            ),
            "BillingRiskVerifyCredentialConfig",
          ),
          launch_verify_cvv: new u.RootConfigState(
            e("BillingVerifyCreditCardCVVConfig").__setRef(
              "BillingResolveSDCFrictionConfig",
            ),
            "BillingVerifyCreditCardCVVConfig",
          ),
          launch_verify_paypal_login: new u.RootConfigState(
            e("BillingVerifyPayPalConfig").__setRef(
              "BillingResolveSDCFrictionConfig",
            ),
            "BillingVerifyPayPalConfig",
          ),
          launch_verify_trustly: new u.RootConfigState(
            e("BillingVerifyDirectDebitConfig").__setRef(
              "BillingResolveSDCFrictionConfig",
            ),
            "BillingVerifyDirectDebitConfig",
          ),
          send_auth: new (r("BillingSDCAuthState"))({
            onCompletedVerification: "STATUS",
            onError: "error_status",
            onNext: "verify",
          }),
          try_sdc_auth: new (r("BillingTrySDCAuthState"))({
            onError: "error_status",
            onNext: "send_auth",
            onTopUp3DS: "launch_fi_topup_3ds",
            onVerify: "verify",
          }),
          verify: new (r("BillingSDCVerifyState"))({
            on3DSFallbackEnabled: "STATUS",
            onDSLBoost: "STATUS",
            onError: "error_status",
            onExceeded: "STATUS",
            onNext: "launch_risk_verify_credential",
            onSinglePMDone: s.DONE,
            onSinglePMSubmit: "STATUS",
            onVerifyNextPM: "decide_launch",
          }),
        },
      },
      d = c;
    l.default = d;
  },
  98,
);
