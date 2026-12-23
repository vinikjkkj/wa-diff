__d(
  "WAWebContactsAndGroupsRowRemovalFocus",
  ["WAWebContactsAndGroupsFocus", "WDSDialogBridge"],
  function (t, n, r, o, a, i, l) {
    var e =
        '[role="dialog"], [role="alertdialog"], [aria-modal="true"], [role="menu"], ' +
        o("WDSDialogBridge").WDS_DIALOG_OVERLAY_SELECTOR,
      s = "button, a[href], input, [tabindex]",
      u = "[data-contacts-and-groups-letter-heading]";
    function c(t) {
      var n;
      return t instanceof Element
        ? t.closest(e) != null
        : t instanceof Node &&
            ((n = t.parentElement) == null ? void 0 : n.closest(e)) != null;
    }
    function d(e) {
      return (
        o("WAWebContactsAndGroupsFocus").isFocusLost() ||
        m(document.activeElement, e)
      );
    }
    function m(e, t) {
      return e instanceof HTMLElement && e !== t && e.contains(t);
    }
    function p(e, t) {
      var n, r;
      return (n =
        (r = t.get(e)) == null || (r = r.querySelector(u)) == null
          ? void 0
          : r.querySelector(s)) != null
        ? n
        : null;
    }
    function _(e, t, n) {
      for (var r of e) {
        var o = f(t.get(r), n);
        if (o != null) return o;
      }
      return null;
    }
    function f(e, t) {
      var n, r;
      if (e == null) return null;
      var o = Array.from(e.querySelectorAll(s)).filter(function (e) {
        return e.closest(u) == null;
      });
      return (n =
        (r = o.find(function (e) {
          return t != null && e.getAttribute("data-testid") === t;
        })) != null
          ? r
          : o.find(function (e) {
              return e.tabIndex >= 0;
            })) != null
        ? n
        : null;
    }
    ((l.isInContactsAndGroupsOverlay = c),
      (l.isFocusLostFromContactsAndGroupsList = d),
      (l.isContactsAndGroupsListFallback = m),
      (l.findContactsAndGroupsLetterControl = p),
      (l.findContactsAndGroupsRowControl = _));
  },
  98,
);
