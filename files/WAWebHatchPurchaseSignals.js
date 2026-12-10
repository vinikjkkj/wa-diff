__d(
  "WAWebHatchPurchaseSignals",
  ["WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set([
        "browser_checkout",
        "delivery_checkout",
        "flight_checkout",
        "purchase_preapproval",
        "reservation_checkout",
        "shopify_checkout",
        "stripe_link_checkout",
        "car_rental_reservation",
        "purchase_confirmation",
      ]),
      s = new Set([
        "walmart",
        "gopuff",
        "instacart",
        "doordash",
        "grubhub",
        "starbucks",
        "target",
        "uber",
        "robinhood",
        "klook",
        "opentable",
        "expedia",
        "duffel",
        "shop_pay",
        "stripe",
        "stripe_link",
        "printify",
      ]),
      u = ["uber"],
      c = [
        "purchase_preapproval",
        "payment_setup",
        "payment_provider",
        "total_promo_caption",
      ],
      d = ["payment_revision", "checkout_provider"],
      m = ["payment_selection", "payment_options"];
    function p(t) {
      var n = o("WAWebHatchJsonReaders").readField(t, "display"),
        r = o("WAWebHatchJsonReaders").readField(t, "payload"),
        a = o("WAWebHatchJsonReaders").readStringOrEmpty(r, "type"),
        i = a === "connector";
      return (
        e.has(a) ||
        (i &&
          (o("WAWebHatchJsonReaders").readField(
            r,
            "connector_checkout_payload",
          ) != null ||
            _(
              o("WAWebHatchJsonReaders").readObject(r, "connector_payload"),
            ))) ||
        h(t, n, r)
      );
    }
    function _(e) {
      return [o("WAWebHatchJsonReaders").readStringOrEmpty(e, "host")]
        .concat(
          o("WAWebHatchJsonReaders")
            .readStringOrEmpty(e, "policy_subject")
            .split("."),
        )
        .some(f);
    }
    function f(e) {
      var t = g(e);
      return (
        s.has(t) ||
        u.some(function (e) {
          return t.startsWith(e + "_");
        })
      );
    }
    function g(e) {
      var t = e.trim().toLowerCase().replaceAll("-", "_");
      return t.endsWith("_mcp") ? t.slice(0, -4) : t;
    }
    function h(e, t, n) {
      var r =
        n != null && typeof n == "object" && !Array.isArray(n)
          ? Object.values(n)
          : [];
      return (
        c.some(function (e) {
          return o("WAWebHatchJsonReaders").readField(t, e) != null;
        }) ||
        d.some(function (t) {
          return o("WAWebHatchJsonReaders").readField(e, t) != null;
        }) ||
        m.some(function (t) {
          return o("WAWebHatchJsonReaders").readField(e, t) != null;
        }) ||
        r.some(function (e) {
          return m.some(function (t) {
            return o("WAWebHatchJsonReaders").readField(e, t) != null;
          });
        })
      );
    }
    l.isHatchPurchaseRecord = p;
  },
  98,
);
