__d(
  "WAWebRootConfig",
  [
    "ErrorGuard",
    "WAWebCometBuildRoot",
    "WAWebDeferredAppBootstrap",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("requireDeferred")("WAWebCometRootDeferred").__setRef(
        "WAWebRootConfig",
      ),
      u = {
        DeferredRoot: s,
        buildRootComponent: o("WAWebCometBuildRoot").buildRootComponent,
        disableVisualCompletion: !0,
        initClient: d,
        initDarkMode: null,
        strictModeEnabled: !1,
      },
      c = u;
    function d(t) {
      var n = t.traceAPI;
      ((e || (e = r("ErrorGuard"))).applyWithGuard(
        function () {
          return n.cancelTrace("wa_web_own_startup_metrics", !1);
        },
        null,
        [],
      ),
        o("WAWebDeferredAppBootstrap").bootstrapAppWhenLoaded());
    }
    l.default = c;
  },
  98,
);
