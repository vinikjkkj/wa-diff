__d(
  "parseThrownCodedException",
  ["WhatsAppBizxPlatformOtpCooldownReason"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t, n;
      if (e == null || typeof e != "object") return null;
      var r = "source" in e ? e.source : null;
      if (r == null || typeof r != "object") return null;
      var a = null,
        i = null,
        l = "extras" in r ? r.extras : null;
      if (l != null && typeof l == "object") {
        var s = "retry_after" in l ? l.retry_after : null;
        typeof s == "number" && (a = s);
        var u = "reason" in l ? l.reason : null;
        typeof u == "string" &&
          (i = o(
            "WhatsAppBizxPlatformOtpCooldownReason",
          ).classifyOtpCooldownReason(u));
      }
      var c = "code" in r ? r.code : null,
        d = c != null ? String(c) : null;
      if (a == null && d == null) return null;
      var m = "description" in e ? e.description : null,
        p = "message" in e ? e.message : null,
        _ =
          (t =
            (n = typeof m == "string" ? m : null) != null
              ? n
              : typeof p == "string"
                ? p
                : null) != null
            ? t
            : "";
      return {
        retryAfter: a != null ? a : 0,
        errorMessage: _,
        errorCode: d,
        reason: i,
      };
    }
    l.default = e;
  },
  98,
);
