__d(
  "WAWebGroupMembershipFormGroupDataCleanup",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAPromiseEach",
    "WAWebBoolFunc",
    "WAWebGroupDataEpoch",
    "WAWebGroupGetMembershipApprovalRequestsJob",
    "WAWebGroupMembershipFormMemberAnswersStore",
    "WAWebGroupRootKeyParticipants",
    "WAWebLazyLoadedRetriable",
    "WAWebSchemaGroupMembershipFormRequest",
    "WAWebSchemaGroupRootKeyState",
    "WAWebSchemaMembershipApprovalRequest",
    "WAWebSchemaParticipant",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "compactMap",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")(
          "WAWebGroupMembershipFormRequestStore",
        )
          .__setRef("WAWebGroupMembershipFormGroupDataCleanup")
          .load();
      }, "GroupMembershipFormRequestStore"),
      d = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")(
          "WAWebMembershipFormSubmissionIdentity",
        )
          .__setRef("WAWebGroupMembershipFormGroupDataCleanup")
          .load();
      }, "MembershipFormSubmissionIdentity");
    async function m(e, t, n) {
      if (o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable()) {
        var r = await d();
        await r.deleteSubmissionIdentityRecords(e, t, n);
      }
    }
    async function p(t, n, a, i) {
      (a === void 0 && (a = o("WAWebBoolFunc").returnTrue),
        i === void 0 && (i = !1));
      var l = async function () {
          return a() && !(i && (await b(t))) && a();
        },
        s = await Promise.allSettled([
          o(
            "WAWebGroupGetMembershipApprovalRequestsJob",
          ).removeAllMembershipApprovalRequestsAfterWrites(t, l),
          y(t, l),
          R(t, n, l),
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
    async function _() {
      var e = await Promise.all([
          o("WAWebSchemaMembershipApprovalRequest")
            .getMembershipApprovalRequestTable()
            .all({ shouldDecrypt: !1 }),
          o("WAWebGroupMembershipFormMemberAnswersStore")
            .getGroupMembershipFormMemberAnswersGroupIds()
            .catch(function (e) {
              return (
                o("WALogger")
                  .WARN(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "[GMF] couldn't list the groups with copies of answers",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("gmf-left-group-cleanup-failed", {
                    sampling: 0.01,
                  }),
                []
              );
            }),
        ]),
        t = e[0],
        n = e[1],
        a = new Set(
          [].concat(
            t.flatMap(function (e) {
              return e.membershipFormPayload != null ? [e.groupId] : [];
            }),
            n,
          ),
        );
      await o("WAPromiseEach").promiseEach(Array.from(a), async function (e) {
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
            (await Promise.all([
              o(
                "WAWebGroupGetMembershipApprovalRequestsJob",
              ).removeAllMembershipApprovalRequestsAfterWrites(t, a),
              y(t, a),
            ]));
        } catch (e) {
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] skipped a group in the left-group cleanup",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("gmf-left-group-cleanup-failed", { sampling: 0.01 });
        }
      });
    }
    function f(e) {
      return y(e);
    }
    function g(e, t, n) {
      return o(
        "WAWebGroupGetMembershipApprovalRequestsJob",
      ).approvalRequestWrites.enqueue(e.toString(), function () {
        return o(
          "WAWebGroupMembershipFormMemberAnswersStore",
        ).removeGroupMembershipFormMemberAnswersOfRemoved(
          o("WAWebWidFactory").asGroupWidOrThrow(e),
          C(t),
          n,
        );
      });
    }
    function h(e, t) {
      return o(
        "WAWebGroupGetMembershipApprovalRequestsJob",
      ).approvalRequestWrites.enqueue(e.toString(), function () {
        return o(
          "WAWebGroupMembershipFormMemberAnswersStore",
        ).removePendingGroupMembershipFormMemberAnswers(
          o("WAWebWidFactory").asGroupWidOrThrow(e),
          C(t),
        );
      });
    }
    function y(e, t) {
      return (
        t === void 0 && (t = o("WAWebBoolFunc").returnTrue),
        o(
          "WAWebGroupGetMembershipApprovalRequestsJob",
        ).approvalRequestWrites.enqueue(e.toString(), async function () {
          (await t()) &&
            (await o(
              "WAWebGroupMembershipFormMemberAnswersStore",
            ).removeAllGroupMembershipFormMemberAnswers(
              o("WAWebWidFactory").asGroupWidOrThrow(e),
            ));
        })
      );
    }
    function C(e) {
      return r("compactMap")(e, function (e) {
        return e.isUser() ? o("WAWebWidFactory").asUserWidOrThrow(e) : null;
      });
    }
    async function b(e) {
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
    async function v() {
      if (o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable()) {
        var e = await d();
        await e.pruneSubmissionIdentityRecords(Date.now());
      }
    }
    async function S() {
      if (
        o(
          "WAWebSchemaGroupMembershipFormRequest",
        ).canUseGroupMembershipFormRequestTable()
      ) {
        var e = await c();
        await e.pruneExpiredGroupMembershipFormStoredRequests();
      }
    }
    async function R(e, t, n) {
      if (
        o(
          "WAWebSchemaGroupMembershipFormRequest",
        ).canUseGroupMembershipFormRequestTable()
      ) {
        var r = await c(),
          a = o("WAWebWidFactory").asGroupWidOrThrow(e);
        await (t == null
          ? r.deleteGroupMembershipFormStoredRequest(a)
          : r.deleteGroupMembershipFormStoredRequestStoredBy(a, t, n));
      }
    }
    ((l.deleteGroupMembershipFormIdentityRecords = m),
      (l.deleteGroupMembershipFormData = p),
      (l.purgeMembershipFormAnswersOfLeftGroups = _),
      (l.deleteAllGroupMembershipFormMemberAnswers = f),
      (l.deleteGroupMembershipFormMemberAnswers = g),
      (l.deleteGroupMembershipFormRequesterAnswers = h),
      (l.pruneGroupMembershipFormIdentityRecords = v),
      (l.pruneExpiredGroupMembershipFormRequests = S));
  },
  98,
);
