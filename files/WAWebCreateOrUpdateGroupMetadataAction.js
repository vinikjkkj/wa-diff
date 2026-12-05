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
      var a,
        i,
        l,
        s,
        m,
        p,
        _,
        f,
        g,
        h,
        y,
        C,
        b = u(r("WAWebGroupMetadataCollection").get(e.id), t);
      if (b !== "ignore") {
        o("WAWebGroupQueryBridge").updateSubject(e.id, e.subject);
        var v = r("WAWebGroupMetadataCollection").gadd(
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
              afterReadDuration: (a = e.afterReadDuration) != null ? a : null,
              growthLockExpiration: e.growthLockExpiration,
              growthLockType: e.growthLockType,
              membershipApprovalMode: e.membershipApprovalMode,
              memberAddMode: e.memberAddMode,
              memberLinkMode: e.memberLinkMode,
              memberShareGroupHistoryMode: e.memberShareGroupHistoryMode,
              groupReactionSettings: e.groupReactionSettings,
            },
            c(e, b),
            {
              support: (i = e.support) != null ? i : !1,
              suspended: (l = e.suspended) != null ? l : !1,
              suspendAppealStatus:
                (s = e.suspendAppealStatus) != null ? s : null,
              suspendAppealUpdateTime:
                (m = e.suspendAppealUpdateTime) != null ? m : null,
              terminated: (p = e.terminated) != null ? p : !1,
              isParentGroup: (_ = e.isParentGroup) != null ? _ : !1,
              isParentGroupClosed: (f = e.isParentGroupClosed) != null ? f : !1,
              parentGroup: e.parentGroup,
              defaultSubgroup: (g = e.defaultSubgroup) != null ? g : !1,
              generalSubgroup: (h = e.generalSubgroup) != null ? h : !1,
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
              hiddenSubgroup: (y = e.hiddenSubgroup) != null ? y : !1,
              groupSafetyCheck: (C = e.groupSafetyCheck) != null ? C : !1,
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
          e.isInternal != null && v.set({ isInternal: e.isInternal }),
          d(v, t, n, b));
      }
    }
    function u(e, t) {
      return t == null ||
        (e == null ? void 0 : e.groupInfoMetadataRequestId) === t
        ? "apply"
        : (e == null ? void 0 : e.invalidatedGroupInfoMetadataRequestId) === t
          ? "metadata_only"
          : "ignore";
    }
    function c(e, t) {
      return t !== "apply"
        ? {}
        : {
            participants: o(
              "WAWebGroupHistoryParticipantStateHydration",
            ).guardGroupHistorySentStateDowngrade(e.id, e.participants),
            pastParticipants: e.pastParticipants,
          };
    }
    function d(e, t, n, r) {
      if (r === "metadata_only") {
        e.set(
          babelHelpers.extends(
            { invalidatedGroupInfoMetadataRequestId: null },
            n === !0 && { stale: !1 },
          ),
        );
        return;
      }
      m(e, t, n) &&
        e.set({
          stale: !1,
          invalidatedGroupInfoMetadataRequestId: null,
          groupInfoRoleVerificationFailed: !1,
          awaitingFreshGroupInfoParticipants: !1,
        });
    }
    function m(e, t, n) {
      return (
        t != null &&
        e.groupInfoMetadataRequestId === t &&
        n === !0 &&
        (e.awaitingFreshGroupInfoParticipants ||
          e.groupInfoRoleVerificationFailed)
      );
    }
    ((l.markGroupMetadataQueryFailed = e),
      (l.createOrUpdateGroupMetadataModelFromQuery = s));
  },
  98,
);
