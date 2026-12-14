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
          if (m(r, e.since, t, a)) {
            var o = r.chatId.toString(),
              i = n.get(o);
            i == null ? n.set(o, [r]) : i.push(r);
          }
        }),
        r("compactMap")(Array.from(n.values()), p).sort(function (e, t) {
          return t.t - e.t;
        })
      );
    }
    function s(e, t, n) {
      var r = o(
          "WAWebContactsAndGroupsSuggestionDismissals",
        ).createAttentionItemDismissedCheck("newMedia", n),
        a = t.filter(function (t) {
          return m(t, e.since, n, r);
        });
      return a.length > 0 && p(a) != null;
    }
    function u(e) {
      return e.map(d).join(" ");
    }
    function c(e, t) {
      var n = new Map(
          e.map(function (e) {
            return [d(e), e];
          }),
        ),
        r = t.map(function (e) {
          var t;
          return (t = n.get(d(e))) != null ? t : e;
        });
      return r.length === e.length &&
        r.every(function (t, n) {
          return t === e[n];
        })
        ? e
        : r;
    }
    function d(e) {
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
    }
    function m(e, t, n, r) {
      if (e.t <= t || r(e.key)) return !1;
      var a = o("WAWebMsgCollection").MsgCollection.get(e.key);
      return a != null
        ? o("WAWebContactsAndGroupsNewMediaRules").isNewMediaMsg(a, t, n)
        : e.expiresAt == null || e.expiresAt > n;
    }
    function p(e) {
      var t = o("WAWebChatCollection").ChatCollection.get(e[0].chatId),
        n = r("compactMap")(e, function (e) {
          var t = e.key;
          return o("WAWebMsgCollection").MsgCollection.get(t);
        }),
        a = n[0];
      return t == null || a == null || !_(t)
        ? null
        : {
            chat: t,
            count: e.length,
            hideKey: "media-album:" + t.id.toString(),
            kinds: f(e),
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
    function _(e) {
      return (
        o("WAWebContactsAndGroupsNewMediaRules").isNewMediaChat(e) &&
        !e.isSuspendedOrTerminated() &&
        (e.id.isGroup()
          ? o("WAWebChatTrust").isChatTrustedForAutoDownload(e)
          : o("WAWebContactsAndGroupsNewMediaRules").hasNewMediaPersonTrust(e))
      );
    }
    function f(e) {
      var t = e.filter(function (e) {
        var t = e.kind;
        return t === "photo";
      }).length;
      return t === e.length ? "photos" : t === 0 ? "videos" : "mixed";
    }
    ((l.getMediaAlbums = e),
      (l.hasMediaAlbum = s),
      (l.getMediaAlbumsKey = u),
      (l.keepUnchangedMediaAlbums = c));
  },
  98,
);
