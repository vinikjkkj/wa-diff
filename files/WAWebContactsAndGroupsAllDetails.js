__d(
  "WAWebContactsAndGroupsAllDetails",
  [
    "fbt",
    "WAWebChatCollection",
    "WAWebContactsAndGroupsCommunityGroupDetail.react",
    "WAWebContactsAndGroupsContactDisplay",
    "WAWebContactsAndGroupsMyCommunities",
    "WAWebContactsAndGroupsMyGroups",
    "WAWebFrontendGroupMetadataGetters",
    "WAWebGroupMetadataGetters",
    "WAWebGroupType",
  ],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "contact" &&
          "contact" in e
        ) {
          var t = e.contact;
          return o(
            "WAWebContactsAndGroupsContactDisplay",
          ).getContactsAndGroupsPhoneOrUsername(t);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "group" &&
          "chat" in e
        ) {
          var n = e.chat;
          return d(n);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "community" &&
          "chat" in e
        ) {
          var r = e.chat;
          return String(
            c(
              o("WAWebContactsAndGroupsMyCommunities").getCommunityGroupCount(
                r,
              ),
            ),
          );
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "sampleCommunity" &&
          "community" in e
        ) {
          var a = e.community;
          return String(c(a.groups.length));
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function u(e) {
      return e == null || e <= 0
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function c(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function d(e) {
      var t = o("WAWebContactsAndGroupsMyGroups").getGroupMemberCount(e),
        n = m(e);
      return n == null
        ? String(u(t))
        : t != null && t > 0
          ? n +
            " \xB7 " +
            String(
              o(
                "WAWebContactsAndGroupsCommunityGroupDetail.react",
              ).getGroupMemberCountText(t),
            )
          : n;
    }
    function m(e) {
      var t,
        n = e.groupMetadata;
      if (n == null) return null;
      var r = o("WAWebGroupMetadataGetters").getGroupType(n),
        a = o("WAWebFrontendGroupMetadataGetters").getParentGroup(n);
      return a == null ||
        (r !== o("WAWebGroupType").GroupType.LINKED_SUBGROUP &&
          r !== o("WAWebGroupType").GroupType.LINKED_GENERAL_GROUP)
        ? null
        : (t = o("WAWebChatCollection").ChatCollection.get(a)) == null
          ? void 0
          : t.formattedTitle;
    }
    ((l.getAllDetailsText = e),
      (l.getGroupDetails = u),
      (l.getCommunityDetails = c));
  },
  226,
);
