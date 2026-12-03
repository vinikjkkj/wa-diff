__d(
  "WAWebHatchBookingCardsBackendGating",
  ["WAWebHatchGating", "WAWebPrimaryFeatures"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return o("WAWebHatchGating").isHatchBookingCardsEnabledForPrimaryFeature({
        primaryBookingCardsEnabled: o(
          "WAWebPrimaryFeatures",
        ).primaryFeatureEnabled("ai_hatch_hitl_booking_cards_enabled"),
      });
    }
    l.isHatchBookingCardsEnabledOnBackend = e;
  },
  98,
);
