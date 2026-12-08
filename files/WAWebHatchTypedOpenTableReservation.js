__d(
  "WAWebHatchTypedOpenTableReservation",
  ["WAWebHatchCheckoutAmount", "WAWebHatchTypedReservationDrawing"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "shop_pay";
    function s(e) {
      var t,
        n = e.reservationCheckout,
        r = e.shopifyCheckout,
        a = r == null ? void 0 : r.totals[r.totals.length - 1];
      return !o(
        "WAWebHatchTypedReservationDrawing",
      ).canDrawHatchTypedReservation(e) ||
        n == null ||
        r == null ||
        a == null
        ? null
        : {
            restaurant: n.title,
            dateTime: null,
            partySize: null,
            subtitle: n.subtitle,
            details: n.detailRows,
            amountLabel: a.displayText.trim(),
            amount:
              (t = o("WAWebHatchCheckoutAmount").formatCheckoutAmount(
                a.amount,
                a.currency,
              )) != null
                ? t
                : a.amount.trim(),
            hasPriceBreakdown: r.totals.length > 1,
            isTyped: !0,
          };
    }
    function u(t) {
      var n = t.paymentSelection,
        r = t.walletOptions;
      if (r.length === 0) return !0;
      var o = r.filter(function (e) {
          return (
            ((n == null ? void 0 : n.paymentId) == null ||
              n.paymentId === e.paymentId) &&
            ((n == null ? void 0 : n.paymentMethod) == null ||
              n.paymentMethod === e.paymentMethod) &&
            ((n == null ? void 0 : n.paymentType) == null ||
              n.paymentType === e.paymentType)
          );
        }),
        a =
          (n == null ? void 0 : n.paymentMethod) != null
            ? n.paymentMethod === e
            : o.some(function (t) {
                return t.paymentMethod === e;
              });
      return a
        ? (n == null ? void 0 : n.paymentId) != null &&
            o.length === 1 &&
            o[0].isEligible
        : o.every(function (e) {
            return e.isEligible;
          });
    }
    ((l.hatchTypedOpenTableReservation = s),
      (l.permitsHatchReservationPayment = u));
  },
  98,
);
