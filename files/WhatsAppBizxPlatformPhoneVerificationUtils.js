__d(
  "WhatsAppBizxPlatformPhoneVerificationUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t, n) {
      return t != null && t === "INBOX" && n === "BR"
        ? (e == null ? void 0 : e.length) === 10
          ? 2
          : 1
        : null;
    }
    i.getAdditionalVerificationMethodByCountry = e;
  },
  66,
);
