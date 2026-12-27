__d(
  "WAWebOrgAdminInvitePeopleToGroupsMessage",
  ["fbt", "WAWebOrgAdminGroupName", "WAWebOrgAdminPeopleMessages"],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      return e.length === 1
        ? s._(/*BTDS*/ "", [
            s._param(
              "group name",
              o("WAWebOrgAdminGroupName").getOrgAdminGroupName(e[0].subject),
            ),
          ])
        : s._(/*BTDS*/ "", [s._plural(e.length, "group count")]);
    }
    function u(e, t) {
      if (e.length === 1) {
        var n = e[0],
          r = n.addResult,
          a = n.emailedRosterEntryIDs,
          i = n.group;
        return o(
          "WAWebOrgAdminPeopleMessages",
        ).getOrgAdminAddPeopleToGroupMessage(
          o("WAWebOrgAdminGroupName").getOrgAdminGroupName(i.subject),
          r,
          t.length,
          a.length,
        );
      }
      var l = e.flatMap(function (e) {
        var t = e.addResult,
          n = e.group;
        return (t == null ? void 0 : t.failedMemberCount) === 0 ? [] : [n];
      });
      if (l.length === 0) return { message: m(e), success: !0 };
      var s = e.every(function (e) {
        var t = e.addResult;
        return (
          (t == null ? void 0 : t.failedMemberCount) === 0 ||
          (t == null ? void 0 : t.needsGroupAdmin) === !0
        );
      });
      return { message: s ? c(l, e.length) : d(l, e.length), success: !1 };
    }
    function c(e, t) {
      return e.length === 1
        ? s._(/*BTDS*/ "", [
            s._param(
              "group name",
              o("WAWebOrgAdminGroupName").getOrgAdminGroupName(e[0].subject),
            ),
          ])
        : s._(/*BTDS*/ "", [
            s._param("number of groups that failed", e.length, [0]),
            s._plural(t, "number"),
            s._plural(e.length),
          ]);
    }
    function d(e, t) {
      return e.length === 1
        ? s._(/*BTDS*/ "", [
            s._param(
              "group name",
              o("WAWebOrgAdminGroupName").getOrgAdminGroupName(e[0].subject),
            ),
          ])
        : s._(/*BTDS*/ "", [
            s._param("number of groups that failed", e.length, [0]),
            s._plural(t, "number"),
          ]);
    }
    function m(e) {
      var t = new Set(
          e.flatMap(function (e) {
            var t = e.reachedPeople;
            return t.map(function (e) {
              var t = e.key;
              return t;
            });
          }),
        ).size,
        n = e.filter(function (e) {
          var t = e.reachedPeople;
          return t.length > 0;
        }).length,
        r = e.some(function (e) {
          var t,
            n = e.addResult;
          return (
            ((t = n == null ? void 0 : n.invitedMemberCount) != null ? t : 0) >
            0
          );
        });
      return t === 0
        ? r
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "")
        : r
          ? s._(/*BTDS*/ "", [
              s._plural(t, "number of people"),
              s._plural(n, "number of groups"),
            ])
          : s._(/*BTDS*/ "", [
              s._plural(t, "number of people"),
              s._plural(n, "number of groups"),
            ]);
    }
    ((l.getOrgAdminInvitingPeopleToGroupsMessage = e),
      (l.getOrgAdminInvitePeopleToGroupsMessage = u));
  },
  226,
);
