__d(
  "WAWebContactsAndGroupsChatSurfaces",
  [
    "WAWebCmd",
    "WAWebContactsAndGroupsFullscreenDrawer",
    "WAWebVoipWindowConstants",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["click", "keydown", "pointerdown", "wheel"],
      s = { capture: !0, passive: !0 },
      u = [],
      c = !1,
      d = 0;
    function m() {
      return d;
    }
    function p(t) {
      return (
        u.length === 0 &&
          (o("WAWebVoipWindowConstants").sidebarVisibilityEmitter.on(
            "change",
            g,
          ),
          e.forEach(function (e) {
            return document.addEventListener(e, _, s);
          })),
        (u = [].concat(u, [t])),
        g(),
        function () {
          ((u = u.filter(function (e) {
            return e !== t;
          })),
            u.length === 0 &&
              (o("WAWebVoipWindowConstants").sidebarVisibilityEmitter.off(
                "change",
                g,
              ),
              e.forEach(function (e) {
                return document.removeEventListener(e, _, s);
              })),
            g());
        }
      );
    }
    function _() {
      d++;
    }
    function f(e) {
      if (
        o("WAWebContactsAndGroupsFullscreenDrawer").isContactsAndGroupsClosing()
      )
        return !1;
      for (var t = u.length - 1; t >= 0; t--) {
        var n = u[t](e);
        if (n !== !1) return n;
      }
      return !1;
    }
    function g() {
      var e =
        u.length > 0 && !o("WAWebVoipWindowConstants").getIsChatPanelVisible();
      e !== c &&
        ((c = e),
        e
          ? o("WAWebCmd").Cmd.setSurfaceInterceptor(f)
          : o("WAWebCmd").Cmd.clearSurfaceInterceptor(f));
    }
    ((l.getContactsAndGroupsUserInputCount = m),
      (l.addContactsAndGroupsChatSurface = p));
  },
  98,
);
