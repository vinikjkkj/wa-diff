__d(
  "adsFormatErrorMessage",
  ["fbt", "AdsManagerErrorUtils", "FBLogger", "cr:242", "observeRuntimeType"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t) {
      (t === void 0 && (t = !1),
        r("observeRuntimeType")(e, "adsFormatErrorMessage.originalError"));
      var a = e || {},
        i = a.error_user_msg || a.message || "Unknown error",
        l = [];
      if ((s.isFbtInstance(i) && (i = i.toString()), typeof i != "string")) {
        var u, c, d, m, p;
        r("FBLogger")("ads_format_error_message").mustfix(
          "Non-string message passed to adsFormatErrorMessage: type=%s, constructor=%s, errorCode=%s, errorKey=%s, errorSubcode=%s",
          typeof i,
          (u =
            (c = i) == null || (c = c.constructor) == null ? void 0 : c.name) !=
            null
            ? u
            : "unknown",
          (d = a == null ? void 0 : a.code) != null ? d : "none",
          (m = a == null ? void 0 : a.key) != null ? m : "none",
          (p = a == null ? void 0 : a.error_subcode) != null ? p : "none",
        );
      }
      if (
        (a.code && !i.includes(a.code) && l.push(a.code),
        a.key && !i.includes(a.key) && l.push(a.key),
        a.error_subcode &&
          !i.includes(a.error_subcode) &&
          l.push(a.error_subcode),
        n("cr:242"))
      ) {
        var _,
          f =
            (_ = o("AdsManagerErrorUtils").getOpesMIDs(e, !0)) == null
              ? void 0
              : _[0];
        if (f != null) {
          var g = n("cr:242").getLogviewMessage(f);
          l.push(g);
        }
      }
      return l.length === 0
        ? i
        : t
          ? "(#" + l.join(".") + ")"
          : i + " (#" + l.join(".") + ")";
    }
    l.default = e;
  },
  98,
);
