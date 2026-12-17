__d(
  "WAWebGroupQueryGroupJob",
  [
    "JSResourceForInteraction",
    "WAJobOrchestratorTypes",
    "WALogger",
    "WATimeUtils",
    "WAWebApiChat",
    "WAWebApiParticipantStore",
    "WAWebBackendApi",
    "WAWebBackendErrors",
    "WAWebBotGroupBackendUtils",
    "WAWebBotGroupGatingUtils",
    "WAWebCreateOrReplaceDisplayNamesAndLidPnMappingsJob",
    "WAWebDBCommunity",
    "WAWebDBGroupParticipant",
    "WAWebDBGroupParticipantHelpers",
    "WAWebDBGroupsGroupMetadata",
    "WAWebEnvironment",
    "WAWebGroupAgentDeletedChat",
    "WAWebGroupAgentPrivacyNotice",
    "WAWebGroupAgentRemovalSystemMsgs",
    "WAWebGroupDataEpoch",
    "WAWebGroupRootKeyEntryPoints",
    "WAWebGroupsParticipantsApi",
    "WAWebHandleSingleMsgWorkerCompatible",
    "WAWebLidMigrationUtils",
    "WAWebLimitSharingGatingUtils",
    "WAWebLimitSharingModelUtils",
    "WAWebLimitSharingProtoUtils",
    "WAWebMexFetchGroupInfoIncludBotsJob",
    "WAWebMexFetchGroupInfoJob",
    "WAWebNoop",
    "WAWebOrchestratorNonPersistedJob",
    "WAWebSchemaParticipant",
    "WAWebSetUsernameJob",
    "WAWebSyncGroupBotSupportFields",
    "WAWebUpdateDbForCommunityAction",
    "WAWebUserUtils",
    "WAWebUsernameGatingUtils",
    "WAWebUsernameTypes",
    "WAWebWidFactory",
    "err",
    "getErrorSafe",
    "isStringNullOrEmpty",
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
      h,
      y,
      C = r("JSResourceForInteraction")(
        "WAWebGroupMembershipFormGating",
      ).__setRef("WAWebGroupQueryGroupJob"),
      b = 400;
    function v(t, n, a) {
      if (
        o(
          "WAWebLimitSharingGatingUtils",
        ).isLimitSharingGroupProtoUpdateEnabled()
      ) {
        var i = t.toString();
        (o("WAWebLimitSharingModelUtils")
          .genAcp2SystemMessageOnPersistedChat({
            chatWID: t,
            enabled: n.acp2Enabled,
            runSerialized: function (t) {
              return o("WAWebLimitSharingProtoUtils").enqueueAcp2Update(i, t);
            },
            snapshotRequestedAtMs: a,
          })
          .catch(function (t) {
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "groupQueryJob: failed to sync persisted group ACP2 snapshot",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("group-query-acp2-snapshot-error");
          }),
          o("WAWebLimitSharingModelUtils")
            .genLimitSharingSystemMessageOnPersistedChat({
              chatWID: t,
              sharingLimited: n.limitSharingEnabled,
              acp2Enabled: n.acp2Enabled,
              runSerialized: function (t) {
                return o(
                  "WAWebLimitSharingProtoUtils",
                ).enqueueLimitSharingUpdate(i, t);
              },
              snapshotRequestedAtMs: a,
            })
            .catch(function (e) {
              o("WALogger")
                .ERROR(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "groupQueryJob: failed to sync persisted group limitSharing snapshot",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("group-query-limit-sharing-snapshot-error");
            }));
        return;
      }
      (o(
        "WAWebLimitSharingModelUtils",
      ).genLimitSharingSystemMessageOnPersistedChat({
        chatWID: t,
        sharingLimited: n.limitSharingEnabled,
        acp2Enabled: n.acp2Enabled,
      }),
        o("WAWebLimitSharingModelUtils").genAcp2SystemMessageOnPersistedChat({
          chatWID: t,
          enabled: n.acp2Enabled,
          snapshotRequestedAtMs: a,
        }));
    }
    var S = 403,
      R = new Map();
    async function L(e) {
      var t = o(
        "WAWebBotGroupGatingUtils",
      ).isOpenGroupBotParticipantAddEnabled();
      if (
        !t &&
        !o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled()
      )
        return {
          listsAgents: !1,
          response: await o("WAWebMexFetchGroupInfoJob").mexGetGroupInfo(
            babelHelpers.extends({}, e),
          ),
        };
      try {
        return {
          listsAgents: !0,
          response: await o(
            "WAWebMexFetchGroupInfoIncludBotsJob",
          ).mexGetGroupInfoIncludBots(babelHelpers.extends({}, e)),
        };
      } catch (n) {
        if (
          !t &&
          n instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
          (n.statusCode === b || n.statusCode === S)
        )
          return (
            o("WALogger")
              .LOG(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "groupQueryJob: bot-inclusive query unavailable (",
                    "), retrying standard query",
                  ])),
                n.statusCode,
              )
              .sendLogs("group-info-bot-query-fallback"),
            {
              listsAgents: !1,
              response: await o("WAWebMexFetchGroupInfoJob").mexGetGroupInfo(
                babelHelpers.extends({}, e),
              ),
            }
          );
        throw n;
      }
    }
    function E(e, t, n) {
      return k(!0, e, t, n);
    }
    function k(e, t, n, a) {
      var i = a === void 0 ? {} : a,
        l = i.preserveLocalMembership,
        s = l === void 0 ? !1 : l,
        u = i.queryPriority,
        g = i.requireFullParticipantRoles,
        h = g === void 0 ? !1 : g,
        y = i.updateGroupStateOnError,
        C = y === void 0 ? !0 : y,
        b = JSON.stringify([n != null ? n : null, s, h, C]),
        S =
          u == null
            ? null
            : I(t, b, e, function () {
                return k(!1, t, n, {
                  preserveLocalMembership: s,
                  queryPriority: u,
                  requireFullParticipantRoles: h,
                  updateGroupStateOnError: C,
                });
              });
      if (S != null) return S;
      var R = T(t, b),
        E = o("WAWebOrchestratorNonPersistedJob")
          .createNonPersistedJob(
            "queryGroup",
            async function () {
              var e, a, i, l, u;
              R.markStarted();
              var g = await o("WAWebDBGroupsGroupMetadata").getGroupMetadata(t);
              if ((g == null ? void 0 : g.terminated) === !0)
                return (
                  o("WALogger").LOG(
                    c ||
                      (c = babelHelpers.taggedTemplateLiteralLoose([
                        "groupQueryJob: group ",
                        " does not exist",
                      ])),
                    t,
                  ),
                  { status: "terminated_local" }
                );
              var y = o("WAWebUsernameGatingUtils").usernameDisplayedEnabled(),
                b = {
                  groupId: t.toString(),
                  includeMembershipForm: await N(t, g),
                  queryContext: n,
                };
              if (
                (g == null ? void 0 : g.hasIncompleteParticipantInformation) ===
                  !0 &&
                y
              )
                b.queryContext = "missing_participant_identification";
              else if (n === "enter_group_info") {
                var S = await x(t, h);
                S != null && (b.participantsPhash = S);
              }
              var E = o(
                  "WAWebLimitSharingGatingUtils",
                ).isLimitSharingGroupProtoUpdateEnabled()
                  ? o("WATimeUtils").unixTimeMs()
                  : Date.now(),
                k = o("WAWebGroupDataEpoch").getGroupJoinEpoch(t),
                I = null,
                T = !1;
              try {
                var D = await L(b);
                ((I = D.response), (T = D.listsAgents));
              } catch (e) {
                if (
                  e instanceof o("WAWebBackendErrors").ServerStatusCodeError
                ) {
                  if ((C && (await M(t, e, k)), e.statusCode === 404))
                    return { status: "terminated" };
                  if (e.statusCode === 403) return { status: "not_member" };
                }
                throw (
                  o("WALogger").LOG(
                    d ||
                      (d = babelHelpers.taggedTemplateLiteralLoose([
                        "groupQueryJob: rethrowing error for ",
                        "",
                      ])),
                    t,
                  ),
                  e
                );
              }
              var w = (e = I) == null ? void 0 : e.groupInfo;
              if (w == null)
                throw r("err")(
                  "groupQueryJob: group " +
                    t.toString() +
                    " returned empty response",
                );
              w = await P(t, w, s);
              var A =
                  ((a = I) == null ? void 0 : a.participantPhashMatch) === !0,
                F = w,
                O = F.creatorPn,
                B = F.creatorUsername,
                W = F.descOwner,
                q = F.descOwnerUsername,
                U = F.owner,
                V = F.participants,
                H = F.subjectOwner,
                G = F.subjectOwnerPn,
                z = F.subjectOwnerUsername,
                j =
                  (i = V.map(function (e) {
                    return {
                      id: o("WAWebWidFactory").asUserWidOrThrow(e.id),
                      lid: e.lid
                        ? o("WAWebWidFactory").asUserWidOrThrow(e.lid)
                        : null,
                      displayName: e.displayName,
                      phoneNumber: e.phoneNumber
                        ? o("WAWebWidFactory").asUserWidOrThrow(e.phoneNumber)
                        : null,
                    };
                  })) != null
                    ? i
                    : [];
              (U &&
                O &&
                j.push({
                  id: o("WAWebWidFactory").asUserWidOrThrow(U),
                  lid: o("WAWebWidFactory").asUserWidOrThrow(U),
                  phoneNumber: o("WAWebWidFactory").asUserWidOrThrow(O),
                }),
                H &&
                  G &&
                  j.push({
                    id: o("WAWebWidFactory").asUserWidOrThrow(H),
                    lid: o("WAWebWidFactory").asUserWidOrThrow(H),
                    phoneNumber: o("WAWebWidFactory").asUserWidOrThrow(G),
                  }));
              var K = [];
              (U &&
                B != null &&
                K.push({
                  userId: o("WAWebWidFactory").asUserWidOrThrow(U),
                  username: o("WAWebUsernameTypes").asUsername(B),
                }),
                H &&
                  z != null &&
                  K.push({
                    userId: o("WAWebWidFactory").asUserWidOrThrow(H),
                    username: o("WAWebUsernameTypes").asUsername(z),
                  }),
                W &&
                  q != null &&
                  K.push({
                    userId: o("WAWebWidFactory").asUserWidOrThrow(W),
                    username: o("WAWebUsernameTypes").asUsername(q),
                  }),
                V.forEach(function (e) {
                  var t = e.id,
                    n = e.username;
                  n != null &&
                    K.push({
                      userId: o("WAWebWidFactory").asUserWidOrThrow(t),
                      username: o("WAWebUsernameTypes").asUsername(n),
                    });
                }));
              var Q = !1;
              if (
                o(
                  "WAWebBotGroupGatingUtils",
                ).isOpenGroupBotParticipantAddEnabled() ||
                o(
                  "WAWebBotGroupGatingUtils",
                ).isTEEGroupBotParticipantAddEnabled()
              ) {
                var X = await o(
                  "WAWebGroupAgentDeletedChat",
                ).isBotGroupStateChangeInDeletedGroupChat({
                  chatId: t,
                  currentIsOpenBotGroupState: w.isOpenBotGroup,
                  currentIsTeeBotGroupState: w.isTeeBotGroup,
                  prevIsOpenBotGroupState:
                    g == null ? void 0 : g.isOpenBotGroup,
                  prevIsTeeBotGroupState: g == null ? void 0 : g.isTeeBotGroup,
                });
                ((Q = await o(
                  "WAWebBotGroupBackendUtils",
                ).addGroupChangedToOpenBotGroupSystemMsgIfRequired({
                  currentIsOpenBotGroupState: w.isOpenBotGroup,
                  groupWid: t,
                  prevIsOpenBotGroupState:
                    g == null ? void 0 : g.isOpenBotGroup,
                  skipSystemMsg: X,
                })),
                  (Q =
                    (await o(
                      "WAWebBotGroupBackendUtils",
                    ).addGroupChangedToTeeBotGroupSystemMsgIfRequired({
                      currentIsTeeBotGroupState: w.isTeeBotGroup,
                      groupWid: t,
                      prevIsTeeBotGroupState:
                        g == null ? void 0 : g.isTeeBotGroup,
                      skipSystemMsg: X,
                    })) || Q));
              }
              var Y =
                  T && A !== !0
                    ? await o("WAWebSchemaParticipant")
                        .getParticipantTable()
                        .get(t.toString())
                    : null,
                J = await o("WAWebApiChat").injectAdditionalEphemeralInfoFromDB(
                  [w],
                ),
                Z = J[0],
                ee = await Promise.all([
                  A === !0
                    ? o("WAWebDBGroupParticipant").getGroupParticipant({
                        groupWid: t,
                      })
                    : null,
                  o("WAWebDBGroupsGroupMetadata").updateGroupMetadataTable({
                    groupInfos: [Z],
                  }),
                  A !== !0 &&
                    o("WAWebGroupsParticipantsApi").updateParticipants({
                      group: w.id,
                      participants: V,
                      groupInfo: w,
                    }),
                  o(
                    "WAWebCreateOrReplaceDisplayNamesAndLidPnMappingsJob",
                  ).createOrReplaceDisplayNamesAndLidPnMappings(j, !0),
                  y &&
                    K.length > 0 &&
                    o("WAWebSetUsernameJob").setUsernamesJob(K),
                ]),
                te = ee[0];
              o("WAWebGroupRootKeyEntryPoints").handleGroupInfoServerKey(
                t,
                (l = I) == null ? void 0 : l.serverGroupKeyData,
              );
              var ne = await o(
                "WAWebGroupAgentDeletedChat",
              ).getPrevParticipantIdsForMetadataAgentRows({
                chatId: t,
                currentParticipantIds: V.map(function (e) {
                  var t = e.id;
                  return t;
                }),
                prevParticipantIds: Y == null ? void 0 : Y.participants,
              });
              try {
                var re = await o(
                  "WAWebGroupAgentRemovalSystemMsgs",
                ).genGroupAgentRemovalMsgsForMetadata({
                  currentParticipants: V,
                  groupWid: t,
                  previousParticipantIds: ne != null ? ne : [],
                });
                await Promise.all(
                  re.map(function (e) {
                    return o(
                      "WAWebHandleSingleMsgWorkerCompatible",
                    ).handleSingleMsg({
                      chatId: t,
                      newMsg: e,
                      handleSingleMsgOrigin: "botGroup",
                    });
                  }),
                );
              } catch (e) {
                o("WALogger")
                  .ERROR(
                    m ||
                      (m = babelHelpers.taggedTemplateLiteralLoose([
                        "groupQueryJob: failed to insert actorless agent removal rows",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("group-query-agent-removal-rows-error");
              }
              return (
                (o(
                  "WAWebBotGroupGatingUtils",
                ).isOpenGroupBotParticipantAddEnabled() ||
                  o(
                    "WAWebBotGroupGatingUtils",
                  ).isTEEGroupBotParticipantAddEnabled()) &&
                  ((Q =
                    (await o(
                      "WAWebBotGroupBackendUtils",
                    ).addBotGroupChangedToE2EEFSystemMsgIfRequired({
                      currentIsOpenBotGroupState: w.isOpenBotGroup,
                      currentIsTeeBotGroupState: w.isTeeBotGroup,
                      groupWid: t,
                      prevIsOpenBotGroupState:
                        g == null ? void 0 : g.isOpenBotGroup,
                      prevIsTeeBotGroupState:
                        g == null ? void 0 : g.isTeeBotGroup,
                    })) || Q),
                  Q &&
                    w.isOpenBotGroup != null &&
                    o("WAWebBackendApi").frontendFireAndForget(
                      "updateGroupMetadataModelForAiGroupState",
                      { group: w.id, isOpenBotGroup: w.isOpenBotGroup },
                    )),
                await o("WAWebGroupAgentPrivacyNotice")
                  .insertGroupAgentPrivacyNoticeForMetadataIfRequired({
                    currentParticipantIds: V.map(function (e) {
                      var t = e.id;
                      return t;
                    }),
                    groupWid: t,
                    prevParticipantIds: ne,
                  })
                  .catch(function (e) {
                    o("WALogger")
                      .ERROR(
                        p ||
                          (p = babelHelpers.taggedTemplateLiteralLoose([
                            "groupQueryJob: failed to insert the group agent privacy notice",
                          ])),
                      )
                      .catching(r("getErrorSafe")(e))
                      .sendLogs("group-query-group-agent-privacy-notice-error");
                  }),
                await o("WAWebBotGroupBackendUtils")
                  .addE2EESystemMsgAfterLastAgentRemovedIfRequired({
                    currentParticipants: V,
                    groupWid: t,
                    prevParticipantIds: ne,
                    responseListsAgents: T,
                  })
                  .catch(function (e) {
                    o("WALogger")
                      .ERROR(
                        _ ||
                          (_ = babelHelpers.taggedTemplateLiteralLoose([
                            "groupQueryJob: failed to insert the agent removal notice",
                          ])),
                      )
                      .catching(r("getErrorSafe")(e))
                      .sendLogs("group-query-agent-removal-notice-error");
                  }),
                te != null &&
                  (w = babelHelpers.extends({}, w, {
                    participants: te.participants,
                  })),
                o("WAWebSyncGroupBotSupportFields")
                  .maybeLazySyncGroupBotSupportFields(
                    w.participants.map(function (e) {
                      var t = e.id;
                      return t;
                    }),
                    [],
                    { sourceGroupWid: w.id },
                  )
                  .catch(function (e) {
                    o("WALogger")
                      .ERROR(
                        f ||
                          (f = babelHelpers.taggedTemplateLiteralLoose([
                            "groupQueryJob: failed to refresh group agent profiles",
                          ])),
                      )
                      .catching(r("getErrorSafe")(e))
                      .sendLogs("group-query-refresh-agent-profiles-error");
                  }),
                o("WAWebApiParticipantStore").clearAdminshipCache(
                  w.id.toString(),
                ),
                v(t, Z, E),
                babelHelpers.extends(
                  { status: "success", groupInfo: w },
                  $({
                    groupInfo: w,
                    participantPhashMatch: A,
                    requireFullParticipantRoles: h,
                  }),
                  {
                    membershipForm: (u = I) == null ? void 0 : u.membershipForm,
                  },
                )
              );
            },
            D(u),
          )
          .waitUntilCompleted();
      return (R.setQuery(E), E);
    }
    function I(e, t, n, o) {
      var a = R.get(e.toString());
      return a == null
        ? null
        : a.config === t
          ? a.query
          : n
            ? a.query.then(r("WAWebNoop"), r("WAWebNoop")).then(o)
            : null;
    }
    function T(e, t) {
      var n = e.toString(),
        r = !1,
        o = null;
      function a() {
        var e = o;
        if (!(!r || e == null)) {
          R.set(n, { config: t, query: e });
          var a = function () {
            var t;
            ((t = R.get(n)) == null ? void 0 : t.query) === e && R.delete(n);
          };
          e.then(a, a);
        }
      }
      return {
        markStarted: function () {
          ((r = !0), a());
        },
        setQuery: function (t) {
          ((o = t), a());
        },
      };
    }
    function D(e) {
      return e != null
        ? { priority: e }
        : r("WAWebEnvironment").isWindows
          ? { priority: o("WAJobOrchestratorTypes").JobPriority.HIGH }
          : null;
    }
    function x(e, t) {
      return t
        ? Promise.resolve(null)
        : o("WAWebDBGroupParticipant").computeGroupParticipantsHash(e);
    }
    function $(e) {
      var t = e.groupInfo,
        n = e.participantPhashMatch,
        r = e.requireFullParticipantRoles;
      return r && !n && t.hasIncompleteParticipantInformation !== !0
        ? { hasFreshParticipantRoles: !0 }
        : {};
    }
    async function P(e, t, n) {
      if (
        !n ||
        t.participants.some(function (e) {
          var t = e.id;
          return o("WAWebUserUtils").isMeAccount(t);
        })
      )
        return t;
      var r = await o("WAWebDBGroupParticipant").getGroupParticipant({
          groupWid: e,
        }),
        a =
          r == null
            ? void 0
            : r.participants.find(function (e) {
                var t = e.id;
                return o("WAWebUserUtils").isMeAccount(t);
              });
      return a == null
        ? t
        : babelHelpers.extends({}, t, {
            participants: [].concat(t.participants, [a]),
          });
    }
    async function N(e, t) {
      if (t == null || t.isParentGroup === !0 || t.defaultSubgroup === !0)
        return !1;
      try {
        var n,
          a,
          i = await o("WAWebSchemaParticipant")
            .getParticipantTable()
            .get(e.toString()),
          l = []
            .concat(
              (n = i == null ? void 0 : i.admins) != null ? n : [],
              (a = i == null ? void 0 : i.superAdmins) != null ? a : [],
            )
            .some(function (e) {
              return o("WAWebUserUtils").isMeAccount(
                o("WAWebWidFactory").createWid(e),
              );
            });
        if (!l) return !1;
        var s = await C.load(),
          u = s.isGroupMembershipFormSettingEnabled;
        return u();
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "groupQueryJob: membership form gate failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("gmf-group-info-include-gate-failed"),
          !1
        );
      }
    }
    async function M(e, t, n) {
      (n === void 0 && (n = o("WAWebGroupDataEpoch").getGroupJoinEpoch(e)),
        o("WALogger").LOG(
          h ||
            (h = babelHelpers.taggedTemplateLiteralLoose([
              "queryGroupJob: group ",
              " returned error ",
              "",
            ])),
          e,
          t.statusCode,
        ));
      var a = await o("WAWebDBGroupsGroupMetadata").getGroupMetadata(e);
      if (a == null) {
        o("WALogger").LOG(
          y ||
            (y = babelHelpers.taggedTemplateLiteralLoose([
              "queryGroupJob: group ",
              " does not exist locally",
            ])),
          e,
        );
        return;
      }
      e: {
        if (t.statusCode === 403) {
          if (!o("WAWebGroupDataEpoch").isGroupJoinEpochCurrent(e, n)) return;
          var i =
              a != null &&
              (await o("WAWebDBCommunity").isLastJoinedSubgroup(a)),
            l = await o("WAWebSchemaParticipant")
              .getParticipantTable()
              .get(e.toString()),
            s =
              l == null
                ? void 0
                : l.participants.find(function (e) {
                    return o("WAWebUserUtils").isMeAccount(
                      o("WAWebWidFactory").createWid(e),
                    );
                  });
          if (!o("WAWebGroupDataEpoch").isGroupJoinEpochCurrent(e, n)) return;
          if (l != null && s != null) {
            var u = o("WAWebWidFactory").createUserWidOrThrow(s),
              c = o("WAWebLidMigrationUtils").toLid(u),
              d = !!(a != null && a.defaultSubgroup),
              m = d
                ? o("WAWebDBGroupParticipantHelpers").removeParticipantInfoCAG(
                    l,
                    [{ id: u, lid: c, isAdmin: !1, isSuperAdmin: !1 }],
                    Date.now(),
                    null,
                    null,
                  )
                : o("WAWebDBGroupParticipantHelpers").removeParticipantInfo(
                    l,
                    [{ id: u, isAdmin: !1, isSuperAdmin: !1 }],
                    Date.now(),
                    null,
                    null,
                  );
            await o("WAWebSchemaParticipant")
              .getParticipantTable()
              .createOrReplace(m);
          }
          if (
            a != null &&
            a.defaultSubgroup === !0 &&
            !r("isStringNullOrEmpty")(a.parentGroup)
          ) {
            var p = o("WAWebWidFactory").createWid(a.parentGroup),
              _ = await o("WAWebSchemaParticipant")
                .getParticipantTable()
                .get(p.toString());
            if ((_ == null ? void 0 : _.participants) != null) {
              var f = _.participants.find(function (e) {
                return o("WAWebUserUtils").isMeAccount(
                  o("WAWebWidFactory").createWid(e),
                );
              });
              if (f != null) {
                var g = o("WAWebWidFactory").createUserWidOrThrow(f),
                  C = o("WAWebLidMigrationUtils").toLid(g),
                  b = o(
                    "WAWebDBGroupParticipantHelpers",
                  ).removeParticipantInfoCAG(
                    _,
                    [{ id: g, lid: C, isAdmin: !1, isSuperAdmin: !1 }],
                    Date.now(),
                    null,
                    null,
                  );
                await o("WAWebSchemaParticipant")
                  .getParticipantTable()
                  .createOrReplace(b);
              }
            }
          }
          if (!o("WAWebGroupDataEpoch").isGroupJoinEpochCurrent(e, n)) return;
          (o("WAWebUpdateDbForCommunityAction").deleteLeftGroupEncryptionData(
            e,
            void 0,
            o("WAWebUpdateDbForCommunityAction").UNDATED_REMOVAL,
            n,
            l,
          ),
            await Promise.all(
              await o(
                "WAWebUpdateDbForCommunityAction",
              ).databaseUpdatesForSelfRemovedFromGroup(
                e,
                a == null ? void 0 : a.parentGroup,
                i,
                o("WAWebUpdateDbForCommunityAction").UNDATED_REMOVAL,
              ),
            ));
          break e;
        }
        if (t.statusCode === 404) {
          var v = o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(e, {
            terminated: !0,
          });
          (o("WAWebUpdateDbForCommunityAction").deleteGroupEncryptionDataAfter(
            e,
            null,
            [v],
          ),
            await v);
          break e;
        }
        throw t;
      }
    }
    ((l.fetchGroupInfoWithBotFallback = L),
      (l.queryGroupJob = E),
      (l.handleGroupInfoError = M));
  },
  98,
);
