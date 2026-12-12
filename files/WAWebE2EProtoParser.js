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
      S,
      R = 3;
    function L(t) {
      var n = t.bizInfo,
        r = t.bizSource,
        a = t.depth,
        i = a === void 0 ? 0 : a,
        l = t.editAttr,
        s = t.finalLocation,
        u = t.historyLidPnMappings,
        c = t.isUntrustedHistoryBundle,
        d = t.message,
        m = t.messageProtobuf,
        p = t.msgBotInfo,
        _ = t.msgContext,
        f = t.msgMeta,
        g = t.paymentInfo,
        h = t.quotedMsgSender,
        y = t.quotedPaymentInfo,
        C = t.rcat;
      m ||
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "drop: not Message",
              ])),
          )
          .sendLogs("null-message");
      var b = m.messageContextInfo,
        v = E({
          messageProtobuf: m,
          message: d,
          msgContext: _,
          paymentInfo: g,
          finalLocation: s,
          quotedPaymentInfo: y,
          bizInfo: n,
          editAttr: l,
          rcat: C,
          bizSource: r,
          msgMeta: f,
          msgBotInfo: p,
          historyLidPnMappings: u,
          isUntrustedHistoryBundle: c,
          depth: i,
          quotedMsgSender: h,
        }),
        S = v.contextInfo,
        R = v.msgData;
      return (
        M({ contextInfo: S, message: R, msgContext: _, quotedPaymentInfo: y }),
        q(R, b, _),
        R
      );
    }
    function E(e) {
      var t,
        n = e.bizInfo,
        r = e.bizSource,
        a = e.depth,
        i = a === void 0 ? 0 : a,
        l = e.editAttr,
        c = e.finalLocation,
        d = e.historyLidPnMappings,
        m = e.isUntrustedHistoryBundle,
        p = e.message,
        _ = e.messageProtobuf,
        f = e.msgBotInfo,
        g = e.msgContext,
        h = e.msgMeta,
        y = e.paymentInfo,
        C = e.quotedMsgSender,
        b = e.quotedPaymentInfo,
        v = e.rcat,
        S = _.callLogMesssage,
        R = o(
          "WAWebAssociationProtoUtils",
        ).validateMessageAssociationInMessageContextInfo(
          p,
          _.messageContextInfo,
          g,
          d,
        ),
        L =
          R != null
            ? o(
                "WAWebAssociationProtoUtils",
              ).getValidatedAssociationFieldsFromProto({
                baseMessage: p,
                messageAssociation: R,
                msgContext: g,
              })
            : null;
      if (
        L != null &&
        L.associationType ===
          o("WAWebMessageAssociation.flow").MessageAssociationType.UNKNOWN
      )
        return {
          contextInfo: null,
          msgData: x({
            baseMessage: p,
            associationType: L.associationType,
            parentMsgKey: L.associationParentMsgKey,
            viewMode: L.viewMode,
          }),
        };
      var E = o("WAWebMessagePluginParseProtobuf").parseProtobuf({
        messageProtobuf: _,
        baseMessage: p,
        msgContext: g,
        paymentInfo: y,
        quotedPaymentInfo: b,
        editAttr: l,
        bizInfo: n,
        finalLocation: c,
        rcat: v,
        bizSource: r,
        msgMeta: h,
        messageAssociation: R,
        msgBotInfo: f,
        isUntrustedHistoryBundle: m,
        quotedMsgSender: C,
      });
      if (E) {
        var I =
          (E == null ? void 0 : E.msgData.type) ===
            o("WAWebMsgType").MSG_TYPE.UNKNOWN &&
          (E == null ? void 0 : E.msgData.futureproofType) != null;
        if (T(E.msgData, g)) return { contextInfo: null, msgData: D(p) };
        if (
          !I &&
          (o("WAWebQuestionsProtoUtils").shouldFutureProofQuestionMessage(E) ||
            $(E))
        ) {
          var M = p,
            w = babelHelpers.extends({}, M, {
              type: o("WAWebMsgType").MSG_TYPE.UNKNOWN,
              kind: "unknown",
              subtype: void 0,
            });
          return { contextInfo: null, msgData: w };
        }
        if (R != null) {
          var A = o(
            "WAWebAssociationProtoUtils",
          ).convertAssociationTypeFromProtoToClientSupportedAssociationType(
            R.associationType,
          );
          if (
            !I &&
            A !==
              o("WAWebMessageAssociation.flow").MessageAssociationType
                .BOT_PLUGIN &&
            (E == null ? void 0 : E.msgData.associationType) !== A &&
            !P(_)
          ) {
            var q;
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
                  E == null ? void 0 : E.msgData.type,
                  A,
                  E == null ? void 0 : E.msgData.associationType,
                  l,
                  _ == null || (q = _.protocolMessage) == null
                    ? void 0
                    : q.type,
                  h == null ? void 0 : h.type,
                  h == null ? void 0 : h.pollType,
                  h == null ? void 0 : h.eventType,
                  f == null ? void 0 : f.botEditType,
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
        return (k(p, p, _, g, E.contextInfo, m), N(E.msgData), E);
      }
      var U = _.deviceSentMessage;
      (U && F(p, U, g, i, m), S && B(p, S));
      var V = _.groupStatusMessageV2;
      V != null && W(p, V, g, i, m);
      var H = o("WAWebFutureproofProtoUtils").maybeGetFutureproofMessage(_, {
        isNewsletter:
          ((t = p.id) == null || (t = t.remote) == null
            ? void 0
            : t.isNewsletter()) === !0,
      });
      if (H != null)
        O({
          depth: i,
          message: p,
          futureproofMessage: H,
          msgContext: g,
          topLevelMessageContextInfo: _.messageContextInfo,
          editAttr: l,
          isUntrustedHistoryBundle: m,
        });
      else {
        if (L != null && _.associatedChildMessage != null)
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
                L.associationType,
                g,
                L.viewMode,
              )
              .tags("messaging")
              .sendLogs("parseMsgProto-unopened-associated-child", {
                sampling: 0.01,
              }),
            {
              contextInfo: null,
              msgData: x({
                baseMessage: p,
                associationType: o("WAWebMessageAssociation.flow")
                  .MessageAssociationType.UNKNOWN,
                parentMsgKey: L.associationParentMsgKey,
                viewMode: o("WAWebViewMode.flow").ViewModeType.HIDDEN,
              }),
            }
          );
        if (_.botForwardedMessage != null)
          return { contextInfo: null, msgData: D(p) };
      }
      return { contextInfo: null, msgData: p };
    }
    function k(e, t, n, r, a, i) {
      (i === !0 &&
        o(
          "WAWebLimitSharingGatingUtils",
        ).isLimitSharingGroupProtoUpdateEnabled()) ||
        (o("WAWebLimitSharingProtoUtils").parseLimitSharingFromMessage(
          e,
          n,
          r,
          I(a),
        ),
        o("WAWebLimitSharingGatingUtils").isAcp2Enabled()
          ? o("WAWebLimitSharingProtoUtils").parseAcp2SettingFromMessage(
              t,
              n,
              r,
            )
          : o(
              "WAWebLimitSharingProtoUtils",
            ).updateExistingAcp2SettingFromMessage(t, n, r));
    }
    function I(e) {
      var t;
      return (
        (e == null ? void 0 : e.isForwarded) === !0 ||
        ((t = e == null ? void 0 : e.forwardingScore) != null ? t : 0) > 0
      );
    }
    function T(e, t) {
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
    function D(e) {
      return babelHelpers.extends({}, e, {
        type: o("WAWebMsgType").MSG_TYPE.UNKNOWN,
        kind: "unknown",
        subtype: void 0,
        futureproofType: o("WAWebMsgType").MSG_TYPE.RICH_RESPONSE,
      });
    }
    function x(e) {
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
    function $(e) {
      var t = e.msgData;
      return r("WAWebNewsletterIsNewsletterMsg")(t)
        ? t.isFromTemplate === !0 ||
            t.hydratedButtons != null ||
            t.isDynamicReplyButtonsMsg === !0 ||
            t.dynamicReplyButtons != null ||
            t.carouselCardsParsed != null
        : !1;
    }
    function P(e) {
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
    function N(e) {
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
    function M(e) {
      var t = e.contextInfo,
        n = e.message,
        r = e.msgContext,
        a = e.quotedPaymentInfo;
      t &&
        (w(n, t, r, a),
        o("WAWebE2EProtoParserForCtwaContext").parseCtwaContextProto(n, t));
    }
    function w(e, t, n, a) {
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
          A(t.statusAudienceMetadata) &&
          (e.statusAudienceMetadata = t.statusAudienceMetadata));
      var C = t.featureEligibilities;
      ((C == null ? void 0 : C.cannotBeRanked) != null &&
        (e.cannotBeRanked = C.cannotBeRanked),
        (C == null ? void 0 : C.canBeReshared) != null &&
          (e.canBeReshared = C.canBeReshared));
    }
    function A(e) {
      return (
        o("WAWebStatusGatingUtils").isStatusCloseFriendsViewerSideEnabled() ||
        ((e.audienceType ===
          o("WAWebProtobufsE2E.pb")
            .ContextInfo$StatusAudienceMetadata$AudienceType.ORG ||
          e.orgId != null) &&
          o("WAWebOrgGatingUtils").isOrgStatusReceiverEnabled())
      );
    }
    function F(e, t, n, a, i) {
      if ((a === void 0 && (a = 0), r("justknobx")._("2451") && a >= R)) {
        o("WALogger")
          .WARN(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "parseDeviceSentMessage: nesting depth exceeded limit of ",
                "",
              ])),
            R,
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
      else if (
        i === !0 &&
        o(
          "WAWebLimitSharingGatingUtils",
        ).isLimitSharingGroupProtoUpdateEnabled()
      )
        o("WALogger")
          .WARN(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "parseDeviceSentMessage: ignoring destinationJid in untrusted group-history bundle",
              ])),
          )
          .tags("messaging")
          .sendLogs("parse-device-sent-msg-bundle-destination-ignored");
      else {
        var l = o("WAWebDecodeJid").decodeJid(t.destinationJid);
        ((e.id.remote = l), (e.to = l));
      }
      Object.assign(
        e,
        L({
          messageProtobuf: t.message,
          message: e,
          msgContext: n,
          depth: a + 1,
          isUntrustedHistoryBundle: i,
        }),
      );
    }
    function O(e) {
      var t = e.depth,
        n = t === void 0 ? 0 : t,
        a = e.editAttr,
        i = e.futureproofMessage,
        l = e.isUntrustedHistoryBundle,
        s = e.message,
        u = e.msgContext,
        c = e.topLevelMessageContextInfo;
      if (r("justknobx")._("2451") && n >= R) {
        o("WALogger")
          .WARN(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "parseFutureproofMessageProto: nesting depth exceeded limit of ",
                "",
              ])),
            R,
          )
          .tags("messaging")
          .sendLogs("parse-futureproof-msg-max-depth");
        return;
      }
      var d = r("nullthrows")(i.message),
        m = [],
        p =
          c == null
            ? babelHelpers.extends({}, d.messageContextInfo, { threadId: m })
            : babelHelpers.extends({}, d.messageContextInfo, c, {
                threadId: m,
              });
      Object.assign(
        s,
        L({
          messageProtobuf: babelHelpers.extends({}, d, {
            messageContextInfo: p,
          }),
          message: s,
          msgContext: u,
          editAttr: a,
          depth: n + 1,
          isUntrustedHistoryBundle: l,
        }),
      );
    }
    function B(e, t) {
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
    function W(e, t, n, a, i) {
      if ((a === void 0 && (a = 0), r("justknobx")._("2451") && a >= R)) {
        o("WALogger")
          .WARN(
            h ||
              (h = babelHelpers.taggedTemplateLiteralLoose([
                "parseGroupStatusMessageV2: nesting depth exceeded limit of ",
                "",
              ])),
            R,
          )
          .tags("messaging")
          .sendLogs("parse-group-status-msg-max-depth");
        return;
      }
      (t == null ? void 0 : t.message) != null
        ? ((e.isGroupStatus = !0),
          Object.assign(
            e,
            L({
              messageProtobuf: t.message,
              message: e,
              msgContext: n,
              depth: a + 1,
              isUntrustedHistoryBundle: i,
            }),
          ))
        : o("WALogger")
            .WARN(
              y ||
                (y = babelHelpers.taggedTemplateLiteralLoose([
                  "[parseGroupStatusMessageV2] Unable to parse possible group status message",
                ])),
            )
            .sendLogs("parse-group-status-message-skipped");
    }
    function q(e, t, n) {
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
            : U(e.id, t) &&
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
                C ||
                  (C = babelHelpers.taggedTemplateLiteralLoose([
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
                        b ||
                          (b = babelHelpers.taggedTemplateLiteralLoose([
                            "InAppSupport: Logs upload failed for ticketId=",
                            "",
                          ])),
                        c.ticket_id,
                      )
                    : o("WALogger").LOG(
                        v ||
                          (v = babelHelpers.taggedTemplateLiteralLoose([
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
                S ||
                  (S = babelHelpers.taggedTemplateLiteralLoose([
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
    function U(e, t) {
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
    ((l.parseMsgProto = L),
      (l.parseContextInfo = M),
      (l.parseContextInfoProto = w),
      (l.parseMessageContextInfoProto = q));
  },
  98,
);
