__d(
  "WhatsAppBizxPlatformOtpCooldownReason",
  ["$InternalEnum"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("$InternalEnum")({
      TOO_RECENT: "too_recent",
      TOO_MANY: "too_many",
      CAPTCHA_REQUIRED: "captcha_required",
      UNKNOWN: "unknown",
    });
    function l(t) {
      var n;
      return (n = e.cast(t)) != null ? n : e.UNKNOWN;
    }
    ((i.OtpCooldownReason = e), (i.classifyOtpCooldownReason = l));
  },
  66,
);
