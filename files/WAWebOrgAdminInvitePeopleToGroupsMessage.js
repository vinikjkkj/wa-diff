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
      var n = t.length === 1,
        r = e.filter(function (e) {
          var t = e.addResult;
          return (t == null ? void 0 : t.failedMemberCount) !== 0;
        }),
        a = n && r.length > 0 ? r : e;
      if (e.some(d))
        return {
          message: a.length === 1 ? m(a[0], t.length) : f(n),
          success: !1,
        };
      if (a.length === 1) {
        var i = a[0],
          l = i.addResult,
          s = i.emailedRosterEntryIDs,
          u = i.group;
        return o(
          "WAWebOrgAdminPeopleMessages",
        ).getOrgAdminAddPeopleToGroupMessage(
          o("WAWebOrgAdminGroupName").getOrgAdminGroupName(u.subject),
          l,
          t.length,
          s.length,
        );
      }
      var c = r.map(function (e) {
        var t = e.group;
        return t;
      });
      if (c.length === 0) return { message: y(e, n), success: !0 };
      var p = e.every(function (e) {
        var t = e.addResult;
        return (
          (t == null ? void 0 : t.failedMemberCount) === 0 ||
          (t == null ? void 0 : t.needsGroupAdmin) === !0
        );
      });
      return {
        message: p ? g(c, e.length, n) : h(c, e.length, n),
        success: !1,
      };
    }
    function c(e, t) {
      return e === t
        ? s._(/*BTDS*/ "", [s._plural(e, "number")])
        : s._(/*BTDS*/ "", [
            s._param("number of groups left out", e, [0]),
            s._param("number of all groups", t, [0]),
            s._plural(e),
          ]);
    }
    function d(e) {
      var t,
        n = e.addResult;
      return (
        ((t = n == null ? void 0 : n.unconfirmedEmailCount) != null ? t : 0) > 0
      );
    }
    function m(e, t) {
      var n = e.addResult,
        r = e.group,
        a = n != null ? n : {},
        i = a.addedMemberCount,
        l = i === void 0 ? 0 : i,
        u = a.alreadyMemberCount,
        c = u === void 0 ? 0 : u,
        d = a.unconfirmedEmailCount,
        m = d === void 0 ? 0 : d,
        g = o("WAWebOrgAdminGroupName").getOrgAdminGroupName(r.subject),
        h = t - c - m;
      return h > 0 && h === l
        ? s._(/*BTDS*/ "", [
            s._plural(l, "number of people added"),
            s._param("group name", g),
            s._param("what is not known about the others", _(m)),
          ])
        : h > 0
          ? f(!1)
          : p(g, m);
    }
    function p(e, t) {
      return t === 1
        ? s._(/*BTDS*/ "", [s._param("group name", e)])
        : s._(/*BTDS*/ "", [s._param("group name", e)]);
    }
    function _(e) {
      return e === 1 ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function f(e) {
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function g(e, t, n) {
      return n
        ? s._(/*BTDS*/ "", [
            s._param("number of groups that failed", e.length, [0]),
            s._plural(t, "number"),
          ])
        : e.length === 1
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
    function h(e, t, n) {
      return n
        ? s._(/*BTDS*/ "", [
            s._param("number of groups that failed", e.length, [0]),
            s._plural(t, "number"),
          ])
        : e.length === 1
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
    function y(e, t) {
      var n = new Set(
          e.flatMap(function (e) {
            var t = e.reachedPeople;
            return t.map(function (e) {
              var t = e.key;
              return t;
            });
          }),
        ).size,
        r = e.filter(function (e) {
          var t = e.reachedPeople;
          return t.length > 0;
        }).length,
        o = e.some(function (e) {
          var t,
            n = e.addResult;
          return (
            ((t = n == null ? void 0 : n.invitedMemberCount) != null ? t : 0) >
            0
          );
        });
      return n === 0 && t
        ? o
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "")
        : n === 0
          ? o
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "")
          : o
            ? s._(/*BTDS*/ "", [
                s._plural(n, "number of people"),
                s._plural(r, "number of groups"),
              ])
            : s._(/*BTDS*/ "", [
                s._plural(n, "number of people"),
                s._plural(r, "number of groups"),
              ]);
    }
    ((l.getOrgAdminInvitingPeopleToGroupsMessage = e),
      (l.getOrgAdminInvitePeopleToGroupsMessage = u),
      (l.getOrgAdminLeftOutGroupsMessage = c),
      (l.getUnconfirmedInvitesToGroupMessage = p),
      (l.getUnconfirmedInvitesMessage = f));
  },
  226,
);
