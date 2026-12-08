__d(
  "WAWebLeftoverPushSubscriptionDrop",
  [
    "WACustomError",
    "WALogger",
    "WAPromiseDelays",
    "WAPromiseTimeout",
    "WAWebBrokerGlobalAppState",
    "WAWebLeftoverPushSubscriptionRemovalMark",
    "WAWebNoop",
    "WAWebODS",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = 1e4,
      p = 2e4,
      _ = null;
    async function f(t, n, a) {
      var i = o(
        "WAWebLeftoverPushSubscriptionRemovalMark",
      ).getLeftoverPushSubscriptionRemoval();
      if (i == null) return n;
      var l =
          o(
            "WAWebLeftoverPushSubscriptionRemovalMark",
          ).getPendingLeftoverPushSubscriptionRemoval() != null,
        u = (n == null ? void 0 : n.endpoint) === i;
      await y(a);
      var c = await t.pushManager.getSubscription();
      if (c == null || c.endpoint !== i)
        return (
          o(
            "WAWebLeftoverPushSubscriptionRemovalMark",
          ).clearLeftoverPushSubscriptionRemoval(),
          u &&
            c == null &&
            r("WAWebODS").incr("web.push_subscription.leftover_dropped"),
          c
        );
      l || h(i, a);
      var d = c.unsubscribe();
      try {
        var p;
        if (
          !(await o("WAPromiseTimeout").promiseTimeout(d, m)) &&
          ((p = await t.pushManager.getSubscription()) == null
            ? void 0
            : p.endpoint) === i
        )
          return (
            r("WAWebODS").incr("web.push_subscription.leftover_drop_failed"),
            o("WALogger").WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[push-notification] subscription left for removal still there",
                ])),
            ),
            c
          );
      } catch (e) {
        return (
          e instanceof o("WACustomError").TimeoutError
            ? (r("WAWebODS").incr(
                "web.push_subscription.leftover_drop_timed_out",
              ),
              g(d, a))
            : r("WAWebODS").incr("web.push_subscription.leftover_drop_failed"),
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[push-notification] subscription left for removal not removed",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          c
        );
      }
      return (
        o(
          "WAWebLeftoverPushSubscriptionRemovalMark",
        ).clearLeftoverPushSubscriptionRemoval(),
        r("WAWebODS").incr("web.push_subscription.leftover_dropped"),
        null
      );
    }
    function g(e, t) {
      e.then(function (e) {
        return e ? C(t) : void 0;
      }, r("WAWebNoop")).catch(function (e) {
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[push-notification] update after a late removal failed",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      });
    }
    function h(e, t) {
      _ !== e &&
        ((_ = e),
        r("WAWebODS").incr("web.push_subscription.leftover_cross_page_recheck"),
        o("WAPromiseDelays")
          .delayMs(p)
          .then(function () {
            return C(t);
          })
          .catch(function (e) {
            o("WALogger")
              .WARN(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "[push-notification] update after a removal on another page failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          }));
    }
    async function y(e) {
      var t = o(
        "WAWebLeftoverPushSubscriptionRemovalMark",
      ).getPendingLeftoverPushSubscriptionRemoval();
      if (t != null) {
        var n = t.then(
          function () {
            return !0;
          },
          function () {
            return !0;
          },
        );
        (await o("WAPromiseTimeout")
          .promiseTimeout(n, m)
          .catch(function () {
            return !1;
          })) ||
          (r("WAWebODS").incr(
            "web.push_subscription.leftover_drop_wait_timeout",
          ),
          n
            .then(function () {
              return C(e);
            })
            .catch(function (e) {
              o("WALogger")
                .WARN(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "[push-notification] update after a late leftover removal failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e));
            }));
      }
    }
    function C(e) {
      if (!r("WAWebBrokerGlobalAppState").isLogoutInProgress) return e();
    }
    l.dropSubscriptionBeingRemoved = f;
  },
  98,
);
