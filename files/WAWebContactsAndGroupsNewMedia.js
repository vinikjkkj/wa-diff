__d(
  "WAWebContactsAndGroupsNewMedia",
  [
    "WALogger",
    "WAWebChatCollection",
    "WAWebContactsAndGroupsDBStoredMessages",
    "WAWebContactsAndGroupsLastSeen",
    "WAWebContactsAndGroupsNewMediaRules",
    "WAWebContactsAndGroupsSession",
    "WAWebContactsAndGroupsSuggestionDismissals",
    "WAWebContactsAndGroupsThisWeek",
    "WAWebDBMessageFindLocal",
    "WAWebEventEmitter",
    "WAWebMediaAlbumGridConstants",
    "WAWebMsgCollection",
    "WAWebMsgGetters",
    "WAWebPonyfillsIdleCallback",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 100,
      d = 2 * o("WAWebMediaAlbumGridConstants").ALBUM_GRID_MAX_THUMBNAIL,
      m = (u = o(
        "WAWebContactsAndGroupsSession",
      )).createContactsAndGroupsSessionValue(null),
      p = u.createContactsAndGroupsSessionValue(null),
      _ = new Map(),
      f = u.createContactsAndGroupsSessionValue(_),
      g = u.createContactsAndGroupsSessionValue(null),
      h = new Set(),
      y = u.createContactsAndGroupsSessionValue(h),
      C = new (r("WAWebEventEmitter"))();
    function b() {
      return m.get();
    }
    function v(e) {
      return g.get() === e;
    }
    function S(t) {
      var n,
        a,
        i = o(
          "WAWebContactsAndGroupsLastSeen",
        ).getContactsAndGroupsLastSeenBeforeThisVisit();
      if (
        !(
          ((n = m.get()) == null ? void 0 : n.lastSeen) === i ||
          ((a = p.get()) == null ? void 0 : a.lastSeen) === i
        )
      ) {
        var l = { lastSeen: i };
        (p.set(l), f.set(_), y.set(h));
        var s = t - o("WAWebContactsAndGroupsThisWeek").THIS_WEEK_IN_SECONDS;
        o("WAWebPonyfillsIdleCallback").requestIdleCallback(function () {
          P(s, t, function () {
            return p.get() === l;
          })
            .then(function (e) {
              if (p.get() === l) {
                p.set(null);
                var n = y.get(),
                  r = Array.from(f.get().values()).filter(function (e) {
                    return !n.has(e.id.toString());
                  });
                (f.set(_),
                  y.set(h),
                  m.set(
                    I(
                      {
                        entries: e.filter(function (e) {
                          var t = e.key;
                          return !n.has(t);
                        }),
                        lastSeen: i,
                        since: s,
                      },
                      r,
                      t,
                    ),
                  ),
                  C.trigger("change"));
                var o = new Set(
                  e.map(function (e) {
                    var t = e.key;
                    return t;
                  }),
                );
                E(function (e) {
                  var t = e.key;
                  return o.has(t);
                });
              }
            })
            .catch(function (t) {
              (p.get() === l &&
                (p.set(null),
                f.set(_),
                y.set(h),
                g.set(i),
                C.trigger("change")),
                o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "requestNewMedia: loading new media failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t)));
            });
        });
      }
    }
    function R(e, t) {
      if (p.get() != null) {
        f.set(new Map(f.get()).set(e.id.toString(), e));
        return;
      }
      var n = m.get(),
        r = n != null ? I(n, [e], t) : null;
      r != null && r !== n && (m.set(r), C.trigger("change"));
    }
    function L(e) {
      k(new Set([e]));
    }
    async function E(e) {
      var t = m.get();
      if (!(t == null || p.get() != null)) {
        var n = t.entries.filter(e).map(function (e) {
          var t = e.key;
          return t;
        });
        if (n.length !== 0)
          try {
            var a,
              i = await o(
                "WAWebContactsAndGroupsDBStoredMessages",
              ).getStoredMsgIds(n);
            ((a = m.get()) == null ? void 0 : a.lastSeen) === t.lastSeen &&
              k(
                new Set(
                  n.filter(function (e) {
                    return !i.has(e);
                  }),
                ),
              );
          } catch (e) {
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "recheckNewMedia: checking stored media failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          }
      }
    }
    function k(e) {
      if (e.size !== 0) {
        p.get() != null &&
          y.set(new Set([].concat(Array.from(y.get()), Array.from(e))));
        var t = f.get();
        Array.from(e).some(function (e) {
          return t.has(e);
        }) &&
          f.set(
            new Map(
              Array.from(t).filter(function (t) {
                var n = t[0];
                return !e.has(n);
              }),
            ),
          );
        var n = m.get();
        n != null &&
          n.entries.some(function (t) {
            var n = t.key;
            return e.has(n);
          }) &&
          (m.set(
            babelHelpers.extends({}, n, {
              entries: n.entries.filter(function (t) {
                var n = t.key;
                return !e.has(n);
              }),
            }),
          ),
          C.trigger("change"));
      }
    }
    function I(e, t, n) {
      var r = new Set(
          e.entries.map(function (e) {
            var t = e.key;
            return t;
          }),
        ),
        a = o(
          "WAWebContactsAndGroupsSuggestionDismissals",
        ).createAttentionItemDismissedCheck("newMedia", n),
        i = t
          .filter(function (t) {
            return T(t, e.since, n, a);
          })
          .map(D)
          .filter(function (e) {
            var t = e.key;
            return !r.has(t);
          });
      return i.length > 0
        ? babelHelpers.extends({}, e, {
            entries: [].concat(i, e.entries).sort($),
          })
        : e;
    }
    function T(e, t, n, r) {
      var a = o("WAWebChatCollection").ChatCollection.get(
        o("WAWebMsgGetters").getId(e).remote,
      );
      return (
        a != null &&
        o("WAWebContactsAndGroupsNewMediaRules").isNewMediaChat(a) &&
        o("WAWebContactsAndGroupsNewMediaRules").isNewMediaMsg(e, t, n) &&
        o("WAWebContactsAndGroupsNewMediaRules").getNewMediaKind(e) !==
          "document" &&
        !r(o("WAWebMsgGetters").getId(e).toString())
      );
    }
    function D(e) {
      return {
        author: o("WAWebMsgGetters").getAuthor(e),
        chatId: o("WAWebMsgGetters").getId(e).remote,
        expiresAt: o("WAWebMsgGetters").getIsKept(e)
          ? null
          : o("WAWebMsgGetters").getEphemeralExpirationTimestamp(e),
        key: o("WAWebMsgGetters").getId(e).toString(),
        kind:
          o("WAWebContactsAndGroupsNewMediaRules").getNewMediaKind(e) ===
          "video"
            ? "video"
            : "photo",
        t: o("WAWebMsgGetters").getT(e),
      };
    }
    function x(e) {
      var t = o("WAWebMsgGetters").getId(e),
        n = t.remote,
        r = o("WAWebChatCollection").ChatCollection.get(n);
      return (
        n.isGroup() ||
        (r != null &&
          o("WAWebContactsAndGroupsNewMediaRules").hasNewMediaPersonTrust(r))
      );
    }
    function $(e, t) {
      return t.t - e.t;
    }
    async function P(e, t, n) {
      var r = new Map(),
        a = new Map(),
        i = o(
          "WAWebContactsAndGroupsSuggestionDismissals",
        ).createAttentionItemDismissedCheck("newMedia", t),
        l = function (o) {
          o.filter(function (n) {
            return T(n, e, t, i);
          }).forEach(function (e) {
            var t = D(e);
            (r.set(t.key, t), N(a, e));
          });
        };
      (await M(!1, e, n, l), await M(!0, e, n, l));
      var s = Array.from(a.values())
        .flat()
        .filter(function (e) {
          return (
            o("WAWebMsgCollection").MsgCollection.get(e.id) == null && x(e)
          );
        });
      return (
        s.length > 0 &&
          n() &&
          (await o("WAWebMsgCollection").MsgCollection.processMultipleMessages(
            void 0,
            s,
            { add: "search" },
            "msgCollectionGetAllMedia",
          )),
        Array.from(r.values()).sort($)
      );
    }
    function N(e, t) {
      var n,
        r = o("WAWebMsgGetters").getId(t).remote.toString(),
        a = [t].concat((n = e.get(r)) != null ? n : []).sort(function (e, t) {
          return o("WAWebMsgGetters").getT(e) - o("WAWebMsgGetters").getT(t);
        });
      e.set(r, a.length > 2 * d ? [].concat(a.slice(0, d), a.slice(-d)) : a);
    }
    async function M(e, t, n, r, a) {
      if ((a === void 0 && (a = null), !!n())) {
        var i = await o("WAWebDBMessageFindLocal").getMediaMessagesWithLinkFlag(
          c,
          a,
          e,
          t,
        );
        (r(i.msgs),
          i.msgs.length === c &&
            i.cursor != null &&
            (await new Promise(function (e) {
              return o("WAWebPonyfillsIdleCallback").requestIdleCallback(e);
            }),
            await M(e, t, n, r, i.cursor)));
      }
    }
    ((l.newMediaChanges = C),
      (l.getNewMediaVisit = b),
      (l.hasNewMediaFailed = v),
      (l.requestNewMedia = S),
      (l.addNewMedia = R),
      (l.removeNewMedia = L),
      (l.recheckNewMedia = E));
  },
  98,
);
