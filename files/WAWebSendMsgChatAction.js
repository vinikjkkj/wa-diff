__d(
  "WAWebSendMsgChatAction",
  [
    "WAJobOrchestratorTypes",
    "WALogger",
    "WATimeUtils",
    "WAWebApiGroupInviteV4Store",
    "WAWebAppTracker",
    "WAWebBackendRuntime",
    "WAWebBizAgentAction",
    "WAWebBizShowOrderEphemeralSystemAction",
    "WAWebBotFrontendLoggingUtils",
    "WAWebCoexV2RelayEligibility",
    "WAWebDBProcessMessage",
    "WAWebDBRevokeInviteV4",
    "WAWebDBThreadMetadataBulkHelper",
    "WAWebEmptyChatSystemMsg",
    "WAWebLidMigrationFrontendUtils",
    "WAWebLidMigrationUtils",
    "WAWebMaybeGetAppendedAiThreadAttributes",
    "WAWebMaybeGetAppendedViewRepliesThreadId",
    "WAWebMaybeGetBotModeSelection",
    "WAWebMessagePluginGenerateReportingTokenContent",
    "WAWebMessageSendPerfReporter",
    "WAWebMessageSendService",
    "WAWebMessageStoreService",
    "WAWebMessagingGatingUtils",
    "WAWebMiscErrors",
    "WAWebMsgCollection",
    "WAWebMsgModel",
    "WAWebMsgType",
    "WAWebNoop",
    "WAWebOrchestratorNonPersistedJob",
    "WAWebPathfinderAccountToken",
    "WAWebPathfinderMessageSent",
    "WAWebPrepareBotMetricsMetadata",
    "WAWebPrivacyMode_WORKER_INCOMPATIBLE",
    "WAWebQbmMessageReplyLogEventLazy",
    "WAWebRichTextFormatMessageSendLogger",
    "WAWebSendMsgChatActionUtils",
    "WAWebSendMsgRecordAction",
    "WAWebSendMsgResultAction",
    "WAWebStateUtils",
    "WAWebThreadMsgUtils",
    "WAWebThreadWriteThroughAction",
    "WAWebUserMessageSendReporter",
    "WAWebWamMsgUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u;
    function c(e, t, n, r) {
      return m({
        chat: o("WAWebStateUtils").unproxy(e),
        msgPropsOrPromise: t,
        beforeSend: n,
        pathfinderAccountToken: o(
          "WAWebPathfinderAccountToken",
        ).resolvePathfinderCaptureAccountToken(
          r == null ? void 0 : r.pathfinderAccountToken,
        ),
      });
    }
    function d(e, t) {
      return f(o("WAWebStateUtils").unproxy(e), t);
    }
    function m(t) {
      var n = t.beforeSend,
        a = t.chat,
        i = t.msgPropsOrPromise,
        l = t.pathfinderAccountToken;
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "_addAndSendMsgToChat start chatId: ",
            "",
          ])),
        a.id.toLogString(),
      );
      var c,
        d = Promise.resolve(i).then(async function (e) {
          var t, n, i, d;
          await o("WAWebLidMigrationFrontendUtils").validateMissingAccountLid(
            a,
            e,
            "addAndSendMsgToChat",
          );
          var m = o(
              "WAWebPrivacyMode_WORKER_INCOMPATIBLE",
            ).getPrivacyModeFromModel(a.id),
            _ = await o(
              "WAWebMaybeGetAppendedAiThreadAttributes",
            ).maybeGetAppendedAiThreadAttributes(e),
            f = _[0],
            g = _[1];
          o("WAWebBotFrontendLoggingUtils").maybeLogFirstPromptSentInAiThread(
            a,
            babelHelpers.extends({}, e, { threadIds: f }),
          );
          var h =
              (t = e.botModeSelection) != null
                ? t
                : o("WAWebMaybeGetBotModeSelection").maybeGetBotModeSelection(
                    a,
                    e,
                  ),
            y =
              (n = o(
                "WAWebMaybeGetBotModeSelection",
              ).prepareBotDynamicModeOverride(a, e)) != null
                ? n
                : void 0,
            C = await Promise.all([
              o("WAWebPrepareBotMetricsMetadata").prepareBotMetricsMetadata(e),
              p(a, e),
            ]),
            b = C[0],
            v = C[1],
            S = babelHelpers.extends({}, e, {
              messageSecret: v
                ? self.crypto.getRandomValues(new Uint8Array(32))
                : e.messageSecret,
              agentId: o("WAWebBizAgentAction").getAgentId(e),
              threadIds:
                (i = o(
                  "WAWebMaybeGetAppendedViewRepliesThreadId",
                ).maybeGetAppendedViewRepliesThreadId(
                  babelHelpers.extends({}, e, { threadIds: f }),
                )) != null
                  ? i
                  : f,
              aiThreadInfo: g,
              botModeSelection: h,
              botModeOverride: y,
              botMetricsMetadata: b,
            });
          m && (S.privacyModeWhenSent = m);
          var R = await o(
              "WAWebSendMsgChatActionUtils",
            ).maybeDisableEphemeralityForMsg(a, S),
            L = R.msgData,
            E = R.systemMsgs,
            k = new (o("WAWebMsgModel").Msg)(L),
            I = o("WAWebMsgCollection").MsgCollection.add(k)[0];
          if (I) {
            var T, D;
            if (
              ((c = o(
                "WAWebRichTextFormatMessageSendLogger",
              ).maybeCreateRichTextFormatMessageSendCommit(I, a.id)),
              (I.wamMessageSendReporter = o(
                "WAWebUserMessageSendReporter",
              ).createUserMessageSendReporter({ chat: a, msg: I })),
              (I.wamMessageSendPerfReporter = new (o(
                "WAWebMessageSendPerfReporter",
              ).MessageSendPerfReporter)({
                chatWid: I.to,
                mediaType: o("WAWebWamMsgUtils").getWamMediaType(I),
                messageType: o("WAWebWamMsgUtils").getWamMessageType(I),
              })),
              (d = await r("WAWebEmptyChatSystemMsg")(I, a)),
              !d)
            ) {
              var x = o(
                "WAWebBizShowOrderEphemeralSystemAction",
              ).getMaybeSystemMsgForOrderEphemeralExemption(I, a);
              x && (d = [x]);
            }
            E && (d = [].concat(d != null ? d : [], E));
            var $ = o("WAWebSendMsgChatActionUtils").maybeGetOpusSystemMsg(
              a,
              "opus-send-msg-fail",
            );
            $ && (d = [$].concat(d != null ? d : []));
            var P = d ? [].concat(d, [L]) : [L];
            return (
              o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "_addAndSendMsgToChat prepared: msgId=",
                    " consistent=",
                    " chatId=",
                    " remote=",
                    " systemMsgs=",
                    "",
                  ])),
                I.id.id,
                a.id.equals(e.id.remote),
                a.id.toLogString(),
                (T = e.id.remote) == null ? void 0 : T.toLogString(),
                P.length - 1,
              ),
              (D = I.wamMessageSendPerfReporter) == null || D.startSavedStage(),
              (o("WAWebBackendRuntime").isWebDiBackendEnabled()
                ? o("WAWebBackendRuntime").runtime(
                    o("WAWebMessageStoreService").MessageStoreService,
                  ).storeMessages
                : o("WAWebDBProcessMessage").storeMessages)(P, a.id)
                .then(function () {
                  var e;
                  if (
                    ((e = I.wamMessageSendPerfReporter) == null ||
                      e.postSavedStage(),
                    o(
                      "WAWebPathfinderMessageSent",
                    ).recordPathfinderMessageSentAfterCommit(I, l),
                    o("WAWebThreadMsgUtils").isThreadMsg(L) &&
                      o(
                        "WAWebDBThreadMetadataBulkHelper",
                      ).persistNewMessagesThreadMetadataInBulk([L]),
                    I.type === o("WAWebMsgType").MSG_TYPE.GROUPS_V4_INVITE)
                  ) {
                    var t = parseInt(String(I.inviteCodeExp), 10),
                      n = I.from.isLid()
                        ? o("WAWebLidMigrationUtils").toLid(I.to)
                        : I.to;
                    if (!n) {
                      var r =
                        "[group-invites] failed to get lid mapping when revoking existing duplicate group invite";
                      o("WALogger")
                        .ERROR(
                          u ||
                            (u = babelHelpers.taggedTemplateLiteralLoose([
                              "",
                              "",
                            ])),
                          r,
                        )
                        .sendLogs(r);
                      return;
                    }
                    return o("WAWebDBRevokeInviteV4")
                      .revokeGroupInviteV4({
                        expiration: t,
                        from: I.from.toString(),
                        groupId: I.inviteGrp,
                        to: n.toString(),
                      })
                      .then(function () {
                        return o(
                          "WAWebApiGroupInviteV4Store",
                        ).persistGroupInviteV4Msg(I.id.toString(), {
                          id: I.id.toString(),
                          from: I.from.toString(),
                          to: n.toString(),
                          groupId: I.inviteGrp,
                          expiration: t,
                          expired: o("WATimeUtils").unixTime() >= t,
                        });
                      });
                  }
                })
                .then(function () {
                  return I.waitForPrep().then(function () {
                    return d ? { msg: I, systemMsgs: d } : { msg: I };
                  });
                })
            );
          }
          throw new (o("WAWebMiscErrors").ModelCreateError)("Msg", S);
        }),
        m = _(
          a,
          d.then(function (e) {
            return (
              o("WAWebAppTracker").AppTracker.start(
                o("WAWebAppTracker").AppTrackerType.SendMessage,
              ),
              e
            );
          }),
        );
      m.then(function (e) {
        return o("WAWebQbmMessageReplyLogEventLazy").logQbmMessageReply({
          chat: a,
          replyMessageType: e.type,
          replyMsg: e,
        });
      }).catch(r("WAWebNoop"));
      var g = n
          ? m.then(n).then(function () {
              return m;
            })
          : m,
        h = f(a, g).then(function (e) {
          return (
            e.messageSendResult ===
              o("WAWebSendMsgResultAction").SendMsgResult.OK &&
              (c == null || c()),
            e
          );
        });
      return [m, h];
    }
    async function p(e, t) {
      return t.messageSecret != null
        ? !1
        : o("WAWebMessagingGatingUtils").isReportingTokenSendingEnabled() &&
            o(
              "WAWebMessagePluginGenerateReportingTokenContent",
            ).isMsgTypeReportingTokenCompatible(t.type, t.subtype)
          ? !0
          : o("WAWebCoexV2RelayEligibility").genIsCoexV2RelayEligibleSend(e.id);
    }
    function _(e, t, n) {
      var r = n === void 0 ? {} : n,
        a = r.preserveCreatedLocally,
        i = a === void 0 ? !1 : a;
      return e.addQueue
        .enqueue(t)
        .then(async function (t) {
          var n,
            r = t.msg,
            a = t.systemMsgs;
          if (
            ((n = r.wamMessageSendPerfReporter) == null ||
              n.startRenderedStage(),
            a)
          ) {
            var i = a.map(function (e) {
              return new (o("WAWebMsgModel").Msg)(e);
            });
            e.msgs.add(i);
          }
          var l = e.msgs.add(r)[0];
          return (
            o("WAWebThreadWriteThroughAction").writeThroughToLiveThreads(e, [
              l,
            ]),
            l
          );
        })
        .then(function (t) {
          var n;
          return (
            i || (e.createdLocally = !1),
            (n = t.wamMessageSendPerfReporter) == null || n.postRenderedStage(),
            t
          );
        });
    }
    function f(e, t) {
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob(
          "sendMessage",
          async function () {
            var n = await e.sendQueue.enqueue(t);
            return (
              o("WAWebBackendRuntime").isWebDiBackendEnabled()
                ? o("WAWebBackendRuntime").runtime(
                    o("WAWebMessageSendService").MessageSendService,
                  ).sendMsgRecord
                : o("WAWebSendMsgRecordAction").sendMsgRecord
            )(n);
          },
          { priority: o("WAJobOrchestratorTypes").JobPriority.UI_ACTION },
        )
        .waitUntilCompleted();
    }
    ((l.addAndSendMsgToChat = c),
      (l.resendMsgToChat = d),
      (l.addMsgToChat = _));
  },
  98,
);
