__d(
  "WAWebGroupMembershipFormGroupDataCleanup",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAPromiseEach",
    "WAWebGroupDataEpoch",
    "WAWebGroupGetMembershipApprovalRequestsJob",
    "WAWebGroupRootKeyParticipants",
    "WAWebLazyLoadedRetriable",
    "WAWebSchemaGroupMembershipFormRequest",
    "WAWebSchemaGroupRootKeyState",
    "WAWebSchemaMembershipApprovalRequest",
    "WAWebSchemaParticipant",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")(
          "WAWebGroupMembershipFormRequestStore",
        )
          .__setRef("WAWebGroupMembershipFormGroupDataCleanup")
          .load();
      }, "GroupMembershipFormRequestStore"),
      c = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")(
          "WAWebMembershipFormSubmissionIdentity",
        )
          .__setRef("WAWebGroupMembershipFormGroupDataCleanup")
          .load();
      }, "MembershipFormSubmissionIdentity");
    async function d(e, t, n) {
      if (o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable()) {
        var r = await c();
        await r.deleteSubmissionIdentityRecords(e, t, n);
      }
    }
    async function m(t, n, a, i) {
      (a === void 0 &&
        (a = function () {
          return !0;
        }),
        i === void 0 && (i = !1));
      var l = async function () {
          return a() && !(i && (await _(t))) && a();
        },
        s = await Promise.allSettled([
          o(
            "WAWebGroupGetMembershipApprovalRequestsJob",
          ).removeAllMembershipApprovalRequestsAfterWrites(t, l),
          h(t, n, l),
        ]),
        u = s.find(function (e) {
          return e.status === "rejected";
        });
      return (u == null ? void 0 : u.status) === "rejected"
        ? (o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] failed to delete the data of a group the user is no longer in",
                ])),
            )
            .catching(r("getErrorSafe")(u.reason))
            .sendLogs("gmf-group-data-delete-failed"),
          !1)
        : !0;
    }
    async function p() {
      var e = await o("WAWebSchemaMembershipApprovalRequest")
          .getMembershipApprovalRequestTable()
          .all({ shouldDecrypt: !1 }),
        t = new Set(
          e.flatMap(function (e) {
            return e.membershipFormPayload != null ? [e.groupId] : [];
          }),
        );
      await o("WAPromiseEach").promiseEach(Array.from(t), async function (e) {
        try {
          var t = o("WAWebWidFactory").createWid(e),
            n = o("WAWebGroupDataEpoch").getGroupJoinEpoch(t),
            a = async function () {
              return (
                o("WAWebGroupDataEpoch").isGroupJoinEpochCurrent(t, n) &&
                (await o(
                  "WAWebGroupRootKeyParticipants",
                ).isCurrentUserConfirmedRemoved(t)) &&
                o("WAWebGroupDataEpoch").isGroupJoinEpochCurrent(t, n)
              );
            };
          (await a()) &&
            (await o(
              "WAWebGroupGetMembershipApprovalRequestsJob",
            ).removeAllMembershipApprovalRequestsAfterWrites(t, a));
        } catch (e) {
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] skipped a group in the left-group cleanup",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("gmf-left-group-cleanup-failed", { sampling: 0.01 });
        }
      });
    }
    async function _(e) {
      var t,
        n = await o("WAWebSchemaParticipant")
          .getParticipantTable()
          .get(e.toString());
      return (
        (n == null || (t = n.participants) == null
          ? void 0
          : t.some(function (e) {
              return o("WAWebUserUtils").isMeAccount(
                o("WAWebWidFactory").createWid(e),
              );
            })) === !0
      );
    }
    async function f() {
      if (o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable()) {
        var e = await c();
        await e.pruneSubmissionIdentityRecords(Date.now());
      }
    }
    async function g() {
      if (
        o(
          "WAWebSchemaGroupMembershipFormRequest",
        ).canUseGroupMembershipFormRequestTable()
      ) {
        var e = await u();
        await e.pruneExpiredGroupMembershipFormStoredRequests();
      }
    }
    async function h(e, t, n) {
      if (
        o(
          "WAWebSchemaGroupMembershipFormRequest",
        ).canUseGroupMembershipFormRequestTable()
      ) {
        var r = await u(),
          a = o("WAWebWidFactory").asGroupWidOrThrow(e);
        await (t == null
          ? r.deleteGroupMembershipFormStoredRequest(a)
          : r.deleteGroupMembershipFormStoredRequestStoredBy(a, t, n));
      }
    }
    ((l.deleteGroupMembershipFormIdentityRecords = d),
      (l.deleteGroupMembershipFormData = m),
      (l.purgeMembershipFormAnswersOfLeftGroups = p),
      (l.pruneGroupMembershipFormIdentityRecords = f),
      (l.pruneExpiredGroupMembershipFormRequests = g));
  },
  98,
);
