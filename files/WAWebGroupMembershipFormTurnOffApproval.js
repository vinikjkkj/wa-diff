__d(
  "WAWebGroupMembershipFormTurnOffApproval",
  [
    "Promise",
    "WAWebFrontendGroupMetadataGetters",
    "WAWebGroupMembershipFormActions",
    "WAWebGroupMembershipFormDevStore",
    "WAWebGroupMembershipFormGating",
    "WAWebGroupType",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e, t) {
      return (
        t !== !0 &&
        (e === o("WAWebGroupType").GroupType.DEFAULT ||
          e === o("WAWebGroupType").GroupType.LINKED_SUBGROUP) &&
        o(
          "WAWebGroupMembershipFormGating",
        ).isGroupMembershipFormSettingEnabled() &&
        o(
          "WAWebGroupMembershipFormActions",
        ).isGroupMembershipFormWriteAvailable()
      );
    }
    function u(t) {
      return c(t)
        ? o(
            "WAWebGroupMembershipFormActions",
          ).deleteGroupMembershipFormInBackground(
            o("WAWebWidFactory").asGroupWidOrThrow(t.id),
          )
        : (e || (e = n("Promise"))).resolve();
    }
    function c(e) {
      return (
        o(
          "WAWebGroupMembershipFormGating",
        ).isGroupMembershipFormSettingEnabled() &&
        o(
          "WAWebGroupMembershipFormActions",
        ).isGroupMembershipFormWriteAvailable() &&
        (o("WAWebGroupMembershipFormDevStore").isGMFDevMode()
          ? o("WAWebGroupMembershipFormDevStore").getDevMembershipFormRecord(
              o("WAWebWidFactory").asGroupWidOrThrow(e.id),
            ) != null
          : o("WAWebFrontendGroupMetadataGetters").getHasMembershipForm(e))
      );
    }
    ((l.isGroupMembershipFormEntryAvailable = s),
      (l.deleteGroupMembershipFormAfterApprovalOff = u));
  },
  98,
);
