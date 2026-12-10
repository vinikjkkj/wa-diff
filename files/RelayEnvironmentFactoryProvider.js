__d(
  "RelayEnvironmentFactoryProvider",
  ["CometRelayEnvironmentFactory", "FBLogger", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e.useContext;
    function c() {
      return (
        r("FBLogger")("comet_root").warn(
          "RelayEnvironmentFactoryContext called without parent provider - using CometRelayEnvironmentFactory as fallback",
        ),
        o("CometRelayEnvironmentFactory").CometRelayEnvironmentFactory
      );
    }
    var d = s.createContext(null);
    function m() {
      var e = u(d);
      return e || c();
    }
    function p(e) {
      var t = u(d);
      return t || e || c();
    }
    function _(e) {
      var t = e.children,
        n = e.factory;
      return s.jsx(d.Provider, { value: n, children: t });
    }
    ((_.displayName = _.name + " [from " + i.id + "]"),
      (l.useRelayEnvironmentFactory = m),
      (l.useRelayEnvironmentFactoryWithFallback = p),
      (l.RelayEnvironmentFactoryProvider = _));
  },
  98,
);
