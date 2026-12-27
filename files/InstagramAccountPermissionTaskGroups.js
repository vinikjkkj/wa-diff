__d(
  "InstagramAccountPermissionTaskGroups",
  ["fbt", "$InternalEnum"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = new Set([(0x690b1cbfa15f4).toString()]),
      u = new Set([(0x580c1bb4cafa0).toString()]),
      c = n("$InternalEnum")({
        BusinessToolsAccess: "business_tools_access",
        InstagramAppAccess: "instagram_app_access",
        InstagramAppAdminAccess: "instagram_app_admin_access",
      }),
      d = [
        {
          groupID: c.BusinessToolsAccess,
          groupLabel: s._(/*BTDS*/ ""),
          isTaskInGroup: function (n) {
            return !e.has(n) && !u.has(n);
          },
        },
        {
          groupID: c.InstagramAppAccess,
          groupLabel: s._(/*BTDS*/ ""),
          isTaskInGroup: function (n) {
            return e.has(n);
          },
        },
        {
          groupID: c.InstagramAppAdminAccess,
          groupLabel: s._(/*BTDS*/ ""),
          isTaskInGroup: function (t) {
            return u.has(t);
          },
        },
      ];
    ((l.InstagramAccountPermissionTaskGroupID = c),
      (l.InstagramAccountPermissionTaskGroups = d));
  },
  226,
);
