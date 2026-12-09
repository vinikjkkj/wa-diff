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
      var n;
      if ((t === void 0 && (t = !1), t)) return "generic";
      var r = e.connectorOrder,
        a = e.deliveryCheckout,
        i = e.flightCheckout,
        l = e.payloadType;
      if (
        (l === "browser_checkout" || l === "stripe_link_checkout") &&
        e.browserCheckout != null
      )
        return "browser_checkout";
      if (a != null && o("WAWebHatchFrontendGating").isHatchOrderCardsEnabled())
        return a.providerId === s ? "uber_delivery" : "delivery_checkout";
      if (i != null && o("WAWebHatchFrontendGating").isHatchFlightCardEnabled())
        return "flight_booking";
      if (r != null && o("WAWebHatchFrontendGating").isHatchOrderCardsEnabled())
        return e.connectorHost === u ? "walmart_order" : "connector_order";
      if (
        o("WAWebHatchTypedReservationDrawing").canDrawHatchTypedReservation(e)
      )
        return "restaurant_booking";
      var c =
        (n = d(e)) != null ? n : o("WAWebHatchBookingCard").hatchBookingCard(e);
      return c != null
        ? c
        : l === "shopify_checkout" && e.shopifyCheckout != null
          ? "shopify_checkout"
          : "generic";
    }
    function d(e) {
      return e.purchasePreapproval != null &&
        o("WAWebHatchFrontendGating").isHatchPurchasePreapprovalCardEnabled()
        ? "purchase_preapproval"
        : null;
    }
    function m(e, t) {
      return babelHelpers.extends({}, e, {
        hatchUserJourneyMetadata: p(
          babelHelpers.extends({}, f(e.hatchUserJourneyMetadata), { card: t }),
        ),
      });
    }
    function p(e) {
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
    function _(e) {
      return f(e);
    }
    function f(t) {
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
      (l.withHatchLoggingCard = m),
      (l.stringifyHatchHitlMetadata = p),
      (l.readHatchHitlMetadata = _));
  },
  98,
);
