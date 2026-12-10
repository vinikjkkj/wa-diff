__d(
  "WAWebBizProfileFacebookLoginAction",
  [
    "Promise",
    "WALogger",
    "WAWebEnvironment",
    "WAWebFetchAdAccountToken",
    "WAWebNoop",
    "WAWebOIDCBroadcastChannelAdapter",
    "WAWebOIDCCallbackEventBus",
    "WAWebOIDCExchangeToken",
    "WAWebOIDCFlow.react",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(t) {
      var a = !1,
        i = !1,
        l = !1,
        u = null,
        p = null,
        _ = r("WAWebNoop"),
        f = new (s || (s = n("Promise")))(function (e) {
          _ = e;
        });
      function g(e) {
        (y(), _(e));
      }
      function h() {
        return l
          ? { type: "completed" }
          : a
            ? { type: "cancelled" }
            : c("exchange_failed");
      }
      function y() {
        p != null && (window.clearTimeout(p), (p = null));
      }
      function C(n) {
        var r = n.code,
          s = n.state;
        if (!(u == null || s !== u)) {
          (b(),
            (p = window.setTimeout(function () {
              ((i = !0),
                o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "Facebook login code exchange timed out",
                      ])),
                  )
                  .sendLogs("biz-profile-fb-login-exchange-timeout"),
                g(c("exchange_timeout")));
            }, d())));
          var m = function (n) {
            ((l = !0), t(n));
          };
          o("WAWebOIDCExchangeToken")
            .exchangeOIDCToken(r, s, m, {
              shouldCommit: function () {
                return !a && !i;
              },
            })
            .finally(function () {
              return g(h());
            });
        }
      }
      function b() {
        o("WAWebOIDCCallbackEventBus").WAWebOIDCCallbackEventBus.off(
          o("WAWebOIDCCallbackEventBus").OIDCCallbackEvent.OIDC_CALLBACK,
          C,
        );
      }
      function v(e) {
        return e == null
          ? (b(), g(a ? { type: "cancelled" } : c("launch_failed")), !1)
          : ((u = e.state),
            e.popup == null && !m() ? (b(), g(c("popup_blocked")), !1) : !0);
      }
      return (
        o("WAWebOIDCBroadcastChannelAdapter").ensureInstalled(),
        o("WAWebOIDCCallbackEventBus").WAWebOIDCCallbackEventBus.on(
          o("WAWebOIDCCallbackEventBus").OIDCCallbackEvent.OIDC_CALLBACK,
          C,
        ),
        {
          cancel: function () {
            ((a = !0), b(), g({ type: "cancelled" }));
          },
          launch: o("WAWebOIDCFlow.react")
            .launchOIDCFlow({
              shouldOpen: function () {
                return !a;
              },
            })
            .then(v),
          settled: f,
        }
      );
    }
    function c(e) {
      return { reason: e, type: "failed" };
    }
    function d() {
      return (
        2 *
        o("WAWebFetchAdAccountToken").getMaximumAdAccountFetchTimeoutSeconds() *
        1e3
      );
    }
    function m() {
      return r("WAWebEnvironment").getSubPlatform() === "win_hybrid";
    }
    l.startFacebookLogin = u;
  },
  98,
);
