__d(
  "WAWebQueryGroupAction",
  [
    "WAWebBackendRuntime",
    "WAWebChatCollection",
    "WAWebContactCollection",
    "WAWebGroupMetadataModel",
    "WAWebGroupQueryBridge",
    "WAWebGroupQueryService",
    "WAWebLidMappingService",
    "WAWebLidMappingUsernameLearnUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = [
      "groupJoinContext",
      "membershipApprovalRequest",
      "parentGroupSubject",
      "subject",
    ];
    async function s(t) {
      var n = await (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebGroupQueryService").GroupQueryService,
              ).sendQueryGroupInvite
            : o("WAWebGroupQueryBridge").sendQueryGroupInvite
        )(t),
        a = n.groupInfo,
        i = n.status;
      await (
        o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime").runtime(
              o("WAWebLidMappingService").LidMappingService,
            ).processParsedGroupInfosForLidMappingAndUsernames
          : o("WAWebLidMappingUsernameLearnUtils")
              .processParsedGroupInfosForLidMappingAndUsernames
      )([a]);
      var l = a.groupJoinContext,
        s = a.membershipApprovalRequest,
        u = a.parentGroupSubject,
        c = a.subject,
        d = babelHelpers.objectWithoutPropertiesLoose(a, e),
        m = new (r("WAWebGroupMetadataModel"))(d);
      o("WAWebContactCollection").ContactCollection.gadd(m.id);
      var p = o("WAWebChatCollection").ChatCollection.get(m.id),
        _ = !!p && !p.isReadOnly;
      return {
        status: i,
        subject: c,
        groupMetadata: m,
        inGroup: _,
        parentGroupSubject: u,
        membershipApprovalRequest: !!s,
        groupJoinContext: !!l,
      };
    }
    l.queryGroupInviteInfo = s;
  },
  98,
);
