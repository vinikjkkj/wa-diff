__d(
  "WAWebMessageSendReporter",
  [
    "MetaConfig",
    "WALogger",
    "WAStartSendToSentQplFlow",
    "WAWebAfterReadUtils",
    "WAWebAppTracker",
    "WAWebCommonMsgSubtypeTypes",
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
          var a, i, l;
          ((this.$3 = !1),
            (this.$4 = !1),
            (this.$5 = !1),
            (this.$6 = o("WAWebWamEnumMediaType").MEDIA_TYPE.NONE),
            (this.$10 = !1),
            (this.$1 = t.to),
            b(t.type) &&
              (n == null ? void 0 : n.isResend) !== !0 &&
              (this.$9 = o("WAStartSendToSentQplFlow").startSendToSentQplFlow({
                chatType: y(t.to),
                event: r("qpl")._(891433801, "3599"),
                messageType: C(t.type, t.isGif),
              })));
          var m = !!t.caption;
          t.type === o("WAWebMsgType").MSG_TYPE.DOCUMENT &&
            (m = o("WAWebMsgGetters").getIsCaptionByUser(t));
          var _ = (a = n == null ? void 0 : n.odsDeps) != null ? a : p,
            f = n == null ? void 0 : n.frontendDeps;
          ((this.$7 = _.createPostODSCountersFn(t)),
            (this.$8 = _.createPostODSErrorCountersFn(t)));
          var R = r("MetaConfig")._("434"),
            L = 0;
          (R === 2
            ? (_.logMCMigrationTest(), (L = 75e-7))
            : R === 1 && (_.logMCMigrationControl(), (L = 15e-7)),
            _.logMCMigrationRegression(R, L));
          var E = this.$1,
            k = o("WAWebWamMsgUtils").getWamBotTypeWid(E, t.invokedBotWid);
          ((this.$2 = new (o("WAWebMessageSendWamEvent").MessageSendWamEvent)(
            babelHelpers.extends(
              {
                messageType: o("WAWebWamMsgUtils").getWamMessageType(t),
                messageMediaType: o("WAWebWamMsgUtils").getWamMediaType(t),
                pairedMediaType: o(
                  "WAWebPairedMediaTypeWamUtils",
                ).pairedMediaTypeToWam(h(t)),
                mediaCaptionPresent: m,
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
                  chatId: k,
                  bizBotType: t.bizBotType,
                  botProfile:
                    n == null ||
                    (i = n.frontendDeps) == null ||
                    i.getWamBotProfile == null
                      ? void 0
                      : i.getWamBotProfile(k),
                }),
                isAComment:
                  o("WAWebMsgGetters").getType(t) ===
                  o("WAWebMsgType").MSG_TYPE.COMMENT,
                messageIsInvisible:
                  o("WAWebWamMsgUtils").isWamInvisibleMessage(t),
              },
              g(t, n),
            ),
          )),
            this.$11());
          var I = o("WAWebMsgGetters").getIsGroupMsg(t),
            T = o("WAWebMsgGetters").getIsNewsletterMsg(t),
            D = t.to.isStatus(),
            x = f != null ? f : {},
            $ = x.ChatCollection,
            P = x.ContactCollection,
            N = P == null ? void 0 : P.getMeContact(),
            M = E.isRegularUser() ? (P == null ? void 0 : P.get(E)) : null;
          if (
            ((this.$2.hasUsername = o("WAWebUsernameTypes").isPresentUsername(
              N == null ? void 0 : N.username,
            )),
            (this.$2.hasUsernamePin =
              (N == null ? void 0 : N.usernameKey) != null),
            M)
          ) {
            var w = f == null ? void 0 : f.getFormattedUserAndType(M).type;
            (w && (this.$2.oppositeVisibleIdentification = w),
              M.isHosted === !0 &&
                (this.$2.encryptionType = o(
                  "WAWebWamEnumEncryptionTypeCode",
                ).ENCRYPTION_TYPE_CODE.COEX));
          }
          var A = o("WAWebWamMessageUtils").getVcardMsgWamData(t, "send");
          if (A) {
            var F = A.lidOnlyVcardCount,
              O = A.pnAndLidVcardCount,
              B = A.pnOnlyVcardCount;
            ((this.$2.sharedPhoneNumberContactSize = B),
              (this.$2.sharedUsernameContactSize = F),
              (this.$2.sharedPhoneNumberWithUsernameContactSize = O));
          }
          var W,
            q =
              (l = $ == null ? void 0 : $.get(E)) != null
                ? l
                : {
                    lidOriginType:
                      o("WAWebUsernameTypes").LidOriginType.GENERAL,
                  };
          if (q != null && q.lidOriginType)
            switch (q == null ? void 0 : q.lidOriginType) {
              case o("WAWebUsernameTypes").LidOriginType.PNH_CTWA:
                W = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE.LID_CTWA;
                break;
              case o("WAWebUsernameTypes").LidOriginType.GENERAL:
                W = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE.OTHERS;
                break;
            }
          else
            this.$1.isLid()
              ? (W = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE
                  .LID_CTWA)
              : (W = o("WAWebWamEnumChatOriginsType").CHAT_ORIGINS_TYPE.OTHERS);
          (W && (this.$2.chatOrigins = W),
            t.ephemeralDuration != null &&
              (this.$2.ephemeralityDuration = t.ephemeralDuration));
          var U = t.afterReadDuration;
          U != null &&
            o("WAWebAfterReadUtils").isAfterReadEnabled() &&
            ((this.$2.isAfterRead = U > 0), (this.$2.afterReadDuration = U));
          var V = o("WAWebMsgGetters").getWamDisappearingModeTrigger(t);
          V != null && (this.$2.ephemeralityTriggerAction = V);
          var H = o("WAWebMsgGetters").getWamDisappearingModeInitiatedByMe(t);
          H != null && (this.$2.ephemeralityInitiator = H);
          var G = v();
          if (!I && !T && !D) {
            ((this.$2.isLid = E.isLid()),
              S(G, function () {
                o("WALogger").LOG(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "MessageSendReporter constructor before get ephemeral for me",
                    ])),
                );
              }));
            var z = o("WAWebEphemeralityResolver").getEphemeralDurationForUser(
              P == null ? void 0 : P.getMeContact(),
            );
            (S(G, function () {
              o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "MessageSendReporter constructor after get ephemeral for me",
                  ])),
              );
            }),
              z != null && (this.$2.senderDefaultDisappearingDuration = z),
              S(G, function () {
                o("WALogger").LOG(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "MessageSendReporter constructor before get ephemeral for wid",
                    ])),
                );
              }));
            var j = o("WAWebEphemeralityResolver").getEphemeralDurationForUser(
              P == null ? void 0 : P.get(E),
            );
            (S(G, function () {
              o("WALogger").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "MessageSendReporter constructor after get ephemeral for wid",
                  ])),
              );
            }),
              j != null && (this.$2.receiverDefaultDisappearingDuration = j));
          }
          if (o("WAWebMsgGetters").getIsRevoke(t)) {
            this.$2.revokeType =
              t.subtype === "admin_revoke" || t.subtype === "admin"
                ? o("WAWebWamEnumRevokeType").REVOKE_TYPE.ADMIN
                : o("WAWebWamEnumRevokeType").REVOKE_TYPE.SENDER;
            var K = o("WAWebMsgGetters").getRevokeDuration(t);
            K != null && (this.$2.revokeDuration = K);
          }
          if (o("WAWebMsgGetters").getIsEditProtocolMsg(t)) {
            var Q = r("nullthrows")(
              n == null ? void 0 : n.originalMessage,
              "edit protocol msg must have an original msg",
            );
            ((this.$2.editDuration =
              o("WAWebMsgGetters").getT(t) - o("WAWebMsgGetters").getT(Q)),
              (this.$6 = o("WAWebWamMsgUtils").getWamMediaType(Q)));
          }
          var X = o("WAWebMsgGetters").getWamDisappearingModeInitiator(t);
          X != null && (this.$2.disappearingChatInitiator = X);
          var Y = o("WAWebWamMsgUtils").getWamAgentEngagementType(t);
          if ((Y != null && (this.$2.agentEngagementType = Y), I)) {
            var J;
            ((this.$2.isLid = !!(
              !(n == null || (J = n.groupData) == null) && J.isLidAddressingMode
            )),
              (n == null ? void 0 : n.groupData) != null &&
                this.setGroupData(n.groupData));
          }
          (D && (this.$2.isLid = !0),
            T &&
              o("WAWebNewsletterGatingUtils").isWamoSubLoggingEnabled() &&
              (this.$2.isPremium = !!t.isWamoSub),
            o("WAWebMsgGetters").getType(t) ===
              o("WAWebMsgType").MSG_TYPE.STICKER &&
              (this.$2.stickerIsPremium =
                t.stickerPremiumStatus ===
                o("WAWebStickerPremiumStatus").StickerPremiumStatus.PREMIUM),
            S(G, function () {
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
                (this.$2.deviceSizeBucket = t.deviceSizeBucket),
              this.$11(t));
          }),
          (n.$11 = function (t) {
            var e = o("WAWebWamMsgUtils").getWamBotChatEncryptionType(
              this.$1,
              t,
            );
            e != null && (this.$2.encryptionType = e);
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
          (n.setIsBotDeviceDropped = function (t) {
            this.$4 = t === !0;
          }),
          (n.postSuccess = function () {
            (o("WAWebAppTracker").AppTracker.stop(
              o("WAWebAppTracker").AppTrackerType.SendMessage,
            ),
              (this.$2.messageSendResult = this.$4
                ? o("WAWebWamEnumMessageSendResultType")
                    .MESSAGE_SEND_RESULT_TYPE.ERROR_E2EE
                : o("WAWebWamEnumMessageSendResultType")
                    .MESSAGE_SEND_RESULT_TYPE.OK),
              (this.$2.messageSendResultIsTerminal = this.$4),
              this.$4 && (this.$2.weight = 0),
              this.$12(),
              this.$7(),
              this.$13());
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
              (this.$5 = e),
              (this.$2.weight = 0),
              this.$12(),
              this.$8(a, e),
              this.$14(a, n, r));
          }),
          (n.$13 = function () {
            var e = this.$9;
            e == null ||
              this.$10 ||
              ((this.$10 = !0),
              e.addPoint(
                o(
                  "WAStartSendToSentQplFlow",
                ).SendToSentPoint.ServerAckSent.valueOf(),
              ),
              e.endSuccess());
          }),
          (n.$14 = function (t, n, r) {
            var e = this.$9;
            e == null ||
              this.$10 ||
              ((this.$10 = !0),
              e.endFail(n != null ? n : "", {
                string: babelHelpers.extends(
                  { messageSendResult: String(t) },
                  r != null ? { failureErrorName: r } : null,
                ),
              }));
          }),
          (n.$12 = function () {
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
              f(this.$2, this.$5, this.$6));
          }),
          t
        );
      })();
    function f(e, t, n) {
      (n === void 0 && (n = o("WAWebWamEnumMediaType").MEDIA_TYPE.NONE),
        e.messageIsRevoke &&
          e.messageType !== o("WAWebWamEnumMessageType").MESSAGE_TYPE.STATUS &&
          new (o("WAWebRevokeMessageSendWamEvent").RevokeMessageSendWamEvent)({
            messageSendResultIsTerminal: t,
            messageType: e.messageType,
            resendCount: e.resendCount,
            retryCount: e.retryCount,
            revokeDuration: e.revokeDuration,
            revokeType: e.revokeType,
          }).commit(),
        e.editType !== o("WAWebWamEnumEditType").EDIT_TYPE.NOT_EDITED &&
          new (o("WAWebEditMessageSendWamEvent").EditMessageSendWamEvent)({
            messageSendResultIsTerminal: t,
            messageType: e.messageType,
            resendCount: e.resendCount,
            retryCount: e.retryCount,
            editType: e.editType,
            editDuration: e.editDuration,
            typeOfGroup: e.typeOfGroup,
            mediaType: n,
          }).commit());
    }
    function g(e, t) {
      return (t == null ? void 0 : t.isResend) !== !0 ||
        o("WAWebMsgGetters").getSubtype(e) !==
          o("WAWebCommonMsgSubtypeTypes").MsgSubtype.ScheduledMessageUnschedule
        ? null
        : {
            isScheduled: !0,
            messageIsRevoke: !0,
            revokeType: o("WAWebWamEnumRevokeType").REVOKE_TYPE.SENDER,
            editType: o("WAWebWamEnumEditType").EDIT_TYPE.SENDER_REVOKE,
          };
    }
    function h(e) {
      return e.type === o("WAWebMsgType").MSG_TYPE.IMAGE
        ? o("WAWebPairedMediaTypeUtils").getPairedMediaTypeForMsgType({
            msgType: e.type,
            pairedMediaType: e.pairedMediaType,
          })
        : void 0;
    }
    function y(e) {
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
    function C(e, t) {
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
    function b(e) {
      return (
        e === o("WAWebMsgType").MSG_TYPE.IMAGE ||
        e === o("WAWebMsgType").MSG_TYPE.VIDEO ||
        e === o("WAWebMsgType").MSG_TYPE.AUDIO ||
        e === o("WAWebMsgType").MSG_TYPE.PTT ||
        e === o("WAWebMsgType").MSG_TYPE.DOCUMENT ||
        e === o("WAWebMsgType").MSG_TYPE.STICKER
      );
    }
    function v() {
      try {
        return r("justknobx")._("8692");
      } catch (e) {
        return !1;
      }
    }
    function S(e, t) {
      e || t();
    }
    ((l.MessageSendReporter = _), (l.postRelatedMessageSendEvents = f));
  },
  98,
);
