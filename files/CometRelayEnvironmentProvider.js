__d(
  "CometRelayEnvironmentProvider",
  ["CometRelay", "CometRelayEnvironment", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react"));
    function u(e) {
      var t = e.children,
        n = e.environment;
      return s.jsx(o("CometRelay").RelayEnvironmentProvider, {
        environment: n || r("CometRelayEnvironment"),
        children: t,
      });
    }
    ((u.displayName = u.name + " [from " + i.id + "]"), (l.default = u));
  },
  98,
);
