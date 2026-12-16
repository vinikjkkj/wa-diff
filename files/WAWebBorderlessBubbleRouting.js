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
    "WAWebProtobufsE2E.pb",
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
      return g(e, t) ? d(e) : null;
    }
    function d(e) {
      var t, n;
      return (t =
        (n = m.find(function (t) {
          var n = t[1];
          return n(e);
        })) == null
          ? void 0
          : n[0]) != null
        ? t
        : null;
    }
    var m = [
      [
        "text",
        function (e) {
          return (
            o("WAWebMsgGetters").getType(e) ===
              o("WAWebMsgType").MSG_TYPE.CHAT && O(e)
          );
        },
      ],
      ["media", b],
      ["placeholder", p],
      [
        "content",
        function (e) {
          return f(e) != null;
        },
      ],
    ];
    function p(e) {
      return (function (t) {
        return t === o("WAWebMsgType").MSG_TYPE.REVOKED ||
          t === o("WAWebMsgType").MSG_TYPE.UNKNOWN
          ? !0
          : t === o("WAWebMsgType").MSG_TYPE.CIPHERTEXT
            ? !_.includes(o("WAWebMsgGetters").getSubtype(e))
            : !1;
      })(o("WAWebMsgGetters").getType(e));
    }
    var _ = [
      "acp_unavailable_fanout",
      "bot_unavailable_fanout",
      "hosted_unavailable_fanout",
      "view_once_unavailable_fanout",
    ];
    function f(e) {
      return (function (t) {
        return t === o("WAWebMsgType").MSG_TYPE.CIPHERTEXT ||
          t === o("WAWebMsgType").MSG_TYPE.REVOKED ||
          t === o("WAWebMsgType").MSG_TYPE.UNKNOWN
          ? null
          : (t === o("WAWebMsgType").MSG_TYPE.IMAGE ||
                t === o("WAWebMsgType").MSG_TYPE.VIDEO ||
                t === o("WAWebMsgType").MSG_TYPE.PTT) &&
              e.isViewOnce === !0
            ? { layout: "padded", metaPlacement: "ownLine", width: "hug" }
            : t === o("WAWebMsgType").MSG_TYPE.ALBUM ||
                t === o("WAWebMsgType").MSG_TYPE.IMAGE ||
                t === o("WAWebMsgType").MSG_TYPE.VIDEO
              ? null
              : t === o("WAWebMsgType").MSG_TYPE.LOCATION
                ? { layout: "inset", metaPlacement: "ownLine", width: "medium" }
                : t === o("WAWebMsgType").MSG_TYPE.PTT ||
                    t === o("WAWebMsgType").MSG_TYPE.AUDIO
                  ? {
                      layout: "padded",
                      metaPlacement: "inContent",
                      width: "medium",
                    }
                  : t === o("WAWebMsgType").MSG_TYPE.POLL_CREATION ||
                      t === o("WAWebMsgType").MSG_TYPE.POLL_RESULT_SNAPSHOT
                    ? {
                        layout: "padded",
                        metaPlacement: "ownLine",
                        width: "medium",
                      }
                    : t === o("WAWebMsgType").MSG_TYPE.CHAT ||
                        t === o("WAWebMsgType").MSG_TYPE.HSM ||
                        t ===
                          o("WAWebMsgType").MSG_TYPE.TEMPLATE_BUTTON_REPLY ||
                        t === o("WAWebMsgType").MSG_TYPE.LIST_RESPONSE ||
                        t === o("WAWebMsgType").MSG_TYPE.BUTTONS_RESPONSE
                      ? {
                          layout: "padded",
                          metaPlacement: "lastLine",
                          width: "hug",
                        }
                      : {
                          layout: "padded",
                          metaPlacement: "ownLine",
                          width: "hug",
                        };
      })(o("WAWebMsgGetters").getType(e));
    }
    function g(e, t) {
      return C(e, t) && R(e) == null;
    }
    function h(e, t) {
      var n;
      return !y.includes(o("WAWebMsgGetters").getType(e)) || !C(e, t)
        ? null
        : (n = R(e)) != null
          ? n
          : c(e, t) == null
            ? "unsupported_content"
            : null;
    }
    var y = [
      (e = o("WAWebMsgType")).MSG_TYPE.CHAT,
      e.MSG_TYPE.IMAGE,
      e.MSG_TYPE.VIDEO,
    ];
    function C(e, t) {
      return (
        (t != null ? t : o("WAWebDisplayType").DISPLAY_TYPE.CONVERSATION) ===
          o("WAWebDisplayType").DISPLAY_TYPE.CONVERSATION &&
        o("WAWebFrontendMsgGetters").getMaybeChat(e) != null &&
        !o("WAWebMsgGetters").getIsNotification(e) &&
        !v(e)
      );
    }
    function b(e) {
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
    function v(e) {
      var t = o("WAWebMsgGetters").getType(e);
      return (
        S.includes(t) ||
        o("WAWebInstantMsgTypes").isInstantMsgType(t) ||
        o("WAWebFrontendMsgGetters").getIsTransparentMsg(e)
      );
    }
    var S = [e.MSG_TYPE.STICKER, e.MSG_TYPE.PTV];
    function R(e) {
      var t, n;
      return (t =
        (n = L.find(function (t) {
          var n = t[1];
          return n(e);
        })) == null
          ? void 0
          : n[0]) != null
        ? t
        : null;
    }
    var L = [
      ["psa", o("WAWebMsgGetters").getIsPSA],
      ["channel_meta", M],
      ["bot_streaming", T],
      [
        "ctwa_context",
        function (e) {
          return o("WAWebMsgGetters").getCtwaContext(e) != null;
        },
      ],
      ["business_meta", N],
      [
        "ephemeral_out_of_sync",
        function (e) {
          return o("WAWebMsgGetters").getEphemeralOutOfSync(e) === !0;
        },
      ],
      [
        "legacy_context",
        function (e) {
          return !E(e);
        },
      ],
      ["forwarded_attribution", w],
      ["legacy_search_the_web", A],
      ["group_history", o("WAWebMsgGetters").getIsGroupHistoryMessageInOwnChat],
      [
        "quote",
        function (e) {
          return !F(e);
        },
      ],
      ["content_action_row", D],
      ["legacy_link_preview", P],
      [
        "legacy_content",
        function (e) {
          return o("WAWebTextBubbleRouting").hasLegacyOnlyContent(
            o("WAWebTextBubbleRouting").readTextBubbleRoutingValues(e),
          );
        },
      ],
    ];
    function E(e) {
      if (e.invokedBotWid != null || e.associationType != null || k(e))
        return !1;
      var t = o("WAWebFrontendMsgGetters").getMaybeChat(e);
      return t != null && I(t);
    }
    function k(e) {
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
    function I(e) {
      return (
        o("WAWebTextBubbleRouting").isTextBubbleChatType(e) &&
        (o("WAWebChatGetters").getIsGroup(e) || e.contact != null)
      );
    }
    function T(e) {
      return (
        o("WAWebMsgGetters").getActiveBotMsgStreamingInProgress(e) === !0 ||
        o("WAWebMsgGetters").getSubtype(e) ===
          o("WAWebBotGenTypingIndicatorMsg").BOT_TYPING_PLACEHOLDER_MSG_SUBTYPE
      );
    }
    function D(e) {
      var t = o("WAWebMsgGetters").getType(e);
      return (
        $.includes(t) ||
        o("WAWebFrontendMsgGetters").getHasTemplateButtons(e) ||
        o("WAWebQuotedMsgModelUtils").getQuotedMsgAdminParentGroupJid(e) !=
          null ||
        (t === o("WAWebMsgType").MSG_TYPE.CHAT &&
          x(o("WAWebMsgGetters").getMatchedText(e)))
      );
    }
    function x(e) {
      return e == null || e === ""
        ? !1
        : z.includes(
            o("WAWebApiParse").parseAPICmd(
              e,
              o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_THREAD,
            ).resultType,
          ) || r("WAWebParseCallLinkType")(e, !0) != null;
    }
    var $ = [
      e.MSG_TYPE.DOCUMENT,
      e.MSG_TYPE.EVENT_CREATION,
      e.MSG_TYPE.GROUPS_V4_INVITE,
      e.MSG_TYPE.INTERACTIVE,
      e.MSG_TYPE.LIST,
      e.MSG_TYPE.MULTI_VCARD,
      e.MSG_TYPE.NATIVE_FLOW,
      e.MSG_TYPE.NEWSLETTER_ADMIN_INVITE,
      e.MSG_TYPE.NEWSLETTER_FOLLOWER_INVITE,
      e.MSG_TYPE.NEWSLETTER_QUESTION_RESPONSE,
      e.MSG_TYPE.ORDER,
      e.MSG_TYPE.PAYMENT,
      e.MSG_TYPE.POLL_CREATION,
      e.MSG_TYPE.PRODUCT,
      e.MSG_TYPE.REQUEST_PHONE_NUMBER,
      e.MSG_TYPE.RICH_RESPONSE,
      e.MSG_TYPE.SHARABLE_EVENT_INVITE,
      e.MSG_TYPE.STICKER_PACK,
      e.MSG_TYPE.VCARD,
    ];
    function P(e) {
      var t = o("WAWebMsgGetters").getMatchedText(e);
      return o("WAWebMsgGetters").getType(e) !==
        o("WAWebMsgType").MSG_TYPE.CHAT ||
        !o("WAWebMsgGetters").getLinkPreview(e) ||
        r("isStringNullOrEmpty")(t) ||
        G(e, t)
        ? !1
        : o("WAWebMsgGetters").getRichPreviewType(e) !==
            o("WAWebProtobufsE2E.pb").Message$ExtendedTextMessage$PreviewType
              .NONE || !U(e, t, o("WAWebMsgGetters").getBody(e));
    }
    function N(e) {
      return (
        o("WAWebMsgGetters").getType(e) ===
          o("WAWebMsgType").MSG_TYPE.AUTOMATED_GREETING_MESSAGE ||
        o("WAWebMsgGetters").getPmCampaignId(e) != null ||
        o("WAWebMsgGetters").getIsBizBot1pResponse(e) ||
        o("WAWebMsgGetters").getBotPluginSearchQuery(e) != null
      );
    }
    function M(e) {
      var t = o("WAWebFrontendMsgGetters").getMaybeChat(e);
      return (
        o("WAWebMsgGetters").getIsNewsletterMsg(e) ||
        (o("WAWebMsgGetters").getIsSentByMe(e) &&
          t != null &&
          o("WAWebChatGetters").getIsBroadcast(t))
      );
    }
    function w(e) {
      return (
        o("WAWebMsgGetters").getForwardedNewsletterMessageInfo(e) != null ||
        o("WAWebMsgGetters").getForwardedAiBotMessageInfo(e) != null
      );
    }
    function A(e) {
      return (
        o("WAWebMsgGetters").getIsFrequentlyForwarded(e) &&
        o(
          "WAWebSearchTheWebGetSupportedSearchOptions",
        ).getSupportedSearchOptions(e).size > 0
      );
    }
    function F(e) {
      if (
        o("WAWebMsgGetters").getQuestionReplyQuotedMessage(e) != null ||
        o("WAWebQuotedMsgModelUtils").getQuotedMsgAdminGroupJid(e) != null
      )
        return !1;
      var t = o("WAWebQuotedMsgModelUtils").getQuotedMsgObj(e);
      return t == null
        ? !0
        : o("WAWebMsgGetters").getQuotedRemoteJid(e) == null && B(t);
    }
    function O(e) {
      var t = o("WAWebTextBubbleRouting").readTextBubbleRoutingValues(e),
        n = U(e, t.matchedText, t.body)
          ? babelHelpers.extends({}, t, { linkPreview: !1, matchedText: "" })
          : t;
      return o("WAWebTextBubbleRouting").canRenderTextBubble(
        babelHelpers.extends({}, n, {
          quotedMsg: null,
          shouldShowForwarded: !1,
        }),
      );
    }
    function B(e) {
      var t = e.unsafe();
      return (
        q(t) !== void 0 &&
        o("WAWebMsgGetters").getSender(t) != null &&
        !o("WAWebMsgGetters").getIsSpoiler(t) &&
        t.isViewOnce !== !0 &&
        t.latestEditMsgKey == null &&
        t.fromQuotedMsg !== !0 &&
        !W(t)
      );
    }
    function W(e) {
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
    function q(e) {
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
    function U(e, t, n) {
      return !o("WAWebMsgGetters").getLinkPreview(e) ||
        t == null ||
        t === "" ||
        o("WAWebMsgGetters").getType(e) !== o("WAWebMsgType").MSG_TYPE.CHAT
        ? !1
        : !r("isStringNullOrEmpty")(e.title) &&
            !G(e, t) &&
            !H(e, t) &&
            !V(e, t, n);
    }
    function V(e, t, n) {
      return (
        r("WAWebUtilsShouldShowVideoPreview")(e) ||
        o("WAWebApiParse").isStickerPackURL(n != null ? n : "") ||
        z.includes(
          o("WAWebApiParse").parseAPICmd(
            t,
            o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_THREAD,
          ).resultType,
        ) ||
        r("WAWebParseCallLinkType")(t, !0) != null ||
        o("WAWebMsgGetters").getPaymentLinkPreviewMetaTags(e) != null
      );
    }
    function H(e, t) {
      return o("WAWebFrontendMsgGetters")
        .getLinksInFullText(e)
        .some(function (e) {
          var n;
          return (
            !!((n = e.suspiciousCharacters) != null && n.size) && e.url === t
          );
        });
    }
    function G(e, t) {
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
    var z = [
      (s = o("WAWebApi")).APICmd.CALL_LINK,
      s.APICmd.CATALOG,
      s.APICmd.GROUP_INVITE,
      s.APICmd.NEWSLETTER,
      s.APICmd.PAYMENT_LINK,
      s.APICmd.SHARABLE_EVENT_LINK,
      s.APICmd.STICKER_PACK,
    ];
    function j(e) {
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
    function K(e, t) {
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
      (l.getBorderlessContentProps = f),
      (l.getCountedDenyReason = h),
      (l.getBorderlessDenyReason = R),
      (l.isBorderlessQuote = B),
      (l.getBorderlessQuoteMediaType = q),
      (l.canDrawBorderlessLinkPreview = U),
      (l.getBorderlessRunPosition = j),
      (l.getBorderlessStatus = K));
  },
  98,
);
