__d(
  "WAWebPathfinderFieldEmptiness",
  ["justknobx"],
  function (t, n, r, o, a, i, l) {
    var e = /^\u200B*$/,
      s = new Set(["email", "search", "tel", "text", "url"]);
    function u(e) {
      return r("justknobx")._("8647") ? m(e) : null;
    }
    function c(e) {
      var t;
      return E(e)
        ? null
        : e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement
          ? e.value === ""
          : ((t = e.textContent) != null ? t : "") === "";
    }
    function d(e) {
      e instanceof HTMLInputElement &&
        e.type === "password" &&
        Reflect.set(e, R, !0);
    }
    function m(t) {
      var n;
      if (L(t) || (t instanceof HTMLInputElement && !s.has(t.type)))
        return null;
      var r =
        t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement
          ? t.value
          : (n = t.textContent) != null
            ? n
            : "";
      return e.test(r);
    }
    var p = new Set(["current-password", "new-password", "one-time-code"]),
      _ = new Set([
        "password-input",
        "password-input-confirm",
        "pdf-password-input",
        "wa_privacy_unlock_password",
        "ad-account-recovery-code-input",
      ]),
      f = ["name", "id", "data-testid", "autocomplete"],
      g = "data-secret-field",
      h =
        /passcode|password|passwd|passphrase|passkey|apikey|usernamekey|twofactor|twostep|securitycode|verificationcode|backupcode|upipin|otpcode|secretcode/,
      y = new Set(["2step", "onetime", "pincode"]),
      C =
        /^(?:new|old|confirm|current|user|my|account|login|app|lock|access|auth|refresh|session|m)?(?:pin|otp|secret|token|recovery|verification)$/,
      b = /^2fa(?:code|auth|pin|otp|token|key)?$/,
      v = "-webkit-text-security",
      S = new Set(["", "none"]),
      R = Symbol("pathfinderSecretField");
    function L(e) {
      return Reflect.get(e, R) === !0
        ? !0
        : k(e)
          ? (Reflect.set(e, R, !0), !0)
          : !1;
    }
    function E(e) {
      return Reflect.get(e, R) === !0
        ? !0
        : !I(e) && !D(e)
          ? !1
          : (Reflect.set(e, R, !0), !0);
    }
    function k(e) {
      return I(e) || T(e);
    }
    function I(e) {
      var t, n;
      return (e instanceof HTMLInputElement && e.type === "password") ||
        e.hasAttribute(g) ||
        _.has((t = e.getAttribute("data-testid")) != null ? t : "") ||
        f.some(function (t) {
          var n;
          return P((n = e.getAttribute(t)) != null ? n : "");
        })
        ? !0
        : ((n = e.getAttribute("autocomplete")) != null ? n : "")
            .toLowerCase()
            .split(/\s+/)
            .some(function (e) {
              return p.has(e);
            });
    }
    function T(e) {
      if (D(e)) return !0;
      var t = window.getComputedStyle(e).getPropertyValue(v);
      return !S.has(t);
    }
    function D(e) {
      return e.style.getPropertyValue(v) !== "";
    }
    var x = [
      "2fa",
      "code",
      "factor",
      "key",
      "otp",
      "pass",
      "pin",
      "recovery",
      "secret",
      "step",
      "time",
      "token",
      "verification",
    ];
    function $(e) {
      for (var t = e.toLowerCase(), n = "", r = 0; r < t.length; r++) {
        var o = t[r];
        ((o >= "a" && o <= "z") || (o >= "0" && o <= "9")) && (n += o);
      }
      return x.some(function (e) {
        return n.includes(e);
      });
    }
    function P(e) {
      if (!$(e)) return !1;
      if (
        M(e).some(function (e) {
          return b.test(e);
        })
      )
        return !0;
      var t = N(e);
      return (
        h.test(t.join("")) ||
        t.some(function (e, n) {
          var r;
          return (
            C.test(e) ||
            y.has(e) ||
            y.has(e + ((r = t[n + 1]) != null ? r : ""))
          );
        })
      );
    }
    function N(e) {
      return M(
        e
          .replace(/([A-Za-z])([0-9])/g, "$1 $2")
          .replace(/([0-9])([A-Za-z])/g, "$1 $2"),
      );
    }
    function M(e) {
      return e
        .replace(/([a-z])([A-Z])/g, "$1 $2")
        .replace(/([A-Z])([A-Z][a-z])/g, "$1 $2")
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter(function (e) {
          return e !== "";
        });
    }
    ((l.getLoggedIsEmpty = u),
      (l.getContentChangedIsEmpty = c),
      (l.markPasswordField = d));
  },
  98,
);
