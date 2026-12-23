__d(
  "WAWebGroupMembersRateLimitRetry",
  [
    "InsecureRandom",
    "WAPromiseDelays",
    "WAWebBackendErrors",
    "WAWebBoolFunc",
    "WAWebGroupAdminRequestPacer",
    "WAWebMembershipApprovalRequestAction",
    "WAWebNoop",
    "WAWebSocketConstants",
    "WAWebSocketModel",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 429,
      s = [2e3, 6e3],
      u = 500,
      c = new Set([
        o("WAWebSocketConstants").SOCKET_STATE.OPENING,
        o("WAWebSocketConstants").SOCKET_STATE.PAIRING,
      ]),
      d = ["change:state", "change:stream"],
      m = {
        isClosed: o("WAWebBoolFunc").returnFalse,
        waitUntilOpen: function () {
          return Promise.resolve();
        },
      },
      p = b(),
      _ = y(o("WAWebGroupAdminRequestPacer").joinRequestDecisionPacer, m),
      f = y(o("WAWebGroupAdminRequestPacer").memberRemovalPacer, p);
    function g(e) {
      return _.send(e);
    }
    function h(e) {
      return f.send(e);
    }
    function y(e, t) {
      var n = Promise.resolve(),
        a = 0,
        i = function (t) {
          a++;
          var e = o("WAPromiseDelays")
            .delayMs(t)
            .finally(function () {
              a--;
            });
          n = Promise.all([n, e]).then(r("WAWebNoop"));
        },
        l = async function () {
          var e = n;
          if ((await e, e !== n)) return l();
        },
        c = async function () {
          if (
            (await l(),
            await t.waitUntilOpen(),
            await e.waitForTurn(),
            a > 0 || t.isClosed())
          )
            return c();
        },
        d = async function (t, n) {
          await c();
          var e = n[0],
            o = babelHelpers.arrayLikeToArray(n).slice(1),
            a = function (n) {
              return e != null && C(n);
            };
          try {
            return await t(a);
          } catch (n) {
            if (e == null || !a(n)) throw n;
            return (i(e + r("InsecureRandom").random() * u), d(t, o));
          }
        };
      return {
        send: (function (e) {
          function t(t) {
            return e.apply(this, arguments);
          }
          return (
            (t.toString = function () {
              return e.toString();
            }),
            t
          );
        })(function (e) {
          return d(e, s);
        }),
      };
    }
    function C(t) {
      return (
        (t instanceof o("WAWebMembershipApprovalRequestAction").GroupError &&
          t.status === e) ||
        (t instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
          t.statusCode === e)
      );
    }
    function b() {
      var e =
        o("WAWebSocketModel").Socket.stream !==
        o("WAWebSocketConstants").SOCKET_STREAM.DISCONNECTED;
      o("WAWebSocketModel").Socket.on("change:stream", function () {
        e ||
          (e =
            o("WAWebSocketModel").Socket.stream !==
            o("WAWebSocketConstants").SOCKET_STREAM.DISCONNECTED);
      });
      var t = function () {
        return (
          c.has(o("WAWebSocketModel").Socket.state) ||
          (e &&
            o("WAWebSocketModel").Socket.stream ===
              o("WAWebSocketConstants").SOCKET_STREAM.DISCONNECTED)
        );
      };
      return {
        isClosed: t,
        waitUntilOpen: function () {
          return v(t);
        },
      };
    }
    function v(e) {
      return e()
        ? new Promise(function (t) {
            var n = function () {
              e() || (o("WAWebSocketModel").Socket.off(d, n), t());
            };
            o("WAWebSocketModel").Socket.on(d, n);
          })
        : Promise.resolve();
    }
    ((l.sendWithRateLimitRetry = g),
      (l.sendMemberRemovalWithRateLimitRetry = h));
  },
  98,
);
