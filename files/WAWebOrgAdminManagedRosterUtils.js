__d(
  "WAWebOrgAdminManagedRosterUtils",
  [
    "WATimeUtils",
    "WAWebOrgAdminDirectoryMemberDisplay",
    "WAWebOrgAdminInviteMembersUtils",
    "WAWebOrgAdminPersonName",
    "WAWebOrgAdminSearch",
    "WAWebOrgMemberDisplayName",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 30 * o("WATimeUtils").DAY_SECONDS,
      s = o("WAWebOrgAdminSearch").createOrgAdminSearch(function (e) {
        return [e.memberTag];
      }),
      u = o("WAWebOrgAdminSearch").createOrgAdminSearch(
        function (e) {
          return [
            o("WAWebOrgMemberDisplayName").getOrgMemberFullName(
              e.name,
              e.lastName,
            ),
            e.memberTag,
            e.secondaryMemberTag,
            e.emailAddress,
          ];
        },
        function (e) {
          return [e.phoneNumber];
        },
      );
    function c(e, t, n, r, o, a) {
      if ((a === void 0 && (a = null), !e || M(r, o, a))) return t;
      var i = D(n);
      return t.filter(function (e) {
        var t;
        return x(e, (t = i.get(e.lid)) != null ? t : [], r, o, a);
      });
    }
    function d(e, t, n, r, o, a) {
      if (!t || (o === "" && (a == null || a.size === 0))) return [];
      var i = D(n),
        l = new Set(
          e.map(function (e) {
            return e.lid;
          }),
        );
      return r.filter(function (e) {
        var t;
        if (l.has(e.lid)) return !1;
        var n = (t = i.get(e.lid)) != null ? t : [];
        return x(e, n, o, a, null);
      });
    }
    function m(e, t) {
      return (
        t.length === 0 &&
        e.every(function (e) {
          var t = e.lid;
          return o("WAWebOrgAdminPersonName").isOrgAdminViewer(t);
        })
      );
    }
    function p(e, t, n, r, o, a) {
      if ((a === void 0 && (a = null), !e)) return [];
      var i = new Set(
        n.map(function (e) {
          return e.lid;
        }),
      );
      return t.filter(function (e) {
        return (
          (e.memberLID == null || !i.has(e.memberLID)) && N(e, o, a) && A(e, r)
        );
      });
    }
    function _(e, t) {
      return t === "all" || t === "member"
        ? !0
        : t === "not_joined" ||
            t === "invited" ||
            t === "invite_expired" ||
            t === "not_invited"
          ? !1
          : t === "owner" || t === "admin"
            ? f(e.role) === t
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    t,
                );
              })();
    }
    function f(e) {
      return e === "CREATOR" ? "owner" : e === "ADMIN" ? "admin" : "member";
    }
    function g(e) {
      var t;
      return e.memberLID != null
        ? null
        : e.status === "INVITED" || e.status === "EMAIL_SENT"
          ? ((t = e.inviteExpiry) != null ? t : 0) > o("WATimeUtils").unixTime()
            ? "invited"
            : "invite_expired"
          : "not_invited";
    }
    function h(e) {
      return g(e) === "not_invited";
    }
    function y(e, t) {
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
    function C(e, t) {
      return t === "all" || t === "not_joined"
        ? !0
        : t === "member" || t === "owner" || t === "admin"
          ? !1
          : t === "not_invited"
            ? h(e)
            : t === "invited" || t === "invite_expired"
              ? g(e) === t
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      t,
                  );
                })();
    }
    function b(e, t, n, r, o, a, i, l) {
      (r === void 0 && (r = ""),
        o === void 0 && (o = null),
        a === void 0 && (a = "all"),
        i === void 0 && (i = []),
        l === void 0 && (l = null));
      var s = c(!0, e, t, r, null),
        u = p(!0, t, e, r, null),
        d = function (n, r) {
          return c(!0, s, t, "", n, r).filter(function (e) {
            return _(e, a);
          });
        },
        m = function (t, n) {
          return p(!0, u, [], "", t, n).filter(function (e) {
            return C(e, a);
          });
        },
        f = D(t),
        g = w(
          n,
          [].concat(
            d(null, l).map(function (e) {
              var t,
                n = e.lid,
                r = e.memberTag;
              return [r].concat(
                ((t = f.get(n)) != null ? t : []).map(function (e) {
                  return e.memberTag;
                }),
              );
            }),
            m(null, l).map(function (e) {
              return [e.memberTag];
            }),
          ),
        ),
        h = w(
          i,
          [].concat(
            d(o, null).map(function (e) {
              var t,
                n = e.lid;
              return ((t = f.get(n)) != null ? t : []).map(function (e) {
                return e.secondaryMemberTag;
              });
            }),
            m(o, null).map(function (e) {
              return [e.secondaryMemberTag];
            }),
          ),
        ),
        y = c(!0, s, t, "", o, l),
        b = p(!0, u, [], "", o, l),
        v = b.length,
        S = function (t) {
          return (
            y.filter(function (e) {
              return _(e, t);
            }).length +
            b.filter(function (e) {
              return C(e, t);
            }).length
          );
        };
      return {
        memberCount: y.length,
        memberTagCounts: g,
        notJoinedCount: v,
        secondaryMemberTagCounts: h,
        statusCounts: {
          admin: S("admin"),
          all: y.length + v,
          invite_expired: S("invite_expired"),
          invited: S("invited"),
          member: S("member"),
          not_invited: S("not_invited"),
          not_joined: v,
          owner: S("owner"),
        },
      };
    }
    function v(e) {
      return e.filter(function (e) {
        return (
          h(e) &&
          e.status !== "JOINED" &&
          e.emailAddress != null &&
          o("WAWebOrgAdminInviteMembersUtils").isWellFormedOrgEmail(
            e.emailAddress,
          )
        );
      });
    }
    function S(e) {
      var t = g(e);
      return (
        (t === "invite_expired" || t === "invited") &&
        e.emailAddress != null &&
        o("WAWebOrgAdminInviteMembersUtils").isWellFormedOrgEmail(
          e.emailAddress,
        )
      );
    }
    function R(e) {
      return g(e) === "invite_expired" && S(e);
    }
    function L(t) {
      var n,
        r = ((n = t.inviteExpiry) != null ? n : 0) - e;
      return (
        g(t) === "invited" &&
        S(t) &&
        o("WATimeUtils").unixTime() - r >= o("WATimeUtils").WEEK_SECONDS
      );
    }
    function E(t, n) {
      var r = new Set(n),
        a = o("WATimeUtils").unixTime() + e;
      return t.map(function (e) {
        return r.has(e.id)
          ? babelHelpers.extends({}, e, { inviteExpiry: a, status: "INVITED" })
          : e;
      });
    }
    function k(e) {
      var t = D(e),
        n = new Map();
      for (var r of e) {
        var a,
          i,
          l,
          s,
          u,
          c = r.memberLID;
        if (c != null) {
          var d = n.get(c),
            m = o("WAWebOrgMemberDisplayName").getOrgMemberFullName(
              r.name,
              r.lastName,
            );
          n.set(c, {
            emailAddress:
              (a = r.emailAddress) != null
                ? a
                : d == null
                  ? void 0
                  : d.emailAddress,
            entries: (i = t.get(c)) != null ? i : [],
            lastName: m === "" ? (d == null ? void 0 : d.lastName) : r.lastName,
            memberTag:
              (l = r.memberTag) != null ? l : d == null ? void 0 : d.memberTag,
            name: m === "" ? (d == null ? void 0 : d.name) : r.name,
            phoneNumber:
              (s = r.phoneNumber) != null
                ? s
                : d == null
                  ? void 0
                  : d.phoneNumber,
            secondaryMemberTag:
              (u = r.secondaryMemberTag) != null
                ? u
                : d == null
                  ? void 0
                  : d.secondaryMemberTag,
          });
        }
      }
      return n;
    }
    function I(e, t) {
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
        return o != null && T(o) === T(e);
      });
    }
    function T(e) {
      var t = e.lastName,
        n = e.name;
      return o("WAWebOrgMemberDisplayName")
        .getOrgMemberFullName(n, t)
        .normalize("NFC");
    }
    function D(e) {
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
    function x(e, t, n, r, a) {
      var i =
        o(
          "WAWebOrgAdminDirectoryMemberDisplay",
        ).orgAdminDirectoryMemberMatchesQuery(e, n) ||
        s(e, n) ||
        t.some(function (e) {
          return A(e, n);
        });
      return i && $(e, t, r) && P(t, a);
    }
    function $(e, t, n) {
      return (
        n == null ||
        n.size === 0 ||
        (e.memberTag != null && n.has(e.memberTag)) ||
        t.some(function (e) {
          return e.memberTag != null && n.has(e.memberTag);
        })
      );
    }
    function P(e, t) {
      return (
        t == null ||
        t.size === 0 ||
        e.some(function (e) {
          return e.secondaryMemberTag != null && t.has(e.secondaryMemberTag);
        })
      );
    }
    function N(e, t, n) {
      return (
        (t == null ||
          t.size === 0 ||
          (e.memberTag != null && t.has(e.memberTag))) &&
        (n == null ||
          n.size === 0 ||
          (e.secondaryMemberTag != null && n.has(e.secondaryMemberTag)))
      );
    }
    function M(e, t, n) {
      return (
        e === "" && (t == null || t.size === 0) && (n == null || n.size === 0)
      );
    }
    function w(e, t) {
      var n = new Map();
      for (var r of t)
        for (var o of new Set(r)) {
          var a;
          n.set(o, ((a = n.get(o)) != null ? a : 0) + 1);
        }
      return new Map(
        e.map(function (e) {
          var t;
          return [e, (t = n.get(e)) != null ? t : 0];
        }),
      );
    }
    function A(e, t) {
      return t === "" || u(e, t);
    }
    ((l.INVITE_LIFETIME_SECONDS = e),
      (l.getWAWebOrgAdminManagedFilteredMembers = c),
      (l.getWAWebOrgAdminManagedSearchFallbackMembers = d),
      (l.isOrgAdminViewerAlone = m),
      (l.getWAWebOrgAdminRosterOnlyEntries = p),
      (l.orgAdminMemberMatchesStatus = _),
      (l.getOrgAdminMemberStatus = f),
      (l.getOrgAdminRosterInviteStatus = g),
      (l.isOrgAdminRosterEntryNotInvited = h),
      (l.isOrgAdminPeopleStatusOffered = y),
      (l.orgAdminRosterOnlyEntryMatchesStatus = C),
      (l.getWAWebOrgAdminPeopleCounts = b),
      (l.getWAWebOrgAdminRosterInvitees = v),
      (l.canResendOrgAdminRosterInvite = S),
      (l.isOrgAdminRosterInviteExpired = R),
      (l.isOrgAdminRosterInviteUnanswered = L),
      (l.withOrgAdminRosterEntriesInvited = E),
      (l.getWAWebOrgAdminRosterDetailsByMemberLID = k),
      (l.getSavedOrgAdminRosterEntries = I),
      (l.orgAdminRosterEntryMatchesQuery = A));
  },
  98,
);
