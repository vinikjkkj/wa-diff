__d(
  "WAWebHatchBookingCard",
  ["WAWebHatchFrontendGating", "WAWebHatchOpenTableReservation"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n = e.shopifyCheckout;
      return e.payloadType !== "shopify_checkout" || n == null
        ? null
        : o("WAWebHatchOpenTableReservation").hatchOpenTableReservation(
              n,
              e.detailRows,
            ) != null
          ? "restaurant_booking"
          : ((t = n.booking) == null ? void 0 : t.kind) === "hotel" &&
              o("WAWebHatchFrontendGating").isHatchBookingCardsEnabled()
            ? "hotel_booking"
            : null;
    }
    l.hatchBookingCard = e;
  },
  98,
);
