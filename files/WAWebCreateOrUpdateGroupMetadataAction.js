__d(
  "WAWebCreateOrUpdateGroupMetadataAction",
  [
    "WAWebChatCollection",
    "WAWebCommunityGatingUtils",
    "WAWebGroupHistoryParticipantStateHydration",
    "WAWebGroupMetadataCollection",
    "WAWebGroupQueryBridge",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n;
      (n = r("WAWebGroupMetadataCollection").get(e)) == null ||
        n.failGroupInfoMetadataRequest(t);
    }
    function s(e, t, n) {
      var a, i, l, s, u, c, d, m, p, _, f, g, h;
      if (
        !(
          t != null &&
          ((a = r("WAWebGroupMetadataCollection").get(e.id)) == null
            ? void 0
            : a.groupInfoMetadataRequestId) !== t
        )
      ) {
        o("WAWebGroupQueryBridge").updateSubject(e.id, e.subject);
        var y = r("WAWebGroupMetadataCollection").gadd(
          babelHelpers.extends(
            {
              id: e.id,
              owner: e.owner,
              subject: e.subject,
              creation: e.creation,
              desc: e.desc,
              descId: e.descId,
              descOwner: e.descOwner,
              descTime: e.descTime,
              restrict: e.restrict || !1,
              announce: e.announce || !1,
              noFrequentlyForwarded: e.noFrequentlyForwarded || !1,
              ephemeralDuration: e.ephemeralDuration || 0,
              afterReadDuration: (i = e.afterReadDuration) != null ? i : null,
              growthLockExpiration: e.growthLockExpiration,
              growthLockType: e.growthLockType,
              membershipApprovalMode: e.membershipApprovalMode,
              memberAddMode: e.memberAddMode,
              memberLinkMode: e.memberLinkMode,
              memberShareGroupHistoryMode: e.memberShareGroupHistoryMode,
              groupReactionSettings: e.groupReactionSettings,
              participants: o(
                "WAWebGroupHistoryParticipantStateHydration",
              ).guardGroupHistorySentStateDowngrade(e.id, e.participants),
              pastParticipants: e.pastParticipants,
              support: (l = e.support) != null ? l : !1,
              suspended: (s = e.suspended) != null ? s : !1,
              suspendAppealStatus:
                (u = e.suspendAppealStatus) != null ? u : null,
              suspendAppealUpdateTime:
                (c = e.suspendAppealUpdateTime) != null ? c : null,
              terminated: (d = e.terminated) != null ? d : !1,
              isParentGroup: (m = e.isParentGroup) != null ? m : !1,
              isParentGroupClosed: (p = e.isParentGroupClosed) != null ? p : !1,
              parentGroup: e.parentGroup,
              defaultSubgroup: (_ = e.defaultSubgroup) != null ? _ : !1,
              generalSubgroup: (f = e.generalSubgroup) != null ? f : !1,
              deviceStale: !0,
              size: e.size,
              isLidAddressingMode: e.isLidAddressingMode,
              reportToAdminMode: e.reportToAdminMode,
            },
            e.reportToAdminMode === !1 && { lastReportToAdminTimestamp: null },
            {
              allowNonAdminSubGroupCreation: e.allowNonAdminSubGroupCreation,
              generalChatAutoAddDisabled: e.generalChatAutoAddDisabled,
              hasCapi: e.hasCapi,
              hiddenSubgroup: (g = e.hiddenSubgroup) != null ? g : !1,
              groupSafetyCheck: (h = e.groupSafetyCheck) != null ? h : !1,
              isOpenBotGroup: e.isOpenBotGroup,
              isTeeBotGroup: e.isTeeBotGroup,
            },
          ),
        );
        (e.isParentGroup === !0 &&
          o("WAWebCommunityGatingUtils").fetchMissingParentGroupsEnabled() &&
          o("WAWebChatCollection").ChatCollection.gadd({
            id: e.id,
            isReadOnly: !1,
          }),
          e.isInternal != null && y.set({ isInternal: e.isInternal }),
          t != null &&
            y.groupInfoMetadataRequestId === t &&
            y.awaitingFreshGroupInfoParticipants &&
            n === !0 &&
            y.set({
              stale: !1,
              groupInfoRoleVerificationFailed: !1,
              awaitingFreshGroupInfoParticipants: !1,
            }));
      }
    }
    ((l.markGroupMetadataQueryFailed = e),
      (l.createOrUpdateGroupMetadataModelFromQuery = s));
  },
  98,
);
