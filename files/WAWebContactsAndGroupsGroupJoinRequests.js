__d(
  "WAWebContactsAndGroupsGroupJoinRequests",
  ["WAWebGroupMembershipApprovalRequestCollection"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t,
        n =
          (t = e.groupMetadata) == null ? void 0 : t.membershipApprovalRequests;
      return n instanceof r("WAWebGroupMembershipApprovalRequestCollection")
        ? n
        : null;
    }
    l.getGroupJoinRequests = e;
  },
  98,
);
