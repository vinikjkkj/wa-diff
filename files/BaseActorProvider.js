__d(
  "BaseActorProvider",
  [
    "CometRelay",
    "CometRouterDispatcherContextFactory.react",
    "CometTransientDialogProvider.react",
    "FBLogger",
    "RelayEnvironmentFactoryProvider",
    "react",
    "usePrevious",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.useMemo,
      d = u.useState;
    function m(e) {
      return function () {
        throw r("FBLogger")("groups_comet").mustfixThrow(
          "You are %s the Actor from a React component that is not a descendent of ActorProvider.",
          e,
        );
      };
    }
    var p = s.createContext({ get: m("reading"), set: m("setting") });
    function _(e) {
      var t = e.relayEnvironmentFactory,
        n = e.actorEnvironmentKey_DO_NOT_USE_UNLESS_YOU_KNOW_WHAT_YOU_ARE_DOING,
        a = e.children,
        i = e.initialActorID,
        l = e.readonly,
        u = e.scope,
        m = l === void 0 ? !1 : l,
        _ = d(i),
        f = _[0],
        g = _[1],
        h = r("usePrevious")(u),
        y = r("usePrevious")(i),
        C = o(
          "RelayEnvironmentFactoryProvider",
        ).useRelayEnvironmentFactoryWithFallback(t),
        b = C.getForActorID(f, n),
        v = y != null && y !== i,
        S = h != null && h !== u;
      (v || S) && f !== i && g(i);
      var R = c(
        function () {
          return {
            get: function () {
              return f;
            },
            set: function (t) {
              if (m === !0) {
                r("FBLogger")("groups_comet").mustfix(
                  "You tried to update the Actor ID, but the <ActorProvider /> closest to your useActor() call has a read-only Actor ID. To fix this, wrap the React tree that you want to set an Actor ID for with your own <ActorProvider />.",
                );
                return;
              }
              g(t);
            },
          };
        },
        [f, m],
      );
      return s.jsx(p.Provider, {
        value: R,
        children: s.jsx(o("CometRelay").RelayEnvironmentProvider, {
          environment: b,
          getEnvironmentForActor: C.getForActor,
          children: s.jsx(r("CometRouterDispatcherContextFactory.react"), {
            actorID: f,
            children: s.jsx(r("CometTransientDialogProvider.react"), {
              children: a,
            }),
          }),
        }),
      });
    }
    ((_.displayName = _.name + " [from " + i.id + "]"),
      (l.ActorContext = p),
      (l.BaseActorProvider = _));
  },
  98,
);
