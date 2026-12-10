__d(
  "WAWebUnscheduleMsgAction",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebBackendRuntime",
    "WAWebChatCollection",
    "WAWebCommonMsgSubtypeTypes",
    "WAWebDBGetAssociatedMsgsByParentMsgKey",
    "WAWebInsertScheduledMessageDeletedNotice",
    "WAWebMessageSendReporterFrontendDeps",
    "WAWebMsgKey",
    "WAWebMsgModel",
    "WAWebMsgType",
    "WAWebScheduledMessageService",
    "WAWebScheduledMessagesGatingUtils",
    "WAWebScheduledMsgActionLogger",
    "WAWebScheduledMsgRevealKeyStore",
    "WAWebScheduledMsgUnscheduleDirectSend",
    "WAWebSendMsgMetricReporter",
    "WAWebSendMsgTypes",
    "WAWebUserUtils",
    "WAWebViewMode.flow",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c;
    async function d(e, t, n) {
      var r = n === void 0 ? {} : n,
        o = r.shouldLogTap,
        a = o === void 0 ? !0 : o,
        i = await _(t);
      (await Promise.all(
        i.map(function (t) {
          return m({
            chatId: e,
            msgId: t,
            shouldLogTap: !1,
            allowDeleteNotice: !1,
          });
        }),
      ),
        await m({
          chatId: e,
          msgId: t,
          shouldLogTap: a,
          allowDeleteNotice: !0,
        }));
    }
    async function m(t) {
      var n,
        a = t.allowDeleteNotice,
        i = t.chatId,
        l = t.msgId,
        c = t.shouldLogTap,
        d = await o("WAWebScheduledMsgRevealKeyStore").getRevealKeyByMsgId(l);
      if (d == null) {
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[scheduled_msg][unschedule][action] no reveal-key for ",
              "",
            ])),
          l,
        );
        return;
      }
      if (d.isLocalOnly === !0) {
        await o("WAWebScheduledMsgRevealKeyStore").deleteRevealKey(d.msgId);
        return;
      }
      var m = o("WAWebChatCollection").ChatCollection.get(i);
      if (m == null)
        throw (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[scheduled_msg][unschedule][action] chat ",
                  " not in collection",
                ])),
              i,
            )
            .sendLogs("scheduled-msg-unschedule-no-chat"),
          r("err")("[scheduled_msg] cannot resolve chat for unschedule")
        );
      var _ = m.id;
      (c &&
        o("WAWebScheduledMsgActionLogger").logScheduledMsgTapUnschedule(m, 1),
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[scheduled_msg][unschedule][action] unscheduling ",
              "",
            ])),
          l,
        ));
      var f = r("WAWebMsgKey").fromString(d.msgId),
        g =
          _.isGroup() &&
          ((n = m.groupMetadata) == null ? void 0 : n.isLidAddressingMode) ===
            !0,
        h = g
          ? o("WAWebUserUtils").getMeLidUserOrThrow()
          : o("WAWebUserUtils").getMeUserOrThrow(),
        y = _.isGroup() ? h : void 0,
        C = new (r("WAWebMsgKey"))({
          id: await r("WAWebMsgKey").newId(),
          remote: _,
          fromMe: !0,
          participant: y,
        }),
        b = new (o("WAWebMsgModel").Msg)({
          id: C,
          from: h,
          to: _,
          author: y,
          t: o("WATimeUtils").unixTime(),
          type: o("WAWebMsgType").MSG_TYPE.PROTOCOL,
          kind: o("WAWebMsgType").MsgKind.ProtocolRevoke,
          subtype: o("WAWebCommonMsgSubtypeTypes").MsgSubtype
            .ScheduledMessageUnschedule,
          protocolMessageKey: f,
          local: !0,
          viewMode: o("WAWebViewMode.flow").ViewModeType.HIDDEN,
          isNewMsg: !0,
        });
      (await o("WAWebScheduledMsgUnscheduleDirectSend").sendUnscheduleStanza({
        msgRecord: {
          type: o("WAWebSendMsgTypes").SendMessageRecordType.Message,
          data: b,
        },
        metricReporter: o(
          "WAWebSendMsgMetricReporter",
        ).createMsgModelMetricReporter(
          b,
          o("WAWebMessageSendReporterFrontendDeps")
            .MAIN_WEB_MESSAGE_SEND_REPORTER_FRONTEND_DEPS,
        ),
        chatWid: _,
        originalMsgKey: f,
        revealKeyId: d.revealKeyId,
      }),
        await p({
          chatWid: _,
          msgId: d.msgId,
          allowDeleteNotice: a && f.fromMe,
        }));
    }
    async function p(e) {
      var t = e.allowDeleteNotice,
        n = e.chatWid,
        a = e.msgId;
      try {
        if (
          t &&
          o(
            "WAWebScheduledMessagesGatingUtils",
          ).isScheduledMessagesDeleteSystemMessageEnabled()
        ) {
          var i = o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebScheduledMessageService").ScheduledMessageService,
              ).finishScheduledMessageDeletion
            : o("WAWebInsertScheduledMessageDeletedNotice")
                .finishScheduledMessageDeletion;
          await i(n, a);
        } else await o("WAWebScheduledMsgRevealKeyStore").deleteRevealKey(a);
      } catch (e) {
        var l = r("getErrorSafe")(e);
        o("WALogger")
          .ERROR(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[scheduled_msg][unschedule][action] reveal-key del failed ",
                ": ",
                "",
              ])),
            a,
            l,
          )
          .sendLogs("scheduled-msg-unschedule-delete-reveal-key-failed");
      }
    }
    async function _(e) {
      if (!e.includes("_")) return [];
      var t = await o(
        "WAWebDBGetAssociatedMsgsByParentMsgKey",
      ).bulkGetMessagesByParentMsgKey([r("WAWebMsgKey").fromString(e)]);
      return t.map(function (e) {
        return e.msgKey;
      });
    }
    l.unscheduleMsgAction = d;
  },
  98,
);
