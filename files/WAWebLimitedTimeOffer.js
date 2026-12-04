__d(
  "WAWebLimitedTimeOffer",
  ["WAWebLimitedTimeOfferData"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = o("WAWebLimitedTimeOfferData").readLimitedTimeOffer(e);
      return t == null ? null : t.expiryMs;
    }
    function s(t) {
      return o("WAWebLimitedTimeOfferData").hasLimitedTimeOfferExpiryPassed(
        e(t),
      );
    }
    ((l.getLimitedTimeOfferExpiryMs = e), (l.hasLimitedTimeOfferEnded = s));
  },
  98,
);
