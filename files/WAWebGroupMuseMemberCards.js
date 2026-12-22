__d(
  "WAWebGroupMuseMemberCards",
  [
    "WAWebGroupMetadataCollection",
    "WAWebGroupMuseAgent",
    "WAWebGroupMuseMemberAccess",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = s(e);
      if (t == null || !o("WAWebGroupMuseAgent").isShownGroupMuseAgent(t))
        return null;
      var n = o("WAWebWidFactory").asGroupWidOrThrow(e.chatId);
      return u(n, t) &&
        o("WAWebGroupMuseMemberAccess").isGroupMuseMemberAccessOpen()
        ? { groupWid: n, museWid: t }
        : null;
    }
    function s(e) {
      var t = e.chatId,
        n = e.isForwarded,
        r = e.isFromMe,
        o = e.sender;
      return !r && !n && t.isGroup() ? o : null;
    }
    function u(e, t) {
      var n,
        a,
        i =
          (n =
            (a = r("WAWebGroupMetadataCollection").get(e)) == null
              ? void 0
              : a.participants
                  .toArray()
                  .map(function (e) {
                    return e.id;
                  })
                  .filter(function (e) {
                    return e.isBot();
                  })) != null
            ? n
            : [],
        l = i.filter(o("WAWebGroupMuseAgent").isShownGroupMuseAgent);
      return (
        l.length === 1 &&
        l[0].equals(t) &&
        i.every(o("WAWebGroupMuseAgent").hasKnownAgentProduct)
      );
    }
    l.getGroupMuseMemberCardGroup = e;
  },
  98,
);
