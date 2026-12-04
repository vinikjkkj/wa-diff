__d(
  "WAWebGroupQueryGroupJob",
  [
    "JSResourceForInteraction",
    "WAJobOrchestratorTypes",
    "WALogger",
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
    "WAWebLimitSharingModelUtils",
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
      h = r("JSResourceForInteraction")(
        "WAWebGroupMembershipFormGating",
      ).__setRef("WAWebGroupQueryGroupJob"),
      y = 400,
      C = 403;
    async function b(t) {
      var n = o(
        "WAWebBotGroupGatingUtils",
      ).isOpenGroupBotParticipantAddEnabled();
      if (
        !n &&
        !o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled()
      )
        return {
          listsAgents: !1,
          response: await o("WAWebMexFetchGroupInfoJob").mexGetGroupInfo(
            babelHelpers.extends({}, t),
          ),
        };
      try {
        return {
          listsAgents: !0,
          response: await o(
            "WAWebMexFetchGroupInfoIncludBotsJob",
          ).mexGetGroupInfoIncludBots(babelHelpers.extends({}, t)),
        };
      } catch (r) {
        if (
          !n &&
          r instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
          (r.statusCode === y || r.statusCode === C)
        )
          return (
            o("WALogger")
              .LOG(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "groupQueryJob: bot-inclusive query unavailable (",
                    "), retrying standard query",
                  ])),
                r.statusCode,
              )
              .sendLogs("group-info-bot-query-fallback"),
            {
              listsAgents: !1,
              response: await o("WAWebMexFetchGroupInfoJob").mexGetGroupInfo(
                babelHelpers.extends({}, t),
              ),
            }
          );
        throw r;
      }
    }
    function v(e, t, n) {
      var a = n === void 0 ? {} : n,
        i = a.preserveLocalMembership,
        l = i === void 0 ? !1 : i,
        _ = a.requireFullParticipantRoles,
        f = _ === void 0 ? !1 : _,
        g = a.updateGroupStateOnError,
        h = g === void 0 ? !0 : g;
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob(
          "queryGroup",
          async function () {
            var n,
              a,
              i,
              _,
              g = await o("WAWebDBGroupsGroupMetadata").getGroupMetadata(e);
            if ((g == null ? void 0 : g.terminated) === !0)
              return (
                o("WALogger").LOG(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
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
                includeMembershipForm: await E(e, g),
                queryContext: t,
              };
            if (
              (g == null ? void 0 : g.hasIncompleteParticipantInformation) ===
                !0 &&
              y
            )
              C.queryContext = "missing_participant_identification";
            else if (t === "enter_group_info") {
              var v = await S(e, f);
              v != null && (C.participantsPhash = v);
            }
            var I = Date.now(),
              T = null,
              D = !1;
            try {
              var x = await b(C);
              ((T = x.response), (D = x.listsAgents));
            } catch (t) {
              if (t instanceof o("WAWebBackendErrors").ServerStatusCodeError) {
                if ((h && (await k(e, t)), t.statusCode === 404))
                  return { status: "terminated" };
                if (t.statusCode === 403) return { status: "not_member" };
              }
              throw (
                o("WALogger").LOG(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "groupQueryJob: rethrowing error for ",
                      "",
                    ])),
                  e,
                ),
                t
              );
            }
            var $ = (n = T) == null ? void 0 : n.groupInfo;
            if ($ == null)
              throw r("err")(
                "groupQueryJob: group " +
                  e.toString() +
                  " returned empty response",
              );
            $ = await L(e, $, l);
            var P = ((a = T) == null ? void 0 : a.participantPhashMatch) === !0,
              N = $,
              M = N.creatorPn,
              w = N.creatorUsername,
              A = N.descOwner,
              F = N.descOwnerUsername,
              O = N.owner,
              B = N.participants,
              W = N.subjectOwner,
              q = N.subjectOwnerPn,
              U = N.subjectOwnerUsername,
              V =
                (i = B.map(function (e) {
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
            (O &&
              M &&
              V.push({
                id: o("WAWebWidFactory").asUserWidOrThrow(O),
                lid: o("WAWebWidFactory").asUserWidOrThrow(O),
                phoneNumber: o("WAWebWidFactory").asUserWidOrThrow(M),
              }),
              W &&
                q &&
                V.push({
                  id: o("WAWebWidFactory").asUserWidOrThrow(W),
                  lid: o("WAWebWidFactory").asUserWidOrThrow(W),
                  phoneNumber: o("WAWebWidFactory").asUserWidOrThrow(q),
                }));
            var H = [];
            (O &&
              w != null &&
              H.push({
                userId: o("WAWebWidFactory").asUserWidOrThrow(O),
                username: o("WAWebUsernameTypes").asUsername(w),
              }),
              W &&
                U != null &&
                H.push({
                  userId: o("WAWebWidFactory").asUserWidOrThrow(W),
                  username: o("WAWebUsernameTypes").asUsername(U),
                }),
              A &&
                F != null &&
                H.push({
                  userId: o("WAWebWidFactory").asUserWidOrThrow(A),
                  username: o("WAWebUsernameTypes").asUsername(F),
                }),
              B.forEach(function (e) {
                var t = e.id,
                  n = e.username;
                n != null &&
                  H.push({
                    userId: o("WAWebWidFactory").asUserWidOrThrow(t),
                    username: o("WAWebUsernameTypes").asUsername(n),
                  });
              }));
            var G = !1;
            if (
              o(
                "WAWebBotGroupGatingUtils",
              ).isOpenGroupBotParticipantAddEnabled() ||
              o("WAWebBotGroupGatingUtils").isTEEGroupBotParticipantAddEnabled()
            ) {
              var z = await o(
                "WAWebGroupAgentDeletedChat",
              ).isBotGroupStateChangeInDeletedGroupChat({
                chatId: e,
                currentIsOpenBotGroupState: $.isOpenBotGroup,
                currentIsTeeBotGroupState: $.isTeeBotGroup,
                prevIsOpenBotGroupState: g == null ? void 0 : g.isOpenBotGroup,
                prevIsTeeBotGroupState: g == null ? void 0 : g.isTeeBotGroup,
              });
              ((G = await o(
                "WAWebBotGroupBackendUtils",
              ).addGroupChangedToOpenBotGroupSystemMsgIfRequired({
                currentIsOpenBotGroupState: $.isOpenBotGroup,
                groupWid: e,
                prevIsOpenBotGroupState: g == null ? void 0 : g.isOpenBotGroup,
                skipSystemMsg: z,
              })),
                (G =
                  (await o(
                    "WAWebBotGroupBackendUtils",
                  ).addGroupChangedToTeeBotGroupSystemMsgIfRequired({
                    currentIsTeeBotGroupState: $.isTeeBotGroup,
                    groupWid: e,
                    prevIsTeeBotGroupState:
                      g == null ? void 0 : g.isTeeBotGroup,
                    skipSystemMsg: z,
                  })) || G));
            }
            var j =
                D && P !== !0
                  ? await o("WAWebSchemaParticipant")
                      .getParticipantTable()
                      .get(e.toString())
                  : null,
              K = await o("WAWebApiChat").injectAdditionalEphemeralInfoFromDB([
                $,
              ]),
              Q = K[0],
              X = await Promise.all([
                P === !0
                  ? o("WAWebDBGroupParticipant").getGroupParticipant({
                      groupWid: e,
                    })
                  : null,
                o("WAWebDBGroupsGroupMetadata").updateGroupMetadataTable({
                  groupInfos: [Q],
                }),
                P !== !0 &&
                  o("WAWebGroupsParticipantsApi").updateParticipants({
                    group: $.id,
                    participants: B,
                    groupInfo: $,
                  }),
                o(
                  "WAWebCreateOrReplaceDisplayNamesAndLidPnMappingsJob",
                ).createOrReplaceDisplayNamesAndLidPnMappings(V, !0),
                y &&
                  H.length > 0 &&
                  o("WAWebSetUsernameJob").setUsernamesJob(H),
              ]),
              Y = X[0],
              J = await o(
                "WAWebGroupAgentDeletedChat",
              ).getPrevParticipantIdsForMetadataAgentRows({
                chatId: e,
                currentParticipantIds: B.map(function (e) {
                  var t = e.id;
                  return t;
                }),
                prevParticipantIds: j == null ? void 0 : j.participants,
              });
            try {
              var Z,
                ee = await o(
                  "WAWebGroupAgentRemovalSystemMsgs",
                ).genGroupAgentRemovalMsgsForMetadata({
                  currentParticipants: B,
                  groupWid: e,
                  isLidAddressingMode:
                    (Z = g == null ? void 0 : g.isLidAddressingMode) != null
                      ? Z
                      : $.isLidAddressingMode,
                  previousParticipantIds: J != null ? J : [],
                });
              await Promise.all(
                ee.map(function (t) {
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
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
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
                ((G =
                  (await o(
                    "WAWebBotGroupBackendUtils",
                  ).addBotGroupChangedToE2EEFSystemMsgIfRequired({
                    currentIsOpenBotGroupState: $.isOpenBotGroup,
                    currentIsTeeBotGroupState: $.isTeeBotGroup,
                    groupWid: e,
                    prevIsOpenBotGroupState:
                      g == null ? void 0 : g.isOpenBotGroup,
                    prevIsTeeBotGroupState:
                      g == null ? void 0 : g.isTeeBotGroup,
                  })) || G),
                G &&
                  $.isOpenBotGroup != null &&
                  o("WAWebBackendApi").frontendFireAndForget(
                    "updateGroupMetadataModelForAiGroupState",
                    { group: $.id, isOpenBotGroup: $.isOpenBotGroup },
                  )),
              await o("WAWebGroupAgentPrivacyNotice")
                .insertGroupAgentPrivacyNoticeForMetadataIfRequired({
                  currentParticipantIds: B.map(function (e) {
                    var t = e.id;
                    return t;
                  }),
                  groupWid: e,
                  prevParticipantIds: J,
                })
                .catch(function (e) {
                  o("WALogger")
                    .ERROR(
                      d ||
                        (d = babelHelpers.taggedTemplateLiteralLoose([
                          "groupQueryJob: failed to insert the group agent privacy notice",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e))
                    .sendLogs("group-query-group-agent-privacy-notice-error");
                }),
              await o("WAWebBotGroupBackendUtils")
                .addE2EESystemMsgAfterLastAgentRemovedIfRequired({
                  currentParticipants: B,
                  groupWid: e,
                  prevParticipantIds: J,
                  responseListsAgents: D,
                })
                .catch(function (e) {
                  o("WALogger")
                    .ERROR(
                      m ||
                        (m = babelHelpers.taggedTemplateLiteralLoose([
                          "groupQueryJob: failed to insert the agent removal notice",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e))
                    .sendLogs("group-query-agent-removal-notice-error");
                }),
              Y != null &&
                ($ = babelHelpers.extends({}, $, {
                  participants: Y.participants,
                })),
              o("WAWebSyncGroupBotSupportFields")
                .maybeLazySyncGroupBotSupportFields(
                  $.participants.map(function (e) {
                    var t = e.id;
                    return t;
                  }),
                  [],
                  { sourceGroupWid: $.id },
                )
                .catch(function (e) {
                  o("WALogger")
                    .ERROR(
                      p ||
                        (p = babelHelpers.taggedTemplateLiteralLoose([
                          "groupQueryJob: failed to refresh group agent profiles",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e))
                    .sendLogs("group-query-refresh-agent-profiles-error");
                }),
              o("WAWebApiParticipantStore").clearAdminshipCache(
                $.id.toString(),
              ),
              o(
                "WAWebLimitSharingModelUtils",
              ).genLimitSharingSystemMessageOnPersistedChat({
                chatWID: e,
                sharingLimited: Q.limitSharingEnabled,
                acp2Enabled: Q.acp2Enabled,
              }),
              o(
                "WAWebLimitSharingModelUtils",
              ).genAcp2SystemMessageOnPersistedChat({
                chatWID: e,
                enabled: Q.acp2Enabled,
                snapshotRequestedAtMs: I,
              }),
              babelHelpers.extends(
                { status: "success", groupInfo: $ },
                R({
                  groupInfo: $,
                  participantPhashMatch: P,
                  requireFullParticipantRoles: f,
                }),
                { membershipForm: (_ = T) == null ? void 0 : _.membershipForm },
              )
            );
          },
          r("WAWebEnvironment").isWindows
            ? { priority: o("WAJobOrchestratorTypes").JobPriority.HIGH }
            : null,
        )
        .waitUntilCompleted();
    }
    function S(e, t) {
      return t
        ? Promise.resolve(null)
        : o("WAWebDBGroupParticipant").computeGroupParticipantsHash(e);
    }
    function R(e) {
      var t = e.groupInfo,
        n = e.participantPhashMatch,
        r = e.requireFullParticipantRoles;
      return r && !n && t.hasIncompleteParticipantInformation !== !0
        ? { hasFreshParticipantRoles: !0 }
        : {};
    }
    async function L(e, t, n) {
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
    async function E(e, t) {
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
        var s = await h.load(),
          u = s.isGroupMembershipFormSettingEnabled;
        return u();
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "groupQueryJob: membership form gate failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("gmf-group-info-include-gate-failed"),
          !1
        );
      }
    }
    async function k(e, t) {
      o("WALogger").LOG(
        f ||
          (f = babelHelpers.taggedTemplateLiteralLoose([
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
          g ||
            (g = babelHelpers.taggedTemplateLiteralLoose([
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
                var h = o("WAWebWidFactory").createUserWidOrThrow(_),
                  y = o("WAWebLidMigrationUtils").toLid(h),
                  C = o(
                    "WAWebDBGroupParticipantHelpers",
                  ).removeParticipantInfoCAG(
                    p,
                    [{ id: h, lid: y, isAdmin: !1, isSuperAdmin: !1 }],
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
    ((l.fetchGroupInfoWithBotFallback = b),
      (l.queryGroupJob = v),
      (l.handleGroupInfoError = k));
  },
  98,
);
