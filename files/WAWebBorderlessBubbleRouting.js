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
    "WAWebStickerMimeUtils",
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
      return y(e, t) ? d(e) : null;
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
              o("WAWebMsgType").MSG_TYPE.CHAT &&
            !w(e) &&
            H(e)
          );
        },
      ],
      ["media", L],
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
                ? g(e)
                : t === o("WAWebMsgType").MSG_TYPE.DOCUMENT ||
                    t === o("WAWebMsgType").MSG_TYPE.EVENT_CREATION ||
                    t === o("WAWebMsgType").MSG_TYPE.SHARABLE_EVENT_INVITE ||
                    t === o("WAWebMsgType").MSG_TYPE.STICKER_PACK
                  ? {
                      layout: "inset",
                      metaPlacement: "ownLine",
                      width: "medium",
                    }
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
                      : t === o("WAWebMsgType").MSG_TYPE.CHAT && w(e)
                        ? {
                            layout: "padded",
                            metaPlacement: "ownLine",
                            width: "medium",
                          }
                        : t === o("WAWebMsgType").MSG_TYPE.CHAT ||
                            t === o("WAWebMsgType").MSG_TYPE.HSM ||
                            t ===
                              o("WAWebMsgType").MSG_TYPE
                                .TEMPLATE_BUTTON_REPLY ||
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
    function g(e) {
      return {
        layout: h(e) ? "edgeToEdge" : "inset",
        metaPlacement: "ownLine",
        width: "medium",
      };
    }
    function h(e) {
      return (
        !o("WAWebMsgGetters").getIsLive(e) &&
        r("isStringNullOrEmpty")(o("WAWebMsgGetters").getLoc(e)) &&
        r("isStringNullOrEmpty")(o("WAWebMsgGetters").getClientUrl(e)) &&
        r("isStringNullOrEmpty")(o("WAWebMsgGetters").getCaption(e)) &&
        r("isStringNullOrEmpty")(o("WAWebMsgGetters").getFooter(e))
      );
    }
    function y(e, t) {
      return v(e, t) && k(e) == null;
    }
    function C(e, t) {
      var n, r;
      return S(e, t)
        ? (n = (r = k(e)) != null ? r : b(e)) != null
          ? n
          : d(e) == null
            ? "unsupported_content"
            : null
        : null;
    }
    function b(e) {
      return (function (t) {
        if (
          t === "unbubbled_sticker" &&
          !o("WAWebFrontendMsgGetters").getIsTransparentMsg(e)
        )
          return "bubbled_sticker";
        {
          var n = t;
          return n;
        }
      })(E(e));
    }
    function v(e, t) {
      return S(e, t) && E(e) == null;
    }
    function S(e, t) {
      return (
        (t != null ? t : o("WAWebDisplayType").DISPLAY_TYPE.CONVERSATION) ===
          o("WAWebDisplayType").DISPLAY_TYPE.CONVERSATION &&
        o("WAWebFrontendMsgGetters").getMaybeChat(e) != null &&
        !o("WAWebMsgGetters").getIsNotification(e)
      );
    }
    function R(e) {
      return e.length > 1 && e.every(L) && k(e[0]) == null;
    }
    function L(e) {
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
    function E(e) {
      return (function (t) {
        if (t === o("WAWebMsgType").MSG_TYPE.STICKER)
          return "unbubbled_sticker";
        if (t === o("WAWebMsgType").MSG_TYPE.PTV)
          return "unbubbled_round_video";
        {
          var n = t;
          if (o("WAWebInstantMsgTypes").isInstantMsgType(n))
            return "unbubbled_instant";
        }
        return o("WAWebFrontendMsgGetters").getIsTransparentMsg(e)
          ? t === o("WAWebMsgType").MSG_TYPE.CHAT
            ? "unbubbled_large_emoji"
            : "unbubbled_transparent"
          : null;
      })(o("WAWebMsgGetters").getType(e));
    }
    function k(e) {
      var t, n;
      return (t =
        (n = I.find(function (t) {
          var n = t[1];
          return n(e);
        })) == null
          ? void 0
          : n[0]) != null
        ? t
        : null;
    }
    var I = [
      ["psa", o("WAWebMsgGetters").getIsPSA],
      ["channel_meta", W],
      ["received_broadcast", o("WAWebMsgGetters").getBroadcast],
      ["bot_streaming", $],
      [
        "ctwa_context",
        function (e) {
          return o("WAWebMsgGetters").getCtwaContext(e) != null;
        },
      ],
      ["business_meta", B],
      [
        "ephemeral_out_of_sync",
        function (e) {
          return o("WAWebMsgGetters").getEphemeralOutOfSync(e) === !0;
        },
      ],
      [
        "legacy_context",
        function (e) {
          return !T(e);
        },
      ],
      ["forwarded_attribution", q],
      ["legacy_search_the_web", U],
      ["group_history", o("WAWebMsgGetters").getIsGroupHistoryMessageInOwnChat],
      [
        "quote",
        function (e) {
          return !V(e);
        },
      ],
      ["content_action_row", P],
      ["legacy_link_preview", O],
      [
        "legacy_content",
        function (e) {
          return o("WAWebTextBubbleRouting").hasLegacyOnlyContent(
            o("WAWebTextBubbleRouting").readTextBubbleRoutingValues(e),
          );
        },
      ],
      ["legacy_content", N],
    ];
    function T(e) {
      if (e.invokedBotWid != null || e.associationType != null || D(e))
        return !1;
      var t = o("WAWebFrontendMsgGetters").getMaybeChat(e);
      return t != null && x(t);
    }
    function D(e) {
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
    function x(e) {
      return (
        o("WAWebTextBubbleRouting").isTextBubbleChatType(e) &&
        (o("WAWebChatGetters").getIsGroup(e) || e.contact != null)
      );
    }
    function $(e) {
      return (
        o("WAWebMsgGetters").getActiveBotMsgStreamingInProgress(e) === !0 ||
        o("WAWebMsgGetters").getSubtype(e) ===
          o("WAWebBotGenTypingIndicatorMsg").BOT_TYPING_PLACEHOLDER_MSG_SUBTYPE
      );
    }
    function P(e) {
      var t = o("WAWebMsgGetters").getType(e);
      return (
        F.includes(t) ||
        o("WAWebFrontendMsgGetters").getHasTemplateButtons(e) ||
        o("WAWebQuotedMsgModelUtils").getQuotedMsgAdminParentGroupJid(e) !=
          null ||
        (t === o("WAWebMsgType").MSG_TYPE.DOCUMENT &&
          e.isVcardOverMmsDocument === !0) ||
        (t === o("WAWebMsgType").MSG_TYPE.CHAT &&
          M(o("WAWebMsgGetters").getMatchedText(e)) &&
          !w(e))
      );
    }
    function N(e) {
      var t = o("WAWebMsgGetters").getType(e);
      return (
        (t === o("WAWebMsgType").MSG_TYPE.NEWSLETTER_ADMIN_INVITE &&
          o("WAWebMsgGetters").getNewsletterAdminInviteInfo(e) == null) ||
        (t === o("WAWebMsgType").MSG_TYPE.NEWSLETTER_FOLLOWER_INVITE &&
          o("WAWebMsgGetters").getNewsletterFollowerInviteInfo(e) == null)
      );
    }
    function M(e) {
      return e == null || e === ""
        ? !1
        : ee.includes(
            o("WAWebApiParse").parseAPICmd(
              e,
              o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_THREAD,
            ).resultType,
          ) || r("WAWebParseCallLinkType")(e, !0) != null;
    }
    function w(e) {
      var t = o("WAWebMsgGetters").getMatchedText(e);
      return o("WAWebMsgGetters").getType(e) !==
        o("WAWebMsgType").MSG_TYPE.CHAT ||
        !o("WAWebMsgGetters").getLinkPreview(e) ||
        r("isStringNullOrEmpty")(t)
        ? !1
        : A.includes(
            o("WAWebApiParse").parseAPICmd(
              t,
              o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_THREAD,
            ).resultType,
          ) || r("WAWebParseCallLinkType")(t, !0) != null;
    }
    var A = [
        (e = o("WAWebApi")).APICmd.CALL_LINK,
        e.APICmd.CATALOG,
        e.APICmd.GROUP_INVITE,
        e.APICmd.NEWSLETTER,
        e.APICmd.STICKER_PACK,
      ],
      F = [
        (s = o("WAWebMsgType")).MSG_TYPE.INTERACTIVE,
        s.MSG_TYPE.LIST,
        s.MSG_TYPE.NATIVE_FLOW,
        s.MSG_TYPE.NEWSLETTER_QUESTION_RESPONSE,
        s.MSG_TYPE.ORDER,
        s.MSG_TYPE.PAYMENT,
        s.MSG_TYPE.PRODUCT,
        s.MSG_TYPE.REQUEST_PHONE_NUMBER,
        s.MSG_TYPE.RICH_RESPONSE,
      ];
    function O(e) {
      var t = o("WAWebMsgGetters").getMatchedText(e);
      return o("WAWebMsgGetters").getType(e) !==
        o("WAWebMsgType").MSG_TYPE.CHAT ||
        !o("WAWebMsgGetters").getLinkPreview(e) ||
        r("isStringNullOrEmpty")(t) ||
        Z(e, t) ||
        w(e)
        ? !1
        : o("WAWebMsgGetters").getRichPreviewType(e) !==
            o("WAWebProtobufsE2E.pb").Message$ExtendedTextMessage$PreviewType
              .NONE || !X(e, t, o("WAWebMsgGetters").getBody(e));
    }
    function B(e) {
      return (
        o("WAWebMsgGetters").getType(e) ===
          o("WAWebMsgType").MSG_TYPE.AUTOMATED_GREETING_MESSAGE ||
        o("WAWebMsgGetters").getPmCampaignId(e) != null ||
        o("WAWebMsgGetters").getIsBizBot1pResponse(e) ||
        o("WAWebMsgGetters").getBotPluginSearchQuery(e) != null
      );
    }
    function W(e) {
      var t = o("WAWebFrontendMsgGetters").getMaybeChat(e);
      return (
        o("WAWebMsgGetters").getIsNewsletterMsg(e) ||
        (o("WAWebMsgGetters").getIsSentByMe(e) &&
          t != null &&
          o("WAWebChatGetters").getIsBroadcast(t))
      );
    }
    function q(e) {
      return (
        o("WAWebMsgGetters").getForwardedNewsletterMessageInfo(e) != null ||
        o("WAWebMsgGetters").getForwardedAiBotMessageInfo(e) != null
      );
    }
    function U(e) {
      return (
        o("WAWebMsgGetters").getIsFrequentlyForwarded(e) &&
        o(
          "WAWebSearchTheWebGetSupportedSearchOptions",
        ).getSupportedSearchOptions(e).size > 0
      );
    }
    function V(e) {
      if (
        o("WAWebMsgGetters").getQuestionReplyQuotedMessage(e) != null ||
        o("WAWebQuotedMsgModelUtils").getQuotedMsgAdminGroupJid(e) != null
      )
        return !1;
      var t = o("WAWebQuotedMsgModelUtils").getQuotedMsgObj(e);
      return t == null
        ? !0
        : o("WAWebMsgGetters").getQuotedRemoteJid(e) == null && G(t);
    }
    function H(e) {
      var t = o("WAWebTextBubbleRouting").readTextBubbleRoutingValues(e),
        n = X(e, t.matchedText, t.body)
          ? babelHelpers.extends({}, t, { linkPreview: !1, matchedText: "" })
          : t;
      return o("WAWebTextBubbleRouting").canRenderTextBubble(
        babelHelpers.extends({}, n, {
          quotedMsg: null,
          shouldShowForwarded: !1,
        }),
      );
    }
    function G(e) {
      var t = e.unsafe();
      return (
        K(t) !== void 0 &&
        o("WAWebMsgGetters").getSender(t) != null &&
        (t.isViewOnce === !0
          ? z.includes(o("WAWebMsgGetters").getType(t))
          : !o("WAWebMsgGetters").getIsSpoiler(t) && !j(t)) &&
        t.latestEditMsgKey == null &&
        t.fromQuotedMsg !== !0
      );
    }
    var z = [s.MSG_TYPE.IMAGE, s.MSG_TYPE.VIDEO, s.MSG_TYPE.PTT];
    function j(e) {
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
    function K(e) {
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
        if (t === o("WAWebMsgType").MSG_TYPE.STICKER)
          return Q(e) ? "sticker" : void 0;
        if (t === o("WAWebMsgType").MSG_TYPE.LOCATION) return "location";
        if (
          t === o("WAWebMsgType").MSG_TYPE.VCARD ||
          t === o("WAWebMsgType").MSG_TYPE.MULTI_VCARD
        )
          return "contact";
        if (t === o("WAWebMsgType").MSG_TYPE.POLL_CREATION) return "poll";
      })(o("WAWebMsgGetters").getType(e));
    }
    function Q(e) {
      return (
        e.isAnimated !== !0 &&
        e.isLottie !== !0 &&
        o("WAWebMsgGetters").getMimetype(e) !==
          o("WAWebStickerMimeUtils").WhatsAppLottieStickerMimeType
      );
    }
    function X(e, t, n) {
      return !o("WAWebMsgGetters").getLinkPreview(e) ||
        t == null ||
        t === "" ||
        o("WAWebMsgGetters").getType(e) !== o("WAWebMsgType").MSG_TYPE.CHAT
        ? !1
        : !Z(e, t) && !J(e, t) && !Y(e, t, n);
    }
    function Y(e, t, n) {
      return (
        r("WAWebUtilsShouldShowVideoPreview")(e) ||
        o("WAWebApiParse").isStickerPackURL(n != null ? n : "") ||
        ee.includes(
          o("WAWebApiParse").parseAPICmd(
            t,
            o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_THREAD,
          ).resultType,
        ) ||
        r("WAWebParseCallLinkType")(t, !0) != null ||
        o("WAWebMsgGetters").getPaymentLinkPreviewMetaTags(e) != null
      );
    }
    function J(e, t) {
      return o("WAWebFrontendMsgGetters")
        .getLinksInFullText(e)
        .some(function (e) {
          var n;
          return (
            !!((n = e.suspiciousCharacters) != null && n.size) && e.url === t
          );
        });
    }
    function Z(e, t) {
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
    var ee = [
      e.APICmd.CALL_LINK,
      e.APICmd.CATALOG,
      e.APICmd.GROUP_INVITE,
      e.APICmd.NEWSLETTER,
      e.APICmd.PAYMENT_LINK,
      e.APICmd.SHARABLE_EVENT_LINK,
      e.APICmd.STICKER_PACK,
    ];
    function te(e) {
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
    function ne(e, t) {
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
      (l.getCountedDenyReason = C),
      (l.canDrawBorderlessAlbum = R),
      (l.getBorderlessDenyReason = k),
      (l.isBorderlessQuote = G),
      (l.getBorderlessQuoteMediaType = K),
      (l.canDrawBorderlessLinkPreview = X),
      (l.getBorderlessRunPosition = te),
      (l.getBorderlessStatus = ne));
  },
  98,
);
