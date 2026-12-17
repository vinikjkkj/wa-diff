__d(
  "WAWebGroupGetMembershipApprovalRequestsJob",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAPromiseQueue",
    "WATimeUtils",
    "WAWebApiMembershipApprovalRequestStore",
    "WAWebBackendApi",
    "WAWebBackendErrors",
    "WAWebGroupDataEpoch",
    "WAWebGroupMembershipFormAnswersFetchGating",
    "WAWebGroupMembershipFormGating",
    "WAWebLazyLoadedRetriable",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["membershipFormAnswers"],
      s,
      u,
      c = new Set([401, 403]),
      d = new (o("WAPromiseQueue").PromiseQueueMap)(),
      m = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")(
          "WAWebGroupMembershipApprovalRequestWrites",
        )
          .__setRef("WAWebGroupGetMembershipApprovalRequestsJob")
          .load();
      }, "GroupMembershipApprovalRequestWrites"),
      p = r("JSResourceForInteraction")(
        "WAWebMexFetchMembershipApprovalRequestsJob",
      ).__setRef("WAWebGroupGetMembershipApprovalRequestsJob");
    async function _(e) {
      try {
        return await o(
          "WAWebGroupMembershipFormAnswersFetchGating",
        ).shouldFetchGroupMembershipFormAnswers(e);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] membership form answers gating failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("gmf-answers-gating-failed"),
          null
        );
      }
    }
    async function f(e, t) {
      if (
        !t &&
        !o(
          "WAWebGroupMembershipFormGating",
        ).isMexMembershipApprovalRequestsEnabled()
      ) {
        var n = await m();
        return n.queryIqMembershipApprovalRequests(e);
      }
      var r = await p.load(),
        a = r.fetchMexMembershipApprovalRequests;
      return a(e, t);
    }
    function g(e, t) {
      return (
        t === void 0 &&
          (t = function () {
            return !0;
          }),
        d.enqueue(e.toString(), async function () {
          (await t()) &&
            (await o(
              "WAWebApiMembershipApprovalRequestStore",
            ).removeAllMembershipApprovalRequests(e));
        })
      );
    }
    function h(e) {
      return y(
        e.id,
        o(
          "WAWebGroupMembershipFormAnswersFetchGating",
        ).shouldFetchGroupMembershipFormAnswersForGroupInfo(e),
      );
    }
    async function y(e, t, n) {
      var r = o("WAWebGroupDataEpoch").getGroupDataEpoch(e),
        a = await v(e, r, t, n);
      a == null ||
        o("WAWebGroupDataEpoch").getGroupDataEpoch(e) !== r ||
        (o("WAWebBackendApi").frontendFireAndForget(
          "removeMembershipApprovalRequests",
          { groupId: e, requestIds: a.staleRequestIds },
        ),
        o("WAWebBackendApi").frontendFireAndForget(
          "addMembershipApprovalRequests",
          { groupId: e, requests: S(a.requests) },
        ));
    }
    async function C(e, t) {
      var n = o("WAWebGroupDataEpoch").getGroupDataEpoch(e),
        a = {
          status: "error",
          groupId: e,
          error: { kind: "unknown", status: null },
        };
      try {
        var i = await v(e, n, t);
        if (i == null || o("WAWebGroupDataEpoch").getGroupDataEpoch(e) !== n)
          return a;
        var l = S(i.requests);
        return (
          await o("WAWebBackendApi").frontendSendAndReceive(
            "removeMembershipApprovalRequests",
            { groupId: e, requestIds: i.staleRequestIds },
          ),
          o("WAWebGroupDataEpoch").getGroupDataEpoch(e) !== n ||
          (await o("WAWebBackendApi").frontendSendAndReceive(
            "addMembershipApprovalRequests",
            { groupId: e, requests: l },
          ),
          o("WAWebGroupDataEpoch").getGroupDataEpoch(e) !== n)
            ? a
            : {
                status: "confirmed",
                groupId: e,
                requests: l,
                fetchedAt: o("WATimeUtils").unixTime(),
              }
        );
      } catch (t) {
        var s = b(t);
        return (
          s.kind === "unknown" &&
            o("WALogger")
              .WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "fetchGroupMembershipApprovalRequestsSnapshot failed without a server answer",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs(
                "fetch-group-membership-approval-requests-snapshot-failed",
              ),
          { status: "error", groupId: e, error: s }
        );
      }
    }
    function b(e) {
      return e instanceof o("WAWebBackendErrors").ServerStatusCodeError
        ? {
            kind: c.has(e.status) ? "not_authorized" : "server",
            status: e.status,
          }
        : { kind: "unknown", status: null };
    }
    async function v(e, t, n, r) {
      var a =
          (r == null ? void 0 : r.removesStaleRequestsOnly) === !0
            ? {
                queriedAt: o("WATimeUtils").unixTime(),
                requests: await o(
                  "WAWebApiMembershipApprovalRequestStore",
                ).getMembershipApprovalRequests(e),
              }
            : null,
        i = n != null ? n : await _(e),
        l = await f(e, i === !0),
        s = await m();
      return s.applyFetchedApprovalRequests(e, l, i, t, a);
    }
    function S(t) {
      return t.map(function (t) {
        var n = t.membershipFormAnswers,
          r = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return babelHelpers.extends({}, r, {
          hasMembershipFormAnswers: n != null,
          membershipFormRequestId: n == null ? void 0 : n.requestId,
          membershipFormAnswersVersion:
            n != null
              ? o(
                  "WAWebApiMembershipApprovalRequestStore",
                ).getMembershipFormAnswersVersion(n)
              : void 0,
        });
      });
    }
    ((l.approvalRequestWrites = d),
      (l.removeAllMembershipApprovalRequestsAfterWrites = g),
      (l.queryAndUpdateGroupMembershipApprovalRequestsForGroupInfo = h),
      (l.queryAndUpdateGroupMembershipApprovalRequests = y),
      (l.fetchGroupMembershipApprovalRequestsSnapshot = C));
  },
  98,
);
