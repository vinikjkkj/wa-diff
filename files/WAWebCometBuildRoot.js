__d(
  "WAWebCometBuildRoot",
  [
    "invariant",
    "Actor",
    "CometErrorBoundary.react",
    "CometPageContent.react",
    "CometPlaceholder.react",
    "CometRelayEnvironmentFactory",
    "CurrentUser",
    "RelayEnvironmentFactoryProvider",
    "buildWAWebCometRouterStateProvider",
    "react",
    "useCometRouterState",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react"));
    function c(e, t) {
      var n = r("buildWAWebCometRouterStateProvider")(
          babelHelpers.extends({}, e, {
            disableTimeSpentLogging: !0,
            initialLoadTraceId: t,
            initialTimeSpentMetadata: null,
            relayEnvironmentFactory: o("CometRelayEnvironmentFactory")
              .CometRelayEnvironmentFactory,
          }),
        ),
        a = r("CurrentUser").getID();
      function l() {
        return u.jsx(r("CometErrorBoundary.react"), {
          context: { project: "comet_platform_root_boundary" },
          type: "fatal",
          children: u.jsx(
            o("RelayEnvironmentFactoryProvider")
              .RelayEnvironmentFactoryProvider,
            {
              factory: o("CometRelayEnvironmentFactory")
                .CometRelayEnvironmentFactory,
              children: u.jsx(n, {
                children: u.jsx(o("Actor").ActorProvider, {
                  initialActorID: a,
                  readonly: !0,
                  children: u.jsx(d, {}),
                }),
              }),
            },
          ),
        });
      }
      return ((l.displayName = l.name + " [from " + i.id + "]"), l);
    }
    function d() {
      var e = r("useCometRouterState")();
      return (
        e != null || s(0, 197734),
        u.jsx(r("CometPlaceholder.react"), {
          fallback: null,
          name: i.id,
          children: u.jsx(r("CometPageContent.react"), { routerState: e }),
        })
      );
    }
    ((d.displayName = d.name + " [from " + i.id + "]"),
      (l.buildRootComponent = c));
  },
  98,
);
