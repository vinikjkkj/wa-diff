__d(
  "WAWebMeEpdCountry",
  [
    "WACcToIso",
    "WAPhoneFindCC",
    "WAWebPairEligibilityEpdCountries",
    "WAWebUserPrefsMeUser",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      var e = s();
      return (
        e == null ||
        o(
          "WAWebPairEligibilityEpdCountries",
        ).PAIR_ELIGIBILITY_EPD_ISO_CODES.has(e)
      );
    }
    function s() {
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
    l.isMeInEpdCountryOrUnknown = e;
  },
  98,
);
