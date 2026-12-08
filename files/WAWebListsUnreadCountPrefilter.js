__d(
  "WAWebListsUnreadCountPrefilter",
  [],
  function (t, n, r, o, a, i) {
    function e(e) {
      return e.filter(l);
    }
    function l(e) {
      return (
        !e.archive &&
        (e.unreadCount !== 0 ||
          (!!e.isAssignedToMe && !!e.unopenedByAssignedAgent) ||
          !!e.hasUnreadMention) &&
        !e.isLocked
      );
    }
    i.chatsThatMayChangeUnreadCounts = e;
  },
  66,
);
