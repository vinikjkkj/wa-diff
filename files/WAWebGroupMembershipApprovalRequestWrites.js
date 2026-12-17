__d(
  "WAWebGroupMembershipApprovalRequestWrites",
  [
    "WALogger",
    "WASmaxGroupsGetMembershipApprovalRequestsRPC",
    "WAWebApiMembershipApprovalRequestStore",
    "WAWebBackendErrors",
    "WAWebCreateOrReplaceDisplayNamesAndLidPnMappingsJob",
    "WAWebGroupDataEpoch",
    "WAWebGroupGetMembershipApprovalRequestsJob",
    "WAWebGroupsQueryApi",
    "WAWebJidToWid",
    "WAWebRequestMethodType",
    "WAWebSchemaParticipant",
    "WAWebSetUsernameJob",
    "WAWebUserUtils",
    "WAWebUsernameGatingUtils",
    "WAWebUsernameTypes",
    "WAWebWidFactory",
    "WAWebWidToJid",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = ["addedByPn", "addedByUsername", "phoneNumber", "username"],
      c = 60;
    async function d(t, n, r, a, i) {
      i === void 0 && (i = null);
      var l = n.map(function (e) {
          var t = e.addedByPn,
            n = e.addedByUsername,
            r = e.phoneNumber,
            o = e.username,
            a = babelHelpers.objectWithoutPropertiesLoose(e, u);
          return a;
        }),
        s = r == null ? await b(t, l) : l,
        c = await p(t, s, a, i);
      if (c == null)
        return (
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[GMF] dropped fetched approval requests: not an admin",
              ])),
          ),
          null
        );
      if (o("WAWebUsernameGatingUtils").lidGroupMigrationNonMemberIQEnabled()) {
        var d = n.reduce(function (e, t) {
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
        ).createOrReplaceDisplayNamesAndLidPnMappingsInBatches(d, !0);
      }
      return (
        o("WAWebUsernameGatingUtils").usernameDisplayedEnabled() &&
          (await o("WAWebSetUsernameJob").setUsernamesJob(m(n))),
        o("WAWebGroupDataEpoch").getGroupDataEpoch(t) !== a
          ? null
          : { requests: i == null ? s : [], staleRequestIds: c }
      );
    }
    function m(e) {
      return e.reduce(function (e, t) {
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
    }
    function p(e, t, n, r) {
      return o(
        "WAWebGroupGetMembershipApprovalRequestsJob",
      ).approvalRequestWrites.enqueue(e.toString(), async function () {
        if (o("WAWebGroupDataEpoch").getGroupDataEpoch(e) !== n || (await f(e)))
          return null;
        var a = await o(
            "WAWebApiMembershipApprovalRequestStore",
          ).getMembershipApprovalRequests(e),
          i = a
            .filter(function (e) {
              return (
                _(e, r) &&
                !t.some(function (t) {
                  return t.id.equals(e.id);
                })
              );
            })
            .map(function (e) {
              return e.id;
            });
        return (
          await o(
            "WAWebApiMembershipApprovalRequestStore",
          ).removeMembershipApprovalRequests(e, i),
          r == null &&
            (await o(
              "WAWebApiMembershipApprovalRequestStore",
            ).addMembershipApprovalRequests(e, t)),
          (await f(e))
            ? (await o(
                "WAWebApiMembershipApprovalRequestStore",
              ).removeAllMembershipApprovalRequests(e),
              null)
            : i
        );
      });
    }
    function _(e, t) {
      return (
        t == null ||
        (e.t <= t.queriedAt - c &&
          t.requests.some(function (t) {
            return t.id.equals(e.id);
          }))
      );
    }
    async function f(e) {
      var t,
        n = await o("WAWebSchemaParticipant")
          .getParticipantTable()
          .get(e.toString());
      if (
        n == null ||
        n.staleType === "participant" ||
        n.participants.length === 0
      )
        return !1;
      var r = function (t) {
        return o("WAWebUserUtils").isMeAccount(
          o("WAWebWidFactory").createWid(t),
        );
      };
      return ![].concat(n.admins, (t = n.superAdmins) != null ? t : []).some(r);
    }
    async function g(e) {
      var t = await o(
        "WASmaxGroupsGetMembershipApprovalRequestsRPC",
      ).sendGetMembershipApprovalRequestsRPC({
        iqTo: o("WAWebWidToJid").widToGroupJid(e),
      });
      switch (t.name) {
        case "GetMembershipApprovalRequestsResponseSuccess":
          return y(t.value.membershipApprovalRequestsMembershipApprovalRequest);
        case "GetMembershipApprovalRequestsResponseClientError": {
          var n = t.value.errorGetMembershipApprovalRequestsClientErrors;
          return h(n.value);
        }
        default:
          return (t.name, h(t.value.errorServerErrors.value));
      }
    }
    function h(e) {
      var t = e.code,
        n = e.text;
      return (
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[GMF] queryMembershipApprovalRequests failed: ",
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
    function y(e) {
      return e.map(function (e) {
        var t = o("WAWebJidToWid").userJidToUserWid(e.jid),
          n = e.requestor,
          r = {
            id: t,
            t: e.requestTime,
            addedBy: n != null ? o("WAWebJidToWid").userJidToUserWid(n) : t,
            requestMethod: C(e.requestMethod),
            parentGroupId:
              e.parentGroupJid != null
                ? o("WAWebJidToWid").groupJidToWid(e.parentGroupJid)
                : void 0,
          };
        if (
          o("WAWebUsernameGatingUtils").lidGroupMigrationNonMemberIQEnabled()
        ) {
          var a,
            i =
              (a = e.identityMixin) == null
                ? void 0
                : a.identityTypes.value.phoneNumber;
          i != null && (r.phoneNumber = o("WAWebJidToWid").userJidToUserWid(i));
          var l = e.requestorPn;
          l != null && (r.addedByPn = o("WAWebJidToWid").userJidToUserWid(l));
        }
        if (o("WAWebUsernameGatingUtils").usernameDisplayedEnabled()) {
          var s,
            u = e.requestorUsername;
          u != null && (r.addedByUsername = u);
          var c =
            ((s = e.identityMixin) == null ? void 0 : s.identityTypes) != null
              ? o("WAWebGroupsQueryApi").extractUsernameFromIdentityTypes(
                  e.identityMixin.identityTypes,
                )
              : void 0;
          c != null && (r.username = c);
        }
        return r;
      });
    }
    function C(e) {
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
    async function b(e, t) {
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
    ((l.applyFetchedApprovalRequests = d),
      (l.queryIqMembershipApprovalRequests = g));
  },
  98,
);
