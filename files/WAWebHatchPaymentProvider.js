__d(
  "WAWebHatchPaymentProvider",
  ["WAWebHatchCheckoutWalletGroups"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n,
        r,
        a = ((t = e.paymentProvider) != null ? t : "").trim(),
        i = o("WAWebHatchCheckoutWalletGroups").fundingOptionId(e),
        l =
          a !== ""
            ? a
            : (n =
                  (r = e.paymentOptions.find(function (e) {
                    return e.paymentId === i;
                  })) == null
                    ? void 0
                    : r.paymentMethod) != null
              ? n
              : "";
      return l.toLowerCase();
    }
    function s(t) {
      var n = e(t);
      return n === "shop_pay"
        ? "shop_pay"
        : n === "paypal"
          ? "paypal"
          : n === "stripe_link" || (n === "" && t.paymentOptions.length === 0)
            ? "link"
            : "other";
    }
    ((l.hatchPaymentProvider = e), (l.hatchPaymentRail = s));
  },
  98,
);
