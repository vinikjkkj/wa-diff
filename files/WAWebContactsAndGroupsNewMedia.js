__d(
  "WAWebContactsAndGroupsNewMedia",
  [
    "WALogger",
    "WAWebChatCollection",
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
      u = 100,
      c = 2 * o("WAWebMediaAlbumGridConstants").ALBUM_GRID_MAX_THUMBNAIL,
      d = (s = o(
        "WAWebContactsAndGroupsSession",
      )).createContactsAndGroupsSessionValue(null),
      m = s.createContactsAndGroupsSessionValue(null),
      p = new Map(),
      _ = s.createContactsAndGroupsSessionValue(p),
      f = s.createContactsAndGroupsSessionValue(null),
      g = new Set(),
      h = s.createContactsAndGroupsSessionValue(g),
      y = new (r("WAWebEventEmitter"))();
    function C() {
      return d.get();
    }
    function b(e) {
      return f.get() === e;
    }
    function v(t) {
      var n,
        a,
        i = o(
          "WAWebContactsAndGroupsLastSeen",
        ).getContactsAndGroupsLastSeenBeforeThisVisit();
      if (
        !(
          ((n = d.get()) == null ? void 0 : n.lastSeen) === i ||
          ((a = m.get()) == null ? void 0 : a.lastSeen) === i
        )
      ) {
        var l = { lastSeen: i };
        (m.set(l), _.set(p), h.set(g));
        var s = t - o("WAWebContactsAndGroupsThisWeek").THIS_WEEK_IN_SECONDS;
        o("WAWebPonyfillsIdleCallback").requestIdleCallback(function () {
          T(s, t, function () {
            return m.get() === l;
          })
            .then(function (e) {
              if (m.get() === l) {
                m.set(null);
                var n = h.get(),
                  r = Array.from(_.get().values()).filter(function (e) {
                    return !n.has(e.id.toString());
                  });
                (_.set(p),
                  h.set(g),
                  d.set(
                    L(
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
                  y.trigger("change"));
              }
            })
            .catch(function (t) {
              (m.get() === l &&
                (m.set(null),
                _.set(p),
                h.set(g),
                f.set(i),
                y.trigger("change")),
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
    function S(e, t) {
      if (m.get() != null) {
        _.set(new Map(_.get()).set(e.id.toString(), e));
        return;
      }
      var n = d.get(),
        r = n != null ? L(n, [e], t) : null;
      r != null && r !== n && (d.set(r), y.trigger("change"));
    }
    function R(e) {
      m.get() != null && h.set(new Set(h.get()).add(e));
      var t = _.get();
      if (t.has(e)) {
        var n = new Map(t);
        (n.delete(e), _.set(n));
      }
      var r = d.get();
      r != null &&
        r.entries.some(function (t) {
          return t.key === e;
        }) &&
        (d.set(
          babelHelpers.extends({}, r, {
            entries: r.entries.filter(function (t) {
              return t.key !== e;
            }),
          }),
        ),
        y.trigger("change"));
    }
    function L(e, t, n) {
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
            return E(t, e.since, n, a);
          })
          .map(k)
          .filter(function (e) {
            var t = e.key;
            return !r.has(t);
          });
      return i.length > 0
        ? babelHelpers.extends({}, e, {
            entries: [].concat(i, e.entries).sort(I),
          })
        : e;
    }
    function E(e, t, n, r) {
      var a = o("WAWebChatCollection").ChatCollection.get(
        o("WAWebMsgGetters").getId(e).remote,
      );
      return (
        a != null &&
        o("WAWebContactsAndGroupsNewMediaRules").isNewMediaGroup(a) &&
        o("WAWebContactsAndGroupsNewMediaRules").isNewMediaMsg(e, t, n) &&
        o("WAWebContactsAndGroupsNewMediaRules").getNewMediaKind(e) !==
          "document" &&
        !r(o("WAWebMsgGetters").getId(e).toString())
      );
    }
    function k(e) {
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
    function I(e, t) {
      return t.t - e.t;
    }
    async function T(e, t, n) {
      var r = new Map(),
        a = new Map(),
        i = o(
          "WAWebContactsAndGroupsSuggestionDismissals",
        ).createAttentionItemDismissedCheck("newMedia", t),
        l = function (o) {
          o.filter(function (n) {
            return E(n, e, t, i);
          }).forEach(function (e) {
            var t = k(e);
            (r.set(t.key, t), D(a, e));
          });
        };
      (await x(!1, e, n, l), await x(!0, e, n, l));
      var s = Array.from(a.values())
        .flat()
        .filter(function (e) {
          return o("WAWebMsgCollection").MsgCollection.get(e.id) == null;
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
        Array.from(r.values()).sort(I)
      );
    }
    function D(e, t) {
      var n,
        r = o("WAWebMsgGetters").getId(t).remote.toString();
      e.set(
        r,
        []
          .concat((n = e.get(r)) != null ? n : [], [t])
          .sort(function (e, t) {
            return o("WAWebMsgGetters").getT(t) - o("WAWebMsgGetters").getT(e);
          })
          .slice(0, c),
      );
    }
    async function x(e, t, n, r, a) {
      if ((a === void 0 && (a = null), !!n())) {
        var i = await o("WAWebDBMessageFindLocal").getMediaMessagesWithLinkFlag(
          u,
          a,
          e,
          t,
        );
        (r(i.msgs),
          i.msgs.length === u &&
            i.cursor != null &&
            (await new Promise(function (e) {
              return o("WAWebPonyfillsIdleCallback").requestIdleCallback(e);
            }),
            await x(e, t, n, r, i.cursor)));
      }
    }
    ((l.newMediaChanges = y),
      (l.getNewMediaVisit = C),
      (l.hasNewMediaFailed = b),
      (l.requestNewMedia = v),
      (l.addNewMedia = S),
      (l.removeNewMedia = R));
  },
  98,
);
