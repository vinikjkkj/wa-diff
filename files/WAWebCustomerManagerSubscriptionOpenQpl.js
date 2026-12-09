__d(
  "WAWebCustomerManagerSubscriptionOpenQpl",
  [
    "WAWebCustomerManagerQplAttempt",
    "WAWebCustomerManagerQplDrawReceipt",
    "WAWebNoop",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 6e4,
      s = '[data-testid="customer_manager_phone_signup_dialog_qr_code"]',
      u = null;
    function c(e, t) {
      var n = m("ui_ready", e),
        a =
          n == null
            ? r("WAWebNoop")
            : o(
                "WAWebCustomerManagerQplDrawReceipt",
              ).awaitCustomerManagerQplDraw(n, function () {
                return document.querySelector(s);
              });
      function i(e) {
        (a(), n == null || n.end(e));
      }
      try {
        t(function () {
          return i("cancelled");
        });
      } catch (e) {
        throw (i("failure"), e);
      }
    }
    function d(e, t) {
      var n = m("owner_handoff", e);
      try {
        t();
      } catch (e) {
        throw (n == null || n.end("failure"), e);
      }
      n == null || n.end("success");
    }
    function m(t, n) {
      var a;
      return (
        (a = u) == null || a.end("cancelled"),
        (u = o("WAWebCustomerManagerQplAttempt").startCustomerManagerQplAttempt(
          r("qpl")._(450239636, "3819"),
          { action: "open", scope: t, surface: "customer_manager_" + n },
          e,
        )),
        u
      );
    }
    ((l.openCustomerManagerPhoneSignup = c),
      (l.handOffCustomerManagerMetaOne = d));
  },
  98,
);
