__d(
  "WAWebFileDropDrawerResource",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebDrawerManagerGlobalContext",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = r("JSResourceForInteraction")("WAWebFileDropDrawerFreeze").__setRef(
        "WAWebFileDropDrawerResource",
      ),
      c = null,
      d = null,
      m = null;
    function p() {
      d != null ||
        (d = C().catch(function (t) {
          return (
            (d = null),
            (m = "download"),
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[conversation-panel-file-drop] the drawer code did not load",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("conversation-file-drop-load-failed"),
            null
          );
        }));
    }
    function _() {
      return d != null ? d : Promise.resolve(null);
    }
    function f() {
      return c;
    }
    function g() {
      return (m === "download" && p(), m == null);
    }
    function h() {
      return m === "startup" || d == null;
    }
    function y() {
      var e, t;
      if (c != null) return c.isAnyMidDrawerOnScreen();
      var n = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
        "mid",
      );
      return (
        (n == null ? void 0 : n.getCurrentDrawerId()) != null ||
        (n == null ||
        (e = n.transitionHostRef) == null ||
        (e = e.current) == null
          ? void 0
          : e.firstElementChild) != null ||
        (n == null ||
        (t = n.uieRef.current) == null ||
        (t = t.getElement()) == null
          ? void 0
          : t.isConnected) === !0
      );
    }
    async function C() {
      var e = await u.load();
      try {
        return (e.startDrawerFreeze(), (m = null), (c = e), e);
      } catch (e) {
        return (
          (m = "startup"),
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[conversation-panel-file-drop] could not start drawer protection",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("conversation-file-drop-watch-start-failed"),
          null
        );
      }
    }
    ((l.preloadFileDropDrawer = p),
      (l.waitForFileDropDrawer = _),
      (l.getFileDropDrawer = f),
      (l.prepareFileDropDrawerForDrag = g),
      (l.isFileDropDrawerUnavailable = h),
      (l.isFileDropDrawerOnScreen = y));
  },
  98,
);
