__d(
  "WAWebMsgProcessingDecryptApi",
  [
    "WALogger",
    "WAWebAdvSignatureApi",
    "WAWebBackendJobs.flow",
    "WAWebDecryptsOutsideInboundMsgRows",
    "WAWebGetMessageCache",
    "WAWebHandleMsgTypes",
    "WAWebMessageReceiveFlow",
    "WAWebMsgProcessingApiUtils",
    "WAWebMsgProcessingDecryptEnc",
    "WAWebMsgProcessingDecryptionHandler",
    "WAWebNoop",
    "WAWebOfflineResumeMsgProcessReporterWorkerCompatible",
    "WAWebPostE2eMessageRecvMetric",
    "WAWebSendRetryReceiptJob",
    "WAWebSignalProtocolStore",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c;
    async function d(t, n, r, a) {
      var i = t.bizInfo,
        l = t.deviceIdentity,
        c = t.encs,
        d = t.hsmInfo,
        y = t.msgBotInfo,
        C = t.msgInfo,
        b = t.msgMeta,
        v = t.paymentInfo,
        S = t.rcat,
        R = t.reportingTokenInfo,
        L = o("WAWebMsgProcessingApiUtils").getFrom(C);
      if ((h(c, C), C.author.device != null && C.author.device !== 0)) {
        var E = await o("WAWebAdvSignatureApi").validateADVwithEncs({
          author: C.author,
          deviceIdentity: l,
          encs: c,
          offline: !!C.offline,
        });
        if (!E)
          return (
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "decryptE2EPayload: msgId::",
                    ", validateADVIdentity failed",
                  ])),
                C.externalId,
              )
              .tags("messaging"),
            m(a),
            p(
              {
                result: o("WAWebHandleMsgTypes").E2EProcessResult.RETRY,
                retryCount: c[0].retryCount,
                retryReason: o("WAWebSendRetryReceiptJob").RetryReason
                  .AdvFailure,
              },
              r,
            )
          );
      }
      var k = !1,
        I = !1,
        T = o("WAWebMsgProcessingDecryptionHandler").createDecryptionHandler(
          t,
          a == null ? void 0 : a.writePlaceholder,
        ),
        D = o("WAWebMessageReceiveFlow").startMessageReceiveDecryptTimer(
          C.externalId,
          !!C.offline,
        ),
        x = async function () {
          var e = P[0],
            l = P[1],
            c = _(C, a);
          if (c == null) return 0;
          try {
            if (!T.canDecryptNext(l)) return 1;
            var m = o(
                "WAWebOfflineResumeMsgProcessReporterWorkerCompatible",
              ).msgProcessReporter.startMarker(
                o("WAWebOfflineResumeMsgProcessReporterWorkerCompatible")
                  .msgProcessReporter.stage.Decryption,
              ),
              p = await D.timeDecrypt(function () {
                return o("WAWebMsgProcessingDecryptEnc").decryptEnc({
                  enc: l,
                  from: L,
                  parsedMsgPayload: t,
                  participant: C.author,
                  sessionScope: r,
                });
              });
            (m == null || m(),
              o("WALogger")
                .LOG(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "decryptE2EPayload: msgId::",
                      " e2eType:",
                      " done",
                    ])),
                  C.externalId,
                  l.e2eType,
                )
                .tags("messaging"),
              o(
                "WAWebPostE2eMessageRecvMetric",
              ).postSuccessE2eMessageRecvMetric({
                enc: l,
                from: L,
                msgMeta: b,
                msgInfo: C,
                msgBotInfo: y,
                error: null,
              }));
            var f = g(l),
              h = await D.timeProcess(function () {
                return n(
                  {
                    decrypted: p,
                    info: C,
                    paymentInfo: v,
                    e2eInfo: f,
                    bizInfo: i,
                    hsmInfo: d,
                    msgMeta: b,
                    rcat: S,
                    msgBotInfo: y,
                    reportingTokenInfo: R,
                  },
                  e,
                );
              });
            (h.hasInactiveMsg && (k = !0),
              h.isOrphanAddon === !0 && (I = !0),
              o("WALogger")
                .LOG(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "processDecryptedProto: msgId::",
                      " e2eType:",
                      " done",
                    ])),
                  C.externalId,
                  l.e2eType,
                )
                .tags("messaging"));
          } catch (e) {
            T.handleError(l, e);
          } finally {
            c();
          }
        },
        $;
      for (var P of c.entries()) if ((($ = await x()), $ === 0)) break;
      (await f(D, a), D.finish());
      var N = await T.getResult(k, I);
      return p(N, r);
    }
    function m(e) {
      (e == null ? void 0 : e.deferSignalFlush) !== !0 &&
        o(
          "WAWebDecryptsOutsideInboundMsgRows",
        ).noteDecryptOutsideInboundMsgRows();
    }
    function p(e, t) {
      return e.deferReason == null &&
        e.result === o("WAWebHandleMsgTypes").E2EProcessResult.RETRY &&
        t != null
        ? babelHelpers.extends({}, e, { sessionScope: t })
        : e;
    }
    function _(e, t) {
      return (t == null ? void 0 : t.deferCheckpointUntilMessageStaged) === !0
        ? o("WAWebGetMessageCache")
            .getMessageCache()
            .holdCheckpointUntilMessageStaged(
              o("WAWebMsgProcessingApiUtils").messageInfoToKey(e),
            )
        : r("WAWebNoop");
    }
    async function f(e, t) {
      (t == null ? void 0 : t.deferSignalFlush) !== !0 &&
        (o(
          "WAWebDecryptsOutsideInboundMsgRows",
        ).noteDecryptOutsideInboundMsgRows(),
        (t == null ? void 0 : t.awaitMessageWrites) === !0 &&
          o("WAWebSignalProtocolStore")
            .getSignalProtocolStore()
            .hasPendingPersistWrites() &&
          (await o("WAWebGetMessageCache")
            .getMessageCache()
            .checkpointQueueWait()),
        await e.timeSignalFlush(function () {
          return o("WAWebSignalProtocolStore")
            .getSignalProtocolStore()
            .flushBufferToDiskIfNotMemOnlyMode();
        }));
    }
    function g(e) {
      return {
        retryCount: e.retryCount,
        e2eType: e.e2eType,
        encMediaType: e.encMediaType,
        hideFail: e.hideFail,
        isPq: e.sessionType === "pq",
      };
    }
    function h(e, t) {
      e.length === 2 &&
        e[0].e2eType === o("WAWebBackendJobs.flow").CiphertextType.Skmsg &&
        o("WALogger")
          .ERROR(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "decryptE2EPayload: msgId::",
                " skMsg is out of order",
              ])),
            t.externalId,
          )
          .tags("messaging")
          .sendLogs("handleMsg: invalid encs order", { sampling: 0.01 });
    }
    ((l.decryptE2EPayload = d), (l.toE2EInfo = g));
  },
  98,
);
