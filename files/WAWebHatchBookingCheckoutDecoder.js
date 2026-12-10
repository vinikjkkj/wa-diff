__d(
  "WAWebHatchBookingCheckoutDecoder",
  [
    "WALogger",
    "WAWebHatchBookingFieldCheck",
    "WAWebHatchCheckoutLodgingDecoder",
    "WAWebHatchJsonReaders",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = ["bookingPayload"],
      u = "opentable",
      c = "total";
    function d(t) {
      var n = t.bookingPayload,
        r = babelHelpers.objectWithoutPropertiesLoose(t, s);
      if (n == null) return t;
      var a = n.checkoutProvider,
        i = n.rawCheckout,
        l = m(r, i, a),
        u = r;
      (l == null ? void 0 : l.kind) === "hotel"
        ? (u = babelHelpers.extends(
            {},
            r,
            {
              booking: l,
              stayTotals: p(o("WAWebHatchJsonReaders").readArray(i, "totals")),
            },
            _(o("WAWebHatchJsonReaders").readArray(i, "items")),
            { checkoutProvider: a.trim() },
          ))
        : l != null && (u = babelHelpers.extends({}, r, { booking: l }));
      var c = o("WAWebHatchJsonReaders").readField(i, "lodging");
      return (
        (o("WAWebHatchBookingFieldCheck").hasUnknownBookingCardKeys(u, i) ||
          (c != null &&
            o("WAWebHatchCheckoutLodgingDecoder").hatchLodgingDropsSection(
              c,
            ))) &&
          (o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-approval: booking payload has keys its card cannot show",
              ])),
          ),
          (u = babelHelpers.extends({}, u, { hasUnknownBookingCardKeys: !0 }))),
        u
      );
    }
    function m(e, t, n) {
      var r = o("WAWebHatchCheckoutLodgingDecoder").decodeHatchCheckoutLodging(
        o("WAWebHatchJsonReaders").readField(t, "lodging"),
      );
      return r != null
        ? { kind: "hotel", lodging: r }
        : g(e, o("WAWebHatchJsonReaders").readArray(t, "totals"), n)
          ? { kind: "opentable" }
          : null;
    }
    function p(e) {
      return (e != null ? e : []).flatMap(function (e) {
        var t = o("WAWebHatchJsonReaders").readStringOrEmpty(e, "display_text");
        return o("WAWebHatchJsonReaders").isBlankText(t)
          ? []
          : [
              {
                displayText: t,
                amount: o("WAWebHatchJsonReaders").readStringOrEmpty(
                  e,
                  "amount",
                ),
                currency: o("WAWebHatchJsonReaders").readStringOrEmpty(
                  e,
                  "currency",
                ),
                type: o("WAWebHatchJsonReaders")
                  .readStringOrEmpty(e, "type")
                  .trim()
                  .toLowerCase(),
              },
            ];
      });
    }
    function _(e) {
      var t = (e != null ? e : []).flatMap(function (e) {
        var t = o("WAWebHatchJsonReaders").readStringOrEmpty(e, "name").trim(),
          n = f(o("WAWebHatchJsonReaders").readArray(e, "variant_options"));
        return t === "" || n.length === 0 ? [] : [{ title: t, terms: n }];
      });
      return t.length === 0 ? {} : { bookingTerms: t };
    }
    function f(e) {
      return e == null ||
        e.length > o("WAWebHatchBookingFieldCheck").HATCH_BOOKING_TERMS_LIMIT
        ? []
        : e.flatMap(function (e) {
            return typeof e == "string" &&
              !o("WAWebHatchJsonReaders").isBlankText(e)
              ? [e.trim()]
              : [];
          });
    }
    function g(e, t, n) {
      var r = (t != null ? t : [])
          .map(function (e) {
            return {
              type: o("WAWebHatchJsonReaders")
                .readStringOrEmpty(e, "type")
                .trim()
                .toLowerCase(),
              displayText: o("WAWebHatchJsonReaders")
                .readStringOrEmpty(e, "display_text")
                .trim(),
              amount: o("WAWebHatchJsonReaders")
                .readStringOrEmpty(e, "amount")
                .trim(),
            };
          })
          .filter(function (e) {
            return e.displayText !== "";
          }),
        a = r.at(-1);
      if (
        a == null ||
        a.type !== c ||
        n.trim().toLowerCase() !== u ||
        e.items.length !== 1
      )
        return !1;
      var i = e.amount;
      return (
        a.amount !== "" &&
        r.filter(function (e) {
          return e.type === c;
        }).length === 1 &&
        (o("WAWebHatchJsonReaders").isBlankText(i) || i.trim() === a.amount)
      );
    }
    l.decodeHatchBookingCheckout = d;
  },
  98,
);
