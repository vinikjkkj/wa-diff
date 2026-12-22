__d(
  "WAWebChatBridgeApi",
  [
    "WALogger",
    "WAWebBackendRuntime",
    "WAWebChatCollection",
    "WAWebChatGetExistingBridge",
    "WAWebChatStoreService",
    "WAWebCommentAction",
    "WAWebDBUpdateChatTable",
    "WAWebMmSignalSharingExpirationWindowUtils",
    "WAWebMmSignalSharingGatingUtils",
    "WAWebMsgKey",
    "WAWebMuteCollection",
    "WAWebOutContactUserPrefs",
    "WAWebRemoveDeletedMsgsFromChat",
    "WAWebRestoreChatsAndMessages",
    "WAWebSetTcTokenChatAction",
    "WAWebThreadMetadataUtil",
    "WAWebUpdateLastAddOnPreviewChatAction",
    "WAWebUpdateOfflinePeerReceipts",
    "WAWebUpdateUnreadChatAction",
    "WAWebWamMemoryStat",
    "WAWebWidFactory",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = ["id", "integritySignalsPromise"],
      d = {
        getChat: function (t) {
          var e = t.chatId;
          return o("WAWebChatCollection").ChatCollection.get(e);
        },
        hasChat: function (t) {
          var e = t.chatId;
          return !!o("WAWebChatCollection").ChatCollection.get(e);
        },
        syncTcTokenChat: function (t) {
          return o("WAWebSetTcTokenChatAction").syncTcTokenChat(t);
        },
        isMessageSentToBusiness: function (t) {
          var e = t.msgKey,
            n = o("WAWebChatCollection").ChatCollection.get(
              r("WAWebMsgKey").from(e).remote,
            );
          return (n == null ? void 0 : n.contact.isBusiness) === !0;
        },
        chatCollectionAdd: function (t) {
          var e = t.options,
            n = t.things;
          o("WAWebChatCollection").ChatCollection.add(n, e);
        },
        chatCollectionGadd: function (t) {
          var e = t.chat;
          return o("WAWebChatCollection").ChatCollection.gadd(e);
        },
        chatCollectionTrigger: function (t) {
          var e = t.args,
            n = t.name;
          o("WAWebChatCollection").ChatCollection.trigger(n, e);
        },
        muteCollectionAdd: function (t) {
          var e = t.muteData;
          o("WAWebMuteCollection").MuteCollection.add(
            {
              id: o("WAWebWidFactory").createWid(e.id),
              expiration: e.expiration,
              mentionAllMuteExpiration: e.mentionAllMuteExpiration,
            },
            { merge: !0 },
          );
        },
        updateOfflinePeerReceipt: function (t) {
          var e = t.ackUpdates,
            n = t.chatUpdates;
          o("WAWebUpdateOfflinePeerReceipts").updateOfflinePeerReceipt(n, e);
        },
        chatCollectionUpdate: function (t) {
          var e = t.updates;
          e.forEach(function (e) {
            var t = e.id,
              n = e.integritySignalsPromise,
              r = babelHelpers.objectWithoutPropertiesLoose(e, c),
              a = o("WAWebChatGetExistingBridge").getChatOrNewsletter(t);
            a && (a.set(r), n != null && (a.promises.integritySignals = n));
          });
        },
        updateChatReadStatus: async function (t) {
          var e = t.id,
            n = t.read,
            r = await o("WAWebChatGetExistingBridge").getExisting(e);
          if (r)
            return n
              ? o("WAWebUpdateUnreadChatAction").markSeen(r)
              : o("WAWebUpdateUnreadChatAction").markUnseen(r);
        },
        updateChatUnreadMsgCountAndClearMentions: function (t) {
          var e = t.remote,
            n = o("WAWebChatCollection").ChatCollection.get(e);
          n &&
            (o("WAWebUpdateUnreadChatAction").updateUnreadCountMD(n, 0, !1),
            o("WAWebUpdateUnreadChatAction").clearUnreadMentions(n));
        },
        updateChatLastAddOnPreview: function (t) {
          var e = t.chatMap;
          o(
            "WAWebUpdateLastAddOnPreviewChatAction",
          ).updateModelsForLastAddOnPreview(e);
        },
        updateChatToLatest: function (t) {
          var e = t.chatIdToLatestUpdates;
          o("WAWebCommentAction").updateChatToLatest(e);
        },
        updateChatSortListener: function (n) {
          var t = n.enable;
          (o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[chat][updateChatSortListener] ",
                " sort listener (",
                "): start",
              ])),
            t ? "enable" : "disable",
            o("WAWebWamMemoryStat").roundIntForMetrics(
              o("WAWebChatCollection").ChatCollection.length,
            ),
          ),
            t
              ? o("WAWebChatCollection").ChatCollection.enableSortListener(!0)
              : o("WAWebChatCollection").ChatCollection.disableSortListener(),
            o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[chat][updateChatSortListener] ",
                  " sort listener (",
                  "): done",
                ])),
              t ? "enable" : "disable",
              o("WAWebWamMemoryStat").roundIntForMetrics(
                o("WAWebChatCollection").ChatCollection.length,
              ),
            ));
        },
        resetChatPreviewT: function (t) {
          var e = t.chatIds,
            n = e.length > 0 && r("gkx")("23777");
          (e.forEach(function (e) {
            var t = o("WAWebWidFactory").createWid(e),
              r = o("WAWebChatCollection").ChatCollection.get(t);
            (r == null &&
              n &&
              t.isLid() &&
              (r = o("WAWebChatCollection").ChatCollection.getChatByAccountLid(
                t,
              )),
              r && (r.previewT = void 0));
          }),
            n && o("WAWebChatCollection").ChatCollection.sort());
        },
        updateChatPreviewT: function (t) {
          var e = t.threadMeta;
          (o("WAWebChatCollection").ChatCollection.forEach(function (t) {
            var n = o("WAWebThreadMetadataUtil").getOfflineMetaPreviewForChat({
              chatTimestamp: e,
              chatId: t.id,
              accountLid: t.accountLid,
            });
            n != null && (t.previewT = n);
          }),
            o("WAWebRestoreChatsAndMessages").restoreChatRowsForDisplay(e));
        },
        updateBotInvokeSystemMsgCreated: function (t) {
          var e = t.chatId,
            n = o("WAWebChatCollection").ChatCollection.get(e);
          if (n != null)
            return n.hasCreatedBotInvokeSystemMsg === !0
              ? Promise.resolve()
              : n.updateBotInvokeSystemMsgCreated();
        },
        updateChatLimitSharing: function (t) {
          var e = t.id,
            n = t.limitSharing,
            r = o("WAWebChatCollection").ChatCollection.get(e);
          r && (r.limitSharing = n);
        },
        updateChatAcp2Setting: function (t) {
          var e = t.acp2Setting,
            n = t.id,
            r = o("WAWebChatCollection").ChatCollection.get(n);
          r && (r.acp2Setting = e);
        },
        getChatModelsArray: function () {
          return Promise.resolve(
            [].concat(o("WAWebChatCollection").ChatCollection.getModelsArray()),
          );
        },
        updateMmSignalSharingExpirationWindow: function (t) {
          var e = t.contextInfo,
            n = t.id,
            r = t.msg;
          if (
            o(
              "WAWebMmSignalSharingGatingUtils",
            ).isMmSignalSharingDisclosureEnabled()
          ) {
            var a = o("WAWebChatCollection").ChatCollection.get(n);
            if (a) {
              var i = o(
                "WAWebMmSignalSharingExpirationWindowUtils",
              ).getMmSignalSharingExpirationWindow({
                contextInfo: e,
                mmSignalSharingExpirationWindow:
                  a.mmSignalSharingExpirationWindow,
                msgKey: r.id,
                msgTimeClient:
                  r.clientReceivedTsMillis != null
                    ? Math.round(
                        r.clientReceivedTsMillis /
                          o("WAWebMmSignalSharingExpirationWindowUtils")
                            .MILLIS_PER_SECOND,
                      )
                    : r.t,
                msgTimeServer: r.t,
              });
              ((a.mmSignalSharingExpirationWindow = i),
                (o("WAWebBackendRuntime").isWebDiBackendEnabled()
                  ? o("WAWebBackendRuntime").runtime(
                      o("WAWebChatStoreService").ChatStoreService,
                    ).updateChatTable
                  : o("WAWebDBUpdateChatTable").updateChatTable)(n, {
                  mmSignalSharingExpirationWindow: i,
                }));
            }
          }
        },
        updateChatToneId: function (t) {
          var e = t.id,
            n = t.toneId,
            r = o("WAWebChatCollection").ChatCollection.get(e);
          r && (r.toneId = n);
        },
        resetAiThreadUnreadCounts: function (t) {
          var e = t.chatId,
            n = t.threadIds,
            r = o("WAWebChatCollection").ChatCollection.get(e);
          if (!((r == null ? void 0 : r.aiThreads) == null || n.length === 0))
            for (var a of n) {
              var i,
                l = (i = r.aiThreads) == null ? void 0 : i.get(a);
              l != null && l.set({ unreadCount: 0 });
            }
        },
        updateChatUnreadCount: function (t) {
          var e = t.chatId,
            n = t.unreadCount,
            r = o("WAWebChatCollection").ChatCollection.get(e);
          r != null && r.set({ unreadCount: n });
        },
        bulkUpdateChatCapiCallingPermissionType: function (t) {
          var e = t.updates;
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[capi] bulkUpdateChatCapiCallingPermissionType ",
                " chats",
              ])),
            e.length,
          );
          for (var n of e) {
            var r = n.capiCallingPermissionType,
              a = n.chatId,
              i = o("WAWebChatCollection").ChatCollection.get(a);
            i != null && (i.capiCallingPermissionType = r);
          }
        },
        chatDeleteMessages: function (t) {
          var e = t.chatId,
            n = t.committed,
            r = t.messageIds,
            a = t.removeLoaded,
            i = o("WAWebChatCollection").ChatCollection.get(
              o("WAWebWidFactory").createWid(e),
            );
          i != null &&
            (a === !0
              ? o("WAWebRemoveDeletedMsgsFromChat").removeDeletedMsgsFromChat(
                  i,
                  r,
                  n,
                )
              : i.deleteMessages(r));
        },
        chatDelete: function (t) {
          var e = t.chatId,
            n = o("WAWebChatCollection").ChatCollection.get(
              o("WAWebWidFactory").createWid(e),
            );
          n && n.delete();
        },
        updateChatChangeNumberJids: function (t) {
          var e = t.updates;
          e.forEach(function (e) {
            var t = o("WAWebChatCollection").ChatCollection.get(
              o("WAWebWidFactory").createWid(e.id),
            );
            t &&
              ((t.changeNumberNewJid =
                e.changeNumberNewJid != null
                  ? o("WAWebWidFactory").createWid(e.changeNumberNewJid)
                  : void 0),
              (t.changeNumberOldJid =
                e.changeNumberOldJid != null
                  ? o("WAWebWidFactory").createWid(e.changeNumberOldJid)
                  : void 0),
              t.accountLid != null &&
                o(
                  "WAWebOutContactUserPrefs",
                ).clearDeactivatedStatusRefreshTimestamp(t.accountLid));
          });
        },
      };
    l.ChatBridgeApi = d;
  },
  98,
);
