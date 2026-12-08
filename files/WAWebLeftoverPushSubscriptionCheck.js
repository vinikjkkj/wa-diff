__d(
  "WAWebLeftoverPushSubscriptionCheck",
  [
    "JSResourceForInteraction",
    "WACustomError",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebEnvironment",
    "WAWebLoggedOutStoredAccountId",
    "WAWebODS",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 3e3;
    async function c(e) {
      var t = { step: "lookup", isAbandoned: !1, remover: null };
      try {
        if (!d()) return;
        var n = o("WAWebLoggedOutStoredAccountId").readOrphanAccountId();
        (e === "login"
          ? r("WAWebODS").incr("web.push_subscription.leftover_check_ran.login")
          : r("WAWebODS").incr("web.push_subscription.leftover_check_ran.root"),
          await o("WAPromiseTimeout").promiseTimeout(m(t, e, n), u));
      } catch (n) {
        ((t.isAbandoned = !0), _(t, e, n));
      }
    }
    function d() {
      if (r("WAWebEnvironment").isWindows) return !1;
      try {
        return r("justknobx")._("8975");
      } catch (e) {
        return !1;
      }
    }
    async function m(e, t, n) {
      var r,
        o,
        a = await ((r = window.navigator.serviceWorker) == null ||
        r.getRegistration == null
          ? void 0
          : r.getRegistration()),
        i = await (a == null ||
        (o = a.pushManager) == null ||
        o.getSubscription == null
          ? void 0
          : o.getSubscription());
      if (i != null) {
        e.step = "load";
        var l = await p();
        ((e.remover = l),
          (e.step = "unsubscribe"),
          await l.removeLeftoverPushSubscription(
            i,
            t,
            function () {
              return e.isAbandoned;
            },
            n,
          ));
      }
    }
    function p() {
      return r("JSResourceForInteraction")(
        "WAWebLoggedOutPushSubscriptionCleanup",
      )
        .__setRef("WAWebLeftoverPushSubscriptionCheck")
        .load();
    }
    function _(e, t, n) {
      e: {
        if (e.step === "lookup") {
          f(t, n);
          break e;
        }
        if (e.step === "load") {
          g(t, n);
          break e;
        }
        if (e.step === "unsubscribe") {
          var r;
          (r = e.remover) == null || r.countUnsubscribeFailure(t, n);
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e.step,
        );
      }
    }
    function f(t, n) {
      var a = t === "root";
      (n instanceof o("WACustomError").TimeoutError
        ? (r("WAWebODS").incr(
            "web.push_subscription.leftover_lookup_timed_out",
          ),
          a
            ? r("WAWebODS").incr(
                "web.push_subscription.leftover_lookup_timed_out.root",
              )
            : r("WAWebODS").incr(
                "web.push_subscription.leftover_lookup_timed_out.login",
              ))
        : (r("WAWebODS").incr("web.push_subscription.leftover_lookup_failed"),
          a
            ? r("WAWebODS").incr(
                "web.push_subscription.leftover_lookup_failed.root",
              )
            : r("WAWebODS").incr(
                "web.push_subscription.leftover_lookup_failed.login",
              )),
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[push-notification] leftover push subscription lookup failed",
              ])),
          )
          .catching(r("getErrorSafe")(n)));
    }
    function g(e, t) {
      var n = e === "root";
      (t instanceof o("WACustomError").TimeoutError
        ? (r("WAWebODS").incr(
            "web.push_subscription.leftover_cleanup_load_timed_out",
          ),
          n
            ? r("WAWebODS").incr(
                "web.push_subscription.leftover_cleanup_load_timed_out.root",
              )
            : r("WAWebODS").incr(
                "web.push_subscription.leftover_cleanup_load_timed_out.login",
              ))
        : (r("WAWebODS").incr(
            "web.push_subscription.leftover_cleanup_load_failed",
          ),
          n
            ? r("WAWebODS").incr(
                "web.push_subscription.leftover_cleanup_load_failed.root",
              )
            : r("WAWebODS").incr(
                "web.push_subscription.leftover_cleanup_load_failed.login",
              )),
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[push-notification] leftover push subscription cleanup failed to load",
              ])),
          )
          .catching(r("getErrorSafe")(t)));
    }
    ((l.LEFTOVER_CLEANUP_TIMEOUT_MS = u),
      (l.unsubscribeLeftoverPushSubscription = c));
  },
  98,
);
