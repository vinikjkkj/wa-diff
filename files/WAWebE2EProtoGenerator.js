__d(
  "WAWebE2EProtoGenerator",
  [
    "WALogger",
    "WATypeUtils",
    "WAWebABProps",
    "WAWebABPropsSaga",
    "WAWebAfterReadUtils",
    "WAWebAssociationProtoUtils",
    "WAWebBackendApi",
    "WAWebBotBaseGating",
    "WAWebBotGroupGatingUtils",
    "WAWebBotReplaceMentionWidsWithPushnames",
    "WAWebBotUtils",
    "WAWebButtonsMessageProtoUtils",
    "WAWebConversionTupleCollection",
    "WAWebE2EProtoUtils",
    "WAWebForwardReachGating",
    "WAWebGenerateBotGroupMetadata",
    "WAWebGenerateBotMetadata",
    "WAWebGenerateThreadIds",
    "WAWebLidMigrationUtils",
    "WAWebLimitSharingGatingUtils",
    "WAWebMessageAssociation.flow",
    "WAWebMessagePluginGenerateProtobuf",
    "WAWebMessagePluginGenerateReportingTokenContent",
    "WAWebMessagingGatingUtils",
    "WAWebMsgAIProvenance",
    "WAWebMsgType",
    "WAWebNewsletterGatingUtils",
    "WAWebPairedMediaTypeProtoUtils",
    "WAWebProtobufsE2E.pb",
    "WAWebProtobufsStatusAttributions.pb",
    "WAWebRemoveQuotedAttachmentMediaFields",
    "WAWebSimpleSignalPNToFBIDMigration",
    "WAWebSpoilerFutureproofProtoUtils",
    "WAWebStructuredClone",
    "WAWebURLUtils",
    "WAWebWid",
    "WAWebWidFactory",
    "isArrayNullOrEmpty",
    "isEmptyObject",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["messageContextInfo"],
      s = ["messageContextInfo"],
      u = ["messageContextInfo"],
      c = ["participant", "remoteJid", "stanzaId"],
      d = ["participant", "quotedMessage", "remoteJid", "stanzaId"],
      m = ["personaId"],
      p;
    function _(e, t, n) {
      (!t && !n) ||
        (e.messageContextInfo = babelHelpers.extends({}, e.messageContextInfo, {
          deviceListMetadata: {
            senderKeyHash: t == null ? void 0 : t.keyHash,
            senderTimestamp: t == null ? void 0 : t.timestamp,
            senderKeyIndexes: t == null ? void 0 : t.keyIndexes,
            recipientKeyHash: n == null ? void 0 : n.keyHash,
            recipientTimestamp: n == null ? void 0 : n.timestamp,
            recipientKeyIndexes: n == null ? void 0 : n.keyIndexes,
            senderAccountType: t == null ? void 0 : t.senderAccountType,
            receiverAccountType: n == null ? void 0 : n.receiverAccountType,
          },
          deviceListMetadataVersion: 2,
        }));
    }
    function f(e) {
      return e.type !== o("WAWebMsgType").MSG_TYPE.PROTOCOL
        ? {}
        : e.subtype === "app_state_sync_key_share"
          ? {
              protocolMessage: {
                type: o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
                  .APP_STATE_SYNC_KEY_SHARE,
                appStateSyncKeyShare: e.appStateSyncKeyShare,
              },
            }
          : e.subtype === "app_state_sync_key_request"
            ? {
                protocolMessage: {
                  type: o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
                    .APP_STATE_SYNC_KEY_REQUEST,
                  appStateSyncKeyRequest: e.appStateSyncKeyRequest,
                },
              }
            : e.subtype === "app_state_fatal_exception_notification"
              ? {
                  protocolMessage: {
                    type: o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
                      .APP_STATE_FATAL_EXCEPTION_NOTIFICATION,
                    appStateFatalExceptionNotification:
                      e.appStateFatalExceptionNotification,
                  },
                }
              : e.subtype === "peer_data_operation_request_message"
                ? {
                    protocolMessage: {
                      type: o("WAWebProtobufsE2E.pb")
                        .Message$ProtocolMessage$Type
                        .PEER_DATA_OPERATION_REQUEST_MESSAGE,
                      peerDataOperationRequestMessage:
                        e.peerDataOperationRequestMessage,
                    },
                  }
                : e.subtype === "peer_data_operation_request_response_message"
                  ? {
                      protocolMessage: {
                        type: o("WAWebProtobufsE2E.pb")
                          .Message$ProtocolMessage$Type
                          .PEER_DATA_OPERATION_REQUEST_RESPONSE_MESSAGE,
                        peerDataOperationRequestResponseMessage:
                          e.peerDataOperationRequestResponseMessage,
                      },
                    }
                  : {};
    }
    function g(e, t, n) {
      var r,
        o = v(e);
      return b(o, t, (r = e.utm) != null ? r : void 0, n);
    }
    function h(e) {
      return b(e);
    }
    function y(e, t) {
      if (e.quotedMsg) {
        var n,
          r,
          a = e.quotedMsg.mentionedJidList,
          i = e.quotedMsg.groupMentions,
          l = [],
          s = [];
        (Array.isArray(a) &&
          a.length > 0 &&
          l.push.apply(l, a.map(o("WAWebE2EProtoUtils").encodeJid)),
          Array.isArray(i) &&
            i.length > 0 &&
            s.push.apply(
              s,
              i.map(function (e) {
                return {
                  groupSubject: e.groupSubject,
                  groupJid: o("WAWebE2EProtoUtils").encodeJid(e.groupJid),
                };
              }),
            ));
        var u =
          l.length > 0 || s.length > 0
            ? {
                mentionedJid: l,
                groupMentions: s,
                statusAttributions: [],
                experienceIds: [],
                sourceExperienceIds: [],
              }
            : void 0;
        ((t.stanzaId = e.quotedStanzaID),
          (t.remoteJid = o("WAWebE2EProtoUtils").encodeJid(e.quotedRemoteJid)),
          (t.participant = o("WAWebE2EProtoUtils").encodeJid(
            e.quotedParticipant,
          )));
        var c = {
          duration: e.quotedMsg.duration,
          directPath: e.quotedMsg.directPath,
          encFilehash: e.quotedMsg.encFilehash,
          filehash: e.quotedMsg.filehash,
          height: e.quotedMsg.height,
          mediaKey: e.quotedMsg.mediaKey,
          mediaKeyTimestamp: o("WATypeUtils").isNumber(
            e.quotedMsg.mediaKeyTimestamp,
          )
            ? e.quotedMsg.mediaKeyTimestamp
            : void 0,
          mimetype: e.quotedMsg.mimetype,
          url: e.quotedMsg.clientUrl || e.quotedMsg.deprecatedMms3Url,
          width: e.quotedMsg.width,
        };
        t.quotedMessage = S(
          e.quotedMsg,
          c,
          u,
          void 0,
          "quoted",
          (n = e.quotedRemoteJid) != null
            ? n
            : (r = e.id) == null
              ? void 0
              : r.remote,
        );
      } else
        e.quotedRemoteJid && e.quotedGroupSubject && e.quotedParentGroupJid
          ? ((t.remoteJid = o("WAWebE2EProtoUtils").encodeJid(
              e.quotedRemoteJid,
            )),
            (t.groupSubject = e.quotedGroupSubject),
            (t.parentGroupJid = o("WAWebE2EProtoUtils").encodeJid(
              e.quotedParentGroupJid,
            )))
          : e.quotedRemoteJid &&
            (t.remoteJid = o("WAWebE2EProtoUtils").encodeJid(
              e.quotedRemoteJid,
            ));
    }
    function C(e) {
      var t = e.ephemeralDuration,
        n = e.afterReadDuration;
      return n == null &&
        t != null &&
        t > 0 &&
        o("WAWebAfterReadUtils").isAfterReadEnabled() &&
        o("WAWebAfterReadUtils").isAfterReadDuration(t)
        ? {
            ephemeralDuration: o(
              "WAWebAfterReadUtils",
            ).getAfterReadFallbackDuration(),
            afterReadDuration: t,
          }
        : { ephemeralDuration: t, afterReadDuration: n };
    }
    function b(e, t, n, a) {
      var i,
        l,
        s,
        u = {};
      if ((y(e, u), e.mentionedJidList && e.mentionedJidList.length > 0)) {
        var c = e.mentionedJidList;
        u.mentionedJid = c.map(o("WAWebE2EProtoUtils").encodeJid);
      }
      if (
        (e.groupMentions &&
          e.groupMentions.length > 0 &&
          (u.groupMentions = e.groupMentions.map(function (e) {
            return {
              groupSubject: e.groupSubject,
              groupJid: o("WAWebE2EProtoUtils").encodeJid(e.groupJid),
            };
          })),
        e.conversionTuple && Object.assign(u, e.conversionTuple),
        e.isForwarded && (u.isForwarded = e.isForwarded),
        e.isQuestion && (u.isQuestion = e.isQuestion),
        e.isSpoiler === !0 && (u.isSpoiler = !0),
        e.questionReplyQuotedMessage &&
          (u.questionReplyQuotedMessage = {
            serverQuestionId: e.questionReplyQuotedMessage.questionServerId,
            quotedQuestion: S(
              e.questionReplyQuotedMessage.quotedQuestion,
              void 0,
              {
                isQuestion: !0,
                groupMentions: [],
                mentionedJid: [],
                statusAttributions: [],
                experienceIds: [],
                sourceExperienceIds: [],
              },
              void 0,
              "quoted",
            ),
            quotedResponse: S(
              e.questionReplyQuotedMessage.quotedResponse,
              void 0,
              void 0,
              void 0,
              "quoted",
            ),
          }),
        e.forwardingScore && (u.forwardingScore = e.forwardingScore),
        e.isForwarded === !0 &&
          e.forwardReachScore != null &&
          o("WAWebForwardReachGating").isForwardReachScoreSendEnabled() &&
          (u.forwardReachScore = e.forwardReachScore),
        e.nonJidMentions != null && (u.nonJidMentions = e.nonJidMentions),
        e.groupId && (u.groupId = e.groupId),
        e.groupIndex && (u.groupIndex = e.groupIndex),
        e.groupSize && (u.groupSize = e.groupSize),
        e.forwardedNewsletterMessageInfo)
      ) {
        var d = e.forwardedNewsletterMessageInfo,
          m = d.newsletterId,
          p = d.newsletterName,
          _ = d.serverMessageId;
        u.forwardedNewsletterMessageInfo = {
          newsletterJid: o("WAWebE2EProtoUtils").encodeJid(m),
          newsletterName: p,
          serverMessageId: _,
        };
      }
      if (e.forwardedAiBotMessageInfo) {
        var f = e.forwardedAiBotMessageInfo,
          g = f.botId,
          h = f.botName,
          b = f.creatorName;
        u.forwardedAiBotMessageInfo = {
          botJid: o("WAWebE2EProtoUtils").encodeJid(
            o(
              "WAWebSimpleSignalPNToFBIDMigration",
            ).maybeReplaceDeprecatedBotPnWithFbid(g),
          ),
          botName: h,
          creatorName: b,
        };
      }
      var v = C(e),
        R = v.afterReadDuration,
        L = v.ephemeralDuration;
      if (
        (L != null && L > 0 && (u.expiration = L),
        e.ephemeralSettingTimestamp &&
          (u.ephemeralSettingTimestamp = e.ephemeralSettingTimestamp),
        R != null &&
          o("WAWebAfterReadUtils").isAfterReadEnabled() &&
          ((u.afterReadDuration = R),
          (u.expiration = o(
            "WAWebAfterReadUtils",
          ).getAfterReadFallbackDuration())),
        (e.disappearingModeInitiator ||
          (e.disappearingModeTrigger != null && e.to.isGroup())) &&
          (u.disappearingMode = o(
            "WAWebE2EProtoUtils",
          ).disappearingModeInitiatorToProto(
            e.disappearingModeInitiator,
            e.disappearingModeTrigger,
            e.disappearingModeInitiatedByMe,
          )),
        e.ctwaContext &&
          (u.externalAdReply = {
            sourceUrl: e.ctwaContext.sourceUrl,
            sourceId: e.ctwaContext.sourceId,
            sourceType: e.ctwaContext.sourceType,
            body: e.ctwaContext.description,
            title: e.ctwaContext.title,
            thumbnailUrl: e.ctwaContext.thumbnailUrl,
            thumbnail: e.ctwaContext.thumbnail
              ? o("WAWebE2EProtoUtils").encodeBytes(e.ctwaContext.thumbnail)
              : void 0,
            mediaType: e.ctwaContext.mediaType,
            mediaUrl: e.ctwaContext.mediaUrl,
          }),
        n &&
          (u.utm = {
            utmCampaign: n.campaign != null ? n.campaign : void 0,
            utmSource: n.source != null ? n.source : void 0,
          }),
        e.cannotBeRanked || e.canBeReshared)
      ) {
        var E = {};
        (e.cannotBeRanked && (E.cannotBeRanked = e.cannotBeRanked),
          e.canBeReshared && (E.canBeReshared = e.canBeReshared),
          (u.featureEligibilities = E));
      }
      if (
        (e.limitSharing && (u.limitSharingV2 = e.limitSharing),
        Array.isArray(e.statusAttributions) && e.statusAttributions.length > 0)
      ) {
        u.statusAttributions = e.statusAttributions;
        var k = e.statusAttributions.some(function (e) {
          var t;
          return (
            e.type ===
              o("WAWebProtobufsStatusAttributions.pb").StatusAttribution$Type
                .RESHARE &&
            ((t = e.statusReshare) == null ? void 0 : t.source) !==
              o("WAWebProtobufsStatusAttributions.pb")
                .StatusAttribution$StatusReshare$Source.CHANNEL_RESHARE
          );
        });
        k &&
          (u.statusAttributionType = o(
            "WAWebProtobufsE2E.pb",
          ).ContextInfo$StatusAttributionType.RESHARED_FROM_POST);
      }
      if (
        (e.statusAudienceMetadata != null &&
          ((i = e.id) == null ? void 0 : i.fromMe) === !0 &&
          ((l = e.to) == null ? void 0 : l.isStatus()) === !0 &&
          (u.statusAudienceMetadata = e.statusAudienceMetadata),
        e.aiProvenance != null &&
          ((s = e.id) == null ? void 0 : s.remote) != null &&
          r("WAWebWid").isNewsletter(e.id.remote) &&
          o("WAWebNewsletterGatingUtils").isChannelSGISenderEnabled())
      ) {
        var I = o("WAWebMsgAIProvenance").aiProvenanceToProto(e.aiProvenance);
        I != null && (u.aiProvenance = I);
      }
      var T = o("WAWebPairedMediaTypeProtoUtils").pairedMediaTypeToProto(
        e.pairedMediaType,
      );
      return (
        T != null && (u.pairedMediaType = T),
        S(e, t, r("isEmptyObject")(u) ? void 0 : u, void 0, a)
      );
    }
    function v(e) {
      var t = e.id,
        n = e.toJSON();
      (delete n.status,
        delete n.mimetype,
        delete n.height,
        delete n.width,
        delete n.recipients,
        delete n.chat,
        delete n.broadcast,
        delete n.ack,
        delete n.invis,
        delete n.filehash,
        delete n.recvFresh,
        delete n.mediaData,
        r("WAWebURLUtils").isHttp(e.clientUrl) || delete n.clientUrl,
        r("WAWebURLUtils").isHttp(e.deprecatedMms3Url) ||
          delete n.deprecatedMms3Url,
        o("WAWebLimitSharingGatingUtils").isOpusEnabled() &&
          delete n.limitSharing);
      for (var a in n) n[a] == null && delete n[a];
      var i = r("WAWebConversionTupleCollection").get(t.remote);
      return (i && (n.conversionTuple = i.serialize()), n);
    }
    function S(e, t, n, a, i, l) {
      var s, u, c, d;
      (t === void 0 && (t = {}), n === void 0 && (n = void 0));
      var m = R(e, t, n, a, i, l);
      try {
        var _ = o(
          "WAWebAssociationProtoUtils",
        ).getValidatedOutgoingMessageAssociationContextInfo(
          e.associationType,
          e.parentMsgKey,
        );
        _ &&
          (m.messageContextInfo = babelHelpers.extends(
            {},
            m.messageContextInfo,
            _,
          ));
      } catch (t) {
        o("WALogger")
          .ERROR(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "[getProtobufMessage] assoc ctx gen failed ",
                "/",
                ": ",
                "",
              ])),
            e.type,
            e.associationType,
            t,
          )
          .sendLogs(
            "getProtobufMessage: failed to generate associated message context info",
          );
      }
      if (
        (!(
          o("WAWebBotBaseGating").isBotEnabled() &&
          (s = e.invokedBotWid) != null &&
          s.isBot()
        ) &&
          e.messageSecret &&
          i !== "quoted" &&
          (m.messageContextInfo = babelHelpers.extends(
            {},
            m.messageContextInfo,
            { messageSecret: e.messageSecret },
          )),
        o("WAWebBotBaseGating").isBotEnabled() ||
          e.botGroupParticipant != null ||
          ((u = e.to) == null ? void 0 : u.isSupportAgentBot()) === !0 ||
          (((c = e.id) == null ? void 0 : c.remote) != null &&
            o("WAWebBotUtils").isHatchBot(e.id.remote)))
      ) {
        var f,
          g = (f = m.messageContextInfo) == null ? void 0 : f.botMetadata,
          h = o("WAWebGenerateBotGroupMetadata").mergeBotMetadata(
            g,
            o("WAWebGenerateBotMetadata").generateBotMetadata(e),
          );
        h != null &&
          h !== g &&
          (m.messageContextInfo = babelHelpers.extends(
            {},
            m.messageContextInfo,
            { botMetadata: h },
          ));
      }
      if (!r("isArrayNullOrEmpty")(e.threadIds)) {
        var y = o("WAWebGenerateThreadIds").generateThreadIds(e);
        m.messageContextInfo = babelHelpers.extends({}, m.messageContextInfo, {
          threadId: y,
        });
      }
      if (
        ((m = M(m, e, n)),
        o("WAWebMessagingGatingUtils").isReportingTokenSendingEnabled() &&
          o(
            "WAWebMessagePluginGenerateReportingTokenContent",
          ).isMsgTypeReportingTokenCompatible(e.type, e.subtype) &&
          i !== "quoted")
      ) {
        var C, b;
        m.messageContextInfo = babelHelpers.extends({}, m.messageContextInfo, {
          messageSecret:
            (C =
              (b = m.messageContextInfo) == null ? void 0 : b.messageSecret) !=
            null
              ? C
              : e.messageSecret,
        });
      }
      return (
        e.type === o("WAWebMsgType").MSG_TYPE.COMMENT &&
          ((d = m.messageContextInfo) == null ? void 0 : d.messageSecret) !=
            null &&
          (m.messageContextInfo = babelHelpers.extends(
            {},
            m.messageContextInfo,
            { messageSecret: null },
          )),
        e.limitSharing &&
          (m.messageContextInfo = babelHelpers.extends(
            {},
            m.messageContextInfo,
            { limitSharingV2: e.limitSharing },
          )),
        m
      );
    }
    function R(e, t, n, r, a, i) {
      (t === void 0 && (t = {}),
        n === void 0 && (n = void 0),
        r === void 0 && (r = {}));
      var l = o("WAWebMessagePluginGenerateProtobuf").generateProtobuf({
        message: r,
        msgContext: a,
        contextInfo: n,
        json: e,
        mediaMetadata: t,
        quotedMsgChatWid: i,
      });
      if (l != null) return l;
      switch (e.type) {
        case o("WAWebMsgType").MSG_TYPE.AUTOMATED_GREETING_MESSAGE:
          return { conversation: e.body };
        case "template":
          return (
            e.subtype === "text"
              ? ((e.type = "chat"),
                e.title &&
                  (e.body =
                    "*" +
                    e.title +
                    `*
` +
                    e.body))
              : (e.type = e.subtype),
            S(e, t, n, r)
          );
      }
      return r;
    }
    function L(e, t) {
      return t.type === "ptt"
        ? { viewOnceMessageV2Extension: { message: e } }
        : { viewOnceMessage: { message: e } };
    }
    function E(t) {
      var n = t.messageContextInfo,
        r = babelHelpers.objectWithoutPropertiesLoose(t, e);
      return babelHelpers.extends(
        { documentWithCaptionMessage: { message: r } },
        n != null ? { messageContextInfo: n } : void 0,
      );
    }
    function k(e) {
      var t, n;
      return ((t = e.stickerMessage) == null ? void 0 : t.audioMessage) != null
        ? { audioStickerMessage: { message: e } }
        : ((n = e.stickerMessage) == null ? void 0 : n.isLottie) === !0
          ? { lottieStickerMessage: { message: e } }
          : e;
    }
    function I(e) {
      var t;
      return ((t = e.stickerPackMessage) == null || (t = t.stickers) == null
        ? void 0
        : t.some(function (e) {
            var t = e.audio;
            return t != null;
          })) === !0
        ? { audioStickerPackMessage: { message: e } }
        : e;
    }
    function T(e) {
      return { groupMentionedMessage: { message: e } };
    }
    function D(e) {
      var t = e.messageContextInfo,
        n = babelHelpers.objectWithoutPropertiesLoose(e, s);
      return babelHelpers.extends(
        { botForwardedMessage: { message: n } },
        t != null ? { messageContextInfo: t } : void 0,
      );
    }
    function x(e) {
      return { questionMessage: { message: e } };
    }
    function $(e) {
      return { questionReplyMessage: { message: e } };
    }
    function P(e) {
      return {
        associatedChildMessage: {
          message: babelHelpers.extends({}, e, { messageContextInfo: void 0 }),
        },
        messageContextInfo: e.messageContextInfo,
      };
    }
    function N(e) {
      var t = e.messageContextInfo,
        n = babelHelpers.objectWithoutPropertiesLoose(e, u);
      return {
        pollCreationOptionImageMessage: { message: n },
        messageContextInfo: t,
      };
    }
    function M(e, t, n) {
      var a,
        i,
        l,
        s,
        u =
          e.messageContextInfo != null
            ? babelHelpers.extends({}, e, { messageContextInfo: void 0 })
            : e;
      if (
        ((n == null ? void 0 : n.isQuestion) === !0 && (u = x(u)),
        n != null && n.questionReplyQuotedMessage && (u = $(u)),
        t.associationType != null &&
          (t.associationType ===
          o("WAWebMessageAssociation.flow").MessageAssociationType.MEDIA_POLL
            ? (u = N(u))
            : o("WAWebAssociationProtoUtils").shouldWrapAssociatedChildForType(
                t.associationType,
              ) &&
              o("WAWebABProps").getABPropConfigValue(
                "wa_web_wrap_associated_child_message_enabled",
              ) &&
              (u = P(u))),
        t.isViewOnce && (u = L(u, t)),
        t.isDynamicReplyButtonsMsg === !0 &&
          (u = o(
            "WAWebButtonsMessageProtoUtils",
          ).createDynamicReplyButtonsMessage(u, t, n)),
        t.type === o("WAWebMsgType").MSG_TYPE.DOCUMENT &&
          (a = u.documentMessage) != null &&
          a.caption &&
          (u = E(u)),
        t.type === o("WAWebMsgType").MSG_TYPE.STICKER && (u = k(u)),
        t.type === o("WAWebMsgType").MSG_TYPE.STICKER_PACK && (u = I(u)),
        n != null && (i = n.groupMentions) != null && i.length && (u = T(u)),
        !((l = t.invokedBotWid) != null && l.isFbidBot()) &&
          (((s = t.invokedBotWid) != null && s.isPnBot()) ||
            t.subtype === "bot_request_welcome") &&
          o("WAWebBotBaseGating").isBotEnabled())
      ) {
        var c;
        u.messageContextInfo = babelHelpers.extends({}, u.messageContextInfo, {
          messageSecret: t.messageSecret,
          botMetadata: babelHelpers.extends(
            {},
            ((c = e.messageContextInfo) == null ? void 0 : c.botMetadata) || {},
            t.botTargetSenderJid instanceof r("WAWebWid")
              ? { invokerJid: t.botTargetSenderJid.toJid() }
              : {},
          ),
        });
      }
      return (
        t.type === o("WAWebMsgType").MSG_TYPE.RICH_RESPONSE &&
          t.isForwarded === !0 &&
          (u = D(u)),
        (n == null ? void 0 : n.isSpoiler) === !0 &&
          (u = o(
            "WAWebSpoilerFutureproofProtoUtils",
          ).createSpoilerFutureproofMessage(u, n)),
        e.messageContextInfo != null &&
          (u = babelHelpers.extends({}, u, {
            messageContextInfo: babelHelpers.extends(
              {},
              e.messageContextInfo,
              u.messageContextInfo,
            ),
          })),
        u
      );
    }
    function w(e) {
      ((e.imageMessage = void 0),
        (e.videoMessage = void 0),
        (e.documentMessage = void 0),
        (e.audioMessage = void 0),
        (e.ptvMessage = void 0),
        (e.stickerMessage = void 0),
        (e.lottieStickerMessage = void 0),
        (e.audioStickerMessage = void 0),
        (e.stickerPackMessage = void 0),
        (e.audioStickerPackMessage = void 0),
        (e.albumMessage = void 0));
    }
    function A(e) {
      return e == null
        ? !1
        : !!(
            e.imageMessage ||
            e.videoMessage ||
            e.documentMessage ||
            e.audioMessage ||
            e.ptvMessage ||
            e.stickerMessage ||
            e.lottieStickerMessage ||
            e.audioStickerMessage ||
            e.stickerPackMessage ||
            e.audioStickerPackMessage ||
            e.albumMessage
          );
    }
    var F = [
      "deviceSentMessage",
      "viewOnceMessage",
      "ephemeralMessage",
      "documentWithCaptionMessage",
      "viewOnceMessageV2",
      "editedMessage",
      "viewOnceMessageV2Extension",
      "groupMentionedMessage",
      "spoilerMessage",
      "botInvokeMessage",
      "statusMentionMessage",
      "pollCreationOptionImageMessage",
      "associatedChildMessage",
      "groupStatusMentionMessage",
      "pollCreationMessageV4",
      "statusAddYours",
      "groupStatusMessage",
      "limitSharingMessage",
      "questionMessage",
      "groupStatusMessageV2",
      "botForwardedMessage",
      "questionReplyMessage",
    ];
    function O(e) {
      var t = e;
      (A(t) && w(t),
        F.forEach(function (e) {
          var n,
            r = (n = t[e]) == null ? void 0 : n.message;
          r != null && A(r) && w(r);
        }));
    }
    function B(e, t, n, r, a) {
      var i;
      if (e.quotedMessage == null || (n && !t && !r)) return e;
      if (a && !W(e.quotedMessage)) return q(e);
      if (
        e.participant == null ||
        ((i = o("WAWebWidFactory").createWid(e.participant)) == null
          ? void 0
          : i.isBot()) === !0
      )
        return e;
      var l = e.participant,
        s = e.remoteJid,
        u = e.stanzaId,
        d = babelHelpers.objectWithoutPropertiesLoose(e, c);
      return t || n ? d : q(e);
    }
    function W(e) {
      return e.conversation != null || e.extendedTextMessage != null
        ? !0
        : o(
            "WAWebRemoveQuotedAttachmentMediaFields",
          ).FUTUREPROOF_WRAPPER_KEYS.some(function (t) {
            var n,
              r = (n = e[t]) == null ? void 0 : n.message;
            return r != null && W(r);
          });
    }
    function q(e) {
      var t = e.participant,
        n = e.quotedMessage,
        r = e.remoteJid,
        o = e.stanzaId,
        a = babelHelpers.objectWithoutPropertiesLoose(e, d);
      return a;
    }
    function U(e, t, n, r, o) {
      var a,
        i = e.botInvokeMessage,
        l =
          i == null || (a = i.message) == null ? void 0 : a.extendedTextMessage,
        s = l == null ? void 0 : l.contextInfo;
      if ((i == null ? void 0 : i.message) != null && l != null && s != null)
        return babelHelpers.extends({}, e, {
          botInvokeMessage: babelHelpers.extends({}, i, {
            message: babelHelpers.extends({}, i.message, {
              extendedTextMessage: babelHelpers.extends({}, l, {
                contextInfo: B(s, t, n, r, o),
              }),
            }),
          }),
        });
      var u = e.extendedTextMessage,
        c = u == null ? void 0 : u.contextInfo;
      return u == null || c == null
        ? e
        : babelHelpers.extends({}, e, {
            extendedTextMessage: babelHelpers.extends({}, u, {
              contextInfo: B(c, t, n, r, o),
            }),
          });
    }
    async function V(e) {
      var t,
        n,
        a,
        i = e.botMessageSecret,
        l = e.groupHasMuseAgent,
        s = l === void 0 ? !1 : l,
        u = e.isGroupAgentParticipantSend,
        c = u === void 0 ? !1 : u,
        d = e.hasGroupAgentTarget,
        m = d === void 0 ? c : d,
        p = e.hasOpenBotTarget,
        _ = p === void 0 ? !1 : p,
        f = e.isGroupMsg,
        g = f === void 0 ? !1 : f,
        h = e.isOpenBotGroup,
        y = h === void 0 ? !1 : h,
        C = e.mentionedJidList,
        b = e.message,
        v = e.messageSecret,
        S = r("WAWebStructuredClone")(b),
        R = !1;
      y === !0 &&
        o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled() &&
        (R = !0);
      var L = R && !m && !s;
      if ((L && O(S), c)) {
        var E;
        S.messageContextInfo = babelHelpers.extends({}, S.messageContextInfo, {
          botMessageSecret: null,
          messageSecret:
            v != null
              ? v
              : (E = S.messageContextInfo) == null
                ? void 0
                : E.messageSecret,
        });
      } else
        S.messageContextInfo = babelHelpers.extends({}, S.messageContextInfo, {
          messageSecret: null,
        });
      (i &&
        !c &&
        (S.messageContextInfo = babelHelpers.extends({}, S.messageContextInfo, {
          botMessageSecret: i,
        })),
        g &&
          o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled() &&
          H(S),
        (S = U(S, R, m, _, L)));
      var k =
        (t = S) == null ||
        (t = t.protocolMessage) == null ||
        (t = t.botFeedbackMessage) == null
          ? void 0
          : t.messageKey;
      k != null && k.remoteJid != null && delete k.remoteJid;
      var I =
        ((n = S) == null || (n = n.protocolMessage) == null
          ? void 0
          : n.type) ===
        o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type.REVOKE
          ? (a = S) == null || (a = a.protocolMessage) == null
            ? void 0
            : a.key
          : null;
      return (
        I != null && I.remoteJid != null && delete I.remoteJid,
        await o(
          "WAWebBotReplaceMentionWidsWithPushnames",
        ).replaceMentionWidsWithPushnames(S, C),
        S
      );
    }
    function H(e) {
      var t,
        n = (t = e.messageContextInfo) == null ? void 0 : t.botMetadata;
      if ((n == null ? void 0 : n.personaId) != null) {
        var r = n.personaId,
          o = babelHelpers.objectWithoutPropertiesLoose(n, m);
        e.messageContextInfo = babelHelpers.extends({}, e.messageContextInfo, {
          botMetadata: o,
        });
      }
    }
    function G(e) {
      var t,
        n,
        a,
        i = e,
        l =
          (t =
            e == null ||
            (n = e.botInvokeMessage) == null ||
            (n = n.message) == null ||
            (n = n.extendedTextMessage) == null ||
            (n = n.contextInfo) == null
              ? void 0
              : n.participant) != null
            ? t
            : e == null ||
                (a = e.extendedTextMessage) == null ||
                (a = a.contextInfo) == null
              ? void 0
              : a.participant;
      if (l != null) {
        var s = o("WAWebWidFactory").createWid(l);
        if (!s.isBot()) {
          var u, c, d;
          i = r("WAWebStructuredClone")(e);
          var m =
            (u =
              (c = i) == null ||
              (c = c.botInvokeMessage) == null ||
              (c = c.message) == null ||
              (c = c.extendedTextMessage) == null
                ? void 0
                : c.contextInfo) != null
              ? u
              : (d = i) == null || (d = d.extendedTextMessage) == null
                ? void 0
                : d.contextInfo;
          if (m != null) {
            var p = o("WAWebLidMigrationUtils").toLid(s);
            m.participant = o("WAWebE2EProtoUtils").encodeJid(p);
          }
        }
      }
      return i;
    }
    function z(e) {
      var t,
        n = e,
        a =
          e == null || (t = e.protocolMessage) == null || (t = t.key) == null
            ? void 0
            : t.participant;
      if (a != null) {
        var i = o("WAWebWidFactory").createWid(a);
        if (!i.isBot() && !i.isLid()) {
          var l;
          n = r("WAWebStructuredClone")(e);
          var s =
            (l = n) == null || (l = l.protocolMessage) == null ? void 0 : l.key;
          if (s != null) {
            var u = o("WAWebLidMigrationUtils").toLid(i);
            s.participant = o("WAWebE2EProtoUtils").encodeJid(u);
          }
        }
      }
      return n;
    }
    function j(e) {
      var t = e,
        n = (e == null ? void 0 : e.protocolMessage) != null;
      if (n) {
        var o, a;
        ((t = r("WAWebStructuredClone")(e)),
          (o = t.protocolMessage) == null ||
            (o = o.key) == null ||
            delete o.remoteJid,
          (a = t.protocolMessage) == null ||
            (a = a.key) == null ||
            delete a.participant);
      }
      return t;
    }
    function K(e) {
      var t = r("WAWebStructuredClone")(e);
      return (
        (t.messageContextInfo = babelHelpers.extends({}, t.messageContextInfo, {
          capiCreatedGroup: !0,
        })),
        t
      );
    }
    async function Q(e) {
      var t = await o("WAWebBackendApi").frontendSendAndReceive(
        "getDebugInfo",
        { addLanguageFields: !0, convertFields: !0, addUserAgentDetails: !0 },
      );
      t.sagaKey = "saga_v1_enabled";
      var n = babelHelpers.extends(
        { version: 1, debug_information: t },
        o("WAWebABPropsSaga").getIsSagaV1CarouselEnabled()
          ? { citations_carousel: !0 }
          : {},
      );
      e.messageContextInfo = babelHelpers.extends({}, e.messageContextInfo, {
        supportPayload: JSON.stringify(n),
      });
    }
    ((l.populateMessageContextInfo = _),
      (l.createPeerMsgProtobuf = f),
      (l.createMsgProtobuf = g),
      (l.createAddonProtobuf = h),
      (l.createProtobuf = b),
      (l.getProtobufMessage = S),
      (l.updateBotInvokeMsgProtoCopyForCapi = V),
      (l.updateFbidBotProtobuf = G),
      (l.updateFbidBotInvokeProtobuf = z),
      (l.updateBotProtobuf = j),
      (l.updateGroupMsgProtoWithCapiFlag = K),
      (l.addDebugInfoSupportPayload = Q));
  },
  98,
);
