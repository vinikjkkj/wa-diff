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
      var n = babelHelpers.extends({}, p(e), {
        approval_id: e.approvalId,
        browser_surface: t,
        card: o("WAWebHatchApprovalLoggingCard").hatchApprovalLoggingCard(e),
      });
      return (
        e.denyOnlyReason != null && (n.fallback_reason = e.denyOnlyReason),
        e.denyOnlyKey != null && (n.deny_only_key = e.denyOnlyKey),
        n
      );
    }
    function p(e) {
      return s(e) ? f(e) : e.payloadType === "purchase_preapproval" ? _(e) : {};
    }
    function _(e) {
      var t,
        n,
        r,
        a = e.purchasePreapprovalCap;
      return {
        checkout_amount:
          (t = o("WAWebHatchHitlLoggingValues").hitlMoney(
            a == null ? void 0 : a.value,
            a == null ? void 0 : a.currency,
          )) != null
            ? t
            : "unknown",
        checkout_currency:
          (n = o("WAWebHatchHitlLoggingValues").hitlCurrency(
            a == null ? void 0 : a.currency,
          )) != null
            ? n
            : "unknown",
        checkout_provider:
          (r = o("WAWebHatchHitlLoggingValues").hitlCheckoutProvider(
            e.checkoutProvider,
          )) != null
            ? r
            : "unknown",
      };
    }
    function f(e) {
      var t,
        n,
        r = h(e),
        a = r.amount,
        i = r.currency,
        l = o("WAWebHatchHitlLoggingValues").hitlPaymentMethod(y(e));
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
          checkout_provider: C(e),
          presentation_id: o(
            "WAWebHatchShoppingLogging",
          ).resolveCheckoutPresentationId(e.approvalId),
        },
        l != null ? { payment_method: l } : {},
      );
    }
    function g(t) {
      var n = t == null ? void 0 : t.trim();
      return n != null && e.test(n) ? n.toUpperCase() : "unknown";
    }
    function h(e) {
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
    function y(e) {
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
    function C(e) {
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
      (l.normalizeCheckoutCurrency = g));
  },
  98,
);
