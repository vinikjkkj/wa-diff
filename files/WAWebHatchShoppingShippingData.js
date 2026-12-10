__d(
  "WAWebHatchShoppingShippingData",
  ["WAWebHatchJsonReaders", "WAWebHatchShoppingMoney"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = o("WAWebHatchJsonReaders").readObject(e, "shipping_returns");
      return t == null
        ? null
        : {
            freeShipping: s(t),
            fastestShippingDays: u(t, "fastest_shipping_days", 0),
            returnPolicyText: d(t, "return_policy_text"),
            notReturnable:
              o("WAWebHatchJsonReaders").readBool(t, "not_returnable") === !0,
            freeReturns:
              o("WAWebHatchJsonReaders").readBool(t, "free_returns") === !0,
            returnWindowDays: u(t, "return_window_days", 1),
            fulfillmentOptions: o("WAWebHatchJsonReaders")
              .readObjects(t, "fulfillment_options")
              .flatMap(c),
          };
    }
    function s(e) {
      var t = o("WAWebHatchJsonReaders").readObject(e, "free_shipping");
      if (t == null) return null;
      var n = o("WAWebHatchShoppingMoney").decodeMoney(
        o("WAWebHatchJsonReaders").readObject(t, "order_minimum"),
        { allowZero: !0, normalizeCurrency: !0 },
      );
      if (
        n == null &&
        o("WAWebHatchJsonReaders").readField(t, "order_minimum") !== void 0
      )
        return null;
      var r = u(t, "min_days_to_arrival", 0),
        a = u(t, "max_days_to_arrival", 0),
        i = r != null && a != null && r <= a;
      return { orderMinimum: n, minDays: i ? r : null, maxDays: i ? a : null };
    }
    function u(e, t, n) {
      var r = o("WAWebHatchJsonReaders").readInteger(e, t);
      return r != null && Number.isSafeInteger(r) && r >= n ? r : null;
    }
    function c(e) {
      var t,
        n = (function (e) {
          return e === "delivery"
            ? "delivery"
            : e === "shipping"
              ? "shipping"
              : e === "pickup" || e === "pick_up" || e === "store_pickup"
                ? "pickup"
                : null;
        })((t = d(e, "method")) == null ? void 0 : t.toLowerCase()),
        r = d(e, "arrival_text"),
        a =
          n == null
            ? null
            : o("WAWebHatchShoppingMoney").decodeMoney(
                o("WAWebHatchJsonReaders").readObject(e, "fee"),
                { allowZero: !0, normalizeCurrency: !0 },
              );
      return r != null || a != null
        ? [{ arrivalText: r, fee: a, method: n }]
        : [];
    }
    function d(e, t) {
      var n;
      return o("WAWebHatchJsonReaders").trimToNull(
        (n = o("WAWebHatchJsonReaders").readString(e, t)) != null ? n : "",
      );
    }
    l.decodeShoppingShippingReturns = e;
  },
  98,
);
