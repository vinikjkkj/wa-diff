__d(
  "WAWebWamMsgUtils",
  [
    "WAWebApiParse",
    "WAWebBotProduct",
    "WAWebBotTypes",
    "WAWebBotUtils",
    "WAWebCoexV2BotWid",
    "WAWebCommonMsgSubtypeTypes",
    "WAWebHandleMsgCommon",
    "WAWebInteractiveMessageType",
    "WAWebInteractiveMessagesNativeFlowName",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebProtobufsE2E.pb",
    "WAWebSilentProtocolMsg",
    "WAWebUserUtils",
    "WAWebWamEnumAgentEngagementEnumType",
    "WAWebWamEnumBotInteractionStage",
    "WAWebWamEnumBotType",
    "WAWebWamEnumE2eDeviceType",
    "WAWebWamEnumEncryptionTypeCode",
    "WAWebWamEnumInvisibleMessageCategoryType",
    "WAWebWamEnumMediaType",
    "WAWebWamEnumMessageType",
    "WAWebWid",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      if (e.isDynamicReplyButtonsMsg === !0)
        return o("WAWebWamEnumMediaType").MEDIA_TYPE.BUTTON_MESSAGE;
      switch (e.type) {
        case "image":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.PHOTO;
        case "video":
          return e.isGif === !0
            ? o("WAWebWamEnumMediaType").MEDIA_TYPE.GIF
            : o("WAWebWamEnumMediaType").MEDIA_TYPE.VIDEO;
        case "ptv":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.PUSH_TO_VIDEO;
        case "audio":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.AUDIO;
        case "ptt":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.PTT;
        case "document":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.DOCUMENT;
        case "unknown":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.FUTURE;
        case "location":
          return e.isLive === !0
            ? o("WAWebWamEnumMediaType").MEDIA_TYPE.LIVE_LOCATION
            : o("WAWebWamEnumMediaType").MEDIA_TYPE.LOCATION;
        case "vcard":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.CONTACT;
        case "multi_vcard":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.CONTACT_ARRAY;
        case "chat":
          return _(e.matchedText);
        case "sticker":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.STICKER;
        case "product":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.PRODUCT_IMAGE;
        case "list": {
          var t,
            n,
            r =
              (t = (n = e.list) == null ? void 0 : n.listType) != null
                ? t
                : o("WAWebProtobufsE2E.pb").Message$ListMessage$ListType
                    .UNKNOWN;
          switch (r) {
            case o("WAWebProtobufsE2E.pb").Message$ListMessage$ListType
              .SINGLE_SELECT:
              return o("WAWebWamEnumMediaType").MEDIA_TYPE.LIST;
            case o("WAWebProtobufsE2E.pb").Message$ListMessage$ListType
              .PRODUCT_LIST:
              return o("WAWebWamEnumMediaType").MEDIA_TYPE.PRODUCT_LIST;
            default:
              return o("WAWebWamEnumMediaType").MEDIA_TYPE.NONE;
          }
        }
        case "list_response":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.LIST_REPLY;
        case "buttons_response":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.BUTTON_RESPONSE_MESSAGE;
        case "order":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.ORDER;
        case "interactive":
          return m(e);
        case "reaction":
        case "reaction_enc":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.REACTION;
        case "poll_creation":
        case "poll_edit_encrypted":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.POLL_CREATE;
        case "poll_result_snapshot":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.POLL_RESULT_SNAPSHOT;
        case "poll_update":
          return e.subtype === "poll_vote"
            ? o("WAWebWamEnumMediaType").MEDIA_TYPE.POLL_VOTE
            : o("WAWebWamEnumMediaType").MEDIA_TYPE.NONE;
        case "keep_in_chat":
          return e.keepType === o("WAWebProtobufsE2E.pb").KeepType.KEEP_FOR_ALL
            ? o("WAWebWamEnumMediaType").MEDIA_TYPE.KEEP
            : o("WAWebWamEnumMediaType").MEDIA_TYPE.UNKEEP;
        case "pin_message":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.PIN_IN_CHAT;
        case "protocol":
          return e.subtype === "ephemeral_sync_response"
            ? o("WAWebWamEnumMediaType").MEDIA_TYPE.EPHEMERAL_SYNC_RESPONSE
            : e.subtype === "poll_edit_decrypted"
              ? o("WAWebWamEnumMediaType").MEDIA_TYPE.POLL_CREATE
              : o("WAWebWamEnumMediaType").MEDIA_TYPE.NONE;
        case "event_creation":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.EVENT_CREATE;
        case "event_response":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.EVENT_RESPOND;
        case "sharable_event_invite":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.EVENT_INVITE;
        case "album":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.MEDIA_ALBUM;
        case "sticker-pack":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.STICKER_PACK;
        case "rich_response":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.RICH_RESPONSE;
        case "instant_image":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.INSTANT_IMAGE;
        case "instant_video":
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.INSTANT_VIDEO;
        default:
          return (e.type, o("WAWebWamEnumMediaType").MEDIA_TYPE.NONE);
      }
    }
    function s(e) {
      return u({
        broadcastId: o("WAWebMsgGetters").getBroadcastId(e),
        isGroupMsg: o("WAWebMsgGetters").getIsGroupMsg(e),
        isStatus: o("WAWebMsgGetters").getIsStatus(e),
        remote: e.id.remote,
      });
    }
    function u(e) {
      var t = e.broadcastId,
        n = e.isGroupMsg,
        a = e.isStatus,
        i = e.remote;
      return a
        ? o("WAWebWamEnumMessageType").MESSAGE_TYPE.STATUS
        : n
          ? o("WAWebWamEnumMessageType").MESSAGE_TYPE.GROUP
          : r("WAWebWid").isBroadcast(i) || t != null
            ? o("WAWebWamEnumMessageType").MESSAGE_TYPE.BROADCAST
            : r("WAWebWid").isNewsletter(i)
              ? o("WAWebWamEnumMessageType").MESSAGE_TYPE.CHANNEL
              : o("WAWebWamEnumMessageType").MESSAGE_TYPE.INDIVIDUAL;
    }
    function c(e) {
      return r("WAWebWid").isGroup(e)
        ? o("WAWebWamEnumMessageType").MESSAGE_TYPE.GROUP
        : o("WAWebWamEnumMessageType").MESSAGE_TYPE.INDIVIDUAL;
    }
    function d(e) {
      return e === "chat"
        ? o("WAWebWamEnumMessageType").MESSAGE_TYPE.INDIVIDUAL
        : e === "group"
          ? o("WAWebWamEnumMessageType").MESSAGE_TYPE.GROUP
          : e === "peer_broadcast" || e === "other_broadcast"
            ? o("WAWebWamEnumMessageType").MESSAGE_TYPE.BROADCAST
            : e === "direct_peer_status" || e === "other_status"
              ? o("WAWebWamEnumMessageType").MESSAGE_TYPE.STATUS
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function m(e) {
      var t = e.interactiveType;
      if (t == null) return o("WAWebWamEnumMediaType").MEDIA_TYPE.NONE;
      switch (t) {
        case r("WAWebInteractiveMessageType").SHOPS_STOREFRONT:
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.SHOP_STOREFRONT;
        case r("WAWebInteractiveMessageType").NATIVE_FLOW:
          return p(e);
        case r("WAWebInteractiveMessageType").CAROUSEL:
          return o("WAWebWamEnumMediaType").MEDIA_TYPE.INTERACTIVE_CAROUSEL;
      }
    }
    function p(e) {
      return e.nativeFlowName ===
        r("WAWebInteractiveMessagesNativeFlowName").CTA_FLOW
        ? o("WAWebWamEnumMediaType").MEDIA_TYPE.NONE
        : o("WAWebWamEnumMediaType").MEDIA_TYPE.INTERACTIVE_NFM;
    }
    function _(e) {
      return e == null
        ? o("WAWebWamEnumMediaType").MEDIA_TYPE.NONE
        : o("WAWebApiParse").matchCatalogUrl(e)
          ? o("WAWebWamEnumMediaType").MEDIA_TYPE.CATALOG_LINK
          : o("WAWebApiParse").matchProductUrl(e)
            ? o("WAWebWamEnumMediaType").MEDIA_TYPE.PRODUCT_LINK
            : o("WAWebWamEnumMediaType").MEDIA_TYPE.URL;
    }
    function f(e) {
      return e instanceof r("WAWebWid")
        ? o("WAWebUserUtils").isMeAccount(e)
          ? e.isCompanion()
            ? e.isHosted()
              ? o("WAWebWamEnumE2eDeviceType").E2E_DEVICE_TYPE
                  .MY_HOSTED_COMPANION
              : o("WAWebWamEnumE2eDeviceType").E2E_DEVICE_TYPE.MY_COMPANION
            : o("WAWebWamEnumE2eDeviceType").E2E_DEVICE_TYPE.MY_PRIMARY
          : e.isCompanion()
            ? e.isHosted()
              ? o("WAWebWamEnumE2eDeviceType").E2E_DEVICE_TYPE
                  .OTHER_HOSTED_COMPANION
              : o("WAWebWamEnumE2eDeviceType").E2E_DEVICE_TYPE.OTHER_COMPANION
            : o("WAWebWamEnumE2eDeviceType").E2E_DEVICE_TYPE.OTHER_PRIMARY
        : null;
    }
    function g(e) {
      if (e.id.remote.isBot())
        return o("WAWebWamEnumAgentEngagementEnumType")
          .AGENT_ENGAGEMENT_ENUM_TYPE.DIRECT_CHAT;
      var t = o("WAWebMsgGetters").getIsBotQuery(e),
        n = o("WAWebMsgGetters").getIsMetaBotResponse(e);
      return t || n
        ? o("WAWebWamEnumAgentEngagementEnumType").AGENT_ENGAGEMENT_ENUM_TYPE
            .INVOKED
        : null;
    }
    function h(e) {
      var t = e.automatedType,
        n = e.bizBotType,
        r = e.botProfile,
        a = e.chatId;
      if (k(a, r == null ? void 0 : r.product) || a.isBot()) return R(a, r);
      if (n) {
        if (n === o("WAWebBotTypes").BizBotType.BIZ_1P)
          return o("WAWebWamEnumBotType").BOT_TYPE.BOT_1P_BIZ;
        if (n === o("WAWebBotTypes").BizBotType.BIZ_3P)
          return o("WAWebWamEnumBotType").BOT_TYPE.BOT_3P_BIZ;
      }
      if (t) {
        if (t === o("WAWebBotTypes").BizBotAutomatedType.PARTIAL_1P)
          return o("WAWebWamEnumBotType").BOT_TYPE.BOT_1P_BIZ;
        if (t === o("WAWebBotTypes").BizBotAutomatedType.FULL_3P)
          return o("WAWebWamEnumBotType").BOT_TYPE.BOT_3P_BIZ;
      }
      return o("WAWebWamEnumBotType").BOT_TYPE.UNKNOWN;
    }
    function y(e, t) {
      return t != null &&
        t.isBot() &&
        !t.equals(o("WAWebCoexV2BotWid").COEX_V2_BOT_FBID_WID)
        ? t
        : e;
    }
    function C(e, t) {
      t != null &&
        o("WAWebBotUtils").isSimpleSignalBotWid(t) &&
        (e.isSimpleSignal = !0);
    }
    function b(e, t) {
      return (e == null ? void 0 : e.isBot()) === !0
        ? o("WAWebWamEnumEncryptionTypeCode").ENCRYPTION_TYPE_CODE.BOT
        : (t == null ? void 0 : t.isOpenBotGroup) === !0 ||
            (t == null ? void 0 : t.isTeeBotGroup) === !0
          ? o("WAWebWamEnumEncryptionTypeCode").ENCRYPTION_TYPE_CODE.BOT_GROUP
          : null;
    }
    function v(e) {
      return (e == null ? void 0 : e.isOpenBotGroup) === !0
        ? o("WAWebWamEnumBotType").BOT_TYPE.METABOT
        : (e == null ? void 0 : e.isTeeBotGroup) === !0
          ? o("WAWebWamEnumBotType").BOT_TYPE.TEE_BOT
          : null;
    }
    function S(e) {
      var t = e.botProduct,
        n = e.botWid;
      return k(n, t)
        ? o("WAWebWamEnumBotType").BOT_TYPE.HATCH
        : o("WAWebWamEnumBotType").BOT_TYPE.METABOT;
    }
    function R(e, t) {
      return e.equals(o("WAWebCoexV2BotWid").COEX_V2_BOT_FBID_WID)
        ? o("WAWebWamEnumBotType").BOT_TYPE.UNKNOWN
        : k(e, t == null ? void 0 : t.product)
          ? o("WAWebWamEnumBotType").BOT_TYPE.HATCH
          : o("WAWebBotUtils").isTeeBotWid(e)
            ? o("WAWebWamEnumBotType").BOT_TYPE.TEE_BOT
            : t == null || o("WAWebBotUtils").isMetaAiBot(e)
              ? o("WAWebWamEnumBotType").BOT_TYPE.METABOT
              : L(t);
    }
    function L(e) {
      var t = e.isMetaCreated,
        n = e.product;
      return n === o("WAWebBotProduct").BotProduct.THIRD_PARTY
        ? o("WAWebWamEnumBotType").BOT_TYPE.BOT_3P_AGENT
        : n === o("WAWebBotProduct").BotProduct.META_AI ||
            n === o("WAWebBotProduct").BotProduct.META_AI_THREAD ||
            n === o("WAWebBotProduct").BotProduct.SUPPORT
          ? o("WAWebWamEnumBotType").BOT_TYPE.METABOT
          : E(t);
    }
    function E(e) {
      return e === !0
        ? o("WAWebWamEnumBotType").BOT_TYPE.META_CHARACTER
        : e === !1
          ? o("WAWebWamEnumBotType").BOT_TYPE.UGC
          : e == null
            ? o("WAWebWamEnumBotType").BOT_TYPE.METABOT
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function k(e, t) {
      return (
        o("WAWebBotUtils").isHatchBot(e) ||
        o("WAWebBotProduct").isMuseAgentProduct(e, t)
      );
    }
    function I(e) {
      if (e == null || e === "") return null;
      switch (e) {
        case o("WAWebHandleMsgCommon").MSG_CATEGORY.peer:
          return o("WAWebWamEnumInvisibleMessageCategoryType")
            .INVISIBLE_MESSAGE_CATEGORY_TYPE.PEER;
        default:
          return null;
      }
    }
    function T(e) {
      if (e.type === o("WAWebMsgType").MSG_TYPE.PROTOCOL)
        return e.subtype ===
          o("WAWebCommonMsgSubtypeTypes").MsgSubtype.HatchMetadataSync ||
          e.subtype ===
            o("WAWebCommonMsgSubtypeTypes").MsgSubtype.BizAIMetadataSync
          ? o("WAWebWamEnumInvisibleMessageCategoryType")
              .INVISIBLE_MESSAGE_CATEGORY_TYPE.AI_METADATA_OPERATION
          : void 0;
    }
    function D(e) {
      return (
        o("WAWebSilentProtocolMsg").isSilentProtocolMsg(e) ||
        e.type === o("WAWebMsgType").MSG_TYPE.MESSAGE_HISTORY_NOTICE ||
        (e.type === o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
          (e.subtype ===
            o("WAWebCommonMsgSubtypeTypes").MsgSubtype.MemberLabel ||
            e.subtype ===
              o("WAWebCommonMsgSubtypeTypes").MsgSubtype.BotRequestWelcome))
      );
    }
    function x(e) {
      if (!o("WAWebMsgGetters").getIsCoexV2Relay(e))
        return e.botEditType === o("WAWebBotTypes").BotMsgEditType.FIRST
          ? o("WAWebWamEnumBotInteractionStage").BOT_INTERACTION_STAGE
              .FIRST_RESPONSE
          : e.botEditType === o("WAWebBotTypes").BotMsgEditType.INNER
            ? o("WAWebWamEnumBotInteractionStage").BOT_INTERACTION_STAGE
                .INNER_RESPONSE
            : e.botEditType === o("WAWebBotTypes").BotMsgEditType.LAST
              ? o("WAWebWamEnumBotInteractionStage").BOT_INTERACTION_STAGE
                  .LAST_RESPONSE
              : e.botEditType === o("WAWebBotTypes").BotMsgEditType.FULL
                ? o("WAWebWamEnumBotInteractionStage").BOT_INTERACTION_STAGE
                    .FULL_RESPONSE
                : e.botEditType === null || e.botEditType === void 0
                  ? void 0
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          e.botEditType,
                      );
                    })();
    }
    function $(e, t, n) {
      if (t.isGroup()) return !!n;
      if (t.isStatus()) {
        var r, o;
        return (r = (o = e.id.participant) == null ? void 0 : o.isLid()) != null
          ? r
          : !1;
      }
      return e.from.isLid() || e.to.isLid();
    }
    ((l.getWamMediaType = e),
      (l.getWamMessageType = s),
      (l.getWamMessageTypeFor = u),
      (l.getWamMessageTypeForScheduledMsg = c),
      (l.getMessageTypeFromMsgInfoType = d),
      (l.getInteractiveWamType = m),
      (l.getChatWamMediaType = _),
      (l.getWamE2eSenderType = f),
      (l.getWamAgentEngagementType = g),
      (l.getWamBotType = h),
      (l.getWamBotTypeWid = y),
      (l.setWamSimpleSignal = C),
      (l.getWamBotChatEncryptionType = b),
      (l.getWamGroupMemberBotType = v),
      (l.getWamMetaAiBotType = S),
      (l.getWamInvisibleMessageCategoryType = I),
      (l.getWamAiInvisibleMessageCategory = T),
      (l.isWamInvisibleMessage = D),
      (l.getWamBotInteractionStage = x),
      (l.msgIsLid = $));
  },
  98,
);
