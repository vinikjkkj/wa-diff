__d(
  "CometSSRRenderingStateHooks",
  ["react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (e || (e = o("react"))).useSyncExternalStore,
      u = function () {
        return function () {};
      };
    function c() {
      return s(
        u,
        function () {
          return !0;
        },
        function () {
          return !1;
        },
      );
    }
    function d() {
      return !c();
    }
    ((l.useIsClientRendering = c), (l.useIsServerRenderingOrHydrating = d));
  },
  98,
);
