__d(
  "WAWebOrgStatusReceiveChecks",
  [
    "$InternalEnum",
    "WAWebApiContact",
    "WAWebDBOrg",
    "WAWebHandleMsgError",
    "WAWebMsgType",
    "WAWebOrgGatingUtils",
    "WAWebOrgStatusTarget",
    "WAWebUserUtils",
    "WAWebWamEnumE2eFailureReason",
    "WAWebWidFactory",
    "WAWebWidToJid",
  ],
  function (t, n, r, o, a, i, l) {
    var e = n("$InternalEnum")({
        ReceiveDisabled: "org_receive_disabled",
        TargetMismatch: "org_target_mismatch",
        MembershipMissing: "org_membership_missing",
        MembershipUnavailable: "org_membership_unavailable",
      }),
      s = (function (t) {
        function n(n) {
          var r;
          return (
            (r =
              t.call(
                this,
                n,
                o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
                  .INVALID_MESSAGE,
                { sendLogs: 0, skipFBLoggerReporting: n === e.ReceiveDisabled },
              ) || this),
            (r.name = "OrgStatusValidationError"),
            r
          );
        }
        return (babelHelpers.inheritsLoose(n, t), n);
      })(o("WAWebHandleMsgError").MessageValidationError);
    async function u(t) {
      var n = t.author,
        r = t.msg,
        a = t.targets;
      if (
        !(
          r.kind === o("WAWebMsgType").MsgKind.ProtocolRevoke ||
          o("WAWebUserUtils").isMeAccount(n)
        )
      ) {
        var i = o("WAWebOrgStatusTarget").getReceivedOrgStatusTarget(a);
        if (i.type !== "ordinary") {
          if (!o("WAWebOrgGatingUtils").isOrgStatusReceiverEnabled())
            throw new s(e.ReceiveDisabled);
          if (i.type === "invalid") throw new s(e.TargetMismatch);
          var l = await c(i.orgId, n);
          if (l != null) throw new s(l);
        }
      }
    }
    async function c(t, n) {
      var r = o("WAWebWidFactory").asUserWidOrThrow(n);
      if (
        await o("WAWebApiContact").isAddressBookContact(
          o("WAWebWidToJid").widToUserJid(r),
        )
      )
        return null;
      if (!r.isLid()) return e.MembershipUnavailable;
      var a = await o("WAWebDBOrg").readOrgDirectoryMembership(t, r.user);
      return a === "member"
        ? null
        : a === "not_member"
          ? e.MembershipMissing
          : a === "unavailable"
            ? e.MembershipUnavailable
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    a,
                );
              })();
    }
    ((l.OrgStatusDropReason = e),
      (l.OrgStatusValidationError = s),
      (l.checkReceivedOrgStatus = u));
  },
  98,
);
