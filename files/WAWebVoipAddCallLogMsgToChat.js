__d(
  "WAWebVoipAddCallLogMsgToChat",
  [
    "WALogger",
    "WAWebChatCollection",
    "WAWebChatLoadMessages",
    "WAWebCmd",
    "WAWebDBMessageUtils",
    "WAWebDBMsgUtils",
    "WAWebDBProcessMessage",
    "WAWebEventsWaitForBbEvent",
    "WAWebFindChatAction",
    "WAWebHandleSingleMsgWorkerCompatible",
    "WAWebMsgCollection",
    "WAWebMsgModel",
    "WAWebSchemaMessage",
    "WAWebSendMsgChatAction",
    "WAWebViewMode.flow",
    "WAWebVoipCallLogMessageTarget",
    "WAWebVoipEnsureCallLogChatRow",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t, n, a) {
      var i = a === void 0 ? {} : a,
        l = i.messageOverwriteOption,
        s = i.preserveStoredPosition,
        d = s === void 0 ? !1 : s;
      if (d) return u(n);
      var _ = await o("WAWebFindChatAction").findOrCreateLatestChat(
          t,
          "voipCallLog",
          {
            buildFirstIncomingMsg: function (t) {
              return o("WAWebVoipCallLogMessageTarget").withCallLogChatId(n, t);
            },
          },
        ),
        f = _.chat,
        g = await o("WAWebVoipEnsureCallLogChatRow").ensureCallLogChatRow(
          f,
          o("WAWebVoipCallLogMessageTarget").withCallLogChatId(n, f.id),
        ),
        h = o("WAWebMsgCollection").MsgCollection.add(
          babelHelpers.extends({}, g),
        )[0];
      if (h == null) return null;
      var y = async function (t) {
          return (
            await o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg({
              chatId: f.id,
              newMsg: g,
              handleSingleMsgOrigin: "voipNotification",
              messageOverwriteOption: l,
              skipUI: t,
            }),
            { msg: h }
          );
        },
        C =
          g.viewMode ===
          o("WAWebViewMode.flow").ViewModeType.HISTORY_SYNCED_CALL_LOG;
      if (!c(f))
        return o("WAWebSendMsgChatAction").addMsgToChat(f, y(!1), {
          preserveCreatedLocally: C,
        });
      var b = (await o("WAWebDBMsgUtils").getMsgByMsgKey(h.id)) == null;
      return (
        await y(!0),
        (h.isNewlyStored = b),
        C || (f.createdLocally = !1),
        c(f)
          ? (m(f, h, C).catch(function (t) {
              o("WALogger")
                .ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[voip] call log not shown after the restore for callId=",
                      "",
                    ])),
                  h.id.id,
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("voip-call-log-restore-show-fail");
            }),
            h)
          : p(f, h, C)
      );
    }
    async function u(e) {
      try {
        var t = await o("WAWebDBProcessMessage").updateMessage(e, !0),
          n = o("WAWebMsgCollection").MsgCollection.get(t.id);
        return n != null
          ? (await n.applyUpdate(t), n)
          : new (o("WAWebMsgModel").Msg)(
              babelHelpers.extends({}, t, { isNewlyStored: !1 }),
            );
      } catch (e) {
        if (e instanceof o("WAWebDBProcessMessage").NoMessageToUpdateError)
          return null;
        throw e;
      }
    }
    function c(e) {
      return (o("WAWebCmd").Cmd.isMainStreamReadyMd &&
        !e.pendingInitialLoading) ||
        r("justknobx")._("9098")
        ? !1
        : d(e);
    }
    function d(e) {
      var t = e.msgs.msgLoadState,
        n = t.isLoadingEarlierMsgs,
        r = t.isLoadingRecentMsgs,
        o = t.noEarlierMsgs;
      return e.msgs.length === 0 && !o && !n && !r;
    }
    async function m(e, t, n) {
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
        if (d(e)) {
          var a = e.lastReceivedKey;
          if (
            (await o("WAWebChatLoadMessages").loadEarlierMsgs({ chat: e }),
            e.msgs.get(t.id) != null)
          ) {
            await _(e, t, a);
            return;
          }
        }
        await p(e, t, n);
      }
    }
    async function p(e, t, n) {
      var r = e.msgs.head();
      if (r != null && r !== t && (await f(t.id, r.id))) return t;
      var a = e.lastReceivedKey,
        i = await o("WAWebSendMsgChatAction").addMsgToChat(
          e,
          Promise.resolve({ msg: t }),
          { preserveCreatedLocally: n },
        );
      return (await _(e, t, a), i);
    }
    async function _(e, t, n) {
      (n != null && !(await f(n, t.id))) ||
        (e.lastReceivedKey === n && (e.lastReceivedKey = t.id));
    }
    async function f(e, t) {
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
