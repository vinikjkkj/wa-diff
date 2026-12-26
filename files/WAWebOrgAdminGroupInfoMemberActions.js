__d(
  "WAWebOrgAdminGroupInfoMemberActions",
  ["WAWebOrgAdminPersonName", "WAWebOrgAdminRemovePersonDialog.react"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.changeMemberRole,
        n = e.closeMember,
        r = e.groupsByMemberLID,
        a = e.hasPrivateDirectory,
        i = e.orgID,
        l = e.orgName,
        s = e.removePerson,
        u = e.rosterEntries,
        c = e.showMemberRole;
      return {
        removePerson: function (t) {
          return o(
            "WAWebOrgAdminRemovePersonDialog.react",
          ).openOrgAdminRemovePersonDialog({
            groupsByMemberLID: r,
            hasPrivateDirectory: a,
            name: o("WAWebOrgAdminPersonName").getOrgAdminPersonName(
              t.member,
              t,
            ),
            onRemove: function (t) {
              return void s(i, t).then(function (e) {
                e && t.memberLID != null && n(t.memberLID);
              });
            },
            orgName: l,
            person: t,
            rosterEntries: u,
          });
        },
        setMemberRole: function (n, r) {
          return void t(n, r).then(function (e) {
            e && c(n.lid, r);
          });
        },
      };
    }
    l.getOrgAdminGroupInfoMemberActions = e;
  },
  98,
);
