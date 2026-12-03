__d(
  "WAWebWasaRootSecretOrphanReplay",
  [
    "WALogger",
    "WAWebBotGating",
    "WAWebDBReplayParkedOrphans",
    "WAWebGetMessageCache",
    "WAWebMessageAddOnType",
    "WAWebWasaRootSecretDb",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t, n) {
      u(t, n).catch(function (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "WASA buffered message replay failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("wasa-root-secret-orphan-replay-failed");
      });
    }
    async function u(e, t) {
      (await o("WAWebGetMessageCache").getMessageCache().checkpointQueueWait(),
        await o("WAWebDBReplayParkedOrphans").replayParkedOrphans({
          parents: t,
          getKey: function (n) {
            return o("WAWebWasaRootSecretDb").getWasaRootSecretMsgKeyForId(
              e,
              n,
            );
          },
          isWaitingOrphan: function (t) {
            return (
              t.type === o("WAWebMessageAddOnType").MessageAddOnType.BotMsmsg
            );
          },
          shouldReplay: o("WAWebBotGating").isBotOrphanMsgEnabled,
          getReplayableParent: function (t, n) {
            return (n == null ? void 0 : n.messageSecret) != null ? n : null;
          },
          sendLogsReason: "wasa-root-secret-orphan-replay-failed",
        }));
    }
    l.scheduleWasaRootSecretOrphanReplay = s;
  },
  98,
);
