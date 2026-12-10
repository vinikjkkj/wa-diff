__d(
  "WAWebHatchDenyOnlyReason",
  ["WAWebHatchJsonReaders", "WAWebHatchWalletSignals"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Map([
        ["flight_checkout", d("flight", "flight_checkout_payload")],
        ["delivery_checkout", d("delivery", "delivery_checkout_payload")],
        [
          "reservation_checkout",
          d("reservation", "reservation_checkout_payload"),
        ],
      ]),
      s = new Set([
        "shopify_checkout",
        "browser_checkout",
        "stripe_link_checkout",
      ]);
    function u(e, t) {
      if (o("WAWebHatchWalletSignals").paysWithHatchMuseWallet(e))
        return "muse_wallet";
      if (o("WAWebHatchWalletSignals").needsHatchPaymentSetup(e))
        return "payment_setup";
      if (t.isRich && t.payloadType === "unknown") return "rich_unknown_type";
      if (t.rawPayloadType === "purchase_preapproval")
        return t.cardGateAnswer("purchase_preapproval") === !1
          ? "gate_off"
          : t.hasPurchasePreapprovalBody
            ? "card_only"
            : "decode_failed";
      var n = c(e, t.rawPayloadType);
      return n != null
        ? t.cardGateAnswer(n.card) === !1
          ? "gate_off"
          : n.payloadOf(e) != null
            ? "card_only"
            : "decode_failed"
        : t.hasCheckoutBody
          ? "missing_facts"
          : s.has(t.payloadType)
            ? "decode_failed"
            : "variant_unknown";
    }
    function c(t, n) {
      return n === "connector" &&
        o("WAWebHatchJsonReaders").readField(
          o("WAWebHatchJsonReaders").readField(t, "payload"),
          "connector_checkout_payload",
        ) != null
        ? d("order", "connector_checkout_payload")
        : e.get(n);
    }
    function d(e, t) {
      return {
        card: e,
        payloadOf: function (n) {
          return o("WAWebHatchJsonReaders").readObject(
            o("WAWebHatchJsonReaders").readField(n, "payload"),
            t,
          );
        },
      };
    }
    l.hatchDenyOnlyReason = u;
  },
  98,
);
