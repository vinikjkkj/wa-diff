__d(
  "WAWebHatchBookingFieldCheck",
  [
    "WAWebHatchCheckoutLodgingDecoder",
    "WAWebHatchJsonReaders",
    "WAWebHatchUrl",
    "WAWebURLUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [
        "payment_id",
        "payment_method_label",
        "card_brand",
        "card_last4",
        "card_expires_in_ms",
        "payment_selection.payment_method",
        "payment_selection.payment_type",
        "payment_selection.payment_id",
        "payment_options.payment_method",
        "payment_options.payment_type",
        "payment_options.payment_id",
        "payment_options.payment_method_label",
        "payment_options.card_brand",
        "payment_options.card_last4",
        "payment_options.balance.amount",
        "payment_options.balance.currency",
      ],
      s = [
        "version",
        "merchant.name",
        "merchant.url",
        "totals.type",
        "totals.display_text",
        "totals.amount",
        "totals.currency",
        "amount",
        "currency",
        "legal_links.role",
        "legal_links.label",
        "legal_links.url",
      ],
      u = [].concat(s, e, [
        "flow_id",
        "checkout_id",
        "contact.display_name",
        "contact.email",
        "contact.phone_number",
        "contact.country_code",
        "items.id",
        "items.name",
        "items.quantity",
        "items.unit_amount",
        "items.total_amount",
        "items.currency",
        "items.image_url",
        "items.product_url",
        "items.variant_options",
        "lodging.property_name",
        "lodging.location",
        "lodging.trip.check_in",
        "lodging.trip.check_out",
        "lodging.trip.rooms.adults",
        "lodging.trip.rooms.child_ages",
        "lodging.room.name",
        "lodging.room.bed_options",
        "lodging.room.max_guests",
        "lodging.cancellation.refundable",
        "lodging.cancellation.free_cancellation",
        "lodging.cancellation.free_cancellation_until",
        "lodging.cancellation.policy_text",
        "lodging.cancellation.description",
        "lodging.cancellation.penalties.starts_at",
        "lodging.cancellation.penalties.ends_at",
        "lodging.cancellation.penalties.percent_of_stay",
        "lodging.cancellation.penalties.nights",
        "lodging.cancellation.penalties.amount.amount",
        "lodging.cancellation.penalties.amount.currency",
        "lodging.price.nightly_base_rates.stay_date",
        "lodging.price.nightly_base_rates.amount",
        "lodging.price.nightly_base_rates.currency",
        "lodging.price.fees.fee_type",
        "lodging.price.fees.label",
        "lodging.price.fees.amount",
        "lodging.price.fees.currency",
        "lodging.price.fees.collected",
        "lodging.payment.due_at_property.amount",
        "lodging.payment.due_at_property.currency",
        "lodging.payment.installments.label",
        "lodging.payment.installments.due_date",
        "lodging.payment.installments.amount",
        "lodging.payment.installments.currency",
        "lodging.policies.taxes_and_fees_title",
        "lodging.policies.taxes_and_fees_disclosure",
        "lodging.policies.taxes_and_fees_terms_url",
      ]),
      c = [].concat(s, e, [
        "items.name",
        "items.image_url",
        "items.variant_options",
      ]),
      d = ["checkout_provider"],
      m = 32,
      p = 32,
      _ = new Set([
        "items",
        "totals",
        "legal_links",
        "payment_options",
        "lodging.trip.rooms",
        "lodging.cancellation.penalties",
        "lodging.price.nightly_base_rates",
        "lodging.price.fees",
        "lodging.payment.installments",
      ]),
      f = new Set([
        "items.variant_options",
        "lodging.trip.rooms.child_ages",
        "lodging.room.bed_options",
      ]),
      g = new Set(["items.quantity"]),
      h = new Set(["card_expires_in_ms"]),
      y = new Set([
        "lodging.cancellation.refundable",
        "lodging.cancellation.free_cancellation",
      ]),
      C = new Set([
        "version",
        "flow_id",
        "checkout_id",
        "contact.country_code",
        "items.id",
        "items.product_url",
        "payment_selection.payment_method",
        "payment_selection.payment_type",
        "payment_options.payment_type",
        "payment_options.balance.amount",
        "payment_options.balance.currency",
        "lodging.price.fees.fee_type",
        "lodging.cancellation.penalties.starts_at",
        "lodging.cancellation.penalties.ends_at",
        "lodging.cancellation.penalties.percent_of_stay",
        "lodging.cancellation.penalties.nights",
        "lodging.cancellation.penalties.amount.amount",
        "lodging.cancellation.penalties.amount.currency",
      ]),
      b = babelHelpers.extends(
        {},
        N(
          [].concat(u, d),
          C,
          new Map(
            [].concat(
              Array.from(
                o("WAWebHatchCheckoutLodgingDecoder").HATCH_LODGING_LIST_LIMITS,
              ),
              [["items.variant_options", m]],
            ),
          ),
        ),
        { textOnlyTotals: new Set(["earlier_booking"]) },
      ),
      v = N(
        [].concat(c, d),
        C,
        o("WAWebHatchCheckoutLodgingDecoder").HATCH_LODGING_LIST_LIMITS,
      );
    function S(e, t) {
      var n, r;
      return ((n = e.booking) == null ? void 0 : n.kind) === "opentable"
        ? R(t, "", v)
        : ((r = e.booking) == null ? void 0 : r.kind) === "hotel" ||
            o("WAWebHatchJsonReaders").readField(t, "lodging") != null
          ? R(t, "", b)
          : !1;
    }
    function R(e, t, n) {
      for (var r = [[e, t, 0]], o = r.pop(); o != null; o = r.pop()) {
        var a = L(o, n);
        if (a == null) return !0;
        for (var i of a) r.push(i);
      }
      return !1;
    }
    function L(e, t) {
      var n = e[0],
        r = e[1],
        a = e[2],
        i = a > p ? null : E(n, r, t);
      if (i == null) return null;
      var l = [];
      for (var s of i)
        for (var u of D(s)) {
          var c = r === "" ? u : r + "." + u;
          if (u.includes(".") || !t.all.has(c)) return null;
          l.push([o("WAWebHatchJsonReaders").readField(s, u), c, a + 1]);
        }
      return l;
    }
    function E(e, t, n) {
      return (function (r) {
        return e == null
          ? []
          : r === "objects" &&
              Array.isArray(e) &&
              I(t, e, n, function (e) {
                return x(t, e, n);
              })
            ? e.filter(Boolean)
            : r === "scalars" &&
                Array.isArray(e) &&
                I(t, e, n, function (e) {
                  return P(t, e, n);
                })
              ? []
              : r === "object" && o("WAWebHatchJsonReaders").isObject(e)
                ? [e]
                : r === "scalar" && P(t, e, n)
                  ? []
                  : null;
      })(k(t, n));
    }
    function k(e, t) {
      return _.has(e)
        ? "objects"
        : f.has(e)
          ? "scalars"
          : e === "" || t.containers.has(e)
            ? "object"
            : "scalar";
    }
    function I(e, t, n, r) {
      var o;
      return (
        t.length <= ((o = n.listLimits.get(e)) != null ? o : 1 / 0) &&
        t.every(function (t, n) {
          return t == null ? !T(e, n) : r(t);
        })
      );
    }
    function T(e, t) {
      return (
        e.startsWith("lodging.") &&
        (e !== "lodging.cancellation.penalties" || t === 0)
      );
    }
    function D(e) {
      return e != null && typeof e == "object" ? Object.keys(e) : [];
    }
    function x(e, t, n) {
      return t == null
        ? !0
        : o("WAWebHatchJsonReaders").isObject(t)
          ? e === "items"
            ? $(t, "name")
            : e === "totals"
              ? $(t, "display_text") &&
                ($(t, "amount") ||
                  n.textOnlyTotals.has(
                    o("WAWebHatchJsonReaders")
                      .readStringOrEmpty(t, "type")
                      .trim()
                      .toLowerCase(),
                  ))
              : e === "legal_links"
                ? $(t, "label") &&
                  r("WAWebURLUtils").isHttps(
                    o("WAWebHatchJsonReaders").readStringOrEmpty(t, "url"),
                  ) === !0
                : e === "payment_options"
                  ? $(t, "payment_method") && $(t, "payment_id")
                  : !0
          : !1;
    }
    function $(e, t) {
      return !o("WAWebHatchJsonReaders").isBlankText(
        o("WAWebHatchJsonReaders").readStringOrEmpty(e, t),
      );
    }
    function P(e, t, n) {
      if (t == null) return !0;
      if (g.has(e)) return typeof t == "string" || typeof t == "number";
      if (h.has(e)) return typeof t == "number";
      var r = o(
        "WAWebHatchCheckoutLodgingDecoder",
      ).HATCH_LODGING_INTEGER_RANGES.get(e);
      return r != null
        ? typeof t == "number" &&
            Number.isInteger(t) &&
            t >= r.min &&
            t <= r.max
        : y.has(e)
          ? typeof t == "boolean"
          : n.unread.has(e)
            ? typeof t != "object"
            : e === "lodging.policies.taxes_and_fees_terms_url"
              ? typeof t == "string" &&
                (o("WAWebHatchJsonReaders").isBlankText(t) ||
                  o("WAWebHatchUrl").toHttpsUrl(t) != null)
              : typeof t == "string";
    }
    function N(e, t, n) {
      var r = new Set();
      for (var o of e)
        for (var a = o.split("."), i = 1; i < a.length; i++)
          r.add(a.slice(0, i).join("."));
      return {
        all: new Set([].concat(Array.from(r), e)),
        containers: r,
        unread: t,
        listLimits: n,
        textOnlyTotals: new Set(),
      };
    }
    ((l.HATCH_HOTEL_CARD_KEY_PATHS = u),
      (l.HATCH_RESTAURANT_CARD_KEY_PATHS = c),
      (l.HATCH_BOOKING_TERMS_LIMIT = m),
      (l.hasUnknownBookingCardKeys = S));
  },
  98,
);
