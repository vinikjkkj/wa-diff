__d(
  "WAWebScheduledMsgUnscheduleHandler",
  [
    "WALogger",
    "WAWebDBProcessRevokeMsgs",
    "WAWebScheduledMessagesGatingUtils",
    "WAWebScheduledMsgRevealKeyStore",
    "getErrorSafe",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = r("requireDeferred")("WAWebScheduledMsgPeerDeletionNotice").__setRef(
        "WAWebScheduledMsgUnscheduleHandler",
      );
    async function d(t, n) {
      var r = t.toString(),
        a = t.id,
        i = await o("WAWebScheduledMsgRevealKeyStore").getRevealKeyByMsgId(r);
      i == null &&
        r !== a &&
        (i = await o("WAWebScheduledMsgRevealKeyStore").getRevealKeyByMsgId(a));
      var l = null;
      if (i != null) {
        var u,
          c = (u = i.chatId) != null ? u : "<unknown>";
        (o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[scheduled_msg][unschedule] cleanup msg=",
              " chat=",
              "",
            ])),
          i.msgId,
          c,
        ),
          (l = await o("WAWebScheduledMsgRevealKeyStore").deleteRevealKey(
            i.msgId,
          )));
      } else
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[scheduled_msg][unschedule] no reveal-key row for ",
              "/",
              "",
            ])),
          r,
          a,
        );
      (await m(t, n)) && (await p(l, t, n));
    }
    async function m(e, t) {
      var n = t.newMsgKey,
        r = t.revokeTimestamp,
        a = t.sender;
      if (a == null) return !1;
      var i = await o("WAWebDBProcessRevokeMsgs").processRevokeMsgsWithOutcome([
          {
            revokeMsgKey: e,
            newMsgKey: n,
            timestamp: r,
            subtype: "sender_revoke",
            sender: a,
            revokeTimestamp: r,
            skipRevokeWindow: !0,
          },
        ]),
        l = i.newlyTombstonedKeys;
      return l.has(e.toString());
    }
    async function p(e, t, n) {
      if (
        !(
          e == null ||
          e.msgId !== t.toString() ||
          !n.newMsgKey.fromMe ||
          !t.fromMe ||
          !o(
            "WAWebScheduledMessagesGatingUtils",
          ).isScheduledMessagesDeleteSystemMessageEnabled()
        )
      )
        try {
          var a = await c.load(),
            i = a.maybeInsertPeerScheduledMessageDeletedNotice;
          await i(t.remote, e, n.revokeTimestamp);
        } catch (e) {
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[scheduled_msg][unschedule] deletion notice failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("scheduled-msg-peer-deletion-notice-failed");
        }
    }
    l.handleScheduledMsgUnschedule = d;
  },
  98,
);
