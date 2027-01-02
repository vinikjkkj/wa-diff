__d(
  "WAWebOpenOrgAdminInviteMembersModal",
  [
    "WAWebOrgAdminDialogAction",
    "WAWebOrgAdminInviteMembersModal.react",
    "WDSDialogBridge",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e, t) {
      o("WAWebOrgAdminDialogAction").openOrgAdminDialogOnCancel(
        s.jsx(r("WAWebOrgAdminInviteMembersModal.react"), {
          onClose: o("WDSDialogBridge").closeWDSDialog,
          onInviteMembers: e,
          rosterEntries: t,
        }),
      );
    }
    l.default = u;
  },
  98,
);
