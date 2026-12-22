__d(
  "WAWebOpenGroupMuseMemberScreen",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebLazyLoadedRetriable",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = r("WAWebLazyLoadedRetriable")(function () {
        return p().load();
      }, "WAWebGroupMuseMemberScreenOpener"),
      c = !1;
    function d(t) {
      u()
        .then(function (e) {
          return e.openGroupMuseMemberScreenAfterNotices(t);
        })
        .catch(function (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[GroupMuseMemberScreens] the member screen failed to open",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("group-muse-member-screen-open-failed");
        });
    }
    function m() {
      c ||
        ((c = !0),
        p()
          .load()
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[GroupMuseMemberScreens] the member screen code failed to preload",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("group-muse-member-screen-preload-failed");
          }));
    }
    function p() {
      return r("JSResourceForInteraction")(
        "WAWebGroupMuseMemberScreenOpener",
      ).__setRef("WAWebOpenGroupMuseMemberScreen");
    }
    ((l.openGroupMuseMemberScreen = d), (l.preloadGroupMuseMemberScreens = m));
  },
  98,
);
