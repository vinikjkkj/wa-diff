__d(
  "WAWebOrgAdminDialogAction",
  ["WAWebFocusTracer", "WDSDialogBridge"],
  function (t, n, r, o, a, i, l) {
    var e = null;
    function s(t, n) {
      (n == null
        ? o("WDSDialogBridge").openWDSDialog(t)
        : o("WDSDialogBridge").openWDSDialogWithLifetime(t, n),
        (e = o("WDSDialogBridge").getWDSDialogOpenCount()));
    }
    function u() {
      e != null && o("WDSDialogBridge").closeWDSDialogThen(e, c);
    }
    function c() {
      var e = document.activeElement,
        t =
          e == null ||
          e === document.body ||
          e.closest(o("WDSDialogBridge").WDS_DIALOG_OVERLAY_SELECTOR) != null,
        n = document.querySelector("main");
      t &&
        n != null &&
        ((n.tabIndex = -1),
        n.addEventListener(
          "blur",
          function () {
            return n.removeAttribute("tabindex");
          },
          { once: !0 },
        ),
        r("WAWebFocusTracer").focus(n, { preventScroll: !0 }));
    }
    ((l.openOrgAdminDialog = s), (l.closeOrgAdminDialog = u));
  },
  98,
);
