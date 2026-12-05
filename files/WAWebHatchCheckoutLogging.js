__d(
  "WAWebHatchCheckoutLogging",
  [
    "WAWebHatchBookingCard",
    "WAWebHatchCheckoutAmountMetadata",
    "WAWebHatchShoppingAttribution",
    "WAWebHatchShoppingLogging",
    "WAWebWamEnumFeatureEntryPoint",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = /^[A-Za-z]{3}$/;
    function s(e) {
      return o("WAWebHatchShoppingAttribution").isShoppingCheckoutPayloadType(
        e.payloadType,
      );
    }
    function u(e) {
      if (!s(e)) return {};
      var t = c(e);
      return {
        approvalId: e.approvalId,
        featureEntryPoint: o("WAWebWamEnumFeatureEntryPoint")
          .FEATURE_ENTRY_POINT.CHAT,
        hatchUserJourneyMetadata: JSON.stringify(t),
        hitlTypes: e.rawPayloadType,
      };
    }
    function c(e) {
      var t = m(e),
        n = t.amount,
        r = t.currency,
        a = o("WAWebHatchBookingCard").hatchBookingCard(e);
      return babelHelpers.extends(
        {
          amount_type:
            e.payloadType === "shopify_checkout" ? "order_total" : "max_total",
          approval_id: e.approvalId,
          checkout_amount: o(
            "WAWebHatchCheckoutAmountMetadata",
          ).checkoutAmountMetadata(n),
          checkout_currency: d(r),
          checkout_provider: p(e),
          presentation_id: o(
            "WAWebHatchShoppingLogging",
          ).resolveCheckoutPresentationId(e.approvalId),
        },
        a != null ? { card: a } : {},
      );
    }
    function d(t) {
      var n = t == null ? void 0 : t.trim();
      return n != null && e.test(n) ? n.toUpperCase() : "unknown";
    }
    function m(e) {
      var t, n;
      if (e.payloadType === "shopify_checkout") {
        var r,
          o = e.shopifyCheckout,
          a =
            o == null
              ? void 0
              : o.totals.find(function (e) {
                  return e.type === "total";
                });
        return {
          amount:
            (r = a == null ? void 0 : a.amount) != null
              ? r
              : o == null
                ? void 0
                : o.amount,
          currency:
            a != null && a.currency.trim() !== ""
              ? a.currency
              : o == null
                ? void 0
                : o.currency,
        };
      }
      return {
        amount: (t = e.browserCheckout) == null ? void 0 : t.amount,
        currency: (n = e.browserCheckout) == null ? void 0 : n.currency,
      };
    }
    function p(e) {
      var t,
        n = (t = e.checkoutProvider) == null ? void 0 : t.trim();
      return n != null && n !== ""
        ? n
        : e.payloadType === "shopify_checkout"
          ? "unknown"
          : "muse_checkout";
    }
    ((l.isHatchCheckoutApproval = s),
      (l.getCheckoutApprovalLoggingContext = u),
      (l.parseCheckoutAmountForLogging = o(
        "WAWebHatchCheckoutAmountMetadata",
      ).parseCheckoutAmountForLogging),
      (l.normalizeCheckoutCurrency = d));
  },
  98,
);
