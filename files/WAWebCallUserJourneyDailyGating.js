__d(
  "WAWebCallUserJourneyDailyGating",
  [
    "WACcToIso",
    "WAPhoneFindCC",
    "WAWebCallUserJourneyGating",
    "WAWebPairEligibilityEpdCountries",
    "WAWebUserPrefsMeUser",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return (
        o("WAWebCallUserJourneyGating").isCallUserJourneyM2Enabled() && !s()
      );
    }
    function s() {
      var e = u();
      return (
        e == null ||
        o(
          "WAWebPairEligibilityEpdCountries",
        ).PAIR_ELIGIBILITY_EPD_ISO_CODES.has(e)
      );
    }
    function u() {
      var e,
        t = o("WAWebUserPrefsMeUser").getMaybeMePnUser();
      return t == null
        ? null
        : (e =
              r("WACcToIso")[
                parseInt(o("WAPhoneFindCC").findCC(t.user), 10)
              ]) != null
          ? e
          : null;
    }
    l.isCallUserJourneyM2DailyEnabled = e;
  },
  98,
);
