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
      m = 60,
      p = new Set([401, 403]),
      _ = r("JSResourceForInteraction")(
        "WAWebMexFetchMembershipApprovalRequestsJob",
      ).__setRef("WAWebGroupGetMembershipApprovalRequestsJob");
    async function f(e) {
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
    async function g(e, t) {
      if (
        !t &&
        !o(
          "WAWebGroupMembershipFormGating",
        ).isMexMembershipApprovalRequestsEnabled()
      )
        return h(e);
      var n = await _.load(),
        r = n.fetchMexMembershipApprovalRequests;
      return r(e, t);
    }
    async function h(e) {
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
                  requestMethod: y(e.requestMethod),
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
          return C(n.value);
        }
        default:
          return (t.name, C(t.value.errorServerErrors.value));
      }
    }
    function y(e) {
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
    function C(e) {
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
    function b(e) {
      return v(
        e.id,
        o(
          "WAWebGroupMembershipFormAnswersFetchGating",
        ).shouldFetchGroupMembershipFormAnswersForGroupInfo(e),
      );
    }
    async function v(e, t, n) {
      var r = await L(e, t, n),
        a = r.requests,
        i = r.staleRequestIds;
      (o("WAWebBackendApi").frontendFireAndForget(
        "removeMembershipApprovalRequests",
        { groupId: e, requestIds: i },
      ),
        o("WAWebBackendApi").frontendFireAndForget(
          "addMembershipApprovalRequests",
          { groupId: e, requests: I(a) },
        ));
    }
    async function S(e, t) {
      try {
        var n = await L(e, t),
          a = n.requests,
          i = n.staleRequestIds,
          l = I(a);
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
        var s = R(t);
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
    function R(e) {
      return e instanceof o("WAWebBackendErrors").ServerStatusCodeError
        ? {
            kind: p.has(e.status) ? "not_authorized" : "server",
            status: e.status,
          }
        : { kind: "unknown", status: null };
    }
    async function L(t, n, r) {
      var a =
          (r == null ? void 0 : r.removesStaleRequestsOnly) === !0
            ? {
                queriedAt: o("WATimeUtils").unixTime(),
                requests: await o(
                  "WAWebApiMembershipApprovalRequestStore",
                ).getMembershipApprovalRequests(t),
              }
            : null,
        i = n != null ? n : await f(t),
        l = await g(t, i === !0),
        s = l.map(function (t) {
          var n = t.addedByPn,
            r = t.addedByUsername,
            o = t.phoneNumber,
            a = t.username,
            i = babelHelpers.objectWithoutPropertiesLoose(t, e);
          return i;
        }),
        u = i == null ? await T(t, s) : s,
        c = await o(
          "WAWebApiMembershipApprovalRequestStore",
        ).getMembershipApprovalRequests(t),
        d =
          a != null
            ? {
                requestsToStore: [],
                staleRequests: E(a.requests, a.queriedAt, c, u),
              }
            : {
                requestsToStore: u,
                staleRequests: c.filter(function (e) {
                  return !u.some(function (t) {
                    return t.id.equals(e.id);
                  });
                }),
              },
        m = d.requestsToStore,
        p = d.staleRequests;
      if (
        (await o(
          "WAWebApiMembershipApprovalRequestStore",
        ).removeMembershipApprovalRequests(
          t,
          p.map(function (e) {
            return e.id;
          }),
        ),
        await o(
          "WAWebApiMembershipApprovalRequestStore",
        ).addMembershipApprovalRequests(t, m),
        o("WAWebUsernameGatingUtils").lidGroupMigrationNonMemberIQEnabled())
      ) {
        var _ = l.reduce(function (e, t) {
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
        ).createOrReplaceDisplayNamesAndLidPnMappingsInBatches(_, !0);
      }
      if (o("WAWebUsernameGatingUtils").usernameDisplayedEnabled()) {
        var h = l.reduce(function (e, t) {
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
        await o("WAWebSetUsernameJob").setUsernamesJob(h);
      }
      return {
        requests: m,
        staleRequestIds: p.map(function (e) {
          return e.id;
        }),
      };
    }
    function E(e, t, n, r) {
      return n.filter(function (n) {
        return n.t <= t - m && k(e, n.id) && !k(r, n.id);
      });
    }
    function k(e, t) {
      return e.some(function (e) {
        return e.id.equals(t);
      });
    }
    function I(e) {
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
    async function T(e, t) {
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
    ((l.queryAndUpdateGroupMembershipApprovalRequestsForGroupInfo = b),
      (l.queryAndUpdateGroupMembershipApprovalRequests = v),
      (l.fetchGroupMembershipApprovalRequestsSnapshot = S));
  },
  98,
);
