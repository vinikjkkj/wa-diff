__d(
  "WAWebHatchDeliveryCheckoutDecoder",
  [
    "WAWebHatchDeliveryMoney",
    "WAWebHatchDeliveryStops",
    "WAWebHatchJsonReaders",
    "WAWebHatchUrl",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 1,
      s = 16,
      u = /^\d{4}$/,
      c = "terms_of_service",
      d = "privacy_statement",
      m = "saved_from_provider";
    function p(e) {
      return o("WAWebHatchJsonReaders").decodeOrNull(function () {
        return _(e);
      });
    }
    function _(t) {
      var n, r;
      if (o("WAWebHatchJsonReaders").readField(t, "version") !== e)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      var a = o("WAWebHatchJsonReaders").optObject(t, "provider"),
        i = o("WAWebHatchJsonReaders").requireText(a, "name"),
        l = f(a);
      o("WAWebHatchJsonReaders").requireText(a, "service_name");
      var s = o("WAWebHatchDeliveryStops").decodeHatchDeliveryStops(t),
        p = s.dropoff,
        _ = s.pickup,
        h = o("WAWebHatchDeliveryMoney").decodeHatchDeliveryMoney(
          o("WAWebHatchJsonReaders").optObject(t, "total"),
        );
      if (Number(h.amount) < 0)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      var y = o("WAWebHatchDeliveryMoney").requireHatchDeliveryPriceBreakdown(
          t,
          h.currency,
        ),
        C = g(t),
        b = o("WAWebHatchJsonReaders").optText(t, "card_last4"),
        v = o("WAWebHatchJsonReaders").optString(t, "card_last4") != null;
      if (v && (b == null || !u.test(b)))
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      var S = o("WAWebHatchJsonReaders").optString(t, "payment_source");
      if (S != null && S !== m)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return {
        providerId: l,
        providerName: i,
        pickup: _,
        dropoff: p,
        paymentMethodLabel: o("WAWebHatchJsonReaders").optText(
          t,
          "payment_method_label",
        ),
        cardBrand: o("WAWebHatchJsonReaders").optText(t, "card_brand"),
        cardLast4: b,
        isSavedFromProvider: S === m,
        priceBreakdown: y,
        total: h,
        termsUrl: (n = C.get(c)) != null ? n : null,
        privacyUrl: (r = C.get(d)) != null ? r : null,
        legalNotice: o("WAWebHatchJsonReaders").optText(t, "legal_notice"),
      };
    }
    function f(e) {
      var t = o("WAWebHatchJsonReaders").requireString(e, "id");
      if (t.trim() === "")
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return t;
    }
    function g(e) {
      var t = o("WAWebHatchJsonReaders").readField(e, "legal_links");
      if (!Array.isArray(t) || t.length > s)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      var n = new Map();
      for (var r of t) {
        var a = o("WAWebHatchJsonReaders").requireText(r, "role");
        if (a !== c && a !== d)
          throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
        var i = o("WAWebHatchUrl").toHttpsUrl(
          o("WAWebHatchJsonReaders").requireString(r, "url"),
        );
        if (i == null || n.has(a))
          throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
        n.set(a, i);
      }
      return n;
    }
    l.decodeHatchDeliveryCheckout = p;
  },
  98,
);
