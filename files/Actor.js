__d(
  "Actor",
  ["BaseActorProvider", "CometRelayEnvironmentFactory", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e.useContext;
    function c(e) {
      return s.jsx(
        o("BaseActorProvider").BaseActorProvider,
        babelHelpers.extends({}, e, {
          relayEnvironmentFactory: o("CometRelayEnvironmentFactory")
            .CometRelayEnvironmentFactory,
          children: e.children,
        }),
      );
    }
    c.displayName = c.name + " [from " + i.id + "]";
    function d() {
      var e = u(o("BaseActorProvider").ActorContext);
      return [e.get(), e.set];
    }
    ((l.ActorProvider = c), (l.useActor = d));
  },
  98,
);
