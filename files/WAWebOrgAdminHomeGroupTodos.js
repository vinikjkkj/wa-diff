__d(
  "WAWebOrgAdminHomeGroupTodos",
  [
    "fbt",
    "WAWebMiscGatingUtils",
    "WAWebOrgAdminBulkGroupTags",
    "WAWebOrgAdminGroupInvitesNotSent",
    "WAWebOrgAdminGroupStatus",
    "WDSIconIcGroup.react",
    "WDSIconIcGroupAdd.react",
    "WDSIconIcMail.react",
    "WDSIconWdsIcPersonPending.react",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react"));
    function c(e, t, n) {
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
    function d(e, t, n, o, a) {
      return o == null || t.length === 0
        ? []
        : [
            {
              Icon: r("WDSIconIcGroupAdd.react"),
              actionLabel: s._(/*BTDS*/ ""),
              body: s._(/*BTDS*/ ""),
              disabled: a,
              ids: [e + ":create_groups"],
              kind: "create_groups",
              onPress: function () {
                return o(t.length === 1 ? t[0] : null);
              },
              title: m(t, n),
            },
          ];
    }
    function m(e, t) {
      var n = e.map(function (e) {
          return u.jsx(
            "bdi",
            {
              children: o(
                "WAWebOrgAdminBulkGroupTags",
              ).getOrgAdminBulkGroupTagLabel(e, t),
            },
            e,
          );
        }),
        r = n[0],
        a = n[1];
      return a == null
        ? s._(/*BTDS*/ "", [s._param("field name", r)])
        : s._(/*BTDS*/ "", [
            s._param("field name", r),
            s._param("second field name", a),
          ]);
    }
    function p(e, t, n) {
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
    function _(e, t, n) {
      var o = t.size;
      return o === 0
        ? []
        : [
            {
              Icon: r("WDSIconIcGroup.react"),
              actionLabel: C(),
              body: s._(/*BTDS*/ "", [s._plural(o)]),
              ids: Array.from(t, function (t) {
                return e + ":at_member_limit:" + t;
              }),
              kind: "at_member_limit",
              onPress: n,
              title: s._(/*BTDS*/ "", [s._plural(o, "group count")]),
            },
          ];
    }
    function f(e, t, n, a) {
      var i = t.filter(function (e) {
          return o("WAWebOrgAdminGroupStatus").isGroupNearMemberLimit(e, n);
        }),
        l = i.length;
      return l === 0
        ? []
        : [
            {
              Icon: r("WDSIconIcGroup.react"),
              actionLabel: C(),
              body: y(),
              ids: i.map(function (t) {
                var n = t.gid;
                return e + ":near_member_limit:" + n;
              }),
              kind: "near_member_limit",
              onPress: a,
              title: s._(/*BTDS*/ "", [s._plural(l, "group count")]),
            },
          ];
    }
    function g(e, t, n) {
      var o = t.size;
      return o === 0
        ? []
        : [
            {
              Icon: r("WDSIconIcGroup.react"),
              actionLabel: C(),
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
    function h(e, t, n) {
      var o = t.size;
      return o === 0
        ? []
        : [
            {
              Icon: r("WDSIconIcGroup.react"),
              actionLabel: C(),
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
    function y() {
      return s._(/*BTDS*/ "", [
        s._plural(
          o("WAWebMiscGatingUtils").getGroupSizeLimit(),
          "member limit",
        ),
      ]);
    }
    function C() {
      return s._(/*BTDS*/ "");
    }
    ((l.getInvitesNotSentTodos = c),
      (l.getCreateGroupsTodos = d),
      (l.getJoinRequestsTodos = p),
      (l.getFullGroupsTodos = _),
      (l.getNearMemberLimitTodos = f),
      (l.getQuietGroupsTodos = g),
      (l.getOnlyAdminTodos = h));
  },
  226,
);
