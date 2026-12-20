__d(
  "BillingResolvePreauthFrictionConfig",
  [
    "BillingCheckPreauthState",
    "BillingPreauthNoRestrictionState",
    "BillingPreauthPermissionAskState",
    "BillingPreauthPermissionGrantedState",
    "BillingPreauthWhatsAppBusinessAccountDisclaimerState",
    "BillingWizardStatesEnum",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        entryPoint: "check_preauth_status",
        isRootConfig: !0,
        logging_context: "billingselfresolution",
        name: "RESOLVE_PREAUTH_FRICTION",
        required: ["paymentAccountID"],
        states: {
          check_preauth_status: new (r("BillingCheckPreauthState"))({
            needPermissionAsk: "permission_ask",
            notRestricted: "no_restriction",
            showWABADisclaimer: "show_waba_disclaimer",
          }),
          no_restriction: new (r("BillingPreauthNoRestrictionState"))({
            onNext: (e = r("BillingWizardStatesEnum")).DONE,
          }),
          permission_ask: new (r("BillingPreauthPermissionAskState"))({
            onClose: e.EXIT,
            onNext: "permission_granted",
          }),
          permission_granted: new (r("BillingPreauthPermissionGrantedState"))({
            onNext: e.DONE,
          }),
          show_waba_disclaimer: new (r(
            "BillingPreauthWhatsAppBusinessAccountDisclaimerState",
          ))({ onClose: e.EXIT, onNext: e.DONE }),
        },
      },
      u = s;
    l.default = u;
  },
  98,
);
