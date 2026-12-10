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
        var n = e.drawerContext,
          a = !1;
        return function () {
          a ||
            ((a = !0),
            (async function (e, r, a, i, l, u) {
              var c = o(
                "WAWebDrawerManagerGlobalContext",
              ).getGlobalDrawerManager("fullscreen");
              if (
                !(c == null || !(await c.closeDrawer(c.getCurrentDrawerId())))
              ) {
                var d =
                  (e = o(
                    "WAWebDrawerManagerGlobalContext",
                  ).getGlobalDrawerManager("mid")) == null
                    ? void 0
                    : e.getCurrentDrawerId();
                await o("WAWebDocumentFlushed").documentFlushed();
                var m = o(
                  "WAWebDrawerManagerGlobalContext",
                ).getGlobalDrawerManager("left");
                if (
                  !(
                    m == null ||
                    m.getCurrentDrawerId() != null ||
                    ((r = o(
                      "WAWebDrawerManagerGlobalContext",
                    ).getGlobalDrawerManager("fullscreen")) == null
                      ? void 0
                      : r.getCurrentDrawerId()) != null ||
                    ((a = o(
                      "WAWebDrawerManagerGlobalContext",
                    ).getGlobalDrawerManager("mid")) == null
                      ? void 0
                      : a.getCurrentDrawerId()) !== d
                  )
                ) {
                  var p = await m.openDrawer(t, {
                    focusOnUnMount: !0,
                    focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE,
                    newDrawerContext: n,
                  });
                  if (p) {
                    var _ = m.getCurrentDrawerId();
                    (await o("WAWebDocumentFlushed").documentFlushed(),
                      _ != null &&
                        (i = o(
                          "WAWebDrawerManagerGlobalContext",
                        ).getGlobalDrawerManager("left")) != null &&
                        i.isCurrentDrawer(_) &&
                        ((l = o(
                          "WAWebDrawerManagerGlobalContext",
                        ).getGlobalDrawerManager("mid")) == null
                          ? void 0
                          : l.getCurrentDrawerId()) === d &&
                        ((u = o(
                          "WAWebDrawerManagerGlobalContext",
                        ).getGlobalDrawerManager("fullscreen")) == null
                          ? void 0
                          : u.getCurrentDrawerId()) == null &&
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
                a = !1;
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
