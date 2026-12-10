__d(
  "securedActionTriggerChallenge",
  [
    "CometErrorOverlay",
    "CometReauthChallengeListener",
    "CometRelayEnvironmentProvider",
    "CometThemeInfraBaseTheme.react",
    "CometThemeInfraUtils",
    "CometTransientDialogProvider.react",
    "ExecutionEnvironment",
    "FBLogger",
    "FXAccountsCenterWYLILoggerQPL",
    "OutsideExceptionKeyCommandListener.react",
    "SecuredActionDialogRoot.entrypoint",
    "SecuredActionExteriorFalcoEventLogger",
    "deferredLoadComponent",
    "isAccountsMetaDotComDomain.entrypointutils",
    "justknobx",
    "react",
    "requireDeferredForDisplay",
    "securedActionChallengeToEntrypoints",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = s || (s = o("react")),
      c = r("deferredLoadComponent")(
        r("requireDeferredForDisplay")(
          "SecuredActionTriggerWithEncryptedContext.react",
        ).__setRef("securedActionTriggerChallenge"),
      ),
      d = r("deferredLoadComponent")(
        r("requireDeferredForDisplay")(
          "SecuredActionTriggerWithAccountID.react",
        ).__setRef("securedActionTriggerChallenge"),
      ),
      m = null,
      p = 1e3,
      _ = 60 * p;
    function f(e) {
      return (function (e) {
        {
          var t = e;
          if (t < 5 * p) return "under_5s";
        }
        {
          var n = e;
          if (n < _) return "5s_to_1m";
        }
        {
          var r = e;
          if (r < 10 * _) return "1m_to_10m";
        }
        return "over_10m";
      })(e);
    }
    function g(e) {
      var t = f(Date.now() - e.openedAt);
      e.loggedSuppressionAgeBuckets.has(t) ||
        (e.loggedSuppressionAgeBuckets.add(t),
        o(
          "SecuredActionExteriorFalcoEventLogger",
        ).SecuredActionExteriorFalcoEventLogger({
          event: "challenge_open_suppressed",
          extra_data: { overlay_age_bucket: t },
        }));
    }
    function h() {
      var e = { loggedSuppressionAgeBuckets: new Set(), openedAt: Date.now() };
      return ((m = e), e);
    }
    function y(e) {
      e != null && m === e && (m = null);
    }
    function C() {
      return (e || (e = r("ExecutionEnvironment"))).canUseDOM
        ? document.location.href.includes("accountscenter")
        : !1;
    }
    function b(e, t) {
      var n;
      if (e.metaAccount != null && t.account_type === "META_ACCOUNT")
        return e.metaAccount;
      var o = (n = t.force_cds) != null ? n : !1;
      if (C() || r("isAccountsMetaDotComDomain.entrypointutils")() || o) {
        if (t.account_type === "META_ACCOUNT") {
          var a, i;
          return (a = (i = e.metaCDS) != null ? i : e.CDS) != null
            ? a
            : e.default;
        }
        return e.CDS || e.default;
      }
      return e.default;
    }
    function v(e, t) {
      var n,
        r = (n = t.force_cds) != null ? n : !1;
      return ((C() || r) && e.CDS) || e.default;
    }
    function S(e, t) {
      var n = e.use_xfac === !0 && r("justknobx")._("332"),
        a = o("CometThemeInfraUtils").getCometThemeInfraThemesForApp();
      return (
        o("FXAccountsCenterWYLILoggerQPL").addPoint(
          o("FXAccountsCenterWYLILoggerQPL").FXAccountsCenterWYLILoggerPoint
            .SECURED_ACTION_CHALLENGE_TRIGGERED,
        ),
        e.challenge_type === "2fac" ? k(t, e, a, n) : R(t, e, a, n)
      );
    }
    function R(e, t, n, r) {
      return (
        r === void 0 && (r = !1),
        I(
          n,
          e,
          function (e) {
            var n = e.onBack,
              r = e.onCancel,
              o = e.onExit,
              a = e.onFailure,
              i = e.onSuccess,
              l = e.onVerified,
              s = t.challenge_type;
            switch (s) {
              case "reauth":
                return L(
                  s,
                  t,
                  o,
                  i,
                  t.retry_before_passkey_upsell === !0 ? l : void 0,
                );
              default:
                return E(s, t, o, i, r, a, n);
            }
          },
          r,
        )
      );
    }
    function L(e, t, n, a, i) {
      var l,
        s,
        d = o(
          "securedActionChallengeToEntrypoints",
        ).securedActionChallengeToEntrypointsWithEncryptedContext(e);
      if (d === null)
        throw (
          n(),
          r("FBLogger")("secured_action").mustfixThrow(
            'unsuported challenge type "%s"',
            e,
          )
        );
      return u.jsx(c, {
        encryptedContext: (l = t.encrypted_context) != null ? l : "",
        entrypoint: v(d, t),
        flow: "secured_action",
        onExit: n,
        onSuccess: a,
        onVerified: i,
        useXFAC: (s = t.use_xfac) != null ? s : !1,
        xfacConfig: "XFAC_ORGANIC_SENSITIVE_ACTIONS",
      });
    }
    L.displayName = L.name + " [from " + i.id + "]";
    function E(e, t, n, a, i, l, s) {
      var c = o(
        "securedActionChallengeToEntrypoints",
      ).securedActionChallengeToEntrypointsWithAccountID(e);
      if (c === null)
        throw (
          n(),
          r("FBLogger")("secured_action").mustfixThrow(
            'unsuported challenge type "%s"',
            e,
          )
        );
      return u.jsx(d, {
        accountID: t.account_id,
        accountType: t.account_type,
        categoryName: t.category_name,
        context: t.context,
        entrypoint: b(c, t),
        onBack: s,
        onCancel: i,
        onExit: n,
        onFailure: l,
        onSuccess: a,
        reauthContentType: t.reauth_content_type,
        sensitiveAction: t.sensitive_action,
      });
    }
    E.displayName = E.name + " [from " + i.id + "]";
    function k(e, t, n, o) {
      return (
        o === void 0 && (o = !1),
        I(
          n,
          e,
          function (e) {
            var n,
              o = e.onExit,
              a = e.onSuccess,
              i = t.encrypted_context;
            if (i === void 0)
              throw (
                o(),
                r("FBLogger")("secured_action").mustfixThrow(
                  "two_factor challenge was thrown without a context",
                )
              );
            return u.jsx(c, {
              encryptedContext: i,
              entrypoint: r("SecuredActionDialogRoot.entrypoint"),
              flow: "secured_action",
              onExit: o,
              onSuccess: a,
              useXFAC: (n = t.use_xfac) != null ? n : !1,
              xfacConfig: "XFAC_SENSITIVE_ACTIONS_2FA",
            });
          },
          o,
        )
      );
    }
    function I(e, t, n, r) {
      r === void 0 && (r = !1);
      var o = null;
      if (r) {
        var a = m;
        if (a != null) {
          (t.onSuppressed != null ? t.onSuppressed() : t.onExit(), g(a));
          return;
        }
        o = h();
      }
      var i = function () {
          return y(o);
        },
        l;
      try {
        l = T(e, t, n, i);
      } catch (e) {
        throw (i(), e);
      }
      if (l == null) {
        i();
        return;
      }
      var s = l;
      return function () {
        try {
          s();
        } finally {
          i();
        }
      };
    }
    function T(e, t, n, a) {
      var i = t.onBack,
        l = t.onCancel,
        s = t.onExit,
        c = t.onFailure,
        d = t.onSuccess,
        m = null,
        p = !1,
        _ = function (t) {
          if (!p) {
            p = !0;
            try {
              m == null || m();
            } finally {
              m = null;
              try {
                t();
              } finally {
                a();
              }
            }
          }
        },
        f = o("CometErrorOverlay").injectComponent(function (t) {
          var a = function () {
              return _(t);
            },
            f =
              i == null
                ? null
                : function () {
                    (i(), a());
                  },
            g = !1,
            h = function () {
              g || ((g = !0), d());
            },
            y = {
              onBack: f,
              onCancel: function () {
                l == null || l();
              },
              onExit: function () {
                (g || s(), a());
              },
              onFailure: function () {
                c == null || c();
              },
              onSuccess: function () {
                (h(), a());
              },
              onVerified: function () {
                (h(),
                  !p &&
                    m == null &&
                    (m = o(
                      "CometReauthChallengeListener",
                    ).addReauthChallengeListener(function (e) {
                      e === "challenged" && a();
                    })));
              },
            },
            C = (e == null ? void 0 : e.auto) != null;
          return C
            ? u.jsx(r("CometRelayEnvironmentProvider"), {
                children: u.jsx(r("OutsideExceptionKeyCommandListener.react"), {
                  children:
                    e != null &&
                    u.jsx(r("CometThemeInfraBaseTheme.react"), {
                      themes: e,
                      children: u.jsx(r("CometTransientDialogProvider.react"), {
                        children: n(y),
                      }),
                    }),
                }),
              })
            : u.jsx(r("CometRelayEnvironmentProvider"), {
                children: u.jsx(r("OutsideExceptionKeyCommandListener.react"), {
                  children: u.jsx(r("CometTransientDialogProvider.react"), {
                    children: n(y),
                  }),
                }),
              });
        });
      return f == null
        ? f
        : function () {
            return _(f);
          };
    }
    l.default = S;
  },
  98,
);
