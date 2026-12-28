__d(
  "WAWebOrgAdminPeople",
  [
    "WAWebOrgAdminManagedRosterUtils",
    "WAWebOrgAdminPersonName",
    "WAWebUserPrefsMeUser",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 5e3,
      s = "member:",
      u = "roster:";
    function c(e) {
      var t = e.lid,
        n = e.role;
      return (
        (n === "ADMIN" || n === "CREATOR") &&
        !o("WAWebOrgAdminPersonName").isOrgAdminViewer(t)
      );
    }
    function d(e) {
      return "" + s + e;
    }
    function m(e) {
      return "" + u + e;
    }
    function p(e, t, n) {
      if (e.startsWith(s)) return _(e.slice(s.length), t, n);
      if (e.startsWith(u)) {
        var r,
          o = e.slice(u.length),
          a = n.find(function (e) {
            return e.id === o;
          });
        return a == null
          ? null
          : (r = _(a.memberLID, t, [a])) != null
            ? r
            : b(a);
      }
      return null;
    }
    function _(e, t, n) {
      var r =
        e == null
          ? null
          : t.find(function (t) {
              return t.lid === e;
            });
      return r == null
        ? null
        : C(
            r,
            o("WAWebOrgAdminManagedRosterUtils")
              .getWAWebOrgAdminRosterDetailsByMemberLID(
                n.filter(function (e) {
                  return e.memberLID === r.lid;
                }),
              )
              .get(r.lid),
          );
    }
    function f(e, t, n) {
      var r;
      return (r = p(e.key, t, n)) != null
        ? r
        : e.lid == null
          ? null
          : p(d(e.lid), t, n);
    }
    function g(e, t) {
      var n = h(e, t);
      return {
        members: e.member == null ? [] : [e.member],
        rosterEntries: n == null ? [] : [n],
      };
    }
    function h(e, t) {
      return e.member == null
        ? t.find(function (t) {
            return m(t.id) === e.key;
          })
        : null;
    }
    function y(e, t) {
      return t.filter(function (t) {
        return e.lid == null ? m(t.id) === e.key : t.memberLID === e.lid;
      });
    }
    function C(e, t) {
      var n, r;
      return {
        emailAddress: t == null ? void 0 : t.emailAddress,
        key: d(e.lid),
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
    function b(e) {
      var t;
      return {
        emailAddress: e.emailAddress,
        inviteExpiry: e.inviteExpiry,
        inviteStatus: o(
          "WAWebOrgAdminManagedRosterUtils",
        ).getOrgAdminRosterInviteStatus(e),
        key: m(e.id),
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
    function v(e, t) {
      var n = e.member;
      if (n != null) return { member: n, type: "member" };
      var r = h(e, t);
      return r == null ? null : { entry: r, type: "roster" };
    }
    function S(e, t, n) {
      var r,
        a = new Map();
      for (var i of t) {
        var l = i.memberLID;
        if (l != null) {
          var s;
          a.set(l, [].concat((s = a.get(l)) != null ? s : [], [i.id]));
        }
      }
      var u =
          (r = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
            ? void 0
            : r.user,
        c = new Set();
      return e.flatMap(function (e) {
        var t,
          r = x(e);
        if (r != null) {
          if (c.has(r)) return [];
          c.add(r);
        }
        var o = (t = r == null ? null : a.get(r)) != null ? t : $(e),
          i = o.length > 0 && (n || r === u);
        return [{ memberLID: i ? null : r, rosterEntryIDs: o, row: e }];
      });
    }
    function R(e, t, n) {
      var r = v(e, t);
      return r == null ? [] : S([r], t, n);
    }
    function L(e) {
      return (
        e.some(E) &&
        e.every(function (e) {
          var t = e.memberLID;
          return t == null;
        })
      );
    }
    function E(e) {
      return x(e.row) != null;
    }
    function k(e) {
      return o("WAWebOrgAdminPersonName").isOrgAdminViewer(x(e.row));
    }
    function I(t) {
      return Array.from({ length: Math.ceil(t.length / e) }, function (n, r) {
        return t.slice(r * e, (r + 1) * e);
      });
    }
    function T(t) {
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
    function D(e, t) {
      var n = e.member;
      return n == null
        ? e
        : babelHelpers.extends({}, e, {
            member: babelHelpers.extends({}, n, { role: t }),
            memberRole: t,
          });
    }
    function x(e) {
      return e.type === "member" ? e.member.lid : e.entry.memberLID;
    }
    function $(e) {
      return e.type === "roster" ? [e.entry.id] : [];
    }
    ((l.isOtherOrganizationAdmin = c),
      (l.getOrgAdminMemberPersonKey = d),
      (l.getOrgAdminRosterPersonKey = m),
      (l.getOrgAdminPerson = p),
      (l.findOrgAdminPerson = f),
      (l.getOrgAdminPersonGroupCandidates = g),
      (l.getOrgAdminPersonRosterEntry = h),
      (l.getOrgAdminPersonRosterEntries = y),
      (l.getOrgAdminMemberPerson = C),
      (l.getOrgAdminRosterPerson = b),
      (l.getOrgAdminPersonRow = v),
      (l.getOrgAdminPeopleRemovals = S),
      (l.getOrgAdminPersonRemovals = R),
      (l.keepsOrgAdminMembers = L),
      (l.isOrgAdminPersonRemovalJoined = E),
      (l.isOrgAdminViewerRemoval = k),
      (l.getOrgAdminRosterEntryIDChunks = I),
      (l.getOrgAdminRosterRemovalBatches = T),
      (l.withOrgAdminPersonRole = D),
      (l.getRowMemberLID = x));
  },
  98,
);
