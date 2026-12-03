__d(
  "WAWebUnscheduleMsgAction",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebChatCollection",
    "WAWebCommonMsgSubtypeTypes",
    "WAWebDBGetAssociatedMsgsByParentMsgKey",
    "WAWebMessageSendReporterFrontendDeps",
    "WAWebMsgKey",
    "WAWebMsgModel",
    "WAWebMsgType",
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
        i = await p(t);
      (await Promise.all(
        i.map(function (t) {
          return m({ chatId: e, msgId: t, shouldLogTap: !1 });
        }),
      ),
        await m({ chatId: e, msgId: t, shouldLogTap: a }));
    }
    async function m(t) {
      var n,
        a = t.chatId,
        i = t.msgId,
        l = t.shouldLogTap,
        d = await o("WAWebScheduledMsgRevealKeyStore").getRevealKeyByMsgId(i);
      if (d == null) {
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[scheduled_msg][unschedule][action] no reveal-key for ",
              "",
            ])),
          i,
        );
        return;
      }
      if (d.isLocalOnly === !0) {
        await o("WAWebScheduledMsgRevealKeyStore").deleteRevealKey(d.msgId);
        return;
      }
      var m = o("WAWebChatCollection").ChatCollection.get(a);
      if (m == null)
        throw (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[scheduled_msg][unschedule][action] chat ",
                  " not in collection",
                ])),
              a,
            )
            .sendLogs("scheduled-msg-unschedule-no-chat"),
          r("err")("[scheduled_msg] cannot resolve chat for unschedule")
        );
      var p = m.id;
      (l &&
        o("WAWebScheduledMsgActionLogger").logScheduledMsgTapUnschedule(m, 1),
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[scheduled_msg][unschedule][action] unscheduling ",
              "",
            ])),
          i,
        ));
      var _ = r("WAWebMsgKey").fromString(d.msgId),
        f =
          p.isGroup() &&
          ((n = m.groupMetadata) == null ? void 0 : n.isLidAddressingMode) ===
            !0,
        g = f
          ? o("WAWebUserUtils").getMeLidUserOrThrow()
          : o("WAWebUserUtils").getMeUserOrThrow(),
        h = p.isGroup() ? g : void 0,
        y = new (r("WAWebMsgKey"))({
          id: await r("WAWebMsgKey").newId(),
          remote: p,
          fromMe: !0,
          participant: h,
        }),
        C = new (o("WAWebMsgModel").Msg)({
          id: y,
          from: g,
          to: p,
          author: h,
          t: o("WATimeUtils").unixTime(),
          type: o("WAWebMsgType").MSG_TYPE.PROTOCOL,
          kind: o("WAWebMsgType").MsgKind.ProtocolRevoke,
          subtype: o("WAWebCommonMsgSubtypeTypes").MsgSubtype
            .ScheduledMessageUnschedule,
          protocolMessageKey: _,
          local: !0,
          viewMode: o("WAWebViewMode.flow").ViewModeType.HIDDEN,
          isNewMsg: !0,
        });
      await o("WAWebScheduledMsgUnscheduleDirectSend").sendUnscheduleStanza({
        msgRecord: {
          type: o("WAWebSendMsgTypes").SendMessageRecordType.Message,
          data: C,
        },
        metricReporter: o(
          "WAWebSendMsgMetricReporter",
        ).createMsgModelMetricReporter(
          C,
          o("WAWebMessageSendReporterFrontendDeps")
            .MAIN_WEB_MESSAGE_SEND_REPORTER_FRONTEND_DEPS,
        ),
        chatWid: p,
        originalMsgKey: _,
        revealKeyId: d.revealKeyId,
      });
      try {
        await o("WAWebScheduledMsgRevealKeyStore").deleteRevealKey(d.msgId);
      } catch (e) {
        var b = r("getErrorSafe")(e);
        o("WALogger")
          .ERROR(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[scheduled_msg][unschedule][action] reveal-key del failed ",
                ": ",
                "",
              ])),
            i,
            b,
          )
          .sendLogs("scheduled-msg-unschedule-delete-reveal-key-failed");
      }
    }
    async function p(e) {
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
