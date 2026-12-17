__d(
  "WAWebDebugThreads",
  [
    "WAWebBotUtils",
    "WAWebChatEntryPoint",
    "WAWebCmd",
    "WAWebFindChatAction",
    "WAWebThreadId",
    "WAWebWidFactory",
    "vulture",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
      openChatWithThread: async function (t, n) {
        r("vulture")("MOykL3yJNGgQ6YwRV9rPsEsbZNc=");
        var e = o("WAWebWidFactory").createWid(t),
          a = await o("WAWebFindChatAction").findOrCreateLatestChat(
            e,
            "debugCreateChat",
          ),
          i = a.chat,
          l = r("WAWebThreadId").from(n);
        await o("WAWebCmd").Cmd.openChatBottom({
          chat: i,
          chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint.Chatlist,
          threadId: l,
        });
      },
      openMetaAiChatThread: async function (t) {
        r("vulture")("7gEyNr6fUyeLd2hGXHQvXMaqm18=");
        var e = await o("WAWebFindChatAction").findOrCreateLatestChat(
            o("WAWebBotUtils").META_BOT_PN_WID,
            "debugCreateChat",
          ),
          n = e.chat,
          a = r("WAWebThreadId").from(t);
        await o("WAWebCmd").Cmd.openChatBottom({
          chat: n,
          chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint
            .BotChatListShortcut,
          threadId: a,
        });
      },
    };
    l.default = e;
  },
  98,
);
