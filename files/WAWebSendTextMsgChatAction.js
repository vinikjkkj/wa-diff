__d(
  "WAWebSendTextMsgChatAction",
  [
    "WAJobOrchestratorTypes",
    "WALogger",
    "WAWebABProps",
    "WAWebAppTracker",
    "WAWebBackendRuntime",
    "WAWebBizAgentAction",
    "WAWebBizBotTosUtils",
    "WAWebBotBaseGating",
    "WAWebBotFrontendLoggingUtils",
    "WAWebBotGroupGatingUtils",
    "WAWebBotMessageSecret",
    "WAWebBotProfileCollection",
    "WAWebChatGetters",
    "WAWebCoexV2RelayEligibility",
    "WAWebDBProcessMessage",
    "WAWebDBThreadMetadataBulkHelper",
    "WAWebEmptyChatSystemMsg",
    "WAWebGetEphemeralFieldsMsgActionsUtils",
    "WAWebGroupMetadataGetters",
    "WAWebLidMigrationFrontendUtils",
    "WAWebLimitSharingGatingUtils",
    "WAWebLimitSharingPropMappingUtils",
    "WAWebMaybeGetAppendedAiThreadAttributes",
    "WAWebMaybeGetAppendedViewRepliesThreadId",
    "WAWebMaybeGetBotModeSelection",
    "WAWebMessagePluginGenerateReportingTokenContent",
    "WAWebMessageSendPerfReporter",
    "WAWebMessageSendReporter",
    "WAWebMessageSendService",
    "WAWebMessagingGatingUtils",
    "WAWebMsgDataUtils",
    "WAWebMsgInfoUtils",
    "WAWebMsgModel",
    "WAWebMsgType",
    "WAWebNewsletterGatingUtils",
    "WAWebNonJidMentionType",
    "WAWebOrchestratorNonPersistedJob",
    "WAWebPathfinderAccountToken",
    "WAWebPathfinderMessageSent",
    "WAWebPrepareBotMetricsMetadata",
    "WAWebPresenceChatAction",
    "WAWebPrivacyMode_WORKER_INCOMPATIBLE",
    "WAWebQbmMessageReplyLogEventLazy",
    "WAWebQuestionsGatingUtils",
    "WAWebRichTextFormatMessageSendLogger",
    "WAWebSendMsgChatActionUtils",
    "WAWebSendMsgRecordAction",
    "WAWebSendMsgResultAction",
    "WAWebSpoilerFormatRegex",
    "WAWebStateUtils",
    "WAWebThreadMsgUtils",
    "WAWebThreadWriteThroughAction",
    "WAWebUserMessageSendReporterFrontendDeps",
    "WAWebUserUtils",
    "WAWebWamMsgUtils",
    "WAWebWid",
    "isEmptyObject",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = ["initiatedBy"],
      p = r("requireDeferred")("WAWebProductCatalogLogEvents").__setRef(
        "WAWebSendTextMsgChatAction",
      );
    function _(e, t) {
      return o(
        "WAWebRichTextFormatMessageSendLogger",
      ).maybeCreateRichTextFormatMessageSendCommit(e, t);
    }
    async function f(e, t, n) {
      n === void 0 && (n = {});
      var r = o("WAWebStateUtils").unproxy(e),
        a = o(
          "WAWebPathfinderAccountToken",
        ).resolvePathfinderCaptureAccountToken(n.pathfinderAccountToken),
        i = await h(r, t, n);
      if (i) {
        await o("WAWebBizBotTosUtils").maybeShowBizBot1pTos(r);
        var l = await o(
            "WAWebSendMsgChatActionUtils",
          ).maybeDisableEphemeralityForMsg(r, i),
          s = l.msgData,
          u = l.systemMsgs;
        return y(r, s, u, {
          skipRichTextFormatLogging: n.skipRichTextFormatLogging,
          onMsgKeyCreated: n.onMsgKeyCreated,
          pathfinderAccountToken: a,
        });
      }
    }
    function g(e) {
      var t = e.limitSharing;
      if (t != null) {
        var n =
          !r("WAWebWid").isUser(e.id) ||
          o("WAWebLimitSharingGatingUtils").isImplausiblyFutureTimestamp(
            t.limitSharingSettingTimestamp,
          );
        if (
          !(
            n &&
            o(
              "WAWebLimitSharingGatingUtils",
            ).isLimitSharingGroupProtoUpdateEnabled()
          )
        ) {
          var a = t.initiatedBy,
            i = babelHelpers.objectWithoutPropertiesLoose(t, m),
            l =
              r("WAWebWid").isGroup(e.id) && typeof i.trigger == "string"
                ? o(
                    "WAWebLimitSharingPropMappingUtils",
                  ).getLimitSharingTriggerFromGroupSettingsChange(i.trigger)
                : i.trigger;
          return babelHelpers.extends({}, i, {
            trigger: l,
            initiatedByMe: o("WAWebUserUtils").isMeAccount(a),
          });
        }
      }
    }
    async function h(t, n, a) {
      var i, l, c, d, m;
      a === void 0 && (a = {});
      var _ = (n || "").trim();
      if (_ === "") return null;
      var f = a,
        h = f.aiMediaCollectionInfo,
        y = f.aiThreadInfo,
        b = f.ctwaContext,
        v = f.encryptedCommentFields,
        S = f.groupMentions,
        R = f.isQuestion,
        L = f.isWamoSub,
        E = f.linkPreview,
        k = f.mentionedJidList,
        I = f.paymentLinkMetadata,
        T = f.questionReplyQuotedMessage,
        D = f.quotedMsg,
        x = f.quotedMsgAdminGroupJid,
        $ = f.quotedMsgAdminGroupSubject,
        P = f.quotedMsgAdminParentGroupJid,
        N = f.selectedCarouselCardIndex,
        M = f.selectedId,
        w = f.selectedIndex,
        A = f.threadIds;
      o("WAWebPresenceChatAction").clearPresence(t);
      var F;
      if (D) F = D.msgContextInfo(t.id);
      else if (x != null && $ != null && P != null)
        F = {
          quotedRemoteJid: x,
          quotedGroupSubject: $,
          quotedParentGroupJid: P,
        };
      else if (x != null) F = { quotedRemoteJid: x };
      else if (R === !0)
        if (
          o("WAWebQuestionsGatingUtils").isQuestionSenderEnabledForMsgType(
            o("WAWebMsgType").MSG_TYPE.CHAT,
          )
        )
          F = { isQuestion: !0 };
        else
          return (
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[questions] Unsupported question message type: ",
                    "",
                  ])),
                o("WAWebMsgType").MSG_TYPE.CHAT,
              )
              .tags("questions")
              .sendLogs(
                "questions-unsupported-message-type-" +
                  o("WAWebMsgType").MSG_TYPE.CHAT,
              ),
            null
          );
      else if (T)
        if (
          o("WAWebQuestionsGatingUtils").isQuestionReplySenderEnabledForMsgType(
            o("WAWebMsgType").MSG_TYPE.CHAT,
          )
        )
          F = { questionReplyQuotedMessage: T };
        else
          return (
            o("WALogger")
              .ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[questions] Unsupported question reply message type: ",
                    "",
                  ])),
                o("WAWebMsgType").MSG_TYPE.CHAT,
              )
              .tags("questions")
              .sendLogs(
                "questions-unsupported-reply-message-type-" +
                  o("WAWebMsgType").MSG_TYPE.CHAT,
              ),
            null
          );
      var O = g(t),
        B = babelHelpers.extends({}, E),
        W = babelHelpers.extends(
          {},
          B,
          F,
          {
            mentionedJidList: k,
            groupMentions: S,
            ctwaContext: b,
            body: _,
            isSpoiler:
              o("WAWebSpoilerFormatRegex").hasSpoilerMarkup(_) &&
              o("WAWebABProps").getABPropConfigValue(
                "is_spoiler_rich_format_sender_enabled",
              ),
            subtype: r("isEmptyObject")(B) ? null : "url",
            urlText: t.urlText,
            urlNumber: t.urlNumber,
            botMsgBodyType: a.botMsgBodyType,
          },
          await o("WAWebMsgDataUtils").genOutgoingMsgData(t, "chat"),
          {
            paymentLinkMetadata: I,
            limitSharing: O,
            threadIds: A,
            aiThreadInfo: y,
            aiMediaCollectionInfo: h,
          },
          o("WAWebGetEphemeralFieldsMsgActionsUtils").getEphemeralFields(t),
        ),
        q = await o(
          "WAWebMaybeGetAppendedAiThreadAttributes",
        ).maybeGetAppendedAiThreadAttributes(W),
        U = q[0],
        V = q[1];
      (o("WAWebBotFrontendLoggingUtils").maybeLogFirstPromptSentInAiThread(
        t,
        babelHelpers.extends({}, W, { threadIds: U }),
      ),
        (W.threadIds = U),
        (W.aiThreadInfo = V),
        (W.threadIds =
          (i = o(
            "WAWebMaybeGetAppendedViewRepliesThreadId",
          ).maybeGetAppendedViewRepliesThreadId(W)) != null
            ? i
            : W.threadIds),
        (W.botModeSelection =
          (l = W.botModeSelection) != null
            ? l
            : o("WAWebMaybeGetBotModeSelection").maybeGetBotModeSelection(
                t,
                W,
              )),
        t.urlText && (t.urlText = void 0),
        t.urlNumber && (t.urlNumber = void 0),
        w != null &&
          ((W.type = "template_button_reply"),
          (W.selectedId = M),
          (W.selectedIndex = w),
          (W.selectedCarouselCardIndex = N)));
      var H = o("WAWebPrivacyMode_WORKER_INCOMPATIBLE").getPrivacyModeFromModel(
        t.id,
      );
      if (
        (H != null && (W.privacyModeWhenSent = H),
        (W.agentId = o("WAWebBizAgentAction").getAgentId(W)),
        o("WAWebBotBaseGating").isBotEnabled() &&
          (!o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled() ||
            ((c = t.groupMetadata) == null ? void 0 : c.isOpenBotGroup) !== !0))
      ) {
        var G = C(t, k);
        if (G != null) {
          W.invokedBotWid = G;
          var z = D == null ? void 0 : D.botTargetSenderJid;
          z != null &&
            !o("WAWebUserUtils").isMeAccount(z) &&
            (W.botTargetSenderJid = D == null ? void 0 : D.botTargetSenderJid);
        }
      }
      var j = t.isCAGAdmin(),
        K = W.subtype === "url",
        Q = !!(
          o("WAWebBotBaseGating").isBotEnabled() &&
          (d = W.invokedBotWid) != null &&
          d.isBot()
        ),
        X = !!(
          W.to.isBot() &&
          (o("WAWebBotBaseGating").isBotEnabled() || W.to.isSupportAgentBot())
        ),
        Y =
          o("WAWebMessagingGatingUtils").isReportingTokenSendingEnabled() &&
          o(
            "WAWebMessagePluginGenerateReportingTokenContent",
          ).isMsgTypeReportingTokenCompatible(W.type, W.subtype),
        J =
          W.messageSecret == null &&
          (await o("WAWebCoexV2RelayEligibility").genIsCoexV2RelayEligibleSend(
            W.to,
          ));
      ((j || K || Q || X || Y || J) &&
        (W.messageSecret = self.crypto.getRandomValues(new Uint8Array(32))),
        (Q ||
          (o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled() &&
            ((m = t.groupMetadata) == null ? void 0 : m.isOpenBotGroup) ===
              !0)) &&
          (W.botMessageSecret = await o(
            "WAWebBotMessageSecret",
          ).genBotMsgSecretFromMsgSecret(W.messageSecret)));
      var Z = o("WAWebBotGroupGatingUtils").getSendGroupBotParticipant(
        t.groupMetadata,
      );
      if ((Z != null && (W.botGroupParticipant = Z), Q || X)) {
        var ee;
        if ((Q ? (ee = W.invokedBotWid) : X && (ee = W.to), ee != null)) {
          var te,
            ne =
              (te = o("WAWebBotProfileCollection").BotProfileCollection.get(
                ee,
              )) == null
                ? void 0
                : te.personaId;
          ne != null && (W.botPersonaId = ne);
        }
      }
      W.botModeOverride = o(
        "WAWebMaybeGetBotModeSelection",
      ).prepareBotDynamicModeOverride(t, W);
      var re = await o(
        "WAWebPrepareBotMetricsMetadata",
      ).prepareBotMetricsMetadata(W);
      ((W.botMetricsMetadata = re),
        D &&
          D.type === o("WAWebMsgType").MSG_TYPE.PRODUCT &&
          p
            .load()
            .then(function (e) {
              return e.logProductMessageBusinessSend(D, D.sessionId);
            })
            .catch(function (e) {
              o("WALogger")
                .ERROR(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[send-text-msg] failed to load catalog log events: ",
                      "",
                    ])),
                  e,
                )
                .sendLogs("send-text-msg-catalog-log-load-failed");
            }),
        v &&
          ((W.type = o("WAWebMsgType").MSG_TYPE.COMMENT),
          (W.encIv = v == null ? void 0 : v.encIv),
          (W.encPayload = v == null ? void 0 : v.encPayload),
          (W.targetMessageKey = v == null ? void 0 : v.targetMessageKey)),
        L === !0 &&
          o("WAWebChatGetters").getIsNewsletter(t) &&
          o(
            "WAWebNewsletterGatingUtils",
          ).isWamoSubCreatorExperienceSupported() &&
          (W.isWamoSub = !0));
      var oe = 0;
      return (
        a.maybeNonJidMentioned === !0 &&
          /@all\b/g.test(_) &&
          (oe |= r("WAWebNonJidMentionType").MENTION_ALL),
        oe > 0 && (W.nonJidMentions = oe),
        a.hatchRequest != null &&
          (W.hatchMetadataSync = {
            type: "req",
            requestId: W.id.id,
            request: a.hatchRequest,
          }),
        W
      );
    }
    async function y(e, t, n, a) {
      var i, l, s, u;
      (a === void 0 && (a = {}),
        o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "addAndSendTextMsg chat: ",
              "",
            ])),
          e.id.toLogString(),
        ));
      var d = o(
        "WAWebPathfinderAccountToken",
      ).resolvePathfinderCaptureAccountToken(a.pathfinderAccountToken);
      await o("WAWebLidMigrationFrontendUtils").validateMissingAccountLid(
        e,
        t,
        "addAndSendTextMsg",
      );
      var m = new (o("WAWebMsgModel").Msg)(t);
      v(a.onMsgKeyCreated, m.id);
      var p =
          a.skipRichTextFormatLogging === !0
            ? null
            : o(
                "WAWebRichTextFormatMessageSendLogger",
              ).maybeCreateRichTextFormatMessageSendCommit(m, e.id),
        _ = o("WAWebSendMsgChatActionUtils").maybeGetOpusSystemMsg(
          e,
          "opus-send-text-fail",
        ),
        f = []
          .concat(
            _ ? [_] : [],
            (i = await r("WAWebEmptyChatSystemMsg")(m, e)) != null ? i : [],
            n != null ? n : [],
          )
          .filter(Boolean),
        g = !!((l = e.groupMetadata) != null && l.isLidAddressingMode),
        h = o("WAWebMsgInfoUtils").getGroupMessageSendReporterOptions(
          e.id,
          o("WAWebWamMsgUtils").msgIsLid(t, e.id, g),
        );
      ((m.wamMessageSendReporter = new (o(
        "WAWebMessageSendReporter",
      ).MessageSendReporter)(
        m,
        babelHelpers.extends({}, h, {
          frontendDeps: o("WAWebUserMessageSendReporterFrontendDeps")
            .USER_MESSAGE_SEND_REPORTER_FRONTEND_DEPS,
        }),
      )),
        (m.wamMessageSendPerfReporter = new (o(
          "WAWebMessageSendPerfReporter",
        ).MessageSendPerfReporter)({
          chatWid: m.to,
          mediaType: o("WAWebWamMsgUtils").getWamMediaType(m),
          messageType: o("WAWebWamMsgUtils").getWamMessageType(m),
        })),
        o("WAWebAppTracker").AppTracker.start(
          o("WAWebAppTracker").AppTrackerType.SendMessage,
        ),
        (s = m.wamMessageSendPerfReporter) == null || s.startRenderedStage(),
        f.length > 0 && e.msgs.add(f),
        e.msgs.add(m),
        o("WAWebThreadWriteThroughAction").writeThroughToLiveThreads(e, [m]),
        (u = m.wamMessageSendPerfReporter) == null || u.postRenderedStage(),
        o("WAWebQbmMessageReplyLogEventLazy").logQbmMessageReply({
          chat: e,
          replyMessageType: m.type,
          replyMsg: m,
        }),
        (e.createdLocally = !1));
      var y = f.length > 0 ? [].concat(f, [t]) : [t],
        C = await o("WAWebOrchestratorNonPersistedJob")
          .createNonPersistedJob(
            "sendMessage",
            o("WAWebBackendRuntime").isWebDiBackendEnabled()
              ? function () {
                  return o("WAWebBackendRuntime")
                    .runtime(o("WAWebMessageSendService").MessageSendService)
                    .storeAndSend(m, y, e.id, { pathfinderAccountToken: d });
                }
              : async function () {
                  var n, r;
                  ((n = m.wamMessageSendPerfReporter) == null ||
                    n.startSavedStage(),
                    await o("WAWebDBProcessMessage").storeMessages(y, e.id),
                    (r = m.wamMessageSendPerfReporter) == null ||
                      r.postSavedStage(),
                    o(
                      "WAWebPathfinderMessageSent",
                    ).recordPathfinderMessageSentAfterCommit(m, d),
                    o("WAWebThreadMsgUtils").isThreadMsg(t) &&
                      (await o(
                        "WAWebDBThreadMetadataBulkHelper",
                      ).persistNewMessagesThreadMetadataInBulk([t])));
                  var a = await o("WAWebSendMsgRecordAction").sendMsgRecord(m);
                  return a;
                },
            { priority: o("WAJobOrchestratorTypes").JobPriority.UI_ACTION },
          )
          .waitUntilCompleted();
      return (
        (C == null ? void 0 : C.messageSendResult) ===
          o("WAWebSendMsgResultAction").SendMsgResult.OK &&
          (p == null || p()),
        C
      );
    }
    function C(e, t) {
      return t == null
        ? void 0
        : t.find(function (t) {
            return t.isBot() && b(e, t);
          });
    }
    function b(e, t) {
      if (!e.id.isGroup()) return !0;
      var n = e.groupMetadata;
      return o("WAWebBotGroupGatingUtils").isGroupBotInvokeAllowed(
        t,
        n == null ||
          n.announce === !0 ||
          o("WAWebGroupMetadataGetters").getIsCag(n),
      );
    }
    function v(e, t) {
      try {
        e == null || e(t);
      } catch (e) {
        o("WALogger")
          .WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "addAndSendTextMsg: onMsgKeyCreated failed (",
                ")",
              ])),
            e instanceof Error ? e.name : typeof e,
          )
          .sendLogs("send-text-on-msg-key-created-failed");
      }
    }
    ((l.maybeCreateTextMsgRichTextFormatSendCommit = _),
      (l.sendTextMsgToChat = f),
      (l.createTextMsgData = h),
      (l.addAndSendTextMsg = y),
      (l.getInvokedBotWid = C));
  },
  98,
);
