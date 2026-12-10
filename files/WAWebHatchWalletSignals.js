__d(
  "WAWebHatchWalletSignals",
  ["WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "muse_card_wallet",
      s = "ready";
    function u(t) {
      var n,
        r = o("WAWebHatchJsonReaders").readField(t, "payload"),
        a = o("WAWebHatchJsonReaders").readStringOrEmpty(r, "type"),
        i =
          (n = o("WAWebHatchJsonReaders").readObject(
            o("WAWebHatchJsonReaders").readObject(r, a + "_payload"),
            "payment_selection",
          )) != null
            ? n
            : o("WAWebHatchJsonReaders").readObject(t, "payment_selection");
      return (
        o("WAWebHatchJsonReaders")
          .readTrimmedString(i, "payment_method")
          .toLowerCase() === e
      );
    }
    function c(e) {
      var t = o("WAWebHatchJsonReaders").readField(e, "payload"),
        n = o("WAWebHatchJsonReaders").readStringOrEmpty(t, "type"),
        r = n === "shopify_checkout";
      if (!r && n !== "purchase_preapproval") return !1;
      var a = o("WAWebHatchJsonReaders").readField(e, "display");
      if (o("WAWebHatchJsonReaders").readField(a, "payment_setup") == null)
        return !1;
      var i = o("WAWebHatchJsonReaders").readObject(a, "payment_setup");
      return i == null ||
        o("WAWebHatchJsonReaders").readField(i, "status") !== s
        ? !0
        : r &&
            o("WAWebHatchJsonReaders").readObject(
              o("WAWebHatchJsonReaders").readObject(
                t,
                "shopify_checkout_payload",
              ),
              "payment_selection",
            ) == null &&
            o("WAWebHatchJsonReaders").readObject(e, "payment_selection") ==
              null;
    }
    ((l.paysWithHatchMuseWallet = u), (l.needsHatchPaymentSetup = c));
  },
  98,
);
