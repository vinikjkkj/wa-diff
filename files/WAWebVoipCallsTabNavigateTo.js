__d(
  "WAWebVoipCallsTabNavigateTo",
  [
    "WAWebAdaptiveLayoutGatingUtils",
    "WAWebDrawerManager",
    "WAWebInsetPanesGatingUtils",
    "WAWebKeyboardTabUtils",
    "WAWebVoipCallsTabDrawerFlowLoadable",
    "cr:17805",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e) {
      var t = e.clearUnreadActivity;
      (n("cr:17805") == null || n("cr:17805").primeCallsTabReadiness(),
        o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
          o("WAWebAdaptiveLayoutGatingUtils").shouldUseDrawerDescriptor()
            ? { descriptorType: "calls_tab" }
            : s.jsx(
                o("WAWebVoipCallsTabDrawerFlowLoadable")
                  .VoipCallsTabDrawerFlowLoadable,
                { onBack: o("WAWebDrawerManager").closeDrawerLeft },
              ),
          babelHelpers.extends(
            {
              focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE,
              transition: "pop-drawer-fast",
              disableRotateFocus: !0,
            },
            o("WAWebInsetPanesGatingUtils").getNavTabDrawerOptions(),
          ),
        ),
        t == null || t());
    }
    l.navigateToVoipCallsTab = u;
  },
  98,
);
