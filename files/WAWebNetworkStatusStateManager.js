__d(
  "WAWebNetworkStatusStateManager",
  ["WACrossPortalStateManager"],
  function (t, n, r, o, a, i, l) {
    var e = o("WACrossPortalStateManager").defineCrossPortalState(
        "networkStatus",
        !0,
      ),
      s = o("WACrossPortalStateManager").defineCrossPortalState(
        "browserOnLine",
        !0,
      ),
      u = o("WACrossPortalStateManager").defineCrossPortalState(
        "networkOfflineCause",
        null,
      );
    ((l.networkStatusStateManager = e),
      (l.browserOnLineStateManager = s),
      (l.networkOfflineCauseStateManager = u));
  },
  98,
);
