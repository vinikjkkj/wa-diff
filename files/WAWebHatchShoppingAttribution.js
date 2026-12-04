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
      var n = t.presentationId,
        r = t.threadId,
        a = f(n),
        i = f(r);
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
        n = e.requestedAtMs,
        r = e.threadId;
      s.has(t) || s.set(t, p({ requestedAtMs: n, threadId: r }));
    }
    function p(t) {
      var n = t.requestedAtMs,
        r = t.threadId,
        o = e.get(r);
      return o == null || !Number.isSafeInteger(n) || n <= o.boughtAtMs
        ? "none"
        : (e.delete(r), o.presentationId);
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
