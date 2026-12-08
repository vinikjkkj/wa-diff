__d(
  "WAWebLoggedOutPushSubscriptionCleanup",
  [
    "WALogger",
    "WAWebLeftoverPushSubscriptionRemovalMark",
    "WAWebLoggedOutIsRegisteredCheck",
    "WAWebLoggedOutStoredAccountId",
    "WAWebODS",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(e, t, n, r) {
      if (!(await u(e))) {
        n() || d("unsubscribe_skipped", t);
        return;
      }
      if (
        o("WAWebLoggedOutIsRegisteredCheck").isRegisteredLightweight() &&
        (r == null ||
          o("WAWebLoggedOutStoredAccountId").readStoredAccountId() !== r)
      ) {
        m(t);
        return;
      }
      var a = e.unsubscribe();
      o(
        "WAWebLeftoverPushSubscriptionRemovalMark",
      ).markLeftoverPushSubscriptionRemoval(e.endpoint, a);
      var i = await a.finally(
        o("WAWebLeftoverPushSubscriptionRemovalMark")
          .clearLeftoverPushSubscriptionRemoval,
      );
      if (n()) {
        i && d("unsubscribed_late", t);
        return;
      }
      d(i ? "unsubscribed" : "unsubscribe_false", t);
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
        if (e === "unsubscribed_late") {
          (r("WAWebODS").incr(
            "web.push_subscription.leftover_unsubscribed_late",
          ),
            n
              ? r("WAWebODS").incr(
                  "web.push_subscription.leftover_unsubscribed_late.root",
                )
              : r("WAWebODS").incr(
                  "web.push_subscription.leftover_unsubscribed_late.login",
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
    function m(e) {
      (r("WAWebODS").incr(
        "web.push_subscription.leftover_unsubscribe_skipped_session",
      ),
        e === "root"
          ? r("WAWebODS").incr(
              "web.push_subscription.leftover_unsubscribe_skipped_session.root",
            )
          : r("WAWebODS").incr(
              "web.push_subscription.leftover_unsubscribe_skipped_session.login",
            ));
    }
    ((l.removeLeftoverPushSubscription = s), (l.countUnsubscribeFailure = c));
  },
  98,
);
