__d(
  "WAWebContactsAndGroupsGroupsTableRows",
  [
    "WAWebChatGetters",
    "WAWebContactsAndGroupsMyGroupJoins",
    "WAWebContactsAndGroupsMyGroups",
    "WAWebContactsAndGroupsSenderName",
    "WAWebContactsAndGroupsShownText",
    "WAWebFrontendChatGetters",
    "WAWebGroupAdminGroupSort",
    "WAWebUserUtils",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = t.filter,
        r = t.query,
        a = t.recentRanks,
        i = t.sort,
        l = o("WAWebContactsAndGroupsMyGroups").createGroupSearch(r),
        s = e.filter(function (e) {
          return p(e, n) && l(e);
        });
      return i === "recent"
        ? c(o("WAWebGroupAdminGroupSort").sortAdminGroups(s, "recent"), a)
        : i === "name"
          ? o("WAWebGroupAdminGroupSort").sortAdminGroups(s, "name")
          : i === "nameDescending"
            ? o("WAWebGroupAdminGroupSort").sortAdminGroups(s, "name").reverse()
            : i === "members"
              ? v(s, !1)
              : i === "membersAscending"
                ? v(s, !0)
                : i === "newest"
                  ? s.sort(d)
                  : i === "role"
                    ? C(s, !1)
                    : i === "roleAscending"
                      ? C(s, !0)
                      : i === "addedBy"
                        ? b(s, !1)
                        : i === "addedByDescending"
                          ? b(s, !0)
                          : (function () {
                              throw Error(
                                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                  i,
                              );
                            })();
    }
    function s(e) {
      return o("WAWebContactsAndGroupsMyGroups").getGroupRanks(
        o("WAWebGroupAdminGroupSort").sortAdminGroups(e, "recent"),
      );
    }
    function u(e, t) {
      var n = t.filter(function (t) {
        return !e.has(t.id.toString());
      });
      if (n.length === 0) return e;
      var r = 0;
      (e.forEach(function (e) {
        r = Math.min(r, e);
      }),
        (r -= n.length));
      var a = new Map(e);
      return (
        o("WAWebGroupAdminGroupSort")
          .sortAdminGroups(n, "recent")
          .forEach(function (e, t) {
            a.set(e.id.toString(), r + t);
          }),
        a
      );
    }
    function c(e, t) {
      return t == null
        ? [].concat(e)
        : e
            .map(function (n, r) {
              var o;
              return {
                chat: n,
                rank: (o = t.get(n.id.toString())) != null ? o : r - e.length,
              };
            })
            .sort(function (e, t) {
              return e.rank - t.rank;
            })
            .map(function (e) {
              var t = e.chat;
              return t;
            });
    }
    function d(e, t) {
      return m(t) - m(e);
    }
    function m(e) {
      var t, n, r, a;
      return (t =
        (n =
          (r = o("WAWebContactsAndGroupsMyGroupJoins").getCachedMyGroupJoin(
            e,
          )) == null
            ? void 0
            : r.t) != null
          ? n
          : (a = e.groupMetadata) == null
            ? void 0
            : a.creation) != null
        ? t
        : 0;
    }
    function p(e, t) {
      return (function (t) {
        if (t === "all") return !0;
        if (t === "admin") return f(e);
        if (t === "favorites")
          return o("WAWebFrontendChatGetters").getIsFavorite(e);
        if (t === "archived") return o("WAWebChatGetters").getArchive(e);
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          "listId" in t
        ) {
          var n,
            r = t.listId;
          return (
            ((n = o("WAWebChatGetters").getLabels(e)) == null
              ? void 0
              : n.includes(r)) === !0
          );
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      })(t);
    }
    function _(e, t) {
      var n = function (n) {
        return e.filter(function (e) {
          return p(e, n);
        }).length;
      };
      return {
        admin: n("admin"),
        all: n("all"),
        archived: n("archived"),
        favorites: n("favorites"),
        lists: new Map(
          t.map(function (e) {
            return [e, n({ listId: e })];
          }),
        ),
      };
    }
    function f(e) {
      return g(e.groupMetadata);
    }
    function g(e) {
      return (e == null ? void 0 : e.participants.iAmAdmin()) === !0;
    }
    function h(e) {
      return (e == null ? void 0 : e.participants.iAmSuperAdmin()) === !0
        ? 0
        : g(e)
          ? 1
          : 2;
    }
    function y(e) {
      return e === "addedBy" || e === "addedByDescending";
    }
    function C(e, t) {
      return o("WAWebGroupAdminGroupSort")
        .sortAdminGroups(e, "name")
        .sort(function (e, n) {
          var r = h(e.groupMetadata) - h(n.groupMetadata);
          return t ? -r : r;
        });
    }
    function b(e, t) {
      var n = [],
        r = [],
        a = [];
      return (
        o("WAWebGroupAdminGroupSort")
          .sortAdminGroups(e, "name")
          .forEach(function (e) {
            var t = o("WAWebContactsAndGroupsMyGroupJoins").getGroupJoinInfo(
                e,
                o("WAWebContactsAndGroupsMyGroupJoins").getCachedMyGroupJoin(e),
                o("WAWebUserUtils").isMeAccount,
              ),
              i = t.addedBy,
              l =
                i != null && i !== "invite"
                  ? o(
                      "WAWebContactsAndGroupsSenderName",
                    ).getContactsAndGroupsSenderName(e, i)
                  : "";
            l !== ""
              ? n.push({ chat: e, name: l })
              : i === "invite"
                ? r.push(e)
                : a.push(e);
          }),
        [].concat(
          o("WAWebContactsAndGroupsShownText")
            .sortByShownText(
              n,
              function (e) {
                var t = e.name;
                return t;
              },
              t,
            )
            .map(function (e) {
              var t = e.chat;
              return t;
            }),
          r,
          a,
        )
      );
    }
    function v(e, t) {
      return o("WAWebGroupAdminGroupSort")
        .sortAdminGroups(e, "name")
        .sort(function (e, n) {
          var r,
            a,
            i =
              ((r = o("WAWebContactsAndGroupsMyGroups").getGroupMemberCount(
                n,
              )) != null
                ? r
                : 0) -
              ((a = o("WAWebContactsAndGroupsMyGroups").getGroupMemberCount(
                e,
              )) != null
                ? a
                : 0);
          return t ? -i : i;
        });
    }
    ((l.getGroupsTableRows = e),
      (l.getRecentRanks = s),
      (l.addRecentRanks = u),
      (l.countGroupsByFilter = _),
      (l.isGroupAdmin = f),
      (l.isGroupAdminFor = g),
      (l.getMyRoleRank = h),
      (l.isAddedBySort = y));
  },
  98,
);
