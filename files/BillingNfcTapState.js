__d(
  "BillingNfcTapState",
  [
    "BillingNfcTapCredentialSummary.react",
    "BillingNfcTapScreen.react",
    "BillingWizardDisplayState",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = (function (e) {
        function t() {
          for (var t, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
            r[a] = arguments[a];
          return (
            (t = e.call.apply(e, [this].concat(r)) || this),
            (t.name = "nfc_tap_state_display"),
            (t.mapPropsToQuery = function (e) {
              var t,
                n = e.paymentMethodID;
              return {
                paymentMethodID:
                  (t = n == null ? void 0 : n.toString()) != null ? t : "",
              };
            }),
            (t.query = o("BillingNfcTapCredentialSummary.react").query),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.onDisplay = function (t, n) {
            var e = t.paymentAccountID,
              r = t.paymentMethodID,
              a = t.preloadedQuery,
              i = t.wrapperProps;
            return s.jsx(o("BillingNfcTapScreen.react").BillingNfcTapScreen, {
              onFallback: function () {
                return n("onFallback", {});
              },
              onVerified: function () {
                return n("onVerified", {});
              },
              paymentAccountID: e,
              paymentMethodID: r,
              preloadedQuery: a,
              wrapperProps: babelHelpers.extends({}, i, { status: void 0 }),
            });
          }),
          t
        );
      })(o("BillingWizardDisplayState").DisplayState);
    l.default = u;
  },
  98,
);
