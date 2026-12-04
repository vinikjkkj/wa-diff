__d(
  "WAWebOpenNewGroupFlowAction",
  [
    "WAWebAdaptiveLayoutGatingUtils",
    "WAWebDrawerManager",
    "WAWebModalManager",
    "WAWebReachoutTimelockRestrictedModalLoadable",
    "WAWebReachoutTimelockUtils",
    "WAWebRootNewGroupFlow.react",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e) {
      return o("WAWebReachoutTimelockUtils").isUserReachoutTimelocked()
        ? (o("WAWebModalManager").ModalManager.open(
            s.jsx(
              o("WAWebReachoutTimelockRestrictedModalLoadable")
                .ReachoutTimelockRestrictedModalLoadable,
              {},
            ),
          ),
          !1)
        : (e == null || e(),
          o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
            o("WAWebAdaptiveLayoutGatingUtils").shouldUseDrawerDescriptor()
              ? { descriptorType: "new_group", isSubFlow: !1 }
              : s.jsx(r("WAWebRootNewGroupFlow.react"), { isSubFlow: !1 }),
          ),
          !0);
    }
    l.openNewGroupFlow = u;
  },
  98,
);
