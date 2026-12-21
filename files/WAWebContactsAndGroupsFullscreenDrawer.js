__d(
  "WAWebContactsAndGroupsFullscreenDrawer",
  ["WAWebContactsAndGroupsLastSeen", "WAWebDrawerManagerGlobalContext"],
  function (t, n, r, o, a, i, l) {
    function e() {
      var e;
      return (
        ((e = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
          "fullscreen",
        )) == null
          ? void 0
          : e.existsDrawer()) === !0
      );
    }
    function s() {
      return (
        o("WAWebContactsAndGroupsLastSeen").isContactsAndGroupsOpen() && !e()
      );
    }
    ((l.isFullscreenDrawerOpen = e), (l.isContactsAndGroupsClosing = s));
  },
  98,
);
