__d(
  "WAWebHandleGroupNotificationAction",
  [
    "WALogger",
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
    "WAWebGroupHistoryParticipantJob",
    "WAWebGroupLinkJoinUtils",
    "WAWebGroupQueryJob",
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
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f, g, h, y, C;
    async function b(e) {
      var t = await Promise.all([
          o("WAWebDBGroupsGroupMetadata").getGroupMetadata(e),
          o("WAWebSchemaChat").getChatTable().get(e.toString(), !1),
        ]),
        n = t[0],
        r = t[1];
      return !!n || (!!r && !!r.t);
    }
    async function v(e) {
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
    async function S(e, t, n) {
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
    function R(e, t, n) {
      return (
        t.actionType === o("WAWebGroupType").GROUP_ACTIONS.PROMOTE &&
        !n &&
        e.offline == null
      );
    }
    async function L(e, t, n, r, a, i) {
      (n === void 0 && (n = !1),
        a === void 0 && (a = !1),
        i === void 0 && (i = !1),
        await o("WAWebHandleGroupCreation").handleGroupCreation({
          groupInfo: t,
          isJoinViaInviteLink: a,
          isOffline: n,
          meta: e,
          suppressInitialE2EENotice: i,
        }),
        r != null &&
          (await o("WAWebUpdateDbForGroupActionApi").updateDBForGroupAction(
            e,
            r,
            n,
          ),
          S(e, r)));
    }
    function E(e, t, n) {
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
    async function k(e) {
      var t = await I(e),
        n = t.written;
      await n;
    }
    async function I(t) {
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
            return D({
              action: e,
              agentChangeInDeletedChat: i,
              isOffline: r,
              meta: a,
              pendingOfflineWrites: u,
            });
          }),
        ),
        d = c.includes(!0) && l != null ? T(l, r) : Promise.resolve(),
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
    async function T(e, t) {
      try {
        await P([e], t);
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
    async function D(e) {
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
      var C = [];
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
          var k,
            I,
            T = babelHelpers.extends({}, t.groupInfo, {
              id: l.chatId,
              isLidAddressingMode: r("justknobx")._("3188")
                ? !0
                : l.isLidAddressingMode,
            }),
            D = E(l, t, T),
            N = await b(T.id),
            w = D == null || (t.isNewGroup === !0 && !N),
            A = w
              ? (k =
                  (I = await o("WAWebGroupsParticipantsApi").getParticipants(
                    l.chatId,
                  )) == null
                    ? void 0
                    : I.participants) != null
                ? k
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
              T.id,
              N,
            )
            .tags("groups");
          var F = await o(
            "WAWebGroupAgentPrivacyNotice",
          ).genGroupAgentNoticeMsgsForCreate({
            meta: l,
            participants: T.participants,
          });
          if (
            (await L(l, T, i, D, t.reason === "invite", F.length > 0),
            o("WALogger")
              .LOG(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "handleGroupCreation done for group id ",
                    "",
                  ])),
                T.id,
              )
              .tags("groups"),
            o(
              "WAWebBotGroupGatingUtils",
            ).isOpenGroupBotParticipantAddEnabled() ||
              o(
                "WAWebBotGroupGatingUtils",
              ).isTEEGroupBotParticipantAddEnabled())
          ) {
            var O = o(
              "WAWebBotUtils",
            ).participantListIncludeOpenOrTeeGroupBotWid(T.participants);
            (O.includeOpenMetabot || O.includeTeeMetabot) &&
              o("WAWebGroupQueryJob").queryAndUpdateGroupMetadataById({
                id: l.chatId,
                actionType: o("WAWebGroupType").GROUP_ACTIONS.ADD,
              });
          }
          var B = await M(l, T, N, D, l.receivedAtMs),
            W = w
              ? await o(
                  "WAWebGroupAgentAddSystemMsgs",
                ).genGroupCreateAgentAddMsgs({
                  meta: l,
                  participants: T.participants,
                  prevParticipantIds: A,
                  reason: t.reason,
                })
              : [];
          C.push.apply(
            C,
            (N
              ? [].concat(B.filter(Boolean), F)
              : [].concat(F, B.filter(Boolean))
            ).concat(W),
          );
        } else if (t.actionType === o("WAWebGroupType").GROUP_ACTIONS.ADD) {
          var q = await o(
              "WAWebHandleGroupNotificationConst",
            ).notAlreadyInGroup(l.chatId, t.participants),
            U = await o(
              "WAWebShouldTriggerQueryGroupInfo",
            ).shouldTriggerQueryGroupInfo({
              groupWid: l.chatId,
              isLidAddressingMode: l.isLidAddressingMode,
            });
          if (
            (U
              ? await o("WAWebGroupQueryJob").queryAndUpdateGroupMetadataById({
                  id: l.chatId,
                  actionType: o("WAWebGroupType").GROUP_ACTIONS.ADD,
                })
              : (await o(
                  "WAWebUpdateDbForGroupActionApi",
                ).updateDBForGroupAction(l, t, i),
                S(l, t)),
            o(
              "WAWebEmailInviteGroupAddNotificationHandler",
            ).notifyEmailInviteAccepted(l.chatId, t),
            q.length || t.reason)
          ) {
            var V = await v({
              meta: l,
              action: t,
              actionShouldBeHiddenFromNonAdmins: !0,
            });
            if (V.length > 0) {
              if (
                (o("WALogger").LOG(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
                      "[system message] eligible participants = ",
                      " - ADD",
                    ])),
                  V.length,
                ),
                C.push.apply(
                  C,
                  await x({
                    action: t,
                    meta: l,
                    newParticipants: q,
                    rowParticipants: V,
                    skipPrivacyNotices: U,
                  }),
                ),
                o(
                  "WAWebBotGroupGatingUtils",
                ).isOpenGroupBotParticipantAddEnabled() ||
                  o(
                    "WAWebBotGroupGatingUtils",
                  ).isTEEGroupBotParticipantAddEnabled())
              ) {
                var H =
                  o("WAWebBotUtils").participantListIncludeOpenOrTeeGroupBotWid(
                    V,
                  );
                !U &&
                  (H.includeOpenMetabot || H.includeTeeMetabot) &&
                  o("WAWebGroupQueryJob").queryAndUpdateGroupMetadataById({
                    id: l.chatId,
                    actionType: o("WAWebGroupType").GROUP_ACTIONS.ADD,
                  });
              }
              if (t.reason === o("WAWebGroupType").ADD_REASON.INVITE) {
                var G = await o(
                  "WAWebApiParticipantStore",
                ).isCurrentUserGroupAdmin(l.chatId.toString());
                if (G)
                  try {
                    var z = await o(
                        "WAWebDBGroupsGroupMetadata",
                      ).getGroupMetadata(l.chatId),
                      j = await o(
                        "WAWebGroupLinkJoinUtils",
                      ).maybeGenerateLinkJoinNotifications(l, z, V);
                    j.forEach(function (e) {
                      C.push(e);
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
              var K = await o(
                "WAWebGroupSystemMsg",
              ).genIntegrityDeleteParentNotificationMsgs(l, t);
              (K.forEach(function (e) {
                C.push(e);
              }),
                await o(
                  "WAWebUpdateDbForGroupActionApi",
                ).updateDBForGroupAction(l, t, i),
                S(l, t));
            } else if (
              t.actionType === o("WAWebGroupType").GROUP_ACTIONS.DESC_ADD ||
              t.actionType === o("WAWebGroupType").GROUP_ACTIONS.DESC_REMOVE
            )
              (C.push(
                await o("WAWebGroupSystemMsg").genDescriptionNotificationMsg(
                  l,
                  t,
                ),
              ),
                await o(
                  "WAWebUpdateDbForGroupActionApi",
                ).updateDBForGroupAction(l, t, i),
                S(l, t));
            else if (
              t.actionType === o("WAWebGroupType").GROUP_ACTIONS.DELETE &&
              t.reason === o("WAWebGroupType").DELETE_REASON.DELETE_PARENT
            ) {
              var Q = await o(
                "WAWebGroupSystemMsg",
              ).generateDeleteParentNotificationMessages(l);
              if (Q.length === 0) return !1;
              (Q.forEach(function (e) {
                C.push(e);
              }),
                await o(
                  "WAWebUpdateDbForGroupActionApi",
                ).updateDBForGroupAction(l, t, i),
                S(l, t));
            } else {
              var X = !1;
              if (t.actionType === o("WAWebGroupType").GROUP_ACTIONS.REMOVE) {
                var Y = await o(
                  "WAWebShouldTriggerQueryGroupInfo",
                ).shouldTriggerQueryGroupInfo({
                  groupWid: l.chatId,
                  isLidAddressingMode: l.isLidAddressingMode,
                  disableForCAGs: !0,
                });
                Y &&
                  ((X = !0),
                  o("WAWebGroupQueryJob").queryAndUpdateGroupMetadataById({
                    id: l.chatId,
                    actionType: o("WAWebGroupType").GROUP_ACTIONS.REMOVE,
                  }));
              }
              if (!X) {
                var J = await o(
                  "WAWebHandleGroupNotificationConst",
                ).shouldSkipGenMsg(l, t);
                if (
                  (await o(
                    "WAWebUpdateDbForGroupActionApi",
                  ).updateDBForGroupAction(l, t, i),
                  S(l, t, R(l, t, i)),
                  !J)
                ) {
                  var Z = await o(
                    "WAWebApiParticipantStore",
                  ).isCurrentUserGroupAdmin(l.chatId.toString());
                  if (
                    t.actionType === o("WAWebGroupType").GROUP_ACTIONS.REMOVE
                  ) {
                    var ee = await v({
                      meta: l,
                      action: t,
                      actionShouldBeHiddenFromNonAdmins: !0,
                    });
                    if (
                      ee.length > 0 &&
                      (o("WALogger").LOG(
                        f ||
                          (f = babelHelpers.taggedTemplateLiteralLoose([
                            "[system message] eligible participants = ",
                            " - REMOVE",
                          ])),
                        ee.length,
                      ),
                      C.push.apply(
                        C,
                        await $({
                          action: babelHelpers.extends({}, t, {
                            participants: ee,
                          }),
                          dbIsStale: X,
                          isAdmin: Z,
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
                      var te =
                        o(
                          "WAWebBotUtils",
                        ).participantListIncludeOpenOrTeeGroupBotWid(ee);
                      (te.includeOpenMetabot || te.includeTeeMetabot) &&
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
                    var ne = await o(
                      "WAWebGroupSystemMsg",
                    ).genCreatedSubgroupSuggestionNotificationMsg(l, t);
                    ne && C.push(ne);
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
                    var re =
                        t.actionType ===
                          o("WAWebGroupType").GROUP_ACTIONS.DEMOTE ||
                        t.actionType ===
                          o("WAWebGroupType").GROUP_ACTIONS.LINKED_GROUP_DEMOTE,
                      oe = await v({
                        meta: l,
                        action: t,
                        actionShouldBeHiddenFromNonAdmins: re,
                      });
                    oe.length > 0 &&
                      (o("WALogger").LOG(
                        g ||
                          (g = babelHelpers.taggedTemplateLiteralLoose([
                            "[system message] eligible participants = ",
                            " - actionType = ",
                            "",
                          ])),
                        oe.length,
                        t.actionType,
                      ),
                      C.push(
                        await o("WAWebGroupSystemMsg").genGroupNotificationMsg({
                          meta: babelHelpers.extends({}, l, { isAdmin: Z }),
                          action: babelHelpers.extends({}, t, {
                            participants: oe,
                          }),
                          dbIsStale: X,
                        }),
                      ));
                  } else if (
                    t.actionType ===
                    o("WAWebGroupType").GROUP_ACTIONS
                      .ALLOW_NON_ADMIN_SUB_GROUP_CREATION
                  ) {
                    var ae = await o(
                      "WAWebGroupSystemMsg",
                    ).genAllowNonAdminSubGroupCreationNotificationMsg(l, t);
                    ae && C.push(ae);
                  } else if (
                    t.actionType ===
                    o("WAWebGroupType").GROUP_ACTIONS.COMMUNITY_OWNER_UPDATE
                  ) {
                    var ie = await o(
                      "WAWebGroupSystemMsg",
                    ).genCommunityOwnerUpdateNotificationMsg(l, t);
                    ie && C.push(ie);
                  } else
                    (o("WALogger").LOG(
                      h ||
                        (h = babelHelpers.taggedTemplateLiteralLoose([
                          "[system message] another action => ",
                          "",
                        ])),
                      t.actionType,
                    ),
                      C.push(
                        await o("WAWebGroupSystemMsg").genGroupNotificationMsg({
                          meta: babelHelpers.extends({}, l, { isAdmin: Z }),
                          action: t,
                          dbIsStale: X,
                        }),
                      ));
                }
              }
            }
        }
        var le = u ? [] : C.filter(Boolean),
          se = P(le, i);
        return (
          i && s != null ? s.push(se) : await se,
          t.actionType === o("WAWebGroupType").GROUP_ACTIONS.REMOVE &&
            le.length > 0
        );
      } catch (e) {
        return (
          o("WALogger").LOG(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "handleGroupNotification: failed with ",
                "",
              ])),
            e,
          ),
          !1
        );
      }
    }
    async function x(e) {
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
    async function $(e) {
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
    async function P(e, t) {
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
        await N(e);
      }
    }
    async function N(e) {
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
                C ||
                  (C = babelHelpers.taggedTemplateLiteralLoose([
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
    function M(e, t, n, r, a) {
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
    ((l.handleActions = k),
      (l.handleActionsUntilQueued = I),
      (l.handleAction = D),
      (l.writeSystemNotifications = P),
      (l.writeOnlineSystemNotifications = N));
  },
  98,
);
