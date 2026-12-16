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
          var t, n, i, d, m;
          await o("WAWebLidMigrationFrontendUtils").validateMissingAccountLid(
            a,
            e,
            "addAndSendMsgToChat",
          );
          var _ = o(
              "WAWebPrivacyMode_WORKER_INCOMPATIBLE",
            ).getPrivacyModeFromModel(a.id),
            f = await o(
              "WAWebMaybeGetAppendedAiThreadAttributes",
            ).maybeGetAppendedAiThreadAttributes(e),
            g = f[0],
            h = f[1];
          o("WAWebBotFrontendLoggingUtils").maybeLogFirstPromptSentInAiThread(
            a,
            babelHelpers.extends({}, e, { threadIds: g }),
          );
          var y =
              (t = e.botModeSelection) != null
                ? t
                : o("WAWebMaybeGetBotModeSelection").maybeGetBotModeSelection(
                    a,
                    e,
                  ),
            C =
              (n =
                (i = e.botModeOverride) != null
                  ? i
                  : o(
                      "WAWebMaybeGetBotModeSelection",
                    ).maybeGetBotDynamicModeSelection(a, e)) != null
                ? n
                : void 0,
            b = await Promise.all([
              o("WAWebPrepareBotMetricsMetadata").prepareBotMetricsMetadata(e),
              p(a, e),
            ]),
            v = b[0],
            S = b[1],
            R = babelHelpers.extends({}, e, {
              messageSecret: S
                ? self.crypto.getRandomValues(new Uint8Array(32))
                : e.messageSecret,
              agentId: o("WAWebBizAgentAction").getAgentId(e),
              threadIds:
                (d = o(
                  "WAWebMaybeGetAppendedViewRepliesThreadId",
                ).maybeGetAppendedViewRepliesThreadId(
                  babelHelpers.extends({}, e, { threadIds: g }),
                )) != null
                  ? d
                  : g,
              aiThreadInfo: h,
              botModeSelection: y,
              botModeOverride: C,
              botMetricsMetadata: v,
            });
          _ && (R.privacyModeWhenSent = _);
          var L = await o(
              "WAWebSendMsgChatActionUtils",
            ).maybeDisableEphemeralityForMsg(a, R),
            E = L.msgData,
            k = L.systemMsgs,
            I = new (o("WAWebMsgModel").Msg)(E),
            T = o("WAWebMsgCollection").MsgCollection.add(I)[0];
          if (T) {
            var D, x;
            if (
              ((c = o(
                "WAWebRichTextFormatMessageSendLogger",
              ).maybeCreateRichTextFormatMessageSendCommit(T, a.id)),
              (T.wamMessageSendReporter = o(
                "WAWebUserMessageSendReporter",
              ).createUserMessageSendReporter({ chat: a, msg: T })),
              (T.wamMessageSendPerfReporter = new (o(
                "WAWebMessageSendPerfReporter",
              ).MessageSendPerfReporter)({
                chatWid: T.to,
                mediaType: o("WAWebWamMsgUtils").getWamMediaType(T),
                messageType: o("WAWebWamMsgUtils").getWamMessageType(T),
              })),
              (m = await r("WAWebEmptyChatSystemMsg")(T, a)),
              !m)
            ) {
              var $ = o(
                "WAWebBizShowOrderEphemeralSystemAction",
              ).getMaybeSystemMsgForOrderEphemeralExemption(T, a);
              $ && (m = [$]);
            }
            k && (m = [].concat(m != null ? m : [], k));
            var P = o("WAWebSendMsgChatActionUtils").maybeGetOpusSystemMsg(
              a,
              "opus-send-msg-fail",
            );
            P && (m = [P].concat(m != null ? m : []));
            var N = m ? [].concat(m, [E]) : [E];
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
                T.id.id,
                a.id.equals(e.id.remote),
                a.id.toLogString(),
                (D = e.id.remote) == null ? void 0 : D.toLogString(),
                N.length - 1,
              ),
              (x = T.wamMessageSendPerfReporter) == null || x.startSavedStage(),
              (o("WAWebBackendRuntime").isWebDiBackendEnabled()
                ? o("WAWebBackendRuntime").runtime(
                    o("WAWebMessageStoreService").MessageStoreService,
                  ).storeMessages
                : o("WAWebDBProcessMessage").storeMessages)(N, a.id)
                .then(function () {
                  var e;
                  if (
                    ((e = T.wamMessageSendPerfReporter) == null ||
                      e.postSavedStage(),
                    o(
                      "WAWebPathfinderMessageSent",
                    ).recordPathfinderMessageSentAfterCommit(T, l),
                    o("WAWebThreadMsgUtils").isThreadMsg(E) &&
                      o(
                        "WAWebDBThreadMetadataBulkHelper",
                      ).persistNewMessagesThreadMetadataInBulk([E]),
                    T.type === o("WAWebMsgType").MSG_TYPE.GROUPS_V4_INVITE)
                  ) {
                    var t = parseInt(String(T.inviteCodeExp), 10),
                      n = T.from.isLid()
                        ? o("WAWebLidMigrationUtils").toLid(T.to)
                        : T.to;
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
                        from: T.from.toString(),
                        groupId: T.inviteGrp,
                        to: n.toString(),
                      })
                      .then(function () {
                        return o(
                          "WAWebApiGroupInviteV4Store",
                        ).persistGroupInviteV4Msg(T.id.toString(), {
                          id: T.id.toString(),
                          from: T.from.toString(),
                          to: n.toString(),
                          groupId: T.inviteGrp,
                          expiration: t,
                          expired: o("WATimeUtils").unixTime() >= t,
                        });
                      });
                  }
                })
                .then(function () {
                  return T.waitForPrep().then(function () {
                    return m ? { msg: T, systemMsgs: m } : { msg: T };
                  });
                })
            );
          }
          throw new (o("WAWebMiscErrors").ModelCreateError)("Msg", R);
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
