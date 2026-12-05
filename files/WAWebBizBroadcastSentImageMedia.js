__d(
  "WAWebBizBroadcastSentImageMedia",
  [
    "WAWebChatCollection",
    "WAWebDBMessageFindLocal",
    "WAWebDBMsgUtils",
    "WAWebFrontendMsgGetters",
    "WAWebLimitSharingGatingUtils",
    "WAWebMediaTypes",
    "WAWebMsgActionCapability",
    "WAWebMsgCollection",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebViewMode.flow",
    "WAWebViewModeUtils",
    "compactMap",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 7776e3,
      s = 50;
    function u(e) {
      var t = [!1, !0].map(function (e) {
        return { buffer: [], cursor: null, done: !1, hasLink: e, lastT: 1 / 0 };
      });
      return {
        readPage: async function () {
          var n = t.map(function (e) {
              return babelHelpers.extends({}, e, {
                buffer: [].concat(e.buffer),
              });
            }),
            r = Math.max.apply(
              Math,
              n
                .filter(function (e) {
                  return !e.done;
                })
                .map(function (e) {
                  return e.lastT;
                }),
            );
          await Promise.all(
            n
              .filter(function (e) {
                return !e.done && e.lastT === r;
              })
              .map(function (t) {
                return f(t, e);
              }),
          );
          var a = Math.max.apply(
              Math,
              [-1 / 0].concat(
                n
                  .filter(function (e) {
                    return !e.done;
                  })
                  .map(function (e) {
                    return e.lastT;
                  }),
              ),
            ),
            i = n
              .flatMap(function (e) {
                return g(e, a);
              })
              .sort(function (e, t) {
                return (
                  o("WAWebMsgGetters").getT(t) - o("WAWebMsgGetters").getT(e)
                );
              }),
            l = await h(i);
          return (
            (t = n),
            {
              done: t.every(function (e) {
                return e.done && e.buffer.length === 0;
              }),
              msgs: l,
              readUntilT: Math.max(a, e),
            }
          );
        },
        revalidate: async function (n, o) {
          var e = await c(t, n, o);
          if (e == null) return !1;
          for (var a of t)
            a.buffer = r("compactMap")(a.buffer, function (t) {
              return e.get(t.id.toString());
            });
          return !0;
        },
      };
    }
    async function c(e, t, n) {
      n.throwIfAborted();
      var r = [].concat(
        t,
        e.flatMap(function (e) {
          return e.buffer;
        }),
      );
      if (r.length === 0) return new Map();
      var a = Array.from(
          new Set(
            r.map(function (e) {
              return e.id.toString();
            }),
          ),
        ),
        i = await o("WAWebDBMsgUtils").getMsgsByMsgKey(a);
      n.throwIfAborted();
      var l = new Map(
        i.map(function (e) {
          return [e.id.toString(), e];
        }),
      );
      return r.every(function (e) {
        return d(e, l);
      }) && t.every(m)
        ? l
        : null;
    }
    function d(e, t) {
      var n = t.get(o("WAWebMsgGetters").getId(e).toString());
      return (
        n != null &&
        p(n) &&
        o("WAWebMsgGetters").getT(n) === o("WAWebMsgGetters").getT(e) &&
        o("WAWebMsgGetters").getFilehash(n) ===
          o("WAWebMsgGetters").getFilehash(e)
      );
    }
    function m(e) {
      return (
        o("WAWebMsgCollection").MsgCollection.get(e.id) === e &&
        p(e) &&
        _(o("WAWebChatCollection").ChatCollection.get(e.id.remote)) &&
        y(e)
      );
    }
    function p(e) {
      var t = o("WAWebMsgGetters").getId(e),
        n = t.remote;
      return (
        o("WAWebMsgGetters").getType(e) === o("WAWebMsgType").MSG_TYPE.IMAGE &&
        o("WAWebMsgGetters").getIsSentByMe(e) &&
        !o("WAWebFrontendMsgGetters").getIsUnsentMedia(e) &&
        (n.isRegularUser() || n.isGroup()) &&
        !o("WAWebMsgGetters").getIsEphemeral(e) &&
        !o("WAWebMsgGetters").getIsViewOnce(e) &&
        o("WAWebMsgGetters").getIsScheduledMsg(e) !== !0 &&
        o("WAWebMsgGetters").getMediaKey(e) != null &&
        (e.viewMode === o("WAWebViewMode.flow").ViewModeType.MEDIA_ALBUM ||
          o("WAWebViewModeUtils").isViewModeVisibleInSurface(
            o("WAWebViewMode.flow").ViewModeSurface.CHAT,
            e.viewMode,
          ))
      );
    }
    function _(e) {
      var t;
      return (
        e != null &&
        !e.isLocked &&
        ((t = e.limitSharing) == null ? void 0 : t.sharingLimited) !== !0 &&
        !o("WAWebLimitSharingGatingUtils").isChatAcp2Restricted(e)
      );
    }
    async function f(e, t) {
      var n,
        r = await o("WAWebDBMessageFindLocal").getMediaMessagesWithLinkFlag(
          s,
          e.cursor,
          e.hasLink,
          t,
        ),
        a = r.cursor,
        i = r.msgs;
      (n = e.buffer).push.apply(n, i.filter(p));
      var l = i.at(-1);
      ((e.cursor = a),
        l != null && (e.lastT = o("WAWebMsgGetters").getT(l)),
        (e.done = a == null || i.length < s || e.lastT < t));
    }
    function g(e, t) {
      var n = e.buffer.filter(function (e) {
        return o("WAWebMsgGetters").getT(e) >= t;
      });
      return (
        (e.buffer = e.buffer.filter(function (e) {
          return o("WAWebMsgGetters").getT(e) < t;
        })),
        n
      );
    }
    async function h(e) {
      var t = e.filter(function (e) {
          return _(o("WAWebChatCollection").ChatCollection.get(e.id.remote));
        }),
        n = t.filter(function (e) {
          return o("WAWebMsgCollection").MsgCollection.get(e.id) == null;
        });
      return (
        n.length > 0 &&
          (await o("WAWebMsgCollection").MsgCollection.processMultipleMessages(
            void 0,
            n,
            { add: "search" },
            "msgCollectionGetAllMedia",
          )),
        r("compactMap")(t, function (e) {
          var t = o("WAWebMsgCollection").MsgCollection.get(e.id);
          return t != null &&
            _(o("WAWebChatCollection").ChatCollection.get(t.id.remote)) &&
            y(t)
            ? t
            : null;
        })
      );
    }
    function y(e) {
      var t = e.mediaData.mediaStage;
      return (
        t !== o("WAWebMediaTypes").MediaDataStage.ERROR_MISSING &&
        t !== o("WAWebMediaTypes").MediaDataStage.ERROR_UNSUPPORTED &&
        o("WAWebMsgActionCapability").hasRetrievableMedia(e)
      );
    }
    ((l.SENT_IMAGE_WINDOW_SEC = e),
      (l.createSentImageReader = u),
      (l.isCurrentSentImage = m),
      (l.isSentImageRow = p));
  },
  98,
);
