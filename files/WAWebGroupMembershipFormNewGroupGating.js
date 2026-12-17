__d(
  "WAWebGroupMembershipFormNewGroupGating",
  ["WAWebGroupMembershipFormCrypto", "WAWebGroupMembershipFormGating"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        o(
          "WAWebGroupMembershipFormCrypto",
        ).canPrepareMembershipFormKeyForGroupCreation() &&
        o(
          "WAWebGroupMembershipFormGating",
        ).isGroupMembershipFormOnGroupCreationEnabled()
      );
    }
    l.canAddGroupMembershipFormOnGroupCreation = e;
  },
  98,
);
