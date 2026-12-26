__d(
  "WAWebOrgAdminGroupInfoMemberActions",
  ["WAWebOrgAdminPersonName", "WAWebOrgAdminRemovePersonDialog.react"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.changeMemberRole,
        n = e.closeMember,
        r = e.hasPrivateDirectory,
        a = e.orgID,
        i = e.orgName,
        l = e.removePerson,
        s = e.rosterEntries,
        u = e.showMemberRole;
      return {
        removePerson: function (t) {
          return o(
            "WAWebOrgAdminRemovePersonDialog.react",
          ).openOrgAdminRemovePersonDialog({
            hasPrivateDirectory: r,
            name: o("WAWebOrgAdminPersonName").getOrgAdminPersonName(
              t.member,
              t,
            ),
            onRemove: function (t) {
              return void l(a, t).then(function (e) {
                e && t.memberLID != null && n(t.memberLID);
              });
            },
            orgName: i,
            person: t,
            rosterEntries: s,
          });
        },
        setMemberRole: function (n, r) {
          return void t(n, r).then(function (e) {
            e && u(n.lid, r);
          });
        },
      };
    }
    l.getOrgAdminGroupInfoMemberActions = e;
  },
  98,
);
