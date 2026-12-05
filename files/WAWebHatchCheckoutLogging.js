__d(
  "WAWebHatchCheckoutLogging",
  [
    "WAWebHatchApprovalLoggingCard",
    "WAWebHatchCheckoutAmountMetadata",
    "WAWebHatchHitlLoggingValues",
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
    function u(e, t) {
      var n;
      return (
        t === void 0 && (t = "card"),
        {
          approvalId: e.approvalId,
          featureEntryPoint: o("WAWebWamEnumFeatureEntryPoint")
            .FEATURE_ENTRY_POINT.CHAT,
          hatchUserJourneyMetadata: d(m(e, t)),
          hitlTypes:
            (n = o("WAWebHatchHitlLoggingValues").hitlPlainToken(
              e.rawPayloadType,
            )) != null
              ? n
              : "unknown",
        }
      );
    }
    function c(e) {
      return u(e);
    }
    function d(e) {
      return JSON.stringify(e, Object.keys(e).sort());
    }
    function m(e, t) {
      var n = s(e) ? p(e) : {};
      return babelHelpers.extends({}, n, {
        approval_id: e.approvalId,
        browser_surface: t,
        card: o("WAWebHatchApprovalLoggingCard").hatchApprovalLoggingCard(e),
      });
    }
    function p(e) {
      var t,
        n,
        r = f(e),
        a = r.amount,
        i = r.currency,
        l = o("WAWebHatchHitlLoggingValues").hitlPaymentMethod(g(e));
      return babelHelpers.extends(
        {
          amount_type:
            e.payloadType === "shopify_checkout" ? "order_total" : "max_total",
          checkout_amount:
            (t = o("WAWebHatchHitlLoggingValues").hitlMoney(a, i)) != null
              ? t
              : "unknown",
          checkout_currency:
            (n = o("WAWebHatchHitlLoggingValues").hitlCurrency(i)) != null
              ? n
              : "unknown",
          checkout_provider: h(e),
          presentation_id: o(
            "WAWebHatchShoppingLogging",
          ).resolveCheckoutPresentationId(e.approvalId),
        },
        l != null ? { payment_method: l } : {},
      );
    }
    function _(t) {
      var n = t == null ? void 0 : t.trim();
      return n != null && e.test(n) ? n.toUpperCase() : "unknown";
    }
    function f(e) {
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
    function g(e) {
      var t,
        n,
        r = (t = e.shopifyCheckout) != null ? t : e.browserCheckout;
      return r == null || r.paymentId === ""
        ? null
        : (n = r.paymentOptions.find(function (e) {
              return e.paymentId === r.paymentId;
            })) == null
          ? void 0
          : n.paymentMethod;
    }
    function h(e) {
      var t = o("WAWebHatchHitlLoggingValues").hitlCheckoutProvider(
        e.checkoutProvider,
      );
      return t != null
        ? t
        : e.payloadType === "shopify_checkout"
          ? "unknown"
          : "muse_checkout";
    }
    ((l.isHatchCheckoutApproval = s),
      (l.getHatchApprovalLoggingContext = u),
      (l.getCheckoutApprovalLoggingContext = c),
      (l.parseCheckoutAmountForLogging = o(
        "WAWebHatchCheckoutAmountMetadata",
      ).parseCheckoutAmountForLogging),
      (l.normalizeCheckoutCurrency = _));
  },
  98,
);
