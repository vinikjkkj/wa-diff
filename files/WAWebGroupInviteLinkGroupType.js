__d(
  "WAWebGroupInviteLinkGroupType",
  ["WAWebGroupType"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return (
        e === o("WAWebGroupType").GroupType.COMMUNITY ||
        e === o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP
      );
    }
    l.isCommunityOrCAGGroupType = e;
  },
  98,
);
