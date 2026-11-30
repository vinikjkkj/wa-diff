__d(
  "AdsPaymentMethodType",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    function e(e, t) {
      switch (e) {
        case u:
          return s._(/*BTDS*/ "");
        case c:
          return s._(/*BTDS*/ "");
        case d:
          return s._(/*BTDS*/ "");
        case m:
          return s._(/*BTDS*/ "");
        case p:
          return s._(/*BTDS*/ "");
        case _:
          return s._(/*BTDS*/ "");
        case f:
          return s._(/*BTDS*/ "");
        case g:
          return s._(/*BTDS*/ "");
        case h:
          switch (t) {
            case 68:
              return s._(/*BTDS*/ "");
            case 67:
              return s._(/*BTDS*/ "");
            default:
              return null;
          }
        default:
          return null;
      }
    }
    var u = "credit_card",
      c = "paypal",
      d = "coupon",
      m = "invoiced",
      p = "direct_debit",
      _ = "stored_balance",
      f = "altpay",
      g = "mobile",
      h = "combo_card";
    ((l.getPaymentMethodLabel = e),
      (l.CREDIT_CARD = u),
      (l.PAYPAL = c),
      (l.TOKEN = d),
      (l.EXTENDED_CREDIT = m),
      (l.DIRECT_DEBIT = p),
      (l.STORED_BALANCE = _),
      (l.ALTPAY = f),
      (l.MOBILE = g));
  },
  226,
);
