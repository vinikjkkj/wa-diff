__d(
  "WAWebOrgAdminPageFocus",
  ["WAWebUim", "WDSDialogBridge"],
  function (t, n, r, o, a, i, l) {
    var e = 1e3;
    function s(e) {
      var t;
      return (t = e == null ? void 0 : e.querySelector('h2[tabindex="-1"]')) !=
        null
        ? t
        : e == null
          ? void 0
          : e.querySelector("main");
    }
    function u(e) {
      _(e) ||
        (e.hasAttribute("tabindex") ||
          ((e.tabIndex = -1),
          e.addEventListener("blur", function t() {
            document.activeElement !== e &&
              (e.removeAttribute("tabindex"), e.removeEventListener("blur", t));
          })),
        e.focus({ preventScroll: !0 }));
    }
    function c(t) {
      var n = document.activeElement,
        r = function () {
          return t.removeEventListener("focusin", o);
        },
        o = function (o) {
          var e = o.relatedTarget,
            a = o.target;
          a === t.querySelector("header button") &&
            (r(),
            e !== n &&
              e instanceof HTMLElement &&
              (o.stopPropagation(), e.focus({ preventScroll: !0 })));
        };
      (t.addEventListener("focusin", o), self.setTimeout(r, e));
    }
    function d(e, t) {
      e == null || e.focus();
      var n = t == null ? void 0 : t.closest("main");
      document.activeElement === document.body && n != null && u(n);
    }
    function m(e) {
      e == null ||
        e.scrollIntoView == null ||
        e.scrollIntoView({ block: "center" });
    }
    function p(e) {
      e != null && (e.scrollTop = 0);
    }
    function _(e) {
      return g(e) != null;
    }
    function f(e) {
      var t = g(e);
      return (
        t == null || t.activate(),
        t == null || t.requestFocus(),
        t != null
      );
    }
    function g(e) {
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
          !h(n)
        );
      });
    }
    function h(e) {
      return (
        !o("WDSDialogBridge").isWDSDialogOpen() &&
        e.closest(o("WDSDialogBridge").WDS_DIALOG_OVERLAY_SELECTOR) != null
      );
    }
    ((l.findOrgAdminPage = s),
      (l.focusOrgAdminPage = u),
      (l.keepFocusInOpenedPage = c),
      (l.focusOrgAdminControl = d),
      (l.scrollToOrgAdminError = m),
      (l.scrollToOrgAdminListTop = p),
      (l.isOrgAdminCovered = _),
      (l.focusOrgAdminLayerAbove = f));
  },
  98,
);
