__d(
  "WAWebContactsAndGroupsNewMedia",
  [
    "WALogger",
    "WAWebChatCollection",
    "WAWebContactsAndGroupsActivityMedia",
    "WAWebContactsAndGroupsDBStoredMessages",
    "WAWebContactsAndGroupsLastSeen",
    "WAWebContactsAndGroupsMediaAlbums",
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
    "compactMap",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = 100,
      p = (d = o(
        "WAWebContactsAndGroupsSession",
      )).createContactsAndGroupsSessionValue(null),
      _ = d.createContactsAndGroupsSessionValue(null),
      f = d.createContactsAndGroupsSessionValue(null),
      g = d.createContactsAndGroupsSessionValue(null),
      h = new Set(),
      y = d.createContactsAndGroupsSessionValue(h),
      C = new Set(),
      b = new Set(),
      v = new (r("WAWebEventEmitter"))();
    function S() {
      return p.get();
    }
    function R(e) {
      return g.get() === e;
    }
    function L(t) {
      var n,
        a,
        i = o(
          "WAWebContactsAndGroupsLastSeen",
        ).getContactsAndGroupsLastSeenBeforeThisVisit();
      if (
        !(
          ((n = p.get()) == null ? void 0 : n.lastSeen) === i ||
          ((a = _.get()) == null ? void 0 : a.lastSeen) === i
        )
      ) {
        var l = { lastSeen: i, pending: new Map(), removed: new Set() };
        _.set(l);
        var s =
          t - o("WAWebContactsAndGroupsThisWeek").getActivityWindowInSeconds();
        o("WAWebPonyfillsIdleCallback").requestIdleCallback(function () {
          B(s, t, function () {
            return _.get() === l;
          })
            .then(function (e) {
              var n = e.albumChats,
                r = e.entries;
              if (_.get() === l) {
                (_.set(null), y.set(n), b.clear());
                var o = l.removed,
                  a = Array.from(l.pending.values()).filter(function (e) {
                    return !o.has(e.id.toString());
                  });
                (p.set(
                  $(
                    {
                      entries: r.filter(function (e) {
                        var t = e.key;
                        return !o.has(t);
                      }),
                      lastSeen: i,
                      since: s,
                    },
                    a,
                    t,
                  ),
                ),
                  v.trigger("change"));
                var u = new Set(
                  r.map(function (e) {
                    var t = e.key;
                    return t;
                  }),
                );
                T(function (e) {
                  var t = e.key;
                  return u.has(t);
                });
              }
            })
            .catch(function (t) {
              (_.get() === l && (_.set(null), g.set(i), v.trigger("change")),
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
    function E(e, t) {
      var n = _.get();
      if (n != null) {
        n.pending.set(e.id.toString(), e);
        return;
      }
      var a = p.get();
      if (!(a == null || !M(e, a.since, t))) {
        var i = f.get();
        if (i != null && i.lastSeen === a.lastSeen) {
          i.msgs.push(e);
          return;
        }
        var l = { lastSeen: a.lastSeen, msgs: [e], now: t };
        (f.set(l),
          Promise.resolve()
            .then(function () {
              return D(l);
            })
            .catch(function (e) {
              o("WALogger")
                .WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "addNewMedia: adding arrived media failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e));
            }));
      }
    }
    function k(e) {
      x(new Set([e]));
    }
    function I(e) {
      var t = p.get(),
        n = y.get();
      if (t == null || n.size === 0) return h;
      var r = new Map(
          Array.from(
            o("WAWebContactsAndGroupsMediaAlbums").getUnloadedAlbumMedia(
              t,
              n,
              e,
            ),
          )
            .map(function (e) {
              var t = e[0],
                n = e[1];
              return [
                t,
                n.filter(function (e) {
                  return !b.has(e);
                }),
              ];
            })
            .filter(function (e) {
              var t = e[1];
              return t.length > 0;
            }),
        ),
        a = Array.from(r.values())
          .flat()
          .filter(function (e) {
            return (
              !o("WAWebContactsAndGroupsActivityMedia").isActivityMediaLoading(
                e,
              ) && !C.has(e)
            );
          });
      return (a.length > 0 && O(t.lastSeen, a), new Set(r.keys()));
    }
    async function T(e) {
      var t = p.get();
      if (!(t == null || _.get() != null)) {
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
            ((a = p.get()) == null ? void 0 : a.lastSeen) === t.lastSeen &&
              x(
                new Set(
                  n.filter(function (e) {
                    return !i.has(e);
                  }),
                ),
              );
          } catch (e) {
            o("WALogger")
              .WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "recheckNewMedia: checking stored media failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          }
      }
    }
    function D(e) {
      if (f.get() === e) {
        f.set(null);
        var t = p.get();
        if (!(t == null || t.lastSeen !== e.lastSeen)) {
          var n = $(t, e.msgs, e.now);
          n !== t && (p.set(n), v.trigger("change"));
        }
      }
    }
    function x(e) {
      var t = _.get();
      e.forEach(function (e) {
        (t == null || t.removed.add(e), t == null || t.pending.delete(e));
      });
      var n = f.get();
      n != null &&
        (n.msgs = n.msgs.filter(function (t) {
          return !e.has(t.id.toString());
        }));
      var r = p.get();
      r != null &&
        r.entries.some(function (t) {
          var n = t.key;
          return e.has(n);
        }) &&
        (p.set(
          babelHelpers.extends({}, r, {
            entries: r.entries.filter(function (t) {
              var n = t.key;
              return !e.has(n);
            }),
          }),
        ),
        v.trigger("change"));
    }
    function $(e, t, n) {
      var r = t.filter(function (t) {
        return M(t, e.since, n);
      });
      if (r.length === 0) return e;
      var a = new Set(
          e.entries.map(function (e) {
            var t = e.key;
            return t;
          }),
        ),
        i = o(
          "WAWebContactsAndGroupsSuggestionDismissals",
        ).createAttentionItemDismissedCheck("newMedia", n),
        l = [];
      return (
        r.forEach(function (e) {
          var t = o("WAWebMsgGetters").getId(e).toString();
          !a.has(t) && !i(t) && (a.add(t), l.push(w(e)));
        }),
        l.length > 0
          ? babelHelpers.extends({}, e, {
              entries: P(l.reverse().sort(F), e.entries),
            })
          : e
      );
    }
    function P(e, t) {
      for (var n = [], r = 0, o = 0; r < e.length || o < t.length; )
        o >= t.length || (r < e.length && F(e[r], t[o]) <= 0)
          ? n.push(e[r++])
          : n.push(t[o++]);
      return n;
    }
    function N(e, t, n, r) {
      return M(e, t, n) && !r(o("WAWebMsgGetters").getId(e).toString());
    }
    function M(e, t, n) {
      if (
        !o("WAWebContactsAndGroupsNewMediaRules").isNewMediaMsg(e, t, n) ||
        o("WAWebContactsAndGroupsNewMediaRules").getNewMediaKind(e) ===
          "document"
      )
        return !1;
      var r = o("WAWebChatCollection").ChatCollection.get(
        o("WAWebMsgGetters").getId(e).remote,
      );
      return (
        r != null && o("WAWebContactsAndGroupsNewMediaRules").isNewMediaChat(r)
      );
    }
    function w(e) {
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
    function A(e) {
      var t = o("WAWebMsgGetters").getId(e),
        n = t.remote,
        r = o("WAWebChatCollection").ChatCollection.get(n);
      return (
        n.isGroup() ||
        (r != null &&
          o("WAWebContactsAndGroupsNewMediaRules").hasNewMediaPersonTrust(r))
      );
    }
    function F(e, t) {
      return t.t - e.t;
    }
    async function O(e, t) {
      var n = function () {
        var t;
        return ((t = p.get()) == null ? void 0 : t.lastSeen) === e;
      };
      t.forEach(function (e) {
        return C.add(e);
      });
      try {
        var a = await o(
          "WAWebContactsAndGroupsActivityMedia",
        ).loadActivityMediaByKey(t, n);
        n() &&
          x(
            new Set(
              t.filter(function (e) {
                return !a.has(e);
              }),
            ),
          );
      } catch (e) {
        o("WALogger")
          .WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "refillNewMedia: loading what albums show failed",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      } finally {
        (n() &&
          t
            .filter(function (e) {
              return o("WAWebMsgCollection").MsgCollection.get(e) == null;
            })
            .forEach(function (e) {
              return b.add(e);
            }),
          t.forEach(function (e) {
            return C.delete(e);
          }),
          v.trigger("change"));
      }
    }
    async function B(e, t, n) {
      var a = new Map(),
        i = new Map(),
        l = o(
          "WAWebContactsAndGroupsSuggestionDismissals",
        ).createAttentionItemDismissedCheck("newMedia", t),
        s = function (r) {
          r.filter(function (n) {
            return N(n, e, t, l);
          }).forEach(function (e) {
            var t = w(e);
            (a.set(t.key, t), W(i, e));
          });
        };
      (await q(!1, e, n, s), await q(!0, e, n, s));
      var u = new Map(
          Array.from(i.values())
            .flat()
            .filter(A)
            .map(function (e) {
              return [o("WAWebMsgGetters").getId(e).toString(), e];
            }),
        ),
        c = Array.from(a.values()).sort(F),
        d = new Set(
          Array.from(u.values(), function (e) {
            return o("WAWebMsgGetters").getId(e).remote.toString();
          }),
        ),
        m = o("WAWebContactsAndGroupsMediaAlbums").getUnloadedAlbumMedia(
          { entries: c, lastSeen: 0, since: e },
          d,
          t,
        );
      return (
        await o("WAWebContactsAndGroupsActivityMedia").loadActivityMedia(
          r("compactMap")(Array.from(m.values()).flat(), function (e) {
            return u.get(e);
          }),
          n,
        ),
        { albumChats: d, entries: c }
      );
    }
    function W(e, t) {
      var n,
        r = o("WAWebMsgGetters").getId(t).remote.toString(),
        a = [t].concat((n = e.get(r)) != null ? n : []).sort(function (e, t) {
          return o("WAWebMsgGetters").getT(e) - o("WAWebMsgGetters").getT(t);
        });
      e.set(
        r,
        a.length >
          o("WAWebMediaAlbumGridConstants").ALBUM_GRID_MAX_THUMBNAIL + 1
          ? [].concat(
              a.slice(
                0,
                o("WAWebMediaAlbumGridConstants").ALBUM_GRID_MAX_THUMBNAIL,
              ),
              [a[a.length - 1]],
            )
          : a,
      );
    }
    async function q(e, t, n, r, a) {
      if ((a === void 0 && (a = null), !!n())) {
        var i = await o("WAWebDBMessageFindLocal").getMediaMessagesWithLinkFlag(
          m,
          a,
          e,
          t,
        );
        (r(i.msgs),
          i.msgs.length === m &&
            i.cursor != null &&
            (await new Promise(function (e) {
              return o("WAWebPonyfillsIdleCallback").requestIdleCallback(e);
            }),
            await q(e, t, n, r, i.cursor)));
      }
    }
    ((l.newMediaChanges = v),
      (l.getNewMediaVisit = S),
      (l.hasNewMediaFailed = R),
      (l.requestNewMedia = L),
      (l.addNewMedia = E),
      (l.removeNewMedia = k),
      (l.refillNewMedia = I),
      (l.recheckNewMedia = T));
  },
  98,
);
