__d(
  "WAWebHandleNewMsgAction",
  [
    "WAFilteredCatch",
    "WALogger",
    "WATimeUtils",
    "WAWebAfterReadUtils",
    "WAWebApiChat",
    "WAWebBackendErrors",
    "WAWebBackendRuntime",
    "WAWebBeyondPhoneNumberGatingUtils",
    "WAWebBizAiHandoffRemoval",
    "WAWebBizBroadcastProHiddenChatClassifier",
    "WAWebBotGenTypingIndicatorMsg",
    "WAWebCTWAGatingUtils",
    "WAWebChangePresenceHandlerAction",
    "WAWebChatEphemerality",
    "WAWebChatGetters",
    "WAWebChatLoadMessages",
    "WAWebChatStoreService",
    "WAWebChatTrust",
    "WAWebChatTrustReason",
    "WAWebChatViewMode.flow",
    "WAWebCmd",
    "WAWebCollectionConstants",
    "WAWebCommonCTWAConsumerTransparency",
    "WAWebCommonCTWADataSharing",
    "WAWebCommonCTWALogging",
    "WAWebCommonMsgUtils",
    "WAWebConversionTupleCollection",
    "WAWebCtwaConversationDepthUtils",
    "WAWebDBUpdateChatTable",
    "WAWebEnvironment",
    "WAWebFrontendMsgGetters",
    "WAWebGroupMetadataCollection",
    "WAWebGroupUnreadMessageType",
    "WAWebHandleMsgReceiptCommon",
    "WAWebInvisiblePlaceholderViewModeProcessor",
    "WAWebLidMigrationLogging",
    "WAWebMmSignalSharingConversionTokenUtils",
    "WAWebMmSignalSharingLoggingEvents",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebNewsletterCommonGatingUtils",
    "WAWebNoop",
    "WAWebPaymentReminderLoggerLazy",
    "WAWebRichOrderStatusLogger",
    "WAWebSchemaChat",
    "WAWebSendNotSpamAction",
    "WAWebSetArchiveChatActionUtils",
    "WAWebSmb3pdAggregatedConversionSignalAction",
    "WAWebUnreadMentionModel",
    "WAWebUserPrefsMeUser",
    "WAWebUserUtils",
    "WAWebViewMode.flow",
    "WAWebViewModeUtils",
    "WAWebWamEnumCtwaDirectionFrom",
    "WAWebWamEnumWebcQueryTriggerType",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f, g, h, y;
    function C() {
      return !o("WAWebCmd").Cmd.isOfflineDeliveryEnd;
    }
    var b = !1;
    function v(t, n) {
      var r, a;
      if (!o("WAWebMsgGetters").getIsSentByMe(n)) {
        var i = o("WAWebChatEphemerality").getAfterReadDurationForChat(t),
          l = o("WAWebChatEphemerality").getEphemeralSetting(t);
        if (!(i == null && l == null)) {
          var s =
              (r = o("WAWebMsgGetters").getAfterReadDuration(n)) != null
                ? r
                : null,
            u =
              (a = o("WAWebMsgGetters").getEphemeralDuration(n)) != null
                ? a
                : null;
          (s === i && u === l) ||
            o("WALogger")
              .LOG(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[after-read][diag] incoming msg ephemerality differs from chat setting: chatId=",
                    " group=",
                    " type=",
                    " msgAfterReadDuration=",
                    " chatAfterReadDuration=",
                    " msgEphemeralDuration=",
                    " chatEphemeralDuration=",
                    " afterReadEnabled=",
                    "",
                  ])),
                t.id.toLogString(),
                o("WAWebChatGetters").getIsGroup(t),
                n.type,
                s != null ? s : "none",
                i != null ? i : "none",
                u != null ? u : "none",
                l != null ? l : "none",
                o("WAWebAfterReadUtils").isAfterReadEnabled(),
              )
              .tags("after-read");
        }
      }
    }
    function S(e, t) {
      if (
        (o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "handleNewMsgForChat chatId: ",
              " type: ",
              ", sub type: ",
              "",
            ])),
          e.id.toLogString(),
          t.type,
          t.subtype,
        ),
        v(e, t),
        (o("WAWebChatGetters").getIsNewsletter(e) &&
          !o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled()) ||
          !t)
      )
        return Promise.resolve();
      var n = Promise.resolve();
      if (
        (L(t) &&
          !o("WAWebChatTrust").hasRecordedTrust(e) &&
          !o("WAWebChatGetters").getIsNewsletter(e) &&
          (n = r("WAWebSendNotSpamAction")(
            e,
            o("WAWebChatTrustReason").ChatTrustReason.UserSent,
          )),
        o("WAWebFrontendMsgGetters").getEventType(t) ===
          o("WAWebCommonMsgUtils").EventType.IGNORE)
      )
        return Promise.resolve();
      var a = !1,
        i = !1;
      return n
        .then(async function () {
          var n = {},
            l = o("WAWebBizAiHandoffRemoval").computeHandoffRemovalExpiry(e);
          (l !== void 0 && (n.aiHandoffRemovalExpiry = l),
            e.promises.updateSortTime &&
              e.promises.updateSortTime.abortController.abort(),
            o("WAWebMsgGetters").getIsSentByMeFromWeb(t) &&
              e.archive &&
              o("WAWebSetArchiveChatActionUtils").shouldUnarchiveChat(e.id) &&
              (n.archive = !1),
            e.promises.setArchive &&
              e.promises.setArchive.abortController.abort(),
            !o("WAWebChatGetters").getIsNewsletter(e) &&
              t.subtype !==
                o("WAWebBotGenTypingIndicatorMsg")
                  .BOT_TYPING_PLACEHOLDER_MSG_SUBTYPE &&
              (o("WAWebMsgGetters").getIsSentByMe(t)
                ? (e.markedUnread = !1)
                : r("WAWebChangePresenceHandlerAction")(
                    { id: e.id, participant: t.author, type: "idle" },
                    !1,
                  )),
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "handleNewMsgForChat: before updating chat table ",
                  "",
                ])),
              e.id.toLogString(),
            ));
          try {
            await (
              o("WAWebBackendRuntime").isWebDiBackendEnabled()
                ? o("WAWebBackendRuntime").runtime(
                    o("WAWebChatStoreService").ChatStoreService,
                  ).updateChatTable
                : o("WAWebDBUpdateChatTable").updateChatTable
            )(e.id, n);
          } catch (t) {
            var s = await o("WAWebSchemaChat")
                .getChatTable()
                .get(e.id.toString()),
              f = s != null;
            throw (
              o("WALogger")
                .ERROR(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "handleNewMsgForChat: update chat table failed id=",
                      " exists=",
                      "",
                    ])),
                  e.id.toLogString(),
                  f,
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("handle-new-msg-cannot-update-chat"),
              t
            );
          }
          var g = babelHelpers.extends({}, n);
          try {
            var h;
            if (
              C() &&
              (o("WAWebViewModeUtils").isViewModeVisibleInSurface(
                o("WAWebViewMode.flow").ViewModeSurface.CHAT,
                t.viewMode,
              ) ||
                ((h = o("WAWebInvisiblePlaceholderViewModeProcessor")
                  .InvisiblePlaceholderViewModeProcessor
                  .compatibleMessageTypes) != null &&
                  h.includes(t.type)) ||
                o(
                  "WAWebViewModeUtils",
                ).isOfflineResumeCallLogPlaceholderViewMode(t.viewMode))
            ) {
              o("WALogger").LOG(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "handleNewMsgForChat: updating UI immediatelly ",
                    "",
                  ])),
                e.id.toLogString(),
              );
              var y =
                e.chatViewMode !==
                  o("WAWebChatViewMode.flow").ChatViewModeType
                    .ONLY_MARKETING_FROM_SELF &&
                o(
                  "WAWebBizBroadcastProHiddenChatClassifier",
                ).isBizBroadcastProMarketingPeerCopy(t, e.id);
              (y || ((g.t = t.t), (i = !0)),
                (o("WAWebFrontendMsgGetters").getEventType(t) ===
                  o("WAWebCommonMsgUtils").EventType.AMBIENT ||
                  o("WAWebFrontendMsgGetters").getEventType(t) ===
                    o("WAWebCommonMsgUtils").EventType.DEFAULT) &&
                  !t.id.fromMe &&
                  t.read !== !0 &&
                  (o(
                    "WAWebViewModeUtils",
                  ).isOfflineResumeCallLogPlaceholderViewMode(t.viewMode)
                    ? (e.set({ unreadCount: e.unreadCount + 1 || 1 }),
                      e.activeUnreadCount > 0 &&
                        e.set({ activeUnreadCount: e.activeUnreadCount + 1 }))
                    : (a = !0)));
            } else {
              var v = await o("WAWebApiChat").getChatMeta(e.id),
                S = v.timestamp,
                R = v.unreadCount;
              ((g.unreadCount = R),
                (g.t = S),
                e.activeUnreadCount > 0 &&
                  (g.activeUnreadCount =
                    e.activeUnreadCount +
                    Number(
                      o("WAWebViewModeUtils").isViewModeVisibleInSurface(
                        o("WAWebViewMode.flow").ViewModeSurface.CHAT,
                        t.viewMode,
                      ),
                    )));
            }
            g.unreadDividerOffset = 0;
          } catch (t) {
            var L = r("getErrorSafe")(t);
            if (
              (o("WALogger")
                .ERROR(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "onNewMsg: chat table metadata not found id=",
                      "",
                    ])),
                  e.id.toLogString(),
                )
                .catching(L),
              !b)
            ) {
              var E, k;
              b = !0;
              var I = await o("WAWebSchemaChat")
                  .getChatTable()
                  .get(e.id.toString()),
                T = e.accountLid
                  ? await o("WAWebSchemaChat")
                      .getChatTable()
                      .get((E = e.accountLid) == null ? void 0 : E.toString())
                  : null;
              o("WAWebLidMigrationLogging").logLidMetadata();
              var D = I != null,
                x = T != null;
              (o("WALogger")
                .LOG(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
                      "onNewMsg err chatId=",
                      " lid=",
                      " byId=",
                      " byLid=",
                      "",
                    ])),
                  e.id.toLogString(),
                  (k = e.accountLid) == null ? void 0 : k.toLogString(),
                  D,
                  x,
                )
                .tags("missing-lid"),
                o("WALogger")
                  .ERROR(
                    _ ||
                      (_ = babelHelpers.taggedTemplateLiteralLoose([
                        "onNewMsg: chat table metadata not found id=",
                        "",
                      ])),
                    e.id.toLogString(),
                  )
                  .catching(L)
                  .sendLogs(
                    "onNewMsg: unable to find metadata from chat table",
                  ));
            }
          }
          return g;
        })
        .then(async function (n) {
          (E(e, n, i),
            a &&
              ((n.unreadCount = e.unreadCount + 1 || 1),
              e.activeUnreadCount > 0 &&
                (n.activeUnreadCount = e.activeUnreadCount + 1)),
            e.set(n),
            n.aiHandoffRemovalExpiry !== void 0 &&
              o("WAWebBizAiHandoffRemoval").armHandoffRemovalEvictionTimer(e),
            t.ctwaContext != null &&
              (o(
                "WAWebCommonCTWAConsumerTransparency",
              ).handleConsumerTransparencyForNewMsg({
                chat: e,
                conversionData: t.ctwaContext.conversionData,
                conversionSource: t.ctwaContext.conversionSource,
                ctwaSignals: t.ctwaContext.ctwaSignals,
                fromMe: t.id.fromMe,
              }),
              o(
                "WAWebCommonCTWALogging",
              ).maybeSetCtwaMessageReceivedInUserPreferenceStore(t)));
          var l = t.ctwaContext;
          if (
            l != null &&
            !(
              t.type ===
                o("WAWebMsgType").MSG_TYPE.AUTOMATED_GREETING_MESSAGE &&
              o("WAWebCTWAGatingUtils").isCtwaConversionCreationSkipAgmEnabled()
            )
          ) {
            var s = l.conversionData,
              u = l.conversionDelaySeconds,
              c = l.conversionSource,
              d = l.ctwaSignals,
              m = l.sourceId,
              p =
                u != null &&
                u > 0 &&
                o(
                  "WAWebCTWAGatingUtils",
                ).isCtwaConversionCreationFromDelayEnabled()
                  ? u
                  : 0;
            r("WAWebConversionTupleCollection").add(
              {
                conversionSource: c,
                conversionData: s,
                ctwaSignals: d,
                sourceId: m,
                id: e.id,
                timestamp: o("WATimeUtils").unixTime() - p,
                fromMe: t.id.fromMe,
              },
              { merge: !0 },
            );
          }
          o("WAWebCtwaConversationDepthUtils").isCtwaConversationCounterMsgType(
            t.type,
          ) &&
            o("WAWebCommonCTWADataSharing").getReceivedCTWAEligibilityFromChat(
              e,
            ) &&
            queueMicrotask(function () {
              (o(
                "WAWebCtwaConversationDepthUtils",
              ).advanceCtwaConversationCounters(e, t.id.fromMe),
                !(t.id.fromMe && t.isSmbAutomated === !0) &&
                  o(
                    "WAWebSmb3pdAggregatedConversionSignalAction",
                  ).log3pdAggregatedConversionSignal(
                    e,
                    "message",
                    "message",
                    t.id.fromMe
                      ? o("WAWebWamEnumCtwaDirectionFrom").CTWA_DIRECTION_FROM
                          .BUSINESS
                      : o("WAWebWamEnumCtwaDirectionFrom").CTWA_DIRECTION_FROM
                          .CUSTOMER,
                  ));
            });
          var _ = o("WAWebUserPrefsMeUser").getMaybeMePnUser(),
            b = o("WAWebUserUtils").getMeLidUserOrThrow();
          if (R(t)) {
            var v =
              _ != null &&
              !o(
                "WAWebBeyondPhoneNumberGatingUtils",
              ).removePnDependenciesEnabled()
                ? _
                : b;
            r("WAWebGroupMetadataCollection").trigger(
              "group_participant_change_" + v.toString(),
              { gid: e.id },
            );
          }
          if (o("WAWebMsgGetters").getIsSentByMe(t)) {
            if (e.unreadCount > 0 || e.markedUnread) {
              var T,
                D,
                x = e.id.toString() === t.id.remote.toString();
              o("WALogger").LOG(
                y ||
                  (y = babelHelpers.taggedTemplateLiteralLoose([
                    "selfmsg-unread: chat=",
                    " chatIsLid=",
                    " msgRemote=",
                    " msgIsLid=",
                    " sameKey=",
                    " unreadCount=",
                    " activeUnread=",
                    " markedUnread=",
                    " accountLid=",
                    "",
                  ])),
                e.id.toLogString(),
                e.id.isLid(),
                t.id.remote.toLogString(),
                t.id.remote.isLid(),
                x,
                e.unreadCount,
                e.activeUnreadCount,
                e.markedUnread,
                (T = (D = e.accountLid) == null ? void 0 : D.toLogString()) !=
                  null
                  ? T
                  : "none",
              );
            }
            e.activeUnreadCount > 0 &&
              ((e.activeUnreadCount = 0), (e.markedUnread = !1));
          } else {
            switch (o("WAWebFrontendMsgGetters").getEventType(t)) {
              case o("WAWebCommonMsgUtils").EventType.DEFAULT:
              case o("WAWebCommonMsgUtils").EventType.AMBIENT:
                (o("WAWebFrontendMsgGetters").getEventType(t) ===
                  o("WAWebCommonMsgUtils").EventType.DEFAULT &&
                  o("WAWebCmd").Cmd.alertNewMsg(t),
                  e.msgs.length <
                    o("WAWebCollectionConstants").MSG_PRELOAD_THRESHOLD &&
                    !o("WAWebChatGetters").getIsNewsletter(e) &&
                    o("WAWebChatLoadMessages")
                      .loadEarlierMsgs({
                        chat: e,
                        trigger: o("WAWebWamEnumWebcQueryTriggerType")
                          .WEBC_QUERY_TRIGGER_TYPE.NEW_MESSAGE_PREFETCH,
                      })
                      .catch(
                        o("WAFilteredCatch").filteredCatch(
                          o("WAWebBackendErrors").E404,
                          r("WAWebNoop"),
                        ),
                      )
                      .catch(function (e) {
                        o("WALogger").LOG(
                          f ||
                            (f = babelHelpers.taggedTemplateLiteralLoose(
                              [
                                `chat:onNewMsg failed
`,
                                "",
                              ],
                              ["chat:onNewMsg failed\\n", ""],
                            )),
                          String(e),
                        );
                      }));
                break;
              case o("WAWebCommonMsgUtils").EventType.NOTEWORTHY:
                ((t.type === o("WAWebMsgType").MSG_TYPE.CALL_LOG &&
                  !r("WAWebEnvironment").isWindows) ||
                  t.subtype === "sender_invite") &&
                  o("WAWebCmd").Cmd.alertNewMsg(t);
                break;
              case o("WAWebCommonMsgUtils").EventType.SIGNIFICANT: {
                if (
                  t.type === "gp2" &&
                  t.subtype === "add" &&
                  o("WAWebUserUtils").isMeAccount(t.recipients[0]) &&
                  !e.contact.name
                )
                  return;
                o("WAWebCmd").Cmd.alertNewMsg(t);
                var S =
                  _ != null &&
                  !o(
                    "WAWebBeyondPhoneNumberGatingUtils",
                  ).removePnDependenciesEnabled()
                    ? _
                    : b;
                r("WAWebGroupMetadataCollection").trigger(
                  "group_participant_change_" + S.toString(),
                  { gid: e.id },
                );
                break;
              }
              default:
                break;
            }
            var L = t.mediaData;
            if (
              (L &&
                (L.type === "image" || L.type === "video") &&
                o("WAWebCmd").Cmd.newMediaMsg(t),
              n.unreadCount != null &&
                n.unreadCount > 0 &&
                !C() &&
                o("WAWebHandleMsgReceiptCommon")
                  .processOrphanPeerReceipt(t.id)
                  .catch(function (e) {
                    o("WALogger")
                      .ERROR(
                        g ||
                          (g = babelHelpers.taggedTemplateLiteralLoose([
                            "[handleNewMsgForChat] processOrphanPeerReceipt failed for ",
                            "",
                          ])),
                        t.id,
                      )
                      .catching(r("getErrorSafe")(e))
                      .sendLogs("orphan-peer-receipt-process-failed");
                  }),
              o("WAWebMsgGetters").getIsImportantMessage(t) && t.read !== !0)
            ) {
              var k = new (r("WAWebUnreadMentionModel"))({
                id: t.id.toString(),
                timestamp: t.t,
              });
              if (
                (e.unreadMentionMetadata.addUnreadMentions(
                  k,
                  o("WAWebGroupUnreadMessageType").UnreadMessageType
                    .NEW_MESSAGE,
                ),
                e.archiveAtMentionViewedInDrawer)
              ) {
                var I = new Map();
                (I.set(e.id.toString(), !1),
                  o("WALogger").LOG(
                    h ||
                      (h = babelHelpers.taggedTemplateLiteralLoose([
                        "handleNewMsgForChat: will mark chat for archive",
                      ])),
                  ),
                  await o("WAWebApiChat").updateChatArchiveDrawer(I),
                  (e.archiveAtMentionViewedInDrawer = !1));
              }
            }
          }
          (o(
            "WAWebMmSignalSharingLoggingEvents",
          ).logMmSignalSharingNewMessageEvent({
            chat: e,
            newMsg: t,
            isLatestConversionToken: o(
              "WAWebMmSignalSharingConversionTokenUtils",
            ).isLatestMmConversionToken(e),
          }),
            o("WAWebPaymentReminderLoggerLazy").logPaymentReminderInteraction(
              t,
              o("WAWebPaymentReminderLoggerLazy").PaymentReminderActionType
                .MESSAGE_RECEIVE,
            ),
            o("WAWebRichOrderStatusLogger").logRichOrderStatusInconsistencies(
              t,
            ));
        });
    }
    function R(e) {
      return (
        (e.type === "gp2" && (e.subtype === "add" || e.subtype === "create")) ||
        o("WAWebMsgGetters").getIsMeAddedToCommunityByOther(e)
      );
    }
    function L(e) {
      return (
        o("WAWebMsgGetters").getIsSentByMe(e) &&
        o("WAWebChatTrust").isUserSendForChatTrust(e)
      );
    }
    function E(e, t, n) {
      var r,
        o = t.t;
      if (o == null || Number.isNaN(o)) {
        delete t.t;
        return;
      }
      n && ((r = e.t) != null ? r : 0) > o && delete t.t;
    }
    l.handleNewMsgForChat = S;
  },
  98,
);
