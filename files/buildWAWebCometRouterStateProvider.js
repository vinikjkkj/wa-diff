__d(
  "buildWAWebCometRouterStateProvider",
  [
    "CometRouteCache",
    "CometRouteStore",
    "CometRouterErrorRoot_MISSING_FIXME",
    "CometRouterFocusRegion.react",
    "WAWebWindowsQueryParams",
    "absoluteToRelative",
    "buildBaseCometRouterStateProvider",
    "buildCometRouter",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        ErrorRoot: r("CometRouterErrorRoot_MISSING_FIXME"),
        LoadingStates: {},
        RouteActorToaster: null,
        RouterFocusRegion: r("CometRouterFocusRegion.react"),
      },
      s = -1,
      u = 36e5;
    function c() {
      var e = r("justknobx")._("5792");
      return !Number.isFinite(e) || e <= 0 ? s : Math.max(u, e);
    }
    function d(t) {
      var n,
        a,
        i = babelHelpers.extends({}, t, {
          cometRouterConstantsOverride: babelHelpers.extends(
            {
              NAVIGATION_COUNT_THRESHOLD: s,
              REFRESH_ON_CLIENT_CONSISTENCY: !1,
              RELOAD_RESOURCE_THRESHOLD: c(),
            },
            t.cometRouterConstantsOverride,
          ),
          persistentParameters: [].concat(
            o("WAWebWindowsQueryParams").WINDOWS_QUERY_PARAMS,
            (n = t.persistentParameters) != null ? n : [],
          ),
          uiComponents: (a = t.uiComponents) != null ? a : e,
        });
      r("CometRouteCache").install(
        r("absoluteToRelative")(window.location.href),
        t.initialRootRoute,
      );
      var l = r("buildCometRouter")(i, r("CometRouteStore"));
      return r("buildBaseCometRouterStateProvider")(l, p, i);
    }
    var m = [function () {}, { current: null }];
    function p() {
      return m;
    }
    l.default = d;
  },
  98,
);
