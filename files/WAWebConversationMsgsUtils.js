__d(
  "WAWebConversationMsgsUtils",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebChatGetters",
    "WAWebCommonMsgUtils",
    "WAWebEnvironment",
    "WAWebFrontendChatGetters",
    "WAWebFrontendMsgGetters",
    "WAWebMsgCollection",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebProtobufsMdStorageMsgRowOpaqueData.pb",
    "WAWebRenderCursor",
    "WAWebSystemMessagePluginIsHidden",
    "WAWebThreadModelResolver",
    "WAWebThreadMsgUtils",
    "WAWebViewMode.flow",
    "WAWebViewModeUtils",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(e) {
      var t;
      return (t = e.getBubbleElement == null ? void 0 : e.getBubbleElement()) !=
        null
        ? t
        : e.getContainerElement();
    }
    function c(e, t) {
      return (
        e === !0 &&
        t.every(function (e) {
          return o("WAWebCommonMsgUtils").isNotificationType(e.type, e.subtype);
        })
      );
    }
    function d(e) {
      return e == null
        ? null
        : e.key != null
          ? babelHelpers.extends({}, e, {
              msg: o("WAWebMsgCollection").MsgCollection.get(e.key),
            })
          : e;
    }
    function m(e) {
      var t = e.msgLoadState;
      return {
        noEarlierMsgs: t.noEarlierMsgs,
        isLoadingEarlierMsgs: t.isLoadingEarlierMsgs,
        isLoadingRecentMsgs: t.isLoadingRecentMsgs,
        isLoadingAroundMsgs: t.isLoadingAroundMsgs,
        contextLoaded: t.contextLoaded,
        isRepairingMsgHistory: t.isRepairingMsgHistory,
      };
    }
    function p(t, n, r, a) {
      var i = o("WAWebThreadModelResolver").resolveThreadOrChat(t, a),
        l =
          r.noEarlierMsgs &&
          o("WAWebFrontendChatGetters").getShouldAppearInList(t) &&
          n &&
          i.msgChunks.some(function (e) {
            return e.some(function (t) {
              return t.getMsgChunk(a != null ? a : void 0) === e;
            });
          });
      return (
        l &&
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "MRM noEarlierMsgs chat=",
                  " threadId=",
                  " chunks=",
                  " msgs=",
                  "",
                ])),
              String(t.id),
              String(a != null ? a : ""),
              i.msgChunks.length,
              i.msgs.length,
            )
            .sendLogs("noEarlierMsgs-error"),
        l
      );
    }
    function _(e, t) {
      var n = e.chat,
        r = e.focusCtx,
        a = e.msgCollection,
        i = d(r) || f(e, t),
        l = i == null ? void 0 : i.msg,
        s = l == null ? void 0 : l.id;
      return {
        cursor: o("WAWebRenderCursor").RenderCursor.create({
          msgCollection: a,
          focusedMsgKey: s,
          type: o("WAWebChatGetters").getIsGroup(n)
            ? o("WAWebRenderCursor").RENDER_CURSOR.GROUP_CONVERSATION
            : o("WAWebRenderCursor").RENDER_CURSOR.CONVERSATION,
        }),
        focusCtx: i,
      };
    }
    function f(e, t) {
      var n = e.chat,
        r = e.focusCtx,
        a = e.msgCollection,
        i;
      if (
        (n.unreadCount ? (i = n.unreadCount) : (i = t), !((r && !g(e)) || !i))
      ) {
        var l = a
            .filter(function (e) {
              return o("WAWebMsgGetters").countsTowardChatUnread(e);
            })
            .reverse()
            .slice(0, i),
          u;
        if (l.length === i) u = l[l.length - 1];
        else return;
        var c = n.unreadDividerOffset;
        if (c > 0) {
          var d = a.filter(Boolean).reverse(),
            m = d.indexOf(u);
          d.slice(m + 1, m + c + 1).every(function (e) {
            return !!o("WAWebFrontendMsgGetters").getAsRevoked(e);
          })
            ? (u = d[m + c])
            : o("WALogger")
                .ERROR(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "invalid unreadDividerOffset: ",
                      "",
                    ])),
                  c,
                )
                .sendLogs("invalid-unread-divider-offset", { sampling: 0.001 });
        }
        return {
          msg: u,
          isUnreadDivider: o(
            "WAWebFrontendChatGetters",
          ).getShouldShowUnreadDivider(n),
          highlightMsg: !1,
        };
      }
    }
    function g(e) {
      var t = o("WAWebThreadModelResolver").resolveThreadOrChat(
        e.chat,
        e.threadId,
      );
      return t.msgs === e.msgCollection;
    }
    function h(e) {
      return (
        o("WAWebMsgGetters").getIsSentByMe(e) &&
        (o("WAWebMsgGetters").getLocal(e) || !r("justknobx")._("6643"))
      );
    }
    function y(e) {
      return C({
        isBroadcast: o("WAWebChatGetters").getIsBroadcast(e),
        isGroup: o("WAWebChatGetters").getIsGroup(e),
        isUser: o("WAWebChatGetters").getIsUser(e),
      });
    }
    function C(e) {
      var t = e.isBroadcast,
        n = e.isGroup,
        a = e.isUser,
        i = a || n || t;
      return i
        ? r("WAWebEnvironment").isWindows === !0
          ? !0
          : o("WAWebABProps").getABPropConfigValue(
              "wa_web_hybrid_simple_chat_conversation_context_menu_enabled",
            ) === !0
        : !1;
    }
    function b(e) {
      var t = e.msg,
        n = e.msgCollection,
        r = e.threadId;
      return !o("WAWebViewModeUtils").isViewModeVisibleInSurface(
        o("WAWebViewMode.flow").ViewModeSurface.CHAT,
        t.viewMode,
      ) ||
        o("WAWebSystemMessagePluginIsHidden").isSystemMessageHidden(
          t.type,
          t.subtype,
        )
        ? !1
        : r == null || n.threadId != null
          ? !0
          : o("WAWebThreadMsgUtils").isMsgInThread(t, r) ||
            o("WAWebThreadMsgUtils").isMsgRootOfThread(t, r);
    }
    function v(e, t) {
      if (t != null || e.length < 2) return e;
      var n = e.find(function (e) {
        return S(
          e,
          o("WAWebProtobufsMdStorageMsgRowOpaqueData.pb")
            .MsgOpaqueData$OpeningEncryptionNoticeOrigin.OMITTED_HISTORY,
        );
      });
      return n == null ||
        !o("WAWebABProps").getABPropConfigValue(
          "md_omitted_conversation_metadata_enabled",
        )
        ? e
        : e.filter(function (e) {
            return (
              !S(
                e,
                o("WAWebProtobufsMdStorageMsgRowOpaqueData.pb")
                  .MsgOpaqueData$OpeningEncryptionNoticeOrigin.WEB,
              ) || !e.id.remote.equals(n.id.remote)
            );
          });
    }
    function S(e, t) {
      return (
        e.type === o("WAWebMsgType").MSG_TYPE.E2E_NOTIFICATION &&
        e.subtype === "encrypt" &&
        e.openingEncryptionNoticeOrigin === t
      );
    }
    ((l.getMessageAnchor = u),
      (l.shouldAlignConversationTopWhenEmpty = c),
      (l.validateFocusCtx = d),
      (l.getMsgLoadState = m),
      (l.noEarlierMsgStateIsIncorrect = p),
      (l.getInitialCursorAndFocusContext = _),
      (l.getUnreadFocusCtx = f),
      (l.isMostRecentCMC = g),
      (l.shouldJumpToBottomForNewOwnMsg = h),
      (l.isSimplifiedChatConversationMenuEnabled = y),
      (l.isSimplifiedChatConversationMenuEnabledFor = C),
      (l.isMsgVisibleInConversation = b),
      (l.dedupeOmittedHistoryOpeningNotice = v));
  },
  98,
);
