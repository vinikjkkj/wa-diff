__d(
  "WAWebMultiSelectChatListSelectionLimits",
  [
    "WAWebChatGetters",
    "WAWebChatModel",
    "WAWebContactGetters",
    "WAWebContactModel",
    "countWhere",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = t.additionalSelectedCount,
        r = t.hasForwarded,
        a = t.maxChats;
      return {
        isMaxChatsSelected: s(e, n, a),
        isMaxGroupsSelected:
          r &&
          e.some(function (e) {
            return e instanceof o("WAWebChatModel").Chat
              ? o("WAWebChatGetters").getIsGroup(e)
              : o("WAWebContactGetters").getIsGroup(e);
          }),
        isMaxNewslettersSelected: e.some(function (e) {
          return (
            e instanceof o("WAWebChatModel").Chat &&
            o("WAWebChatGetters").getIsNewsletter(e)
          );
        }),
      };
    }
    function s(e, t, n) {
      return typeof n != "number"
        ? !1
        : t > 0
          ? e.length + t >= n
          : r("countWhere")(e, function (e) {
              return (
                e instanceof r("WAWebContactModel") ||
                !o("WAWebChatGetters").getIsNewsletter(e)
              );
            }) >= n;
    }
    l.getSelectionLimits = e;
  },
  98,
);
