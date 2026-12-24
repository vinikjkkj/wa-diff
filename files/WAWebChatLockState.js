__d(
  "WAWebChatLockState",
  ["WAWebChatCollection"],
  function (t, n, r, o, a, i, l) {
    var e = !1;
    function s() {
      return e;
    }
    function u(t) {
      var n = t.isAccessible;
      e = n;
    }
    function c(e) {
      if (s()) return !0;
      var t = o("WAWebChatCollection").ChatCollection.get(e);
      return t != null && !t.isLocked;
    }
    function d(e) {
      var t;
      return (
        !s() &&
        ((t = o("WAWebChatCollection").ChatCollection.get(e)) == null
          ? void 0
          : t.isLocked) === !0
      );
    }
    ((l.lockedChatsAreAccessible = s),
      (l.updateLockedChatsAccess = u),
      (l.canShowChatName = c),
      (l.isChatHiddenByLock = d));
  },
  98,
);
