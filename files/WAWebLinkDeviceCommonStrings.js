__d(
  "WAWebLinkDeviceCommonStrings",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e() {
      return s._(/*BTDS*/ "");
    }
    e.displayName = e.name + " [from " + i.id + "]";
    function u(e) {
      return s._(/*BTDS*/ "", [s._param("resend_sms", e)]);
    }
    ((u.displayName = u.name + " [from " + i.id + "]"),
      (l.getResendSmsLinkLabel = e),
      (l.getDidntReceiveSmsLabel = u));
  },
  226,
);
