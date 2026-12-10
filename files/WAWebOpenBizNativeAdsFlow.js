__d(
  "WAWebOpenBizNativeAdsFlow",
  [
    "WAWebBizAdCreationReturnBoundary.react",
    "WAWebBizNativeAdsEntryTask",
    "WAWebBizNativeAdsQplHelpers",
    "WAWebBizNativeAdsTwoPhaseContainer.react",
    "WAWebCmd",
    "WAWebDrawerManager",
    "WAWebKeyboardTabUtils",
    "WAWebNavBarTypes",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e, t, n, a) {
      (o("WAWebBizNativeAdsQplHelpers").startAdsManagementQpl(!1),
        o("WAWebCmd").Cmd.setActiveNavBarItem(
          o("WAWebNavBarTypes").NavBarItems.AdCreation,
        ));
      var i = s.jsx(r("WAWebBizNativeAdsTwoPhaseContainer.react"), {
        boostTarget: n,
        entryPoint: e,
        flowID: t,
        sessionRequest: o(
          "WAWebBizNativeAdsEntryTask",
        ).getManagementFirstSessionRequest(e, t, n),
      });
      o("WAWebDrawerManager").DrawerManager.openDrawerFullscreen(
        a == null
          ? i
          : s.jsx(r("WAWebBizAdCreationReturnBoundary.react"), {
              onEnd: a,
              children: i,
            }),
        {
          focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE,
          transition: "slide-left",
        },
      );
    }
    l.default = u;
  },
  98,
);
