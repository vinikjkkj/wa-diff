__d(
  "WAWebContactsAndGroupsGroupSetup",
  [
    "WAWebContactsAndGroupsGroupsTableRows",
    "WAWebContactsAndGroupsMyGroups",
    "WAWebContactsAndGroupsSuggestionDismissals",
    "WAWebContactsAndGroupsThisWeek",
    "WAWebFrontendChatGetters",
    "WAWebGroupMetadataGetters",
    "WAWebGroupType",
    "WAWebProfilePicThumbGetters",
    "WAWebUserUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 3,
      s = 2,
      u = new Set([
        o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP,
        o("WAWebGroupType").GroupType.LINKED_GENERAL_GROUP,
      ]);
    function c(e, t) {
      return d(e.groupMetadata, t);
    }
    function d(e, t) {
      return o("WAWebContactsAndGroupsThisWeek").happenedThisWeek(
        e == null ? void 0 : e.creation,
        t,
      );
    }
    function m(e, t) {
      var n = e.groupMetadata;
      return (
        n != null &&
        o("WAWebUserUtils").isMeAccount(n.owner) &&
        !o("WAWebFrontendChatGetters").getIsCommunity(e) &&
        !u.has(o("WAWebGroupMetadataGetters").getGroupType(n)) &&
        o("WAWebContactsAndGroupsGroupsTableRows").isGroupAdmin(e) &&
        c(e, t) &&
        !o(
          "WAWebContactsAndGroupsSuggestionDismissals",
        ).isGroupSuggestionDismissed(e, "setup", t)
      );
    }
    function p(t) {
      var n = t.groupMetadata;
      if (n == null) return !1;
      var r = _({
        description: n.displayedDesc,
        memberCount: o("WAWebContactsAndGroupsMyGroups").getGroupMemberCount(t),
        photoUrl: o("WAWebProfilePicThumbGetters").getImgFull(
          t.contact.getProfilePicThumb(),
        ),
      });
      return r.length < e;
    }
    function _(e) {
      var t = e.description,
        n = e.memberCount,
        r = e.photoUrl,
        o = [];
      return (
        r != null && r !== "" && o.push("photo"),
        t != null && t.trim() !== "" && o.push("description"),
        (n != null ? n : 0) >= s && o.push("invite"),
        o
      );
    }
    ((l.GROUP_SETUP_STEP_COUNT = e),
      (l.isGroupCreatedThisWeek = c),
      (l.isGroupCreatedThisWeekFor = d),
      (l.isGroupSetupCandidate = m),
      (l.hasGroupSetupLeft = p),
      (l.getDoneGroupSetupSteps = _));
  },
  98,
);
