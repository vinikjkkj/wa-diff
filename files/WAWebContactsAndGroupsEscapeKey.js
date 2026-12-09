__d(
  "WAWebContactsAndGroupsEscapeKey",
  ["WAWebDomElementIsTextField", "WAWebUim", "WDSDialogBridge"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return (
        e === o("WAWebUim").DismissReason.UIM_INTERACTION &&
        (t == null ? void 0 : t.type) === "keydown" &&
        !s(t.target) &&
        !o("WAWebDomElementIsTextField").isTextField(t.target)
      );
    }
    function s(e) {
      return (
        e instanceof Element &&
        e.closest(
          '[role="dialog"], [aria-modal="true"], [role="menu"], ' +
            o("WDSDialogBridge").WDS_DIALOG_OVERLAY_SELECTOR,
        ) != null
      );
    }
    ((l.isEscapeForPage = e), (l.isInDialog = s));
  },
  98,
);
