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
      return "" + s + e;
    }
    function d(e) {
      return "" + u + e;
    }
    function m(e, t, n) {
      if (e.startsWith(s)) return p(e.slice(s.length), t, n);
      if (e.startsWith(u)) {
        var r,
          o = e.slice(u.length),
          a = n.find(function (e) {
            return e.id === o;
          });
        return a == null
          ? null
          : (r = p(a.memberLID, t, [a])) != null
            ? r
            : y(a);
      }
      return null;
    }
    function p(e, t, n) {
      var r =
        e == null
          ? null
          : t.find(function (t) {
              return t.lid === e;
            });
      return r == null
        ? null
        : h(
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
    function _(e, t) {
      var n = f(e, t);
      return {
        members: e.member == null ? [] : [e.member],
        rosterEntries: n == null ? [] : [n],
      };
    }
    function f(e, t) {
      return e.member == null
        ? t.find(function (t) {
            return d(t.id) === e.key;
          })
        : null;
    }
    function g(e, t) {
      return t.filter(function (t) {
        return e.lid == null ? d(t.id) === e.key : t.memberLID === e.lid;
      });
    }
    function h(e, t) {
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
    function y(e) {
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
    function C(e, t) {
      var n = e.member;
      if (n != null) return { member: n, type: "member" };
      var r = f(e, t);
      return r == null ? null : { entry: r, type: "roster" };
    }
    function b(e, t, n) {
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
          r = T(e);
        if (r != null) {
          if (c.has(r)) return [];
          c.add(r);
        }
        var o = (t = r == null ? null : a.get(r)) != null ? t : D(e),
          i = o.length > 0 && (n || r === u);
        return [{ memberLID: i ? null : r, rosterEntryIDs: o, row: e }];
      });
    }
    function v(e, t, n) {
      var r = C(e, t);
      return r == null ? [] : b([r], t, n);
    }
    function S(e) {
      return (
        e.some(R) &&
        e.every(function (e) {
          var t = e.memberLID;
          return t == null;
        })
      );
    }
    function R(e) {
      return T(e.row) != null;
    }
    function L(e) {
      return o("WAWebOrgAdminPersonName").isOrgAdminViewer(T(e.row));
    }
    function E(t) {
      return Array.from({ length: Math.ceil(t.length / e) }, function (n, r) {
        return t.slice(r * e, (r + 1) * e);
      });
    }
    function k(t) {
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
    function I(e, t) {
      var n = e.member;
      return n == null
        ? e
        : babelHelpers.extends({}, e, {
            member: babelHelpers.extends({}, n, { role: t }),
            memberRole: t,
          });
    }
    function T(e) {
      return e.type === "member" ? e.member.lid : e.entry.memberLID;
    }
    function D(e) {
      return e.type === "roster" ? [e.entry.id] : [];
    }
    ((l.getOrgAdminMemberPersonKey = c),
      (l.getOrgAdminRosterPersonKey = d),
      (l.getOrgAdminPerson = m),
      (l.getOrgAdminPersonGroupCandidates = _),
      (l.getOrgAdminPersonRosterEntry = f),
      (l.getOrgAdminPersonRosterEntries = g),
      (l.getOrgAdminMemberPerson = h),
      (l.getOrgAdminRosterPerson = y),
      (l.getOrgAdminPersonRow = C),
      (l.getOrgAdminPeopleRemovals = b),
      (l.getOrgAdminPersonRemovals = v),
      (l.keepsOrgAdminMembers = S),
      (l.isOrgAdminPersonRemovalJoined = R),
      (l.isOrgAdminViewerRemoval = L),
      (l.getOrgAdminRosterEntryIDChunks = E),
      (l.getOrgAdminRosterRemovalBatches = k),
      (l.withOrgAdminPersonRole = I));
  },
  98,
);
