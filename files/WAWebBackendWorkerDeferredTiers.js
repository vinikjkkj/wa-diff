__d(
  "WAWebBackendWorkerDeferredTiers",
  ["WALogger", "loadWebWorkerV4DeferredTiers"],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e) {
      e.onceOfflineDeliveryEnd(function () {
        return c("offline_delivery_end");
      });
    }
    function u(e) {
      e.isOfflineDeliveryEnd && c("init_state");
    }
    function c(t) {
      r("loadWebWorkerV4DeferredTiers")() &&
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[backend-worker] deferred tiers requested on ",
              "",
            ])),
          t,
        );
    }
    ((l.loadDeferredTiersOnOfflineDeliveryEnd = s),
      (l.loadDeferredTiersIfOfflineDeliveryEnded = u));
  },
  98,
);
