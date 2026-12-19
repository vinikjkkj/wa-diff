__d(
  "WAWebCallUserJourneyDailyGating",
  ["WAWebCallUserJourneyGating", "WAWebMeEpdCountry"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return (
        o("WAWebCallUserJourneyGating").isCallUserJourneyM2Enabled() &&
        !o("WAWebMeEpdCountry").isMeInEpdCountryOrUnknown()
      );
    }
    l.isCallUserJourneyM2DailyEnabled = e;
  },
  98,
);
