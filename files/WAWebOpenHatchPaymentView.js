__d(
  "WAWebOpenHatchPaymentView",
  [
    "WALogger",
    "WAWebHatchPaymentVerification",
    "WAWebHatchPaymentViewDialog.react",
    "WAWebHatchVmConnection",
    "WAWebNullFunc",
    "WAWebReportHatchPaymentViewClosed",
    "WDSDialogBridge",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = s || (s = o("react"));
    function c(t) {
      var n = new AbortController(),
        a = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        i = null,
        l = !1,
        s = null,
        c = o("WAWebHatchVmConnection").subscribeToHatchVmAccountChange(
          function () {
            var e;
            return (e = s) == null ? void 0 : e.close();
          },
        ),
        d = function () {
          if ((c(), n.abort(), !l)) {
            if (
              ((l = !0),
              o("WAWebHatchVmConnection").getHatchVmAccountGeneration() !== a)
            ) {
              o("WALogger").LOG(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-payment-verification: closed report skipped reason=account_changed",
                  ])),
              );
              return;
            }
            o("WAWebReportHatchPaymentViewClosed").reportHatchPaymentViewClosed(
              t,
              i,
            );
          }
        },
        m = o("WAWebHatchPaymentVerification")
          .startHatchPaymentVerification(t, n.signal)
          .catch(o("WAWebNullFunc").returnNull)
          .then(function (e) {
            var t;
            return (e == null ? void 0 : e.kind) === "page"
              ? ((i = e.page), e.page)
              : ((t = s) == null || t.close(), null);
          });
      try {
        s = o("WDSDialogBridge").openWDSDialogWithLifetime(
          u.jsx(r("WAWebHatchPaymentViewDialog.react"), {
            onClose: function () {
              return s != null
                ? s.close()
                : o("WDSDialogBridge").closeWDSDialog();
            },
            pageReady: m,
          }),
          d,
        );
      } catch (e) {
        throw (d(), e);
      }
    }
    l.openHatchPaymentView = c;
  },
  98,
);
