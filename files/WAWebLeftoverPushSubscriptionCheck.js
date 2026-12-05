__d(
  "WAWebLeftoverPushSubscriptionCheck",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebEnvironment",
    "WAWebLoggedOutIsRegisteredCheck",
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
        if (
          !d() ||
          o("WAWebLoggedOutIsRegisteredCheck").isRegisteredLightweight()
        )
          return;
        (e === "login"
          ? r("WAWebODS").incr("web.push_subscription.leftover_check_ran.login")
          : r("WAWebODS").incr("web.push_subscription.leftover_check_ran.root"),
          await o("WAPromiseTimeout").promiseTimeout(m(t, e), u));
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
    async function m(e, t) {
      var n,
        r,
        o = await ((n = window.navigator.serviceWorker) == null ||
        n.getRegistration == null
          ? void 0
          : n.getRegistration()),
        a = await (o == null ||
        (r = o.pushManager) == null ||
        r.getSubscription == null
          ? void 0
          : r.getSubscription());
      if (a != null) {
        e.step = "load";
        var i = await p();
        ((e.remover = i),
          (e.step = "unsubscribe"),
          await i.removeLeftoverPushSubscription(a, t, function () {
            return e.isAbandoned;
          }));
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
          g(n);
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
      (r("WAWebODS").incr("web.push_subscription.leftover_lookup_failed"),
        t === "root"
          ? r("WAWebODS").incr(
              "web.push_subscription.leftover_lookup_failed.root",
            )
          : r("WAWebODS").incr(
              "web.push_subscription.leftover_lookup_failed.login",
            ),
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[push-notification] leftover push subscription lookup failed",
              ])),
          )
          .catching(r("getErrorSafe")(n)));
    }
    function g(e) {
      (r("WAWebODS").incr("web.push_subscription.leftover_cleanup_load_failed"),
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[push-notification] leftover push subscription cleanup failed to load",
              ])),
          )
          .catching(r("getErrorSafe")(e)));
    }
    ((l.LEFTOVER_CLEANUP_TIMEOUT_MS = u),
      (l.unsubscribeLeftoverPushSubscription = c));
  },
  98,
);
