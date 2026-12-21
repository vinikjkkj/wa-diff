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
      return r("compactMap")(Array.from(_(e, t).values()), h).sort(f);
    }
    function s(e, t, n) {
      var r = new Map();
      return (
        _(e, n, t).forEach(function (e, t) {
          var n = new Set(
            [e[0]]
              .concat(
                e.slice(
                  -o("WAWebMediaAlbumGridConstants").ALBUM_GRID_MAX_THUMBNAIL,
                ),
              )
              .map(function (e) {
                var t = e.key;
                return t;
              })
              .filter(function (e) {
                return o("WAWebMsgCollection").MsgCollection.get(e) == null;
              }),
          );
          n.size > 0 && r.set(t, Array.from(n));
        }),
        r
      );
    }
    function u(e, t, n) {
      if (n.size === 0) return t;
      var r = function (t) {
        return n.has(t.chat.id.toString());
      };
      return []
        .concat(
          t.filter(function (e) {
            return !r(e);
          }),
          e.filter(r),
        )
        .sort(f);
    }
    function c(e, t, n) {
      var r = o(
          "WAWebContactsAndGroupsSuggestionDismissals",
        ).createAttentionItemDismissedCheck("newMedia", n),
        a = t.filter(function (t) {
          return g(t, e.since, n, r);
        });
      return a.length > 0 && h(a) != null;
    }
    function d(e) {
      return e.map(p).join(" ");
    }
    function m(e, t) {
      var n = new Map(
          e.map(function (e) {
            return [p(e), e];
          }),
        ),
        r = t.map(function (e) {
          var t;
          return (t = n.get(p(e))) != null ? t : e;
        });
      return r.length === e.length &&
        r.every(function (t, n) {
          return t === e[n];
        })
        ? e
        : r;
    }
    function p(e) {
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
    function _(e, t, n) {
      var r = new Map(),
        a = o(
          "WAWebContactsAndGroupsSuggestionDismissals",
        ).createAttentionItemDismissedCheck("newMedia", t);
      return (
        e.entries.forEach(function (o) {
          var i = o.chatId.toString();
          if (!((n != null && !n.has(i)) || !g(o, e.since, t, a))) {
            var l = r.get(i);
            l == null ? r.set(i, [o]) : l.push(o);
          }
        }),
        r
      );
    }
    function f(e, t) {
      return t.t - e.t;
    }
    function g(e, t, n, r) {
      if (e.t <= t || r(e.key)) return !1;
      var a = o("WAWebMsgCollection").MsgCollection.get(e.key);
      return a != null
        ? o("WAWebContactsAndGroupsNewMediaRules").isNewMediaMsg(a, t, n)
        : e.expiresAt == null || e.expiresAt > n;
    }
    function h(e) {
      var t = o("WAWebChatCollection").ChatCollection.get(e[0].chatId),
        n = r("compactMap")(e, function (e) {
          var t = e.key;
          return o("WAWebMsgCollection").MsgCollection.get(t);
        }),
        a = n[0];
      return t == null || a == null || !y(t)
        ? null
        : {
            chat: t,
            count: e.length,
            hideKey: "media-album:" + t.id.toString(),
            kinds: C(e),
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
    function y(e) {
      return (
        o("WAWebContactsAndGroupsNewMediaRules").isNewMediaChat(e) &&
        !e.isSuspendedOrTerminated() &&
        (e.id.isGroup()
          ? o("WAWebChatTrust").isChatTrustedForAutoDownload(e)
          : o("WAWebContactsAndGroupsNewMediaRules").hasNewMediaPersonTrust(e))
      );
    }
    function C(e) {
      var t = e.filter(function (e) {
        var t = e.kind;
        return t === "photo";
      }).length;
      return t === e.length ? "photos" : t === 0 ? "videos" : "mixed";
    }
    ((l.getMediaAlbums = e),
      (l.getUnloadedAlbumMedia = s),
      (l.holdMediaAlbums = u),
      (l.hasMediaAlbum = c),
      (l.getMediaAlbumsKey = d),
      (l.keepUnchangedMediaAlbums = m));
  },
  98,
);
