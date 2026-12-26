__d(
  "WAWebOrgAdminPeople",
  ["WAWebOrgAdminManagedRosterUtils", "WAWebOrgAdminPersonName"],
  function (t, n, r, o, a, i, l) {
    var e = 5e3,
      s = "member:",
      u = "roster:";
    function c(e) {
      return "" + s + e;
    }
    function d(e) {
      return "" + u + e;
    }
    function m(e, t, n) {
      if (e.startsWith(s)) {
        var r = e.slice(s.length),
          a = t.find(function (e) {
            return e.lid === r;
          });
        return a == null
          ? null
          : g(
              a,
              o("WAWebOrgAdminManagedRosterUtils")
                .getWAWebOrgAdminRosterDetailsByMemberLID(
                  n.filter(function (e) {
                    return e.memberLID === a.lid;
                  }),
                )
                .get(a.lid),
            );
      }
      if (e.startsWith(u)) {
        var i = e.slice(u.length),
          l = n.find(function (e) {
            return e.id === i;
          });
        return l == null ? null : h(l);
      }
      return null;
    }
    function p(e, t) {
      var n = _(e, t);
      return {
        members: e.member == null ? [] : [e.member],
        rosterEntries: n == null ? [] : [n],
      };
    }
    function _(e, t) {
      return e.member == null
        ? t.find(function (t) {
            return d(t.id) === e.key;
          })
        : null;
    }
    function f(e, t) {
      return t.filter(function (t) {
        return e.lid == null ? d(t.id) === e.key : t.memberLID === e.lid;
      });
    }
    function g(e, t) {
      var n, r;
      return {
        emailAddress: t == null ? void 0 : t.emailAddress,
        key: c(e.lid),
        lastName: t == null ? void 0 : t.lastName,
        lid: e.lid,
        member: e,
        memberRole: e.role,
        memberTag:
          (n = t == null ? void 0 : t.memberTag) != null ? n : e.memberTag,
        name: (r = t == null ? void 0 : t.name) != null ? r : "",
        phoneNumber: o("WAWebOrgAdminPersonName").getOrgAdminPersonPhoneNumber(
          e,
          t,
        ),
        secondaryMemberTag: t == null ? void 0 : t.secondaryMemberTag,
        username: e.username,
      };
    }
    function h(e) {
      var t;
      return {
        emailAddress: e.emailAddress,
        inviteExpiry: e.inviteExpiry,
        inviteStatus: o(
          "WAWebOrgAdminManagedRosterUtils",
        ).getOrgAdminRosterInviteStatus(e),
        key: d(e.id),
        lastName: e.lastName,
        lid: (t = e.memberLID) != null ? t : null,
        member: null,
        memberRole: null,
        memberTag: e.memberTag,
        name: e.name,
        phoneNumber: e.phoneNumber,
        rosterStatus: e.status,
        secondaryMemberTag: e.secondaryMemberTag,
        username: null,
      };
    }
    function y(e, t) {
      var n = e.member;
      if (n != null) return { member: n, type: "member" };
      var r = _(e, t);
      return r == null ? null : { entry: r, type: "roster" };
    }
    function C(e, t, n) {
      var r = new Map();
      for (var a of t) {
        var i = a.memberLID;
        if (i != null) {
          var l;
          r.set(i, [].concat((l = r.get(i)) != null ? l : [], [a.id]));
        }
      }
      var s = new Set();
      return e.flatMap(function (e) {
        var t,
          a = k(e);
        if (a != null) {
          if (s.has(a)) return [];
          s.add(a);
        }
        var i = a == null ? I(e) : (t = r.get(a)) != null ? t : [],
          l =
            (n && i.length > 0) ||
            (e.type === "roster" &&
              o("WAWebOrgAdminPersonName").isOrgAdminViewer(a));
        return [{ memberLID: l ? null : a, rosterEntryIDs: i, row: e }];
      });
    }
    function b(e, t, n) {
      var r = y(e, t);
      return r == null ? [] : C([r], t, n);
    }
    function v(e) {
      return (
        e.some(S) &&
        e.every(function (e) {
          var t = e.memberLID;
          return t == null;
        })
      );
    }
    function S(e) {
      return k(e.row) != null;
    }
    function R(t) {
      return Array.from({ length: Math.ceil(t.length / e) }, function (n, r) {
        return t.slice(r * e, (r + 1) * e);
      });
    }
    function L(t) {
      var n = [],
        r = 0;
      for (var o of t) {
        var a = o.rosterEntryIDs.length;
        ((n.length === 0 || r + a > e) && (n.push([]), (r = 0)),
          n[n.length - 1].push(o),
          (r += a));
      }
      return n;
    }
    function E(e, t) {
      var n = e.member;
      return n == null
        ? e
        : babelHelpers.extends({}, e, {
            member: babelHelpers.extends({}, n, { role: t }),
            memberRole: t,
          });
    }
    function k(e) {
      return e.type === "member" ? e.member.lid : e.entry.memberLID;
    }
    function I(e) {
      return e.type === "roster" ? [e.entry.id] : [];
    }
    ((l.getOrgAdminMemberPersonKey = c),
      (l.getOrgAdminRosterPersonKey = d),
      (l.getOrgAdminPerson = m),
      (l.getOrgAdminPersonGroupCandidates = p),
      (l.getOrgAdminPersonRosterEntry = _),
      (l.getOrgAdminPersonRosterEntries = f),
      (l.getOrgAdminMemberPerson = g),
      (l.getOrgAdminRosterPerson = h),
      (l.getOrgAdminPersonRow = y),
      (l.getOrgAdminPeopleRemovals = C),
      (l.getOrgAdminPersonRemovals = b),
      (l.keepsOrgAdminMembers = v),
      (l.isOrgAdminPersonRemovalJoined = S),
      (l.getOrgAdminRosterEntryIDChunks = R),
      (l.getOrgAdminRosterRemovalBatches = L),
      (l.withOrgAdminPersonRole = E));
  },
  98,
);
