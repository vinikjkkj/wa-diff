__d(
  "WAWebHatchShoppingActions",
  ["WAWebHatchShoppingApi", "WAWebHatchShoppingData"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.fence,
        n = e.intent,
        r = e.settling,
        a = r === void 0 ? !1 : r,
        i = n.seed,
        l =
          !a &&
          !i.unavailable &&
          t.isAccountCurrent() &&
          o("WAWebHatchShoppingApi").isShoppingIntentSessionValid(t),
        u =
          l &&
          o("WAWebHatchShoppingApi").getShoppingIntentAvailable(
            babelHelpers.extends({}, n, { type: "add" }),
          ),
        c =
          l &&
          o("WAWebHatchShoppingApi").getShoppingIntentAvailable(
            babelHelpers.extends({}, n, { type: "buy" }),
          ),
        d = (function (e) {
          return c ? "buy" : u ? "add" : s(i);
        })(!0);
      return { primaryAction: d, canSend: c || u, showWebsite: !0 };
    }
    function s(e) {
      if (e.provider != null) {
        var t;
        return ((t = e.connector) == null ? void 0 : t.productDetails) === !0 &&
          e.productType === "browser" &&
          e.primaryAction === "add_to_cart" &&
          o("WAWebHatchShoppingData").isShoppingId(e.productId, 160)
          ? "add"
          : null;
      }
      return e.primaryAction != null
        ? null
        : (e.productType === "catalog" &&
              o("WAWebHatchShoppingData").isShoppingId(e.productId, 160)) ||
            (e.productType === "browser" && e.product.productUrl != null)
          ? "buy"
          : null;
    }
    l.getShoppingPdpActionConfig = e;
  },
  98,
);
