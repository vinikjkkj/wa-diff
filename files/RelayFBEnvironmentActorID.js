__d(
  "RelayFBEnvironmentActorID",
  ["invariant", "react-relay/relay-hooks/useRelayEnvironment"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      var t = e.options;
      return (
        (t != null && t.actorID != null) ||
          s(
            0,
            47961,
            t == null ? "missing options" : "missing options.actorID",
            typeof e.configName == "string" ? e.configName : "<missing>",
          ),
        typeof t.actorID == "string" || s(0, void 0),
        t.actorID
      );
    }
    function u(e) {
      var t = e.options;
      return t == null || t.actorID == null
        ? null
        : (typeof t.actorID == "string" || s(0, 163031), t.actorID);
    }
    function c() {
      var t = r("react-relay/relay-hooks/useRelayEnvironment")();
      return e(t);
    }
    function d() {
      var e = r("react-relay/relay-hooks/useRelayEnvironment")();
      return u(e);
    }
    ((l.getActorID = e),
      (l.getActorIDNullable = u),
      (l.useActorID = c),
      (l.useActorIDNullable = d));
  },
  98,
);
