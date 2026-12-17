__d(
  "WAWebHandleGroupNotificationAction",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebApiParticipantStore",
    "WAWebBackendApi",
    "WAWebBackendEventBus",
    "WAWebBotGroupBackendUtils",
    "WAWebBotGroupGatingUtils",
    "WAWebBotUtils",
    "WAWebDBGroupsGroupMetadata",
    "WAWebEmailInviteGroupAddNotificationHandler",
    "WAWebGetMessageCache",
    "WAWebGroupAgentAddSystemMsgs",
    "WAWebGroupAgentDeletedChat",
    "WAWebGroupAgentPrivacyNotice",
    "WAWebGroupAgentRemovalSystemMsgs",
    "WAWebGroupDataEpoch",
    "WAWebGroupHistoryParticipantJob",
    "WAWebGroupLinkJoinUtils",
    "WAWebGroupQueryJob",
    "WAWebGroupRootKeyEntryPoints",
    "WAWebGroupSystemMsg",
    "WAWebGroupType",
    "WAWebGroupUtils",
    "WAWebGroupsParticipantsApi",
    "WAWebHandleGroupCreation",
    "WAWebHandleGroupNotificationConst",
    "WAWebHandleSingleMsgWorkerCompatible",
    "WAWebLidMappingUsernameLearnUtils",
    "WAWebLimitSharingGatingUtils",
    "WAWebLimitSharingProtoUtils",
    "WAWebMemberLabelGroupRemoveHandler",
    "WAWebSchemaChat",
    "WAWebShouldTriggerQueryGroupInfo",
    "WAWebUpdateDbForGroupActionApi",
    "WAWebUserUtils",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f, g, h, y, C, b;
    async function v(e) {
      var t = await Promise.all([
          o("WAWebDBGroupsGroupMetadata").getGroupMetadata(e),
          o("WAWebSchemaChat").getChatTable().get(e.toString(), !1),
        ]),
        n = t[0],
        r = t[1];
      return !!n || (!!r && !!r.t);
    }
    async function S(e) {
      var t = e.action,
        n = e.actionShouldBeHiddenFromNonAdmins,
        r = e.meta,
        a =
          (await o("WAWebHandleGroupNotificationConst").getIsCagById(
            r.chatId,
          )) === !0;
      if (a && n) {
        var i = await o("WAWebGroupsParticipantsApi").getParticipants(r.chatId),
          l = i ? o("WAWebGroupUtils").amIGroupAdmin(i.admins) : !1;
        return l ? t.participants : [];
      }
      return t.participants;
    }
    async function R(e, t, n) {
      n === void 0 && (n = !1);
      var r = await o(
        "WAWebGroupHistoryParticipantJob",
      ).enrichGroupActionWithStoredHistoryState(e.chatId, t);
      return o("WAWebBackendApi").frontendSendAndReceive(
        "updateModelForGroupAction",
        babelHelpers.extends(
          { groupMeta: e, groupAction: r },
          n && { isLiveNotification: !0 },
        ),
      );
    }
    function L(e, t, n) {
      return (
        t.actionType === o("WAWebGroupType").GROUP_ACTIONS.PROMOTE &&
        !n &&
        e.offline == null
      );
    }
    async function E(e, t, n, r, a, i, l) {
      (r === void 0 && (r = !1),
        i === void 0 && (i = !1),
        l === void 0 && (l = !1),
        o("WAWebGroupDataEpoch").beginGroupJoin(e.chatId));
      try {
        await o("WAWebHandleGroupCreation").handleGroupCreation({
          groupInfo: t,
          isJoinViaInviteLink: i,
          isOffline: r,
          meta: e,
          suppressInitialE2EENotice: l,
        });
      } finally {
        o("WAWebGroupDataEpoch").endGroupJoin(e.chatId);
      }
      var s = a != null || !n;
      (s &&
        e.ts != null &&
        (await o(
          "WAWebGroupRootKeyEntryPoints",
        ).noteGroupRootKeyMembershipEvent(e.chatId, "joinedAtMs", e.ts * 1e3)),
        o("WAWebGroupRootKeyEntryPoints").refreshServerGroupKeyAfterJoin(
          e.chatId,
          s,
        ),
        a != null &&
          (await o("WAWebUpdateDbForGroupActionApi").updateDBForGroupAction(
            e,
            a,
            r,
          ),
          R(e, a)),
        o(
          "WAWebGroupRootKeyEntryPoints",
        ).replayGroupRootKeyMsgsAfterMembershipSync([e.chatId]));
    }
    function k(e, t, n) {
      var r =
        n.defaultSubgroup === !0 || n.isLidAddressingMode === !0
          ? o("WAWebUserUtils").getMeLidUserOrThrow()
          : o("WAWebUserUtils").getMeUserOrThrow();
      if (
        (!o("WAWebUserUtils").isMeAccount(e.author) ||
          t.reason === o("WAWebGroupType").ADD_REASON.INVITE_AUTO_ADD) &&
        r != null
      ) {
        var a = o("WAWebGroupUtils").amIGroupAdminGivenParticipants(
          n.participants,
        );
        return {
          actionType: o("WAWebGroupType").GROUP_ACTIONS.ADD,
          participants: [{ id: r, isAdmin: a, isSuperAdmin: !1 }],
          reason: t.reason,
          parentGroupId: n.parentGroup,
          isParentGroup: n.isParentGroup,
          contextGroupId: t.contextGroupId,
          groupName: n.subject,
          defaultSubgroup: n.defaultSubgroup,
          generalSubgroup: n.generalSubgroup,
          hiddenSubgroup: n.hiddenSubgroup,
        };
      }
    }
    async function I(e) {
      var t = await T(e),
        n = t.written;
      await n;
    }
    async function T(t) {
      var n = t.isOffline,
        r = n === void 0 ? !1 : n,
        a = t.meta,
        i = await o(
          "WAWebGroupAgentDeletedChat",
        ).isAgentChangeInDeletedGroupChatForActions(a.chatId, a.actions),
        l = null;
      try {
        l = i
          ? null
          : await o(
              "WAWebBotGroupBackendUtils",
            ).genE2EENoticeMsgAfterLastAgentRemoved({
              meta: a,
              actions: a.actions,
            });
      } catch (t) {
        o("WALogger")
          .LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "handleGroupNotification: end-to-end encryption notice generation failed with ",
                "",
              ])),
            t,
          )
          .sendLogs("group-notification-e2ee-notice-generation-error");
      }
      var u = [],
        c = await Promise.all(
          a.actions.map(function (e) {
            return x({
              action: e,
              agentChangeInDeletedChat: i,
              isOffline: r,
              meta: a,
              pendingOfflineWrites: u,
            });
          }),
        ),
        d = c.includes(!0) && l != null ? D(l, r) : Promise.resolve(),
        m = Promise.all(
          [].concat(
            u.map(function (e) {
              return e.catch(function (e) {
                o("WALogger")
                  .LOG(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "handleGroupNotification: offline removal row write failed with ",
                        "",
                      ])),
                    e,
                  )
                  .sendLogs(
                    "group-notification-offline-removal-rows-write-error",
                  );
              });
            }),
            [d],
          ),
        ).then(function () {});
      return (r || (await m), { written: m });
    }
    async function D(e, t) {
      try {
        await N([e], t);
      } catch (e) {
        o("WALogger")
          .LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "handleGroupNotification: end-to-end encryption notice write failed with ",
                "",
              ])),
            e,
          )
          .sendLogs("group-notification-e2ee-notice-write-error");
      }
    }
    async function x(e) {
      var t = e.action,
        n = e.agentChangeInDeletedChat,
        a = e.isOffline,
        i = a === void 0 ? !1 : a,
        l = e.meta,
        s = e.pendingOfflineWrites;
      if (!t) return !1;
      var u =
        n != null
          ? n
          : await o(
              "WAWebGroupAgentDeletedChat",
            ).isAgentChangeInDeletedGroupChatForActions(l.chatId, [t]);
      o("WALogger")
        .LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "handle action ",
              "",
            ])),
          t.actionType,
        )
        .tags("groups");
      var b = [];
      try {
        if (
          (await o(
            "WAWebLidMappingUsernameLearnUtils",
          ).processParsedGroupNotificationForLidMappingAndUsernames({
            notification: l,
            flushImmediately: !i,
          }),
          t.actionType === o("WAWebGroupType").GROUP_ACTIONS.REMOVE &&
            (await o(
              "WAWebMemberLabelGroupRemoveHandler",
            ).handleMemberLabelUpdatesOnGroupParticipantRemoval(l, t)),
          t.actionType ===
            o("WAWebHandleGroupNotificationConst").GROUP_NOTIFICATION_TAG
              .CREATE)
        ) {
          var I,
            T,
            D = babelHelpers.extends({}, t.groupInfo, {
              id: l.chatId,
              isLidAddressingMode: r("justknobx")._("3188")
                ? !0
                : l.isLidAddressingMode,
            }),
            x = k(l, t, D),
            M = await v(D.id),
            A = x == null || (t.isNewGroup === !0 && !M),
            F = A
              ? (I =
                  (T = await o("WAWebGroupsParticipantsApi").getParticipants(
                    l.chatId,
                  )) == null
                    ? void 0
                    : T.participants) != null
                ? I
                : []
              : [];
          o("WALogger")
            .LOG(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "group id ",
                  " exists in storage = ",
                  "",
                ])),
              D.id,
              M,
            )
            .tags("groups");
          var O = await o(
            "WAWebGroupAgentPrivacyNotice",
          ).genGroupAgentNoticeMsgsForCreate({
            meta: l,
            participants: D.participants,
          });
          if (
            (await E(
              l,
              D,
              t.isNewGroup !== !1,
              i,
              x,
              t.reason === "invite",
              O.length > 0,
            ),
            o("WALogger")
              .LOG(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "handleGroupCreation done for group id ",
                    "",
                  ])),
                D.id,
              )
              .tags("groups"),
            o(
              "WAWebBotGroupGatingUtils",
            ).isOpenGroupBotParticipantAddEnabled() ||
              o(
                "WAWebBotGroupGatingUtils",
              ).isTEEGroupBotParticipantAddEnabled())
          ) {
            var B = o(
              "WAWebBotUtils",
            ).participantListIncludeOpenOrTeeGroupBotWid(D.participants);
            (B.includeOpenMetabot || B.includeTeeMetabot) &&
              o("WAWebGroupQueryJob").queryAndUpdateGroupMetadataById({
                id: l.chatId,
                actionType: o("WAWebGroupType").GROUP_ACTIONS.ADD,
              });
          }
          var W = await w(l, D, M, x, l.receivedAtMs),
            q = A
              ? await o(
                  "WAWebGroupAgentAddSystemMsgs",
                ).genGroupCreateAgentAddMsgs({
                  meta: l,
                  participants: D.participants,
                  prevParticipantIds: F,
                  reason: t.reason,
                })
              : [];
          b.push.apply(
            b,
            (M
              ? [].concat(W.filter(Boolean), O)
              : [].concat(O, W.filter(Boolean))
            ).concat(q),
          );
        } else if (t.actionType === o("WAWebGroupType").GROUP_ACTIONS.ADD) {
          var U = t.participants.some(function (e) {
            var t = e.id;
            return o("WAWebUserUtils").isMeAccount(t);
          });
          U && o("WAWebGroupDataEpoch").beginGroupJoin(l.chatId);
          var V, H;
          try {
            ((V = await o(
              "WAWebHandleGroupNotificationConst",
            ).notAlreadyInGroup(l.chatId, t.participants)),
              (H = await o(
                "WAWebShouldTriggerQueryGroupInfo",
              ).shouldTriggerQueryGroupInfo({
                groupWid: l.chatId,
                isLidAddressingMode: l.isLidAddressingMode,
              })),
              H
                ? (U &&
                    (await o(
                      "WAWebGroupRootKeyEntryPoints",
                    ).noteGroupRootKeyMembershipEvent(
                      l.chatId,
                      "joinedAtMs",
                      o("WATimeUtils").castUnixTimeToMillisTime(l.ts),
                    )),
                  await o("WAWebGroupQueryJob").queryAndUpdateGroupMetadataById(
                    {
                      id: l.chatId,
                      actionType: o("WAWebGroupType").GROUP_ACTIONS.ADD,
                    },
                  ))
                : await o(
                    "WAWebUpdateDbForGroupActionApi",
                  ).updateDBForGroupAction(l, t, i));
          } finally {
            U && o("WAWebGroupDataEpoch").endGroupJoin(l.chatId);
          }
          if (
            (H ||
              (R(l, t),
              U &&
                o(
                  "WAWebGroupRootKeyEntryPoints",
                ).replayGroupRootKeyMsgsAfterMembershipSync([l.chatId])),
            o(
              "WAWebEmailInviteGroupAddNotificationHandler",
            ).notifyEmailInviteAccepted(l.chatId, t),
            o("WAWebGroupRootKeyEntryPoints").answerInviteLinkJoins({
              addReason: t.reason,
              groupWid: l.chatId,
              isOffline: l.offline != null,
              joinedAtMs: o("WATimeUtils").castUnixTimeToMillisTime(l.ts),
              joiners: t.participants.map(function (e) {
                var t = e.id;
                return t;
              }),
            }),
            V.length || t.reason)
          ) {
            var G = await S({
              meta: l,
              action: t,
              actionShouldBeHiddenFromNonAdmins: !0,
            });
            if (G.length > 0) {
              if (
                (o("WALogger").LOG(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
                      "[system message] eligible participants = ",
                      " - ADD",
                    ])),
                  G.length,
                ),
                b.push.apply(
                  b,
                  await $({
                    action: t,
                    meta: l,
                    newParticipants: V,
                    rowParticipants: G,
                    skipPrivacyNotices: H,
                  }),
                ),
                o(
                  "WAWebBotGroupGatingUtils",
                ).isOpenGroupBotParticipantAddEnabled() ||
                  o(
                    "WAWebBotGroupGatingUtils",
                  ).isTEEGroupBotParticipantAddEnabled())
              ) {
                var z =
                  o("WAWebBotUtils").participantListIncludeOpenOrTeeGroupBotWid(
                    G,
                  );
                !H &&
                  (z.includeOpenMetabot || z.includeTeeMetabot) &&
                  o("WAWebGroupQueryJob").queryAndUpdateGroupMetadataById({
                    id: l.chatId,
                    actionType: o("WAWebGroupType").GROUP_ACTIONS.ADD,
                  });
              }
              if (t.reason === o("WAWebGroupType").ADD_REASON.INVITE) {
                var j = await o(
                  "WAWebApiParticipantStore",
                ).isCurrentUserGroupAdmin(l.chatId.toString());
                if (j)
                  try {
                    var K = await o(
                        "WAWebDBGroupsGroupMetadata",
                      ).getGroupMetadata(l.chatId),
                      Q = await o(
                        "WAWebGroupLinkJoinUtils",
                      ).maybeGenerateLinkJoinNotifications(l, K, G);
                    Q.forEach(function (e) {
                      b.push(e);
                    });
                  } catch (e) {
                    o("WALogger").LOG(
                      _ ||
                        (_ = babelHelpers.taggedTemplateLiteralLoose([
                          "[system message] link join notifications failed: ",
                          "",
                        ])),
                      e,
                    );
                  }
              }
            }
          }
        } else if (
          !(
            t.actionType ===
              o("WAWebGroupType").GROUP_ACTIONS.INTEGRITY_PARENT_GROUP_UNLINK ||
            t.actionType ===
              o("WAWebGroupType").GROUP_ACTIONS.INTEGRITY_SUB_GROUP_UNLINK
          )
        ) {
          if (
            !(
              t.actionType ===
                o("WAWebGroupType").GROUP_ACTIONS.DELETE_PARENT_GROUP_UNLINK ||
              t.actionType ===
                o("WAWebGroupType").GROUP_ACTIONS.DELETE_PARENT_SUB_GROUP_UNLINK
            )
          )
            if (
              t.actionType === o("WAWebGroupType").GROUP_ACTIONS.DELETE &&
              t.reason ===
                o("WAWebGroupType").DELETE_REASON.INTEGRITY_DELETE_PARENT
            ) {
              var X = await o(
                "WAWebGroupSystemMsg",
              ).genIntegrityDeleteParentNotificationMsgs(l, t);
              (X.forEach(function (e) {
                b.push(e);
              }),
                await o(
                  "WAWebUpdateDbForGroupActionApi",
                ).updateDBForGroupAction(l, t, i),
                R(l, t));
            } else if (
              t.actionType === o("WAWebGroupType").GROUP_ACTIONS.DESC_ADD ||
              t.actionType === o("WAWebGroupType").GROUP_ACTIONS.DESC_REMOVE
            )
              (b.push(
                await o("WAWebGroupSystemMsg").genDescriptionNotificationMsg(
                  l,
                  t,
                ),
              ),
                await o(
                  "WAWebUpdateDbForGroupActionApi",
                ).updateDBForGroupAction(l, t, i),
                R(l, t));
            else if (
              t.actionType === o("WAWebGroupType").GROUP_ACTIONS.DELETE &&
              t.reason === o("WAWebGroupType").DELETE_REASON.DELETE_PARENT
            ) {
              var Y = await o("WAWebGroupSystemMsg")
                .generateDeleteParentNotificationMessages(l)
                .catch(function (e) {
                  return (
                    o("WALogger")
                      .WARN(
                        f ||
                          (f = babelHelpers.taggedTemplateLiteralLoose([
                            "[groups] couldn't generate community deletion messages",
                          ])),
                      )
                      .catching(r("getErrorSafe")(e)),
                    []
                  );
                });
              (b.push.apply(b, Y),
                await o(
                  "WAWebUpdateDbForGroupActionApi",
                ).updateDBForGroupAction(l, t, i),
                R(l, t));
            } else {
              var J = !1;
              if (t.actionType === o("WAWebGroupType").GROUP_ACTIONS.REMOVE) {
                var Z = await o(
                  "WAWebShouldTriggerQueryGroupInfo",
                ).shouldTriggerQueryGroupInfo({
                  groupWid: l.chatId,
                  isLidAddressingMode: l.isLidAddressingMode,
                  disableForCAGs: !0,
                });
                Z &&
                  ((J = !0),
                  o("WAWebGroupQueryJob").queryAndUpdateGroupMetadataById({
                    id: l.chatId,
                    actionType: o("WAWebGroupType").GROUP_ACTIONS.REMOVE,
                  }));
              }
              if (!J) {
                var ee = await o(
                  "WAWebHandleGroupNotificationConst",
                ).shouldSkipGenMsg(l, t);
                if (
                  (await o(
                    "WAWebUpdateDbForGroupActionApi",
                  ).updateDBForGroupAction(l, t, i),
                  R(l, t, L(l, t, i)),
                  !ee)
                ) {
                  var te = await o(
                    "WAWebApiParticipantStore",
                  ).isCurrentUserGroupAdmin(l.chatId.toString());
                  if (
                    t.actionType === o("WAWebGroupType").GROUP_ACTIONS.REMOVE
                  ) {
                    var ne = await S({
                      meta: l,
                      action: t,
                      actionShouldBeHiddenFromNonAdmins: !0,
                    });
                    if (
                      ne.length > 0 &&
                      (o("WALogger").LOG(
                        g ||
                          (g = babelHelpers.taggedTemplateLiteralLoose([
                            "[system message] eligible participants = ",
                            " - REMOVE",
                          ])),
                        ne.length,
                      ),
                      b.push.apply(
                        b,
                        await P({
                          action: babelHelpers.extends({}, t, {
                            participants: ne,
                          }),
                          dbIsStale: J,
                          isAdmin: te,
                          meta: l,
                        }),
                      ),
                      o(
                        "WAWebBotGroupGatingUtils",
                      ).isOpenGroupBotParticipantAddEnabled() ||
                        o(
                          "WAWebBotGroupGatingUtils",
                        ).isTEEGroupBotParticipantAddEnabled())
                    ) {
                      var re =
                        o(
                          "WAWebBotUtils",
                        ).participantListIncludeOpenOrTeeGroupBotWid(ne);
                      (re.includeOpenMetabot || re.includeTeeMetabot) &&
                        o("WAWebGroupQueryJob").queryAndUpdateGroupMetadataById(
                          {
                            id: l.chatId,
                            actionType:
                              o("WAWebGroupType").GROUP_ACTIONS.REMOVE,
                          },
                        );
                    }
                  } else if (
                    t.actionType ===
                    o("WAWebGroupType").GROUP_ACTIONS
                      .CREATED_SUBGROUP_SUGGESTION
                  ) {
                    var oe = await o(
                      "WAWebGroupSystemMsg",
                    ).genCreatedSubgroupSuggestionNotificationMsg(l, t);
                    oe && b.push(oe);
                  } else if (
                    t.actionType ===
                      o("WAWebGroupType").GROUP_ACTIONS.PROMOTE ||
                    t.actionType === o("WAWebGroupType").GROUP_ACTIONS.DEMOTE ||
                    t.actionType === o("WAWebGroupType").GROUP_ACTIONS.MODIFY ||
                    t.actionType ===
                      o("WAWebGroupType").GROUP_ACTIONS.LINKED_GROUP_PROMOTE ||
                    t.actionType ===
                      o("WAWebGroupType").GROUP_ACTIONS.LINKED_GROUP_DEMOTE
                  ) {
                    var ae =
                        t.actionType ===
                          o("WAWebGroupType").GROUP_ACTIONS.DEMOTE ||
                        t.actionType ===
                          o("WAWebGroupType").GROUP_ACTIONS.LINKED_GROUP_DEMOTE,
                      ie = await S({
                        meta: l,
                        action: t,
                        actionShouldBeHiddenFromNonAdmins: ae,
                      });
                    ie.length > 0 &&
                      (o("WALogger").LOG(
                        h ||
                          (h = babelHelpers.taggedTemplateLiteralLoose([
                            "[system message] eligible participants = ",
                            " - actionType = ",
                            "",
                          ])),
                        ie.length,
                        t.actionType,
                      ),
                      b.push(
                        await o("WAWebGroupSystemMsg").genGroupNotificationMsg({
                          meta: babelHelpers.extends({}, l, { isAdmin: te }),
                          action: babelHelpers.extends({}, t, {
                            participants: ie,
                          }),
                          dbIsStale: J,
                        }),
                      ));
                  } else if (
                    t.actionType ===
                    o("WAWebGroupType").GROUP_ACTIONS
                      .ALLOW_NON_ADMIN_SUB_GROUP_CREATION
                  ) {
                    var le = await o(
                      "WAWebGroupSystemMsg",
                    ).genAllowNonAdminSubGroupCreationNotificationMsg(l, t);
                    le && b.push(le);
                  } else if (
                    t.actionType ===
                    o("WAWebGroupType").GROUP_ACTIONS.COMMUNITY_OWNER_UPDATE
                  ) {
                    var se = await o(
                      "WAWebGroupSystemMsg",
                    ).genCommunityOwnerUpdateNotificationMsg(l, t);
                    se && b.push(se);
                  } else
                    (o("WALogger").LOG(
                      y ||
                        (y = babelHelpers.taggedTemplateLiteralLoose([
                          "[system message] another action => ",
                          "",
                        ])),
                      t.actionType,
                    ),
                      b.push(
                        await o("WAWebGroupSystemMsg").genGroupNotificationMsg({
                          meta: babelHelpers.extends({}, l, { isAdmin: te }),
                          action: t,
                          dbIsStale: J,
                        }),
                      ));
                }
              }
            }
        }
        var ue = u ? [] : b.filter(Boolean),
          ce = N(ue, i);
        return (
          i && s != null ? s.push(ce) : await ce,
          t.actionType === o("WAWebGroupType").GROUP_ACTIONS.REMOVE &&
            ue.length > 0
        );
      } catch (e) {
        return (
          o("WALogger").LOG(
            C ||
              (C = babelHelpers.taggedTemplateLiteralLoose([
                "handleGroupNotification: failed with ",
                "",
              ])),
            e,
          ),
          !1
        );
      }
    }
    async function $(e) {
      var t = e.action,
        n = e.meta,
        r = e.newParticipants,
        a = e.rowParticipants,
        i = e.skipPrivacyNotices,
        l = i
          ? []
          : await o(
              "WAWebGroupAgentPrivacyNotice",
            ).genGroupAgentPrivacyNoticeMsgsForAdd({
              chatId: n.chatId,
              addedParticipantIds: a
                .filter(function (e) {
                  var t = e.id;
                  return r.some(function (e) {
                    return e.id.equals(t);
                  });
                })
                .map(function (e) {
                  var t = e.id;
                  return t;
                }),
              addedParticipants: a,
              meta: n,
            }),
        s = await o("WAWebGroupAgentAddSystemMsgs").genGroupAddNotificationMsgs(
          {
            meta: n,
            action: babelHelpers.extends({}, t, { participants: a }),
            dbIsStale: !1,
          },
        );
      return o("WAWebGroupAgentPrivacyNotice").orderGroupAgentNoticesAndRows(
        [].concat(
          l,
          await o(
            "WAWebGroupAgentPrivacyNotice",
          ).genMetaAiGroupNoticeMsgsForAdd({ addedParticipants: a, meta: n }),
        ),
        s,
      );
    }
    async function P(e) {
      var t = e.action,
        n = e.dbIsStale,
        r = e.isAdmin,
        a = e.meta,
        i = await o(
          "WAWebGroupAgentRemovalSystemMsgs",
        ).genGroupAgentRemovalMsgs({
          meta: a,
          action: t,
          dbIsStale: n,
          isAdmin: r,
        });
      return i != null
        ? i
        : [
            await o("WAWebGroupSystemMsg").genGroupNotificationMsg({
              meta: babelHelpers.extends({}, a, { isAdmin: r }),
              action: t,
              dbIsStale: n,
            }),
          ];
    }
    async function N(e, t) {
      if (e.length !== 0) {
        if (t) {
          (o("WAWebBackendEventBus").BackendEventBus.isMainStreamReadyMd &&
            o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled() &&
            e.forEach(function (e) {
              o("WAWebBackendApi").frontendFireAndForget("updateMessageUI", {
                chatId: e.id.remote,
                msg: e,
              });
            }),
            await o("WAWebGetMessageCache")
              .getMessageCache()
              .addMessages(
                e.map(function (e) {
                  return { msg: e };
                }),
                !1,
              ));
          return;
        }
        if (!r("justknobx")._("6733")) {
          await Promise.all(
            e.map(function (e) {
              return o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg({
                chatId: e.from,
                newMsg: e,
                handleSingleMsgOrigin: "handleGroupNotification",
              });
            }),
          );
          return;
        }
        await M(e);
      }
    }
    async function M(e) {
      (await o("WAWebGetMessageCache")
        .getMessageCache()
        .addMessages(
          e.map(function (e) {
            return { msg: e };
          }),
          !0,
        ),
        await Promise.all(
          e.map(async function (e) {
            try {
              await o("WAWebBackendApi").frontendSendAndReceive(
                "updateMessageUI",
                { chatId: e.id.remote, msg: e },
              );
            } catch (t) {
              o("WALogger").WARN(
                b ||
                  (b = babelHelpers.taggedTemplateLiteralLoose([
                    "writeOnlineSystemNotifications: updateMessageUI failed for ",
                    ": ",
                    "",
                  ])),
                e.id.toString(),
                t,
              );
            }
          }),
        ));
    }
    function w(e, t, n, r, a) {
      var i = e.chatId.toString(),
        l = o(
          "WAWebLimitSharingGatingUtils",
        ).isLimitSharingGroupProtoUpdateEnabled()
          ? {
              runAcp2: function (t) {
                return o("WAWebLimitSharingProtoUtils").enqueueAcp2Update(i, t);
              },
              runLimitSharing: function (t) {
                return o(
                  "WAWebLimitSharingProtoUtils",
                ).enqueueLimitSharingUpdate(i, t);
              },
            }
          : void 0;
      return o("WAWebGroupSystemMsg").genMsgsForGroupCreation(e, t, n, r, a, l);
    }
    ((l.handleActions = I),
      (l.handleActionsUntilQueued = T),
      (l.handleAction = x),
      (l.writeSystemNotifications = N),
      (l.writeOnlineSystemNotifications = M));
  },
  98,
);
