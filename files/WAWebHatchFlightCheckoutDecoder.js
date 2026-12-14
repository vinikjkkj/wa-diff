__d(
  "WAWebHatchFlightCheckoutDecoder",
  ["WAWebHatchFlightPaymentDecoder", "WAWebHatchJsonReaders", "WAWebHatchUrl"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 1,
      s = 16,
      u = 16,
      c = 16,
      d = 64,
      m = 32,
      p = 64,
      _ = 64,
      f = 64,
      g = 16,
      h = "total",
      y = "fare_rules",
      C = "included",
      b = "excluded",
      v = new Set([y, C, b]),
      S = /^[A-Za-z]{3}$/,
      R = /^\d{4}$/;
    function L(e) {
      return o("WAWebHatchJsonReaders").decodeOrNull(function () {
        return E(e);
      });
    }
    function E(t) {
      if (o("WAWebHatchJsonReaders").readField(t, "version") !== e)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      var n = o("WAWebHatchJsonReaders").optObject(t, "merchant"),
        r = B(o("WAWebHatchJsonReaders").optList(t, "passengers", s, T)),
        a = B(o("WAWebHatchJsonReaders").optList(t, "slices", u, D));
      if (
        a.flatMap(function (e) {
          return e.fareRules;
        }).length > f
      )
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      var i = o("WAWebHatchJsonReaders").optObject(t, "customer_profile"),
        l = o("WAWebHatchJsonReaders").optText(i, "display_name"),
        c = o("WAWebHatchJsonReaders").optText(t, "card_last4");
      return babelHelpers.extends(
        {
          merchantName: o("WAWebHatchJsonReaders").requireText(n, "name"),
          iconUrl: o("WAWebHatchUrl").toHttpsUrl(
            o("WAWebHatchJsonReaders").optText(n, "icon_url"),
          ),
          carrierLabel: o("WAWebHatchJsonReaders").optText(t, "carrier_label"),
          tripType: o("WAWebHatchJsonReaders").optText(t, "trip_type"),
          contact:
            l != null
              ? {
                  name: l,
                  email: o("WAWebHatchJsonReaders").optText(i, "email"),
                }
              : null,
          passengers: r,
          slices: a,
          paymentMethodLabel: o("WAWebHatchJsonReaders").optText(
            t,
            "payment_method_label",
          ),
          cardBrand: o("WAWebHatchJsonReaders").optText(t, "card_brand"),
          cardLast4: c != null && R.test(c) ? c : null,
          paymentMethod: o("WAWebHatchJsonReaders").optText(
            o("WAWebHatchJsonReaders").optObject(t, "payment_selection"),
            "payment_method",
          ),
          paymentId: o(
            "WAWebHatchFlightPaymentDecoder",
          ).decodeHatchFlightPaymentId(t),
          paymentOptions: o(
            "WAWebHatchFlightPaymentDecoder",
          ).decodeHatchFlightPaymentOptions(t),
        },
        k(t),
        {
          legalLinks: O(o("WAWebHatchJsonReaders").readArray(t, "legal_links")),
        },
      );
    }
    function k(e) {
      var t = o("WAWebHatchJsonReaders")
        .requireText(e, "currency")
        .toUpperCase();
      if (!S.test(t))
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      var n = o("WAWebHatchJsonReaders").optList(e, "totals", m, function (e) {
          return {
            isTotal: o("WAWebHatchJsonReaders").optText(e, "type") === h,
            price: I(e, t),
          };
        }),
        r = n.at(-1),
        a = n.slice(0, -1);
      if (
        r == null ||
        !r.isTotal ||
        r.price.amount !==
          o("WAWebHatchJsonReaders").requireText(e, "amount") ||
        a.some(function (e) {
          return e.isTotal;
        })
      )
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return {
        currency: t,
        lineItems: a.map(function (e) {
          return e.price;
        }),
        total: r.price,
      };
    }
    function I(e, t) {
      var n = o("WAWebHatchJsonReaders").optText(e, "currency");
      if (n != null && n.toUpperCase() !== t)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return {
        label: o("WAWebHatchJsonReaders").requireText(e, "display_text"),
        amount: o("WAWebHatchJsonReaders").requireText(e, "amount"),
      };
    }
    function T(e) {
      var t;
      return {
        name: (t = o("WAWebHatchJsonReaders")).requireText(e, "display_name"),
        type: t.optText(e, "type"),
        email: t.optText(e, "email"),
        phoneNumber: t.optText(e, "phone_number"),
        bornOn: t.optText(e, "born_on_display"),
        gender: t.optText(e, "gender_display"),
        knownTravelerNumber: t.optText(e, "known_traveler_number_display"),
        redressNumber: t.optText(e, "redress_number_display"),
        loyaltyAccounts: t
          .optList(e, "loyalty_accounts", p, function (e) {
            return o("WAWebHatchJsonReaders").optText(e, "display_text");
          })
          .flatMap(function (e) {
            return e != null ? [e] : [];
          }),
      };
    }
    function D(e) {
      var t,
        n = (t = o("WAWebHatchJsonReaders")).optObject(e, "origin"),
        r = t.optObject(e, "destination"),
        a = t.optText(n, "iata_code"),
        i = t.optText(r, "iata_code"),
        l = t.optText(e, "title");
      if ((a == null || i == null) && l == null)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      var s = o("WAWebHatchJsonReaders").optList(
          e,
          "segments",
          c,
          function (e) {
            return e;
          },
        ),
        u = new Set(),
        d = o("WAWebHatchJsonReaders").optText(
          o("WAWebHatchJsonReaders").optObject(e, "fare_conditions"),
          "display_text",
        );
      d != null && u.add(d);
      for (var m of s)
        for (var p of $(m))
          o("WAWebHatchJsonReaders").optText(p, "kind") === y &&
            u.add(o("WAWebHatchJsonReaders").requireText(p, "text"));
      return {
        origin: a,
        destination: i,
        title: l,
        fareRules: Array.from(u),
        segments: s.map(x),
        originName: o("WAWebHatchJsonReaders").optText(n, "display_name"),
        destinationName: o("WAWebHatchJsonReaders").optText(r, "display_name"),
        departure: o("WAWebHatchJsonReaders").optText(e, "departure_display"),
        stops: o("WAWebHatchJsonReaders").optText(
          o("WAWebHatchJsonReaders").optObject(e, "stops"),
          "display",
        ),
        subtitle: o("WAWebHatchJsonReaders").decodeOrNull(function () {
          return o("WAWebHatchJsonReaders").optText(e, "subtitle");
        }),
      };
    }
    function x(e) {
      var t,
        n = o("WAWebHatchJsonReaders").optText(e, "title"),
        r = o("WAWebHatchJsonReaders").optText(e, "flight_display");
      if (n == null && r == null)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      var a = o("WAWebHatchJsonReaders").optList(
          e,
          "seat_assignments",
          d,
          function (e) {
            return {
              passenger: F(e),
              designator: o("WAWebHatchJsonReaders").requireText(
                e,
                "designator",
              ),
              cabin: o("WAWebHatchJsonReaders").optText(e, "cabin_label"),
            };
          },
        ),
        i = Array.from(
          new Set(
            a.map(function (e) {
              return e.cabin;
            }),
          ),
        );
      return {
        title: n,
        departure:
          (t = o("WAWebHatchJsonReaders").optText(e, "departing_display")) !=
          null
            ? t
            : o("WAWebHatchJsonReaders").optText(e, "departing_at_local"),
        flight: r,
        seats: a.map(function (e) {
          var t = e.designator,
            n = e.passenger;
          return { passenger: n, designator: t };
        }),
        bags: w(e),
        arrival: o("WAWebHatchJsonReaders").optText(e, "arriving_display"),
        cabin: i.length === 1 ? i[0] : null,
        seatsDisplay: o("WAWebHatchJsonReaders").optText(e, "seats_display"),
        included: P(e, C),
        notIncluded: P(e, b),
        notes: N(e),
        duration: o("WAWebHatchJsonReaders").decodeOrNull(function () {
          return o("WAWebHatchJsonReaders").optText(e, "duration_display");
        }),
        aircraft: o("WAWebHatchJsonReaders").decodeOrNull(function () {
          return o("WAWebHatchJsonReaders").optText(
            o("WAWebHatchJsonReaders").optObject(e, "aircraft"),
            "name",
          );
        }),
        originTerminal: o("WAWebHatchJsonReaders").decodeOrNull(function () {
          return o("WAWebHatchJsonReaders").optText(e, "origin_terminal");
        }),
        destinationTerminal: o("WAWebHatchJsonReaders").decodeOrNull(
          function () {
            return o("WAWebHatchJsonReaders").optText(
              e,
              "destination_terminal",
            );
          },
        ),
        originCode: o("WAWebHatchJsonReaders").decodeOrNull(function () {
          return o("WAWebHatchJsonReaders").optText(
            o("WAWebHatchJsonReaders").optObject(e, "origin"),
            "iata_code",
          );
        }),
        destinationCode: o("WAWebHatchJsonReaders").decodeOrNull(function () {
          return o("WAWebHatchJsonReaders").optText(
            o("WAWebHatchJsonReaders").optObject(e, "destination"),
            "iata_code",
          );
        }),
      };
    }
    function $(e) {
      return o("WAWebHatchJsonReaders").optList(
        e,
        "detail_rows",
        _,
        function (e) {
          return e;
        },
      );
    }
    function P(e, t) {
      var n = new Set();
      for (var r of $(e)) {
        var a =
          o("WAWebHatchJsonReaders").optText(r, "kind") === t
            ? o("WAWebHatchJsonReaders").optText(r, "text")
            : null;
        a != null && n.add(a);
      }
      return Array.from(n);
    }
    function N(e) {
      var t = new Set(),
        n = function (n) {
          var e = M(o("WAWebHatchJsonReaders").optText(n, "kind"))
            ? o("WAWebHatchJsonReaders").decodeOrNull(function () {
                return o("WAWebHatchJsonReaders").optText(n, "text");
              })
            : null;
          e != null && t.add(e);
        };
      for (var r of $(e)) n(r);
      return Array.from(t);
    }
    function M(e) {
      return e != null && !v.has(e);
    }
    function w(e) {
      var t = o("WAWebHatchJsonReaders")
        .optList(e, "baggage", Number.MAX_SAFE_INTEGER, A)
        .flatMap(function (e) {
          return e != null ? [e] : [];
        });
      if (t.length > d)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return t;
    }
    function A(e) {
      var t = o("WAWebHatchJsonReaders").requireText(e, "type");
      if (t !== "carry_on" && t !== "checked") return null;
      var n = o("WAWebHatchJsonReaders").readField(e, "quantity");
      if (
        !o("WAWebHatchJsonReaders").isIntegerIn(n, 0, Number.MAX_SAFE_INTEGER)
      )
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return { passenger: F(e), type: t, quantity: Number(n) };
    }
    function F(e) {
      var t = o("WAWebHatchJsonReaders").optText(e, "passenger_name"),
        n = o("WAWebHatchJsonReaders").readField(e, "passenger_index");
      if (n != null && !o("WAWebHatchJsonReaders").isIntegerIn(n, 0, s - 1))
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      if (t == null && n == null)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return { index: n != null ? Number(n) : null, name: t };
    }
    function O(e) {
      return (e != null ? e : [])
        .flatMap(function (e) {
          var t = o("WAWebHatchJsonReaders").decodeOrNull(function () {
              return o("WAWebHatchJsonReaders").optText(e, "label");
            }),
            n = o("WAWebHatchUrl").toHttpsUrl(
              o("WAWebHatchJsonReaders").decodeOrNull(function () {
                return o("WAWebHatchJsonReaders").optText(e, "url");
              }),
            ),
            r = o("WAWebHatchJsonReaders").decodeOrNull(function () {
              return o("WAWebHatchJsonReaders").optText(e, "role");
            });
          return t != null && n != null
            ? [
                babelHelpers.extends(
                  { label: t, url: n },
                  r != null ? { role: r } : null,
                ),
              ]
            : [];
        })
        .slice(0, g);
    }
    function B(e) {
      if (e.length === 0)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return e;
    }
    l.decodeHatchFlightCheckout = L;
  },
  98,
);
