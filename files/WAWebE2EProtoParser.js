__d(
  "WAWebE2EProtoParser",
  [
    "WALogger",
    "WAWebABPropsSaga",
    "WAWebAfterReadUtils",
    "WAWebAssociationProtoUtils",
    "WAWebBotBaseGating",
    "WAWebBotGroupGatingUtils",
    "WAWebBotMetadataProtoUtils",
    "WAWebBotModeSelectionProtoUtils",
    "WAWebBotUtils",
    "WAWebChannelVideoServerTranscodeGating",
    "WAWebCommonMsgSubtypeTypes",
    "WAWebCrashlog",
    "WAWebDecodeJid",
    "WAWebDisappearingModeProtoUtils",
    "WAWebE2EProtoParserForCtwaContext",
    "WAWebExperienceIdReceive",
    "WAWebForwardReachGating",
    "WAWebFutureproofProtoUtils",
    "WAWebLimitSharingGatingUtils",
    "WAWebLimitSharingProtoUtils",
    "WAWebMentionsCap",
    "WAWebMessageAssociation.flow",
    "WAWebMessageAssociationValidation",
    "WAWebMessagePluginParseProtobuf",
    "WAWebMsgAIProvenance",
    "WAWebMsgType",
    "WAWebNewsletterGatingUtils",
    "WAWebNewsletterIsNewsletterMsg",
    "WAWebOrgGatingUtils",
    "WAWebPairedMediaTypeProtoUtils",
    "WAWebParseForwardedAiBotMessageInfo",
    "WAWebParseForwardedNewsletterMessageInfo",
    "WAWebProtobufsE2E.pb",
    "WAWebQuestionsProtoUtils",
    "WAWebQuotedMessageProtoUtils",
    "WAWebStatusGatingUtils",
    "WAWebThreadsMetadataProtoUtils",
    "WAWebUpdateMmSignalSharingExpirationWindowWorkerCompatible",
    "WAWebViewMode.flow",
    "WAWebWamEnumE2eFailureReason",
    "WAWebWid",
    "isArrayNullOrEmpty",
    "justknobx",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v,
      S = 3;
    function R(t) {
      var n = t.bizInfo,
        r = t.bizSource,
        a = t.depth,
        i = a === void 0 ? 0 : a,
        l = t.editAttr,
        s = t.finalLocation,
        u = t.historyLidPnMappings,
        c = t.message,
        d = t.messageProtobuf,
        m = t.msgBotInfo,
        p = t.msgContext,
        _ = t.msgMeta,
        f = t.paymentInfo,
        g = t.quotedMsgSender,
        h = t.quotedPaymentInfo,
        y = t.rcat;
      d ||
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "drop: not Message",
              ])),
          )
          .sendLogs("null-message");
      var C = d.messageContextInfo,
        b = L({
          messageProtobuf: d,
          message: c,
          msgContext: p,
          paymentInfo: f,
          finalLocation: s,
          quotedPaymentInfo: h,
          bizInfo: n,
          editAttr: l,
          rcat: y,
          bizSource: r,
          msgMeta: _,
          msgBotInfo: m,
          historyLidPnMappings: u,
          depth: i,
          quotedMsgSender: g,
        }),
        v = b.contextInfo,
        S = b.msgData;
      return (
        $({ contextInfo: v, message: S, msgContext: p, quotedPaymentInfo: h }),
        O(S, C, p),
        S
      );
    }
    function L(e) {
      var t,
        n = e.bizInfo,
        r = e.bizSource,
        a = e.depth,
        i = a === void 0 ? 0 : a,
        l = e.editAttr,
        c = e.finalLocation,
        d = e.historyLidPnMappings,
        m = e.message,
        p = e.messageProtobuf,
        _ = e.msgBotInfo,
        f = e.msgContext,
        g = e.msgMeta,
        h = e.paymentInfo,
        y = e.quotedMsgSender,
        C = e.quotedPaymentInfo,
        b = e.rcat,
        v = p.callLogMesssage,
        S = o(
          "WAWebAssociationProtoUtils",
        ).validateMessageAssociationInMessageContextInfo(
          m,
          p.messageContextInfo,
          f,
          d,
        ),
        R =
          S != null
            ? o(
                "WAWebAssociationProtoUtils",
              ).getValidatedAssociationFieldsFromProto({
                baseMessage: m,
                messageAssociation: S,
                msgContext: f,
              })
            : null;
      if (
        R != null &&
        R.associationType ===
          o("WAWebMessageAssociation.flow").MessageAssociationType.UNKNOWN
      )
        return {
          contextInfo: null,
          msgData: I({
            baseMessage: m,
            associationType: R.associationType,
            parentMsgKey: R.associationParentMsgKey,
            viewMode: R.viewMode,
          }),
        };
      var L = o("WAWebMessagePluginParseProtobuf").parseProtobuf({
        messageProtobuf: p,
        baseMessage: m,
        msgContext: f,
        paymentInfo: h,
        quotedPaymentInfo: C,
        editAttr: l,
        bizInfo: n,
        finalLocation: c,
        rcat: b,
        bizSource: r,
        msgMeta: g,
        messageAssociation: S,
        msgBotInfo: _,
        quotedMsgSender: y,
      });
      if (L) {
        var $ =
          (L == null ? void 0 : L.msgData.type) ===
            o("WAWebMsgType").MSG_TYPE.UNKNOWN &&
          (L == null ? void 0 : L.msgData.futureproofType) != null;
        if (E(L.msgData, f)) return { contextInfo: null, msgData: k(m) };
        if (
          !$ &&
          (o("WAWebQuestionsProtoUtils").shouldFutureProofQuestionMessage(L) ||
            T(L))
        ) {
          var P = m,
            N = babelHelpers.extends({}, P, {
              type: o("WAWebMsgType").MSG_TYPE.UNKNOWN,
              kind: "unknown",
              subtype: void 0,
            });
          return { contextInfo: null, msgData: N };
        }
        if (S != null) {
          var O = o(
            "WAWebAssociationProtoUtils",
          ).convertAssociationTypeFromProtoToClientSupportedAssociationType(
            S.associationType,
          );
          if (
            !$ &&
            O !==
              o("WAWebMessageAssociation.flow").MessageAssociationType
                .BOT_PLUGIN &&
            (L == null ? void 0 : L.msgData.associationType) !== O &&
            !D(p)
          ) {
            var B;
            throw (
              o("WALogger")
                .WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "parseMsgProto: Association type mismatch, parsedData Msg type: ",
                      ", associationTypeFromProtoCasted: ",
                      ", parsedData associationType: ",
                      ", editAttr: ",
                      ", protocolMessageType: ",
                      ", msgMeta type: ",
                      ", msgMeta pollType: ",
                      ", msgMeta eventType: ",
                      ", botEditType: ",
                      "",
                    ])),
                  L == null ? void 0 : L.msgData.type,
                  O,
                  L == null ? void 0 : L.msgData.associationType,
                  l,
                  p == null || (B = p.protocolMessage) == null
                    ? void 0
                    : B.type,
                  g == null ? void 0 : g.type,
                  g == null ? void 0 : g.pollType,
                  g == null ? void 0 : g.eventType,
                  _ == null ? void 0 : _.botEditType,
                )
                .tags("messaging")
                .sendLogs("parseMsgProto-association-type-mismatch", {
                  sampling: 0.01,
                }),
              new (o(
                "WAWebMessageAssociationValidation",
              ).MessageAssociationValidationError)(
                o("WAWebMessageAssociationValidation")
                  .MessageAssociationValidationErrorCode.INVALID_CHILD_MESSAGE,
                o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
                  .INVALID_MESSAGE,
              )
            );
          }
        }
        return (
          o("WAWebLimitSharingProtoUtils").parseLimitSharingFromMessage(
            m,
            p,
            f,
          ),
          o("WAWebLimitSharingGatingUtils").isAcp2Enabled()
            ? o("WAWebLimitSharingProtoUtils").parseAcp2SettingFromMessage(
                m,
                p,
                f,
              )
            : o(
                "WAWebLimitSharingProtoUtils",
              ).updateExistingAcp2SettingFromMessage(m, p, f),
          x(L.msgData),
          L
        );
      }
      var W = p.deviceSentMessage;
      (W && M(m, W, f, i), v && A(m, v));
      var q = p.groupStatusMessageV2;
      q != null && F(m, q, f, i);
      var U = o("WAWebFutureproofProtoUtils").maybeGetFutureproofMessage(p, {
        isNewsletter:
          ((t = m.id) == null || (t = t.remote) == null
            ? void 0
            : t.isNewsletter()) === !0,
      });
      if (U != null)
        w({
          depth: i,
          message: m,
          futureproofMessage: U,
          msgContext: f,
          topLevelMessageContextInfo: p.messageContextInfo,
          editAttr: l,
        });
      else {
        if (R != null && p.associatedChildMessage != null)
          return (
            o("WALogger")
              .WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "parseMsgProto: unopened associated child wrapper, associationType: ",
                    ", msgContext: ",
                    ", viewMode: ",
                    "",
                  ])),
                R.associationType,
                f,
                R.viewMode,
              )
              .tags("messaging")
              .sendLogs("parseMsgProto-unopened-associated-child", {
                sampling: 0.01,
              }),
            {
              contextInfo: null,
              msgData: I({
                baseMessage: m,
                associationType: o("WAWebMessageAssociation.flow")
                  .MessageAssociationType.UNKNOWN,
                parentMsgKey: R.associationParentMsgKey,
                viewMode: o("WAWebViewMode.flow").ViewModeType.HIDDEN,
              }),
            }
          );
        if (p.botForwardedMessage != null)
          return { contextInfo: null, msgData: k(m) };
      }
      return { contextInfo: null, msgData: m };
    }
    function E(e, t) {
      var n, r;
      if (
        e.type !== o("WAWebMsgType").MSG_TYPE.RICH_RESPONSE ||
        t === "quoted" ||
        t === "history_quoted"
      )
        return !1;
      var a = (n = e.id) == null ? void 0 : n.participant;
      return (
        ((r = e.id) == null || (r = r.remote) == null
          ? void 0
          : r.isGroup()) === !0 &&
        a != null &&
        o("WAWebBotUtils").isWidStandardGroupAgentFbidWid(a) &&
        !o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled()
      );
    }
    function k(e) {
      return babelHelpers.extends({}, e, {
        type: o("WAWebMsgType").MSG_TYPE.UNKNOWN,
        kind: "unknown",
        subtype: void 0,
        futureproofType: o("WAWebMsgType").MSG_TYPE.RICH_RESPONSE,
      });
    }
    function I(e) {
      var t = e.associationType,
        n = e.baseMessage,
        r = e.parentMsgKey,
        a = e.viewMode;
      return babelHelpers.extends({}, n, {
        type: o("WAWebMsgType").MSG_TYPE.UNKNOWN,
        kind: "associatedUnknown",
        associationType: t,
        parentMsgKey: r,
        viewMode: a,
      });
    }
    function T(e) {
      var t = e.msgData;
      return r("WAWebNewsletterIsNewsletterMsg")(t)
        ? t.isFromTemplate === !0 ||
            t.hydratedButtons != null ||
            t.isDynamicReplyButtonsMsg === !0 ||
            t.dynamicReplyButtons != null ||
            t.carouselCardsParsed != null
        : !1;
    }
    function D(e) {
      var t, n;
      return (
        (e == null || (t = e.protocolMessage) == null ? void 0 : t.type) ===
          o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type.MESSAGE_EDIT ||
        (e == null || (n = e.secretEncryptedMessage) == null
          ? void 0
          : n.secretEncType) ===
          o("WAWebProtobufsE2E.pb").Message$SecretEncryptedMessage$SecretEncType
            .MESSAGE_EDIT
      );
    }
    function x(e) {
      e.isViewOnce === !0 &&
        ([
          "body",
          "caption",
          "dashManifestUrl",
          "deprecatedMms3Url",
          "directPath",
          "encFilehash",
          "filehash",
          "mediaKey",
          "mediaKeyTimestamp",
          "scanLengths",
          "scansSidecar",
          "size",
          "staticUrl",
          "thumbnailDirectPath",
          "thumbnailEncSha256",
          "thumbnailSha256",
          "url",
          "height",
          "width",
        ].forEach(function (t) {
          e[t] = void 0;
        }),
        "metadataUrl" in e &&
          e.metadataUrl != null &&
          o(
            "WAWebChannelVideoServerTranscodeGating",
          ).isChannelVideoServerTranscodeUploadEnabled() &&
          (e.metadataUrl = void 0));
    }
    function $(e) {
      var t = e.contextInfo,
        n = e.message,
        r = e.msgContext,
        a = e.quotedPaymentInfo;
      t &&
        (P(n, t, r, a),
        o("WAWebE2EProtoParserForCtwaContext").parseCtwaContextProto(n, t));
    }
    function P(e, t, n, a) {
      var i = t.quotedMessage,
        l = t.mentionedJid,
        s = t.groupMentions;
      if (i != null && i.reactionMessage == null) {
        var u = e.selectedCarouselCardIndex != null;
        e.quotedMsg = o("WAWebQuotedMessageProtoUtils").parseQuotedMessage({
          quotedMsg: i,
          msgContext: n,
          isCarouselCardReply: u,
          contextInfo: t,
          targetMessageKey: e.id,
        });
      }
      (o("WAWebQuestionsProtoUtils").maybeAddQuestionReplyQuotedMessage(
        e,
        t.questionReplyQuotedMessage,
      ),
        e.quotedMsg &&
          e.quotedMsg.type === "payment" &&
          a &&
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "parseContextInfoProto: payment not supported",
              ])),
          ),
        (e.quotedStanzaID = t.stanzaId),
        (e.quotedParticipant = o("WAWebDecodeJid").decodeJid(t.participant)),
        (e.quotedRemoteJid = o("WAWebDecodeJid").decodeJid(t.remoteJid)),
        (e.quotedGroupSubject = o("WAWebDecodeJid").decodeJid(t.groupSubject)),
        (e.quotedParentGroupJid = o("WAWebDecodeJid").decodeJid(
          t.parentGroupJid,
        )),
        (e.quotedType = t.quotedType),
        (e.mentionedJidList = Array.isArray(l)
          ? o("WAWebMentionsCap")
              .capMentions(l, "mentionedJid")
              .map(o("WAWebDecodeJid").decodeJid)
          : l),
        (e.groupMentions = Array.isArray(s)
          ? o("WAWebMentionsCap")
              .capMentions(s, "groupMentions")
              .map(function (e) {
                return {
                  groupSubject: e.groupSubject,
                  groupJid: o("WAWebDecodeJid").decodeJid(e.groupJid),
                };
              })
          : s),
        (e.isForwarded = t.isForwarded),
        (e.isQuestion = t.isQuestion),
        (e.isSpoiler = t.isSpoiler),
        (e.forwardingScore = t.forwardingScore),
        t.isForwarded === !0 &&
          t.forwardReachScore != null &&
          (o("WAWebForwardReachGating").isForwardReachScoreSendEnabled() ||
            o("WAWebForwardReachGating").isForwardReachStatsLoggingEnabled()) &&
          (e.forwardReachScore = t.forwardReachScore),
        o("WAWebExperienceIdReceive").maybeStampExperienceIds(e, t, n),
        (e.nonJidMentions = t.nonJidMentions),
        t.expiration != null && (e.ephemeralDuration = t.expiration),
        t.ephemeralSettingTimestamp != null &&
          (e.ephemeralSettingTimestamp = t.ephemeralSettingTimestamp),
        t.ephemeralSharedSecret != null &&
          (e.ephemeralSharedSecret = t.ephemeralSharedSecret));
      var p = t.disappearingMode;
      if (p != null) {
        var _ = o(
          "WAWebDisappearingModeProtoUtils",
        ).protoToDisappearingModeInitiator(e, p);
        _ != null && (e.disappearingModeInitiator = _);
        var f = o("WAWebDisappearingModeProtoUtils").protoToDisappearingMode(
          e,
          p,
        );
        f != null &&
          ((e.disappearingModeTrigger = f.disappearingModeTrigger),
          (e.disappearingModeInitiatedByMe = f.initiatedByMe));
      }
      (t.actionLink != null && (e.actionLink = t.actionLink),
        t.afterReadDuration != null &&
          o("WAWebAfterReadUtils").isAfterReadEnabled() &&
          (e.afterReadDuration = t.afterReadDuration),
        t.smbClientCampaignId != null &&
          (e.smbClientCampaignId = t.smbClientCampaignId));
      var g = o("WAWebPairedMediaTypeProtoUtils").pairedMediaTypeFromProto(
        t.pairedMediaType,
      );
      if (
        (g != null && (e.pairedMediaType = g),
        r("WAWebNewsletterIsNewsletterMsg")(e) &&
          o("WAWebNewsletterGatingUtils").isChannelSGIReceiverEnabled())
      ) {
        var h = o("WAWebMsgAIProvenance").aiProvenanceFromProto(t.aiProvenance);
        h != null && (e.aiProvenance = h);
      }
      if (t.forwardedNewsletterMessageInfo != null)
        try {
          e.forwardedNewsletterMessageInfo = o(
            "WAWebParseForwardedNewsletterMessageInfo",
          ).parseForwardedNewsletterMessageInfo(
            t.forwardedNewsletterMessageInfo,
          );
        } catch (e) {
          o("WALogger")
            .ERROR(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "parseContextInfoProto: failed to parse forwarded newsletter info",
                ])),
            )
            .sendLogs("Failed to parse Forwarded Newsletter Message Info.");
        }
      var y = t.forwardedAiBotMessageInfo;
      if (y != null && o("WAWebBotBaseGating").isAiForwardAttributionEnabled())
        try {
          e.forwardedAiBotMessageInfo = o(
            "WAWebParseForwardedAiBotMessageInfo",
          ).parseForwardedAiBotMessageInfo(y);
        } catch (e) {
          o("WALogger")
            .ERROR(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "parseContextInfoProto: failed to parse forwarded AI bot message info",
                ])),
            )
            .sendLogs("Failed to parse Forwarded AI Bot Message Info.");
        }
      (o(
        "WAWebUpdateMmSignalSharingExpirationWindowWorkerCompatible",
      ).updateMmSignalSharingExpirationWindow(e, t),
        t.statusAttributions != null &&
          t.statusAttributions.length > 0 &&
          (e.statusAttributions = t.statusAttributions),
        t.statusAudienceMetadata != null &&
          N(t.statusAudienceMetadata) &&
          (e.statusAudienceMetadata = t.statusAudienceMetadata));
      var C = t.featureEligibilities;
      ((C == null ? void 0 : C.cannotBeRanked) != null &&
        (e.cannotBeRanked = C.cannotBeRanked),
        (C == null ? void 0 : C.canBeReshared) != null &&
          (e.canBeReshared = C.canBeReshared));
    }
    function N(e) {
      return (
        o("WAWebStatusGatingUtils").isStatusCloseFriendsViewerSideEnabled() ||
        ((e.audienceType ===
          o("WAWebProtobufsE2E.pb")
            .ContextInfo$StatusAudienceMetadata$AudienceType.ORG ||
          e.orgId != null) &&
          o("WAWebOrgGatingUtils").isOrgStatusReceiverEnabled())
      );
    }
    function M(e, t, n, a) {
      if ((a === void 0 && (a = 0), r("justknobx")._("2451") && a >= S)) {
        o("WALogger")
          .WARN(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "parseDeviceSentMessage: nesting depth exceeded limit of ",
                "",
              ])),
            S,
          )
          .tags("messaging")
          .sendLogs("parse-device-sent-msg-max-depth");
        return;
      }
      if (n === "relay")
        o("WALogger")
          .ERROR(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "parseDeviceSentMessage: ignoring destinationJid of an incoming deviceSentMessage",
              ])),
          )
          .tags("messaging")
          .sendLogs("parse-device-sent-msg-relay-destination-ignored");
      else {
        var i = o("WAWebDecodeJid").decodeJid(t.destinationJid);
        ((e.id.remote = i), (e.to = i));
      }
      Object.assign(
        e,
        R({
          messageProtobuf: t.message,
          message: e,
          msgContext: n,
          depth: a + 1,
        }),
      );
    }
    function w(e) {
      var t = e.depth,
        n = t === void 0 ? 0 : t,
        a = e.editAttr,
        i = e.futureproofMessage,
        l = e.message,
        s = e.msgContext,
        u = e.topLevelMessageContextInfo;
      if (r("justknobx")._("2451") && n >= S) {
        o("WALogger")
          .WARN(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "parseFutureproofMessageProto: nesting depth exceeded limit of ",
                "",
              ])),
            S,
          )
          .tags("messaging")
          .sendLogs("parse-futureproof-msg-max-depth");
        return;
      }
      var c = r("nullthrows")(i.message),
        d = [],
        m =
          u == null
            ? babelHelpers.extends({}, c.messageContextInfo, { threadId: d })
            : babelHelpers.extends({}, c.messageContextInfo, u, {
                threadId: d,
              });
      Object.assign(
        l,
        R({
          messageProtobuf: babelHelpers.extends({}, c, {
            messageContextInfo: m,
          }),
          message: l,
          msgContext: s,
          editAttr: a,
          depth: n + 1,
        }),
      );
    }
    function A(e, t) {
      e.type = o("WAWebMsgType").MSG_TYPE.CALL_LOG;
      var n = !!t.isVideo;
      t.participants.length > 1
        ? (e.subtype = n
            ? o("WAWebCommonMsgSubtypeTypes").MsgSubtype.MissGroupVideo
            : o("WAWebCommonMsgSubtypeTypes").MsgSubtype.MissGroup)
        : (e.subtype = n
            ? o("WAWebCommonMsgSubtypeTypes").MsgSubtype.MissVideo
            : o("WAWebCommonMsgSubtypeTypes").MsgSubtype.Miss);
    }
    function F(e, t, n, a) {
      if ((a === void 0 && (a = 0), r("justknobx")._("2451") && a >= S)) {
        o("WALogger")
          .WARN(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "parseGroupStatusMessageV2: nesting depth exceeded limit of ",
                "",
              ])),
            S,
          )
          .tags("messaging")
          .sendLogs("parse-group-status-msg-max-depth");
        return;
      }
      (t == null ? void 0 : t.message) != null
        ? ((e.isGroupStatus = !0),
          Object.assign(
            e,
            R({
              messageProtobuf: t.message,
              message: e,
              msgContext: n,
              depth: a + 1,
            }),
          ))
        : o("WALogger")
            .WARN(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "[parseGroupStatusMessageV2] Unable to parse possible group status message",
                ])),
            )
            .sendLogs("parse-group-status-message-skipped");
    }
    function O(e, t, n) {
      var a, i, l, s;
      if (t) {
        t.messageSecret != null &&
          n !== "quoted" &&
          n !== "history_quoted" &&
          (e.messageSecret = new Uint8Array(t.messageSecret));
        var u =
          ((a = e.id) == null || (a = a.participant) == null
            ? void 0
            : a.isBot()) === !0 ||
          ((i = e.id) == null || (i = i.remote) == null
            ? void 0
            : i.isBot()) === !0;
        if (
          (u
            ? o("WAWebBotMetadataProtoUtils").parseBotMetadataProto(e, t)
            : B(e.id, t) &&
              o("WAWebBotMetadataProtoUtils").parseBotMetadataProto(e, t, !0),
          (t == null || (l = t.botMetadata) == null
            ? void 0
            : l.verificationMetadata) != null &&
            (e.botSignatureVerificationMetadata =
              t.botMetadata.verificationMetadata),
          r("WAWebWid").isCAPISupportAccount(
            e == null || (s = e.id) == null ? void 0 : s.remote,
          ) && (t == null ? void 0 : t.supportPayload) != null)
        ) {
          var c = JSON.parse(t.supportPayload);
          if (
            (c.should_show_system_message != null &&
              (e.shouldShowSupportAISystemMessage =
                c.should_show_system_message),
            c.is_ai_message != null &&
              o("WAWebABPropsSaga").getIsSagaProtobufAIStardustEnabled() &&
              (e.isSupportAIMessage = c.is_ai_message),
            Array.isArray(c.citation_items) &&
              c.citation_items.length > 0 &&
              (e.supportCitations = c.citation_items.map(function (e) {
                return {
                  title: e.title,
                  subtitle: e.subtitle,
                  cmsId: e.cms_id,
                  imageUrl: e.image_url,
                };
              })),
            c.should_upload_client_logs === !0 &&
              o("WAWebABPropsSaga").getIsSagaV1ReengagementEnabled())
          )
            if (c.ticket_id != null && c.ticket_id !== "no_ticket_created") {
              var d = 864e5;
              o("WALogger").LOG(
                y ||
                  (y = babelHelpers.taggedTemplateLiteralLoose([
                    "InAppSupport: Uploading logs for ticketId=",
                    "",
                  ])),
                c.ticket_id,
              );
              var m = {
                reason: o("WAWebCrashlog").SERVER_REQUESTED,
                immediate: !0,
                isHighPri: !0,
                logType: o("WAWebCrashlog").LogType.SUPPORT,
                ticketId: c.ticket_id,
                fromTimestamp: Date.now() - d,
              };
              o("WAWebCrashlog")
                .upload(m)
                .then(function (e) {
                  e == null
                    ? o("WALogger").LOG(
                        C ||
                          (C = babelHelpers.taggedTemplateLiteralLoose([
                            "InAppSupport: Logs upload failed for ticketId=",
                            "",
                          ])),
                        c.ticket_id,
                      )
                    : o("WALogger").LOG(
                        b ||
                          (b = babelHelpers.taggedTemplateLiteralLoose([
                            "InAppSupport: Logs upload complete for ticketId=",
                            ", logsId=",
                            "",
                          ])),
                        c.ticket_id,
                        e,
                      );
                });
            } else
              o("WALogger").LOG(
                v ||
                  (v = babelHelpers.taggedTemplateLiteralLoose([
                    "InAppSupport: Could not upload logs. No ticketId was provided.",
                  ])),
              );
        }
        (!r("isArrayNullOrEmpty")(t.threadId) &&
          e.id != null &&
          o("WAWebThreadsMetadataProtoUtils").parseThreadsMetadataProto(e, t),
          o("WAWebThreadsMetadataProtoUtils").maybeParseAiThreadInfoFromProto(
            e,
            t,
          ),
          o(
            "WAWebBotModeSelectionProtoUtils",
          ).parseBotModeSelectionMetadataProto(e, t),
          o(
            "WAWebThreadsMetadataProtoUtils",
          ).maybeAddHistoricalAiThreadForMetaAi(e, n));
      }
    }
    function B(e, t) {
      var n,
        r,
        a,
        i = (n = t.botMetadata) == null ? void 0 : n.botGroupMetadata;
      if (i == null) return !1;
      var l = (r = i.participantsMetadata) != null ? r : [];
      return (
        (e == null || (a = e.remote) == null ? void 0 : a.isGroup()) === !0 &&
        o("WAWebBotMetadataProtoUtils").hasGroupBotMetadata(
          l,
          o("WAWebBotGroupGatingUtils").isGroupBotParticipantEnabled,
        )
      );
    }
    ((l.parseMsgProto = R),
      (l.parseContextInfo = $),
      (l.parseContextInfoProto = P),
      (l.parseMessageContextInfoProto = O));
  },
  98,
);
