__d(
  "WAWebOrgAdminGroupMembers",
  [
    "fbt",
    "WAWebFbtCommon",
    "WAWebOrgAdminDirectoryMemberDisplay",
    "WAWebOrgAdminManagedRosterUtils",
    "WAWebOrgAdminPersonName",
    "WAWebOrgAdminSearch",
  ],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      var t = e.participants;
      return (
        t != null && e.rosterPartial !== !0 && t.length >= e.participantCount
      );
    }
    function u(e, t) {
      var n = new Set();
      return e
        .map(function (e, r) {
          var o,
            a = (o = e.lid) != null ? o : "",
            i = n.has(a) ? a + ":" + r.toString() : a;
          return (n.add(a), f(e, i, t));
        })
        .sort(function (e, t) {
          return c(e, t, d);
        });
    }
    function c(e, t, n) {
      var r = n(e) - n(t);
      return r !== 0 ? r : e.label.toString().localeCompare(t.label.toString());
    }
    function d(e) {
      return e.isViewer ? 0 : e.isAdmin ? 1 : 2;
    }
    function m(e, t) {
      return e
        .filter(function (e) {
          var n;
          return (
            p(e, t) ||
            ((n = e.rosterEntries) != null ? n : []).some(function (e) {
              return o(
                "WAWebOrgAdminManagedRosterUtils",
              ).orgAdminRosterEntryMatchesQuery(e, t);
            })
          );
        })
        .sort(function (e, t) {
          return c(e, t, _);
        });
    }
    var p = o("WAWebOrgAdminSearch").createOrgAdminSearch(
      function (e) {
        var t;
        return [
          e.isViewer ? e.label.toString() : null,
          e.name,
          e.memberTag,
          e.secondaryMemberTag,
        ].concat((t = e.alsoFoundBy) != null ? t : []);
      },
      function (e) {
        return [e.phoneNumber];
      },
    );
    function _(e) {
      return e.isViewer ? 0 : 1;
    }
    function f(e, t, n) {
      var a = e.lid,
        i = a == null ? null : n.directoryMemberByLID.get(a),
        l = a == null ? null : n.identityByLID.get(a),
        s = a == null ? null : n.rosterDetailsByLID.get(a),
        u = a != null && a === n.viewerLID,
        c = o("WAWebOrgAdminPersonName").getOrgAdminPersonName(i, s, l),
        d = c === "" ? null : c,
        m = a != null && d == null && g(l, n);
      return {
        alsoFoundBy: [
          i == null ? void 0 : i.displayName,
          o("WAWebOrgAdminDirectoryMemberDisplay").getOrgAdminShownUsername(
            i == null ? void 0 : i.username,
          ),
          o("WAWebOrgAdminDirectoryMemberDisplay").getOrgAdminShownUsername(
            l == null ? void 0 : l.username,
          ),
        ],
        isAdmin: e.role === "ADMIN" || e.role === "SUPERADMIN",
        isInDirectory: i != null,
        isNameLoading: m,
        isViewer: u,
        key: t,
        label: u ? r("WAWebFbtCommon")("You") : y(a, d, m),
        memberTag: h(i, s),
        name: d,
        participant: e,
        phoneNumber: o("WAWebOrgAdminPersonName").getOrgAdminPersonPhoneNumber(
          i,
          s,
          l,
        ),
        rosterEntries: s == null ? void 0 : s.entries,
        secondaryMemberTag: s == null ? void 0 : s.secondaryMemberTag,
      };
    }
    function g(e, t) {
      var n = t.identitiesLoading,
        r = t.peopleLoading;
      return r === !0 || (e == null && n);
    }
    function h(e, t) {
      var n;
      return (n = t == null ? void 0 : t.memberTag) != null
        ? n
        : e == null
          ? void 0
          : e.memberTag;
    }
    function y(e, t, n) {
      return e == null
        ? s._(/*BTDS*/ "")
        : t != null
          ? t
          : n
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "");
    }
    ((l.isOrgAdminGroupMemberListComplete = e),
      (l.getOrgAdminGroupMembers = u),
      (l.searchOrgAdminGroupMembers = m));
  },
  226,
);
