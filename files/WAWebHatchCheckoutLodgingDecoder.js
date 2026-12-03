__d(
  "WAWebHatchCheckoutLodgingDecoder",
  ["WAWebHatchJsonReaders", "WAWebHatchUrl"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 255,
      s = 17,
      u = 16,
      c = 16,
      d = 16,
      m = 32,
      p = 400,
      _ = 16,
      f = "at_property",
      g = /^\d{4}-\d{2}-\d{2}$/,
      h = new Map([
        ["lodging.trip.rooms", u],
        ["lodging.trip.rooms.child_ages", c],
        ["lodging.room.bed_options", d],
        ["lodging.price.fees", m],
        ["lodging.price.nightly_base_rates", p],
        ["lodging.payment.installments", _],
      ]),
      y = new Map([
        ["lodging.trip.rooms.adults", { min: 1, max: e }],
        ["lodging.trip.rooms.child_ages", { min: 0, max: s }],
        ["lodging.room.max_guests", { min: 1, max: 1 / 0 }],
      ]);
    function C(e) {
      if (!o("WAWebHatchJsonReaders").isObject(e)) return null;
      var t = o("WAWebHatchJsonReaders").decodeOrNull(function () {
        return b(e);
      });
      return t != null && L(t) ? t : null;
    }
    function b(e) {
      return {
        propertyName:
          o("WAWebHatchJsonReaders").readTrimmedString(e, "property_name") ||
          null,
        location: o("WAWebHatchJsonReaders").optText(e, "location"),
        trip: w(e, "trip", T),
        room: E(w(e, "room", x), k),
        cancellation: E(w(e, "cancellation", $), I),
        price: E(
          o("WAWebHatchJsonReaders").decodeOrNull(function () {
            return w(e, "price", P);
          }),
          function (e) {
            return e.fees.length > 0 || e.nightlyBaseRates.length > 0;
          },
        ),
        payment: E(
          o("WAWebHatchJsonReaders").decodeOrNull(function () {
            return w(e, "payment", N);
          }),
          function (e) {
            return e.dueAtProperty != null || e.installments.length > 0;
          },
        ),
        policies: o("WAWebHatchJsonReaders").decodeOrNull(function () {
          return w(e, "policies", M);
        }),
      };
    }
    function v(e) {
      return (
        R(function () {
          return b(e);
        }) ||
        S(e) ||
        R(function () {
          return w(e, "price", P);
        }) ||
        R(function () {
          return w(e, "payment", N);
        }) ||
        R(function () {
          return w(e, "policies", M);
        })
      );
    }
    function S(e) {
      var t = o("WAWebHatchJsonReaders").decodeOrNull(function () {
        return b(e);
      });
      return t != null && !L(t) && (t.price != null || t.payment != null);
    }
    function R(e) {
      try {
        return (e(), !1);
      } catch (e) {
        return !0;
      }
    }
    function L(e) {
      return (
        e.propertyName != null ||
        e.location != null ||
        e.trip != null ||
        e.room != null ||
        e.cancellation != null ||
        e.policies != null
      );
    }
    function E(e, t) {
      return e != null && t(e) ? e : null;
    }
    function k(e) {
      return e.name != null || e.bedOptions.length > 0 || e.maxGuests != null;
    }
    function I(e) {
      return (
        e.isRefundable != null ||
        e.isFreeCancellation != null ||
        e.freeCancellationUntil != null ||
        e.description != null ||
        e.hasPenalties
      );
    }
    function T(e) {
      var t = F(e, "check_in"),
        n = F(e, "check_out"),
        r = o("WAWebHatchJsonReaders").optList(e, "rooms", u, D);
      if (n <= t || r.length === 0)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return { checkIn: t, checkOut: n, rooms: r };
    }
    function D(t) {
      var n = o("WAWebHatchJsonReaders").readField(t, "adults");
      if (!o("WAWebHatchJsonReaders").isIntegerIn(n, 1, e))
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return {
        adults: Number(n),
        childAges: o("WAWebHatchJsonReaders").optList(
          t,
          "child_ages",
          c,
          function (e) {
            if (!o("WAWebHatchJsonReaders").isIntegerIn(e, 0, s))
              throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
            return Number(e);
          },
        ),
      };
    }
    function x(e) {
      var t = o("WAWebHatchJsonReaders").readField(e, "max_guests");
      if (t != null && !Number.isInteger(t))
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return {
        name: o("WAWebHatchJsonReaders").optText(e, "name"),
        bedOptions: o("WAWebHatchJsonReaders")
          .optList(e, "bed_options", d, function (e) {
            if (typeof e != "string")
              throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
            return e.trim();
          })
          .filter(function (e) {
            return e !== "";
          }),
        maxGuests: Number(t) > 0 ? Number(t) : null,
      };
    }
    function $(e) {
      return {
        isRefundable: o("WAWebHatchJsonReaders").optBool(e, "refundable"),
        isFreeCancellation: o("WAWebHatchJsonReaders").optBool(
          e,
          "free_cancellation",
        ),
        freeCancellationUntil: o("WAWebHatchJsonReaders").optText(
          e,
          "free_cancellation_until",
        ),
        policyText:
          o("WAWebHatchJsonReaders").readTrimmedString(e, "policy_text") ||
          null,
        description: o("WAWebHatchJsonReaders").optText(e, "description"),
        hasPenalties: A(e, "penalties"),
      };
    }
    function P(e) {
      return {
        fees: o("WAWebHatchJsonReaders").optList(e, "fees", m, function (e) {
          var t;
          return {
            label: (t = o("WAWebHatchJsonReaders")).requireText(e, "label"),
            amount: t.requireText(e, "amount"),
            currency: t.optText(e, "currency"),
            isCollectedAtProperty: t.optText(e, "collected") === f,
          };
        }),
        nightlyBaseRates: o("WAWebHatchJsonReaders").optList(
          e,
          "nightly_base_rates",
          p,
          function (e) {
            return {
              stayDate: F(e, "stay_date"),
              amount: o("WAWebHatchJsonReaders").requireText(e, "amount"),
              currency: o("WAWebHatchJsonReaders").optText(e, "currency"),
            };
          },
        ),
      };
    }
    function N(e) {
      return {
        dueAtProperty: w(e, "due_at_property", function (e) {
          return {
            amount: o("WAWebHatchJsonReaders").requireText(e, "amount"),
            currency: o("WAWebHatchJsonReaders").optText(e, "currency"),
          };
        }),
        installments: o("WAWebHatchJsonReaders").optList(
          e,
          "installments",
          _,
          function (e) {
            return {
              label: o("WAWebHatchJsonReaders").requireText(e, "label"),
              dueDate:
                o("WAWebHatchJsonReaders").readTrimmedString(e, "due_date") ||
                null,
              amount: o("WAWebHatchJsonReaders").requireText(e, "amount"),
              currency: o("WAWebHatchJsonReaders").optText(e, "currency"),
            };
          },
        ),
      };
    }
    function M(e) {
      return {
        taxesAndFeesTitle: o("WAWebHatchJsonReaders").optText(
          e,
          "taxes_and_fees_title",
        ),
        taxesAndFeesDisclosure: o("WAWebHatchJsonReaders").requireText(
          e,
          "taxes_and_fees_disclosure",
        ),
        taxesAndFeesTermsUrl: o("WAWebHatchUrl").toHttpsUrl(
          o("WAWebHatchJsonReaders").optText(e, "taxes_and_fees_terms_url"),
        ),
      };
    }
    function w(e, t, n) {
      var r = o("WAWebHatchJsonReaders").optObject(e, t);
      return r != null ? n(r) : null;
    }
    function A(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(e, t);
      if (n == null) return !1;
      if (!Array.isArray(n))
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      if (n.length === 0) return !1;
      if (!o("WAWebHatchJsonReaders").isObject(n[0]))
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return !0;
    }
    function F(e, t) {
      var n = o("WAWebHatchJsonReaders").requireText(e, t),
        r = new Date(n + "T00:00:00Z");
      if (
        !g.test(n) ||
        Number.isNaN(r.getTime()) ||
        r.toISOString().slice(0, 10) !== n
      )
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return n;
    }
    ((l.HATCH_LODGING_LIST_LIMITS = h),
      (l.HATCH_LODGING_INTEGER_RANGES = y),
      (l.decodeHatchCheckoutLodging = C),
      (l.hatchLodgingDropsSection = v));
  },
  98,
);
