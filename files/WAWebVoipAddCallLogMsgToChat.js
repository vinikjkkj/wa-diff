__d(
  "WAWebVoipAddCallLogMsgToChat",
  [
    "WALogger",
    "WAWebChatCollection",
    "WAWebChatLoadMessages",
    "WAWebCmd",
    "WAWebDBMessageUtils",
    "WAWebDBMsgUtils",
    "WAWebEventsWaitForBbEvent",
    "WAWebFindChatAction",
    "WAWebHandleSingleMsgWorkerCompatible",
    "WAWebMsgCollection",
    "WAWebSchemaMessage",
    "WAWebSendMsgChatAction",
    "WAWebVoipCallLogMessageTarget",
    "WAWebVoipEnsureCallLogChatRow",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t, n, a) {
      var i = await o("WAWebFindChatAction").findOrCreateLatestChat(
          t,
          "voipCallLog",
          {
            buildFirstIncomingMsg: function (t) {
              return o("WAWebVoipCallLogMessageTarget").withCallLogChatId(n, t);
            },
          },
        ),
        l = i.chat,
        s = await o("WAWebVoipEnsureCallLogChatRow").ensureCallLogChatRow(
          l,
          o("WAWebVoipCallLogMessageTarget").withCallLogChatId(n, l.id),
        ),
        c = o("WAWebMsgCollection").MsgCollection.add(
          babelHelpers.extends({}, s),
        )[0];
      if (c == null) return null;
      var p = async function (t) {
        return (
          await o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg({
            chatId: l.id,
            newMsg: s,
            handleSingleMsgOrigin: "voipNotification",
            messageOverwriteOption: a,
            skipUI: t,
          }),
          { msg: c }
        );
      };
      if (!u(l)) return o("WAWebSendMsgChatAction").addMsgToChat(l, p(!1));
      var _ = (await o("WAWebDBMsgUtils").getMsgByMsgKey(c.id)) == null;
      return (
        await p(!0),
        (c.isNewlyStored = _),
        (l.createdLocally = !1),
        u(l)
          ? (d(l, c).catch(function (t) {
              o("WALogger")
                .ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[voip] call log not shown after the restore for callId=",
                      "",
                    ])),
                  c.id.id,
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("voip-call-log-restore-show-fail");
            }),
            c)
          : m(l, c)
      );
    }
    function u(e) {
      return (o("WAWebCmd").Cmd.isMainStreamReadyMd &&
        !e.pendingInitialLoading) ||
        r("justknobx")._("9098")
        ? !1
        : c(e);
    }
    function c(e) {
      var t = e.msgs.msgLoadState,
        n = t.isLoadingEarlierMsgs,
        r = t.isLoadingRecentMsgs,
        o = t.noEarlierMsgs;
      return e.msgs.length === 0 && !o && !n && !r;
    }
    async function d(e, t) {
      if (
        (o("WAWebCmd").Cmd.isMainStreamReadyMd ||
          (await r("WAWebEventsWaitForBbEvent")(
            o("WAWebCmd").Cmd,
            "main_stream_mode_ready_from_bridge",
          )),
        e.pendingInitialLoading &&
          (await r("WAWebEventsWaitForBbEvent")(
            e,
            "change:pendingInitialLoading",
            function () {
              return !e.pendingInitialLoading;
            },
          )),
        !(
          o("WAWebChatCollection").ChatCollection.get(e.id) !== e ||
          e.msgs.get(t.id) != null
        ))
      ) {
        if (c(e)) {
          var n = e.lastReceivedKey;
          if (
            (await o("WAWebChatLoadMessages").loadEarlierMsgs({ chat: e }),
            e.msgs.get(t.id) != null)
          ) {
            await p(e, t, n);
            return;
          }
        }
        await m(e, t);
      }
    }
    async function m(e, t) {
      var n = e.msgs.head();
      if (n != null && n !== t && (await _(t.id, n.id))) return t;
      var r = e.lastReceivedKey,
        a = await o("WAWebSendMsgChatAction").addMsgToChat(
          e,
          Promise.resolve({ msg: t }),
        );
      return (await p(e, t, r), a);
    }
    async function p(e, t, n) {
      (n != null && !(await _(n, t.id))) ||
        (e.lastReceivedKey === n && (e.lastReceivedKey = t.id));
    }
    async function _(e, t) {
      var n = await Promise.all([
          o("WAWebSchemaMessage").getMessageTable().get(e.toString(), !1),
          o("WAWebSchemaMessage").getMessageTable().get(t.toString(), !1),
        ]),
        r = n[0],
        a = n[1],
        i = r == null ? void 0 : r.internalId,
        l = a == null ? void 0 : a.internalId;
      return i == null || l == null
        ? !1
        : o("WAWebDBMessageUtils").getInChatMsgId(i) <
            o("WAWebDBMessageUtils").getInChatMsgId(l);
    }
    l.addVoipCallLogMsgToChat = s;
  },
  98,
);
