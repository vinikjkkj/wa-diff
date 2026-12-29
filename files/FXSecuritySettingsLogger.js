__d(
  "FXSecuritySettingsLogger",
  [
    "FBLogger",
    "FxAccountsCenterSecuritySettingsEventFalcoEvent",
    "react",
    "usePartialViewImpression",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = s.useCallback,
      c = s.useRef;
    function d(e) {
      var t = e.loggingParams,
        n = t.account_id,
        o = t.error_message,
        a = t.event,
        i = t.extra_data,
        l = t.setting,
        s = t.surface;
      r("FxAccountsCenterSecuritySettingsEventFalcoEvent").log(function () {
        return {
          account_id: n,
          error_message: o,
          event: a,
          extra_data: i,
          setting: l,
          surface: s,
        };
      });
    }
    function m(e, t, n) {
      d({
        loggingParams: {
          event: "primary_button_tap",
          setting: "login_alerts",
          surface: e + "_" + t + "_" + (n ? "enabled" : "disabled"),
        },
      });
    }
    function p(e, t) {
      return e === !0
        ? "graphql_errors"
        : e === !1 && t === !0
          ? "block_sensitive_changes"
          : e === !1
            ? "unsuccessful"
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function _(e, t, n, r) {
      var o =
          e === "SMS_ENABLE"
            ? ["two_factor_sms_enable_success", "two_factor_sms_enable_failure"]
            : e === "SMS_DISABLE"
              ? [
                  "two_factor_sms_disable_success",
                  "two_factor_sms_disable_failure",
                ]
              : e === "SMS_PHONE_REMOVE"
                ? [
                    "two_factor_sms_phone_remove_success",
                    "two_factor_sms_phone_remove_failure",
                  ]
                : e === "TOTP_ENABLE"
                  ? [
                      "two_factor_totp_enable_success",
                      "two_factor_totp_enable_failure",
                    ]
                  : e === "TOTP_ADD"
                    ? [
                        "two_factor_totp_add_success",
                        "two_factor_totp_add_failure",
                      ]
                    : e === "TOTP_DISABLE"
                      ? [
                          "two_factor_totp_disable_success",
                          "two_factor_totp_disable_failure",
                        ]
                      : e === "TOTP_REMOVE"
                        ? [
                            "two_factor_totp_remove_success",
                            "two_factor_totp_remove_failure",
                          ]
                        : e === "TOTP_RENAME"
                          ? [
                              "two_factor_totp_rename_success",
                              "two_factor_totp_rename_failure",
                            ]
                          : e === "FIDO_ENABLE"
                            ? [
                                "two_factor_fido_enable_success",
                                "two_factor_fido_enable_failure",
                              ]
                            : e === "FIDO_ADD"
                              ? [
                                  "two_factor_fido_add_success",
                                  "two_factor_fido_add_failure",
                                ]
                              : e === "FIDO_DISABLE"
                                ? [
                                    "two_factor_fido_disable_success",
                                    "two_factor_fido_disable_failure",
                                  ]
                                : e === "FIDO_REMOVE"
                                  ? [
                                      "two_factor_fido_remove_success",
                                      "two_factor_fido_remove_failure",
                                    ]
                                  : e === "FIDO_RENAME"
                                    ? [
                                        "two_factor_fido_rename_success",
                                        "two_factor_fido_rename_failure",
                                      ]
                                    : (function () {
                                        throw Error(
                                          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                            e,
                                        );
                                      })(),
        a = o[0],
        i = o[1];
      d({
        loggingParams: {
          error_message: t ? null : n,
          event: t ? a : i,
          extra_data: r != null && r !== "" ? { ac_session_id: r } : null,
          setting: "two_factor",
          surface: "two_factor_" + e.toLowerCase(),
        },
      });
    }
    function f(e, t, n) {
      (d({
        loggingParams: {
          error_message: t + ": " + n.message,
          event: "error",
          setting: e,
          surface: t,
        },
      }),
        r("FBLogger")("fx_security_settings").catching(n).warn(n.message));
    }
    function g(e) {
      var t = e.loggingParams,
        n = u(
          function () {
            d({ loggingParams: t });
          },
          [t],
        );
      return r("usePartialViewImpression")({ onImpressionStart: n });
    }
    function h(e) {
      var t = c(!1),
        n = u(
          function () {
            t.current || (e(), (t.current = !0));
          },
          [e],
        );
      return r("usePartialViewImpression")({ onImpressionStart: n });
    }
    ((l.logEvent = d),
      (l.logLoginAlertsAction = m),
      (l.getTwoFactorMutationFailureReason = p),
      (l.logTwoFactorMethodOutcome = _),
      (l.logMutationError = f),
      (l.useFXSecuritySettingsLogging = g),
      (l.useQPLImpressionLogger = h));
  },
  98,
);
