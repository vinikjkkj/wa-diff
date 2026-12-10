__d(
  "WAWebContactsAndGroupsIntroAction",
  ["WAWebContactsAndGroupsIntroDialog.react", "WDSDialogBridge", "react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = { dismissOnWindowResize: !1 };
    function c(e) {
      var t = null,
        n = function (n) {
          a.isCurrent() && ((t = n), a.close());
        },
        a = o("WDSDialogBridge").openWDSDialogWithLifetime(
          s.jsx(r("WAWebContactsAndGroupsIntroDialog.react"), { onExit: n }),
          function () {
            return e(t != null ? t : "other");
          },
          null,
          u,
        );
      return { close: n };
    }
    l.openContactsAndGroupsIntro = c;
  },
  98,
);
