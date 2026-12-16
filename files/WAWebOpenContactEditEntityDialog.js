__d(
  "WAWebOpenContactEditEntityDialog",
  [
    "WAWebContactEditDrawer.react",
    "WAWebNoop",
    "WAWebUsernameWorkerCompatibleGatingUtils",
    "WDSDialogBridge",
    "gkx",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = '[data-testid="chat-info-drawer"] [data-testid="btn-closer-drawer"]';
    function c(e, t) {
      return (e == null ? void 0 : e.isExistingContact) !== !0 ||
        !r("gkx")("8066") ||
        o("WAWebUsernameWorkerCompatibleGatingUtils").usernameContactUIEnabled()
        ? !1
        : (o("WDSDialogBridge").openWDSDialogWithLifetime(
            s.jsx(r("WAWebContactEditDrawer.react"), {
              afterDeleteExit: d,
              contactData: e,
              isEntityDialog: !0,
              onSave: r("WAWebNoop"),
              origin: t,
            }),
            r("WAWebNoop"),
          ),
          !0);
    }
    function d() {
      var e,
        t = document.activeElement;
      (t != null && t !== document.body) ||
        (e = document.querySelector(u)) == null ||
        e.focus();
    }
    l.maybeOpenContactEditEntityDialog = c;
  },
  98,
);
