__d(
  "PagePermissionTaskGroups",
  ["fbt", "$InternalEnum"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = (461340961883703).toString(),
      u = n("$InternalEnum")({
        PartialAccess: "partial_access",
        FacebookAccess: "facebook_access",
        FullControl: "full_control",
      }),
      c = [
        {
          groupID: u.PartialAccess,
          groupLabel: s._(/*BTDS*/ ""),
          isTaskInGroup: function (n, r) {
            return r.taskPermissionType === "PARTIAL_ACCESS_TASK" && n !== e;
          },
        },
        {
          groupID: u.FacebookAccess,
          groupLabel: s._(/*BTDS*/ ""),
          isTaskInGroup: function (n) {
            return n === e;
          },
        },
        {
          groupID: u.FullControl,
          groupLabel: s._(/*BTDS*/ ""),
          isTaskInGroup: function (t, n) {
            return n.taskPermissionType === "FULL_CONTROL_TASK";
          },
        },
      ],
      d = c.map(function (e) {
        return e.groupID === u.PartialAccess
          ? babelHelpers.extends({}, e, { groupLabel: s._(/*BTDS*/ "") })
          : e;
      });
    function m(e) {
      return e ? d : c;
    }
    ((l.ProfilePlusPermissionTaskGroupID = u),
      (l.profilePlusPermissionTaskGroups = c),
      (l.getProfilePlusPermissionTaskGroups = m));
  },
  226,
);
