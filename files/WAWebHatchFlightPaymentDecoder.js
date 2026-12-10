__d(
  "WAWebHatchFlightPaymentDecoder",
  ["WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 64;
    function s(e) {
      var t, n;
      return (t =
        (n = o("WAWebHatchJsonReaders").decodeOrNull(function () {
          return o("WAWebHatchJsonReaders").optText(
            o("WAWebHatchJsonReaders").optObject(e, "payment_selection"),
            "payment_id",
          );
        })) != null
          ? n
          : o("WAWebHatchJsonReaders").decodeOrNull(function () {
              return o("WAWebHatchJsonReaders").optText(e, "payment_id");
            })) != null
        ? t
        : "";
    }
    function u(t) {
      return o("WAWebHatchJsonReaders")
        .optList(t, "payment_options", e, c)
        .flatMap(function (e) {
          return e != null ? [e] : [];
        });
    }
    function c(e) {
      var t, n, r, a, i;
      if (!o("WAWebHatchJsonReaders").isObject(e))
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      var l = {
          paymentMethod:
            (t = o("WAWebHatchJsonReaders").optText(e, "payment_method")) !=
            null
              ? t
              : "",
          paymentId:
            (n = o("WAWebHatchJsonReaders").optText(e, "payment_id")) != null
              ? n
              : "",
          paymentMethodLabel:
            (r = o("WAWebHatchJsonReaders").optText(
              e,
              "payment_method_label",
            )) != null
              ? r
              : "",
          cardBrand:
            (a = o("WAWebHatchJsonReaders").optText(e, "card_brand")) != null
              ? a
              : "",
          cardLast4:
            (i = o("WAWebHatchJsonReaders").optText(e, "card_last4")) != null
              ? i
              : "",
        },
        s = o("WAWebHatchJsonReaders").optText(e, "payment_type"),
        u = o("WAWebHatchJsonReaders").optBool(e, "is_eligible");
      return d(l, s, u) ? l : null;
    }
    function d(e, t, n) {
      return (
        e.paymentMethod !== "" &&
        e.paymentId !== "" &&
        (t == null || t === "card") &&
        n !== !1 &&
        m(e)
      );
    }
    function m(e) {
      return (
        e.paymentMethodLabel !== "" || e.cardBrand !== "" || e.cardLast4 !== ""
      );
    }
    ((l.decodeHatchFlightPaymentId = s),
      (l.decodeHatchFlightPaymentOptions = u));
  },
  98,
);
