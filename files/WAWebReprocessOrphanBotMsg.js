__d(
  "WAWebReprocessOrphanBotMsg",
  [
    "WALogger",
    "WATimeUtils",
    "WAWap",
    "WAWebBackendJobs.flow",
    "WAWebHandleMsgParser",
    "WAWebHandleMsgProcess",
    "WAWebHandleMsgTypes",
    "WAWebMessageInsertDeferredPlaceholder",
    "WAWebMsgProcessingApiUtils",
    "WAWebMsgProcessingDecryptApi",
    "WAWebPostE2eMessageRecvMetric",
    "WAWebProcessMsgInfoForLid",
    "WAWebWamEnumE2eFailureReason",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m;
    async function p(t, n, r) {
      o("WALogger")
        .LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "reprocessOrphanBotMsg: stanza=",
              "",
            ])),
          t,
        )
        .tags("messaging");
      var a = await f(t, n);
      if (a == null) return "unrecoverable";
      (delete a.msgInfo.offline,
        (a.msgInfo.clientReceivedTsMillis =
          r != null ? r : o("WATimeUtils").unixTimeMs()),
        await o("WAWebProcessMsgInfoForLid").maybeProcessMsgInfoForLid({
          entryPoint: "reprocess-orphan-bot-msg",
          msgInfo: a.msgInfo,
          msgMeta: a.msgMeta,
        }),
        await o(
          "WAWebMessageInsertDeferredPlaceholder",
        ).maybeRemoveDeferredPlaceholder(a.msgInfo));
      var i = await o("WAWebMsgProcessingDecryptApi").decryptE2EPayload(
          a,
          o("WAWebHandleMsgProcess").processDecryptedMessageProto,
        ),
        l = i.result;
      if (l !== o("WAWebHandleMsgTypes").E2EProcessResult.SUCCESS) {
        var c = g(l);
        return (
          c === "unrecoverable"
            ? o("WALogger")
                .ERROR(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "reprocessOrphanBotMsg: replay cannot succeed stanza=",
                      " result=",
                      "",
                    ])),
                  t,
                  String(l),
                )
                .sendLogs("bot-orphan-replay-unsuccessful")
            : o("WALogger")
                .WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "reprocessOrphanBotMsg: replay did not succeed stanza=",
                      " result=",
                      "",
                    ])),
                  t,
                  String(l),
                )
                .sendLogs("bot-orphan-replay-retryable", { sampling: 0.01 }),
          c
        );
      }
      return "replayed";
    }
    async function _(e, t) {
      var n = await f(e, t),
        r =
          n == null
            ? void 0
            : n.encs.find(function (e) {
                var t = e.e2eType;
                return t === o("WAWebBackendJobs.flow").CiphertextType.Msmsg;
              });
      if (!(n == null || r == null)) {
        var a = n.msgBotInfo,
          i = n.msgInfo,
          l = n.msgMeta;
        await o(
          "WAWebPostE2eMessageRecvMetric",
        ).postFailureE2eMessageRecvMetric({
          enc: r,
          from: o("WAWebMsgProcessingApiUtils").getFrom(i),
          msgBotInfo: a,
          msgInfo: i,
          msgMeta: l,
          e2eFailureReason: o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
            .MISSING_MESSAGE_SECRET,
        });
      }
    }
    async function f(e, t) {
      var n;
      try {
        n = await o("WAWap").decodeStanza(t, function (e) {
          return Promise.resolve(e);
        });
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "reprocessOrphanBotMsg: failed to decode stanza=",
                  "",
                ])),
              e,
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("bot-orphan-replay-decode-failed"),
          null
        );
      }
      var a;
      try {
        a = o("WAWebHandleMsgParser").incomingMsgParser.parse(n).success;
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "reprocessOrphanBotMsg: failed to parse stanza=",
                  "",
                ])),
              e,
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("bot-orphan-replay-parse-failed"),
          null
        );
      }
      return (
        a == null &&
          o("WALogger")
            .ERROR(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "reprocessOrphanBotMsg: parser returned no result for stanza=",
                  "",
                ])),
              e,
            )
            .sendLogs("bot-orphan-replay-parse-empty"),
        a
      );
    }
    function g(e) {
      return e ===
        o("WAWebHandleMsgTypes").E2EProcessResult.PARSE_VALIDATION_ERROR ||
        e === o("WAWebHandleMsgTypes").E2EProcessResult.APPDATA_MISMATCH ||
        e === o("WAWebHandleMsgTypes").E2EProcessResult.HSM_MISMATCH
        ? "unrecoverable"
        : "retryable";
    }
    ((l.reprocessOrphanBotMsg = p), (l.postPurgedOrphanBotMsgFailure = _));
  },
  98,
);
