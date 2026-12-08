__d(
  "WAWebHatchApprovalLoggingCard",
  [
    "WALogger",
    "WAWebHatchBookingCard",
    "WAWebHatchFrontendGating",
    "WAWebHatchTypedReservationDrawing",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "uber",
      u = "walmart";
    function c(e, t) {
      if ((t === void 0 && (t = !1), t)) return "generic";
      var n = e.connectorOrder,
        r = e.deliveryCheckout,
        a = e.flightCheckout,
        i = e.payloadType;
      if (
        (i === "browser_checkout" || i === "stripe_link_checkout") &&
        e.browserCheckout != null
      )
        return "browser_checkout";
      if (r != null && o("WAWebHatchFrontendGating").isHatchOrderCardsEnabled())
        return r.providerId === s ? "uber_delivery" : "delivery_checkout";
      if (a != null && o("WAWebHatchFrontendGating").isHatchFlightCardEnabled())
        return "flight_booking";
      if (n != null && o("WAWebHatchFrontendGating").isHatchOrderCardsEnabled())
        return e.connectorHost === u ? "walmart_order" : "connector_order";
      if (
        o("WAWebHatchTypedReservationDrawing").canDrawHatchTypedReservation(e)
      )
        return "restaurant_booking";
      var l = o("WAWebHatchBookingCard").hatchBookingCard(e);
      return l != null
        ? l
        : i === "shopify_checkout" && e.shopifyCheckout != null
          ? "shopify_checkout"
          : "generic";
    }
    function d(e, t) {
      return babelHelpers.extends({}, e, {
        hatchUserJourneyMetadata: m(
          babelHelpers.extends({}, _(e.hatchUserJourneyMetadata), { card: t }),
        ),
      });
    }
    function m(e) {
      return JSON.stringify(
        Object.fromEntries(
          Object.keys(e)
            .sort()
            .map(function (t) {
              return [t, e[t]];
            }),
        ),
      );
    }
    function p(e) {
      return _(e);
    }
    function _(t) {
      if (t == null || t === "") return {};
      var n;
      try {
        n = JSON.parse(t);
      } catch (e) {
        n = null;
      }
      return n != null && typeof n == "object" && !Array.isArray(n)
        ? babelHelpers.extends({}, n)
        : (o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-hitl: row metadata is not a JSON object",
                ])),
            )
            .sendLogs("hatch-hitl-metadata-unreadable"),
          {});
    }
    ((l.hatchApprovalLoggingCard = c),
      (l.withHatchLoggingCard = d),
      (l.stringifyHatchHitlMetadata = m),
      (l.readHatchHitlMetadata = p));
  },
  98,
);
