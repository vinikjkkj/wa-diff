__d(
  "BillingPreauthWhatsAppBusinessAccountDisclaimerState",
  [
    "fbt",
    "BillingPreauthWhatsAppBusinessAccountConstants",
    "BillingWizardStatusState",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = (function (e) {
      function t() {
        for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++)
          r[o] = arguments[o];
        return (
          (t = e.call.apply(e, [this].concat(r)) || this),
          (t.name = "waba_preauth_disclaimer_state_display"),
          babelHelpers.assertThisInitialized(t) ||
            babelHelpers.assertThisInitialized(t)
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.generateStatus = function (t, n) {
          return {
            body: r("BillingPreauthWhatsAppBusinessAccountConstants")
              .disclaimerBody,
            headline: r("BillingPreauthWhatsAppBusinessAccountConstants")
              .disclaimerHeadline,
            overridePrimaryButton: {
              action: function () {
                return n("onDone");
              },
              label: s._(/*BTDS*/ ""),
            },
            title: r("BillingPreauthWhatsAppBusinessAccountConstants")
              .disclaimerTitle,
            type: "LEARN",
          };
        }),
        t
      );
    })(o("BillingWizardStatusState").StatusState);
    l.default = e;
  },
  226,
);
