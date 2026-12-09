__d(
  "WAWebGroupGetMembershipApprovalRequestsJob",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WASmaxGroupsGetMembershipApprovalRequestsRPC",
    "WATimeUtils",
    "WAWebApiMembershipApprovalRequestStore",
    "WAWebBackendApi",
    "WAWebBackendErrors",
    "WAWebCreateOrReplaceDisplayNamesAndLidPnMappingsJob",
    "WAWebGroupMembershipFormAnswersFetchGating",
    "WAWebGroupMembershipFormGating",
    "WAWebGroupsQueryApi",
    "WAWebJidToWid",
    "WAWebRequestMethodType",
    "WAWebSetUsernameJob",
    "WAWebUsernameGatingUtils",
    "WAWebUsernameTypes",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["addedByPn", "addedByUsername", "phoneNumber", "username"],
      s = ["membershipFormAnswers"],
      u,
      c,
      d,
      m = new Set([401, 403]),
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
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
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
      )
        return g(e);
      var n = await p.load(),
        r = n.fetchMexMembershipApprovalRequests;
      return r(e, t);
    }
    async function g(e) {
      var t = await o(
        "WASmaxGroupsGetMembershipApprovalRequestsRPC",
      ).sendGetMembershipApprovalRequestsRPC({
        iqTo: o("WAWebWidToJid").widToGroupJid(e),
      });
      switch (t.name) {
        case "GetMembershipApprovalRequestsResponseSuccess":
          return t.value.membershipApprovalRequestsMembershipApprovalRequest.map(
            function (e) {
              var t = o("WAWebJidToWid").userJidToUserWid(e.jid),
                n = e.requestor,
                r = {
                  id: t,
                  t: e.requestTime,
                  addedBy:
                    n != null ? o("WAWebJidToWid").userJidToUserWid(n) : t,
                  requestMethod: h(e.requestMethod),
                  parentGroupId:
                    e.parentGroupJid != null
                      ? o("WAWebJidToWid").groupJidToWid(e.parentGroupJid)
                      : void 0,
                };
              if (
                o(
                  "WAWebUsernameGatingUtils",
                ).lidGroupMigrationNonMemberIQEnabled()
              ) {
                var a,
                  i =
                    (a = e.identityMixin) == null
                      ? void 0
                      : a.identityTypes.value.phoneNumber;
                i != null &&
                  (r.phoneNumber = o("WAWebJidToWid").userJidToUserWid(i));
                var l = e.requestorPn;
                l != null &&
                  (r.addedByPn = o("WAWebJidToWid").userJidToUserWid(l));
              }
              if (o("WAWebUsernameGatingUtils").usernameDisplayedEnabled()) {
                var s,
                  u = e.requestorUsername;
                u != null && (r.addedByUsername = u);
                var c =
                  ((s = e.identityMixin) == null ? void 0 : s.identityTypes) !=
                  null
                    ? o("WAWebGroupsQueryApi").extractUsernameFromIdentityTypes(
                        e.identityMixin.identityTypes,
                      )
                    : void 0;
                c != null && (r.username = c);
              }
              return r;
            },
          );
        case "GetMembershipApprovalRequestsResponseClientError": {
          var n = t.value.errorGetMembershipApprovalRequestsClientErrors;
          return y(n.value);
        }
        default:
          return (t.name, y(t.value.errorServerErrors.value));
      }
    }
    function h(e) {
      return e === "invite_link"
        ? o("WAWebRequestMethodType").RequestMethod.InviteLink
        : e === "linked_group_join"
          ? o("WAWebRequestMethodType").RequestMethod.LinkedGroupJoin
          : e === "non_admin_add"
            ? o("WAWebRequestMethodType").RequestMethod.NonAdminAdd
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function y(e) {
      var t = e.code,
        n = e.text;
      return (
        o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "queryMembershipApprovalRequests failed: ",
              ":",
              "",
            ])),
          t,
          n,
        ),
        Promise.reject(
          new (o("WAWebBackendErrors").ServerStatusCodeError)(Number(t), n),
        )
      );
    }
    function C(e) {
      return b(
        e.id,
        o(
          "WAWebGroupMembershipFormAnswersFetchGating",
        ).shouldFetchGroupMembershipFormAnswersForGroupInfo(e),
      );
    }
    async function b(e, t) {
      var n = await R(e, t),
        r = n.requests,
        a = n.staleRequestIds;
      (o("WAWebBackendApi").frontendFireAndForget(
        "removeMembershipApprovalRequests",
        { groupId: e, requestIds: a },
      ),
        o("WAWebBackendApi").frontendFireAndForget(
          "addMembershipApprovalRequests",
          { groupId: e, requests: L(r) },
        ));
    }
    async function v(e, t) {
      try {
        var n = await R(e, t),
          a = n.requests,
          i = n.staleRequestIds,
          l = L(a);
        return (
          await o("WAWebBackendApi").frontendSendAndReceive(
            "removeMembershipApprovalRequests",
            { groupId: e, requestIds: i },
          ),
          await o("WAWebBackendApi").frontendSendAndReceive(
            "addMembershipApprovalRequests",
            { groupId: e, requests: l },
          ),
          {
            status: "confirmed",
            groupId: e,
            requests: l,
            fetchedAt: o("WATimeUtils").unixTime(),
          }
        );
      } catch (t) {
        var s = S(t);
        return (
          s.kind === "unknown" &&
            o("WALogger")
              .WARN(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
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
    function S(e) {
      return e instanceof o("WAWebBackendErrors").ServerStatusCodeError
        ? {
            kind: m.has(e.status) ? "not_authorized" : "server",
            status: e.status,
          }
        : { kind: "unknown", status: null };
    }
    async function R(t, n) {
      var r = n != null ? n : await _(t),
        a = await f(t, r === !0),
        i = a.map(function (t) {
          var n = t.addedByPn,
            r = t.addedByUsername,
            o = t.phoneNumber,
            a = t.username,
            i = babelHelpers.objectWithoutPropertiesLoose(t, e);
          return i;
        }),
        l = r == null ? await E(t, i) : i,
        s = await o(
          "WAWebApiMembershipApprovalRequestStore",
        ).getMembershipApprovalRequests(t),
        u = s.filter(function (e) {
          return !l.some(function (t) {
            return t.id.equals(e.id);
          });
        });
      if (
        (await o(
          "WAWebApiMembershipApprovalRequestStore",
        ).removeMembershipApprovalRequests(
          t,
          u.map(function (e) {
            return e.id;
          }),
        ),
        await o(
          "WAWebApiMembershipApprovalRequestStore",
        ).addMembershipApprovalRequests(t, l),
        o("WAWebUsernameGatingUtils").lidGroupMigrationNonMemberIQEnabled())
      ) {
        var c = a.reduce(function (e, t) {
          var n = t.addedBy,
            r = t.addedByPn,
            o = t.id,
            a = t.phoneNumber;
          return (
            e.push({
              id: o,
              lid: o.isLid() ? o : null,
              phoneNumber: a != null ? a : null,
            }),
            e.push({
              id: n,
              lid: n.isLid() ? n : null,
              phoneNumber: r != null ? r : null,
            }),
            e
          );
        }, []);
        await o(
          "WAWebCreateOrReplaceDisplayNamesAndLidPnMappingsJob",
        ).createOrReplaceDisplayNamesAndLidPnMappingsInBatches(c, !0);
      }
      if (o("WAWebUsernameGatingUtils").usernameDisplayedEnabled()) {
        var d = a.reduce(function (e, t) {
          return (
            t.username != null &&
              e.push({
                username: o("WAWebUsernameTypes").asUsername(t.username),
                userId: o("WAWebWidFactory").asUserWidOrThrow(t.id),
              }),
            t.addedByUsername != null &&
              e.push({
                username: o("WAWebUsernameTypes").asUsername(t.addedByUsername),
                userId: o("WAWebWidFactory").asUserWidOrThrow(t.addedBy),
              }),
            e
          );
        }, []);
        await o("WAWebSetUsernameJob").setUsernamesJob(d);
      }
      return {
        requests: l,
        staleRequestIds: u.map(function (e) {
          return e.id;
        }),
      };
    }
    function L(e) {
      return e.map(function (e) {
        var t = e.membershipFormAnswers,
          n = babelHelpers.objectWithoutPropertiesLoose(e, s);
        return babelHelpers.extends({}, n, {
          hasMembershipFormAnswers: t != null,
          membershipFormRequestId: t == null ? void 0 : t.requestId,
          membershipFormAnswersVersion:
            t != null
              ? o(
                  "WAWebApiMembershipApprovalRequestStore",
                ).getMembershipFormAnswersVersion(t)
              : void 0,
        });
      });
    }
    async function E(e, t) {
      var n = await o(
        "WAWebApiMembershipApprovalRequestStore",
      ).getMembershipApprovalRequestsWithFormAnswers(e);
      return t.map(function (e) {
        var t,
          r =
            (t = n.find(function (t) {
              return t.id.equals(e.id);
            })) == null
              ? void 0
              : t.membershipFormAnswers;
        return r != null
          ? babelHelpers.extends({}, e, { membershipFormAnswers: r })
          : e;
      });
    }
    ((l.queryAndUpdateGroupMembershipApprovalRequestsForGroupInfo = C),
      (l.queryAndUpdateGroupMembershipApprovalRequests = b),
      (l.fetchGroupMembershipApprovalRequestsSnapshot = v));
  },
  98,
);
