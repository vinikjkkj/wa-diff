__d(
  "WAWebHatchPaymentPage",
  ["WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = /^[A-Za-z0-9_-]{1,128}$/,
      s = new Set([
        "online-pay.kakaopay.com",
        "online-payment.kakaopay.com",
        "sandbox-online-payment.kakaopay.com",
      ]);
    function u(t) {
      return e.test(t);
    }
    function c(e) {
      var t = o("WAWebHatchJsonReaders").readString(e, "ref"),
        n = d(o("WAWebHatchJsonReaders").readString(e, "url"));
      return t != null && u(t) && n != null ? { ref: t, url: n } : null;
    }
    function d(e) {
      var t;
      try {
        t = new URL(e != null ? e : "");
      } catch (e) {
        return null;
      }
      var n =
        t.protocol === "https:" &&
        t.username === "" &&
        t.password === "" &&
        t.port === "";
      return n && s.has(t.hostname) ? t.href : null;
    }
    ((l.isHatchPaymentVerificationId = u), (l.toHatchPaymentPage = c));
  },
  98,
);
