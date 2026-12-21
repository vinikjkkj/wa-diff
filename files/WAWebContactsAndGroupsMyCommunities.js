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
      members: k,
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
              : 0) || E(t, n)
        );
      },
      name: E,
      nameDescending: function (t, n) {
        return E(n, t);
      },
      recent: I,
      recentAscending: T,
      role: function (t, n) {
        return (
          o("WAWebContactsAndGroupsGroupsTableRows").getMyRoleRank(
            t.groupMetadata,
          ) -
            o("WAWebContactsAndGroupsGroupsTableRows").getMyRoleRank(
              n.groupMetadata,
            ) || E(t, n)
        );
      },
      roleAscending: function (t, n) {
        return (
          o("WAWebContactsAndGroupsGroupsTableRows").getMyRoleRank(
            n.groupMetadata,
          ) -
            o("WAWebContactsAndGroupsGroupsTableRows").getMyRoleRank(
              t.groupMetadata,
            ) || E(t, n)
        );
      },
    };
    function s() {
      return o("WAWebChatCollection").ChatCollection.filter(u).sort(E);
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
            r = (e = n.get(t)) != null ? e : g(t);
          return (n.set(t, r), r);
        },
        o = t === "groupCountAscending";
      return function (e, t) {
        var n = r(e),
          a = r(t);
        if ((n === 0) != (a === 0)) return n === 0 ? 1 : -1;
        var i = a - n;
        return (o ? -i : i) || E(e, t);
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
      return L(e).reduce(function (e, t) {
        return Math.max(e, o("WAWebChatSortTime").getChatSortTime(t));
      }, 0);
    }
    function f(e) {
      var t = e.groupMetadata;
      return t == null
        ? []
        : []
            .concat(
              L(e).map(function (e) {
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
                .filter(C)
                .map(function (e) {
                  return { isAnnouncements: !1, kind: "unjoined", metadata: e };
                }),
            )
            .sort(b);
    }
    function g(e) {
      var t = e.groupMetadata;
      return t == null
        ? 0
        : L(e).length +
            t.getUnjoinedSubgroupsMetadata().reduce(function (e, t) {
              return C(t) ? e + 1 : e;
            }, 0);
    }
    function h(e) {
      var t;
      return (t = e.subject) != null ? t : "";
    }
    function y(e) {
      return e.kind === "joined"
        ? e.chat.id.toString()
        : e.metadata.id.toString();
    }
    function C(e) {
      return (
        o("WAWebGroupMetadataTypeUtils").getGroupTypeForMetadata(e) !==
        o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP
      );
    }
    function b(e, t) {
      return S(e) - S(t) || v(R(e), R(t));
    }
    function v(e, t) {
      return (e === "") != (t === "")
        ? e === ""
          ? 1
          : -1
        : e.localeCompare(t);
    }
    function S(e) {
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
    function R(e) {
      return e.kind === "joined" ? e.chat.title() : h(e.metadata);
    }
    function L(e) {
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
    function E(e, t) {
      return e.title().localeCompare(t.title());
    }
    function k(e, t) {
      var n, r;
      return (
        ((n = o("WAWebContactsAndGroupsMyGroups").getGroupMemberCount(t)) !=
        null
          ? n
          : 0) -
          ((r = o("WAWebContactsAndGroupsMyGroups").getGroupMemberCount(e)) !=
          null
            ? r
            : 0) || E(e, t)
      );
    }
    function I(e, t) {
      return _(t) - _(e) || E(e, t);
    }
    function T(e, t) {
      var n = _(e),
        r = _(t);
      return (n === 0) != (r === 0) ? (n === 0 ? 1 : -1) : n - r || E(e, t);
    }
    ((l.getMyCommunities = s),
      (l.isMyCommunity = u),
      (l.getCommunitiesTableRows = c),
      (l.isInCommunity = m),
      (l.getCommunityParticipantLists = p),
      (l.getCommunityLastActive = _),
      (l.getCommunityGroups = f),
      (l.getCommunityGroupCount = g),
      (l.getUnjoinedGroupName = h),
      (l.getCommunityGroupId = y),
      (l.getVisibleJoinedGroups = L));
  },
  98,
);
