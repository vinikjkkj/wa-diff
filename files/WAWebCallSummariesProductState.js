__d(
  "WAWebCallSummariesProductState",
  ["WAWebAECompanionGating", "WAWebCmd", "WAWebCoexProductStateStore", "react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e || (e = o("react"))).useSyncExternalStore;
    function u() {
      var e;
      return (
        o("WAWebAECompanionGating").isCoexStateSyncEnabled() &&
        ((e = o("WAWebCoexProductStateStore").getCoexProductState()) == null
          ? void 0
          : e.surfaces.includes("callSummaries")) === !0
      );
    }
    function c() {
      return s(d, u);
    }
    function d(e) {
      return (
        o("WAWebCoexProductStateStore").subscribeToCoexProductStateChanges(e),
        o("WAWebCmd").Cmd.on("on_ab_props_update_from_bridge", e),
        function () {
          (o(
            "WAWebCoexProductStateStore",
          ).unsubscribeFromCoexProductStateChanges(e),
            o("WAWebCmd").Cmd.off("on_ab_props_update_from_bridge", e));
        }
      );
    }
    ((l.isCallSummariesOn = u), (l.useWAWebIsCallSummariesOn = c));
  },
  98,
);
