__d(
  "WAWebLabelsDropdownNewList",
  [
    "Promise",
    "WALogger",
    "WAWebDrawerManager",
    "WAWebDrawerManagerGlobalContext",
    "WAWebNoop",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(t, a, i) {
      var l = r("WAWebNoop"),
        u = function (t) {
          (o("WAWebDrawerManager").closeDrawerLeft(),
            l((a == null ? void 0 : a(t, !1)) === !0));
        },
        c = !1,
        d = r("WAWebNoop"),
        m = function (t) {
          if (!c) {
            ((c = !0), u(t));
            return;
          }
          (d(), t != null && (a == null || a(t, !0)));
        },
        p = function () {
          c || ((c = !0), l(!1));
        },
        _ = t(m);
      (i(
        new (s || (s = n("Promise")))(function (e) {
          l = e;
        }),
      ),
        o("WAWebDrawerManager")
          .DrawerManager.openDrawerLeftAsync(_, {
            onDrawerIdAssigned: function (t) {
              if (
                !o("WAWebDrawerManagerGlobalContext").registerDrawerExit(t, p)
              ) {
                var e = o("WAWebDrawerManager").createOwnedLeftDrawerClose();
                (e.onDrawerIdAssigned(t),
                  (d = function () {
                    e.close();
                  }),
                  p());
              }
            },
          })
          .then(function (e) {
            e || p();
          })
          .catch(function (t) {
            (p(),
              o("WALogger")
                .ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "Failed to open New list drawer",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("labels-dropdown-new-list-drawer-open-failed"));
          }));
    }
    l.openNewListDrawer = u;
  },
  98,
);
