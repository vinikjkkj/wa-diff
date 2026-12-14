__d(
  "WAWebGroupQueryBridge",
  [
    "WALogger",
    "WATypeUtils",
    "WAWebBackendApi",
    "WAWebBackendErrors",
    "WAWebGroupQueryGroupJob",
    "WAWebGroupQueryJob",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t, n) {
      o("WALogger")
        .LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "querying server for groupMetadata of group id ",
              "",
            ])),
          t.toLogString(),
        )
        .tags("groups");
      var r = o("WAWebGroupQueryGroupJob").queryGroupJob(
        t,
        "out_of_sync_update",
        { queryPriority: n },
      );
      try {
        var a = await r;
        if (a.status === "success") {
          var i,
            l,
            u,
            c,
            p,
            _,
            f,
            g,
            h,
            y,
            C,
            b,
            v,
            S,
            R,
            L = a.groupInfo;
          return (
            d(t, L.subject),
            m(t, (i = L.isLidAddressingMode) != null ? i : !0),
            {
              id: L.id,
              owner: L.owner,
              creation: L.creation,
              subject: L.subject,
              desc: L.desc,
              descId: L.descId,
              descOwner: L.descOwner,
              descTime: L.descTime,
              restrict: (l = L.restrict) != null ? l : !1,
              announce: (u = L.announce) != null ? u : !1,
              noFrequentlyForwarded:
                (c = L.noFrequentlyForwarded) != null ? c : !1,
              ephemeralDuration: (p = L.ephemeralDuration) != null ? p : 0,
              membershipApprovalMode: L.membershipApprovalMode,
              participants: L.participants,
              support: (_ = L.support) != null ? _ : !1,
              suspended: (f = L.suspended) != null ? f : !1,
              terminated: (g = L.terminated) != null ? g : !1,
              parentGroup: L.parentGroup,
              isParentGroup: (h = L.isParentGroup) != null ? h : !1,
              isParentGroupClosed: (y = L.isParentGroupClosed) != null ? y : !1,
              defaultSubgroup: (C = L.defaultSubgroup) != null ? C : !1,
              generalSubgroup: (b = L.generalSubgroup) != null ? b : !1,
              isLidAddressingMode: (v = L.isLidAddressingMode) != null ? v : !0,
              allowNonAdminSubGroupCreation: L.allowNonAdminSubGroupCreation,
              generalChatAutoAddDisabled: L.generalChatAutoAddDisabled,
              hiddenSubgroup: (S = L.hiddenSubgroup) != null ? S : !1,
              groupSafetyCheck: (R = L.groupSafetyCheck) != null ? R : !1,
            }
          );
        } else if (
          a.status === "terminated_local" ||
          a.status === "terminated" ||
          a.status === "not_member"
        )
          return { id: t, stale: !1 };
        o("WALogger").WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "Store:GroupMetadata Unexpected server response",
            ])),
        );
      } catch (e) {
        if (
          e instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
          e.status >= 400
        )
          return { id: t, stale: !1 };
        throw e;
      }
    }
    function c(e) {
      return o("WAWebGroupQueryJob")
        .queryGroupInvite(e)
        .then(function (e) {
          return { status: 200, groupInfo: e };
        });
    }
    function d(e, t) {
      o("WATypeUtils").isString(t) &&
        o("WAWebBackendApi").frontendFireAndForget("updateGroupSubject", {
          id: e,
          subject: t,
        });
    }
    function m(e, t) {
      o("WAWebBackendApi").frontendFireAndForget("updateGroupAddressingMode", {
        id: e,
        isLidAddressingMode: t,
      });
    }
    ((l.sendQueryGroup = u),
      (l.sendQueryGroupInvite = c),
      (l.updateSubject = d));
  },
  98,
);
