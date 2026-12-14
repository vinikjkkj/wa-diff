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
        r = e.isOffline,
        a = r === void 0 ? !1 : r,
        i = e.meta,
        l = e.pendingOfflineWrites;
      if (!t) return !1;
      var s =
        n != null
          ? n
          : await o(
              "WAWebGroupAgentDeletedChat",
            ).isAgentChangeInDeletedGroupChatForActions(i.chatId, [t]);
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
      var u = [];
      try {
        if (
          (await o(
            "WAWebLidMappingUsernameLearnUtils",
          ).processParsedGroupNotificationForLidMappingAndUsernames({
            notification: i,
            flushImmediately: !a,
          }),
          t.actionType === o("WAWebGroupType").GROUP_ACTIONS.REMOVE &&
            (await o(
              "WAWebMemberLabelGroupRemoveHandler",
            ).handleMemberLabelUpdatesOnGroupParticipantRemoval(i, t)),
          t.actionType ===
            o("WAWebHandleGroupNotificationConst").GROUP_NOTIFICATION_TAG
              .CREATE)
        ) {
          var C,
            k,
            I = babelHelpers.extends({}, t.groupInfo, {
              id: i.chatId,
              isLidAddressingMode: i.isLidAddressingMode,
            }),
            T = E(i, t, I),
            D = await b(I.id),
            N = T == null || (t.isNewGroup === !0 && !D),
            w = N
              ? (C =
                  (k = await o("WAWebGroupsParticipantsApi").getParticipants(
                    i.chatId,
                  )) == null
                    ? void 0
                    : k.participants) != null
                ? C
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
              I.id,
              D,
            )
            .tags("groups");
          var A = await o(
            "WAWebGroupAgentPrivacyNotice",
          ).genGroupAgentNoticeMsgsForCreate({
            meta: i,
            participants: I.participants,
          });
          if (
            (await L(i, I, a, T, t.reason === "invite", A.length > 0),
            o("WALogger")
              .LOG(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "handleGroupCreation done for group id ",
                    "",
                  ])),
                I.id,
              )
              .tags("groups"),
            o(
              "WAWebBotGroupGatingUtils",
            ).isOpenGroupBotParticipantAddEnabled() ||
              o(
                "WAWebBotGroupGatingUtils",
              ).isTEEGroupBotParticipantAddEnabled())
          ) {
            var F = o(
              "WAWebBotUtils",
            ).participantListIncludeOpenOrTeeGroupBotWid(I.participants);
            (F.includeOpenMetabot || F.includeTeeMetabot) &&
              o("WAWebGroupQueryJob").queryAndUpdateGroupMetadataById({
                id: i.chatId,
                actionType: o("WAWebGroupType").GROUP_ACTIONS.ADD,
              });
          }
          var O = await M(i, I, D, T, i.receivedAtMs),
            B = N
              ? await o(
                  "WAWebGroupAgentAddSystemMsgs",
                ).genGroupCreateAgentAddMsgs({
                  meta: i,
                  participants: I.participants,
                  prevParticipantIds: w,
                  reason: t.reason,
                })
              : [];
          u.push.apply(
            u,
            (D
              ? [].concat(O.filter(Boolean), A)
              : [].concat(A, O.filter(Boolean))
            ).concat(B),
          );
        } else if (t.actionType === o("WAWebGroupType").GROUP_ACTIONS.ADD) {
          var W = await o(
              "WAWebHandleGroupNotificationConst",
            ).notAlreadyInGroup(i.chatId, t.participants),
            q = await o(
              "WAWebShouldTriggerQueryGroupInfo",
            ).shouldTriggerQueryGroupInfo({ groupWid: i.chatId, action: t });
          if (
            (q
              ? await o("WAWebGroupQueryJob").queryAndUpdateGroupMetadataById({
                  id: i.chatId,
                  actionType: o("WAWebGroupType").GROUP_ACTIONS.ADD,
                })
              : (await o(
                  "WAWebUpdateDbForGroupActionApi",
                ).updateDBForGroupAction(i, t, a),
                S(i, t)),
            o(
              "WAWebEmailInviteGroupAddNotificationHandler",
            ).notifyEmailInviteAccepted(i.chatId, t),
            W.length || t.reason)
          ) {
            var U = await v({
              meta: i,
              action: t,
              actionShouldBeHiddenFromNonAdmins: !0,
            });
            if (U.length > 0) {
              if (
                (o("WALogger").LOG(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
                      "[system message] eligible participants = ",
                      " - ADD",
                    ])),
                  U.length,
                ),
                u.push.apply(
                  u,
                  await x({
                    action: t,
                    meta: i,
                    newParticipants: W,
                    rowParticipants: U,
                    skipPrivacyNotices: q,
                  }),
                ),
                o(
                  "WAWebBotGroupGatingUtils",
                ).isOpenGroupBotParticipantAddEnabled() ||
                  o(
                    "WAWebBotGroupGatingUtils",
                  ).isTEEGroupBotParticipantAddEnabled())
              ) {
                var V =
                  o("WAWebBotUtils").participantListIncludeOpenOrTeeGroupBotWid(
                    U,
                  );
                !q &&
                  (V.includeOpenMetabot || V.includeTeeMetabot) &&
                  o("WAWebGroupQueryJob").queryAndUpdateGroupMetadataById({
                    id: i.chatId,
                    actionType: o("WAWebGroupType").GROUP_ACTIONS.ADD,
                  });
              }
              if (t.reason === o("WAWebGroupType").ADD_REASON.INVITE) {
                var H = await o(
                  "WAWebApiParticipantStore",
                ).isCurrentUserGroupAdmin(i.chatId.toString());
                if (H)
                  try {
                    var G = await o(
                        "WAWebDBGroupsGroupMetadata",
                      ).getGroupMetadata(i.chatId),
                      z = await o(
                        "WAWebGroupLinkJoinUtils",
                      ).maybeGenerateLinkJoinNotifications(i, G, U);
                    z.forEach(function (e) {
                      u.push(e);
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
              var j = await o(
                "WAWebGroupSystemMsg",
              ).genIntegrityDeleteParentNotificationMsgs(i, t);
              (j.forEach(function (e) {
                u.push(e);
              }),
                await o(
                  "WAWebUpdateDbForGroupActionApi",
                ).updateDBForGroupAction(i, t, a),
                S(i, t));
            } else if (
              t.actionType === o("WAWebGroupType").GROUP_ACTIONS.DESC_ADD ||
              t.actionType === o("WAWebGroupType").GROUP_ACTIONS.DESC_REMOVE
            )
              (u.push(
                await o("WAWebGroupSystemMsg").genDescriptionNotificationMsg(
                  i,
                  t,
                ),
              ),
                await o(
                  "WAWebUpdateDbForGroupActionApi",
                ).updateDBForGroupAction(i, t, a),
                S(i, t));
            else if (
              t.actionType === o("WAWebGroupType").GROUP_ACTIONS.DELETE &&
              t.reason === o("WAWebGroupType").DELETE_REASON.DELETE_PARENT
            ) {
              var K = await o(
                "WAWebGroupSystemMsg",
              ).generateDeleteParentNotificationMessages(i);
              if (K.length === 0) return !1;
              (K.forEach(function (e) {
                u.push(e);
              }),
                await o(
                  "WAWebUpdateDbForGroupActionApi",
                ).updateDBForGroupAction(i, t, a),
                S(i, t));
            } else {
              var Q = !1;
              if (t.actionType === o("WAWebGroupType").GROUP_ACTIONS.REMOVE) {
                var X = await o(
                  "WAWebShouldTriggerQueryGroupInfo",
                ).shouldTriggerQueryGroupInfo({
                  groupWid: i.chatId,
                  action: t,
                  disableForCAGs: !0,
                });
                X &&
                  ((Q = !0),
                  o("WAWebGroupQueryJob").queryAndUpdateGroupMetadataById({
                    id: i.chatId,
                    actionType: o("WAWebGroupType").GROUP_ACTIONS.REMOVE,
                  }));
              }
              if (!Q) {
                var Y = await o(
                  "WAWebHandleGroupNotificationConst",
                ).shouldSkipGenMsg(i, t);
                if (
                  (await o(
                    "WAWebUpdateDbForGroupActionApi",
                  ).updateDBForGroupAction(i, t, a),
                  S(i, t, R(i, t, a)),
                  !Y)
                ) {
                  var J = await o(
                    "WAWebApiParticipantStore",
                  ).isCurrentUserGroupAdmin(i.chatId.toString());
                  if (
                    t.actionType === o("WAWebGroupType").GROUP_ACTIONS.REMOVE
                  ) {
                    var Z = await v({
                      meta: i,
                      action: t,
                      actionShouldBeHiddenFromNonAdmins: !0,
                    });
                    if (
                      Z.length > 0 &&
                      (o("WALogger").LOG(
                        f ||
                          (f = babelHelpers.taggedTemplateLiteralLoose([
                            "[system message] eligible participants = ",
                            " - REMOVE",
                          ])),
                        Z.length,
                      ),
                      u.push.apply(
                        u,
                        await $({
                          action: babelHelpers.extends({}, t, {
                            participants: Z,
                          }),
                          dbIsStale: Q,
                          isAdmin: J,
                          meta: i,
                        }),
                      ),
                      o(
                        "WAWebBotGroupGatingUtils",
                      ).isOpenGroupBotParticipantAddEnabled() ||
                        o(
                          "WAWebBotGroupGatingUtils",
                        ).isTEEGroupBotParticipantAddEnabled())
                    ) {
                      var ee =
                        o(
                          "WAWebBotUtils",
                        ).participantListIncludeOpenOrTeeGroupBotWid(Z);
                      (ee.includeOpenMetabot || ee.includeTeeMetabot) &&
                        o("WAWebGroupQueryJob").queryAndUpdateGroupMetadataById(
                          {
                            id: i.chatId,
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
                    var te = await o(
                      "WAWebGroupSystemMsg",
                    ).genCreatedSubgroupSuggestionNotificationMsg(i, t);
                    te && u.push(te);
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
                    var ne =
                        t.actionType ===
                          o("WAWebGroupType").GROUP_ACTIONS.DEMOTE ||
                        t.actionType ===
                          o("WAWebGroupType").GROUP_ACTIONS.LINKED_GROUP_DEMOTE,
                      re = await v({
                        meta: i,
                        action: t,
                        actionShouldBeHiddenFromNonAdmins: ne,
                      });
                    re.length > 0 &&
                      (o("WALogger").LOG(
                        g ||
                          (g = babelHelpers.taggedTemplateLiteralLoose([
                            "[system message] eligible participants = ",
                            " - actionType = ",
                            "",
                          ])),
                        re.length,
                        t.actionType,
                      ),
                      u.push(
                        await o("WAWebGroupSystemMsg").genGroupNotificationMsg({
                          meta: babelHelpers.extends({}, i, { isAdmin: J }),
                          action: babelHelpers.extends({}, t, {
                            participants: re,
                          }),
                          dbIsStale: Q,
                        }),
                      ));
                  } else if (
                    t.actionType ===
                    o("WAWebGroupType").GROUP_ACTIONS
                      .ALLOW_NON_ADMIN_SUB_GROUP_CREATION
                  ) {
                    var oe = await o(
                      "WAWebGroupSystemMsg",
                    ).genAllowNonAdminSubGroupCreationNotificationMsg(i, t);
                    oe && u.push(oe);
                  } else if (
                    t.actionType ===
                    o("WAWebGroupType").GROUP_ACTIONS.COMMUNITY_OWNER_UPDATE
                  ) {
                    var ae = await o(
                      "WAWebGroupSystemMsg",
                    ).genCommunityOwnerUpdateNotificationMsg(i, t);
                    ae && u.push(ae);
                  } else
                    (o("WALogger").LOG(
                      h ||
                        (h = babelHelpers.taggedTemplateLiteralLoose([
                          "[system message] another action => ",
                          "",
                        ])),
                      t.actionType,
                    ),
                      u.push(
                        await o("WAWebGroupSystemMsg").genGroupNotificationMsg({
                          meta: babelHelpers.extends({}, i, { isAdmin: J }),
                          action: t,
                          dbIsStale: Q,
                        }),
                      ));
                }
              }
            }
        }
        var ie = s ? [] : u.filter(Boolean),
          le = P(ie, a);
        return (
          a && l != null ? l.push(le) : await le,
          t.actionType === o("WAWebGroupType").GROUP_ACTIONS.REMOVE &&
            ie.length > 0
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
