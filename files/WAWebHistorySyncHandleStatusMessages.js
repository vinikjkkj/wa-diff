__d(
  "WAWebHistorySyncHandleStatusMessages",
  [
    "WAAckLevel",
    "WAJids",
    "WALogger",
    "WALongInt",
    "WATimeUtils",
    "WAWebApiHistorySyncNotification",
    "WAWebBackendJobs.flow",
    "WAWebDBReportingTokenUtils",
    "WAWebHandleMsgTypes",
    "WAWebHandleSingleMsgWorkerCompatible",
    "WAWebHistorySyncLogUtils",
    "WAWebHistorySyncNotificationUtils",
    "WAWebLidStatusMigrationUtils",
    "WAWebMessageReceiptBatcher",
    "WAWebMessagingGatingUtils",
    "WAWebMsgKey",
    "WAWebMsgProcessingApiUtils",
    "WAWebParseWebMessageInfoApi",
    "WAWebProtobufsStatusAttributions.pb",
    "WAWebReportingTokenConstants",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d;
    async function m(t) {
      var n = t.chunkDownloadFinishTimestamp,
        a = t.chunkInfo,
        i = t.historySyncDataAppliedMetric,
        l = t.historySyncDownloadMetric,
        m = t.proto;
      (o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "[history sync] start processing status",
          ])),
      ),
        (l.mdBootstrapMessagesCount = m.statusV3Messages.length),
        o("WAWebHistorySyncNotificationUtils").commitHistoryDownloadedMetric({
          chunkDownloadFinishTimestamp: n,
          historySyncDownloadMetric: l,
          isSuccess: !0,
          startTs: a.historySyncStepStartedTs,
        }),
        m.statusV3Messages.sort(function (e, t) {
          var n = e.messageTimestamp,
            r = t.messageTimestamp;
          return (
            o("WATimeUtils").castToUnixTime(parseInt(String(n), 10)) -
            o("WATimeUtils").castToUnixTime(parseInt(String(r), 10))
          );
        }));
      var _ = [];
      (await Promise.all(
        m.statusV3Messages.map(async function (e) {
          var t,
            n,
            a = null,
            i = [];
          if (e.key.fromMe === !0)
            ((a = o("WAWebUserUtils").getMeUserOrThrow()),
              (i = e.userReceipt.filter(function (e) {
                return e.readTimestamp != null && e.readTimestamp !== 0;
              })));
          else {
            var l = e.participant;
            if (l == null)
              return (
                o("WALogger").LOG(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] skipping status without participant",
                    ])),
                ),
                Promise.resolve()
              );
            a = o("WAWebWidFactory").createWid(l);
          }
          var d = {
            type: o("WAWebHandleMsgTypes").MESSAGE_TYPE.OTHER_STATUS,
            externalId: r("nullthrows")(
              e.key.id,
              "HistorySync:handleStatusMessages: missing key.id",
            ),
            ts: o("WATimeUtils").castToUnixTime(
              parseInt(String(e.messageTimestamp), 10),
            ),
            edit: -1,
            isHsm: !1,
            count: null,
            chat: o("WAWebWidFactory").createWid(o("WAJids").STATUS_JID),
            author: a,
            pushname: null,
            isDirect: !1,
          };
          if (e.message == null)
            return (
              o("WALogger")
                .ERROR(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[history sync] missing message",
                    ])),
                )
                .sendLogs("history-sync-missing-status-msg"),
              Promise.resolve()
            );
          var m = o("WAWebBackendJobs.flow").CiphertextType.Skmsg,
            f = await o("WAWebMsgProcessingApiUtils").parseMessage({
              info: d,
              ciphertextType: m,
              msgProtobuf: r("nullthrows")(
                e.message,
                "HistorySync:handleStatusMessages: missing message",
              ),
              hsmInfo: null,
            }),
            g = f.renderableMsgs && f.renderableMsgs;
          if (!g || g.length !== 1) return Promise.resolve();
          var h = g[0].id,
            y = g[0].author,
            C = o("WAWebParseWebMessageInfoApi").getWebMessageInfoSecret(e),
            b = babelHelpers.extends({}, g[0], {
              messageSecret: (t = g[0].messageSecret) != null ? t : C,
              author: y && o("WAWebLidStatusMigrationUtils").matWidConvert(y),
              id: new (r("WAWebMsgKey"))({
                fromMe: h.fromMe,
                remote: h.remote,
                id: h.id,
                participant:
                  h.participant == null
                    ? void 0
                    : o("WAWebLidStatusMigrationUtils").matWidConvert(
                        h.participant,
                      ),
              }),
            });
          if (
            (o(
              "WAWebParseWebMessageInfoApi",
            ).maybeCountWebMessageInfoSecretFallback(e, b, C),
            e.participant === "0@s.whatsapp.net")
          )
            return Promise.resolve();
          if (p(b, e.message))
            return (
              o("WALogger").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "[history sync] skipping group status",
                  ])),
              ),
              Promise.resolve()
            );
          var v = e.ignore === !0;
          if (
            (v &&
              (b = babelHelpers.extends({}, b, {
                invis: !0,
                ack: o("WAAckLevel").ACK.READ,
              })),
            await o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg({
              chatId: b.id.remote,
              newMsg: b,
              handleSingleMsgOrigin: "historyStatusMessages",
            }),
            i.forEach(function (e) {
              var t,
                n = o("WALongInt").numberOrThrowIfTooLarge(
                  (t = e.readTimestamp) != null ? t : 0,
                ),
                r = o("WAWebWidFactory").createWid(e.userJid);
              o("WAWebMessageReceiptBatcher").receiptBatcher.acceptOtherReceipt(
                {
                  ts: n,
                  ack: o("WAAckLevel").ACK.READ,
                  receiverId: r,
                  msgKeys: [b.id.toString()],
                },
              );
            }),
            o("WAWebMessagingGatingUtils").isReportingTagSyncingEnabled() &&
              ((n = e.reportingTokenInfo) == null ? void 0 : n.reportingTag) !=
                null)
          ) {
            var S;
            b = babelHelpers.extends({}, b, {
              reportingTokenInfo: {
                reportingTag: new Uint8Array(
                  (S = e.reportingTokenInfo) == null ? void 0 : S.reportingTag,
                ),
                version: o("WAWebReportingTokenConstants")
                  .REPORTING_TOKEN_VERSION.HISTORY_SYNC,
              },
            });
          }
          return (_.push(b), !0);
        }),
      ),
        await o("WAWebApiHistorySyncNotification").updateCurrentlyProcessed(
          a.msgKey,
          a.syncType,
          a.chunkOrder,
        ),
        o("WAWebHistorySyncNotificationUtils").commitHistoryDataAppliedMetric({
          historySyncDataAppliedMetric: i,
          startTs: a.historySyncStepStartedTs,
          isSuccess: !0,
        }),
        o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "[history sync] storing Status complete, ",
              "",
            ])),
          o("WAWebHistorySyncLogUtils").getHistorySyncLogDetailsString(
            a,
            m.statusV3Messages.length,
          ),
        ),
        o("WAWebDBReportingTokenUtils").handleHistorySyncedReportingInfo(_));
    }
    function p(e, t) {
      var n;
      return (
        e.isGroupStatus === !0 ||
        ((n = e.statusAttributions) == null
          ? void 0
          : n.some(function (e) {
              return (
                e.type ===
                o("WAWebProtobufsStatusAttributions.pb").StatusAttribution$Type
                  .GROUP_STATUS
              );
            })) === !0 ||
        Object.keys(t != null ? t : {}).some(function (e) {
          var n,
            r = t == null ? void 0 : t[e];
          return (
            r != null &&
            typeof r == "object" &&
            "contextInfo" in r &&
            ((n = r.contextInfo) == null ? void 0 : n.isGroupStatus) === !0
          );
        })
      );
    }
    l.handleStatusMessages = m;
  },
  98,
);
