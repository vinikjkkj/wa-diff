__d(
  "WAWebContactsAndGroupsGroupsTableRows",
  [
    "WAWebChatGetters",
    "WAWebChatSortTime",
    "WAWebContactsAndGroupsMyGroupJoins",
    "WAWebContactsAndGroupsMyGroups",
    "WAWebContactsAndGroupsSenderName",
    "WAWebContactsAndGroupsShownText",
    "WAWebContactsAndGroupsTypoSearch",
    "WAWebFrontendChatGetters",
    "WAWebGroupAdminGroupSort",
    "WAWebUserUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = Math.pow(2, 30);
    function s(e, t) {
      var n = t.filter,
        r = t.query,
        a = t.recentRanks,
        i = t.sort,
        l = o("WAWebContactsAndGroupsTypoSearch").filterWithTypoFallback(
          e,
          r,
          function (e) {
            return y(e, n);
          },
          o("WAWebContactsAndGroupsMyGroups").createGroupSearch(r),
          o("WAWebContactsAndGroupsTypoSearch").matchesChatWithTypos,
        );
      return i === "recent"
        ? d(o("WAWebGroupAdminGroupSort").sortAdminGroups(l, "recent"), a)
        : i === "recentAscending"
          ? m(
              d(o("WAWebGroupAdminGroupSort").sortAdminGroups(l, "recent"), a),
              a,
            )
          : i === "name"
            ? o("WAWebGroupAdminGroupSort").sortAdminGroups(l, "name")
            : i === "nameDescending"
              ? o("WAWebGroupAdminGroupSort")
                  .sortAdminGroups(l, "name")
                  .reverse()
              : i === "members"
                ? I(l, !1)
                : i === "membersAscending"
                  ? I(l, !0)
                  : i === "newest"
                    ? g(l, !1)
                    : i === "newestAscending"
                      ? g(l, !0)
                      : i === "role"
                        ? L(l, !1)
                        : i === "roleAscending"
                          ? L(l, !0)
                          : i === "addedBy"
                            ? E(l, !1)
                            : i === "addedByDescending"
                              ? E(l, !0)
                              : (function () {
                                  throw Error(
                                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                      i,
                                  );
                                })();
    }
    function u(t) {
      return new Map(
        o("WAWebGroupAdminGroupSort")
          .sortAdminGroups(t, "recent")
          .map(function (t, n) {
            return [
              t.id.toString(),
              o("WAWebChatSortTime").getChatSortTime(t) > 0 ? n : e + n,
            ];
          }),
      );
    }
    function c(e, t) {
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
    function d(e, t) {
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
    function m(t, n) {
      var r = function (r) {
          var t;
          return n == null
            ? o("WAWebChatSortTime").getChatSortTime(r) <= 0
            : ((t = n.get(r.id.toString())) != null ? t : -1) >= e;
        },
        a = t.filter(function (e) {
          return !r(e);
        }),
        i = t.filter(r);
      return [].concat(
        p(a.reverse()),
        o("WAWebGroupAdminGroupSort").sortAdminGroups(i, "name"),
      );
    }
    function p(e) {
      var t = [],
        n = [];
      return (
        e.forEach(function (e) {
          (n.length > 0 &&
            o("WAWebChatSortTime").getChatSortTime(n[0]) !==
              o("WAWebChatSortTime").getChatSortTime(e) &&
            (t.push.apply(
              t,
              o("WAWebGroupAdminGroupSort").sortAdminGroups(n, "name"),
            ),
            (n = [])),
            n.push(e));
        }),
        [].concat(t, o("WAWebGroupAdminGroupSort").sortAdminGroups(n, "name"))
      );
    }
    function _(e) {
      return e === "recent" || e === "recentAscending";
    }
    function f(e) {
      return e === "newest" || e === "newestAscending";
    }
    function g(e, t) {
      return e.sort(function (e, n) {
        var r = h(e),
          o = h(n);
        return (r === 0) != (o === 0)
          ? r === 0
            ? 1
            : -1
          : (t ? r - o : o - r) || e.title().localeCompare(n.title());
      });
    }
    function h(e) {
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
    function y(e, t) {
      return (function (t) {
        if (t === "all") return !0;
        if (t === "admin") return b(e);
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
    function C(e, t) {
      var n = function (n) {
        return e.filter(function (e) {
          return y(e, n);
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
    function b(e) {
      return v(e.groupMetadata);
    }
    function v(e) {
      return (e == null ? void 0 : e.participants.iAmAdmin()) === !0;
    }
    function S(e) {
      return v(e) ? 0 : 1;
    }
    function R(e) {
      return e === "addedBy" || e === "addedByDescending";
    }
    function L(e, t) {
      return o("WAWebGroupAdminGroupSort")
        .sortAdminGroups(e, "name")
        .sort(function (e, n) {
          var r = S(e.groupMetadata) - S(n.groupMetadata);
          return t ? -r : r;
        });
    }
    function E(e, t) {
      var n = { contact: [], name: [], number: [] },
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
              i = t.addedBy;
            if (i === "invite") {
              r.push(e);
              return;
            }
            var l =
              i == null
                ? null
                : o(
                    "WAWebContactsAndGroupsSenderName",
                  ).getContactsAndGroupsSenderSortKey(e, i);
            l == null ? a.push(e) : n[l.kind].push({ chat: e, text: l.text });
          }),
        [].concat(k(n.contact, t), k(n.name, t), k(n.number, t), r, a)
      );
    }
    function k(e, t) {
      return o("WAWebContactsAndGroupsShownText")
        .sortByShownText(
          e,
          function (e) {
            var t = e.text;
            return t;
          },
          t,
        )
        .map(function (e) {
          var t = e.chat;
          return t;
        });
    }
    function I(e, t) {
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
    ((l.getGroupsTableRows = s),
      (l.getRecentRanks = u),
      (l.addRecentRanks = c),
      (l.isRecentSort = _),
      (l.isJoinedSort = f),
      (l.countGroupsByFilter = C),
      (l.isGroupAdmin = b),
      (l.isGroupAdminFor = v),
      (l.getMyRoleRank = S),
      (l.isAddedBySort = R));
  },
  98,
);
