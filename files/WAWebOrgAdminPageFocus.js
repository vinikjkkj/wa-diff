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
      m(e) ||
        (e.hasAttribute("tabindex") ||
          ((e.tabIndex = -1),
          e.addEventListener("blur", function t() {
            document.activeElement !== e &&
              (e.removeAttribute("tabindex"), e.removeEventListener("blur", t));
          })),
        e.focus({ preventScroll: !0 }));
    }
    function u(e, t) {
      e == null || e.focus();
      var n = t == null ? void 0 : t.closest("main");
      document.activeElement === document.body && n != null && s(n);
    }
    function c(e) {
      e == null ||
        e.scrollIntoView == null ||
        e.scrollIntoView({ block: "center" });
    }
    function d(e) {
      e != null && (e.scrollTop = 0);
    }
    function m(e) {
      return _(e) != null;
    }
    function p(e) {
      var t = _(e);
      return (
        t == null || t.activate(),
        t == null || t.requestFocus(),
        t != null
      );
    }
    function _(e) {
      var t,
        n,
        r =
          (t =
            (n = o("WAWebUim").UIM.Manager.root) == null
              ? void 0
              : n.children) != null
            ? t
            : [];
      return r.findLast(function (t) {
        var n = t.getNode();
        return (
          n != null &&
          n.ownerDocument === document &&
          t.getState() === o("WAWebUim").UIMState.ACTIVE &&
          !n.contains(e) &&
          !e.contains(n) &&
          !f(n)
        );
      });
    }
    function f(e) {
      return (
        !o("WDSDialogBridge").isWDSDialogOpen() &&
        e.closest(o("WDSDialogBridge").WDS_DIALOG_OVERLAY_SELECTOR) != null
      );
    }
    ((l.findOrgAdminPage = e),
      (l.focusOrgAdminPage = s),
      (l.focusOrgAdminControl = u),
      (l.scrollToOrgAdminError = c),
      (l.scrollToOrgAdminListTop = d),
      (l.isOrgAdminCovered = m),
      (l.focusOrgAdminLayerAbove = p));
  },
  98,
);
