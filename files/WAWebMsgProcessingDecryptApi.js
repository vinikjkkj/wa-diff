__d(
  "WAWebMsgProcessingDecryptApi",
  [
    "WALogger",
    "WAWebAdvSignatureApi",
    "WAWebBackendJobs.flow",
    "WAWebDecryptsOutsideInboundMsgRows",
    "WAWebDuplicateOriginalRegistry",
    "WAWebGetMessageCache",
    "WAWebGroupRootKeyProtocolMsgDetection",
    "WAWebHandleMsgError",
    "WAWebHandleMsgMetaUtils",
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
    var e, s, u, c, d;
    async function m(t, n, r, a) {
      var i = t.bizInfo,
        l = t.deviceIdentity,
        d = t.encs,
        m = t.hsmInfo,
        b = t.msgBotInfo,
        v = t.msgInfo,
        S = t.msgMeta,
        R = t.paymentInfo,
        L = t.rcat,
        E = t.reportingTokenInfo,
        k = o("WAWebMsgProcessingApiUtils").getFrom(v);
      o("WAWebDuplicateOriginalRegistry").noteDuplicateOriginalDecryptStart(v);
      var I = o("WAWebHandleMsgMetaUtils").shouldValidateGroupRootKeyAppdata(S);
      if (I) {
        if (!f(d))
          return o(
            "WAWebMsgProcessingDecryptionHandler",
          ).dropGroupRootKeyAppdataMismatch(t, d[0]);
        try {
          await o(
            "WAWebGroupRootKeyProtocolMsgDetection",
          ).groupRootKeyAppdataValidation.load();
        } catch (t) {
          return (
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] could not load tagged payload validation",
                  ])),
              )
              .tags("messaging"),
            _(
              {
                result: o("WAWebHandleMsgTypes").E2EProcessResult.RETRY,
                retryCount: d[0].retryCount,
                failedEncType: d[0].e2eType,
                placeholderCreated: !1,
              },
              r,
            )
          );
        }
      }
      if ((C(d, v), v.author.device != null && v.author.device !== 0)) {
        var T = await o("WAWebAdvSignatureApi").validateADVwithEncs({
          author: v.author,
          deviceIdentity: l,
          encs: d,
          offline: !!v.offline,
        });
        if (!T)
          return (
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "decryptE2EPayload: msgId::",
                    ", validateADVIdentity failed",
                  ])),
                v.externalId,
              )
              .tags("messaging"),
            p(a),
            _(
              {
                result: o("WAWebHandleMsgTypes").E2EProcessResult.RETRY,
                retryCount: d[0].retryCount,
                retryReason: o("WAWebSendRetryReceiptJob").RetryReason
                  .AdvFailure,
              },
              r,
            )
          );
      }
      var D = !1,
        x = !1,
        $,
        P = o("WAWebMsgProcessingDecryptionHandler").createDecryptionHandler(
          t,
          a == null ? void 0 : a.writePlaceholder,
        ),
        N = o("WAWebMessageReceiveFlow").startMessageReceiveDecryptTimer(
          v.externalId,
          !!v.offline,
        ),
        M = async function () {
          var e = A[0],
            l = A[1],
            s = g(v, a);
          if (s == null) return 0;
          try {
            if (!P.canDecryptNext(l)) return 1;
            var p = o(
                "WAWebOfflineResumeMsgProcessReporterWorkerCompatible",
              ).msgProcessReporter.startMarker(
                o("WAWebOfflineResumeMsgProcessReporterWorkerCompatible")
                  .msgProcessReporter.stage.Decryption,
              ),
              _ = await N.timeDecrypt(function () {
                return o("WAWebMsgProcessingDecryptEnc").decryptEnc({
                  enc: l,
                  from: k,
                  parsedMsgPayload: t,
                  participant: v.author,
                  sessionScope: r,
                });
              });
            (p == null || p(),
              o(
                "WAWebDuplicateOriginalRegistry",
              ).noteDuplicateOriginalDecrypted(
                v,
                d,
                e,
                a == null ? void 0 : a.msgKey,
              ),
              o("WALogger")
                .LOG(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "decryptE2EPayload: msgId::",
                      " e2eType:",
                      " done",
                    ])),
                  v.externalId,
                  l.e2eType,
                )
                .tags("messaging"));
            var f = y(l),
              h = await N.timeProcess(function () {
                return n(
                  babelHelpers.extends(
                    {
                      decrypted: _,
                      info: v,
                      paymentInfo: R,
                      e2eInfo: f,
                      bizInfo: i,
                      hsmInfo: m,
                      msgMeta: S,
                      rcat: L,
                      msgBotInfo: b,
                      reportingTokenInfo: E,
                      signalSaveFollows:
                        (a == null ? void 0 : a.deferSignalFlush) !== !0,
                    },
                    I && d.length === 2 && e === 0
                      ? { isGroupRootKeySenderKeyPart: !0 }
                      : null,
                  ),
                  e,
                );
              });
            (o("WAWebPostE2eMessageRecvMetric").postSuccessE2eMessageRecvMetric(
              { enc: l, from: k, msgMeta: S, msgInfo: v, msgBotInfo: b },
            ),
              h.hasInactiveMsg && (D = !0),
              h.isOrphanAddon === !0 && (x = !0),
              o("WALogger")
                .LOG(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "processDecryptedProto: msgId::",
                      " e2eType:",
                      " done",
                    ])),
                  v.externalId,
                  l.e2eType,
                )
                .tags("messaging"));
          } catch (e) {
            if (
              (o(
                "WAWebDuplicateOriginalRegistry",
              ).noteDuplicateOriginalProcessingFailed(v),
              e instanceof
                o("WAWebHandleMsgError").GroupRootKeyAppdataMismatchError)
            )
              return (($ = l), 0);
            P.handleError(l, e);
          } finally {
            s();
          }
        },
        w;
      for (var A of d.entries()) if (((w = await M()), w === 0)) break;
      if ((await h(N, a), N.finish(), $ != null))
        return o(
          "WAWebMsgProcessingDecryptionHandler",
        ).dropGroupRootKeyAppdataMismatch(t, $);
      var F = await P.getResult(D, x);
      return _(F, r);
    }
    function p(e) {
      (e == null ? void 0 : e.deferSignalFlush) !== !0 &&
        o(
          "WAWebDecryptsOutsideInboundMsgRows",
        ).noteDecryptOutsideInboundMsgRows();
    }
    function _(e, t) {
      return e.deferReason == null &&
        e.result === o("WAWebHandleMsgTypes").E2EProcessResult.RETRY &&
        t != null
        ? babelHelpers.extends({}, e, { sessionScope: t })
        : e;
    }
    function f(e) {
      var t = e[0],
        n = e[1];
      return e.length === 1
        ? !0
        : e.length === 2
          ? (t.e2eType === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg ||
              t.e2eType === o("WAWebBackendJobs.flow").CiphertextType.Msg) &&
            n.e2eType === o("WAWebBackendJobs.flow").CiphertextType.Skmsg
          : !1;
    }
    function g(e, t) {
      return (t == null ? void 0 : t.deferCheckpointUntilMessageStaged) === !0
        ? o("WAWebGetMessageCache")
            .getMessageCache()
            .holdCheckpointUntilMessageStaged(
              o("WAWebMsgProcessingApiUtils").messageInfoToKey(e),
            )
        : r("WAWebNoop");
    }
    async function h(e, t) {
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
    function y(e) {
      return {
        retryCount: e.retryCount,
        e2eType: e.e2eType,
        encMediaType: e.encMediaType,
        hideFail: e.hideFail,
        isPq: e.sessionType === "pq",
      };
    }
    function C(e, t) {
      e.length === 2 &&
        e[0].e2eType === o("WAWebBackendJobs.flow").CiphertextType.Skmsg &&
        o("WALogger")
          .ERROR(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "decryptE2EPayload: msgId::",
                " skMsg is out of order",
              ])),
            t.externalId,
          )
          .tags("messaging")
          .sendLogs("handleMsg: invalid encs order", { sampling: 0.01 });
    }
    ((l.decryptE2EPayload = m), (l.toE2EInfo = y));
  },
  98,
);
