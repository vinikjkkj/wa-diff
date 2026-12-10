__d(
  "WAWebOrgViewerRoleUtils",
  ["WAWebSchemaOrg"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.viewerRole;
      return (
        t === o("WAWebSchemaOrg").OrgMemberRole.Creator ||
        t === o("WAWebSchemaOrg").OrgMemberRole.Admin
      );
    }
    function s(e) {
      return (e == null ? void 0 : e.isMemberDirectoryEnabled) === !0;
    }
    ((l.canViewerAdministerOrg = e), (l.canReadOrgDirectory = s));
  },
  98,
);
