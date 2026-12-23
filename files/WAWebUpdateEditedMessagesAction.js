__d(
  "WAWebUpdateEditedMessagesAction",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebApiChat",
    "WAWebBotFrontendUtils",
    "WAWebBotGating",
    "WAWebBotTypes",
    "WAWebBotUtils",
    "WAWebChatMessageSearch",
    "WAWebDBProcessEditProtocolMsgs",
    "WAWebFrontendMsgGetters",
    "WAWebGroupUnreadMessageType",
    "WAWebHatchAboutManager",
    "WAWebHatchFrontendGating",
    "WAWebMessageEditEvents",
    "WAWebMsgCollection",
    "WAWebMsgGetters",
    "WAWebMsgInfoCollection",
    "WAWebMsgNotification",
    "WAWebMsgType",
    "WAWebMuteGetters",
    "WAWebNotificationController",
    "WAWebThreadMsgUtils",
    "WAWebUnreadMentionModel",
    "WAWebViewMode.flow",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d;
    function m(e, t) {
      var n = o("WATimeUtils").unixTimeMs();
      e.unreadEditTimestampMs = n;
      var r = o("WAWebThreadMsgUtils").getMsgAiThread(t);
      if (r != null) {
        var a,
          i = (a = e.aiThreads) == null ? void 0 : a.get(r);
        i != null && i.set({ unreadEditTimestampMs: n });
      }
    }
    async function p(t) {
      var n = o("WATimeUtils").unixTimeMs(),
        a = await Promise.all(
          t.map(async function (t) {
            try {
              return babelHelpers.extends({}, await f(t), {
                applyBeganTsMillis: n,
                messageEdit: t,
              });
            } catch (n) {
              return (
                o("WALogger")
                  .ERROR(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[message-edit] failed to apply edit for ",
                        "",
                      ])),
                    t.parentMsg.id.toString(),
                  )
                  .catching(r("getErrorSafe")(n))
                  .sendLogs("update-edited-message-failed"),
                null
              );
            }
          }),
        );
      (o("WAWebMsgCollection").MsgCollection.processEditedMessages(
        t.map(function (e) {
          var t = e.parentMsg;
          return o("WAWebMsgCollection").MsgCollection.get(t.id);
        }),
      ),
        a.forEach(_));
    }
    function _(e) {
      if (e != null)
        try {
          o("WAWebMessageEditEvents").MessageEditEvents.trigger(
            "edit_applied",
            e,
          );
        } catch (t) {
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[message-edit] an applied edit listener failed for ",
                  "",
                ])),
              e.messageEdit.parentMsg.id.toString(),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("message-edit-applied-listener-failed");
        }
    }
    async function f(e) {
      var t = e.editedMsgData,
        n = e.mentionOfMe,
        a = e.parentMsg,
        i = e.protocolMsg,
        l = o("WAWebMsgCollection").MsgCollection.get(a.id);
      if (!l) return { modelUpdatedTsMillis: null, msg: null };
      var s = t.mediaKey !== l.mediaKey;
      (s && (l.thumbnailHQ = ""),
        (o("WAWebBotGating").shouldAnimateAsBotStream(l) ||
          l.botEditType != null) &&
          (t.lastBotEditBodyLength = o(
            "WAWebBotFrontendUtils",
          ).getBotMsgBodyLength(l)));
      var u = new (o("WAWebMsgNotification").WAMsgNotification)({
        msg: l,
      }).buildKey();
      a.type === o("WAWebMsgType").MSG_TYPE.LOADING_MEDIA &&
        t.type !== o("WAWebMsgType").MSG_TYPE.LOADING_MEDIA &&
        (await l.registerAndPrepMedia(t));
      var c = g(l, t.viewMode);
      l.set(t);
      var d = o("WATimeUtils").unixTimeMs();
      h(c);
      var m = t.unifiedResponse;
      if (
        o("WAWebHatchFrontendGating").isHatchIntegrationEnabled() &&
        o("WAWebBotUtils").isHatchBot(a.id.remote) &&
        m != null
      ) {
        var p = a.id.remote.toString();
        t.botEditType === o("WAWebBotTypes").BotMsgEditType.FIRST ||
        t.botEditType === o("WAWebBotTypes").BotMsgEditType.INNER
          ? r("WAWebHatchAboutManager").feedUnifiedResponse(p, m)
          : t.botEditType === o("WAWebBotTypes").BotMsgEditType.LAST &&
            r("WAWebHatchAboutManager").clearAboutText(p);
      }
      var _ = o("WAWebFrontendMsgGetters").getMaybeChat(l);
      (_ != null &&
        (o("WAWebChatMessageSearch").clearFtsCache(_),
        y(l, _, u, n),
        C({ chat: _, mentionOfMe: n, msg: l, protocolMsg: i })),
        l.clearRawLinks(),
        l.clearRawPhoneNumbers());
      var f = o("WAWebMsgCollection").MsgCollection.get(i.id);
      return (
        f && f.type === o("WAWebMsgType").MSG_TYPE.CIPHERTEXT && f.delete(),
        o("WAWebMsgInfoCollection").MsgInfoCollection.remove(l.id),
        { modelUpdatedTsMillis: d, msg: l }
      );
    }
    function g(e, t) {
      var n = o("WAWebFrontendMsgGetters").getMaybeChat(e);
      return n == null || t !== o("WAWebViewMode.flow").ViewModeType.HIDDEN
        ? null
        : {
            chat: n,
            isActiveUnread: n.isActiveUnreadMsg(e),
            isUnread: n.isUnreadMsg(e),
          };
    }
    function h(e) {
      if (e != null) {
        var t = e.chat,
          n = e.isActiveUnread,
          a = e.isUnread;
        (a &&
          ((t.unreadCount = Math.max(t.unreadCount - 1, 0)),
          o("WAWebApiChat")
            .reduceChatUnreadCount(t.id.toString(), 1, !1)
            .catch(function (e) {
              o("WALogger")
                .ERROR(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[message-edit] failed to reduce unread count for hidden msg",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("update-edited-message-hidden-unread-failed");
            })),
          n && (t.activeUnreadCount = Math.max(t.activeUnreadCount - 1, 0)));
      }
    }
    function y(e, t, n, a) {
      var i = o(
          "WAWebNotificationController",
        ).WANotificationController.getNotification(n),
        l = new (o("WAWebMsgNotification").WAMsgNotification)({ msg: e });
      if (i && o("WAWebMsgGetters").getIsMetaBotResponse(e)) {
        e.botEditType === o("WAWebBotTypes").BotMsgEditType.LAST &&
          o(
            "WAWebNotificationController",
          ).WANotificationController.triggerNotification(l);
        return;
      }
      if (
        (i &&
          o("WAWebNotificationController")
            .WANotificationController.triggerNotification(l)
            .catch(function (e) {
              o("WALogger")
                .ERROR(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "[message-edit] failed to trigger notification for edited msg",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("update-edited-message-notification-failed");
            }),
        o("WAWebMuteGetters").getIsMuted(t.mute) && a != null)
      )
        switch (a) {
          case o("WAWebDBProcessEditProtocolMsgs").EditedMentionOfMe.Added:
            t.isUnreadMsg(e) &&
              o("WAWebNotificationController")
                .WANotificationController.triggerNotification(l)
                .catch(function (e) {
                  o("WALogger")
                    .ERROR(
                      d ||
                        (d = babelHelpers.taggedTemplateLiteralLoose([
                          "[message-edit] failed to trigger notification for added mention of me",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e))
                    .sendLogs(
                      "update-edited-message-mention-notification-failed",
                    );
                });
            break;
          case o("WAWebDBProcessEditProtocolMsgs").EditedMentionOfMe.Removed:
            i == null || i.closeBanner();
            break;
        }
    }
    function C(e) {
      var t = e.chat,
        n = e.mentionOfMe,
        r = e.msg,
        a = e.protocolMsg;
      (o("WAWebMsgGetters").getIsSentByMe(a) || m(t, r),
        n != null && b(t, r, n));
    }
    function b(e, t, n) {
      switch (n) {
        case o("WAWebDBProcessEditProtocolMsgs").EditedMentionOfMe.Added:
          if (e.isUnreadMsg(t)) {
            var a = new (r("WAWebUnreadMentionModel"))({
              id: t.id,
              timestamp: t.latestEditSenderTimestampMs,
            });
            e.unreadMentionMetadata.addUnreadMentions(
              [a],
              o("WAWebGroupUnreadMessageType").UnreadMessageType.NEW_MESSAGE,
            );
          }
          break;
        case o("WAWebDBProcessEditProtocolMsgs").EditedMentionOfMe.Removed:
          e.unreadMentionMetadata.removeUnreadMentions(t.id.toString());
          break;
      }
    }
    l.updateEditedMessagesAction = p;
  },
  98,
);
