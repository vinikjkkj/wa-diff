__d(
  "WAWebContactsAndGroupsAboutActions",
  [
    "WAWebContactsAndGroupsAboutDialog.react",
    "WAWebModalManager",
    "WAWebNoop",
    "WAWebTextStatusEditModalLoadable",
    "WAWebWamEnumAboutEntrypointType",
    "WDSDialogBridge",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e) {
      o("WAWebModalManager").ModalManager.open(
        s.jsx(
          o("WAWebTextStatusEditModalLoadable").TextStatusEditModalLoadable,
          {
            entrypoint: o("WAWebWamEnumAboutEntrypointType")
              .ABOUT_ENTRYPOINT_TYPE.CONTACTS_TAB,
            promptKey: e,
          },
        ),
      );
    }
    function c(e, t) {
      var n = null;
      n = o("WDSDialogBridge").openWDSDialogWithLifetime(
        s.jsx(r("WAWebContactsAndGroupsAboutDialog.react"), {
          contactId: e,
          onDismiss: function () {
            var e;
            return (e = n) == null ? void 0 : e.close();
          },
        }),
        r("WAWebNoop"),
        t,
      );
    }
    ((l.openAboutEditorFromContactsAndGroups = u),
      (l.openContactAboutFromContactsAndGroups = c));
  },
  98,
);
