__d(
  "WAWebHatchFlightLinkPayment",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "stripe_link";
    function l(t) {
      return u(t) === e;
    }
    function s(t) {
      var n = u(t);
      return n === "" || n === e;
    }
    function u(e) {
      return (e != null ? e : "").trim().toLowerCase();
    }
    ((i.isHatchFlightStripeLink = l), (i.isHatchFlightLinkPayment = s));
  },
  66,
);
