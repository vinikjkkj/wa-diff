__d(
  "WAWebHatchVmDebugSecretKeys",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 64,
      l =
        /token|secret|pass(?:w|phrase|code)|credential|authoriz|cookie|signature|fragment|invitation_url|key(_b64)?$|otp/i,
      s = new Set([
        "status_code",
        "error_code",
        "country_code",
        "response_code",
        "language_code",
        "currency_code",
        "statuscode",
        "errorcode",
        "countrycode",
        "responsecode",
        "languagecode",
        "currencycode",
      ]),
      u =
        /(?:^|[^a-z\d])(?:auth|hmacs?|invite|pass|pem|pin|pwd|sigs?|verifier)(?![a-z\d])/,
      c = /(?:^|[^a-z\d])keys?(?:[^a-z\d]b64)?$/,
      d = /(?:^|[^a-z\d])oauth(?![a-z\d])/,
      m = /(?:^|[^a-z\d])(?:code|state)(?![a-z\d])/,
      p = /([a-z\d])([A-Z])/g,
      _ = ["auth_intent", "iss", "redirect_uri"],
      f = new Set(["code", "state"]),
      g = /^(?:[a-z]+(?:_[a-z]+)*|[A-Z]+(?:_[A-Z]+)*)$/,
      h = /\b(?:code|state|fragment)(\\?[\"\']\s*[:=]|\s*=)?/gi,
      y = new RegExp("(?<![\\w-])([\\w-]+)(?:\\\\?[\\\"\\'])?\\s*[:=]", "g");
    function C(e) {
      var t = e.toLowerCase();
      return (
        l.test(e) || E(e) || (t.endsWith("code") && t !== "code" && !s.has(t))
      );
    }
    function b(e) {
      return C(e) || f.has(e.toLowerCase());
    }
    function v(e) {
      var t = new Set(
        e.map(function (e) {
          return e.toLowerCase();
        }),
      );
      return (
        _.some(function (e) {
          return t.has(e);
        }) ||
        (t.has("code") && t.has("state"))
      );
    }
    function S(e, t, n) {
      return f.has(e.toLowerCase()) && (n || !L(t));
    }
    function R(e) {
      for (var t of e.matchAll(y)) {
        var n = t[1];
        if (C(n)) return !0;
      }
      for (var r of e.matchAll(h)) {
        var o = r[1];
        if (o != null) return !0;
      }
      return !1;
    }
    function L(t) {
      return typeof t == "string" && t.length <= e && g.test(t);
    }
    function E(e) {
      var t = e.replace(p, "$1_$2").toLowerCase();
      return u.test(t) || c.test(t) || (d.test(t) && m.test(t));
    }
    ((i.isSecretKey = C),
      (i.isSecretLabel = b),
      (i.isOAuthAnswer = v),
      (i.hidesCodeOrState = S),
      (i.namesLabelledSecret = R));
  },
  66,
);
