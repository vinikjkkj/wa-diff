__d(
  "BillingPayNowOrSettleConfig",
  [
    "BillingCheckPaymentMethodAndAmountPassedInState",
    "BillingNoBillingWriteState",
    "BillingPayNowChangePMState",
    "BillingPayNowLandingState",
    "BillingPayNowOrSettlePreloadingConfig",
    "BillingTaxCountryVerificationDecisionState",
    "BillingWizardStatesEnum",
    "BillingWizardTypes",
    "JSResourceForInteraction",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = {
        configAndStatesToPreload: {
          pay_now_landing_state_display: o(
            "BillingPayNowOrSettlePreloadingConfig",
          ).PAY_NOW_PRELOADING_CONFIG,
        },
        entryPoint: "check_payment_method_and_amount_passed_in",
        isRootConfig: !0,
        logging_context: "billingpaynow",
        name: "PAY_NOW",
        required: ["paymentAccountID"],
        states: {
          change_pm: new (s = o("BillingWizardTypes")).SubConfigState(
            (e = r("JSResourceForInteraction"))(
              "BillingPayNowChangePMSubConfig",
            ).__setRef("BillingPayNowOrSettleConfig"),
            "BillingPayNowChangePMSubConfig",
            { SELECT_PM: "select_pm" },
          ),
          check_payment_method_and_amount_passed_in: new (r(
            "BillingCheckPaymentMethodAndAmountPassedInState",
          ))({
            onNoBillingWrite: "no_billing_write",
            onNoOrInvalidCredential: "landing",
            onValidCredentialPassedIn: "pay_now_or_settle_subconfig",
          }),
          check_tax_country_verification_method: new (r(
            "BillingTaxCountryVerificationDecisionState",
          ))(
            { fail: r("BillingWizardStatesEnum").DONE, pass: "verify_country" },
            "PAY_NOW",
          ),
          failed_payment_add_pm: new (r("BillingPayNowChangePMState"))({
            onNext: "failed_payment_select_pm",
          }),
          failed_payment_completion: new s.SubConfigState(
            e("BillingPayNowRecoveryPostPaymentSubConfig").__setRef(
              "BillingPayNowOrSettleConfig",
            ),
            "BillingPayNowRecoveryPostPaymentSubConfig",
            {
              DONE: "check_tax_country_verification_method",
              FAILED_PAYMENT_RECOVERY: "landing",
              RESTART: "landing",
            },
          ),
          failed_payment_save_and_pay: new s.SubConfigState(
            e("BillingSaveCardAndPaySubConfig").__setRef(
              "BillingPayNowOrSettleConfig",
            ),
            "BillingSaveCardAndPaySubConfig",
            {
              BACK: "failed_payment_select_pm",
              DONE: "failed_payment_completion",
              TRY_AGAIN: "landing",
            },
          ),
          failed_payment_select_pm: new s.SubConfigState(
            e("BillingSelectPaymentMethodSubConfig").__setRef(
              "BillingPayNowOrSettleConfig",
            ),
            "BillingSelectPaymentMethodSubConfig",
            {
              COMBINE_SAVE_AND_PAY: "failed_payment_save_and_pay",
              DONE: "landing",
              NON_RECURRING_PAYMENT_METHOD: "landing",
            },
          ),
          landing: new (r("BillingPayNowLandingState"))({
            onChangePM: "change_pm",
            onNext: "pay_now_or_settle_subconfig",
          }),
          no_billing_write: new (r("BillingNoBillingWriteState"))({
            onDone: r("BillingWizardStatesEnum").EXIT,
          }),
          pay_now_or_settle_subconfig: new s.SubConfigState(
            e("BillingPayNowOrSettleSubConfig").__setRef(
              "BillingPayNowOrSettleConfig",
            ),
            "BillingPayNowOrSettleSubConfig",
            {
              DONE: "check_tax_country_verification_method",
              FAILED_PAYMENT_RECOVERY: "failed_payment_add_pm",
              RESTART: "landing",
            },
          ),
          select_pm: new s.SubConfigState(
            e("BillingSelectPaymentMethodSubConfig").__setRef(
              "BillingPayNowOrSettleConfig",
            ),
            "BillingSelectPaymentMethodSubConfig",
            { DONE: "landing", NON_RECURRING_PAYMENT_METHOD: "landing" },
          ),
          verify_country: new s.RootConfigState(
            e("BillingVerifyCountryConfig").__setRef(
              "BillingPayNowOrSettleConfig",
            ),
            "BillingVerifyCountryConfig",
          ),
        },
      },
      c = u;
    l.default = c;
  },
  98,
);
