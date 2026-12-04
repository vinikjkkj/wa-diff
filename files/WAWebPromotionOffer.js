__d(
  "WAWebPromotionOffer",
  [
    "WAWebInteractiveMessageType",
    "WAWebInteractiveMessagesNativeFlowName",
    "WAWebLimitedTimeOfferData",
    "WAWebMsgType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "cta_copy",
      s = "review_and_pay_v2";
    function u(e) {
      if (!d(e)) return null;
      var t = e.interactivePayload,
        n = _(t == null ? void 0 : t.buttons);
      if (n == null) return null;
      var r = y(e.caption),
        a = o("WAWebLimitedTimeOfferData").readLimitedTimeOffer(t);
      return a == null
        ? { kind: "coupon", code: n, text: r, expiryMs: null }
        : m(a, n, r);
    }
    function c(e) {
      var t,
        n,
        r =
          (t = g(
            (n = f(e == null ? void 0 : e.messageParamsJson)) == null
              ? void 0
              : n.bottom_sheet,
          )) == null
            ? void 0
            : t.in_thread_buttons_limit;
      return typeof r == "number" && Number.isFinite(r)
        ? Math.max(Math.floor(r), 1)
        : null;
    }
    function d(e) {
      var t;
      return (
        !e.fromMe &&
        e.type === o("WAWebMsgType").MSG_TYPE.INTERACTIVE &&
        e.interactiveType === r("WAWebInteractiveMessageType").NATIVE_FLOW &&
        e.isFromTemplate === !0 &&
        e.isCarouselCard !== !0 &&
        !p(e.nativeFlowName) &&
        ((t = e.interactivePayload) == null || (t = t.buttons) == null
          ? void 0
          : t.some(function (e) {
              return (e == null ? void 0 : e.name) === s;
            })) !== !0
      );
    }
    function m(e, t, n) {
      var r,
        a = e.expiryMs;
      return o("WAWebLimitedTimeOfferData").hasLimitedTimeOfferExpiryPassed(a)
        ? null
        : {
            kind: "limited_time_offer",
            code: t,
            text: (r = y(e.text)) != null ? r : n,
            expiryMs: a,
          };
    }
    function p(e) {
      return (
        e === r("WAWebInteractiveMessagesNativeFlowName").ORDER_DETAILS ||
        e === r("WAWebInteractiveMessagesNativeFlowName").PAYMENT_INFO
      );
    }
    function _(t) {
      for (var n of t != null ? t : [])
        if ((n == null ? void 0 : n.name) === e) {
          var r = f(n.buttonParamsJson),
            o = r == null ? null : h(r, "copy_code");
          if (o != null) return o;
        }
      return null;
    }
    function f(e) {
      if (e == null) return null;
      try {
        return g(JSON.parse(e));
      } catch (e) {
        return null;
      }
    }
    function g(e) {
      return e != null && typeof e == "object" && !Array.isArray(e) ? e : null;
    }
    function h(e, t) {
      var n = e[t];
      return typeof n == "string" ? y(n) : null;
    }
    function y(e) {
      return e != null && e.trim() !== "" ? e : null;
    }
    ((l.getPromotionOfferFor = u), (l.getInThreadButtonsLimit = c));
  },
  98,
);
