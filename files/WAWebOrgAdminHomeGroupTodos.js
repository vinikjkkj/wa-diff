__d(
  "WAWebOrgAdminHomeGroupTodos",
  [
    "fbt",
    "WAWebMiscGatingUtils",
    "WAWebOrgAdminGroupInvitesNotSent",
    "WAWebOrgAdminGroupStatus",
    "WDSIconIcGroup.react",
    "WDSIconIcMail.react",
    "WDSIconWdsIcPersonPending.react",
  ],
  function (t, n, r, o, a, i, l, s) {
    function e(e, t, n) {
      var a = o("WAWebOrgAdminGroupInvitesNotSent").countInvitesNotSent(t);
      return a === 0
        ? []
        : [
            {
              Icon: r("WDSIconIcMail.react"),
              actionLabel: s._(/*BTDS*/ ""),
              body: s._(/*BTDS*/ "", [s._plural(a, "invite count")]),
              ids: t.flatMap(function (t) {
                var n = t.group,
                  r = t.people;
                return r.map(function (t) {
                  var r = t.key;
                  return e + ":invites_not_sent:" + n.gid + ":" + r;
                });
              }),
              kind: "invites_not_sent",
              onPress: n,
              title: s._(/*BTDS*/ ""),
            },
          ];
    }
    function u(e, t, n) {
      var o = t.reduce(function (e, t) {
        var n = t.requests;
        return e + n.length;
      }, 0);
      return o === 0
        ? []
        : [
            {
              Icon: r("WDSIconWdsIcPersonPending.react"),
              actionLabel: s._(/*BTDS*/ ""),
              body: s._(/*BTDS*/ "", [s._plural(o)]),
              ids: t.flatMap(function (t) {
                var n = t.chat,
                  r = t.requests;
                return r.map(function (t) {
                  var r = t.id;
                  return (
                    e + ":join_requests:" + n.id.toString() + ":" + r.toString()
                  );
                });
              }),
              kind: "join_requests",
              onPress: n,
              title: s._(/*BTDS*/ "", [s._plural(o, "request count")]),
            },
          ];
    }
    function c(e, t, n) {
      var a = t.filter(o("WAWebOrgAdminGroupStatus").isGroupAtMemberLimit),
        i = a.length;
      return i === 0
        ? []
        : [
            {
              Icon: r("WDSIconIcGroup.react"),
              actionLabel: f(),
              body: s._(/*BTDS*/ "", [s._plural(i)]),
              ids: a.map(function (t) {
                var n = t.gid;
                return e + ":at_member_limit:" + n;
              }),
              kind: "at_member_limit",
              onPress: n,
              title: s._(/*BTDS*/ "", [s._plural(i, "group count")]),
            },
          ];
    }
    function d(e, t, n) {
      var a = t.filter(o("WAWebOrgAdminGroupStatus").isGroupNearMemberLimit),
        i = a.length;
      return i === 0
        ? []
        : [
            {
              Icon: r("WDSIconIcGroup.react"),
              actionLabel: f(),
              body: _(),
              ids: a.map(function (t) {
                var n = t.gid;
                return e + ":near_member_limit:" + n;
              }),
              kind: "near_member_limit",
              onPress: n,
              title: s._(/*BTDS*/ "", [s._plural(i, "group count")]),
            },
          ];
    }
    function m(e, t, n) {
      var o = t.size;
      return o === 0
        ? []
        : [
            {
              Icon: r("WDSIconIcGroup.react"),
              actionLabel: f(),
              body: s._(/*BTDS*/ "", [s._plural(o)]),
              ids: Array.from(t, function (t) {
                return e + ":quiet:" + t;
              }),
              kind: "quiet",
              onPress: n,
              title: s._(/*BTDS*/ "", [s._plural(o, "group count")]),
            },
          ];
    }
    function p(e, t, n) {
      var o = t.size;
      return o === 0
        ? []
        : [
            {
              Icon: r("WDSIconIcGroup.react"),
              actionLabel: f(),
              body: s._(/*BTDS*/ "", [s._plural(o)]),
              ids: Array.from(t, function (t) {
                return e + ":only_admin:" + t;
              }),
              kind: "only_admin",
              onPress: n,
              title: s._(/*BTDS*/ "", [s._plural(o, "group count")]),
            },
          ];
    }
    function _() {
      return s._(/*BTDS*/ "", [
        s._plural(
          o("WAWebMiscGatingUtils").getGroupSizeLimit(),
          "member limit",
        ),
      ]);
    }
    function f() {
      return s._(/*BTDS*/ "");
    }
    ((l.getInvitesNotSentTodos = e),
      (l.getJoinRequestsTodos = u),
      (l.getFullGroupsTodos = c),
      (l.getNearMemberLimitTodos = d),
      (l.getQuietGroupsTodos = m),
      (l.getOnlyAdminTodos = p));
  },
  226,
);
