__d(
  "WAWebCustomerManagerAccessClose",
  [
    "fbt",
    "WAWebCmd",
    "WAWebCustomerManagerOffline",
    "WAWebCustomerManagerSurfaceCloseQpl",
    "WAWebDrawerManager",
    "WAWebDrawerManagerGlobalContext",
    "WAWebNavBarTypes",
    "WAWebToast.react",
    "WAWebToastManager",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react"));
    function c(e) {
      d(
        e,
        o("WAWebCustomerManagerOffline").isCustomerManagerKnownOffline()
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ ""),
      );
    }
    function d(e, t) {
      var n;
      e == null ||
        ((n = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
          "fullscreen",
        )) == null
          ? void 0
          : n.isCurrentDrawer(e)) !== !0 ||
        (o("WAWebToastManager").ToastManager.open(
          u.jsx(o("WAWebToast.react").Toast, {
            id: o("WAWebToast.react").genId(),
            msg: t,
          }),
        ),
        o(
          "WAWebCustomerManagerSurfaceCloseQpl",
        ).markCustomerManagerClosingByCode(),
        o("WAWebDrawerManager").DrawerManager.closeDrawerFullscreen(),
        o("WAWebCmd").Cmd.setActiveNavBarItem(
          o("WAWebNavBarTypes").NavBarItems.Chats,
        ));
    }
    ((l.closeCustomerManagerAfterAccessLookupFailure = c),
      (l.closeCurrentCustomerManagerWithToast = d));
  },
  226,
);
