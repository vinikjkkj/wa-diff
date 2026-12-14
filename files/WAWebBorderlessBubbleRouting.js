__d(
  "WAWebBorderlessBubbleRouting",
  [
    "WAWebAck",
    "WAWebApi",
    "WAWebApiParse",
    "WAWebBotDisplayNameOverride",
    "WAWebBotGenTypingIndicatorMsg",
    "WAWebBotUtils",
    "WAWebChatGetters",
    "WAWebDisplayType",
    "WAWebFrontendMsgGetters",
    "WAWebInstantMsgTypes",
    "WAWebMediaLinkPreviewContainer.react",
    "WAWebMessagePosition",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebParseCallLinkType",
    "WAWebQuotedMsgModelUtils",
    "WAWebSearchTheWebGetSupportedSearchOptions",
    "WAWebTextBubbleRouting",
    "WAWebUtilsShouldShowVideoPreview",
    "WAWebWamEnumTsSurface",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(e, t) {
      return c(e, t) != null;
    }
    function c(e, t) {
      return d(e, t)
        ? o("WAWebMsgGetters").getType(e) === o("WAWebMsgType").MSG_TYPE.CHAT &&
          D(e)
          ? "text"
          : f(e)
            ? "media"
            : null
        : null;
    }
    function d(e, t) {
      return _(e, t) && y(e) == null;
    }
    function m(e, t) {
      var n;
      return !p.includes(o("WAWebMsgGetters").getType(e)) || !_(e, t)
        ? null
        : (n = y(e)) != null
          ? n
          : c(e, t) == null
            ? "unsupported_content"
            : null;
    }
    var p = [
      (e = o("WAWebMsgType")).MSG_TYPE.CHAT,
      e.MSG_TYPE.IMAGE,
      e.MSG_TYPE.VIDEO,
    ];
    function _(e, t) {
      return (
        (t != null ? t : o("WAWebDisplayType").DISPLAY_TYPE.CONVERSATION) ===
          o("WAWebDisplayType").DISPLAY_TYPE.CONVERSATION &&
        o("WAWebFrontendMsgGetters").getMaybeChat(e) != null &&
        !o("WAWebMsgGetters").getIsNotification(e) &&
        !g(e)
      );
    }
    function f(e) {
      var t = o("WAWebMsgGetters").getType(e);
      return (
        (t === o("WAWebMsgType").MSG_TYPE.IMAGE ||
          t === o("WAWebMsgType").MSG_TYPE.VIDEO) &&
        e.mediaData != null &&
        e.isViewOnce !== !0 &&
        !o("WAWebMsgGetters").getSupportsMessageFooter(e) &&
        !o("WAWebFrontendMsgGetters").getHasTemplateButtons(e)
      );
    }
    function g(e) {
      var t = o("WAWebMsgGetters").getType(e);
      return (
        h.includes(t) ||
        o("WAWebInstantMsgTypes").isInstantMsgType(t) ||
        o("WAWebFrontendMsgGetters").getIsTransparentMsg(e)
      );
    }
    var h = [e.MSG_TYPE.STICKER, e.MSG_TYPE.PTV];
    function y(e) {
      var t, n;
      return (t =
        (n = C.find(function (t) {
          var n = t[1];
          return n(e);
        })) == null
          ? void 0
          : n[0]) != null
        ? t
        : null;
    }
    var C = [
      ["psa", o("WAWebMsgGetters").getIsPSA],
      ["channel_meta", E],
      ["bot_streaming", R],
      [
        "ctwa_context",
        function (e) {
          return o("WAWebMsgGetters").getCtwaContext(e) != null;
        },
      ],
      ["business_meta", L],
      [
        "ephemeral_out_of_sync",
        function (e) {
          return o("WAWebMsgGetters").getEphemeralOutOfSync(e) === !0;
        },
      ],
      [
        "legacy_context",
        function (e) {
          return !b(e);
        },
      ],
      ["forwarded_attribution", k],
      ["legacy_search_the_web", I],
      ["group_history", o("WAWebMsgGetters").getIsGroupHistoryMessageInOwnChat],
      [
        "quote",
        function (e) {
          return !T(e);
        },
      ],
      [
        "legacy_content",
        function (e) {
          return o("WAWebTextBubbleRouting").hasLegacyOnlyContent(
            o("WAWebTextBubbleRouting").readTextBubbleRoutingValues(e),
          );
        },
      ],
    ];
    function b(e) {
      if (e.invokedBotWid != null || e.associationType != null || v(e))
        return !1;
      var t = o("WAWebFrontendMsgGetters").getMaybeChat(e);
      return t != null && S(t);
    }
    function v(e) {
      var t = o("WAWebMsgGetters").getSender(e);
      return (
        t != null &&
        (t.isBot() ||
          t.isFbidBot() ||
          t.equals(o("WAWebBotUtils").META_BOT_LID_WID) ||
          o("WAWebBotUtils").isWidTeeGroupMetaBotFbidWid(t) ||
          o("WAWebBotUtils").isWidStandardGroupAgentFbidWid(t) ||
          o("WAWebBotDisplayNameOverride").getBotDisplayNameOverride(t) != null)
      );
    }
    function S(e) {
      return (
        o("WAWebTextBubbleRouting").isTextBubbleChatType(e) &&
        (o("WAWebChatGetters").getIsGroup(e) || e.contact != null)
      );
    }
    function R(e) {
      return (
        o("WAWebMsgGetters").getActiveBotMsgStreamingInProgress(e) === !0 ||
        o("WAWebMsgGetters").getSubtype(e) ===
          o("WAWebBotGenTypingIndicatorMsg").BOT_TYPING_PLACEHOLDER_MSG_SUBTYPE
      );
    }
    function L(e) {
      return (
        o("WAWebMsgGetters").getType(e) ===
          o("WAWebMsgType").MSG_TYPE.AUTOMATED_GREETING_MESSAGE ||
        o("WAWebMsgGetters").getPmCampaignId(e) != null ||
        o("WAWebMsgGetters").getIsBizBot1pResponse(e) ||
        o("WAWebMsgGetters").getBotPluginSearchQuery(e) != null
      );
    }
    function E(e) {
      var t = o("WAWebFrontendMsgGetters").getMaybeChat(e);
      return (
        o("WAWebMsgGetters").getIsNewsletterMsg(e) ||
        (o("WAWebMsgGetters").getIsSentByMe(e) &&
          t != null &&
          o("WAWebChatGetters").getIsBroadcast(t))
      );
    }
    function k(e) {
      return (
        o("WAWebMsgGetters").getForwardedNewsletterMessageInfo(e) != null ||
        o("WAWebMsgGetters").getForwardedAiBotMessageInfo(e) != null
      );
    }
    function I(e) {
      return (
        o("WAWebMsgGetters").getIsFrequentlyForwarded(e) &&
        o(
          "WAWebSearchTheWebGetSupportedSearchOptions",
        ).getSupportedSearchOptions(e).size > 0
      );
    }
    function T(e) {
      if (
        o("WAWebMsgGetters").getQuestionReplyQuotedMessage(e) != null ||
        o("WAWebQuotedMsgModelUtils").getQuotedMsgAdminGroupJid(e) != null
      )
        return !1;
      var t = o("WAWebQuotedMsgModelUtils").getQuotedMsgObj(e);
      return t == null
        ? !0
        : o("WAWebMsgGetters").getQuotedRemoteJid(e) == null && x(t);
    }
    function D(e) {
      var t = o("WAWebTextBubbleRouting").readTextBubbleRoutingValues(e),
        n = N(e, t.matchedText, t.body)
          ? babelHelpers.extends({}, t, { linkPreview: !1, matchedText: "" })
          : t;
      return o("WAWebTextBubbleRouting").canRenderTextBubble(
        babelHelpers.extends({}, n, {
          quotedMsg: null,
          shouldShowForwarded: !1,
        }),
      );
    }
    function x(e) {
      var t = e.unsafe();
      return (
        P(t) !== void 0 &&
        o("WAWebMsgGetters").getSender(t) != null &&
        !o("WAWebMsgGetters").getIsSpoiler(t) &&
        t.isViewOnce !== !0 &&
        t.latestEditMsgKey == null &&
        t.fromQuotedMsg !== !0 &&
        !$(t)
      );
    }
    function $(e) {
      var t, n, r, a;
      return (
        ((t =
          (n = o("WAWebMsgGetters").getMentionedJidList(e)) == null
            ? void 0
            : n.length) != null
          ? t
          : 0) > 0 ||
        ((r =
          (a = o("WAWebMsgGetters").getGroupMentions(e)) == null
            ? void 0
            : a.length) != null
          ? r
          : 0) > 0
      );
    }
    function P(e) {
      return (function (t) {
        if (t === o("WAWebMsgType").MSG_TYPE.CHAT) return null;
        if (t === o("WAWebMsgType").MSG_TYPE.IMAGE) return "photo";
        if (t === o("WAWebMsgType").MSG_TYPE.VIDEO)
          return e.isGif === !0 ? "gif" : "video";
        if (t === o("WAWebMsgType").MSG_TYPE.PTV) return "roundVideo";
        if (t === o("WAWebMsgType").MSG_TYPE.AUDIO) return "audio";
        if (t === o("WAWebMsgType").MSG_TYPE.PTT) return "voiceMessage";
        if (t === o("WAWebMsgType").MSG_TYPE.DOCUMENT)
          return e.isVcardOverMmsDocument === !0 ? void 0 : "document";
        if (t !== o("WAWebMsgType").MSG_TYPE.STICKER) {
          if (t === o("WAWebMsgType").MSG_TYPE.LOCATION) return "location";
          if (
            t === o("WAWebMsgType").MSG_TYPE.VCARD ||
            t === o("WAWebMsgType").MSG_TYPE.MULTI_VCARD
          )
            return "contact";
          if (t === o("WAWebMsgType").MSG_TYPE.POLL_CREATION) return "poll";
        }
      })(o("WAWebMsgGetters").getType(e));
    }
    function N(e, t, n) {
      return !o("WAWebMsgGetters").getLinkPreview(e) ||
        t == null ||
        t === "" ||
        o("WAWebMsgGetters").getType(e) !== o("WAWebMsgType").MSG_TYPE.CHAT
        ? !1
        : !r("isStringNullOrEmpty")(e.title) &&
            !A(e, t) &&
            !w(e, t) &&
            !M(e, t, n);
    }
    function M(e, t, n) {
      return (
        r("WAWebUtilsShouldShowVideoPreview")(e) ||
        o("WAWebApiParse").isStickerPackURL(n != null ? n : "") ||
        F.includes(
          o("WAWebApiParse").parseAPICmd(
            t,
            o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_THREAD,
          ).resultType,
        ) ||
        r("WAWebParseCallLinkType")(t, !0) != null ||
        o("WAWebMsgGetters").getPaymentLinkPreviewMetaTags(e) != null
      );
    }
    function w(e, t) {
      return o("WAWebFrontendMsgGetters")
        .getLinksInFullText(e)
        .some(function (e) {
          var n;
          return (
            !!((n = e.suspiciousCharacters) != null && n.size) && e.url === t
          );
        });
    }
    function A(e, t) {
      if (!o("WAWebMsgGetters").getLinkPreview(e) || t == null || t === "")
        return !1;
      var n = o("WAWebMediaLinkPreviewContainer.react").getHostnameForUrl(t);
      return (
        n != null &&
        !o("WAWebFrontendMsgGetters")
          .getLinksInFullText(e)
          .some(function (e) {
            return (
              o("WAWebMediaLinkPreviewContainer.react").getHostnameForUrl(
                e.url,
              ) === n
            );
          })
      );
    }
    var F = [
      (s = o("WAWebApi")).APICmd.CALL_LINK,
      s.APICmd.CATALOG,
      s.APICmd.GROUP_INVITE,
      s.APICmd.NEWSLETTER,
      s.APICmd.PAYMENT_LINK,
      s.APICmd.SHARABLE_EVENT_LINK,
      s.APICmd.STICKER_PACK,
    ];
    function O(e) {
      return e === o("WAWebMessagePosition").MsgPosition.FRONT
        ? "first"
        : e === o("WAWebMessagePosition").MsgPosition.MID
          ? "middle"
          : e === o("WAWebMessagePosition").MsgPosition.END
            ? "last"
            : e === o("WAWebMessagePosition").MsgPosition.SINGLE
              ? "single"
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function B(e, t) {
      return t
        ? "failed"
        : e < o("WAWebAck").ACK.SENT
          ? "pending"
          : e === o("WAWebAck").ACK.SENT
            ? "sent"
            : e === o("WAWebAck").ACK.RECEIVED
              ? "delivered"
              : "read";
    }
    ((l.isBorderlessCandidate = u),
      (l.getBorderlessKind = c),
      (l.getCountedDenyReason = m),
      (l.getBorderlessDenyReason = y),
      (l.isBorderlessQuote = x),
      (l.getBorderlessQuoteMediaType = P),
      (l.canDrawBorderlessLinkPreview = N),
      (l.getBorderlessRunPosition = O),
      (l.getBorderlessStatus = B));
  },
  98,
);
