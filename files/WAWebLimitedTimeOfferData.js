__d(
  "WAWebLimitedTimeOfferData",
  ["WATimeUtils"],
  function (t, n, r, o, a, i, l) {
    var e = 864e13;
    function s(t) {
      var n = t == null ? void 0 : t.messageParamsJson;
      if (n == null) return null;
      try {
        var r,
          o = c((r = c(JSON.parse(n))) == null ? void 0 : r.limited_time_offer);
        if (o == null) return null;
        var a = o.expiration_time,
          i = o.text;
        return {
          expiryMs: typeof a == "number" && Math.abs(a) <= e ? a : null,
          text: typeof i == "string" ? i : null,
        };
      } catch (e) {
        return null;
      }
    }
    function u(e, t) {
      return (
        t === void 0 && (t = o("WATimeUtils").unixTimeMs()),
        e != null && e < t
      );
    }
    function c(e) {
      return e != null && typeof e == "object" && !Array.isArray(e) ? e : null;
    }
    ((l.readLimitedTimeOffer = s), (l.hasLimitedTimeOfferExpiryPassed = u));
  },
  98,
);
