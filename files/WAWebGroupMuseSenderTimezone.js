__d(
  "WAWebGroupMuseSenderTimezone",
  [
    "WALogger",
    "WAWebBotGroupGatingUtils",
    "WAWebBotProduct",
    "WAWebProtobufsE2E.pb",
    "WAWebSchemaBotProfile",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(e, t) {
      var n;
      if (
        t.length === 0 ||
        !t.every(function (e) {
          return e.isBot();
        }) ||
        u(e) ||
        !o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled() ||
        !o("WAWebBotGroupGatingUtils").isGroupAgentSenderTimezoneEnabled() ||
        !(await c(t))
      )
        return e;
      var r = d();
      return r == null
        ? e
        : babelHelpers.extends({}, e, {
            messageContextInfo: babelHelpers.extends({}, e.messageContextInfo, {
              botMetadata: babelHelpers.extends(
                {},
                (n = e.messageContextInfo) == null ? void 0 : n.botMetadata,
                { timezone: r },
              ),
            }),
          });
    }
    function u(e) {
      var t;
      return (
        ((t = e.protocolMessage) == null ? void 0 : t.type) ===
          o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type.REVOKE ||
        e.reactionMessage != null ||
        e.encReactionMessage != null ||
        e.messageHistoryBundle != null
      );
    }
    async function c(t) {
      try {
        var n = await o("WAWebSchemaBotProfile")
          .getBotProfileTable()
          .bulkGet(
            t.map(function (e) {
              return e.toString();
            }),
          );
        return n.every(function (e) {
          return (
            o("WAWebBotProduct").ungatedBotProductFromServerValue(
              e == null ? void 0 : e.product,
            ) === o("WAWebBotProduct").BotProduct.GROUP_MUSE
          );
        });
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-muse-sender-timezone] bot profile read failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("group-muse-sender-timezone-profile-read-failed"),
          !1
        );
      }
    }
    function d() {
      var e = Intl.DateTimeFormat().resolvedOptions(),
        t = e.timeZone;
      return t != null && t !== "" ? t : null;
    }
    l.addGroupMuseSenderTimezone = s;
  },
  98,
);
