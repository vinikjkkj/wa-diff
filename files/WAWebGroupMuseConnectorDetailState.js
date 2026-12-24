__d(
  "WAWebGroupMuseConnectorDetailState",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "loading"
        )
          return { kind: "loading" };
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "failed" &&
          "failure" in e
        ) {
          var n = e.failure;
          return { failure: n, kind: "failed" };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "loaded" &&
          "connectors" in e
        ) {
          var r,
            o = e.connectors;
          return {
            connector: (r = s(o, t.id)) != null ? r : t,
            kind: "connected",
          };
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function l(e, t) {
      return e.kind === "loaded" && s(e.connectors, t) == null;
    }
    function s(e, t) {
      return e.find(function (e) {
        return e.id === t && e.state === "connected";
      });
    }
    ((i.toGroupMuseConnectorDetail = e),
      (i.isGroupMuseConnectorDetailGone = l));
  },
  66,
);
