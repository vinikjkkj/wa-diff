__d(
  "WAWebHandleNewsletterStatus",
  [
    "WALogger",
    "WASmaxInNewslettersStatusAdminProfileMetaMixin",
    "WASmaxStatusDeliverIncomingNewsletterStatusRPC",
    "WAWebBackendApi",
    "WAWebHandleMsgError",
    "WAWebHandleMsgTypes",
    "WAWebHandleSingleMsgWorkerCompatible",
    "WAWebJidToWid",
    "WAWebMessageProcessorCache",
    "WAWebMessageQueue",
    "WAWebMessageQueueTimeout",
    "WAWebNewsletterStatusUtils",
    "WAWebOfflineHandler",
    "WAWebWamEnumE2eFailureReason",
    "err",
    "getErrorSafe",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c;
    async function d(t) {
      var n = !1;
      try {
        var a,
          i = o(
            "WASmaxStatusDeliverIncomingNewsletterStatusRPC",
          ).receiveIncomingNewsletterStatusRPC(t),
          l = i.makeIncomingNewsletterStatusResponseSuccess,
          u = i.parsedRequest,
          c = l(),
          d = o("WAWebJidToWid").jidWithTypeToWid({
            jidType: "newsletter",
            newsletterJid: u.from,
          }),
          g = u.newsletterStatusContentTypeMixins;
        switch (g.name) {
          case "StatusNewsletterReaction":
          case "StatusNewsletterReactionRevoke":
            return c;
          default:
            break;
        }
        var h = ((a = u.offlineMixin) == null ? void 0 : a.offline) != null;
        return (
          h &&
            (o(
              "WAWebOfflineHandler",
            ).OfflineMessageHandler.addOfflinePendingMessage(),
            o(
              "WAWebOfflineHandler",
            ).OfflineMessageHandler.offlineStanzaReceivedAfterComplete()),
          o(
            "WAWebOfflineHandler",
          ).OfflineMessageHandler.isResumeFromRestartComplete() && (h = !1),
          (n = h),
          await o("WAWebMessageQueue")
            .onMessageQueue({
              chatWid: d,
              isOffline: h,
              msgCategory: null,
              action: async function () {
                var n;
                try {
                  n = p({
                    adminProfileId: o(
                      "WAWebNewsletterStatusUtils",
                    ).getNewsletterStatusAdminProfileId(_(t)),
                    content: g,
                    from: d,
                    isOffline: h,
                    parsedRequest: u,
                  });
                } catch (e) {
                  if (
                    !(
                      e instanceof
                      o("WAWebHandleMsgError").MessageValidationError
                    )
                  )
                    throw e;
                  return (
                    m(e),
                    f({ ack: c, from: d, isOffline: h, parsedRequest: u })
                  );
                }
                try {
                  (await o(
                    "WAWebHandleSingleMsgWorkerCompatible",
                  ).handleSingleMsg({
                    chatId: d,
                    newMsg: n,
                    handleSingleMsgOrigin: "addStatusMessages",
                  }),
                    u.serverId != null &&
                      o("WAWebBackendApi").frontendFireAndForget(
                        "fillGapFromIncomingStanza",
                        {
                          newsletterJid: u.from,
                          incomingServerId: u.serverId,
                          sentTime: u.t,
                        },
                      ));
                } catch (t) {
                  o("WALogger")
                    .ERROR(
                      e ||
                        (e = babelHelpers.taggedTemplateLiteralLoose([
                          "[newsletter][status] Failed to process status stanza",
                        ])),
                    )
                    .catching(r("getErrorSafe")(t))
                    .tags("newsletter", "status")
                    .sendLogs(
                      "newsletter-status-failed-to-process-status-stanza",
                    );
                }
                return f({ ack: c, from: d, isOffline: h, parsedRequest: u });
              },
            })
            .catch(function (e) {
              return o("WAWebMessageQueueTimeout").handleMessageQueueTimeout(
                e,
                "newsletter_status",
              );
            })
        );
      } catch (e) {
        n &&
          o(
            "WAWebOfflineHandler",
          ).OfflineMessageHandler.processMessageDecryptResult(
            o("WAWebHandleMsgTypes").E2EProcessResult.PARSE_ERROR,
          );
        var y = r("getErrorSafe")(e);
        throw (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[newsletter][status] Failed to handle newsletter status",
                ])),
            )
            .catching(y)
            .tags("newsletter", "status")
            .sendLogs("failed-handle-newsletter-status"),
          y
        );
      }
    }
    function m(e) {
      e.e2eFailureReason !==
        o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
          .INVALID_IMAGE_MEDIA_URL &&
        o("WALogger")
          .ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[newsletter][status] Invalid status content, skipping",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .tags("newsletter", "status")
          .sendLogs("newsletter-status-invalid-content-skipped");
    }
    function p(e) {
      var t = e.adminProfileId,
        n = e.content,
        a = e.from,
        i = e.isOffline,
        l = e.parsedRequest;
      switch (n.name) {
        case "StatusNewsletterText":
        case "StatusNewsletterMedia": {
          var s = n.value.plaintextNewsletterPlaintextPayloadMixin.elementValue,
            u = o("WAWebNewsletterStatusUtils").mapStatusStanzaToMsgData(
              l,
              a,
              s,
            ),
            c = babelHelpers.extends({}, u, {
              isNewsletterStatus: !0,
              author: a,
              isNewMsg: !i,
            });
          return t != null
            ? babelHelpers.extends({}, c, { newsletterAdminProfileId: t })
            : c;
        }
        case "StatusNewsletterRevoke": {
          var d = o("WAWebNewsletterStatusUtils").mapStatusRevokeToMsgData(
            l,
            a,
          );
          return babelHelpers.extends({}, d, {
            isNewsletterStatus: !0,
            author: a,
            isNewMsg: !i,
          });
        }
        case "StatusNewsletterReaction":
        case "StatusNewsletterReactionRevoke":
          throw r("err")(
            "[newsletter][status] Unexpected addon status content type: " +
              n.name,
          );
        default:
          throw (
            n.name,
            r("err")(
              "[newsletter][status] Unhandled status content type: " + n.name,
            )
          );
      }
    }
    function _(e) {
      var t = o(
        "WASmaxInNewslettersStatusAdminProfileMetaMixin",
      ).parseStatusAdminProfileMetaMixin(e);
      return t.success ? t.value.id : null;
    }
    function f(e) {
      var t = e.ack,
        n = e.from,
        a = e.isOffline,
        i = e.parsedRequest;
      return a
        ? (o(
            "WAWebOfflineHandler",
          ).OfflineMessageHandler.processMessageDecryptResult(
            o("WAWebHandleMsgTypes").E2EProcessResult.SUCCESS,
          ),
          o("WAWebMessageProcessorCache")
            .messageProcessorCache.addMessages([
              {
                receiptInfo: {
                  externalId: i.id,
                  from: n,
                  author: n,
                  statusAckType: r("nullthrows")(t.attrs.type).toString(),
                },
              },
            ])
            .catch(function (e) {
              o("WALogger")
                .ERROR(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "[newsletter][status] Failed to store offline ack",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .tags("newsletter", "status")
                .sendLogs("newsletter-status-failed-offline-ack");
            }),
          null)
        : t;
    }
    l.default = d;
  },
  98,
);
