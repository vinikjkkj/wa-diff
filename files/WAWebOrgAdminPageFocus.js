__d(
  "WAWebOrgAdminPageFocus",
  ["WAWebUim", "WDSDialogBridge"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t;
      return (t = e == null ? void 0 : e.querySelector('h2[tabindex="-1"]')) !=
        null
        ? t
        : e == null
          ? void 0
          : e.querySelector("main");
    }
    function s(e) {
      d(e) ||
        (e.hasAttribute("tabindex") ||
          ((e.tabIndex = -1),
          e.addEventListener("blur", function t() {
            document.activeElement !== e &&
              (e.removeAttribute("tabindex"), e.removeEventListener("blur", t));
          })),
        e.focus({ preventScroll: !0 }));
    }
    function u(e) {
      e == null ||
        e.scrollIntoView == null ||
        e.scrollIntoView({ block: "center" });
    }
    function c(e) {
      e != null && (e.scrollTop = 0);
    }
    function d(e) {
      var t,
        n,
        r =
          (t =
            (n = o("WAWebUim").UIM.Manager.root) == null
              ? void 0
              : n.children) != null
            ? t
            : [];
      return r.some(function (t) {
        var n = t.getNode();
        return (
          n != null &&
          n.ownerDocument === document &&
          t.getState() === o("WAWebUim").UIMState.ACTIVE &&
          !n.contains(e) &&
          !e.contains(n) &&
          !m(n)
        );
      });
    }
    function m(e) {
      return (
        !o("WDSDialogBridge").isWDSDialogOpen() &&
        e.closest(o("WDSDialogBridge").WDS_DIALOG_OVERLAY_SELECTOR) != null
      );
    }
    ((l.findOrgAdminPage = e),
      (l.focusOrgAdminPage = s),
      (l.scrollToOrgAdminError = u),
      (l.scrollToOrgAdminListTop = c),
      (l.isOrgAdminCovered = d));
  },
  98,
);
