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
        l = null,
        u = null,
        m = r("WAWebNoop"),
        p = new (s || (s = n("Promise")))(function (e) {
          m = e;
        });
      function _() {
        (f(), m());
      }
      function f() {
        u != null && (window.clearTimeout(u), (u = null));
      }
      function g(n) {
        var r = n.code,
          s = n.state;
        l == null ||
          s !== l ||
          (h(),
          (u = window.setTimeout(function () {
            ((i = !0),
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "Facebook login code exchange timed out",
                    ])),
                )
                .sendLogs("biz-profile-fb-login-exchange-timeout"),
              _());
          }, c())),
          o("WAWebOIDCExchangeToken")
            .exchangeOIDCToken(r, s, t, {
              shouldCommit: function () {
                return !a && !i;
              },
            })
            .finally(_));
      }
      function h() {
        o("WAWebOIDCCallbackEventBus").WAWebOIDCCallbackEventBus.off(
          o("WAWebOIDCCallbackEventBus").OIDCCallbackEvent.OIDC_CALLBACK,
          g,
        );
      }
      function y(e) {
        if (e == null) {
          (h(), _());
          return;
        }
        ((l = e.state), e.popup == null && !d() && (h(), _()));
      }
      return (
        o("WAWebOIDCBroadcastChannelAdapter").ensureInstalled(),
        o("WAWebOIDCCallbackEventBus").WAWebOIDCCallbackEventBus.on(
          o("WAWebOIDCCallbackEventBus").OIDCCallbackEvent.OIDC_CALLBACK,
          g,
        ),
        {
          cancel: function () {
            ((a = !0), h(), _());
          },
          launch: o("WAWebOIDCFlow.react")
            .launchOIDCFlow({
              shouldOpen: function () {
                return !a;
              },
            })
            .then(y),
          settled: p,
        }
      );
    }
    function c() {
      return (
        2 *
        o("WAWebFetchAdAccountToken").getMaximumAdAccountFetchTimeoutSeconds() *
        1e3
      );
    }
    function d() {
      return r("WAWebEnvironment").getSubPlatform() === "win_hybrid";
    }
    l.startFacebookLogin = u;
  },
  98,
);
