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
      m = P([].concat(u, d)),
      p = P([].concat(c, d)),
      _ = 32,
      f = new Set([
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
      g = new Set([
        "items.variant_options",
        "lodging.trip.rooms.child_ages",
        "lodging.room.bed_options",
      ]),
      h = new Set(["items.quantity"]),
      y = new Set(["card_expires_in_ms"]),
      C = new Set([
        "lodging.cancellation.refundable",
        "lodging.cancellation.free_cancellation",
      ]),
      b = new Set([
        "version",
        "flow_id",
        "checkout_id",
        "contact.country_code",
        "items.id",
        "items.total_amount",
        "items.currency",
        "items.product_url",
        "items.variant_options",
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
      ]);
    function v(e, t) {
      var n, r;
      return ((n = e.booking) == null ? void 0 : n.kind) === "opentable"
        ? S(t, "", p)
        : ((r = e.booking) == null ? void 0 : r.kind) === "hotel" ||
            o("WAWebHatchJsonReaders").readField(t, "lodging") != null
          ? S(t, "", m)
          : !1;
    }
    function S(e, t, n) {
      for (var r = [[e, t, 0]], o = r.pop(); o != null; o = r.pop()) {
        var a = R(o, n);
        if (a == null) return !0;
        for (var i of a) r.push(i);
      }
      return !1;
    }
    function R(e, t) {
      var n = e[0],
        r = e[1],
        a = e[2],
        i = a > _ ? null : L(n, r, t);
      if (i == null) return null;
      var l = [];
      for (var s of i)
        for (var u of T(s)) {
          var c = r === "" ? u : r + "." + u;
          if (u.includes(".") || !t.all.has(c)) return null;
          l.push([o("WAWebHatchJsonReaders").readField(s, u), c, a + 1]);
        }
      return l;
    }
    function L(e, t, n) {
      return (function (n) {
        return e == null
          ? []
          : n === "objects" &&
              Array.isArray(e) &&
              k(t, e, function (e) {
                return D(t, e);
              })
            ? e.filter(Boolean)
            : n === "scalars" &&
                Array.isArray(e) &&
                k(t, e, function (e) {
                  return $(t, e);
                })
              ? []
              : n === "object" && o("WAWebHatchJsonReaders").isObject(e)
                ? [e]
                : n === "scalar" && $(t, e)
                  ? []
                  : null;
      })(E(t, n));
    }
    function E(e, t) {
      return f.has(e)
        ? "objects"
        : g.has(e)
          ? "scalars"
          : e === "" || t.containers.has(e)
            ? "object"
            : "scalar";
    }
    function k(e, t, n) {
      var r;
      return (
        t.length <=
          ((r = o(
            "WAWebHatchCheckoutLodgingDecoder",
          ).HATCH_LODGING_LIST_LIMITS.get(e)) != null
            ? r
            : 1 / 0) &&
        t.every(function (t, r) {
          return t == null ? !I(e, r) : n(t);
        })
      );
    }
    function I(e, t) {
      return (
        e.startsWith("lodging.") &&
        (e !== "lodging.cancellation.penalties" || t === 0)
      );
    }
    function T(e) {
      return e != null && typeof e == "object" ? Object.keys(e) : [];
    }
    function D(e, t) {
      return t == null
        ? !0
        : o("WAWebHatchJsonReaders").isObject(t)
          ? e === "items"
            ? x(t, "name")
            : e === "totals"
              ? x(t, "display_text") && x(t, "amount")
              : e === "legal_links"
                ? x(t, "label") &&
                  r("WAWebURLUtils").isHttps(
                    o("WAWebHatchJsonReaders").readStringOrEmpty(t, "url"),
                  ) === !0
                : e === "payment_options"
                  ? x(t, "payment_method") && x(t, "payment_id")
                  : !0
          : !1;
    }
    function x(e, t) {
      return !o("WAWebHatchJsonReaders").isBlankText(
        o("WAWebHatchJsonReaders").readStringOrEmpty(e, t),
      );
    }
    function $(e, t) {
      if (t == null) return !0;
      if (h.has(e)) return typeof t == "string" || typeof t == "number";
      if (y.has(e)) return typeof t == "number";
      var n = o(
        "WAWebHatchCheckoutLodgingDecoder",
      ).HATCH_LODGING_INTEGER_RANGES.get(e);
      return n != null
        ? typeof t == "number" &&
            Number.isInteger(t) &&
            t >= n.min &&
            t <= n.max
        : C.has(e)
          ? typeof t == "boolean"
          : b.has(e)
            ? typeof t != "object"
            : e === "lodging.policies.taxes_and_fees_terms_url"
              ? typeof t == "string" &&
                (o("WAWebHatchJsonReaders").isBlankText(t) ||
                  o("WAWebHatchUrl").toHttpsUrl(t) != null)
              : typeof t == "string";
    }
    function P(e) {
      var t = new Set();
      for (var n of e)
        for (var r = n.split("."), o = 1; o < r.length; o++)
          t.add(r.slice(0, o).join("."));
      return { all: new Set([].concat(Array.from(t), e)), containers: t };
    }
    ((l.HATCH_HOTEL_CARD_KEY_PATHS = u),
      (l.HATCH_RESTAURANT_CARD_KEY_PATHS = c),
      (l.hasUnknownBookingCardKeys = v));
  },
  98,
);
