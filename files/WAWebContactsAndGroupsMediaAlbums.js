__d(
  "WAWebContactsAndGroupsMediaAlbums",
  [
    "WAWebChatCollection",
    "WAWebChatTrust",
    "WAWebContactsAndGroupsNewMediaRules",
    "WAWebContactsAndGroupsSuggestionDismissals",
    "WAWebMediaAlbumGridConstants",
    "WAWebMsgCollection",
    "compactMap",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = new Map(),
        a = o(
          "WAWebContactsAndGroupsSuggestionDismissals",
        ).createAttentionItemDismissedCheck("newMedia", t);
      return (
        e.entries.forEach(function (r) {
          if (u(r, e.since, t, a)) {
            var o = r.chatId.toString(),
              i = n.get(o);
            i == null ? n.set(o, [r]) : i.push(r);
          }
        }),
        r("compactMap")(Array.from(n.values()), c).sort(function (e, t) {
          return t.t - e.t;
        })
      );
    }
    function s(e) {
      return e
        .map(function (e) {
          var t = e.count,
            n = e.hideKey,
            r = e.newest,
            o = e.tiles;
          return (
            n +
            ":" +
            t +
            ":" +
            r.id.toString() +
            ":" +
            o
              .map(function (e) {
                return e.id.toString();
              })
              .join(",")
          );
        })
        .join(" ");
    }
    function u(e, t, n, r) {
      if (e.t <= t || r(e.key)) return !1;
      var a = o("WAWebMsgCollection").MsgCollection.get(e.key);
      return a != null
        ? o("WAWebContactsAndGroupsNewMediaRules").isNewMediaMsg(a, t, n)
        : e.expiresAt == null || e.expiresAt > n;
    }
    function c(e) {
      var t = o("WAWebChatCollection").ChatCollection.get(e[0].chatId),
        n = r("compactMap")(e, function (e) {
          var t = e.key;
          return o("WAWebMsgCollection").MsgCollection.get(t);
        }),
        a = n[0];
      return t == null || a == null || !d(t)
        ? null
        : {
            chat: t,
            count: e.length,
            hideKey: "media-album:" + t.id.toString(),
            kinds: m(e),
            newest: a,
            otherSenderCount:
              new Set(
                e.map(function (e) {
                  var t = e.author;
                  return t == null ? void 0 : t.toString();
                }),
              ).size - 1,
            t: a.t,
            tiles: n
              .slice(
                -o("WAWebMediaAlbumGridConstants").ALBUM_GRID_MAX_THUMBNAIL,
              )
              .reverse(),
          };
    }
    function d(e) {
      return (
        o("WAWebContactsAndGroupsNewMediaRules").isNewMediaGroup(e) &&
        !e.isSuspendedOrTerminated() &&
        o("WAWebChatTrust").isChatTrustedForAutoDownload(e)
      );
    }
    function m(e) {
      var t = e.filter(function (e) {
        var t = e.kind;
        return t === "photo";
      }).length;
      return t === e.length ? "photos" : t === 0 ? "videos" : "mixed";
    }
    ((l.getMediaAlbums = e), (l.getMediaAlbumsKey = s));
  },
  98,
);
