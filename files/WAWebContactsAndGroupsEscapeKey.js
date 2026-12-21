__d(
  "WAWebContactsAndGroupsEscapeKey",
  ["WAWebDomElementIsTextField", "WAWebUim", "WDSDialogBridge"],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n) {
      return (
        e === o("WAWebUim").DismissReason.UIM_INTERACTION &&
        (t == null ? void 0 : t.type) === "keydown" &&
        !u(t.target) &&
        (!o("WAWebDomElementIsTextField").isTextField(t.target) ||
          s(n, t.target))
      );
    }
    function s(e, t) {
      return e != null && t instanceof Node && e.contains(t);
    }
    function u(e) {
      return (
        e instanceof Element &&
        e.closest(
          '[role="dialog"], [aria-modal="true"], [role="menu"], ' +
            o("WDSDialogBridge").WDS_DIALOG_OVERLAY_SELECTOR,
        ) != null
      );
    }
    ((l.isEscapeForPage = e), (l.isInDialog = u));
  },
  98,
);
