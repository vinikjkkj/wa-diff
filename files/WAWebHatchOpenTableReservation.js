__d(
  "WAWebHatchOpenTableReservation",
  ["WAWebHatchFrontendGating", "WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 1,
      s = 2,
      u = Number.MAX_SAFE_INTEGER;
    function c(t, n) {
      var r,
        a,
        i,
        l,
        c,
        d,
        m,
        p,
        _,
        f = t.items,
        g = t.totals,
        h = g[g.length - 1],
        y = o("WAWebHatchJsonReaders").trimToNull(
          (r = (a = f[0]) == null ? void 0 : a.name) != null ? r : "",
        );
      if (
        ((i = t.booking) == null ? void 0 : i.kind) !== "opentable" ||
        h == null ||
        y == null ||
        !o("WAWebHatchFrontendGating").isHatchBookingCardsEnabled()
      )
        return null;
      var C = o("WAWebHatchJsonReaders").trimToNull(
          (l = (c = n[e]) == null ? void 0 : c.value) != null ? l : "",
        ),
        b = o("WAWebHatchJsonReaders").trimToNull(
          (d = (m = n[s]) == null ? void 0 : m.value) != null ? d : "",
        ),
        v = b == null ? null : Number(b),
        S =
          o("WAWebHatchJsonReaders").trimToNull(
            (p = (_ = n[0]) == null ? void 0 : _.value) != null ? p : "",
          ) === y &&
          C != null &&
          !o("WAWebHatchJsonReaders").isIntegerIn(Number(C), -u, u) &&
          o("WAWebHatchJsonReaders").isIntegerIn(v, 1, u);
      return {
        restaurant: y,
        dateTime: S ? C : null,
        partySize: S ? v : null,
        details: n,
        amountLabel: h.displayText.trim(),
        amount: h.amount.trim(),
        hasPriceBreakdown: g.length > 1,
      };
    }
    l.hatchOpenTableReservation = c;
  },
  98,
);
