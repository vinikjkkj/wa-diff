__d(
  "WAWebGetNewsletterCursor",
  ["WAWebNewsletterSystemMessages", "WAWebNoop", "WAWebODS", "clamp"],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n) {
      var a,
        i,
        l = n.length > 0 ? n : e.toArray(),
        s =
          t === "before"
            ? (a = l[0]) == null
              ? void 0
              : a.serverId
            : (i = l[l.length - 1]) == null
              ? void 0
              : i.serverId;
      return s == null
        ? null
        : t === "before"
          ? {
              before: r("clamp")(
                s,
                o("WAWebNewsletterSystemMessages")
                  .EARLIEST_AVAILABLE_MESSAGE_ID - 1,
                o("WAWebNewsletterSystemMessages").LATEST_AVAILABLE_MESSAGE_ID,
              ),
            }
          : {
              after: r("clamp")(
                s,
                o("WAWebNewsletterSystemMessages")
                  .EARLIEST_AVAILABLE_MESSAGE_ID - 1,
                o("WAWebNewsletterSystemMessages").LATEST_AVAILABLE_MESSAGE_ID,
              ),
            };
    }
    async function s(t) {
      var n = t.chatMsgs,
        o = t.direction,
        a = t.msgCollection,
        i = t.msgsFromDb,
        l = e(a, o, i);
      if (l != null || !n.msgLoadState.isLoadingRecentMsgs) return l;
      (await n.loadRecentPromise.catch(r("WAWebNoop")),
        o === "before" &&
          n.msgLoadState.isLoadingEarlierMsgs &&
          (await n.loadEarlierPromise.catch(r("WAWebNoop"))));
      var s = e(a, o, i);
      return (
        s != null &&
          r("WAWebODS").incr(
            "web.newsletter.load_msgs.stuck_on_latest_post_prevented",
          ),
        s
      );
    }
    ((l.getNewsletterCursor = e), (l.getNewsletterCursorAfterRecentLoad = s));
  },
  98,
);
