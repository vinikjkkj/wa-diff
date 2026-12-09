__d(
  "WAWebSmbAppointmentsPanelLoadable",
  [
    "JSResourceForInteraction",
    "WAWebCmd",
    "WAWebDrawerManager",
    "WAWebKeyboardTabUtils",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "WAWebLoadingDrawer.react",
    "WAWebNavBarTypes",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebSmbAppointmentsPanel.react",
        )
          .__setRef("WAWebSmbAppointmentsPanelLoadable")
          .load();
        return e;
      }, "SmbAppointmentsPanel"),
      c = r("WAWebLoadable")({
        loader: u,
        loading: function (t) {
          return s.jsx(r("WAWebLoadingDrawer.react"), { error: !!t.error });
        },
      });
    function d() {
      (o("WAWebCmd").Cmd.setActiveNavBarItem(
        o("WAWebNavBarTypes").NavBarItems.BizTools,
      ),
        o("WAWebDrawerManager").DrawerManager.openDrawerFullscreen(
          s.jsx(c, {}),
          { focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE },
        ));
    }
    ((l.WAWebSmbAppointmentsPanelLoadable = c),
      (l.openSmbAppointmentsPanel = d));
  },
  98,
);
