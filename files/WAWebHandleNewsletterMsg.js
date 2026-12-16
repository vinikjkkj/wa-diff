__d(
  "WAWebHandleNewsletterMsg",
  [
    "JSResourceForInteraction",
    "WAJids",
    "WALogger",
    "WATimeUtils",
    "WAWebBackendApi",
    "WAWebBackendEventBus",
    "WAWebHandleMsgTypes",
    "WAWebHandleNewsletterMsgAddOns",
    "WAWebHandleNewsletterMsgLogger",
    "WAWebHandleNewsletterQuestionResponseFanout",
    "WAWebLazyLoadedRetriable",
    "WAWebLogReceivedMessages",
    "WAWebMessageProcessorCache",
    "WAWebMessageQueue",
    "WAWebMessageQueueImpl",
    "WAWebMessageQueueTimeout",
    "WAWebMsgType",
    "WAWebNewsletterCommonGatingUtils",
    "WAWebNewsletterDBRevokedQuotes",
    "WAWebNewsletterMsgParser",
    "WAWebNewsletterMsgProcessor",
    "WAWebOfflineHandler",
    "WAWebWamWorkerOfflineProcessReporter",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = r("WAWebLazyLoadedRetriable")(async function () {
        return r("JSResourceForInteraction")("WAWebNewsletterOfflineGapFill")
          .__setRef("WAWebHandleNewsletterMsg")
          .load();
      }, "NewsletterOfflineGapFill");
    async function m(t) {
      try {
        var n = r("WAWebNewsletterMsgParser")(t),
          a = n.ack,
          i = n.msg;
        if (!o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled())
          return a;
        var l = o("WATimeUtils").unixTimeMs(),
          u = i.offline != null,
          c = u;
        (u &&
          (o(
            "WAWebOfflineHandler",
          ).OfflineMessageHandler.addOfflinePendingMessage(),
          o(
            "WAWebOfflineHandler",
          ).OfflineMessageHandler.offlineStanzaReceivedAfterComplete()),
          o(
            "WAWebOfflineHandler",
          ).OfflineMessageHandler.isResumeFromRestartComplete() &&
            ((i.offline = null), (u = !1)));
        var d = !o("WAWebNewsletterMsgProcessor").isAddOnType(i.type);
        return await o("WAWebMessageQueue")
          .onMessageQueue({
            chatWid: i.from,
            isOffline: u,
            msgCategory: null,
            action: async function () {
              if (
                i.type === "NewsletterQuestionResponse" ||
                i.type === "NewsletterQuestionResponseRevokeFanout"
              )
                return (
                  await o(
                    "WAWebHandleNewsletterQuestionResponseFanout",
                  ).handleNewsletterQuestionResponseFanout(i),
                  f({ ack: a, from: i.from, id: i.id, isOffline: u })
                );
              var t = o("WATimeUtils").unixTimeMs(),
                n = await o(
                  "WAWebNewsletterMsgProcessor",
                ).preprocessNewsletterMsg(i),
                r = n.isOrphan,
                s = n.msgData;
              c && d && p(s) && !s.id.fromMe && _(i.from, s.serverId);
              var m = d
                ? o("WAWebMessageProcessorCache")
                    .messageProcessorCache.addMessages(
                      [{ msg: s }],
                      o("WAWebMessageQueueImpl").shouldFlushMessageImmediately(
                        u,
                        o("WAWebBackendEventBus").BackendEventBus
                          .isOfflineDeliveryEnd,
                      ),
                    )
                    .then(function () {
                      (o(
                        "WAWebWamWorkerOfflineProcessReporter",
                      ).WorkerOfflineResumeReporter.updateProcessedMessageCount(),
                        o("WAWebLogReceivedMessages").logReceivedMessagesInWAM({
                          msgs: [s],
                          offline: i.offline,
                          arrivedOffline: i.offline != null,
                          tsMillis: i.t * 1e3,
                          clientReceivedTsMillis: l,
                          msgProcessStartTsMillis: t,
                          serverAddressingMode: null,
                          localAddressingMode: null,
                        }),
                        o(
                          "WAWebNewsletterDBRevokedQuotes",
                        ).repairQuotesAfterNewsletterMessageStored(s));
                    })
                    .catch(function (t) {
                      o("WALogger")
                        .ERROR(
                          e ||
                            (e = babelHelpers.taggedTemplateLiteralLoose([
                              "[newsletter] Failed to handle newsletter message",
                            ])),
                        )
                        .tags("newsletter")
                        .sendLogs(
                          "newsletter-failed-to-store-incoming-message",
                        );
                    })
                : Promise.resolve();
              return (
                await o(
                  "WAWebHandleNewsletterMsgAddOns",
                ).maybeHandleNewsletterMsgAddOns(s, { pollVotes: i.pollVote }),
                o("WAWebBackendEventBus").BackendEventBus.isMainStreamReadyMd &&
                  (o("WAWebBackendEventBus").BackendEventBus
                    .isOfflineDeliveryEnd && (await m),
                  o("WAWebBackendApi").frontendFireAndForget(
                    "updateNewsletterMessageUI",
                    { chatID: i.from, msg: s, isOrphan: r },
                  )),
                f({ ack: a, from: i.from, id: i.id, isOffline: u })
              );
            },
          })
          .catch(function (e) {
            return o("WAWebMessageQueueTimeout").handleMessageQueueTimeout(
              e,
              "newsletter_msg",
            );
          });
      } catch (e) {
        var m = r("getErrorSafe")(e);
        throw (
          o("WAWebHandleNewsletterMsgLogger").handleNewsletterMsgError(m, {
            stanza: t,
          }),
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[newsletter] Failed to handle newsletter message",
                ])),
            )
            .catching(m)
            .tags("newsletter")
            .sendLogs("failed-handle-newsletter-message"),
          m
        );
      }
    }
    function p(e) {
      return (
        e.type !== o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
        e.subtype !== "admin_revoke"
      );
    }
    function _(e, t) {
      t != null &&
        d()
          .then(function (n) {
            var r = n.fillGapBelowOfflinePost;
            return r(o("WAJids").toNewsletterJid(e.toJid()), t);
          })
          .catch(function (e) {
            o("WALogger")
              .WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[newsletter] offline gap fill failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          });
    }
    function f(e) {
      var t = e.ack,
        n = e.from,
        a = e.id,
        i = e.isOffline;
      return i
        ? (o(
            "WAWebOfflineHandler",
          ).OfflineMessageHandler.processMessageDecryptResult(
            o("WAWebHandleMsgTypes").E2EProcessResult.SUCCESS,
          ),
          o("WAWebMessageProcessorCache")
            .messageProcessorCache.addMessages([
              { receiptInfo: { externalId: a, from: n, author: n } },
            ])
            .catch(function (e) {
              var t = r("getErrorSafe")(e);
              o("WALogger")
                .ERROR(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "[newsletter] Failed to handle newsletter offline ack",
                    ])),
                )
                .catching(t)
                .tags("newsletter")
                .sendLogs("newsletter-failed-to-store-offline-ack");
            }),
          null)
        : t;
    }
    l.default = m;
  },
  98,
);
