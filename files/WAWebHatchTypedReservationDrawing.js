__d(
  "WAWebHatchTypedReservationDrawing",
  ["WAWebHatchFrontendGating"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t, n;
      return (
        e.reservationCheckout != null &&
        ((t = (n = e.shopifyCheckout) == null ? void 0 : n.totals.length) !=
        null
          ? t
          : 0) > 0 &&
        o("WAWebHatchFrontendGating").isHatchReservationCardEnabled()
      );
    }
    l.canDrawHatchTypedReservation = e;
  },
  98,
);
