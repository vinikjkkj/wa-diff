__d(
  "WAWebGetNewsletterCursor",
  ["WAWebNewsletterSystemMessages", "WAWebNoop", "WAWebODS"],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n) {
      var r,
        o,
        a = n.length > 0 ? n : e.toArray(),
        i =
          t === "before"
            ? (r = a[0]) == null
              ? void 0
              : r.serverId
            : (o = a[a.length - 1]) == null
              ? void 0
              : o.serverId;
      return i == null
        ? null
        : t === "before"
          ? { before: u(i) }
          : { after: u(i) };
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
    function u(e) {
      return Math.min(
        Math.max(
          e,
          o("WAWebNewsletterSystemMessages").EARLIEST_AVAILABLE_MESSAGE_ID - 1,
        ),
        o("WAWebNewsletterSystemMessages").LATEST_AVAILABLE_MESSAGE_ID,
      );
    }
    ((l.getNewsletterCursor = e), (l.getNewsletterCursorAfterRecentLoad = s));
  },
  98,
);
