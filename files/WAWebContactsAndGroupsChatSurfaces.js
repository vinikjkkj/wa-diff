__d(
  "WAWebContactsAndGroupsChatSurfaces",
  ["WAWebCmd", "WAWebVoipWindowConstants"],
  function (t, n, r, o, a, i, l) {
    var e = [],
      s = !1;
    function u(t) {
      return (
        e.length === 0 &&
          o("WAWebVoipWindowConstants").sidebarVisibilityEmitter.on(
            "change",
            d,
          ),
        (e = [].concat(e, [t])),
        d(),
        function () {
          ((e = e.filter(function (e) {
            return e !== t;
          })),
            e.length === 0 &&
              o("WAWebVoipWindowConstants").sidebarVisibilityEmitter.off(
                "change",
                d,
              ),
            d());
        }
      );
    }
    function c(t) {
      for (var n = e.length - 1; n >= 0; n--) {
        var r = e[n](t);
        if (r !== !1) return r;
      }
      return !1;
    }
    function d() {
      var t =
        e.length > 0 && !o("WAWebVoipWindowConstants").getIsChatPanelVisible();
      t !== s &&
        ((s = t),
        t
          ? o("WAWebCmd").Cmd.setSurfaceInterceptor(c)
          : o("WAWebCmd").Cmd.clearSurfaceInterceptor(c));
    }
    l.addContactsAndGroupsChatSurface = u;
  },
  98,
);
