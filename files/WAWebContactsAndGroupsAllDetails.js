__d(
  "WAWebContactsAndGroupsAllDetails",
  [
    "fbt",
    "WAWebContactsAndGroupsCommunityGroupDetail.react",
    "WAWebContactsAndGroupsContactDisplay",
    "WAWebContactsAndGroupsMyCommunities",
    "WAWebContactsAndGroupsMyGroups",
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
          return c(n);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "community" &&
          "chat" in e
        ) {
          var r = e.chat;
          return String(
            o(
              "WAWebContactsAndGroupsCommunityGroupDetail.react",
            ).getCommunityGroupCountText(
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
          return String(
            o(
              "WAWebContactsAndGroupsCommunityGroupDetail.react",
            ).getCommunityGroupCountText(a.groups.length),
          );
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
        : o(
            "WAWebContactsAndGroupsCommunityGroupDetail.react",
          ).getGroupMemberCountText(e);
    }
    function c(e) {
      return String(
        u(o("WAWebContactsAndGroupsMyGroups").getGroupMemberCount(e)),
      );
    }
    ((l.getAllDetailsText = e), (l.getGroupDetails = u));
  },
  226,
);
