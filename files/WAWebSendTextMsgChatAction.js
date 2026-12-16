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
    "WAWebHatchCommandMetadataUtils",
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
      var i, l, c, d, m, _;
      a === void 0 && (a = {});
      var f = (n || "").trim();
      if (f === "") return null;
      var h = a,
        y = h.aiMediaCollectionInfo,
        b = h.aiThreadInfo,
        v = h.ctwaContext,
        S = h.encryptedCommentFields,
        R = h.groupMentions,
        L = h.isQuestion,
        E = h.isWamoSub,
        k = h.linkPreview,
        I = h.mentionedJidList,
        T = h.paymentLinkMetadata,
        D = h.questionReplyQuotedMessage,
        x = h.quotedMsg,
        $ = h.quotedMsgAdminGroupJid,
        P = h.quotedMsgAdminGroupSubject,
        N = h.quotedMsgAdminParentGroupJid,
        M = h.selectedCarouselCardIndex,
        w = h.selectedId,
        A = h.selectedIndex,
        F = h.threadIds;
      o("WAWebPresenceChatAction").clearPresence(t);
      var O;
      if (x) O = x.msgContextInfo(t.id);
      else if ($ != null && P != null && N != null)
        O = {
          quotedRemoteJid: $,
          quotedGroupSubject: P,
          quotedParentGroupJid: N,
        };
      else if ($ != null) O = { quotedRemoteJid: $ };
      else if (L === !0)
        if (
          o("WAWebQuestionsGatingUtils").isQuestionSenderEnabledForMsgType(
            o("WAWebMsgType").MSG_TYPE.CHAT,
          )
        )
          O = { isQuestion: !0 };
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
      else if (D)
        if (
          o("WAWebQuestionsGatingUtils").isQuestionReplySenderEnabledForMsgType(
            o("WAWebMsgType").MSG_TYPE.CHAT,
          )
        )
          O = { questionReplyQuotedMessage: D };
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
      var B = g(t),
        W = babelHelpers.extends({}, k),
        q = babelHelpers.extends(
          {},
          W,
          O,
          {
            mentionedJidList: I,
            groupMentions: R,
            ctwaContext: v,
            body: f,
            isSpoiler:
              o("WAWebSpoilerFormatRegex").hasSpoilerMarkup(f) &&
              o("WAWebABProps").getABPropConfigValue(
                "is_spoiler_rich_format_sender_enabled",
              ),
            subtype: r("isEmptyObject")(W) ? null : "url",
            urlText: t.urlText,
            urlNumber: t.urlNumber,
            botMsgBodyType: a.botMsgBodyType,
          },
          await o("WAWebMsgDataUtils").genOutgoingMsgData(t, "chat"),
          {
            paymentLinkMetadata: T,
            limitSharing: B,
            threadIds: F,
            aiThreadInfo: b,
            aiMediaCollectionInfo: y,
          },
          o("WAWebGetEphemeralFieldsMsgActionsUtils").getEphemeralFields(t),
        ),
        U = await o(
          "WAWebMaybeGetAppendedAiThreadAttributes",
        ).maybeGetAppendedAiThreadAttributes(q),
        V = U[0],
        H = U[1];
      (o("WAWebBotFrontendLoggingUtils").maybeLogFirstPromptSentInAiThread(
        t,
        babelHelpers.extends({}, q, { threadIds: V }),
      ),
        (q.threadIds = V),
        (q.aiThreadInfo = H),
        (q.threadIds =
          (i = o(
            "WAWebMaybeGetAppendedViewRepliesThreadId",
          ).maybeGetAppendedViewRepliesThreadId(q)) != null
            ? i
            : q.threadIds),
        (q.botModeSelection =
          (l = q.botModeSelection) != null
            ? l
            : o("WAWebMaybeGetBotModeSelection").maybeGetBotModeSelection(
                t,
                q,
              )),
        (q.botModeOverride =
          (c = q.botModeOverride) != null
            ? c
            : o(
                "WAWebMaybeGetBotModeSelection",
              ).maybeGetBotDynamicModeSelection(t, q)),
        t.urlText && (t.urlText = void 0),
        t.urlNumber && (t.urlNumber = void 0),
        A != null &&
          ((q.type = "template_button_reply"),
          (q.selectedId = w),
          (q.selectedIndex = A),
          (q.selectedCarouselCardIndex = M)));
      var G = o("WAWebPrivacyMode_WORKER_INCOMPATIBLE").getPrivacyModeFromModel(
        t.id,
      );
      if (
        (G != null && (q.privacyModeWhenSent = G),
        (q.agentId = o("WAWebBizAgentAction").getAgentId(q)),
        o("WAWebBotBaseGating").isBotEnabled() &&
          (!o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled() ||
            ((d = t.groupMetadata) == null ? void 0 : d.isOpenBotGroup) !== !0))
      ) {
        var z = C(t, I);
        if (z != null) {
          q.invokedBotWid = z;
          var j = x == null ? void 0 : x.botTargetSenderJid;
          j != null &&
            !o("WAWebUserUtils").isMeAccount(j) &&
            (q.botTargetSenderJid = x == null ? void 0 : x.botTargetSenderJid);
        }
      }
      var K = t.isCAGAdmin(),
        Q = q.subtype === "url",
        X = !!(
          o("WAWebBotBaseGating").isBotEnabled() &&
          (m = q.invokedBotWid) != null &&
          m.isBot()
        ),
        Y = !!(
          q.to.isBot() &&
          (o("WAWebBotBaseGating").isBotEnabled() || q.to.isSupportAgentBot())
        ),
        J =
          o("WAWebMessagingGatingUtils").isReportingTokenSendingEnabled() &&
          o(
            "WAWebMessagePluginGenerateReportingTokenContent",
          ).isMsgTypeReportingTokenCompatible(q.type, q.subtype),
        Z =
          q.messageSecret == null &&
          (await o("WAWebCoexV2RelayEligibility").genIsCoexV2RelayEligibleSend(
            q.to,
          ));
      ((K || Q || X || Y || J || Z) &&
        (q.messageSecret = self.crypto.getRandomValues(new Uint8Array(32))),
        (X ||
          (o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled() &&
            ((_ = t.groupMetadata) == null ? void 0 : _.isOpenBotGroup) ===
              !0)) &&
          (q.botMessageSecret = await o(
            "WAWebBotMessageSecret",
          ).genBotMsgSecretFromMsgSecret(q.messageSecret)));
      var ee = o("WAWebBotGroupGatingUtils").getSendGroupBotParticipant(
        t.groupMetadata,
      );
      if ((ee != null && (q.botGroupParticipant = ee), X || Y)) {
        var te;
        if ((X ? (te = q.invokedBotWid) : Y && (te = q.to), te != null)) {
          var ne,
            re =
              (ne = o("WAWebBotProfileCollection").BotProfileCollection.get(
                te,
              )) == null
                ? void 0
                : ne.personaId;
          re != null && (q.botPersonaId = re);
        }
      }
      var oe = await o(
        "WAWebPrepareBotMetricsMetadata",
      ).prepareBotMetricsMetadata(q);
      q.botMetricsMetadata = oe;
      var ae = o("WAWebHatchCommandMetadataUtils").resolveHatchCommandMetadata(
        f,
        t.id,
      );
      (ae != null && (q.botCommandMetadata = ae),
        x &&
          x.type === o("WAWebMsgType").MSG_TYPE.PRODUCT &&
          p
            .load()
            .then(function (e) {
              return e.logProductMessageBusinessSend(x, x.sessionId);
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
        S &&
          ((q.type = o("WAWebMsgType").MSG_TYPE.COMMENT),
          (q.encIv = S == null ? void 0 : S.encIv),
          (q.encPayload = S == null ? void 0 : S.encPayload),
          (q.targetMessageKey = S == null ? void 0 : S.targetMessageKey)),
        E === !0 &&
          o("WAWebChatGetters").getIsNewsletter(t) &&
          o(
            "WAWebNewsletterGatingUtils",
          ).isWamoSubCreatorExperienceSupported() &&
          (q.isWamoSub = !0));
      var ie = 0;
      return (
        a.maybeNonJidMentioned === !0 &&
          /@all\b/g.test(f) &&
          (ie |= r("WAWebNonJidMentionType").MENTION_ALL),
        ie > 0 && (q.nonJidMentions = ie),
        a.hatchRequest != null &&
          (q.hatchMetadataSync = {
            type: "req",
            requestId: q.id.id,
            request: a.hatchRequest,
          }),
        q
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
