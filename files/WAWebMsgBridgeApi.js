__d(
  "WAWebMsgBridgeApi",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WATimeUtils",
    "WAWebAck",
    "WAWebAckMsgAction",
    "WAWebBizAgentAction",
    "WAWebBizBotProfileUtils",
    "WAWebBotGenTypingIndicatorMsg",
    "WAWebBotPrimaryFeaturesFrontend",
    "WAWebBotSupportGating",
    "WAWebChatCollection",
    "WAWebChatLoadMessages",
    "WAWebEphemeralSyncResponse",
    "WAWebExternalBetaEvents",
    "WAWebFrontendMsgGetters",
    "WAWebGalaxyDisableCTACollection",
    "WAWebHandleDeferredMessages",
    "WAWebHistorySyncOnDemandAction",
    "WAWebKeepInChatMsgAction",
    "WAWebLinkDeviceAction",
    "WAWebMessageAssociationUIUtils",
    "WAWebMsgCollection",
    "WAWebODS",
    "WAWebPathfinderMessageSent",
    "WAWebReactionsCollection",
    "WAWebResolveBotProfile",
    "WAWebUpdateEditedMessagesAction",
    "WAWebUpdateMessageUIAction",
    "WAWebUpdateMsgAcksAction",
    "WAWebUpdateMusicBlocklistAction",
    "WAWebUpdateReactionMessageUIAction",
    "WAWebUpdateReplyApi",
    "WAWebUserPrefsMeUser",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["msgKey"],
      s,
      u,
      c = r("JSResourceForInteraction")(
        "WAWebSendGroupRootKeyProtocolMsgAction",
      ).__setRef("WAWebMsgBridgeApi"),
      d = {
        processMultipleMessages: function (t) {
          var e = t.chatId,
            n = t.chatMsgsCollection,
            r = t.meta,
            a = t.msgObjs,
            i = t.preserveOrder,
            l = t.processMessagesOrigin;
          return o("WAWebMsgCollection").MsgCollection.processMultipleMessages(
            e,
            a,
            r,
            l,
            n,
            i,
          );
        },
        addInitialBotTypingIndicatorToChat: function (t) {
          var e = t.chatId,
            n = t.msgKey;
          return m(e, n);
        },
        msgCollectionTrigger: function (t) {
          var e = t.name;
          o("WAWebMsgCollection").MsgCollection.trigger(e);
        },
        processKeepInChatMessages: function (t) {
          var e = t.allowNotification,
            n = t.keepInChatMessages;
          return o("WAWebKeepInChatMsgAction").processKeepInChatMessages(n, e);
        },
        updateUnattributedMessages: function (t) {
          var e = t.messageInfo,
            n = t.messages;
          return o("WAWebBizAgentAction").updateUnattributedMessages(e, n);
        },
        processKeepInChatMessage: function (t) {
          var e = t.allowNotification,
            n = t.keepInChatMessage;
          return o("WAWebKeepInChatMsgAction").processKeepInChatMessage(n, {
            allowNotification: e,
          });
        },
        updateEditedMessagesAction: function (t) {
          var e = t.messageEdits;
          return o(
            "WAWebUpdateEditedMessagesAction",
          ).updateEditedMessagesAction(e);
        },
        updateMessageUI: function (t) {
          var e = t.chatId,
            n = t.isOffline,
            r = t.messageOverwriteOption,
            a = t.msg,
            i = t.preserveOrder;
          return o("WAWebUpdateMessageUIAction").updateUI({
            chatId: e,
            isOffline: n,
            messageOverwriteOption: r,
            msg: a,
            preserveOrder: i,
          });
        },
        updateMessagesUI: function (t) {
          var e = t.chatId,
            n = t.isOffline,
            r = t.messageOverwriteOption,
            a = t.msgs,
            i = t.preserveOrder;
          return o("WAWebUpdateMessageUIAction").updateUIForMessages({
            chatId: e,
            isOffline: n,
            messageOverwriteOption: r,
            msgs: a,
            preserveOrder: i,
          });
        },
        updateMsgModelAcks: function (t) {
          var e = t.updates;
          e.forEach(function (e) {
            var t = o("WAWebMsgCollection").MsgCollection.get(e.id);
            t != null &&
              ((e.ack < t.ack && e.ack !== o("WAWebAck").ACK.FAILED) ||
                (t.ack = e.ack));
          });
        },
        logIntegrityDropOutcome: function (t) {
          var e = t.outcome;
          e: {
            if (e === "failed") {
              r("WAWebODS").incr("web.integrity_drop.failed");
              break e;
            }
            if (e === "ignored") {
              r("WAWebODS").incr("web.integrity_drop.ignored");
              break e;
            }
            if (e === "no_message") {
              r("WAWebODS").incr("web.integrity_drop.no_message");
              break e;
            }
            throw Error(
              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                e,
            );
          }
        },
        updateMsgExpiredTimestamps: function (t) {
          var e = t.updates;
          e.forEach(function (e) {
            var t = o("WAWebMsgCollection").MsgCollection.get(e.id);
            t != null && (t.expiredTimestamp = e.expiredTimestamp);
          });
        },
        updateReactionUI: function (t) {
          var e = t.msg,
            n = t.reparsing;
          return o("WAWebUpdateReactionMessageUIAction").updateReactionUI(e, n);
        },
        updateReactionCollection: function (t) {
          var e = t.allowNotifications,
            n = t.msgs,
            r = t.removeReactions;
          return o(
            "WAWebUpdateReactionMessageUIAction",
          ).updateReactionCollection(n, r, { allowNotify: e });
        },
        processOrphanReadReceipts: function (t) {
          var e = t.msgIds;
          return o("WAWebAckMsgAction").processOrphanReadReceipts(e);
        },
        updateMsgPeerAcks: function (t) {
          var e = t.ack,
            n = t.msgKeys,
            r = t.t;
          return o("WAWebUpdateMsgAcksAction").updateMsgPeerAcks(n, e, r);
        },
        updateMsgOtherAcks: function (t) {
          var e = t.ack,
            n = t.msgKeys,
            r = t.t;
          return o("WAWebUpdateMsgAcksAction").updateMsgOtherAcks(n, e, r);
        },
        handleDeferredMessages: function () {
          return r("WAWebHandleDeferredMessages")();
        },
        processEphemeralSyncResponse: function (t) {
          var e = t.msg;
          return o("WAWebEphemeralSyncResponse").processEphemeralSyncResponse(
            e,
          );
        },
        refreshAltLinkingCode: function (t) {
          var e = t.ref;
          return o("WAWebLinkDeviceAction").refreshAltLinkingCode(e);
        },
        forceManualRefresh: function (t) {
          var e = t.ref;
          return o("WAWebLinkDeviceAction").forceManualRefresh(e);
        },
        errorAltLinking: function () {
          return o("WAWebLinkDeviceAction").errorAltLinking();
        },
        primaryHelloReceivedAltLinking: function () {
          return o("WAWebLinkDeviceAction").primaryHelloReceivedAltLinking();
        },
        changeOptInStatusForExternalWebBeta: function () {
          o(
            "WAWebExternalBetaEvents",
          ).WAWebExternalBetaEvents.triggerBetaOptInStatusChanges();
        },
        successHistorySyncOd: function (t) {
          var e = t.chatId;
          return o("WAWebHistorySyncOnDemandAction").successHistorySyncOd(e);
        },
        errorHistorySyncOd: function (t) {
          var e = t.chatId;
          return o("WAWebHistorySyncOnDemandAction").errorHistorySyncOd(e);
        },
        cancelHistorySyncOd: function (t) {
          var e = t.chatId;
          return o("WAWebHistorySyncOnDemandAction").cancelHistorySyncOd(e);
        },
        hasMsgsInCollection: function (t) {
          var e = t.msgKeys;
          return e.map(function (e) {
            return !!o("WAWebMsgCollection").MsgCollection.get(e);
          });
        },
        deleteAssociatedBotCarouselMsgs: function (t) {
          var e = t.msgKeys;
          e.forEach(function (e) {
            var t = o("WAWebMsgCollection").MsgCollection.get(e);
            t && (t.delete(), o("WAWebMsgCollection").MsgCollection.remove(t));
          });
        },
        removePlaceholder: function (t) {
          var e = t.msg;
          return o("WAWebUpdateMessageUIAction").removePlaceholder(e);
        },
        updateReplyCount: function (t) {
          var e = t.replyCountMap;
          return o("WAWebUpdateReplyApi").updateReplyCount(e);
        },
        updateMsgModelHostedBizEncStateMismatchFlagToTrue: function (t) {
          var e = t.msgId,
            n = o("WAWebMsgCollection").MsgCollection.get(e);
          n != null && (n.hostedBizEncStateMismatch = !0);
        },
        updateMsgModelAeaAutomaticUpdate: function (t) {
          var e = t.aeaAutoUpgrade,
            n = t.hostedBizEncStateMismatch,
            r = t.msgId,
            a = o("WAWebMsgCollection").MsgCollection.get(r);
          a != null &&
            ((a.hostedBizEncStateMismatch = n), (a.aeaAutoUpgrade = e));
        },
        updateViewModeForMsgs: function (t) {
          var e = t.msgIdsViewModeMap,
            n = t.showParentsInChat,
            a = [];
          (e.forEach(function (e, t) {
            var n = o("WAWebMsgCollection").MsgCollection.get(t);
            n != null && (n.set({ viewMode: e }), a.push(n));
          }),
            n === !0 &&
              o("WAWebMessageAssociationUIUtils")
                .showParentsOfAttachedMsgsInChat(a)
                .catch(function (e) {
                  o("WALogger")
                    .ERROR(
                      s ||
                        (s = babelHelpers.taggedTemplateLiteralLoose([
                          "updateViewModeForMsgs: showing parents in chat failed",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e))
                    .sendLogs("update-view-mode-show-parents-failed");
                }));
        },
        detachAssociatedMsgsForever: function (t) {
          var e = t.msgIds;
          e.forEach(function (e) {
            var t = o("WAWebMsgCollection").MsgCollection.get(e);
            t != null && t.detachAssociatedMsg();
          });
        },
        addGalaxyDisableCTAMessageId: function (t) {
          var e = t.messageId;
          o(
            "WAWebGalaxyDisableCTACollection",
          ).GalaxyDisableCTACollection.addMessageId(e);
        },
        addGalaxyDisableCTAByAgmId: function (t) {
          var e = t.agmId,
            n = t.chatId;
          o(
            "WAWebGalaxyDisableCTACollection",
          ).GalaxyDisableCTACollection.addByAgmId(e, n);
        },
        hydrateReactionsForMessages: async function (t) {
          var e = t.messageIds;
          await Promise.all(
            e.map(function (e) {
              return o("WAWebReactionsCollection").ReactionsCollection.find(e);
            }),
          );
        },
        updateCrosspostingInfo: function (t) {
          var e,
            n = t.crosspostingInfo,
            r = t.statusMessageId,
            a = o("WAWebMsgCollection").MsgCollection.get(r);
          if (a != null) {
            var i = new Map((e = a.crosspostingInfo) != null ? e : []);
            for (var l of n) {
              var s = l[0],
                u = l[1];
              i.set(s, u);
            }
            a.crosspostingInfo = i;
          }
        },
        updateMusicBlocklist: function (t) {
          var e = t.countryBlocklist,
            n = t.msgKey;
          return o("WAWebUpdateMusicBlocklistAction").updateMusicBlocklist(
            e,
            n,
          );
        },
        updateMusicMsgConsumption: function (n) {
          var t = n.updates;
          t.forEach(function (t) {
            var n,
              r = t.msgKey,
              a = babelHelpers.objectWithoutPropertiesLoose(t, e);
            (n = o("WAWebMsgCollection").MsgCollection.get(r)) == null ||
              n.set(a);
          });
        },
        deleteMessageFromCollectionForSync: async function (t) {
          var e = t.msgKey,
            n = o("WAWebMsgCollection").MsgCollection.get(e);
          if (n) {
            var r = o("WAWebFrontendMsgGetters").getChat(n);
            (r.msgs.length === 1 &&
              (await o("WAWebChatLoadMessages").loadEarlierMsgs({ chat: r })),
              n.delete());
          } else
            o("WALogger").WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "delete_message_for_me_sync: ",
                  " storage+ collection-",
                ])),
              e,
            );
        },
        removeScheduledMsgModelForReveal: function (t) {
          var e = t.msgKey,
            n = o("WAWebMsgCollection").MsgCollection.get(e);
          n != null && n.delete();
        },
        recordPathfinderScheduledMsgSent: function (t) {
          var e = t.send;
          o(
            "WAWebPathfinderMessageSent",
          ).recordPathfinderScheduledMessageSentOnPost(e);
        },
        loadAssociationChildrenIntoCollection: async function (t) {
          var e = t.childMsgKeys,
            n = t.parentMsgKey;
          await o(
            "WAWebMessageAssociationUIUtils",
          ).getAssociatedMessagesByMsgKeys(n, e);
        },
        updateMsgRcat: function (t) {
          var e = t.msgKey,
            n = t.rcat,
            r = o("WAWebMsgCollection").MsgCollection.get(e);
          r != null && (r.rcat = n);
        },
        sendTransientGroupRootKeyMsg: async function (t) {
          var e = await c.load();
          return e.sendTransientGroupRootKeyMsg(t);
        },
        resendTransientGroupRootKeyMsg: async function (t) {
          var e = await c.load();
          return e.resendTransientGroupRootKeyMsg(t);
        },
      };
    async function m(e, t) {
      var n = o("WAWebChatCollection").ChatCollection.get(e);
      if (
        !(
          !n ||
          (!(n != null && n.id.isBot()) &&
            !o("WAWebBizBotProfileUtils").isBizBot3pBusinessProfile(
              n.contact.businessProfile,
            )) ||
          o("WAWebBotSupportGating").isSupportedThirdPartyBot(
            o("WAWebResolveBotProfile").resolveBotSupportInput(e),
            o("WAWebBotPrimaryFeaturesFrontend").getBotPrimaryFeatures(),
          )
        )
      ) {
        if (n.botInitialTypingIndicatorMsgId != null) {
          var r = o("WAWebMsgCollection").MsgCollection.get(
            n.botInitialTypingIndicatorMsgId,
          );
          if (r == null) return;
          r == null || r.delete({ skipUpdatingSortTime: !0 });
        }
        n.set({ botInitialTypingIndicatorMsgId: t }, { silent: !0 });
        var a = {
          id: t,
          t: o("WATimeUtils").unixTime(),
          from: e,
          to: o("WAWebUserPrefsMeUser").getMaybeMePnUser(),
          type: "chat",
          subtype: o("WAWebBotGenTypingIndicatorMsg")
            .BOT_TYPING_PLACEHOLDER_MSG_SUBTYPE,
          body: "",
        };
        o("WAWebMsgCollection").MsgCollection.processMultipleMessages(
          e,
          [babelHelpers.extends({}, a, { recvFresh: !0, isNewMsg: !0 })],
          { add: "after", isHistory: !1 },
          "createChatOnNewMsg",
          null,
          !0,
        );
      }
    }
    l.MsgBridgeApi = d;
  },
  98,
);
