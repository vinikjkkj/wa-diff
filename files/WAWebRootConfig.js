__d(
  "WAWebRootConfig",
  [
    "CometRootInitClient",
    "WAWebCometBuildRoot",
    "WAWebDeferredAppBootstrap",
    "justknobx",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")("CometRootDeferredShared").__setRef(
        "WAWebRootConfig",
      ),
      s = o("CometRootInitClient").makeInitClient({
        postInit: [o("WAWebDeferredAppBootstrap").bootstrapAppWhenLoaded],
      }),
      u = {
        DeferredRoot: e,
        buildRootComponent: function (t, n) {
          return o("WAWebCometBuildRoot").buildRootComponent(t, n, d());
        },
        disableVisualCompletion: !0,
        initClient: function (t) {
          return d()
            ? o("WAWebDeferredAppBootstrap").bootstrapAppWhenLoaded()
            : s(t);
        },
        initDarkMode: null,
        strictModeEnabled: !1,
      },
      c = u;
    function d() {
      return r("justknobx")._("6879");
    }
    l.default = c;
  },
  98,
);
