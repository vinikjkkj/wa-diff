__d(
  "WAWebInsertScheduledMessageDeletedNotice",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebCommonMsgSubtypeTypes",
    "WAWebContactSystemMsg",
    "WAWebHandleSingleMsg",
    "WAWebMsgType",
    "WAWebScheduledMsgRevealKeyStore",
    "WAWebViewMode.flow",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(e, t) {
      var n = await o("WAWebScheduledMsgRevealKeyStore").deleteRevealKey(t);
      await u(e, n, o("WATimeUtils").unixTime());
    }
    async function u(t, n, a) {
      if (
        !(
          n == null ||
          n.senderJid != null ||
          n.status !== "PENDING" ||
          n.isAssociationChild === !0
        )
      )
        try {
          await o("WAWebHandleSingleMsg").handleSingleMsgImpl({
            chatId: t,
            newMsg: o("WAWebContactSystemMsg").genNotificationMsg(t, {
              type: o("WAWebMsgType").MSG_TYPE.NOTIFICATION,
              kind: o("WAWebMsgType").MsgKind.Notification,
              subtype: o("WAWebCommonMsgSubtypeTypes").MsgSubtype
                .ScheduledMessageDeleted,
              t: a,
              viewMode: o("WAWebViewMode.flow").ViewModeType.VISIBLE,
            }),
            handleSingleMsgOrigin: "scheduledMsgDeleteNotice",
          });
        } catch (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Failed to insert scheduled message deletion notice",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("scheduled-msg-delete-notice-failed");
        }
    }
    ((l.finishScheduledMessageDeletion = s),
      (l.insertScheduledMessageDeletedNotice = u));
  },
  98,
);
