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
      return r("compactMap")(Array.from(f(e, t).values()), y).sort(g);
    }
    function s(e, t, n) {
      var r = new Map();
      return (
        f(e, n, t).forEach(function (e, t) {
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
    function u(e, t, n, r) {
      if (n.size === 0) return t;
      var o = function (t) {
          return n.has(t.chat.id.toString());
        },
        a = e.filter(o),
        i = a.filter(function (e) {
          return c(e, r);
        }),
        l = new Set(
          a
            .filter(function (e) {
              return !i.includes(e);
            })
            .map(function (e) {
              var t = e.chat;
              return t;
            }),
        );
      return []
        .concat(
          t.filter(function (e) {
            return !o(e) || l.has(e.chat);
          }),
          i,
        )
        .sort(g);
    }
    function c(e, t) {
      var n = e.chat,
        r = e.newest,
        a = e.tiles;
      return (
        C(n) &&
        [r].concat(a).every(function (e) {
          var n = o("WAWebMsgCollection").MsgCollection.get(e.id);
          return (
            n != null &&
            o("WAWebContactsAndGroupsNewMediaRules").isNewMediaMsg(n, 0, t)
          );
        })
      );
    }
    function d(e, t, n) {
      var r = o(
          "WAWebContactsAndGroupsSuggestionDismissals",
        ).createAttentionItemDismissedCheck("newMedia", n),
        a = t.filter(function (t) {
          return h(t, e.since, n, r);
        });
      return a.length > 0 && y(a) != null;
    }
    function m(e) {
      return e.map(_).join(" ");
    }
    function p(e, t) {
      var n = new Map(
          e.map(function (e) {
            return [_(e), e];
          }),
        ),
        r = t.map(function (e) {
          var t;
          return (t = n.get(_(e))) != null ? t : e;
        });
      return r.length === e.length &&
        r.every(function (t, n) {
          return t === e[n];
        })
        ? e
        : r;
    }
    function _(e) {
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
    function f(e, t, n) {
      var r = new Map(),
        a = o(
          "WAWebContactsAndGroupsSuggestionDismissals",
        ).createAttentionItemDismissedCheck("newMedia", t);
      return (
        e.entries.forEach(function (o) {
          var i = o.chatId.toString();
          if (!((n != null && !n.has(i)) || !h(o, e.since, t, a))) {
            var l = r.get(i);
            l == null ? r.set(i, [o]) : l.push(o);
          }
        }),
        r
      );
    }
    function g(e, t) {
      return t.t - e.t;
    }
    function h(e, t, n, r) {
      if (e.t <= t || r(e.key)) return !1;
      var a = o("WAWebMsgCollection").MsgCollection.get(e.key);
      return a != null
        ? o("WAWebContactsAndGroupsNewMediaRules").isNewMediaMsg(a, t, n)
        : e.expiresAt == null || e.expiresAt > n;
    }
    function y(e) {
      var t = o("WAWebChatCollection").ChatCollection.get(e[0].chatId),
        n = r("compactMap")(e, function (e) {
          var t = e.key;
          return o("WAWebMsgCollection").MsgCollection.get(t);
        }),
        a = n[0];
      return t == null || a == null || !C(t)
        ? null
        : {
            chat: t,
            count: e.length,
            hideKey: "media-album:" + t.id.toString(),
            kinds: b(e),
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
    function C(e) {
      return (
        o("WAWebContactsAndGroupsNewMediaRules").isNewMediaChat(e) &&
        !e.isSuspendedOrTerminated() &&
        (e.id.isGroup()
          ? o("WAWebChatTrust").isChatTrustedForAutoDownload(e)
          : o("WAWebContactsAndGroupsNewMediaRules").hasNewMediaPersonTrust(e))
      );
    }
    function b(e) {
      var t = e.filter(function (e) {
        var t = e.kind;
        return t === "photo";
      }).length;
      return t === e.length ? "photos" : t === 0 ? "videos" : "mixed";
    }
    ((l.getMediaAlbums = e),
      (l.getUnloadedAlbumMedia = s),
      (l.holdMediaAlbums = u),
      (l.hasMediaAlbum = d),
      (l.getMediaAlbumsKey = m),
      (l.keepUnchangedMediaAlbums = p));
  },
  98,
);
