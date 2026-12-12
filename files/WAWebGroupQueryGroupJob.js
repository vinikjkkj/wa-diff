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
    "WAWebGroupsParticipantsApi",
    "WAWebHandleSingleMsgWorkerCompatible",
    "WAWebLidMigrationUtils",
    "WAWebLimitSharingGatingUtils",
    "WAWebLimitSharingModelUtils",
    "WAWebLimitSharingProtoUtils",
    "WAWebMexFetchGroupInfoIncludBotsJob",
    "WAWebMexFetchGroupInfoJob",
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
    var S = 403;
    async function R(e) {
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
    function L(e, t, n) {
      var a = n === void 0 ? {} : n,
        i = a.preserveLocalMembership,
        l = i === void 0 ? !1 : i,
        s = a.requireFullParticipantRoles,
        u = s === void 0 ? !1 : s,
        g = a.updateGroupStateOnError,
        h = g === void 0 ? !0 : g;
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob(
          "queryGroup",
          async function () {
            var n,
              a,
              i,
              s,
              g = await o("WAWebDBGroupsGroupMetadata").getGroupMetadata(e);
            if ((g == null ? void 0 : g.terminated) === !0)
              return (
                o("WALogger").LOG(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "groupQueryJob: group ",
                      " does not exist",
                    ])),
                  e,
                ),
                { status: "terminated_local" }
              );
            var y = o("WAWebUsernameGatingUtils").usernameDisplayedEnabled(),
              C = {
                groupId: e.toString(),
                includeMembershipForm: await T(e, g),
                queryContext: t,
              };
            if (
              (g == null ? void 0 : g.hasIncompleteParticipantInformation) ===
                !0 &&
              y
            )
              C.queryContext = "missing_participant_identification";
            else if (t === "enter_group_info") {
              var b = await E(e, u);
              b != null && (C.participantsPhash = b);
            }
            var S = o(
                "WAWebLimitSharingGatingUtils",
              ).isLimitSharingGroupProtoUpdateEnabled()
                ? o("WATimeUtils").unixTimeMs()
                : Date.now(),
              L = null,
              x = !1;
            try {
              var $ = await R(C);
              ((L = $.response), (x = $.listsAgents));
            } catch (t) {
              if (t instanceof o("WAWebBackendErrors").ServerStatusCodeError) {
                if ((h && (await D(e, t)), t.statusCode === 404))
                  return { status: "terminated" };
                if (t.statusCode === 403) return { status: "not_member" };
              }
              throw (
                o("WALogger").LOG(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "groupQueryJob: rethrowing error for ",
                      "",
                    ])),
                  e,
                ),
                t
              );
            }
            var P = (n = L) == null ? void 0 : n.groupInfo;
            if (P == null)
              throw r("err")(
                "groupQueryJob: group " +
                  e.toString() +
                  " returned empty response",
              );
            P = await I(e, P, l);
            var N = ((a = L) == null ? void 0 : a.participantPhashMatch) === !0,
              M = P,
              w = M.creatorPn,
              A = M.creatorUsername,
              F = M.descOwner,
              O = M.descOwnerUsername,
              B = M.owner,
              W = M.participants,
              q = M.subjectOwner,
              U = M.subjectOwnerPn,
              V = M.subjectOwnerUsername,
              H =
                (i = W.map(function (e) {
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
            (B &&
              w &&
              H.push({
                id: o("WAWebWidFactory").asUserWidOrThrow(B),
                lid: o("WAWebWidFactory").asUserWidOrThrow(B),
                phoneNumber: o("WAWebWidFactory").asUserWidOrThrow(w),
              }),
              q &&
                U &&
                H.push({
                  id: o("WAWebWidFactory").asUserWidOrThrow(q),
                  lid: o("WAWebWidFactory").asUserWidOrThrow(q),
                  phoneNumber: o("WAWebWidFactory").asUserWidOrThrow(U),
                }));
            var G = [];
            (B &&
              A != null &&
              G.push({
                userId: o("WAWebWidFactory").asUserWidOrThrow(B),
                username: o("WAWebUsernameTypes").asUsername(A),
              }),
              q &&
                V != null &&
                G.push({
                  userId: o("WAWebWidFactory").asUserWidOrThrow(q),
                  username: o("WAWebUsernameTypes").asUsername(V),
                }),
              F &&
                O != null &&
                G.push({
                  userId: o("WAWebWidFactory").asUserWidOrThrow(F),
                  username: o("WAWebUsernameTypes").asUsername(O),
                }),
              W.forEach(function (e) {
                var t = e.id,
                  n = e.username;
                n != null &&
                  G.push({
                    userId: o("WAWebWidFactory").asUserWidOrThrow(t),
                    username: o("WAWebUsernameTypes").asUsername(n),
                  });
              }));
            var z = !1;
            if (
              o(
                "WAWebBotGroupGatingUtils",
              ).isOpenGroupBotParticipantAddEnabled() ||
              o("WAWebBotGroupGatingUtils").isTEEGroupBotParticipantAddEnabled()
            ) {
              var j = await o(
                "WAWebGroupAgentDeletedChat",
              ).isBotGroupStateChangeInDeletedGroupChat({
                chatId: e,
                currentIsOpenBotGroupState: P.isOpenBotGroup,
                currentIsTeeBotGroupState: P.isTeeBotGroup,
                prevIsOpenBotGroupState: g == null ? void 0 : g.isOpenBotGroup,
                prevIsTeeBotGroupState: g == null ? void 0 : g.isTeeBotGroup,
              });
              ((z = await o(
                "WAWebBotGroupBackendUtils",
              ).addGroupChangedToOpenBotGroupSystemMsgIfRequired({
                currentIsOpenBotGroupState: P.isOpenBotGroup,
                groupWid: e,
                prevIsOpenBotGroupState: g == null ? void 0 : g.isOpenBotGroup,
                skipSystemMsg: j,
              })),
                (z =
                  (await o(
                    "WAWebBotGroupBackendUtils",
                  ).addGroupChangedToTeeBotGroupSystemMsgIfRequired({
                    currentIsTeeBotGroupState: P.isTeeBotGroup,
                    groupWid: e,
                    prevIsTeeBotGroupState:
                      g == null ? void 0 : g.isTeeBotGroup,
                    skipSystemMsg: j,
                  })) || z));
            }
            var K =
                x && N !== !0
                  ? await o("WAWebSchemaParticipant")
                      .getParticipantTable()
                      .get(e.toString())
                  : null,
              Q = await o("WAWebApiChat").injectAdditionalEphemeralInfoFromDB([
                P,
              ]),
              X = Q[0],
              Y = await Promise.all([
                N === !0
                  ? o("WAWebDBGroupParticipant").getGroupParticipant({
                      groupWid: e,
                    })
                  : null,
                o("WAWebDBGroupsGroupMetadata").updateGroupMetadataTable({
                  groupInfos: [X],
                }),
                N !== !0 &&
                  o("WAWebGroupsParticipantsApi").updateParticipants({
                    group: P.id,
                    participants: W,
                    groupInfo: P,
                  }),
                o(
                  "WAWebCreateOrReplaceDisplayNamesAndLidPnMappingsJob",
                ).createOrReplaceDisplayNamesAndLidPnMappings(H, !0),
                y &&
                  G.length > 0 &&
                  o("WAWebSetUsernameJob").setUsernamesJob(G),
              ]),
              J = Y[0],
              Z = await o(
                "WAWebGroupAgentDeletedChat",
              ).getPrevParticipantIdsForMetadataAgentRows({
                chatId: e,
                currentParticipantIds: W.map(function (e) {
                  var t = e.id;
                  return t;
                }),
                prevParticipantIds: K == null ? void 0 : K.participants,
              });
            try {
              var ee,
                te = await o(
                  "WAWebGroupAgentRemovalSystemMsgs",
                ).genGroupAgentRemovalMsgsForMetadata({
                  currentParticipants: W,
                  groupWid: e,
                  isLidAddressingMode:
                    (ee = g == null ? void 0 : g.isLidAddressingMode) != null
                      ? ee
                      : P.isLidAddressingMode,
                  previousParticipantIds: Z != null ? Z : [],
                });
              await Promise.all(
                te.map(function (t) {
                  return o(
                    "WAWebHandleSingleMsgWorkerCompatible",
                  ).handleSingleMsg({
                    chatId: e,
                    newMsg: t,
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
                ((z =
                  (await o(
                    "WAWebBotGroupBackendUtils",
                  ).addBotGroupChangedToE2EEFSystemMsgIfRequired({
                    currentIsOpenBotGroupState: P.isOpenBotGroup,
                    currentIsTeeBotGroupState: P.isTeeBotGroup,
                    groupWid: e,
                    prevIsOpenBotGroupState:
                      g == null ? void 0 : g.isOpenBotGroup,
                    prevIsTeeBotGroupState:
                      g == null ? void 0 : g.isTeeBotGroup,
                  })) || z),
                z &&
                  P.isOpenBotGroup != null &&
                  o("WAWebBackendApi").frontendFireAndForget(
                    "updateGroupMetadataModelForAiGroupState",
                    { group: P.id, isOpenBotGroup: P.isOpenBotGroup },
                  )),
              await o("WAWebGroupAgentPrivacyNotice")
                .insertGroupAgentPrivacyNoticeForMetadataIfRequired({
                  currentParticipantIds: W.map(function (e) {
                    var t = e.id;
                    return t;
                  }),
                  groupWid: e,
                  prevParticipantIds: Z,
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
                  currentParticipants: W,
                  groupWid: e,
                  prevParticipantIds: Z,
                  responseListsAgents: x,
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
              J != null &&
                (P = babelHelpers.extends({}, P, {
                  participants: J.participants,
                })),
              o("WAWebSyncGroupBotSupportFields")
                .maybeLazySyncGroupBotSupportFields(
                  P.participants.map(function (e) {
                    var t = e.id;
                    return t;
                  }),
                  [],
                  { sourceGroupWid: P.id },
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
                P.id.toString(),
              ),
              v(e, X, S),
              babelHelpers.extends(
                { status: "success", groupInfo: P },
                k({
                  groupInfo: P,
                  participantPhashMatch: N,
                  requireFullParticipantRoles: u,
                }),
                { membershipForm: (s = L) == null ? void 0 : s.membershipForm },
              )
            );
          },
          r("WAWebEnvironment").isWindows
            ? { priority: o("WAJobOrchestratorTypes").JobPriority.HIGH }
            : null,
        )
        .waitUntilCompleted();
    }
    function E(e, t) {
      return t
        ? Promise.resolve(null)
        : o("WAWebDBGroupParticipant").computeGroupParticipantsHash(e);
    }
    function k(e) {
      var t = e.groupInfo,
        n = e.participantPhashMatch,
        r = e.requireFullParticipantRoles;
      return r && !n && t.hasIncompleteParticipantInformation !== !0
        ? { hasFreshParticipantRoles: !0 }
        : {};
    }
    async function I(e, t, n) {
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
    async function T(e, t) {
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
    async function D(e, t) {
      o("WALogger").LOG(
        h ||
          (h = babelHelpers.taggedTemplateLiteralLoose([
            "queryGroupJob: group ",
            " returned error ",
            "",
          ])),
        e,
        t.statusCode,
      );
      var n = await o("WAWebDBGroupsGroupMetadata").getGroupMetadata(e);
      if (n == null) {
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
          var a =
              n != null &&
              (await o("WAWebDBCommunity").isLastJoinedSubgroup(n)),
            i = await o("WAWebSchemaParticipant")
              .getParticipantTable()
              .get(e.toString());
          if ((i == null ? void 0 : i.participants) != null) {
            var l = i.participants.find(function (e) {
              return o("WAWebUserUtils").isMeAccount(
                o("WAWebWidFactory").createWid(e),
              );
            });
            if (l != null) {
              var s = o("WAWebWidFactory").createUserWidOrThrow(l),
                u = o("WAWebLidMigrationUtils").toLid(s),
                c = !!(n != null && n.defaultSubgroup),
                d = c
                  ? o(
                      "WAWebDBGroupParticipantHelpers",
                    ).removeParticipantInfoCAG(
                      i,
                      [{ id: s, lid: u, isAdmin: !1, isSuperAdmin: !1 }],
                      Date.now(),
                      null,
                      null,
                    )
                  : o("WAWebDBGroupParticipantHelpers").removeParticipantInfo(
                      i,
                      [{ id: s, isAdmin: !1, isSuperAdmin: !1 }],
                      Date.now(),
                      null,
                      null,
                    );
              await o("WAWebSchemaParticipant")
                .getParticipantTable()
                .createOrReplace(d);
            }
          }
          if (
            n != null &&
            n.defaultSubgroup === !0 &&
            !r("isStringNullOrEmpty")(n.parentGroup)
          ) {
            var m = o("WAWebWidFactory").createWid(n.parentGroup),
              p = await o("WAWebSchemaParticipant")
                .getParticipantTable()
                .get(m.toString());
            if ((p == null ? void 0 : p.participants) != null) {
              var _ = p.participants.find(function (e) {
                return o("WAWebUserUtils").isMeAccount(
                  o("WAWebWidFactory").createWid(e),
                );
              });
              if (_ != null) {
                var f = o("WAWebWidFactory").createUserWidOrThrow(_),
                  g = o("WAWebLidMigrationUtils").toLid(f),
                  C = o(
                    "WAWebDBGroupParticipantHelpers",
                  ).removeParticipantInfoCAG(
                    p,
                    [{ id: f, lid: g, isAdmin: !1, isSuperAdmin: !1 }],
                    Date.now(),
                    null,
                    null,
                  );
                await o("WAWebSchemaParticipant")
                  .getParticipantTable()
                  .createOrReplace(C);
              }
            }
          }
          await Promise.all(
            await o(
              "WAWebUpdateDbForCommunityAction",
            ).databaseUpdatesForSelfRemovedFromGroup(
              e,
              n == null ? void 0 : n.parentGroup,
              a,
            ),
          );
          break e;
        }
        if (t.statusCode === 404) {
          await o("WAWebDBGroupsGroupMetadata").persistGroupMetadata(e, {
            terminated: !0,
          });
          break e;
        }
        throw t;
      }
    }
    ((l.fetchGroupInfoWithBotFallback = R),
      (l.queryGroupJob = L),
      (l.handleGroupInfoError = D));
  },
  98,
);
