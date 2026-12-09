__d(
  "WAWebPathfinderFieldEmptiness",
  ["justknobx"],
  function (t, n, r, o, a, i, l) {
    var e = /^\u200B*$/,
      s = new Set(["email", "search", "tel", "text", "url"]),
      u = new Set([
        "append-message-compose-box",
        "conversation-compose-box-input",
        "edit-message-composer",
        "media-caption-input-container",
      ]);
    function c(e) {
      return r("justknobx")._("8647") && _(e) ? f(e) : null;
    }
    function d(e) {
      var t;
      return _(e)
        ? e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement
          ? e.value === ""
          : ((t = e.textContent) != null ? t : "") === ""
        : null;
    }
    function m(e) {
      return I(e) || (e instanceof HTMLInputElement && !s.has(e.type));
    }
    function p(e) {
      e instanceof HTMLInputElement &&
        e.type === "password" &&
        Reflect.set(e, k, !0);
    }
    function _(e) {
      var t;
      return u.has((t = e.getAttribute("data-testid")) != null ? t : "");
    }
    function f(t) {
      var n;
      if (m(t)) return null;
      var r =
        t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement
          ? t.value
          : (n = t.textContent) != null
            ? n
            : "";
      return e.test(r);
    }
    var g = new Set(["current-password", "new-password", "one-time-code"]),
      h = new Set([
        "password-input",
        "password-input-confirm",
        "pdf-password-input",
        "wa_privacy_unlock_password",
        "ad-account-recovery-code-input",
      ]),
      y = ["name", "id", "data-testid", "autocomplete"],
      C = "data-secret-field",
      b =
        /passcode|password|passwd|passphrase|passkey|apikey|usernamekey|twofactor|twostep|securitycode|verificationcode|backupcode|upipin|otpcode|secretcode/,
      v = new Set(["2step", "onetime", "pincode"]),
      S =
        /^(?:new|old|confirm|current|user|my|account|login|app|lock|access|auth|refresh|session|m)?(?:pin|otp|secret|token|recovery|verification)$/,
      R = /^2fa(?:code|auth|pin|otp|token|key)?$/,
      L = "-webkit-text-security",
      E = new Set(["", "none"]),
      k = Symbol("pathfinderSecretField");
    function I(e) {
      return Reflect.get(e, k) === !0
        ? !0
        : D(e)
          ? (Reflect.set(e, k, !0), !0)
          : !1;
    }
    function T(e) {
      return Reflect.get(e, k) === !0
        ? !0
        : !x(e) && !P(e)
          ? !1
          : (Reflect.set(e, k, !0), !0);
    }
    function D(e) {
      return x(e) || $(e);
    }
    function x(e) {
      var t, n;
      return (e instanceof HTMLInputElement && e.type === "password") ||
        e.hasAttribute(C) ||
        h.has((t = e.getAttribute("data-testid")) != null ? t : "") ||
        y.some(function (t) {
          var n;
          return w((n = e.getAttribute(t)) != null ? n : "");
        })
        ? !0
        : ((n = e.getAttribute("autocomplete")) != null ? n : "")
            .toLowerCase()
            .split(/\s+/)
            .some(function (e) {
              return g.has(e);
            });
    }
    function $(e) {
      if (P(e)) return !0;
      var t = window.getComputedStyle(e).getPropertyValue(L);
      return !E.has(t);
    }
    function P(e) {
      return e.style.getPropertyValue(L) !== "";
    }
    var N = [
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
    function M(e) {
      for (var t = e.toLowerCase(), n = "", r = 0; r < t.length; r++) {
        var o = t[r];
        ((o >= "a" && o <= "z") || (o >= "0" && o <= "9")) && (n += o);
      }
      return N.some(function (e) {
        return n.includes(e);
      });
    }
    function w(e) {
      if (!M(e)) return !1;
      if (
        F(e).some(function (e) {
          return R.test(e);
        })
      )
        return !0;
      var t = A(e);
      return (
        b.test(t.join("")) ||
        t.some(function (e, n) {
          var r;
          return (
            S.test(e) ||
            v.has(e) ||
            v.has(e + ((r = t[n + 1]) != null ? r : ""))
          );
        })
      );
    }
    function A(e) {
      return F(
        e
          .replace(/([A-Za-z])([0-9])/g, "$1 $2")
          .replace(/([0-9])([A-Za-z])/g, "$1 $2"),
      );
    }
    function F(e) {
      return e
        .replace(/([a-z])([A-Z])/g, "$1 $2")
        .replace(/([A-Z])([A-Z][a-z])/g, "$1 $2")
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter(function (e) {
          return e !== "";
        });
    }
    ((l.getLoggedIsEmpty = c),
      (l.getAllowListedTextEmptiness = d),
      (l.withholdsEmptiness = m),
      (l.markPasswordField = p),
      (l.hasStaticSecretSignal = T));
  },
  98,
);
