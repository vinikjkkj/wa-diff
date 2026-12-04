__d(
  "WAWebBizBroadcastSentImageMedia",
  [
    "WAWebChatCollection",
    "WAWebDBMessageFindLocal",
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
                return m(t, e);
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
                return p(e, a);
              })
              .sort(function (e, t) {
                return (
                  o("WAWebMsgGetters").getT(t) - o("WAWebMsgGetters").getT(e)
                );
              }),
            l = await _(i);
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
      };
    }
    function c(e) {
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
        o("WAWebViewModeUtils").isViewModeVisibleInSurface(
          o("WAWebViewMode.flow").ViewModeSurface.CHAT,
          e.viewMode,
        )
      );
    }
    function d(e) {
      var t;
      return (
        e != null &&
        !e.isLocked &&
        ((t = e.limitSharing) == null ? void 0 : t.sharingLimited) !== !0 &&
        !o("WAWebLimitSharingGatingUtils").isChatAcp2Restricted(e)
      );
    }
    async function m(e, t) {
      var n,
        r = await o("WAWebDBMessageFindLocal").getMediaMessagesWithLinkFlag(
          s,
          e.cursor,
          e.hasLink,
          t,
        ),
        a = r.cursor,
        i = r.msgs;
      (n = e.buffer).push.apply(n, i.filter(c));
      var l = i.at(-1);
      ((e.cursor = a),
        l != null && (e.lastT = o("WAWebMsgGetters").getT(l)),
        (e.done = a == null || i.length < s || e.lastT < t));
    }
    function p(e, t) {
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
    async function _(e) {
      var t = e.filter(function (e) {
          return d(o("WAWebChatCollection").ChatCollection.get(e.id.remote));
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
            d(o("WAWebChatCollection").ChatCollection.get(t.id.remote)) &&
            f(t)
            ? t
            : null;
        })
      );
    }
    function f(e) {
      var t = e.mediaData.mediaStage;
      return (
        t !== o("WAWebMediaTypes").MediaDataStage.ERROR_MISSING &&
        t !== o("WAWebMediaTypes").MediaDataStage.ERROR_UNSUPPORTED &&
        o("WAWebMsgActionCapability").hasRetrievableMedia(e)
      );
    }
    ((l.SENT_IMAGE_WINDOW_SEC = e),
      (l.createSentImageReader = u),
      (l.isSentImageRow = c));
  },
  98,
);
