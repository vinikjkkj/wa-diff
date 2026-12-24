__d(
  "WAWebLogRequestPhoneNumber",
  ["WAWebChatThreadLogging", "WAWebPnhRequestRevealActionWamEvent"],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = e.action,
        n = e.chatId,
        r = e.chatParty,
        a = e.chatType,
        i = e.entryPoint;
      new (o(
        "WAWebPnhRequestRevealActionWamEvent",
      ).PnhRequestRevealActionWamEvent)({
        pnhChatType: a,
        pnhChatParty: r,
        threadId: await o("WAWebChatThreadLogging").getChatThreadID(n.toJid()),
        pnhAction: t,
        pnhEntryPoint: i,
      }).commit();
    }
    l.logPnhRequestRevealActionHelper = e;
  },
  98,
);
