__d(
  "WAWebReprocessOrphanBotMsg",
  [
    "WALogger",
    "WATimeUtils",
    "WAWap",
    "WAWebHandleMsgParser",
    "WAWebHandleMsgProcess",
    "WAWebHandleMsgTypes",
    "WAWebMessageInsertDeferredPlaceholder",
    "WAWebMsgProcessingDecryptApi",
    "WAWebProcessMsgInfoForLid",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m;
    async function p(t, n, a) {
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
      var i;
      try {
        i = await o("WAWap").decodeStanza(n, function (e) {
          return Promise.resolve(e);
        });
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "reprocessOrphanBotMsg: failed to decode stanza=",
                  "",
                ])),
              t,
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("bot-orphan-replay-decode-failed"),
          "unrecoverable"
        );
      }
      var l;
      try {
        l = o("WAWebHandleMsgParser").incomingMsgParser.parse(i).success;
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "reprocessOrphanBotMsg: failed to parse stanza=",
                  "",
                ])),
              t,
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("bot-orphan-replay-parse-failed"),
          "unrecoverable"
        );
      }
      if (l == null)
        return (
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "reprocessOrphanBotMsg: parser returned no result for stanza=",
                  "",
                ])),
              t,
            )
            .sendLogs("bot-orphan-replay-parse-empty"),
          "unrecoverable"
        );
      (delete l.msgInfo.offline,
        (l.msgInfo.clientReceivedTsMillis =
          a != null ? a : o("WATimeUtils").unixTimeMs()),
        await o("WAWebProcessMsgInfoForLid").maybeProcessMsgInfoForLid({
          entryPoint: "reprocess-orphan-bot-msg",
          msgInfo: l.msgInfo,
          msgMeta: l.msgMeta,
        }),
        await o(
          "WAWebMessageInsertDeferredPlaceholder",
        ).maybeRemoveDeferredPlaceholder(l.msgInfo));
      var p = await o("WAWebMsgProcessingDecryptApi").decryptE2EPayload(
          l,
          o("WAWebHandleMsgProcess").processDecryptedMessageProto,
        ),
        f = p.result;
      if (f !== o("WAWebHandleMsgTypes").E2EProcessResult.SUCCESS) {
        var g = _(f);
        return (
          g === "unrecoverable"
            ? o("WALogger")
                .ERROR(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "reprocessOrphanBotMsg: replay cannot succeed stanza=",
                      " result=",
                      "",
                    ])),
                  t,
                  String(f),
                )
                .sendLogs("bot-orphan-replay-unsuccessful")
            : o("WALogger")
                .WARN(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "reprocessOrphanBotMsg: replay did not succeed stanza=",
                      " result=",
                      "",
                    ])),
                  t,
                  String(f),
                )
                .sendLogs("bot-orphan-replay-retryable", { sampling: 0.01 }),
          g
        );
      }
      return "replayed";
    }
    function _(e) {
      return e ===
        o("WAWebHandleMsgTypes").E2EProcessResult.PARSE_VALIDATION_ERROR ||
        e === o("WAWebHandleMsgTypes").E2EProcessResult.HSM_MISMATCH
        ? "unrecoverable"
        : "retryable";
    }
    l.reprocessOrphanBotMsg = p;
  },
  98,
);
