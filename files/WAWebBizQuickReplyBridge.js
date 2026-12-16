__d(
  "WAWebBizQuickReplyBridge",
  ["WAWebSchemaQuickReply"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.count,
        n = e.id,
        r = e.keywords,
        a = e.message,
        i = e.shortcut,
        l = { id: n, shortcut: i, count: t, message: a, keywords: r };
      return o("WAWebSchemaQuickReply").getQuickReplyTable().createOrReplace(l);
    }
    l.updateQuickReply = e;
  },
  98,
);
