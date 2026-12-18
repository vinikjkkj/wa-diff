__d(
  "WAWebBizAdCreationSettingsReturn",
  [
    "FBLogger",
    "WAWebCmd",
    "WAWebDocumentFlushed",
    "WAWebDrawerManagerGlobalContext",
    "WAWebFocusTracer",
    "WAWebKeyboardTabUtils",
    "WAWebNavBarTypes",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      var e = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
          "left",
        ),
        t = e == null ? void 0 : e.drawer;
      if (!(e == null || t == null)) {
        var n = e.allowRotateFocusEscape,
          a = e.drawerContext,
          i = e.escapable,
          l = !1;
        return function () {
          l ||
            ((l = !0),
            (async function (e, r, l, u, c, d) {
              var m = o(
                "WAWebDrawerManagerGlobalContext",
              ).getGlobalDrawerManager("fullscreen");
              if (
                !(m == null || !(await m.closeDrawer(m.getCurrentDrawerId())))
              ) {
                var p =
                  (e = o(
                    "WAWebDrawerManagerGlobalContext",
                  ).getGlobalDrawerManager("mid")) == null
                    ? void 0
                    : e.getCurrentDrawerId();
                await o("WAWebDocumentFlushed").documentFlushed();
                var _ = o(
                  "WAWebDrawerManagerGlobalContext",
                ).getGlobalDrawerManager("left");
                if (
                  !(
                    _ == null ||
                    _.getCurrentDrawerId() != null ||
                    ((r = o(
                      "WAWebDrawerManagerGlobalContext",
                    ).getGlobalDrawerManager("fullscreen")) == null
                      ? void 0
                      : r.getCurrentDrawerId()) != null ||
                    ((l = o(
                      "WAWebDrawerManagerGlobalContext",
                    ).getGlobalDrawerManager("mid")) == null
                      ? void 0
                      : l.getCurrentDrawerId()) !== p
                  )
                ) {
                  var f = await _.openDrawer(t, {
                    allowRotateFocusEscape: n === !0,
                    escapable: i,
                    focusOnUnMount: !0,
                    focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE,
                    newDrawerContext: a,
                  });
                  if (f) {
                    var g = _.getCurrentDrawerId();
                    (await o("WAWebDocumentFlushed").documentFlushed(),
                      g != null &&
                        (u = o(
                          "WAWebDrawerManagerGlobalContext",
                        ).getGlobalDrawerManager("left")) != null &&
                        u.isCurrentDrawer(g) &&
                        ((c = o(
                          "WAWebDrawerManagerGlobalContext",
                        ).getGlobalDrawerManager("mid")) == null
                          ? void 0
                          : c.getCurrentDrawerId()) === p &&
                        ((d = o(
                          "WAWebDrawerManagerGlobalContext",
                        ).getGlobalDrawerManager("fullscreen")) == null
                          ? void 0
                          : d.getCurrentDrawerId()) == null &&
                        (o("WAWebCmd").Cmd.setActiveNavBarItem(
                          o("WAWebNavBarTypes").NavBarItems.Settings,
                        ),
                        s()));
                  }
                }
              }
            })()
              .catch(function (e) {
                r("FBLogger")("wa_ctwa_web")
                  .catching(r("getErrorSafe")(e))
                  .mustfix(
                    "Unable to restore Settings after the native ads flow",
                  );
              })
              .finally(function () {
                l = !1;
              }));
        };
      }
    }
    function s() {
      var e = document.querySelector('[data-testid="settings-advertise"]');
      e instanceof HTMLElement && r("WAWebFocusTracer").focus(e);
    }
    l.captureSettingsReturn = e;
  },
  98,
);
