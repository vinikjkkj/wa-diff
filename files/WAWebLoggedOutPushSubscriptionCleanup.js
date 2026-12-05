__d(
  "WAWebLoggedOutPushSubscriptionCleanup",
  [
    "WALogger",
    "WAWebLeftoverPushSubscriptionRemovalMark",
    "WAWebLoggedOutIsRegisteredCheck",
    "WAWebODS",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(e, t, n) {
      if (!(await u(e))) {
        d("unsubscribe_skipped", t);
        return;
      }
      if (!o("WAWebLoggedOutIsRegisteredCheck").isRegisteredLightweight()) {
        var r = e.unsubscribe();
        o(
          "WAWebLeftoverPushSubscriptionRemovalMark",
        ).markLeftoverPushSubscriptionRemoval(e.endpoint, r);
        var a = await r.finally(
          o("WAWebLeftoverPushSubscriptionRemovalMark")
            .clearLeftoverPushSubscriptionRemoval,
        );
        n() || d(a ? "unsubscribed" : "unsubscribe_false", t);
      }
    }
    async function u(e) {
      var t,
        n,
        r = await ((t = window.navigator.serviceWorker) == null ||
        t.getRegistration == null
          ? void 0
          : t.getRegistration()),
        o = await (r == null ||
        (n = r.pushManager) == null ||
        n.getSubscription == null
          ? void 0
          : n.getSubscription());
      return (o == null ? void 0 : o.endpoint) === e.endpoint;
    }
    function c(t, n) {
      (d("unsubscribe_failed", t),
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[push-notification] leftover push subscription not removed",
              ])),
          )
          .catching(r("getErrorSafe")(n)));
    }
    function d(e, t) {
      var n = t === "root";
      e: {
        if (e === "unsubscribed") {
          (r("WAWebODS").incr("web.push_subscription.leftover_unsubscribed"),
            n
              ? r("WAWebODS").incr(
                  "web.push_subscription.leftover_unsubscribed.root",
                )
              : r("WAWebODS").incr(
                  "web.push_subscription.leftover_unsubscribed.login",
                ));
          break e;
        }
        if (e === "unsubscribe_false") {
          (r("WAWebODS").incr(
            "web.push_subscription.leftover_unsubscribe_false",
          ),
            n
              ? r("WAWebODS").incr(
                  "web.push_subscription.leftover_unsubscribe_false.root",
                )
              : r("WAWebODS").incr(
                  "web.push_subscription.leftover_unsubscribe_false.login",
                ));
          break e;
        }
        if (e === "unsubscribe_skipped") {
          (r("WAWebODS").incr(
            "web.push_subscription.leftover_unsubscribe_skipped",
          ),
            n
              ? r("WAWebODS").incr(
                  "web.push_subscription.leftover_unsubscribe_skipped.root",
                )
              : r("WAWebODS").incr(
                  "web.push_subscription.leftover_unsubscribe_skipped.login",
                ));
          break e;
        }
        if (e === "unsubscribe_failed") {
          (r("WAWebODS").incr(
            "web.push_subscription.leftover_unsubscribe_failed",
          ),
            n
              ? r("WAWebODS").incr(
                  "web.push_subscription.leftover_unsubscribe_failed.root",
                )
              : r("WAWebODS").incr(
                  "web.push_subscription.leftover_unsubscribe_failed.login",
                ));
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    ((l.removeLeftoverPushSubscription = s), (l.countUnsubscribeFailure = c));
  },
  98,
);
