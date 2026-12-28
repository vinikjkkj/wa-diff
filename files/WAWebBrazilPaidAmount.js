__d(
  "WAWebBrazilPaidAmount",
  [],
  function (t, n, r, o, a, i) {
    function e(e) {
      if (e == null || typeof e != "object" || Array.isArray(e)) return null;
      var t = e.amount1000,
        n = e.currency;
      return typeof t == "number" && t > 0 && typeof n == "string" && n !== ""
        ? { amount1000: t, currency: n }
        : null;
    }
    function l(e) {
      return e != null ? { paid_amount: e } : {};
    }
    function s(e, t) {
      return (
        (e == null ? void 0 : e.amount1000) ===
          (t == null ? void 0 : t.amount1000) &&
        (e == null ? void 0 : e.currency) === (t == null ? void 0 : t.currency)
      );
    }
    ((i.readPaidAmount = e),
      (i.getPaidAmountParams = l),
      (i.isSamePaidAmount = s));
  },
  66,
);
