__d(
  "WAWebBorderlessBubbleRouting",
  [
    "WAWebABProps",
    "WAWebAck",
    "WAWebApi",
    "WAWebApiParse",
    "WAWebBotDisplayNameOverride",
    "WAWebBotGenTypingIndicatorMsg",
    "WAWebBotUtils",
    "WAWebChatGetters",
    "WAWebDisplayType",
    "WAWebForwardedBotMessageUtils",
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
    "WAWebStickerPremiumStatus",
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
            !A(e) &&
            Y(e)
          );
        },
      ],
      ["media", L],
      [
        "album",
        function (e) {
          return (
            o("WAWebMsgGetters").getType(e) === o("WAWebMsgType").MSG_TYPE.ALBUM
          );
        },
      ],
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
                      : t === o("WAWebMsgType").MSG_TYPE.STICKER
                        ? {
                            layout: "unbubbled",
                            metaPlacement: "ownLine",
                            width: "hug",
                          }
                        : t === o("WAWebMsgType").MSG_TYPE.CHAT && A(e)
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
      return b(e, t) && I(e) == null;
    }
    function C(e, t) {
      var n, r;
      return v(e, t)
        ? (n = (r = I(e)) != null ? r : E(e)) != null
          ? n
          : d(e) == null
            ? "unsupported_content"
            : null
        : null;
    }
    function b(e, t) {
      return v(e, t) && E(e) == null;
    }
    function v(e, t) {
      return (
        (t != null ? t : o("WAWebDisplayType").DISPLAY_TYPE.CONVERSATION) ===
          o("WAWebDisplayType").DISPLAY_TYPE.CONVERSATION &&
        o("WAWebFrontendMsgGetters").getMaybeChat(e) != null &&
        !o("WAWebMsgGetters").getIsNotification(e)
      );
    }
    function S(e) {
      return e.length > 1 && e.every(L) && I(e[0]) == null;
    }
    function R(e) {
      return (
        e.length > 1 &&
        e.every(function (e) {
          return (
            L(e) && o("WAWebFrontendMsgGetters").getAsAlbumAsset(e) != null
          );
        })
      );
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
        {
          var n = t;
          if (k.includes(n)) return null;
        }
        if (t === o("WAWebMsgType").MSG_TYPE.PTV)
          return "unbubbled_round_video";
        {
          var r = t;
          if (o("WAWebInstantMsgTypes").isInstantMsgType(r))
            return "unbubbled_instant";
        }
        return o("WAWebFrontendMsgGetters").getIsTransparentMsg(e)
          ? t === o("WAWebMsgType").MSG_TYPE.CHAT
            ? "unbubbled_large_emoji"
            : "unbubbled_transparent"
          : null;
      })(o("WAWebMsgGetters").getType(e));
    }
    var k = [(e = o("WAWebMsgType")).MSG_TYPE.STICKER];
    function I(e) {
      var t, n;
      return (t =
        (n = T.find(function (t) {
          var n = t[1];
          return n(e);
        })) == null
          ? void 0
          : n[0]) != null
        ? t
        : null;
    }
    var T = [
      ["psa", o("WAWebMsgGetters").getIsPSA],
      ["channel_meta", q],
      ["received_broadcast", o("WAWebMsgGetters").getBroadcast],
      ["bot_streaming", P],
      [
        "ctwa_context",
        function (e) {
          return o("WAWebMsgGetters").getCtwaContext(e) != null;
        },
      ],
      ["business_meta", W],
      [
        "ephemeral_out_of_sync",
        function (e) {
          return o("WAWebMsgGetters").getEphemeralOutOfSync(e) === !0;
        },
      ],
      [
        "legacy_context",
        function (e) {
          return !D(e);
        },
      ],
      ["forwarded_attribution", H],
      ["legacy_search_the_web", G],
      ["group_history", o("WAWebMsgGetters").getIsGroupHistoryMessageInOwnChat],
      [
        "quote",
        function (e) {
          return !z(e);
        },
      ],
      ["content_action_row", N],
      ["legacy_link_preview", B],
      ["unbubbled_sticker_overlay", U],
      ["unbubbled_forwarded", V],
      [
        "legacy_content",
        function (e) {
          return o("WAWebTextBubbleRouting").hasLegacyOnlyContent(
            o("WAWebTextBubbleRouting").readTextBubbleRoutingValues(e),
          );
        },
      ],
      ["legacy_content", M],
    ];
    function D(e) {
      if (e.invokedBotWid != null || e.associationType != null || x(e))
        return !1;
      var t = o("WAWebFrontendMsgGetters").getMaybeChat(e);
      return t != null && $(t);
    }
    function x(e) {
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
    function $(e) {
      return (
        o("WAWebTextBubbleRouting").isTextBubbleChatType(e) &&
        (o("WAWebChatGetters").getIsGroup(e) || e.contact != null)
      );
    }
    function P(e) {
      return (
        o("WAWebMsgGetters").getActiveBotMsgStreamingInProgress(e) === !0 ||
        o("WAWebMsgGetters").getSubtype(e) ===
          o("WAWebBotGenTypingIndicatorMsg").BOT_TYPING_PLACEHOLDER_MSG_SUBTYPE
      );
    }
    function N(e) {
      var t = o("WAWebMsgGetters").getType(e);
      return (
        O.includes(t) ||
        o("WAWebFrontendMsgGetters").getHasTemplateButtons(e) ||
        o("WAWebQuotedMsgModelUtils").getQuotedMsgAdminParentGroupJid(e) !=
          null ||
        (t === o("WAWebMsgType").MSG_TYPE.DOCUMENT &&
          e.isVcardOverMmsDocument === !0) ||
        (t === o("WAWebMsgType").MSG_TYPE.CHAT &&
          w(o("WAWebMsgGetters").getMatchedText(e)) &&
          !A(e))
      );
    }
    function M(e) {
      var t = o("WAWebMsgGetters").getType(e);
      return (
        (t === o("WAWebMsgType").MSG_TYPE.NEWSLETTER_ADMIN_INVITE &&
          o("WAWebMsgGetters").getNewsletterAdminInviteInfo(e) == null) ||
        (t === o("WAWebMsgType").MSG_TYPE.NEWSLETTER_FOLLOWER_INVITE &&
          o("WAWebMsgGetters").getNewsletterFollowerInviteInfo(e) == null)
      );
    }
    function w(e) {
      return e == null || e === ""
        ? !1
        : se.includes(
            o("WAWebApiParse").parseAPICmd(
              e,
              o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_THREAD,
            ).resultType,
          ) || r("WAWebParseCallLinkType")(e, !0) != null;
    }
    function A(e) {
      var t = o("WAWebMsgGetters").getMatchedText(e);
      return o("WAWebMsgGetters").getType(e) !==
        o("WAWebMsgType").MSG_TYPE.CHAT ||
        !o("WAWebMsgGetters").getLinkPreview(e) ||
        r("isStringNullOrEmpty")(t)
        ? !1
        : F.includes(
            o("WAWebApiParse").parseAPICmd(
              t,
              o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_THREAD,
            ).resultType,
          ) || r("WAWebParseCallLinkType")(t, !0) != null;
    }
    var F = [
        (s = o("WAWebApi")).APICmd.CALL_LINK,
        s.APICmd.CATALOG,
        s.APICmd.GROUP_INVITE,
        s.APICmd.NEWSLETTER,
        s.APICmd.STICKER_PACK,
      ],
      O = [
        e.MSG_TYPE.INTERACTIVE,
        e.MSG_TYPE.LIST,
        e.MSG_TYPE.NATIVE_FLOW,
        e.MSG_TYPE.NEWSLETTER_QUESTION_RESPONSE,
        e.MSG_TYPE.ORDER,
        e.MSG_TYPE.PAYMENT,
        e.MSG_TYPE.PRODUCT,
        e.MSG_TYPE.REQUEST_PHONE_NUMBER,
        e.MSG_TYPE.RICH_RESPONSE,
      ];
    function B(e) {
      var t = o("WAWebMsgGetters").getMatchedText(e);
      return o("WAWebMsgGetters").getType(e) !==
        o("WAWebMsgType").MSG_TYPE.CHAT ||
        !o("WAWebMsgGetters").getLinkPreview(e) ||
        r("isStringNullOrEmpty")(t) ||
        le(e, t) ||
        A(e)
        ? !1
        : o("WAWebMsgGetters").getRichPreviewType(e) !==
            o("WAWebProtobufsE2E.pb").Message$ExtendedTextMessage$PreviewType
              .NONE || !oe(e, t, o("WAWebMsgGetters").getBody(e));
    }
    function W(e) {
      return (
        o("WAWebMsgGetters").getType(e) ===
          o("WAWebMsgType").MSG_TYPE.AUTOMATED_GREETING_MESSAGE ||
        o("WAWebMsgGetters").getPmCampaignId(e) != null ||
        o("WAWebMsgGetters").getIsBizBot1pResponse(e) ||
        o("WAWebMsgGetters").getBotPluginSearchQuery(e) != null
      );
    }
    function q(e) {
      var t = o("WAWebFrontendMsgGetters").getMaybeChat(e);
      return (
        o("WAWebMsgGetters").getIsNewsletterMsg(e) ||
        (o("WAWebMsgGetters").getIsSentByMe(e) &&
          t != null &&
          o("WAWebChatGetters").getIsBroadcast(t))
      );
    }
    function U(e) {
      var t, n;
      return (
        o("WAWebMsgGetters").getType(e) ===
          o("WAWebMsgType").MSG_TYPE.STICKER &&
        o("WAWebMsgGetters").getMimetype(e) ===
          o("WAWebStickerMimeUtils").WhatsAppLottieStickerMimeType &&
        (o("WAWebABProps").getABPropConfigValue(
          "enable_advanced_sticker_testing",
        ) ||
          ((t = e.stickerPremiumStatus) != null
            ? t
            : (n = e.mediaData) == null
              ? void 0
              : n.stickerPremiumStatus) ===
            o("WAWebStickerPremiumStatus").StickerPremiumStatus.PREMIUM)
      );
    }
    function V(e) {
      return (
        k.includes(o("WAWebMsgGetters").getType(e)) &&
        o("WAWebFrontendMsgGetters").getShouldShowForwarded(e)
      );
    }
    function H(e) {
      return (
        o("WAWebMsgGetters").getForwardedNewsletterMessageInfo(e) != null ||
        o("WAWebMsgGetters").getForwardedAiBotMessageInfo(e) != null
      );
    }
    function G(e) {
      return (
        o("WAWebMsgGetters").getIsFrequentlyForwarded(e) &&
        o(
          "WAWebSearchTheWebGetSupportedSearchOptions",
        ).getSupportedSearchOptions(e).size > 0
      );
    }
    function z(e) {
      if (
        o("WAWebMsgGetters").getQuestionReplyQuotedMessage(e) != null ||
        o("WAWebQuotedMsgModelUtils").getQuotedMsgAdminGroupJid(e) != null
      )
        return !1;
      var t = o("WAWebQuotedMsgModelUtils").getQuotedMsgObj(e);
      return t == null
        ? !0
        : o("WAWebMsgGetters").getQuotedRemoteJid(e) == null && j(e, t);
    }
    function j(e, t) {
      var n = t.unsafe();
      return J(n)
        ? o("WAWebMsgGetters").getIsEdited(n) || n.fromQuotedMsg === !0
          ? K(e, n, o("WAWebMsgGetters").getQuotedMsg(e)) !== void 0
          : n.isViewOnce === !0 ||
            (!o("WAWebMsgGetters").getIsSpoiler(n) && !ee(n))
        : !1;
    }
    function K(e, t, n) {
      if (
        !(
          e.quotedParticipant == null ||
          r("isStringNullOrEmpty")(e.quotedStanzaID) ||
          n == null ||
          n.isSpoiler === !0 ||
          te(n.mentionedJidList, n.groupMentions)
        )
      )
        return Q(t, n);
    }
    function Q(e, t) {
      if (t.type === o("WAWebMsgGetters").getType(e)) {
        if (
          e.isViewOnce === !0 ||
          o("WAWebForwardedBotMessageUtils").isMaskedForwardedBotCopy(e)
        )
          return null;
        if (
          !(
            o("WAWebMsgGetters").getIsFromTemplate(e) ||
            e.isDynamicReplyButtonsMsg === !0
          )
        )
          return (function (n) {
            return n === o("WAWebMsgType").MSG_TYPE.CHAT
              ? r("isStringNullOrEmpty")(t.body)
                ? void 0
                : t.body
              : n === o("WAWebMsgType").MSG_TYPE.IMAGE ||
                  n === o("WAWebMsgType").MSG_TYPE.VIDEO
                ? X(e, t)
                : o("WAWebMsgGetters").getIsEdited(e)
                  ? void 0
                  : null;
          })(o("WAWebMsgGetters").getType(e));
      }
    }
    function X(e, t) {
      if (!(t.footer != null || o("WAWebMsgGetters").getFooter(e) != null))
        return r("isStringNullOrEmpty")(t.caption)
          ? r("isStringNullOrEmpty")(o("WAWebMsgGetters").getCaption(e))
            ? null
            : void 0
          : t.caption;
    }
    function Y(e) {
      var t = o("WAWebTextBubbleRouting").readTextBubbleRoutingValues(e),
        n = oe(e, t.matchedText, t.body)
          ? babelHelpers.extends({}, t, { linkPreview: !1, matchedText: "" })
          : t;
      return o("WAWebTextBubbleRouting").canRenderTextBubble(
        babelHelpers.extends({}, n, {
          quotedMsg: null,
          shouldShowForwarded: !1,
        }),
      );
    }
    function J(e) {
      return (
        ne(e) !== void 0 &&
        o("WAWebMsgGetters").getSender(e) != null &&
        (e.isViewOnce !== !0 || Z.includes(o("WAWebMsgGetters").getType(e)))
      );
    }
    var Z = [e.MSG_TYPE.IMAGE, e.MSG_TYPE.VIDEO, e.MSG_TYPE.PTT];
    function ee(e) {
      return (
        te(
          o("WAWebMsgGetters").getMentionedJidList(e),
          o("WAWebMsgGetters").getGroupMentions(e),
        ) &&
        o("WAWebABProps").getABPropConfigValue("wa_web_highlight_me_mention")
      );
    }
    function te(e, t) {
      var n, r;
      return (
        ((n = e == null ? void 0 : e.length) != null ? n : 0) > 0 ||
        ((r = t == null ? void 0 : t.length) != null ? r : 0) > 0
      );
    }
    function ne(e) {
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
          return re(e) ? "sticker" : void 0;
        if (t === o("WAWebMsgType").MSG_TYPE.LOCATION) return "location";
        if (
          t === o("WAWebMsgType").MSG_TYPE.VCARD ||
          t === o("WAWebMsgType").MSG_TYPE.MULTI_VCARD
        )
          return "contact";
        if (t === o("WAWebMsgType").MSG_TYPE.POLL_CREATION) return "poll";
      })(o("WAWebMsgGetters").getType(e));
    }
    function re(e) {
      return (
        e.isAnimated !== !0 &&
        e.isLottie !== !0 &&
        o("WAWebMsgGetters").getMimetype(e) !==
          o("WAWebStickerMimeUtils").WhatsAppLottieStickerMimeType
      );
    }
    function oe(e, t, n) {
      return !o("WAWebMsgGetters").getLinkPreview(e) ||
        t == null ||
        t === "" ||
        o("WAWebMsgGetters").getType(e) !== o("WAWebMsgType").MSG_TYPE.CHAT
        ? !1
        : !le(e, t) && !ie(e, t) && !ae(e, t, n);
    }
    function ae(e, t, n) {
      return (
        r("WAWebUtilsShouldShowVideoPreview")(e) ||
        o("WAWebApiParse").isStickerPackURL(n != null ? n : "") ||
        se.includes(
          o("WAWebApiParse").parseAPICmd(
            t,
            o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_THREAD,
          ).resultType,
        ) ||
        r("WAWebParseCallLinkType")(t, !0) != null ||
        o("WAWebMsgGetters").getPaymentLinkPreviewMetaTags(e) != null
      );
    }
    function ie(e, t) {
      return o("WAWebFrontendMsgGetters")
        .getLinksInFullText(e)
        .some(function (e) {
          var n;
          return (
            !!((n = e.suspiciousCharacters) != null && n.size) && e.url === t
          );
        });
    }
    function le(e, t) {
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
    var se = [
      s.APICmd.CALL_LINK,
      s.APICmd.CATALOG,
      s.APICmd.GROUP_INVITE,
      s.APICmd.NEWSLETTER,
      s.APICmd.PAYMENT_LINK,
      s.APICmd.SHARABLE_EVENT_LINK,
      s.APICmd.STICKER_PACK,
    ];
    function ue(e) {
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
    function ce(e, t) {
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
      (l.canDrawBorderlessAlbum = S),
      (l.canDrawBorderlessAlbumMessage = R),
      (l.getBorderlessDenyReason = I),
      (l.canDrawBorderlessQuote = j),
      (l.getDrawableQuoteSnapshotText = K),
      (l.getBorderlessQuoteMediaType = ne),
      (l.canDrawBorderlessLinkPreview = oe),
      (l.getBorderlessRunPosition = ue),
      (l.getBorderlessStatus = ce));
  },
  98,
);
