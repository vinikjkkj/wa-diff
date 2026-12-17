__d(
  "WAWebQuotedMsgAuthor",
  ["WAWebChatCollection", "WAWebContactCollection"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t,
        n,
        r = e.author,
        a = e.chat,
        i = e.isGroupStatus,
        l = e.senderForReplyMsg;
      return i
        ? {
            chat:
              (t = o("WAWebChatCollection").ChatCollection.get(r)) != null
                ? t
                : a,
            contact:
              (n = o("WAWebContactCollection").ContactCollection.get(r)) != null
                ? n
                : l,
          }
        : { chat: a, contact: l };
    }
    l.getQuotedMsgAuthor = e;
  },
  98,
);
