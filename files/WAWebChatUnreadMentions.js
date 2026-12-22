__d(
  "WAWebChatUnreadMentions",
  ["WAWebGroupUnreadMessageType", "WAWebUnreadMentionModel"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      if (e.unreadMentionsOfMe) {
        var t = e.unreadMentionsOfMe.flatMap(function (e) {
          return e.isStoredUnread === !0
            ? [
                new (r("WAWebUnreadMentionModel"))({
                  id: e.id,
                  timestamp: e.timestamp,
                }),
              ]
            : [];
        });
        t.length > 0 &&
          e.unreadMentionMetadata.addUnreadMentions(
            t,
            o("WAWebGroupUnreadMessageType").UnreadMessageType.PERSISTANCE_LOAD,
          );
      }
      (e.listenTo(e.msgs, "bulk_add", function (t) {
        var n = e.unreadMentionsOfMe;
        if (!(n == null || n.length === 0)) {
          var a = new Map(
              n.map(function (e) {
                return [e.id, e];
              }),
            ),
            i = e.unreadMentionMetadata;
          for (var l of t) {
            var s = l.id.toString(),
              u = a.get(s);
            u != null &&
              (e.isUnreadMsg(l)
                ? i.hasMentionId(s) ||
                  i.addUnreadMentions(
                    new (r("WAWebUnreadMentionModel"))({
                      id: s,
                      timestamp: u.timestamp,
                    }),
                    o("WAWebGroupUnreadMessageType").UnreadMessageType
                      .PERSISTANCE_LOAD,
                  )
                : u.isStoredUnread === !0 && i.removeUnreadMentions(s));
          }
        }
      }),
        e.unreadMentionCount != null &&
          (e.unreadMentionMetadata.pendingUnreadMentionCount =
            e.unreadMentionCount),
        s(e));
    }
    function s(e) {
      e.hasUnreadMention = e.unreadMentionMetadata.getUnreadMentionCount() > 0;
    }
    ((l.initializeUnreadMentions = e), (l.handleUnreadMention = s));
  },
  98,
);
