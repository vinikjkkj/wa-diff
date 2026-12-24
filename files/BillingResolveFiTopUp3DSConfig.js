__d(
  "BillingResolveFiTopUp3DSConfig",
  [
    "BillingAddFundsAwaitPaymentCompletionState",
    "BillingAddFundsState",
    "BillingAuthenticateAddFundsStateWithNativeOTP",
    "BillingAuthenticateChargeState",
    "BillingFiTopUp3DSAmountState",
    "BillingFiTopUp3DSUnverifiableState",
    "BillingReviewPaymentState",
    "BillingWizardStatesEnum",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        entryPoint: "amount",
        isRootConfig: !0,
        logging_context: "billingselfresolution",
        name: "RESOLVE_FI_TOPUP_3DS",
        required: ["paymentAccountID", "paymentMethodID"],
        states: {
          add_funds: new (r("BillingAddFundsState"))({
            onAuthenticationRequired: "authenticate_charge",
            onAuthenticationRequiredForAsyncPayment:
              "authenticate_async_payment",
            onAuthenticationRequiredWithNativeOTP:
              "authenticate_charge_native_otp",
            onAwaitAsyncPayment: "await_payment_completion",
            onCvcoUnverifiable: "unverifiable",
            onFailure: "amount",
            onRiskVerificationRequired: "unverifiable",
            onSuccess: (e = r("BillingWizardStatesEnum")).STATUS,
            onSuccessWithAutoReloadOption: e.STATUS,
          }),
          amount: new (r("BillingFiTopUp3DSAmountState"))({ onNext: "review" }),
          authenticate_async_payment: new (r("BillingAuthenticateChargeState"))(
            { onFailure: "amount", onSuccess: "await_payment_completion" },
          ),
          authenticate_charge: new (r("BillingAuthenticateChargeState"))({
            onFailure: "amount",
            onSuccess: e.STATUS,
            onSuccessWithAutoReloadOption: e.STATUS,
          }),
          authenticate_charge_native_otp: new (r(
            "BillingAuthenticateAddFundsStateWithNativeOTP",
          ))({
            onFailure: "amount",
            onSuccess: "await_payment_completion",
            onTimeout: "amount",
            onTransitionToOTPWebFallback: "authenticate_async_payment",
          }),
          await_payment_completion: new (r(
            "BillingAddFundsAwaitPaymentCompletionState",
          ))({
            onFailure: e.STATUS,
            onSuccess: e.STATUS,
            onSuccessWithAutoReloadOption: e.STATUS,
            onTimeout: "amount",
          }),
          review: new (r("BillingReviewPaymentState"))({ onNext: "add_funds" }),
          unverifiable: new (r("BillingFiTopUp3DSUnverifiableState"))({
            onDone: e.DONE,
          }),
        },
      },
      u = s;
    l.default = u;
  },
  98,
);
