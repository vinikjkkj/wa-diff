__d(
  "WAWebGroupMetaConfigPipelineCheck",
  [
    "WAWebGroupMemberCount",
    "WAWebGroupMetaConfig",
    "WAWebGroupMetaConfigExposure",
    "WAWebGroupMetaConfigSyncJob",
    "WAWebWidFactory",
    "WAWebWidToJid",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 2,
      s = 2,
      u = 32;
    async function c(t) {
      var n,
        r = o("WAWebWidFactory").asGroupWidOrThrow(t.id),
        a = o("WAWebWidToJid").widToGroupJid(r);
      await o("WAWebGroupMetaConfigSyncJob").syncGroupMetaConfigTask(a);
      var i = o("WAWebGroupMetaConfig").getGroupMCNumberWithoutLogging(
          "mc_test_group_in_wa:wa_web_exposure_timing",
          r,
        ),
        l = o("WAWebGroupMemberCount").countGroupMembers(
          (n = t.groupMetadata) == null ? void 0 : n.size,
          t.getParticipantCount(),
        );
      (i !== e || d(l)) &&
        o("WAWebGroupMetaConfig").getGroupMCNumber(
          "mc_test_group_in_wa:wa_web_exposure_timing",
          r,
        );
      var s = o("WAWebGroupMetaConfigExposure")
        .getLoggedGroupMetaConfigExposures()
        .some(function (e) {
          return (
            e.groupJid === a &&
            e.key === "mc_test_group_in_wa:wa_web_exposure_timing"
          );
        });
    }
    function d(e) {
      return e >= s && e <= u;
    }
    l.logGroupMetaConfigPipelineCheck = c;
  },
  98,
);
