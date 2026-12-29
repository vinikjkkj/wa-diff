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
      s = [
        "lastName",
        "memberTag",
        "name",
        "phoneNumber",
        "secondaryMemberTag",
      ],
      u = o("WAWebOrgAdminSearch").createOrgAdminSearch(function (e) {
        return [e.memberTag];
      }),
      c = o("WAWebOrgAdminSearch").createOrgAdminSearch(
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
    function d(e, t, n, r, o, a) {
      if ((a === void 0 && (a = null), !e || O(r, o, a))) return t;
      var i = N(n);
      return t.filter(function (e) {
        var t;
        return M(e, (t = i.get(e.lid)) != null ? t : [], r, o, a);
      });
    }
    function m(e, t, n, r, o, a) {
      if (!t || (o === "" && (a == null || a.size === 0))) return [];
      var i = N(n),
        l = new Set(
          e.map(function (e) {
            return e.lid;
          }),
        );
      return r.filter(function (e) {
        var t;
        if (l.has(e.lid)) return !1;
        var n = (t = i.get(e.lid)) != null ? t : [];
        return M(e, n, o, a, null);
      });
    }
    function p(e, t) {
      return (
        t.length === 0 &&
        e.every(function (e) {
          var t = e.lid;
          return o("WAWebOrgAdminPersonName").isOrgAdminViewer(t);
        })
      );
    }
    function _(e, t, n, r, o, a) {
      if ((a === void 0 && (a = null), !e)) return [];
      var i = new Set(
        n.map(function (e) {
          return e.lid;
        }),
      );
      return t.filter(function (e) {
        return (
          (e.memberLID == null || !i.has(e.memberLID)) && F(e, o, a) && U(e, r)
        );
      });
    }
    function f(e, t) {
      return t === "all" || t === "member"
        ? !0
        : t === "not_joined" ||
            t === "invited" ||
            t === "invite_expired" ||
            t === "not_invited"
          ? !1
          : t === "owner" || t === "admin"
            ? g(e.role) === t
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    t,
                );
              })();
    }
    function g(e) {
      return e === "CREATOR" ? "owner" : e === "ADMIN" ? "admin" : "member";
    }
    function h(e, t) {
      var n;
      return (
        t === void 0 && (t = o("WATimeUtils").unixTime()),
        e.memberLID != null
          ? null
          : e.status === "INVITED" || e.status === "EMAIL_SENT"
            ? ((n = e.inviteExpiry) != null ? n : 0) > t
              ? "invited"
              : "invite_expired"
            : "not_invited"
      );
    }
    function y(e) {
      return h(e) === "not_invited";
    }
    function C(e, t) {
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
    function b(e, t) {
      return t === "all" || t === "not_joined"
        ? !0
        : t === "member" || t === "owner" || t === "admin"
          ? !1
          : t === "not_invited"
            ? y(e)
            : t === "invited" || t === "invite_expired"
              ? h(e) === t
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      t,
                  );
                })();
    }
    function v(e, t) {
      return (
        e.some(function (e) {
          var t = e.role;
          return g(t) === "member";
        }) || _(!0, t, e, "", null).length > 0
      );
    }
    function S(e, t, n, r, o, a, i, l) {
      (r === void 0 && (r = ""),
        o === void 0 && (o = null),
        a === void 0 && (a = "all"),
        i === void 0 && (i = []),
        l === void 0 && (l = null));
      var s = d(!0, e, t, r, null),
        u = _(!0, t, e, r, null),
        c = function (n, r) {
          return d(!0, s, t, "", n, r).filter(function (e) {
            return f(e, a);
          });
        },
        m = function (t, n) {
          return _(!0, u, [], "", t, n).filter(function (e) {
            return b(e, a);
          });
        },
        p = N(t),
        g = B(
          n,
          [].concat(
            c(null, l).map(function (e) {
              var t,
                n = e.lid,
                r = e.memberTag;
              return [r].concat(
                ((t = p.get(n)) != null ? t : []).map(function (e) {
                  return e.memberTag;
                }),
              );
            }),
            m(null, l).map(function (e) {
              return [e.memberTag];
            }),
          ),
        ),
        h = B(
          i,
          [].concat(
            c(o, null).map(function (e) {
              var t,
                n = e.lid;
              return ((t = p.get(n)) != null ? t : []).map(function (e) {
                return e.secondaryMemberTag;
              });
            }),
            m(o, null).map(function (e) {
              return [e.secondaryMemberTag];
            }),
          ),
        ),
        y = d(!0, s, t, "", o, l),
        C = _(!0, u, [], "", o, l),
        v = C.length,
        S = function (t) {
          return (
            y.filter(function (e) {
              return f(e, t);
            }).length +
            C.filter(function (e) {
              return b(e, t);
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
    function R(e) {
      return e.filter(function (e) {
        return (
          y(e) &&
          e.status !== "JOINED" &&
          e.emailAddress != null &&
          o("WAWebOrgAdminInviteMembersUtils").isWellFormedOrgEmail(
            e.emailAddress,
          )
        );
      });
    }
    function L(e) {
      var t = h(e);
      return (
        (t === "invite_expired" || t === "invited") &&
        e.emailAddress != null &&
        o("WAWebOrgAdminInviteMembersUtils").isWellFormedOrgEmail(
          e.emailAddress,
        )
      );
    }
    function E(e, t) {
      return (
        t === void 0 && (t = o("WATimeUtils").unixTime()),
        h(e, t) === "invite_expired" && L(e)
      );
    }
    function k(t, n) {
      var r;
      n === void 0 && (n = o("WATimeUtils").unixTime());
      var a = ((r = t.inviteExpiry) != null ? r : 0) - e;
      return (
        h(t, n) === "invited" && L(t) && n - a >= o("WATimeUtils").WEEK_SECONDS
      );
    }
    function I(t) {
      var n,
        r = ((n = t.inviteExpiry) != null ? n : 0) - e;
      return (
        t.status === "EMAIL_SENT" &&
        L(t) &&
        Math.abs(o("WATimeUtils").unixTime() - r) < o("WATimeUtils").DAY_SECONDS
      );
    }
    function T(t, n) {
      var r = new Set(n),
        a = o("WATimeUtils").unixTime() + e;
      return t.map(function (e) {
        return r.has(e.id)
          ? babelHelpers.extends({}, e, { inviteExpiry: a, status: "INVITED" })
          : e;
      });
    }
    function D(e) {
      var t = N(e),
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
    function x(e, t) {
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
        return o != null && P(o) === P(e);
      });
    }
    function $(e, t) {
      return s.every(function (n) {
        var r, o;
        return (
          ((r = e[n]) != null ? r : "") ===
          ((o = t[n]) != null ? o : "").normalize("NFC")
        );
      });
    }
    function P(e) {
      var t = e.lastName,
        n = e.name;
      return o("WAWebOrgMemberDisplayName")
        .getOrgMemberFullName(n, t)
        .normalize("NFC");
    }
    function N(e) {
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
    function M(e, t, n, r, a) {
      var i =
        o(
          "WAWebOrgAdminDirectoryMemberDisplay",
        ).orgAdminDirectoryMemberMatchesQuery(e, n) ||
        u(e, n) ||
        t.some(function (e) {
          return U(e, n);
        });
      return i && w(e, t, r) && A(t, a);
    }
    function w(e, t, n) {
      return (
        n == null ||
        n.size === 0 ||
        W(e.memberTag, n) ||
        t.some(function (e) {
          return W(e.memberTag, n);
        }) ||
        (n.has(
          o("WAWebOrgAdminDirectoryMemberDisplay").UNTAGGED_MEMBER_FILTER,
        ) &&
          q(
            [e.memberTag].concat(
              t.map(function (e) {
                return e.memberTag;
              }),
            ),
          ))
      );
    }
    function A(e, t) {
      return (
        t == null ||
        t.size === 0 ||
        e.some(function (e) {
          return W(e.secondaryMemberTag, t);
        }) ||
        (t.has(
          o("WAWebOrgAdminDirectoryMemberDisplay").UNTAGGED_MEMBER_FILTER,
        ) &&
          q(
            e.map(function (e) {
              return e.secondaryMemberTag;
            }),
          ))
      );
    }
    function F(e, t, n) {
      var r, a;
      return (
        (t == null ||
          t.size === 0 ||
          t.has(
            (r = e.memberTag) != null
              ? r
              : o("WAWebOrgAdminDirectoryMemberDisplay").UNTAGGED_MEMBER_FILTER,
          )) &&
        (n == null ||
          n.size === 0 ||
          n.has(
            (a = e.secondaryMemberTag) != null
              ? a
              : o("WAWebOrgAdminDirectoryMemberDisplay").UNTAGGED_MEMBER_FILTER,
          ))
      );
    }
    function O(e, t, n) {
      return (
        e === "" && (t == null || t.size === 0) && (n == null || n.size === 0)
      );
    }
    function B(e, t) {
      var n = new Map();
      for (var r of t)
        for (var a of new Set(r)) {
          var i;
          n.set(a, ((i = n.get(a)) != null ? i : 0) + 1);
        }
      return (
        n.set(
          o("WAWebOrgAdminDirectoryMemberDisplay").UNTAGGED_MEMBER_FILTER,
          t.filter(q).length,
        ),
        new Map(
          e.map(function (e) {
            var t;
            return [e, (t = n.get(e)) != null ? t : 0];
          }),
        )
      );
    }
    function W(e, t) {
      return (
        e != null &&
        e !== o("WAWebOrgAdminDirectoryMemberDisplay").UNTAGGED_MEMBER_FILTER &&
        t.has(e)
      );
    }
    function q(e) {
      return !e.some(Boolean);
    }
    function U(e, t) {
      return t === "" || c(e, t);
    }
    ((l.INVITE_LIFETIME_SECONDS = e),
      (l.EDITABLE_FIELDS = s),
      (l.getWAWebOrgAdminManagedFilteredMembers = d),
      (l.getWAWebOrgAdminManagedSearchFallbackMembers = m),
      (l.isOrgAdminViewerAlone = p),
      (l.getWAWebOrgAdminRosterOnlyEntries = _),
      (l.orgAdminMemberMatchesStatus = f),
      (l.getOrgAdminMemberStatus = g),
      (l.getOrgAdminRosterInviteStatus = h),
      (l.isOrgAdminRosterEntryNotInvited = y),
      (l.isOrgAdminPeopleStatusOffered = C),
      (l.orgAdminRosterOnlyEntryMatchesStatus = b),
      (l.hasPeopleBesidesOrgAdmins = v),
      (l.getWAWebOrgAdminPeopleCounts = S),
      (l.getWAWebOrgAdminRosterInvitees = R),
      (l.canResendOrgAdminRosterInvite = L),
      (l.isOrgAdminRosterInviteExpired = E),
      (l.isOrgAdminRosterInviteUnanswered = k),
      (l.isOrgAdminRosterInviteRecent = I),
      (l.withOrgAdminRosterEntriesInvited = T),
      (l.getWAWebOrgAdminRosterDetailsByMemberLID = D),
      (l.getSavedOrgAdminRosterEntries = x),
      (l.isOrgAdminRosterEntryAsSent = $),
      (l.orgAdminRosterEntryMatchesQuery = U));
  },
  98,
);
