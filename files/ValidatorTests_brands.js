__d(
  "ValidatorTests.brands",
  ["CreditCardTypeEnum"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "CONFIRMED",
      s = "SUSPENDED",
      u = "CLIENT_RESPONSE_PENDING",
      c = "AGENCY_RESPONSE_PENDING";
    function d(e) {
      return {
        isValid: Object.prototype.hasOwnProperty.call(
          r("CreditCardTypeEnum"),
          e,
        ),
        text: "credit card type " + e + " does not exist.",
      };
    }
    function m(e) {
      return {
        isValid: new Date().getFullYear() <= e,
        text: "card has already expired",
      };
    }
    function p(e) {
      return { isValid: e >= 1 && e <= 12, text: "invalid month" };
    }
    function _(t) {
      var n = t === e || t === s || t === u || t === c;
      return {
        isValid: n,
        text: "must be an access status of CONFIRMED, SUSPENDED, CLIENT_RESPONSE_PENDING, or AGENCY_RESPONSE_PENDING",
      };
    }
    ((l.isValidCreditCardType = d),
      (l.isValidCreditCardExpirationYear = m),
      (l.isValidCreditCardMonth = p),
      (l.isValidAccessStatus = _));
  },
  98,
);
