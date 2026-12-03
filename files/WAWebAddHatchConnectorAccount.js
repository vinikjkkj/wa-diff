__d(
  "WAWebAddHatchConnectorAccount",
  [
    "fbt",
    "WAWebHatchOAuthAttempts",
    "WAWebHatchOAuthCallbackReceiver",
    "WAWebNoop",
    "WAWebNullFunc",
    "WAWebRequestHatchConnectors",
    "WAWebToast.react",
    "WAWebToastManager",
    "WAWebWriteHatchConnectors",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = new Map();
    function d(e, t, n) {
      return (
        n === void 0 && (n = r("WAWebNoop")),
        o("WAWebWriteHatchConnectors")
          .requestHatchConnectorAccountLink(e)
          .then(
            function (r) {
              return (
                o(
                  "WAWebHatchOAuthCallbackReceiver",
                ).ensureHatchOAuthCallbackReceiver(),
                o("WAWebHatchOAuthAttempts").registerHatchOAuthAttempt({
                  authorizeUrl: r,
                  connectorId: e,
                  flow: "add_account",
                  onFailed: f,
                  onSettled: function (r) {
                    (n(r), g(e));
                  },
                }),
                t.navigate(r),
                !0
              );
            },
            function () {
              return (t.close(), f(), !1);
            },
          )
      );
    }
    function m(e, t) {
      var n,
        r = (n = c.get(e)) != null ? n : new Set();
      return (
        r.add(t),
        c.set(e, r),
        function () {
          r.delete(t);
        }
      );
    }
    function p(e, t) {
      var n = y(e),
        r = {
          close: t.close,
          navigate: function (r) {
            n.finally(function () {
              return t.navigate(r);
            });
          },
        };
      return d(e, r, function (t) {
        t !== "failed" && t !== "duplicate" && h(e, n);
      });
    }
    function _() {
      o("WAWebToastManager").ToastManager.open(
        u.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
      );
    }
    function f() {
      o("WAWebToastManager").ToastManager.open(
        u.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
      );
    }
    function g(e) {
      for (var t of Array.from((n = c.get(e)) != null ? n : [])) {
        var n;
        t();
      }
    }
    async function h(e, t) {
      var n = await t;
      if (n != null) {
        var r = await y(e);
        r != null &&
          r.some(function (e) {
            return !n.includes(e);
          }) &&
          _();
      }
    }
    function y(e) {
      return o("WAWebRequestHatchConnectors")
        .requestHatchConnectorAccounts(e)
        .then(function (e) {
          return e.map(function (e) {
            return e.accountId;
          });
        }, o("WAWebNullFunc").returnNull);
    }
    ((l.addHatchConnectorAccount = d),
      (l.subscribeToHatchConnectorAccountAdds = m),
      (l.addAndConfirmHatchConnectorAccount = p),
      (l.openHatchAccountAddedToast = _),
      (l.openHatchAccountsUpdateFailedToast = f));
  },
  226,
);
