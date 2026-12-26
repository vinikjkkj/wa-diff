__d(
  "WAWebOrgAdminManagedRosterUtils",
  [
    "WATimeUtils",
    "WAWebOrgAdminDirectoryMemberDisplay",
    "WAWebOrgAdminInviteMembersUtils",
    "WAWebOrgAdminPersonName",
    "WAWebOrgMemberDisplayName",
    "WAWebPhoneUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 30 * o("WATimeUtils").DAY_SECONDS;
    function s(e, t, n, r, o, a) {
      if ((a === void 0 && (a = null), !e || P(r, o, a))) return t;
      var i = I(n);
      return t.filter(function (e) {
        var t;
        return T(e, (t = i.get(e.lid)) != null ? t : [], r, o, a);
      });
    }
    function u(e, t, n, r, o, a) {
      if (!t || (o === "" && (a == null || a.size === 0))) return [];
      var i = I(n),
        l = new Set(
          e.map(function (e) {
            return e.lid;
          }),
        );
      return r.filter(function (e) {
        var t;
        if (l.has(e.lid)) return !1;
        var n = (t = i.get(e.lid)) != null ? t : [];
        return T(e, n, o, a, null);
      });
    }
    function c(e, t) {
      return (
        t.length === 0 &&
        e.every(function (e) {
          var t = e.lid;
          return o("WAWebOrgAdminPersonName").isOrgAdminViewer(t);
        })
      );
    }
    function d(e, t, n, r, o, a) {
      if ((a === void 0 && (a = null), !e)) return [];
      var i = new Set(
        n.map(function (e) {
          return e.lid;
        }),
      );
      return t.filter(function (e) {
        return (
          (e.memberLID == null || !i.has(e.memberLID)) && $(e, o, a) && M(e, r)
        );
      });
    }
    function m(e, t) {
      return t === "all" || t === "member"
        ? !0
        : t === "not_joined" ||
            t === "invited" ||
            t === "invite_expired" ||
            t === "not_invited"
          ? !1
          : t === "owner" || t === "admin"
            ? p(e.role) === t
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    t,
                );
              })();
    }
    function p(e) {
      return e === "CREATOR" ? "owner" : e === "ADMIN" ? "admin" : "member";
    }
    function _(e) {
      var t;
      return e.memberLID != null
        ? null
        : e.status === "INVITED" || e.status === "EMAIL_SENT"
          ? ((t = e.inviteExpiry) != null ? t : 0) > o("WATimeUtils").unixTime()
            ? "invited"
            : "invite_expired"
          : "not_invited";
    }
    function f(e) {
      return _(e) === "not_invited";
    }
    function g(e, t) {
      return e === "all" || e === "member" || e === "owner" || e === "admin"
        ? !0
        : e === "not_joined"
          ? !t
          : e === "invited" || e === "invite_expired" || e === "not_invited"
            ? t
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function h(e, t) {
      return t === "all" || t === "not_joined"
        ? !0
        : t === "member" || t === "owner" || t === "admin"
          ? !1
          : t === "not_invited"
            ? f(e)
            : t === "invited" || t === "invite_expired"
              ? _(e) === t
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      t,
                  );
                })();
    }
    function y(e, t, n, r, o, a, i, l) {
      (r === void 0 && (r = ""),
        o === void 0 && (o = null),
        a === void 0 && (a = "all"),
        i === void 0 && (i = []),
        l === void 0 && (l = null));
      var u = s(!0, e, t, r, null),
        c = d(!0, t, e, r, null),
        p = function (n, r) {
          return s(!0, u, t, "", n, r).filter(function (e) {
            return m(e, a);
          }).length;
        },
        _ = function (t, n) {
          return d(!0, c, [], "", t, n).filter(function (e) {
            return h(e, a);
          }).length;
        },
        f = function (t, n) {
          return p(t, n) + _(t, n);
        },
        g = N(n, function (e) {
          return f(new Set([e]), l);
        }),
        y = N(i, function (e) {
          return f(o, new Set([e]));
        }),
        C = s(!0, u, t, "", o, l),
        b = d(!0, c, [], "", o, l),
        v = b.length,
        S = function (t) {
          return (
            C.filter(function (e) {
              return m(e, t);
            }).length +
            b.filter(function (e) {
              return h(e, t);
            }).length
          );
        };
      return {
        memberCount: C.length,
        memberTagCounts: g,
        notJoinedCount: v,
        secondaryMemberTagCounts: y,
        statusCounts: {
          admin: S("admin"),
          all: C.length + v,
          invite_expired: S("invite_expired"),
          invited: S("invited"),
          member: S("member"),
          not_invited: S("not_invited"),
          not_joined: v,
          owner: S("owner"),
        },
      };
    }
    function C(e) {
      return e.filter(function (e) {
        return (
          f(e) &&
          e.status !== "JOINED" &&
          e.emailAddress != null &&
          o("WAWebOrgAdminInviteMembersUtils").isWellFormedOrgEmail(
            e.emailAddress,
          )
        );
      });
    }
    function b(e) {
      var t = _(e);
      return (
        (t === "invite_expired" || t === "invited") &&
        e.emailAddress != null &&
        o("WAWebOrgAdminInviteMembersUtils").isWellFormedOrgEmail(
          e.emailAddress,
        )
      );
    }
    function v(e) {
      return _(e) === "invite_expired" && b(e);
    }
    function S(t) {
      var n,
        r = ((n = t.inviteExpiry) != null ? n : 0) - e;
      return (
        t.status === "EMAIL_SENT" &&
        _(t) === "invited" &&
        b(t) &&
        o("WATimeUtils").unixTime() - r >= o("WATimeUtils").WEEK_SECONDS
      );
    }
    function R(t, n) {
      var r = new Set(n),
        a = o("WATimeUtils").unixTime() + e;
      return t.map(function (e) {
        return r.has(e.id)
          ? babelHelpers.extends({}, e, { inviteExpiry: a, status: "INVITED" })
          : e;
      });
    }
    function L(e) {
      var t = new Map();
      for (var n of e) {
        var r,
          a,
          i,
          l,
          s = n.memberLID;
        if (s != null) {
          var u = t.get(s),
            c = o("WAWebOrgMemberDisplayName").getOrgMemberFullName(
              n.name,
              n.lastName,
            );
          t.set(s, {
            emailAddress:
              (r = n.emailAddress) != null
                ? r
                : u == null
                  ? void 0
                  : u.emailAddress,
            lastName: c === "" ? (u == null ? void 0 : u.lastName) : n.lastName,
            memberTag:
              (a = n.memberTag) != null ? a : u == null ? void 0 : u.memberTag,
            name: c === "" ? (u == null ? void 0 : u.name) : n.name,
            phoneNumber:
              (i = n.phoneNumber) != null
                ? i
                : u == null
                  ? void 0
                  : u.phoneNumber,
            secondaryMemberTag:
              (l = n.secondaryMemberTag) != null
                ? l
                : u == null
                  ? void 0
                  : u.secondaryMemberTag,
          });
        }
      }
      return t;
    }
    function E(e, t) {
      var n = new Map(
        t.map(function (e) {
          var t;
          return [(t = e.emailAddress) == null ? void 0 : t.toLowerCase(), e];
        }),
      );
      return e.filter(function (e) {
        var t,
          r = (t = e.emailAddress) == null ? void 0 : t.toLowerCase(),
          o = r == null ? null : n.get(r);
        return o != null && k(o) === k(e);
      });
    }
    function k(e) {
      var t = e.lastName,
        n = e.name;
      return o("WAWebOrgMemberDisplayName")
        .getOrgMemberFullName(n, t)
        .normalize("NFC");
    }
    function I(e) {
      var t = new Map();
      for (var n of e) {
        var r,
          o = n.memberLID;
        if (o != null) {
          var a = (r = t.get(o)) != null ? r : [];
          (a.push(n), t.set(o, a));
        }
      }
      return t;
    }
    function T(e, t, n, r, a) {
      var i,
        l =
          o(
            "WAWebOrgAdminDirectoryMemberDisplay",
          ).orgAdminDirectoryMemberMatchesQuery(e, n) ||
          ((i = e.memberTag) == null
            ? void 0
            : i.toLocaleLowerCase().includes(n)) === !0 ||
          t.some(function (e) {
            return M(e, n);
          });
      return l && D(e, t, r) && x(t, a);
    }
    function D(e, t, n) {
      return (
        n == null ||
        n.size === 0 ||
        (e.memberTag != null && n.has(e.memberTag)) ||
        t.some(function (e) {
          return e.memberTag != null && n.has(e.memberTag);
        })
      );
    }
    function x(e, t) {
      return (
        t == null ||
        t.size === 0 ||
        e.some(function (e) {
          return e.secondaryMemberTag != null && t.has(e.secondaryMemberTag);
        })
      );
    }
    function $(e, t, n) {
      return (
        (t == null ||
          t.size === 0 ||
          (e.memberTag != null && t.has(e.memberTag))) &&
        (n == null ||
          n.size === 0 ||
          (e.secondaryMemberTag != null && n.has(e.secondaryMemberTag)))
      );
    }
    function P(e, t, n) {
      return (
        e === "" && (t == null || t.size === 0) && (n == null || n.size === 0)
      );
    }
    function N(e, t) {
      return new Map(
        e.map(function (e) {
          return [e, t(e)];
        }),
      );
    }
    function M(e, t) {
      return t === ""
        ? !0
        : [
            o("WAWebOrgMemberDisplayName").getOrgMemberFullName(
              e.name,
              e.lastName,
            ),
            e.memberTag,
            e.secondaryMemberTag,
            e.emailAddress,
            e.phoneNumber,
            e.phoneNumber == null
              ? null
              : o("WAWebPhoneUtils").formatPhone(e.phoneNumber),
          ].some(function (e) {
            return (
              (e == null ? void 0 : e.toLocaleLowerCase().includes(t)) === !0
            );
          });
    }
    ((l.INVITE_LIFETIME_SECONDS = e),
      (l.getWAWebOrgAdminManagedFilteredMembers = s),
      (l.getWAWebOrgAdminManagedSearchFallbackMembers = u),
      (l.isOrgAdminViewerAlone = c),
      (l.getWAWebOrgAdminRosterOnlyEntries = d),
      (l.orgAdminMemberMatchesStatus = m),
      (l.getOrgAdminMemberStatus = p),
      (l.getOrgAdminRosterInviteStatus = _),
      (l.isOrgAdminRosterEntryNotInvited = f),
      (l.isOrgAdminPeopleStatusOffered = g),
      (l.orgAdminRosterOnlyEntryMatchesStatus = h),
      (l.getWAWebOrgAdminPeopleCounts = y),
      (l.getWAWebOrgAdminRosterInvitees = C),
      (l.canResendOrgAdminRosterInvite = b),
      (l.isOrgAdminRosterInviteExpired = v),
      (l.isOrgAdminRosterInviteUnanswered = S),
      (l.withOrgAdminRosterEntriesInvited = R),
      (l.getWAWebOrgAdminRosterDetailsByMemberLID = L),
      (l.getSavedOrgAdminRosterEntries = E));
  },
  98,
);
