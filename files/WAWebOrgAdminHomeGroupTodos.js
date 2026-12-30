__d(
  "WAWebOrgAdminHomeGroupTodos",
  [
    "fbt",
    "WAWebMiscGatingUtils",
    "WAWebOrgAdminBulkGroupTags",
    "WAWebOrgAdminGroupInvitesNotSent",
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
    function _(e, t, n, o) {
      var a = Array.from(n, function (n) {
          return e + ":" + t + ":" + n;
        }),
        i = a.length;
      if (i === 0) return [];
      var l =
        t === "at_member_limit"
          ? {
              body: s._(/*BTDS*/ "", [s._plural(i)]),
              title: s._(/*BTDS*/ "", [s._plural(i, "group count")]),
            }
          : t === "near_member_limit"
            ? {
                body: f(),
                title: s._(/*BTDS*/ "", [s._plural(i, "group count")]),
              }
            : t === "only_admin"
              ? {
                  body: s._(/*BTDS*/ "", [s._plural(i)]),
                  title: s._(/*BTDS*/ "", [s._plural(i, "group count")]),
                }
              : t === "quiet"
                ? {
                    body: s._(/*BTDS*/ "", [s._plural(i)]),
                    title: s._(/*BTDS*/ "", [s._plural(i, "group count")]),
                  }
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        t,
                    );
                  })();
      return [
        babelHelpers.extends(
          {
            Icon: r("WDSIconIcGroup.react"),
            actionLabel: s._(/*BTDS*/ ""),
            ids: a,
            kind: t,
            onPress: function () {
              return o(t);
            },
          },
          l,
        ),
      ];
    }
    function f() {
      return s._(/*BTDS*/ "", [
        s._plural(
          o("WAWebMiscGatingUtils").getGroupSizeLimit(),
          "member limit",
        ),
      ]);
    }
    ((l.getInvitesNotSentTodos = c),
      (l.getCreateGroupsTodos = d),
      (l.getJoinRequestsTodos = p),
      (l.getGroupStatusTodos = _));
  },
  226,
);
