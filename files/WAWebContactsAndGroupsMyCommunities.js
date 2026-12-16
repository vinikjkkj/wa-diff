__d(
  "WAWebContactsAndGroupsMyCommunities",
  [
    "WAWebChatCollection",
    "WAWebChatGetters",
    "WAWebChatGroupUtils",
    "WAWebChatSortTime",
    "WAWebCommunityAnnouncementGroupUtils",
    "WAWebContactsAndGroupsGroupsTableRows",
    "WAWebContactsAndGroupsMyGroups",
    "WAWebContactsAndGroupsTypoSearch",
    "WAWebFrontendChatGetters",
    "WAWebGroupMetadataTypeUtils",
    "WAWebGroupType",
  ],
  function (t, n, r, o, a, i, l) {
    var e = {
      members: S,
      membersAscending: function (t, n) {
        var e, r;
        return (
          ((e = o("WAWebContactsAndGroupsMyGroups").getGroupMemberCount(t)) !=
          null
            ? e
            : 0) -
            ((r = o("WAWebContactsAndGroupsMyGroups").getGroupMemberCount(n)) !=
            null
              ? r
              : 0) || v(t, n)
        );
      },
      name: v,
      nameDescending: function (t, n) {
        return v(n, t);
      },
      recent: R,
      recentAscending: L,
      role: function (t, n) {
        return (
          o("WAWebContactsAndGroupsGroupsTableRows").getMyRoleRank(
            t.groupMetadata,
          ) -
            o("WAWebContactsAndGroupsGroupsTableRows").getMyRoleRank(
              n.groupMetadata,
            ) || v(t, n)
        );
      },
      roleAscending: function (t, n) {
        return (
          o("WAWebContactsAndGroupsGroupsTableRows").getMyRoleRank(
            n.groupMetadata,
          ) -
            o("WAWebContactsAndGroupsGroupsTableRows").getMyRoleRank(
              t.groupMetadata,
            ) || v(t, n)
        );
      },
    };
    function s() {
      return o("WAWebChatCollection").ChatCollection.filter(u).sort(v);
    }
    function u(e) {
      return (
        o("WAWebChatGetters").getIsGroup(e) &&
        e.groupMetadata != null &&
        !e.isLocked &&
        o("WAWebFrontendChatGetters").getIsCommunity(e)
      );
    }
    function c(e, t, n, r) {
      return o("WAWebContactsAndGroupsTypoSearch")
        .filterWithTypoFallback(
          e,
          n,
          function (e) {
            return (
              t === "all" ||
              o("WAWebContactsAndGroupsGroupsTableRows").isGroupAdmin(e)
            );
          },
          o("WAWebContactsAndGroupsMyGroups").createGroupSearch(n),
          o("WAWebContactsAndGroupsTypoSearch").matchesCommunityWithTypos,
        )
        .sort(d(r));
    }
    function d(t) {
      if (t !== "groupCount" && t !== "groupCountAscending") return e[t];
      var n = new Map(),
        r = function (t) {
          var e,
            r = (e = n.get(t)) != null ? e : f(t).length;
          return (n.set(t, r), r);
        },
        o = t === "groupCountAscending";
      return function (e, t) {
        var n = r(e),
          a = r(t);
        if ((n === 0) != (a === 0)) return n === 0 ? 1 : -1;
        var i = a - n;
        return (o ? -i : i) || v(e, t);
      };
    }
    function m(e) {
      var t;
      return (
        ((t = e.groupMetadata) == null ? void 0 : t.parentGroup) != null ||
        o("WAWebFrontendChatGetters").getIsCommunity(e)
      );
    }
    function p(e) {
      var t = [];
      return (
        e.forEach(function (e) {
          var n = e.groupMetadata;
          [
            n,
            o(
              "WAWebCommunityAnnouncementGroupUtils",
            ).getCommunityAnnouncementGroupMetadata(n),
          ].forEach(function (e) {
            e != null && t.push(e.participants);
          });
        }),
        t
      );
    }
    function _(e) {
      return b(e).reduce(function (e, t) {
        return Math.max(e, o("WAWebChatSortTime").getChatSortTime(t));
      }, 0);
    }
    function f(e) {
      var t = e.groupMetadata;
      return t == null
        ? []
        : []
            .concat(
              b(e).map(function (e) {
                return {
                  chat: e,
                  isAnnouncements: o(
                    "WAWebChatGroupUtils",
                  ).isCommunityAnnouncementGroup(e),
                  kind: "joined",
                };
              }),
              t
                .getUnjoinedSubgroupsMetadata()
                .filter(function (e) {
                  return (
                    o("WAWebGroupMetadataTypeUtils").getGroupTypeForMetadata(
                      e,
                    ) !==
                    o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP
                  );
                })
                .map(function (e) {
                  return { isAnnouncements: !1, kind: "unjoined", metadata: e };
                }),
            )
            .sort(h);
    }
    function g(e) {
      return e.kind === "joined"
        ? e.chat.id.toString()
        : e.metadata.id.toString();
    }
    function h(e, t) {
      return y(e) - y(t) || C(e).localeCompare(C(t));
    }
    function y(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.isAnnouncements === !0
        )
          return 0;
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "joined" &&
          "chat" in e
        ) {
          var t = e.chat;
          return o("WAWebContactsAndGroupsGroupsTableRows").isGroupAdmin(t)
            ? 1
            : 2;
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "unjoined"
        )
          return 3;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function C(e) {
      return e.kind === "joined" ? e.chat.title() : e.metadata.subject;
    }
    function b(e) {
      var t, n;
      return (
        (t =
          (n = e.groupMetadata) == null
            ? void 0
            : n.getJoinedSubgroupsChat()) != null
          ? t
          : []
      ).filter(function (e) {
        return !e.isLocked;
      });
    }
    function v(e, t) {
      return e.title().localeCompare(t.title());
    }
    function S(e, t) {
      var n, r;
      return (
        ((n = o("WAWebContactsAndGroupsMyGroups").getGroupMemberCount(t)) !=
        null
          ? n
          : 0) -
          ((r = o("WAWebContactsAndGroupsMyGroups").getGroupMemberCount(e)) !=
          null
            ? r
            : 0) || v(e, t)
      );
    }
    function R(e, t) {
      return _(t) - _(e) || v(e, t);
    }
    function L(e, t) {
      var n = _(e),
        r = _(t);
      return (n === 0) != (r === 0) ? (n === 0 ? 1 : -1) : n - r || v(e, t);
    }
    ((l.getMyCommunities = s),
      (l.isMyCommunity = u),
      (l.getCommunitiesTableRows = c),
      (l.isInCommunity = m),
      (l.getCommunityParticipantLists = p),
      (l.getCommunityLastActive = _),
      (l.getCommunityGroups = f),
      (l.getCommunityGroupId = g),
      (l.getVisibleJoinedGroups = b));
  },
  98,
);
