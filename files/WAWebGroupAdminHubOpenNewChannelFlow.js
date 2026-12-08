__d(
  "WAWebGroupAdminHubOpenNewChannelFlow",
  [
    "WAWebCmd",
    "WAWebDrawerManager",
    "WAWebGroupAdminHubNewChannelDrawer.react",
    "WAWebKeyboardTabUtils",
    "WAWebNavBarTypes",
    "WAWebOpenNewsletterCreationFlow",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e) {
      var t = !1;
      o("WAWebOpenNewsletterCreationFlow").openNewsletterCreationFlow({
        tosAcceptCallback: function (a) {
          t ||
            !e() ||
            ((t = !0),
            o("WAWebCmd").Cmd.setActiveNavBarItem(
              o("WAWebNavBarTypes").NavBarItems.Chats,
            ),
            o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
              s.jsx(r("WAWebGroupAdminHubNewChannelDrawer.react"), {
                adminFunnelLogger: a,
              }),
              {
                focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE,
                disableRotateFocus: !0,
              },
            ));
        },
      });
    }
    l.openGroupAdminHubNewChannelFlow = u;
  },
  98,
);
