__d(
  "WAWebGroupQueryJob",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebABProps",
    "WAWebApiChat",
    "WAWebApiChatCommon",
    "WAWebApiParticipantStore",
    "WAWebBackendApi",
    "WAWebBackendErrors",
    "WAWebGroupDataEpoch",
    "WAWebGroupDatabaseJob",
    "WAWebGroupGetMembershipApprovalRequestsJob",
    "WAWebGroupMembershipFormGating",
    "WAWebGroupQueryGroupJob",
    "WAWebGroupsQueryApi",
    "WAWebMexFetchGroupIsInternalJob",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "compactMap",
    "getErrorSafe",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h = r("requireDeferred")("WASmaxGroupsBatchGetGroupInfoRPC").__setRef(
        "WAWebGroupQueryJob",
      ),
      y = r("requireDeferred")("WASmaxGroupsGetInviteGroupInfoRPC").__setRef(
        "WAWebGroupQueryJob",
      ),
      C = r("requireDeferred")(
        "WASmaxGroupsGetParticipatingGroupsRPC",
      ).__setRef("WAWebGroupQueryJob"),
      b = r("JSResourceForInteraction")(
        "WAWebMexFetchGroupInviteInfoJob",
      ).__setRef("WAWebGroupQueryJob"),
      v = r("JSResourceForInteraction")(
        "WAWebGroupMembershipFormStoreJob",
      ).__setRef("WAWebGroupQueryJob");
    async function S() {
      o("WAWebApiParticipantStore").clearAdminshipCache();
      var t = await C.load(),
        n = t.sendGetParticipatingGroupsRPC,
        r = await n({ hasParticipants: !0, hasDescription: !0 });
      e: {
        var a = r;
        if (
          ((typeof a == "object" && a !== null) || typeof a == "function") &&
          a.name === "GetParticipatingGroupsResponseSuccess" &&
          "value" in a
        ) {
          var i = a.value,
            l = 0,
            c = i.groupsGroup.map(function (e) {
              var t = e.groupInfoOrTruncatedGroupInfoGroupInfoMixinGroup,
                n = t.value;
              return (
                n.truncated && l++,
                n.truncated ? n : o("WAWebGroupsQueryApi").parseGroupSmax(n)
              );
            });
          return (
            l > 0 &&
              o("WALogger").LOG(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[get-participating-groups] ",
                    " truncated responses received",
                  ])),
                l,
              ),
            c
          );
          break e;
        }
        if (
          ((typeof a == "object" && a !== null) || typeof a == "function") &&
          a.name === "GetParticipatingGroupsResponseClientError" &&
          "value" in a
        ) {
          var d = a.value,
            m =
              d.errorIQErrorBadRequestOrRateOverlimitOrFallbackClientMixinGroup
                .value,
            p = m.code,
            _ = m.text;
          return (
            o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "queryAllGroups failed: ",
                  ":",
                  "",
                ])),
              p,
              _,
            ),
            Promise.reject(
              new (o("WAWebBackendErrors").ServerStatusCodeError)(Number(p), _),
            )
          );
          break e;
        }
        if (
          ((typeof a == "object" && a !== null) || typeof a == "function") &&
          a.name === "GetParticipatingGroupsResponseServerError" &&
          "value" in a
        ) {
          var f = a.value,
            g = f.errorServerErrors.value,
            h = g.code,
            y = g.text;
          return (
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "queryAllGroups failed: ",
                  ":",
                  "",
                ])),
              h,
              y,
            ),
            Promise.reject(
              new (o("WAWebBackendErrors").ServerStatusCodeError)(Number(h), y),
            )
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            a,
        );
      }
    }
    async function R(e) {
      if (o("WAWebGroupMembershipFormGating").isMexGroupInviteInfoEnabled()) {
        var t = await b.load(),
          n = t.mexFetchGroupInviteInfoJob;
        return n(e);
      }
      var r = await y.load(),
        a = r.sendGetInviteGroupInfoRPC,
        i = await a({ inviteCode: e });
      switch (i.name) {
        case "GetInviteGroupInfoResponseSuccess":
          return o("WAWebGroupsQueryApi").parseGroupSmax(
            i.value.groupInviteLinkGroupInfoMixin,
          );
        case "GetInviteGroupInfoResponseClientError": {
          var l = i.value.errorGetInviteGroupInfoClientErrors.value,
            s = l.code,
            u = l.text;
          return (
            o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "queryGroupInvite failed: ",
                  ":",
                  "",
                ])),
              s,
              u,
            ),
            Promise.reject(
              new (o("WAWebBackendErrors").ServerStatusCodeError)(Number(s), u),
            )
          );
        }
        case "GetInviteGroupInfoResponseServerError": {
          var m = i.value.errorServerErrors.value,
            p = m.code,
            _ = m.text;
          return (
            o("WALogger").LOG(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "queryGroupInvite failed: ",
                  ":",
                  "",
                ])),
              p,
              _,
            ),
            Promise.reject(
              new (o("WAWebBackendErrors").ServerStatusCodeError)(Number(p), _),
            )
          );
        }
      }
    }
    async function L(e) {
      await E(e);
    }
    async function E(e) {
      var t = e.groupInfoMetadataRequestId,
        n = e.id,
        r = e.requireFullParticipantRoles === !0 ? t : void 0;
      function a() {
        r != null &&
          (o("WAWebBackendApi").frontendFireAndForget(
            "createOrUpdateGroupMetadataFromQuery",
            { failedGroup: n, groupInfoMetadataRequestId: r },
          ),
          (r = void 0));
      }
      try {
        var i = await k(e, a);
        if (i == null) return !1;
        var l = i.groupInfo,
          s = i.hasFreshParticipantRoles,
          u = i.membershipForm;
        return (
          o("WAWebBackendApi").frontendFireAndForget(
            "createOrUpdateGroupMetadataFromQuery",
            babelHelpers.extends(
              { groupInfo: l, groupInfoMetadataRequestId: t },
              s === !0 && { hasFreshParticipantRoles: !0 },
            ),
          ),
          s === !0 && (r = void 0),
          u != null && (await I(n, u)),
          await T(l),
          !0
        );
      } finally {
        a();
      }
    }
    async function k(e, t) {
      var n = e.actionType,
        r = e.id,
        a = e.request,
        i = e.requireFullParticipantRoles,
        l =
          a === "enter_group_info" &&
          o("WAWebABProps").getABPropConfigValue("internal_group_indicator"),
        s = l
          ? o("WAWebMexFetchGroupIsInternalJob")
              .mexFetchGroupIsInternal(r.toString())
              .catch(function () {})
          : void 0,
        u = await o("WAWebGroupQueryGroupJob").queryGroupJob(r, a, {
          requireFullParticipantRoles: i,
        });
      if (u.status === "success") {
        u.hasFreshParticipantRoles !== !0 && t();
        var c = u.groupInfo;
        if (s != null) {
          var d = await s;
          d != null && (c = babelHelpers.extends({}, c, { isInternal: d }));
        }
        var m = await o(
            "WAWebApiParticipantStore",
          ).injectPastParticipantsFromDB([c], n),
          p = m[0],
          _ = await o("WAWebApiChat").injectAdditionalEphemeralInfoFromDB([p]),
          f = _[0];
        return (
          await o(
            "WAWebGroupDatabaseJob",
          ).updateGroupParticipantTableWithoutDeviceSyncJob([f]),
          {
            groupInfo: f,
            hasFreshParticipantRoles: u.hasFreshParticipantRoles,
            membershipForm: u.membershipForm,
          }
        );
      }
    }
    async function I(e, t) {
      var n = t.membershipForm,
        a = t.membershipFormKeyId;
      try {
        var i = await v.load(),
          l = i.storeGroupMembershipForm;
        await l(e, n, a);
      } catch (e) {
        o("WALogger")
          .WARN(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[gmf] storing the membership form from group info failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("gmf-membership-form-group-info-store-failed");
      }
    }
    async function T(e) {
      if (
        e.membershipApprovalMode &&
        e.participants.some(function (e) {
          return o("WAWebUserUtils").isMeAccount(e.id) && e.isAdmin;
        })
      ) {
        var t = await o("WAWebApiChatCommon").getChatRecord(e.id);
        return t
          ? o(
              "WAWebGroupGetMembershipApprovalRequestsJob",
            ).queryAndUpdateGroupMembershipApprovalRequestsForGroupInfo(e)
          : void 0;
      }
    }
    async function D(e, t) {
      var n = {
          queryContext: t,
          groupArgs: e.map(function (e) {
            return { groupJid: e };
          }),
        },
        a = await h.load(),
        i = a.sendBatchGetGroupInfoRPC,
        l = new Map(
          e.map(function (e) {
            return [
              e,
              o("WAWebGroupDataEpoch").getGroupJoinEpoch(
                o("WAWebWidFactory").createWid(e),
              ),
            ];
          }),
        ),
        s = await i(n);
      e: {
        var u = s;
        if (
          ((typeof u == "object" && u !== null) || typeof u == "function") &&
          u.name === "BatchGetGroupInfoResponseSuccess" &&
          "value" in u
        ) {
          var c = u.value;
          o("WALogger").LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "queryGroupsById: successfully received batch group info for ",
                "",
              ])),
            e.length,
          );
          var d = new Set(
              n.groupArgs.map(function (e) {
                var t = e.groupJid;
                return t;
              }),
            ),
            m = [],
            y = r("compactMap")(c.groupsGroup, function (e) {
              var t =
                  e.groupInfoOrTruncatedGroupInfoOrGroupForbiddenOrGroupNotExistMixinGroup,
                n = o("WAWebWidFactory").createWid(t.value.id + "@g.us"),
                r = o("WAWebWidToJid").widToGroupJid(n);
              return d.has(r)
                ? t.name === "TruncatedGroupInfo"
                  ? (d.delete(r), t.value)
                  : t.name === "GroupInfo"
                    ? (d.delete(r),
                      o("WAWebGroupsQueryApi").parseGroupSmax(t.value))
                    : (m.push(t.value), null)
                : null;
            });
          return (
            await Promise.all(
              m.map(async function (e) {
                var n = o("WAWebWidFactory").createWid(e.id + "@g.us"),
                  a = o("WAWebWidToJid").widToGroupJid(n),
                  i = l.get(a);
                if (i != null)
                  try {
                    (await o("WAWebGroupQueryGroupJob").handleGroupInfoError(
                      n,
                      new (o("WAWebBackendErrors").ServerStatusCodeError)(
                        parseInt(e.error, 10),
                      ),
                      i,
                    ),
                      d.delete(a));
                  } catch (e) {
                    if (t === "inactive_group_migration") throw e;
                    o("WALogger")
                      .WARN(
                        _ ||
                          (_ = babelHelpers.taggedTemplateLiteralLoose([
                            "[batch-group-info] could not apply group denial",
                          ])),
                      )
                      .catching(r("getErrorSafe")(e))
                      .sendLogs("failed-to-apply-batch-group-denial");
                  }
              }),
            ),
            { groupInfos: y, incompleteGroupJids: Array.from(d) }
          );
          break e;
        }
        if (
          ((typeof u == "object" && u !== null) || typeof u == "function") &&
          u.name === "BatchGetGroupInfoResponseClientError" &&
          "value" in u
        ) {
          var C = u.value,
            b = C.errorBatchGetGroupInfoClientErrors.value,
            v = b.code,
            S = b.text;
          return (
            o("WALogger").LOG(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "queryGroupsById failed: ",
                  ":",
                  "",
                ])),
              v,
              S,
            ),
            Promise.reject(
              new (o("WAWebBackendErrors").ServerStatusCodeError)(Number(v), S),
            )
          );
          break e;
        }
        if (
          ((typeof u == "object" && u !== null) || typeof u == "function") &&
          u.name === "BatchGetGroupInfoResponseServerError" &&
          "value" in u
        ) {
          var R = u.value,
            L = R.errorServerErrors.value,
            E = L.code,
            k = L.text;
          return (
            o("WALogger").LOG(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "queryGroupsById failed: ",
                  ":",
                  "",
                ])),
              E,
              k,
            ),
            Promise.reject(
              new (o("WAWebBackendErrors").ServerStatusCodeError)(Number(E), k),
            )
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            u,
        );
      }
    }
    ((l.queryAllGroups = S),
      (l.queryGroupInvite = R),
      (l.queryAndUpdateGroupMetadataById = L),
      (l.tryQueryAndUpdateGroupMetadataById = E),
      (l.maybeQueryAndUpdateMembershipApprovalRequests = T),
      (l.queryGroupsById_DO_NOT_USE_DIRECTLY = D));
  },
  98,
);
