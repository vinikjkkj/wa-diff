__d(
  "WAWebContactsAndGroupsAboutActions",
  [
    "WAWebModalManager",
    "WAWebTextStatusEditModalLoadable",
    "WAWebWamEnumAboutEntrypointType",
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
    l.openAboutEditorFromContactsAndGroups = u;
  },
  98,
);
