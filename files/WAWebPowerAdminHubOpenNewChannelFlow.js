__d(
  "WAWebPowerAdminHubOpenNewChannelFlow",
  [
    "WAWebDrawerManager",
    "WAWebKeyboardTabUtils",
    "WAWebOpenNewsletterCreationFlow",
    "WAWebPowerAdminHubNewChannelDrawer.react",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e, t) {
      t === void 0 &&
        (t = function (t) {
          return t();
        });
      var n = !1;
      o("WAWebOpenNewsletterCreationFlow").openNewsletterCreationFlow({
        tosAcceptCallback: function (i) {
          t(function () {
            n ||
              !e() ||
              ((n = !0),
              o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
                s.jsx(r("WAWebPowerAdminHubNewChannelDrawer.react"), {
                  adminFunnelLogger: i,
                }),
                {
                  focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE,
                  disableRotateFocus: !0,
                },
              ));
          });
        },
      });
    }
    l.openPowerAdminHubNewChannelFlow = u;
  },
  98,
);
