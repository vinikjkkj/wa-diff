__d(
  "WAWebStatusNavigateTo",
  [
    "WAWebAdaptiveLayoutGatingUtils",
    "WAWebDrawerManager",
    "WAWebInsetPanesGatingUtils",
    "WAWebStatusDrawerFlowLoadable",
    "cr:17802",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e) {
      (n("cr:17802") == null || n("cr:17802").primeStatusTabReadiness(),
        o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
          o("WAWebAdaptiveLayoutGatingUtils").shouldUseDrawerDescriptor()
            ? { descriptorType: "status" }
            : s.jsx(
                o("WAWebStatusDrawerFlowLoadable").StatusDrawerFlowLoadable,
                { onBack: o("WAWebDrawerManager").closeDrawerLeft },
              ),
          babelHelpers.extends(
            {
              disableRotateFocus: !0,
              transition: "pop-drawer-fast",
              focusOnUnMount: !0,
            },
            o("WAWebInsetPanesGatingUtils").getNavTabDrawerOptions(),
          ),
        ),
        e == null || e());
    }
    l.navigateToStatus = u;
  },
  98,
);
