__d(
  "WAWebHatchShoppingMoney",
  ["WALogger", "WAWebCurrencyUtils", "WAWebHatchJsonReaders", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e, t) {
      var n = c(e);
      if (n == null || e == null) return null;
      var r = t != null && t.currency === e.currency && t.amount > e.amount,
        o = r ? c(t) : null,
        a = o !== n ? o : null,
        i =
          a != null && t != null
            ? Math.round(((t.amount - e.amount) / t.amount) * 100)
            : 0;
      return {
        current: n,
        original: i > 0 ? a : null,
        discountPercent: i > 0 ? i : null,
      };
    }
    function u(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.normalizeCurrency,
        a = r === void 0 ? !1 : r,
        i = o("WAWebHatchJsonReaders").readInteger(e, "amount"),
        l = o("WAWebHatchJsonReaders").readString(e, "currency"),
        s = a ? (l == null ? void 0 : l.toUpperCase()) : l;
      return i == null || s == null
        ? null
        : [
              Number.isSafeInteger(i),
              i > 0,
              o("WAWebCurrencyUtils").isSupportedCurrency(s),
            ].every(Boolean)
          ? { amount: i, currency: s }
          : null;
    }
    function c(t) {
      if (
        t == null ||
        !Number.isSafeInteger(t.amount) ||
        t.amount <= 0 ||
        !o("WAWebCurrencyUtils").isSupportedCurrency(t.currency)
      )
        return null;
      try {
        var n = new Intl.NumberFormat("en", {
          style: "currency",
          currency: t.currency,
        }).resolvedOptions().maximumFractionDigits;
        if (n == null) return null;
        var a = o("WAWebCurrencyUtils").formatAmount({
            amount: t.amount / Math.pow(10, n),
            currency: t.currency,
          }),
          i = o("WAWebCurrencyUtils").formatAmount({
            amount: 0,
            currency: t.currency,
          });
        return a === i ? null : a;
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-shopping: price formatting failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("hatch-shopping-price-formatting-failed"),
          null
        );
      }
    }
    ((l.getShoppingPrice = s), (l.decodeMoney = u), (l.formatMoney = c));
  },
  98,
);
