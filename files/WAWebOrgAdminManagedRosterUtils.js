__d(
  "WAWebOrgAdminManagedRosterUtils",
  [
    "WATimeUtils",
    "WAWebOrgAdminDirectoryMemberDisplay",
    "WAWebOrgAdminInviteMembersUtils",
    "WAWebOrgMemberDisplayName",
    "WAWebPhoneUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 30 * o("WATimeUtils").DAY_SECONDS;
    function s(e, t, n, r, o, a) {
      if ((a === void 0 && (a = null), !e || D(r, o, a))) return t;
      var i = L(n);
      return t.filter(function (e) {
        var t;
        return E(e, (t = i.get(e.lid)) != null ? t : [], r, o, a);
      });
    }
    function u(e, t, n, r, o, a) {
      if (!t || (o === "" && (a == null || a.size === 0))) return [];
      var i = L(n),
        l = new Set(
          e.map(function (e) {
            return e.lid;
          }),
        );
      return r.filter(function (e) {
        var t;
        if (l.has(e.lid)) return !1;
        var n = (t = i.get(e.lid)) != null ? t : [];
        return E(e, n, o, a, null);
      });
    }
    function c(e, t, n, r, o, a) {
      if ((a === void 0 && (a = null), !e)) return [];
      var i = new Set(
        n.map(function (e) {
          return e.lid;
        }),
      );
      return t.filter(function (e) {
        return (
          (e.memberLID == null || !i.has(e.memberLID)) && T(e, o, a) && $(e, r)
        );
      });
    }
    function d(e, t) {
      return t === "all" || t === "member"
        ? !0
        : t === "not_joined" ||
            t === "invited" ||
            t === "invite_expired" ||
            t === "not_invited"
          ? !1
          : t === "owner" || t === "admin"
            ? m(e.role) === t
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    t,
                );
              })();
    }
    function m(e) {
      return e === "CREATOR" ? "owner" : e === "ADMIN" ? "admin" : "member";
    }
    function p(e) {
      var t;
      return e.memberLID != null
        ? null
        : e.status === "INVITED" || e.status === "EMAIL_SENT"
          ? ((t = e.inviteExpiry) != null ? t : 0) > o("WATimeUtils").unixTime()
            ? "invited"
            : "invite_expired"
          : "not_invited";
    }
    function _(e) {
      return p(e) === "not_invited";
    }
    function f(e, t) {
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
    function g(e, t) {
      return t === "all" || t === "not_joined"
        ? !0
        : t === "member" || t === "owner" || t === "admin"
          ? !1
          : t === "not_invited"
            ? _(e)
            : t === "invited" || t === "invite_expired"
              ? p(e) === t
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      t,
                  );
                })();
    }
    function h(e, t, n, r, o, a, i, l) {
      (r === void 0 && (r = ""),
        o === void 0 && (o = null),
        a === void 0 && (a = "all"),
        i === void 0 && (i = []),
        l === void 0 && (l = null));
      var u = function (o, i) {
          return s(!0, e, t, r, o, i).filter(function (e) {
            return d(e, a);
          }).length;
        },
        m = function (o, i) {
          return c(!0, t, e, r, o, i).filter(function (e) {
            return g(e, a);
          }).length;
        },
        p = function (t, n) {
          return u(t, n) + m(t, n);
        },
        _ = x(n, function (e) {
          return p(new Set([e]), l);
        }),
        f = x(i, function (e) {
          return p(o, new Set([e]));
        }),
        h = s(!0, e, t, r, o, l),
        y = c(!0, t, e, r, o, l),
        C = y.length,
        b = function (t) {
          return (
            h.filter(function (e) {
              return d(e, t);
            }).length +
            y.filter(function (e) {
              return g(e, t);
            }).length
          );
        };
      return {
        memberCount: h.length,
        memberTagCounts: _,
        notJoinedCount: C,
        secondaryMemberTagCounts: f,
        statusCounts: {
          admin: b("admin"),
          all: h.length + C,
          invite_expired: b("invite_expired"),
          invited: b("invited"),
          member: b("member"),
          not_invited: b("not_invited"),
          not_joined: C,
          owner: b("owner"),
        },
      };
    }
    function y(e) {
      return e.filter(function (e) {
        return (
          _(e) &&
          e.status !== "JOINED" &&
          e.emailAddress != null &&
          o("WAWebOrgAdminInviteMembersUtils").isWellFormedOrgEmail(
            e.emailAddress,
          )
        );
      });
    }
    function C(e) {
      var t = p(e);
      return (
        (t === "invite_expired" || t === "invited") &&
        e.emailAddress != null &&
        o("WAWebOrgAdminInviteMembersUtils").isWellFormedOrgEmail(
          e.emailAddress,
        )
      );
    }
    function b(t) {
      var n,
        r = ((n = t.inviteExpiry) != null ? n : 0) - e;
      return (
        t.status === "EMAIL_SENT" &&
        p(t) === "invited" &&
        C(t) &&
        o("WATimeUtils").unixTime() - r >= o("WATimeUtils").WEEK_SECONDS
      );
    }
    function v(e) {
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
    function S(e, t) {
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
        return o != null && R(o) === R(e);
      });
    }
    function R(e) {
      var t = e.lastName,
        n = e.name;
      return o("WAWebOrgMemberDisplayName")
        .getOrgMemberFullName(n, t)
        .normalize("NFC");
    }
    function L(e) {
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
    function E(e, t, n, r, a) {
      var i,
        l =
          o(
            "WAWebOrgAdminDirectoryMemberDisplay",
          ).orgAdminDirectoryMemberMatchesQuery(e, n) ||
          ((i = e.memberTag) == null
            ? void 0
            : i.toLocaleLowerCase().includes(n)) === !0 ||
          t.some(function (e) {
            return $(e, n);
          });
      return l && k(e, t, r) && I(t, a);
    }
    function k(e, t, n) {
      return (
        n == null ||
        n.size === 0 ||
        (e.memberTag != null && n.has(e.memberTag)) ||
        t.some(function (e) {
          return e.memberTag != null && n.has(e.memberTag);
        })
      );
    }
    function I(e, t) {
      return (
        t == null ||
        t.size === 0 ||
        e.some(function (e) {
          return e.secondaryMemberTag != null && t.has(e.secondaryMemberTag);
        })
      );
    }
    function T(e, t, n) {
      return (
        (t == null ||
          t.size === 0 ||
          (e.memberTag != null && t.has(e.memberTag))) &&
        (n == null ||
          n.size === 0 ||
          (e.secondaryMemberTag != null && n.has(e.secondaryMemberTag)))
      );
    }
    function D(e, t, n) {
      return (
        e === "" && (t == null || t.size === 0) && (n == null || n.size === 0)
      );
    }
    function x(e, t) {
      return new Map(
        e.map(function (e) {
          return [e, t(e)];
        }),
      );
    }
    function $(e, t) {
      return t === ""
        ? !0
        : [
            o("WAWebOrgMemberDisplayName").getOrgMemberFullName(
              e.name,
              e.lastName,
            ),
            e.memberTag,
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
    ((l.getWAWebOrgAdminManagedFilteredMembers = s),
      (l.getWAWebOrgAdminManagedSearchFallbackMembers = u),
      (l.getWAWebOrgAdminRosterOnlyEntries = c),
      (l.orgAdminMemberMatchesStatus = d),
      (l.getOrgAdminMemberStatus = m),
      (l.getOrgAdminRosterInviteStatus = p),
      (l.isOrgAdminRosterEntryNotInvited = _),
      (l.isOrgAdminPeopleStatusOffered = f),
      (l.orgAdminRosterOnlyEntryMatchesStatus = g),
      (l.getWAWebOrgAdminPeopleCounts = h),
      (l.getWAWebOrgAdminRosterInvitees = y),
      (l.canResendOrgAdminRosterInvite = C),
      (l.isOrgAdminRosterInviteUnanswered = b),
      (l.getWAWebOrgAdminRosterDetailsByMemberLID = v),
      (l.getSavedOrgAdminRosterEntries = S));
  },
  98,
);
