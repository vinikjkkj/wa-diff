__d(
  "WAWebMessageSendReporter",
  [
    "MetaConfig",
    "WALogger",
    "WAStartSendToSentQplFlow",
    "WAWebAfterReadUtils",
    "WAWebAppTracker",
    "WAWebCoreActionsODS",
    "WAWebCoreActionsODSMsgGetters",
    "WAWebCoreActionsODSSyncd",
    "WAWebEditMessageSendWamEvent",
    "WAWebEphemeralityResolver",
    "WAWebMessageSendWamEvent",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebNewsletterGatingUtils",
    "WAWebPairedMediaTypeUtils",
    "WAWebPairedMediaTypeWamUtils",
    "WAWebRevokeMessageSendWamEvent",
    "WAWebSessionScopeWamUtils",
    "WAWebStickerPremiumStatus",
    "WAWebUsernameGatingUtils",
    "WAWebUsernameTypes",
    "WAWebWamAddressingModeUtils",
    "WAWebWamEnumChatOriginsType",
    "WAWebWamEnumEditType",
    "WAWebWamEnumEncryptionTypeCode",
    "WAWebWamEnumMediaType",
    "WAWebWamEnumMessageDistributionEnumType",
    "WAWebWamEnumMessageSendResultType",
    "WAWebWamEnumMessageType",
    "WAWebWamEnumRevokeType",
    "WAWebWamGroupMetricUtils",
    "WAWebWamMessageUtils",
    "WAWebWamMsgUtils",
    "WAWebWamNumberToSizeBucket",
    "WAWebWid",
    "justknobx",
    "nullthrows",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p = {
        createPostODSCountersFn: o("WAWebCoreActionsODSMsgGetters")
          .createPostODSCountersFn,
        createPostODSErrorCountersFn: o("WAWebCoreActionsODSMsgGetters")
          .createPostODSErrorCountersFn,
        logMCMigrationControl: o("WAWebCoreActionsODS").logMCMigrationControl,
        logMCMigrationTest: o("WAWebCoreActionsODS").logMCMigrationTest,
        logMCMigrationRegression: o("WAWebCoreActionsODSSyncd")
          .logMCMigrationRegression,
      },
      _ = (function () {
        function t(t, n) {
          var a, i;
          ((this.$3 = !1),
            (this.$4 = o("WAWebWamEnumMediaType").MEDIA_TYPE.NONE),
            (this.$8 = !1),
            (this.$1 = t.to),
            y(t.type) &&
              (n == null ? void 0 : n.isResend) !== !0 &&
              (this.$7 = o("WAStartSendToSentQplFlow").startSendToSentQplFlow({
                chatType: g(t.to),
                event: r("qpl")._(891433801, "3599"),
                messageType: h(t.type, t.isGif),
              })));
          var l = !!t.caption;
          t.type === o("WAWebMsgType").MSG_TYPE.DOCUMENT &&
            (l = o("WAWebMsgGetters").getIsCaptionByUser(t));
          var m = (a = n == null ? void 0 : n.odsDeps) != null ? a : p,
            _ = n == null ? void 0 : n.frontendDeps;
          ((this.$5 = m.createPostODSCountersFn(t)),
            (this.$6 = m.createPostODSErrorCountersFn(t)));
          var v = r("MetaConfig")._("434"),
            S = 0;
          (v === 2
            ? (m.logMCMigrationTest(), (S = 75e-7))
            : v === 1 && (m.logMCMigrationControl(), (S = 15e-7)),
            m.logMCMigrationRegression(v, S));
          var R = this.$1;
          this.$2 = new (o("WAWebMessageSendWamEvent").MessageSendWamEvent)({
            messageType: o("WAWebWamMsgUtils").getWamMessageType(t),
            messageMediaType: o("WAWebWamMsgUtils").getWamMediaType(t),
            pairedMediaType: o(
              "WAWebPairedMediaTypeWamUtils",
            ).pairedMediaTypeToWam(f(t)),
            mediaCaptionPresent: l,
            fastForwardEnabled: !0,
            messageIsFanout: !0,
            messageIsForward: !!t.isForwarded,
            messageIsRevoke: !!o("WAWebMsgGetters").getIsRevoke(t),
            isViewOnce: !!t.isViewOnce,
            isScheduled: !!o("WAWebMsgGetters").getIsScheduledMsg(t),
            isAReply: o("WAWebMsgGetters").getIsReply(t),
            e2eBackfill: !!(n != null && n.isResend),
            messageDistributionType: o(
              "WAWebWamEnumMessageDistributionEnumType",
            ).MESSAGE_DISTRIBUTION_ENUM_TYPE.REGULAR_MESSAGE,
            editType: o("WAWebMsgGetters").getWamEditType(t),
            botType: o("WAWebWamMsgUtils").getWamBotType({
              chatId: R,
              bizBotType: t.bizBotType,
            }),
            isAComment:
              o("WAWebMsgGetters").getType(t) ===
              o("WAWebMsgType").MSG_TYPE.COMMENT,
          });
          var L = o("WAWebMsgGetters").getIsGroupMsg(t),
            E = o("WAWebMsgGetters").getIsNewsletterMsg(t),
            k = t.to.isStatus(),
            I = _ != null ? _ : {},
            T = I.ChatCollection,
            D = I.ContactCollection,
            x = D == null ? void 0 : D.getMeContact(),
            $ = R.isRegularUser() ? (D == null ? void 0 : D.get(R)) : null;
          if (
            ((this.$2.hasUsername = o("WAWebUsernameTypes").isPresentUsername(
              x == null ? void 0 : x.username,
            )),
            (this.$2.hasUsernamePin =
              (x == null ? void 0 : x.usernameKey) != null),
            $)
          ) {
            var P = _ == null ? void 0 : _.getFormattedUserAndType($).type;
            (P && (this.$2.oppositeVisibleIdentification = P),
              $.isHosted === !0 &&
                (this.$2.encryptionType = o(
                  "WAWebWamEnumEncryptionTypeCode",
                ).ENCRYPTION_TYPE_CODE.COEX));
          }
          var N = o("WAWebWamMessageUtils").getVcardMsgWamData(t, "send");
          if (N) {
            var M = N.lidOnlyVcardCount,
              w = N.pnAndLidVcardCount,
              A = N.pnOnlyVcardCount;
            ((this.$2.sharedPhoneNumberContactSize = A),
              (this.$2.sharedUsernameContactSize = M),
              (this.$2.sharedPhoneNumberWithUsernameContactSize = w));
          }
          var F,
            O =
              (i = T == null ? void 0 : T.get(R)) != null
                ? i
                : {
                    lidOriginType:
                      o("WAWebUsernameTypes").LidOriginType.GENERAL,
                  };
          if (O != null && O.lidOriginType)
            switch (O == null ? void 0 : O.lidOriginType) {
              case o("WAWebUsernameTypes").LidOriginType.PNH_CTWA:
                F = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE.LID_CTWA;
                break;
              case o("WAWebUsernameTypes").LidOriginType.GENERAL:
                F = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE.OTHERS;
                break;
            }
          else
            this.$1.isLid()
              ? (F = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE
                  .LID_CTWA)
              : (F = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE.OTHERS);
          (F && (this.$2.chatOrigins = F),
            t.ephemeralDuration != null &&
              (this.$2.ephemeralityDuration = t.ephemeralDuration));
          var B = t.afterReadDuration;
          B != null &&
            o("WAWebAfterReadUtils").isAfterReadEnabled() &&
            ((this.$2.isAfterRead = B > 0), (this.$2.afterReadDuration = B));
          var W = o("WAWebMsgGetters").getWamDisappearingModeTrigger(t);
          W != null && (this.$2.ephemeralityTriggerAction = W);
          var q = o("WAWebMsgGetters").getWamDisappearingModeInitiatedByMe(t);
          q != null && (this.$2.ephemeralityInitiator = q);
          var U = C();
          if (!L && !E && !k) {
            ((this.$2.isLid = R.isLid()),
              b(U, function () {
                o("WALogger").LOG(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "MessageSendReporter constructor before get ephemeral for me",
                    ])),
                );
              }));
            var V = o("WAWebEphemeralityResolver").getEphemeralDurationForUser(
              D == null ? void 0 : D.getMeContact(),
            );
            (b(U, function () {
              o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "MessageSendReporter constructor after get ephemeral for me",
                  ])),
              );
            }),
              V != null && (this.$2.senderDefaultDisappearingDuration = V),
              b(U, function () {
                o("WALogger").LOG(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "MessageSendReporter constructor before get ephemeral for wid",
                    ])),
                );
              }));
            var H = o("WAWebEphemeralityResolver").getEphemeralDurationForUser(
              D == null ? void 0 : D.get(R),
            );
            (b(U, function () {
              o("WALogger").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "MessageSendReporter constructor after get ephemeral for wid",
                  ])),
              );
            }),
              H != null && (this.$2.receiverDefaultDisappearingDuration = H));
          }
          if (o("WAWebMsgGetters").getIsRevoke(t)) {
            this.$2.revokeType =
              t.subtype === "admin_revoke" || t.subtype === "admin"
                ? o("WAWebWamEnumRevokeType").REVOKE_TYPE.ADMIN
                : o("WAWebWamEnumRevokeType").REVOKE_TYPE.SENDER;
            var G = o("WAWebMsgGetters").getRevokeDuration(t);
            G != null && (this.$2.revokeDuration = G);
          }
          if (o("WAWebMsgGetters").getIsEditProtocolMsg(t)) {
            var z = r("nullthrows")(
              n == null ? void 0 : n.originalMessage,
              "edit protocol msg must have an original msg",
            );
            ((this.$2.editDuration =
              o("WAWebMsgGetters").getT(t) - o("WAWebMsgGetters").getT(z)),
              (this.$4 = o("WAWebWamMsgUtils").getWamMediaType(z)));
          }
          var j = o("WAWebMsgGetters").getWamDisappearingModeInitiator(t);
          j != null && (this.$2.disappearingChatInitiator = j);
          var K = o("WAWebWamMsgUtils").getWamAgentEngagementType(t);
          if ((K != null && (this.$2.agentEngagementType = K), L)) {
            var Q;
            ((this.$2.isLid = !!(
              !(n == null || (Q = n.groupData) == null) && Q.isLidAddressingMode
            )),
              (n == null ? void 0 : n.groupData) != null &&
                this.setGroupData(n.groupData));
          }
          (k && (this.$2.isLid = !0),
            E &&
              o("WAWebNewsletterGatingUtils").isWamoSubLoggingEnabled() &&
              (this.$2.isPremium = !!t.isWamoSub),
            o("WAWebMsgGetters").getType(t) ===
              o("WAWebMsgType").MSG_TYPE.STICKER &&
              (this.$2.stickerIsPremium =
                t.stickerPremiumStatus ===
                o("WAWebStickerPremiumStatus").StickerPremiumStatus.PREMIUM),
            b(U, function () {
              o("WALogger").LOG(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "MessageSendReporter constructor done",
                  ])),
              );
            }));
        }
        var n = t.prototype;
        return (
          (n.setDeviceCount = function (t) {
            ((this.$2.deviceCount = o("WAWebWamGroupMetricUtils").capCount(t)),
              (this.$2.deviceSizeBucket = r("WAWebWamNumberToSizeBucket")(t)));
          }),
          (n.setParticipantCount = function (t) {
            this.$2.participantCount = t;
          }),
          (n.setGroupData = function (t) {
            var e = o(
              "WAWebWamAddressingModeUtils",
            ).getAddressingModeMetricsFromGroupMetadata(t);
            (e != null && (this.$2.localAddressingMode = e),
              t.wamTypeOfGroup != null &&
                (this.$2.typeOfGroup = t.wamTypeOfGroup),
              t.participantCount != null &&
                (this.$2.participantCount = t.participantCount),
              t.deviceCount != null && (this.$2.deviceCount = t.deviceCount),
              t.deviceSizeBucket != null &&
                (this.$2.deviceSizeBucket = t.deviceSizeBucket));
          }),
          (n.setMessageDistributionType = function (t) {
            this.$2.messageDistributionType = t;
          }),
          (n.setMessageIsFirstUserMessage = function (t) {
            this.$2.messageIsFirstUserMessage = t;
          }),
          (n.setIsPq = function (t) {
            t === !0 && (this.$2.isPq = !0);
          }),
          (n.setCoexV2SendMode = function (t) {
            this.$2.encryptionType = t
              ? o("WAWebWamEnumEncryptionTypeCode").ENCRYPTION_TYPE_CODE
                  .SELF_COEX_V2
              : o("WAWebWamEnumEncryptionTypeCode").ENCRYPTION_TYPE_CODE
                  .COEX_V2;
          }),
          (n.setSessionScope = function (t) {
            var e = o("WAWebSessionScopeWamUtils").sessionScopeToWamType(t);
            e != null && (this.$2.sessionScope = e);
          }),
          (n.setOppositeHasUsername = function (t) {
            o(
              "WAWebUsernameGatingUtils",
            ).usernameAdoptionAndEngagementMonitoringEnabled() &&
              (this.$2.oppositeHasUsername = t);
          }),
          (n.postSuccess = function () {
            (o("WAWebAppTracker").AppTracker.stop(
              o("WAWebAppTracker").AppTrackerType.SendMessage,
            ),
              (this.$2.messageSendResult = o(
                "WAWebWamEnumMessageSendResultType",
              ).MESSAGE_SEND_RESULT_TYPE.OK),
              (this.$2.messageSendResultIsTerminal = !1),
              this.$9(),
              this.$5(),
              this.$10());
          }),
          (n.postFailure = function (t) {
            var e = t.isTerminal,
              n = t.qplFailReason,
              r = t.qplFailureErrorName,
              a = t.result;
            (o("WAWebAppTracker").AppTracker.stop(
              o("WAWebAppTracker").AppTrackerType.SendMessage,
            ),
              (this.$2.messageSendResult = a),
              (this.$2.messageSendResultIsTerminal = e),
              (this.$2.weight = 0),
              this.$9(),
              this.$6(a, e),
              this.$11(a, n, r));
          }),
          (n.$10 = function () {
            var e = this.$7;
            e == null ||
              this.$8 ||
              ((this.$8 = !0),
              e.addPoint(
                o(
                  "WAStartSendToSentQplFlow",
                ).SendToSentPoint.ServerAckSent.valueOf(),
              ),
              e.endSuccess());
          }),
          (n.$11 = function (t, n, r) {
            var e = this.$7;
            e == null ||
              this.$8 ||
              ((this.$8 = !0),
              e.endFail(n != null ? n : "", {
                string: babelHelpers.extends(
                  { messageSendResult: String(t) },
                  r != null ? { failureErrorName: r } : null,
                ),
              }));
          }),
          (n.$12 = function () {
            new (o("WAWebRevokeMessageSendWamEvent").RevokeMessageSendWamEvent)(
              {
                messageSendResultIsTerminal:
                  this.$2.messageSendResultIsTerminal,
                messageType: this.$2.messageType,
                resendCount: this.$2.resendCount,
                retryCount: this.$2.retryCount,
                revokeDuration: this.$2.revokeDuration,
                revokeType: this.$2.revokeType,
              },
            ).commit();
          }),
          (n.$13 = function () {
            new (o("WAWebEditMessageSendWamEvent").EditMessageSendWamEvent)({
              messageSendResultIsTerminal: this.$2.messageSendResultIsTerminal,
              messageType: this.$2.messageType,
              resendCount: this.$2.resendCount,
              retryCount: this.$2.retryCount,
              editType: this.$2.editType,
              editDuration: this.$2.editDuration,
              typeOfGroup: this.$2.typeOfGroup,
              mediaType: this.$4,
            }).commit();
          }),
          (n.$9 = function () {
            if (this.$3) {
              o("WALogger").WARN(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "[MessageSendReporter] skip post, already posted",
                  ])),
              );
              return;
            }
            ((this.$3 = !0),
              this.$2.markMessageSendT(),
              this.$2.messageSendT != null &&
                o("WAWebAppTracker").attachWAMAppContext(
                  this.$2,
                  this.$2.messageSendT,
                ),
              this.$2.commit(),
              this.$2.messageIsRevoke &&
                this.$2.messageType !==
                  o("WAWebWamEnumMessageType").MESSAGE_TYPE.STATUS &&
                this.$12(),
              this.$2.editType !==
                o("WAWebWamEnumEditType").EDIT_TYPE.NOT_EDITED && this.$13());
          }),
          t
        );
      })();
    function f(e) {
      return e.type === o("WAWebMsgType").MSG_TYPE.IMAGE
        ? o("WAWebPairedMediaTypeUtils").getPairedMediaTypeForMsgType({
            msgType: e.type,
            pairedMediaType: e.pairedMediaType,
          })
        : void 0;
    }
    function g(e) {
      return r("WAWebWid").isStatus(e)
        ? o("WAStartSendToSentQplFlow").SendToSentChatType.Status
        : r("WAWebWid").isNewsletter(e)
          ? o("WAStartSendToSentQplFlow").SendToSentChatType.Channel
          : r("WAWebWid").isGroup(e)
            ? o("WAStartSendToSentQplFlow").SendToSentChatType.Group
            : r("WAWebWid").isBroadcast(e)
              ? o("WAStartSendToSentQplFlow").SendToSentChatType.Broadcast
              : o("WAStartSendToSentQplFlow").SendToSentChatType.Individual;
    }
    function h(e, t) {
      return e === o("WAWebMsgType").MSG_TYPE.IMAGE
        ? o("WAStartSendToSentQplFlow").SendToSentMessageType.Image
        : e === o("WAWebMsgType").MSG_TYPE.VIDEO
          ? t === !0
            ? o("WAStartSendToSentQplFlow").SendToSentMessageType.Gif
            : o("WAStartSendToSentQplFlow").SendToSentMessageType.Video
          : e === o("WAWebMsgType").MSG_TYPE.AUDIO
            ? o("WAStartSendToSentQplFlow").SendToSentMessageType.Audio
            : e === o("WAWebMsgType").MSG_TYPE.PTT
              ? o("WAStartSendToSentQplFlow").SendToSentMessageType.Ptt
              : e === o("WAWebMsgType").MSG_TYPE.DOCUMENT
                ? o("WAStartSendToSentQplFlow").SendToSentMessageType.Document
                : e === o("WAWebMsgType").MSG_TYPE.STICKER
                  ? o("WAStartSendToSentQplFlow").SendToSentMessageType.Sticker
                  : e === o("WAWebMsgType").MSG_TYPE.CHAT
                    ? o("WAStartSendToSentQplFlow").SendToSentMessageType.Text
                    : o("WAStartSendToSentQplFlow").SendToSentMessageType
                        .Unknown;
    }
    function y(e) {
      return (
        e === o("WAWebMsgType").MSG_TYPE.IMAGE ||
        e === o("WAWebMsgType").MSG_TYPE.VIDEO ||
        e === o("WAWebMsgType").MSG_TYPE.AUDIO ||
        e === o("WAWebMsgType").MSG_TYPE.PTT ||
        e === o("WAWebMsgType").MSG_TYPE.DOCUMENT ||
        e === o("WAWebMsgType").MSG_TYPE.STICKER
      );
    }
    function C() {
      try {
        return r("justknobx")._("8692");
      } catch (e) {
        return !1;
      }
    }
    function b(e, t) {
      e || t();
    }
    l.MessageSendReporter = _;
  },
  98,
);
