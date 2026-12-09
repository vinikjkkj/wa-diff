__d(
  "WAWebPeopleSections",
  [
    "WAWebApiContact",
    "WAWebContactCollection",
    "WAWebFrontendContactGetters",
    "WAWebLidMigrationUtils",
    "WAWebPersonRowCache",
    "WAWebUsernameTypes",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 3,
      s = 5;
    function u(e, t) {
      var n = t.firstNetworkWins,
        r = t.hasQuery,
        o = t.isAllowed,
        a = t.isRosterAllowed,
        i = t.isSelectable,
        l = t.listAll,
        s = l === void 0 ? !1 : l,
        u = t.shownLids,
        c = new Set(u),
        d = h(s, r);
      return e.flatMap(function (e) {
        if (e.status === "hidden") return [];
        var t = p(e, a, i);
        if (t.count === 0 || !t.hasSelectableMembers) return [];
        var l = f(babelHelpers.extends({}, e, { members: t.members }), {
          firstNetworkWins: n,
          hasQuery: r,
          isAllowed: o,
          shownLids: c,
        });
        if (
          (n &&
            l.forEach(function (e) {
              var t = e.lid;
              return c.add(t);
            }),
          r && l.length === 0 && !y(e.status))
        )
          return [];
        var s = l.slice(0, d);
        return [
          babelHelpers.extends({}, e, {
            hasMore: _(e, t.count, s.length, r),
            rows: s,
          }),
        ];
      });
    }
    function c(e) {
      return e.flatMap(function (e) {
        var t = e.hasMore,
          n = e.orgId,
          r = e.orgName,
          o = e.retry,
          a = e.status,
          i =
            a === "loading" || a === "failed"
              ? [
                  {
                    key: "network-status:" + n,
                    kind: "status",
                    orgId: n,
                    retry: o,
                    status: a,
                  },
                ]
              : [];
        return [
          {
            hasMore: t,
            key: "network-header:" + n,
            kind: "header",
            orgId: n,
            orgName: r,
          },
        ].concat(
          i,
          e.rows.map(function (e) {
            return { kind: "person", row: e };
          }),
        );
      });
    }
    function d(e, t) {
      var n,
        r = t.wid,
        a =
          r != null && r.isRegularUser()
            ? (n = o("WAWebLidMigrationUtils").toUserLid(r)) == null
              ? void 0
              : n.user
            : null;
      return e.some(function (e) {
        var n;
        return (
          e.lid === a ||
          (t.username != null &&
            o("WAWebUsernameTypes").serializeMaybeUsername(
              (n = e.member) == null ? void 0 : n.username,
            ) === t.username)
        );
      });
    }
    function m(e, t) {
      t === void 0 && (t = []);
      var n = new Set();
      return (
        e.forEach(function (e) {
          var t = e.id.isRegularUser()
            ? o("WAWebLidMigrationUtils").toUserLid(e.id)
            : null;
          t != null && n.add(t.user);
        }),
        t.forEach(function (e) {
          e.accountLid != null && n.add(e.accountLid.user);
        }),
        n
      );
    }
    function p(e, t, n) {
      var r = function (r) {
          return t == null
            ? r
            : r.filter(function (n) {
                return t(
                  o("WAWebPersonRowCache").getPersonRow(e.orgId, n.id, n),
                );
              });
        },
        a = r(e.members);
      if (
        e.status !== "ready" ||
        e.rosterMembers == null ||
        (t == null && n == null)
      )
        return { members: a, count: null, hasSelectableMembers: !0 };
      var i = r(e.rosterMembers);
      return {
        members: a,
        count: i.length,
        hasSelectableMembers:
          n == null ||
          i.some(function (t) {
            return n(o("WAWebPersonRowCache").getPersonRow(e.orgId, t.id, t));
          }),
      };
    }
    function _(e, t, n, r) {
      return (
        r || e.status === "too_large" || (t != null ? t : e.members.length) > n
      );
    }
    function f(e, t) {
      var n = t.firstNetworkWins,
        r = t.hasQuery,
        a = t.isAllowed,
        i = t.shownLids,
        l = [];
      return (
        e.members.forEach(function (t) {
          if (!g(t, { firstNetworkWins: n, hasQuery: r, shownLids: i })) {
            var s = o("WAWebPersonRowCache").getPersonRow(e.orgId, t.id, t);
            (a == null || a(s)) && l.push(s);
          }
        }),
        l
      );
    }
    function g(e, t) {
      var n = t.firstNetworkWins,
        r = t.hasQuery,
        a = t.shownLids,
        i = o("WAWebWidFactory").createUserLidOrThrow(e.id, "lid"),
        l = C(i, o("WAWebContactCollection").ContactCollection.get(i));
      return !r && !n ? a.has(e.id) && !l : a.has(e.id) || l;
    }
    function h(t, n) {
      return t ? 1 / 0 : n ? s : e;
    }
    function y(e) {
      return e === "loading" || e === "failed";
    }
    function C(e, t) {
      if (t != null && o("WAWebFrontendContactGetters").getIsMyContact(t))
        return !0;
      var n = o("WAWebApiContact").getPnIfLidIsLatestMapping(e),
        r =
          n == null
            ? null
            : o("WAWebContactCollection").ContactCollection.get(n);
      return r != null && o("WAWebFrontendContactGetters").getIsMyContact(r);
    }
    ((l.buildPeopleSections = u),
      (l.toPeopleRows = c),
      (l.isListedPerson = d),
      (l.getShownPersonLids = m));
  },
  98,
);
