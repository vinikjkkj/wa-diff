__d(
  "createCometRelayBaseEntryPointEnvironmentProvider",
  ["FBLogger", "RelayFBEnvironmentActorID", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var a = function (i) {
        var a,
          l = i == null ? void 0 : i.actorEnvironmentKey,
          s = typeof l == "string" ? l : null,
          u = (a = i == null ? void 0 : i.actorID) != null ? a : t;
        if (u != null) return e.getForActorID(String(u), s, i);
        var c = n != null ? n : e.defaultEnvironment;
        if (c == null)
          throw r("err")("No default Relay environment found in factory");
        var d =
          s == null
            ? null
            : o("RelayFBEnvironmentActorID").getActorIDNullable(c);
        return (
          s != null &&
            d == null &&
            r("FBLogger")("comet_infra").mustfix(
              "Relay environment key %s has no actor; using the unkeyed environment",
              s,
            ),
          d == null ? c : e.getForActorID(d, s, i)
        );
      };
      return { getEnvironment: a };
    }
    l.default = e;
  },
  98,
);
