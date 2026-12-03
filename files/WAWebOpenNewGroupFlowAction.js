__d(
  "WAWebOpenNewGroupFlowAction",
  [
    "WAWebAdaptiveLayoutGatingUtils",
    "WAWebDrawerManager",
    "WAWebModalManager",
    "WAWebNewGroupFlowLoadable",
    "WAWebReachoutTimelockRestrictedModalLoadable",
    "WAWebReachoutTimelockUtils",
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
              : s.jsx(o("WAWebNewGroupFlowLoadable").NewGroupFlowLoadable, {
                  onEnd: o("WAWebDrawerManager").closeDrawerLeft,
                  onCreateGroup: async function (t) {
                    try {
                      var e = await t;
                      e != null &&
                        o("WAWebDrawerManager").DrawerManager.closeDrawerLeft();
                    } catch (e) {}
                  },
                  isSubFlow: !1,
                }),
          ),
          !0);
    }
    l.openNewGroupFlow = u;
  },
  98,
);
