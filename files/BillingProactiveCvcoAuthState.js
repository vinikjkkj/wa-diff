__d(
  "BillingProactiveCvcoAuthState",
  [
    "BillingProactiveCvcoAuthScreen.react",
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
            (t.name = "proactive_cvco_auth_state_display"),
            (t.mapPropsToQuery = function (e) {
              var t = e.paymentAccountID;
              return { paymentAccountID: t };
            }),
            (t.query = o("BillingProactiveCvcoAuthScreen.react").query),
            (t.fetchPolicy = "network-only"),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.onDisplay = function (t, n) {
            var e = function (r, o) {
                return n("onSelect", {
                  isSinglePMFlow: !o,
                  paymentAccountID: t.paymentAccountID,
                  paymentMethodID: r,
                  skipAuthScreen: !0,
                });
              },
              r = function () {
                return n("onClose");
              };
            return s.jsx(
              o("BillingProactiveCvcoAuthScreen.react")
                .BillingProactiveCvcoAuthScreen,
              {
                handleDone: r,
                handleSubmitCard: e,
                preloadedQuery: t.preloadedQuery,
                wrapperProps: t.wrapperProps,
              },
            );
          }),
          t
        );
      })(o("BillingWizardDisplayState").DisplayState);
    l.default = u;
  },
  98,
);
