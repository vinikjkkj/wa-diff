__d(
  "WAWebHatchShoppingAttribution",
  ["WATimeUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Map(),
      s = new Map(),
      u = new Set([
        "browser_checkout",
        "shopify_checkout",
        "stripe_link_checkout",
      ]);
    function c(t) {
      var n = t.museConversationId,
        r = t.presentationId,
        a = f(r),
        i = f(n);
      a != null &&
        i != null &&
        e.set(i, {
          presentationId: a,
          boughtAtMs: o("WATimeUtils").unixTimeMs(),
        });
    }
    function d(e) {
      return u.has(e);
    }
    function m(e) {
      var t = e.approvalId,
        n = e.museConversationId,
        r = e.requestedAtMs;
      s.has(t) || s.set(t, p({ requestedAtMs: r, museConversationId: n }));
    }
    function p(t) {
      var n = t.museConversationId,
        r = t.requestedAtMs,
        o = e.get(n);
      return o == null || !Number.isSafeInteger(r) || r <= o.boughtAtMs
        ? "none"
        : (e.delete(n), o.presentationId);
    }
    function _(e) {
      var t;
      return (t = s.get(e)) != null ? t : "none";
    }
    function f(e) {
      var t = e == null ? void 0 : e.trim();
      return t != null && t !== "" ? t : null;
    }
    ((l.rememberShoppingBuyPresentationId = c),
      (l.isShoppingCheckoutPayloadType = d),
      (l.bindShoppingCheckoutPresentation = m),
      (l.resolveCheckoutPresentationId = _));
  },
  98,
);
