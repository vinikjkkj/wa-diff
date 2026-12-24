__d(
  "BillingFiTopUp3DSUnverifiableState",
  [
    "fbt",
    "BillingFiTopUp3DSFunnelLogger",
    "BillingHelpCenterConstants",
    "BillingWizardStatusState",
    "Promise",
    "getURLForBillingWizard",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = "&wizard_name=PAYMENT_SUPPORT&support_topic=VERIFY_PM_FAILED",
      c = (function (t) {
        function a() {
          for (var e, n = arguments.length, r = new Array(n), o = 0; o < n; o++)
            r[o] = arguments[o];
          return (
            (e = t.call.apply(t, [this].concat(r)) || this),
            (e.name = "fi_topup_3ds_unverifiable_status_state_display"),
            babelHelpers.assertThisInitialized(e) ||
              babelHelpers.assertThisInitialized(e)
          );
        }
        babelHelpers.inheritsLoose(a, t);
        var i = a.prototype;
        return (
          (i.onEnter = function (r) {
            return (
              o("BillingFiTopUp3DSFunnelLogger").logFiTopUp3DSFunnelStep(
                "unverifiable",
                {
                  paymentAccountID: r.paymentAccountID,
                  paymentMethodID: r.paymentMethodID,
                },
              ),
              (e || (e = n("Promise"))).resolve({ newProps: r })
            );
          }),
          (i.generateStatus = function (t) {
            var e,
              n = t.paymentAccountID,
              o = t.status;
            return {
              body:
                (e = o == null ? void 0 : o.body) != null
                  ? e
                  : s._(/*BTDS*/ ""),
              headline: s._(/*BTDS*/ ""),
              overridePrimaryButton: {
                href: r("getURLForBillingWizard")("PAYMENT_SETTINGS", n) + u,
                label: r("BillingHelpCenterConstants")
                  .contactSupportButtonLabel,
              },
              type: "ERROR",
            };
          }),
          a
        );
      })(o("BillingWizardStatusState").StatusState);
    l.default = c;
  },
  226,
);
