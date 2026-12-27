__d(
  "WAWebOrgAdminDialogAction",
  [
    "WAWebNoop",
    "WAWebOrgAdminPageFocus",
    "WDSDialogBridge",
    "WDSDialogDismissRegistry",
    "WDSToastContainerID",
  ],
  function (t, n, r, o, a, i, l) {
    var e = null;
    function s(t, n) {
      (n === void 0 && (n = r("WAWebNoop")),
        u(t, n),
        (e = o("WDSDialogBridge").getWDSDialogOpenCount()));
    }
    function u(e, t) {
      t === void 0 && (t = r("WAWebNoop"));
      var n = document.activeElement,
        a = o("WDSDialogDismissRegistry").registerDialogDismissBlocker(c);
      return o("WDSDialogBridge").openWDSDialogWithLifetime(
        e,
        function () {
          (a(),
            t(),
            self.setTimeout(function () {
              return m(n);
            }, o("WDSDialogBridge").DIALOG_EXIT_ANIMATION_DURATION));
        },
        null,
        { dismissOnOutsidePointer: !1, dismissOnWindowResize: !1 },
      );
    }
    function c() {
      var e = window,
        t = e.event;
      return t instanceof MouseEvent && t.detail > 1;
    }
    function d() {
      e != null && o("WDSDialogBridge").closeWDSDialogThen(e, r("WAWebNoop"));
    }
    function m(e) {
      var t = document.activeElement,
        n =
          t == null ||
          t === document.body ||
          t.closest(o("WDSDialogBridge").WDS_DIALOG_OVERLAY_SELECTOR) != null ||
          (t === e && t.closest("#" + r("WDSToastContainerID")) != null),
        a = o("WAWebOrgAdminPageFocus").findOrgAdminPage(document);
      n && a != null && o("WAWebOrgAdminPageFocus").focusOrgAdminPage(a);
    }
    ((l.openOrgAdminDialog = s),
      (l.openOrgAdminDialogWithLifetime = u),
      (l.closeOrgAdminDialog = d));
  },
  98,
);
