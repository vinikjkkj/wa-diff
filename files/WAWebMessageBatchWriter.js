__d(
  "WAWebMessageBatchWriter",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebDBCreateLidPnMappings",
    "WAWebDBReportingTokenUtils",
    "WAWebGetGroupAddressingMode",
    "WAWebGroupDatabaseJob",
    "WAWebHandleMessageTcToken",
    "WAWebHandleMsgCommon",
    "WAWebIdbTransactionCounter",
    "WAWebKeepAndApplyBrazilPaymentStateUpdates",
    "WAWebMessageReceiveFlow",
    "WAWebOfflineResumeMsgProcessReporterWorkerCompatible",
    "WAWebStoreMsgs",
    "WAWebWamEnumMismatchOriginType",
    "WAWebWidFactory",
    "cr:13546",
    "gkx",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = (e = n("cr:13546")) != null ? e : {},
      c = u.handleAddressingModeMismatch,
      d = new Set();
    function m(e) {
      return (
        d.add(e),
        function () {
          d.delete(e);
        }
      );
    }
    function p() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_message_processing_cache_size",
      );
    }
    function _() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "web_offline_message_processor_timeout_seconds",
        ) * 1e3
      );
    }
    async function f(e, t, n) {
      (n === void 0 && (n = !1),
        o("WAWebMessageReceiveFlow").markMessageReceiveCheckpoint(
          t,
          "storage_commit_start",
        ),
        await Promise.all([
          C(e, t, n),
          o("WAWebDBCreateLidPnMappings").flushLidPnMappingsToDb(),
        ]),
        o("WAWebMessageReceiveFlow").markMessageReceiveCheckpoint(
          t,
          "storage_commit_end",
        ));
    }
    function g(e) {
      var t = [],
        n = [];
      (e.forEach(function (e) {
        e.senderTcToken != null ? n.push(e.senderTcToken) : t.push(e.data);
      }),
        o("WAWebDBReportingTokenUtils").handleAddReportingInfos(t),
        o("WAWebHandleMessageTcToken").storeSenderTcTokens(n));
    }
    async function h(e, t) {
      var n = new Map();
      e.forEach(function (e) {
        var t = e.msg;
        if (t != null && t.id.remote.isGroup()) {
          var r;
          ((t == null ? void 0 : t.groupAddressingMode) === "pn"
            ? (r = o("WAWebHandleMsgCommon").STANZA_MSG_ADDRESSING_MODE.pn)
            : (t == null ? void 0 : t.groupAddressingMode) === "lid" &&
              (r = o("WAWebHandleMsgCommon").STANZA_MSG_ADDRESSING_MODE.lid),
            r != null && n.set(t.id.remote.toString(), r));
        }
      });
      var a = Array.from(n.keys(), o("WAWebWidFactory").createWid),
        i = await o("WAWebGetGroupAddressingMode").bulkGetGroupAddressingMode(
          a,
        ),
        l = [];
      for (var s of n.entries()) {
        var u = s[0],
          d = s[1];
        i.get(u) !== d && l.push(o("WAWebWidFactory").createWid(u));
      }
      (t() &&
        (await o("WAWebGroupDatabaseJob").bulkMarkGroupParticipantStaleJob(l)),
        await Promise.all(
          l.map(function (e) {
            return c == null
              ? void 0
              : c(e, {
                  localAddressingMode: i.get(e.toString()),
                  serverAddressingMode: r("nullthrows")(
                    n.get(e.toString()),
                    "missing server addressing mode for group",
                  ),
                  mismatchOrigin: o("WAWebWamEnumMismatchOriginType")
                    .MISMATCH_ORIGIN_TYPE.INCOMING_GROUP_MESSAGE,
                });
          }),
        ));
    }
    function y(e) {
      var t = new Set(),
        n = new Set();
      return (
        e.forEach(function (e) {
          var r,
            o,
            a = e.duplicateMsgReceiptInfo,
            i = e.msg,
            l = e.receiptInfo,
            s = e.retryReceiptInfo,
            u =
              (r = l == null ? void 0 : l.externalId) != null
                ? r
                : a == null
                  ? void 0
                  : a.externalId;
          (u != null && (n.add(u), t.add(u)), s != null && t.add(s.externalId));
          var c = i == null || (o = i.id) == null ? void 0 : o.id;
          c != null && t.add(c);
        }),
        { all: Array.from(t), aggregatedReceipts: Array.from(n) }
      );
    }
    async function C(e, t, n) {
      var a = [];
      e.forEach(function (e) {
        var t = e.msg;
        t != null && a.push(t);
      });
      var i = o("WAWebIdbTransactionCounter").getIdbTransactionCount(),
        l = r("gkx")("20665")
          ? o(
              "WAWebOfflineResumeMsgProcessReporterWorkerCompatible",
            ).msgProcessReporter.startMarker(
              o("WAWebOfflineResumeMsgProcessReporterWorkerCompatible")
                .msgProcessReporter.stage.DBStoring,
            )
          : null,
        s = o(
          "WAWebKeepAndApplyBrazilPaymentStateUpdates",
        ).withoutRoutedBrazilPaymentStateUpdates(a);
      try {
        await (n
          ? o("WAWebStoreMsgs").storeMsgs(s, n)
          : o("WAWebStoreMsgs").storeMsgs(s));
      } finally {
        l == null || l();
      }
      (b(s),
        o("WAWebMessageReceiveFlow").annotateMessageReceiveStorageCommit(t, {
          batchSize: a.length,
          transactionCount:
            o("WAWebIdbTransactionCounter").getIdbTransactionCount() - i,
        }),
        await o(
          "WAWebKeepAndApplyBrazilPaymentStateUpdates",
        ).keepAndApplyBrazilPaymentStateUpdatesInBatch(a));
    }
    function b(e) {
      d.forEach(function (t) {
        try {
          t(e);
        } catch (e) {
          o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[message-batch-writer] messages stored listener failed",
              ])),
          );
        }
      });
    }
    ((l.addMessagesStoredListener = m),
      (l.getMessageBatchMaxSize = p),
      (l.getMessageBatchTimeoutMs = _),
      (l.writeMessageBatch = f),
      (l.processMsgAdditionalInfo = g),
      (l.handleChangedAddressingMode = h),
      (l.getCheckpointStanzaIds = y));
  },
  98,
);
