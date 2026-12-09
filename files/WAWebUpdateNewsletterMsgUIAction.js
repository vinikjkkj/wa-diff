__d(
  "WAWebUpdateNewsletterMsgUIAction",
  [
    "WAAckLevel",
    "WAJids",
    "WATimeUtils",
    "WAWebFrontendMsgGetters",
    "WAWebMsgCollection",
    "WAWebMsgDataFromModel",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebNewsletterCollection",
    "WAWebNewsletterDBUtils",
    "WAWebNewsletterMessageDeliveryUpdateAction",
    "WAWebNewsletterPollVotesModelCollection",
    "WAWebNewsletterReactionCollection",
    "WAWebQueryAndUpdateNewslettersMetadataAction",
    "WAWebReactionsMsgAction",
    "WAWebRevokeMsgAction",
    "WAWebUpdateLastAddOnPreviewChatAction",
    "WAWebUserUtils",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    var e = r("requireDeferred")("WAWebNewsletterDeleteChatJob").__setRef(
      "WAWebUpdateNewsletterMsgUIAction",
    );
    async function s(t, n) {
      var a = o("WAJids").toNewsletterJid(n.toJid()),
        i = r("WAWebNewsletterCollection").get(n);
      if (
        (i == null &&
          ((i = await o(
            "WAWebQueryAndUpdateNewslettersMetadataAction",
          ).queryAndUpdateNewsletterMetadataAction(a)),
          i != null && r("WAWebNewsletterCollection").add(i)),
        i == null)
      ) {
        var l = await e.load(),
          s = l.deleteNewsletterChat;
        await s(n);
        return;
      }
      if (t.type === "reaction") return u(t);
      if (t.type === "poll_update")
        return t.subtype === "poll_vote" ? c(t) : void 0;
      if (t.subtype === "admin_revoke") return d(t, n);
      t.type !== o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
        (await o("WAWebMsgCollection").MsgCollection.processMultipleMessages(
          i.id,
          [
            babelHelpers.extends(
              {},
              o("WAWebMsgDataFromModel").msgDataFromMsgModel(t),
              { recvFresh: !0, isNewMsg: !0 },
            ),
          ],
          {},
          "updateNewsletterMessageUI",
          i.msgs,
          !0,
        ));
    }
    async function u(e) {
      var t = o("WAWebMsgCollection").MsgCollection.get(e.reactionParentKey),
        n = e.reactionText;
      if (t != null) {
        var r = t.serverId;
        if (r != null) {
          o("WAWebNewsletterReactionCollection").updateOrCreateMessageReaction({
            parentMsg: t,
            reactionMsg: e,
            reactionCode: n,
          });
          var a = {
            msgKey: e.id.toString(),
            parentMsgKey: o("WAWebNewsletterDBUtils")
              .craftNewsletterMsgKeyFromServerId(r, e.from)
              .toString(),
            senderUserJid: o("WAWebUserUtils").getMeUserOrThrow().toString(),
            reactionText: n,
            timestamp: e.t * 1e3,
            orphan: 0,
            read: !0,
            ack: o("WAAckLevel").ACK.SENT,
          };
          await o(
            "WAWebReactionsMsgAction",
          ).addOrUpdateReactionsModelCollection(a, { allowNotify: !1 });
        }
      }
    }
    function c(e) {
      if (e.pollUpdateParentKey != null) {
        var t = o("WAWebMsgCollection").MsgCollection.get(
          e.pollUpdateParentKey,
        );
        if (!(t == null || e.type !== o("WAWebMsgType").MSG_TYPE.POLL_UPDATE)) {
          var n = e.senderTimestampMs;
          o("WAWebNewsletterPollVotesModelCollection").updateOrCreatePollVote({
            msgKey: e.id,
            parentMsgKey: t.id,
            selectedOptionLocalIds: new Set(e.selectedOptionLocalIds),
            timestamp:
              n != null
                ? o("WATimeUtils").castToMillisTime(n)
                : o("WATimeUtils").castUnixTimeToMillisTime(
                    o("WATimeUtils").castToUnixTime(e.t),
                  ),
          });
        }
      }
    }
    async function d(e, t) {
      var n,
        a =
          (n = r("WAWebNewsletterCollection").get(t)) == null
            ? void 0
            : n.msgs.get(e.protocolMessageKey);
      return a == null
        ? Promise.resolve()
        : (o(
            "WAWebUpdateLastAddOnPreviewChatAction",
          ).deleteModelsForLastAddOnPreview([a.id.toString()]),
          await o(
            "WAWebNewsletterMessageDeliveryUpdateAction",
          ).removeMessageDeliveryUpdates(
            o("WAWebFrontendMsgGetters").getChat(a),
            [a],
          ),
          Promise.resolve(
            o("WAWebRevokeMsgAction").revoke(a, {
              subtype: e.subtype,
              msgKey: e.id,
              sender: o("WAWebMsgGetters").getIsSentByMe(e)
                ? o("WAWebUserUtils").getMeUserOrThrow()
                : e.from,
              revokeTimestamp: e.t,
              viewMode: e.viewMode,
            }),
          ));
    }
    l.updateNewsletterMessageUI = s;
  },
  98,
);
