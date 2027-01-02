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
    var e = '[data-wds-dialog-part="close"] button',
      s = null;
    function u(e, t) {
      (t === void 0 && (t = r("WAWebNoop")),
        m(e, t),
        (s = o("WDSDialogBridge").getWDSDialogOpenCount()));
    }
    function c(e, t) {
      t === void 0 && (t = r("WAWebNoop"));
      var n = function (t) {
          var e = t.target;
          if (
            e instanceof Element &&
            e.closest(o("WDSDialogBridge").WDS_DIALOG_OVERLAY_SELECTOR) != null
          ) {
            var n;
            (a(), (n = d(e)) == null || n.focus());
          }
        },
        a = function () {
          return document.removeEventListener("focusin", n);
        };
      (u(e, function () {
        (a(), t());
      }),
        document.addEventListener("focusin", n));
    }
    function d(t) {
      var n,
        r,
        a,
        i =
          (n =
            (r =
              (a = t.closest(
                o("WDSDialogBridge").WDS_DIALOG_OVERLAY_SELECTOR,
              )) == null
                ? void 0
                : a.querySelector(e)) != null
              ? r
              : t.previousElementSibling) != null
            ? n
            : t.nextElementSibling;
      return i instanceof HTMLElement ? i : null;
    }
    function m(e, t) {
      t === void 0 && (t = r("WAWebNoop"));
      var n = document.activeElement,
        a = o("WDSDialogDismissRegistry").registerDialogDismissBlocker(p);
      return o("WDSDialogBridge").openWDSDialogWithLifetime(
        e,
        function () {
          (a(),
            t(),
            self.setTimeout(function () {
              return f(n);
            }, o("WDSDialogBridge").DIALOG_EXIT_ANIMATION_DURATION));
        },
        null,
        { dismissOnOutsidePointer: !1, dismissOnWindowResize: !1 },
      );
    }
    function p() {
      var e = window,
        t = e.event;
      return t instanceof MouseEvent && t.detail > 1;
    }
    function _() {
      s != null && o("WDSDialogBridge").closeWDSDialogThen(s, r("WAWebNoop"));
    }
    function f(e) {
      var t = document.activeElement,
        n =
          t == null ||
          t === document.body ||
          t.closest(o("WDSDialogBridge").WDS_DIALOG_OVERLAY_SELECTOR) != null ||
          (t === e && t.closest("#" + r("WDSToastContainerID")) != null),
        a = o("WAWebOrgAdminPageFocus").findOrgAdminPage(document);
      n && a != null && o("WAWebOrgAdminPageFocus").focusOrgAdminPage(a);
    }
    ((l.openOrgAdminDialog = u),
      (l.openOrgAdminDialogOnCancel = c),
      (l.openOrgAdminDialogWithLifetime = m),
      (l.closeOrgAdminDialog = _));
  },
  98,
);
