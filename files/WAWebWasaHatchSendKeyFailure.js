__d(
  "WAWebWasaHatchSendKeyFailure",
  ["WALogger", "WAWebWasaRootSecretRecoveryReason", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = [
        "error",
        "no-active-entry",
        "no-root-secret-row",
        "no-stored-action",
      ],
      d = ["lt_1m", "1m_10m", "10m_1h", "1h_24h", "1d_7d", "gt_7d", "unknown"],
      m = [
        [60, "lt_1m"],
        [600, "1m_10m"],
        [3600, "10m_1h"],
        [86400, "1h_24h"],
        [604800, "1d_7d"],
      ];
    function p(e) {
      var t,
        n,
        r = e.nowSec,
        o = e.pairingSec;
      if (o == null || !Number.isFinite(o) || o < 0 || r < o) return "unknown";
      var a = r - o;
      return (t =
        (n = m.find(function (e) {
          var t = e[0];
          return a < t;
        })) == null
          ? void 0
          : n[1]) != null
        ? t
        : "gt_7d";
    }
    function _(e) {
      var t = e.recoveredTargetId,
        n = e.recoveryReason;
      return t != null
        ? "no-root-secret-row"
        : n ===
            o("WAWebWasaRootSecretRecoveryReason")
              .WASA_RECOVERY_NO_STORED_ACTION
          ? "no-stored-action"
          : n.startsWith(
                o("WAWebWasaRootSecretRecoveryReason")
                  .WASA_RECOVERY_NO_ACTIVE_ENTRY_PREFIX,
              )
            ? "no-active-entry"
            : "error";
    }
    function f(t) {
      var n = t.error,
        a = t.isManualRetry,
        i = t.path;
      try {
        var l = g(n),
          c = l.pairingAgeBucket,
          d = l.reason,
          m = l.recoveryReason,
          p = l.trigger,
          _ = String(a),
          f = r("getErrorSafe")(n);
        p === "no-root-secret-row"
          ? o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[wasa] Hatch send failed: no root secret row; rebuild from syncd: ",
                    "; reason=",
                    " pairing_age=",
                    " user_resend=",
                    " path=",
                    "",
                  ])),
                m,
                d,
                c,
                _,
                i,
              )
              .catching(f)
              .sendLogs("wasa-hatch-root-secret-missing")
          : o("WALogger")
              .ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[wasa] Hatch send failed: no active target id; rebuild from syncd: ",
                    "; reason=",
                    " pairing_age=",
                    " user_resend=",
                    " path=",
                    "",
                  ])),
                m,
                d,
                c,
                _,
                i,
              )
              .catching(f)
              .sendLogs("wasa-hatch-no-active-target");
      } catch (e) {
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[wasa] Hatch send key failure log failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("wasa-hatch-send-key-failure-log-failed", {
            sampling: 0.01,
          });
      }
    }
    function g(e) {
      var t, n;
      if (typeof e != "object" || e == null)
        return {
          pairingAgeBucket: "unknown",
          reason: "unknown",
          recoveryReason: "unknown",
          trigger: null,
        };
      var r = e.pairingAgeBucket,
        o = e.reason,
        a = e.recoveryReason,
        i = e.trigger;
      return {
        pairingAgeBucket:
          (t = d.find(function (e) {
            return e === r;
          })) != null
            ? t
            : "unknown",
        reason:
          (n = c.find(function (e) {
            return e === o;
          })) != null
            ? n
            : "unknown",
        recoveryReason: typeof a == "string" ? a : "unknown",
        trigger:
          i === "no-active-target" || i === "no-root-secret-row" ? i : null,
      };
    }
    ((l.getWasaHatchPairingAgeBucket = p),
      (l.toWasaHatchSendKeyFailureReason = _),
      (l.logWasaHatchSendKeyFailure = f));
  },
  98,
);
