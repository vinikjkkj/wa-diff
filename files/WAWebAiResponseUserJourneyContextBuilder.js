__d(
  "WAWebAiResponseUserJourneyContextBuilder",
  [
    "WALogger",
    "WAWebAiResponseUserJourneyMsgUtils",
    "WAWebBotJourneyLogger",
    "WAWebBotLoggingUtils",
    "WAWebBotUtils",
    "WAWebLidMigrationUtils",
    "WAWebMetaAiConversationIdentity",
    "WAWebMsgGetters",
    "WAWebThreadMsgUtils",
    "WAWebUserPrefsBot",
    "WAWebWamMsgUtils",
    "WAWebWamNumberToClientGroupSizeBucket",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(e, t) {
      var n,
        r = e.actionType,
        a = e.chatType,
        i = e.responses,
        l = i.at(0);
      if (l == null) return null;
      var s = o(
          "WAWebBotJourneyLogger",
        ).BotJourneyLogger.getLastBotMetricsEntryPoint(l.id.remote),
        p =
          o("WAWebUserPrefsBot").getOrCreateMetaAiSessionId("response_journey"),
        g = d(l, t),
        h = await Promise.all([
          g,
          g.then(function (e) {
            return m(l, e, t);
          }),
          c(l.id.remote, a, t),
          _(l, t),
          i.length === 1
            ? f({
                failure: "hash message key",
                logReason: "ai-response-user-journey-message-key-hash-failed",
                lookup: function () {
                  return t.hashMessageId(l.id.id);
                },
              })
            : Promise.resolve(null),
        ]),
        y = h[0],
        C = h[1],
        b = h[2],
        v = h[3],
        S = h[4],
        R =
          y == null || (n = y.botMetricsMetadata) == null
            ? void 0
            : n.destinationEntryPoint,
        L = R != null ? R : s;
      return {
        actionType: r,
        aiSessionId: p,
        botEntryPointOrigin:
          R != null
            ? o("WAWebBotLoggingUtils").getBotOriginFromBotMetricsEntryPoint(R)
            : null,
        conversationThreadId: b.conversationThreadId,
        currentGroupSize: v,
        currentThreadType: o(
          "WAWebAiResponseUserJourneyMsgUtils",
        ).getAiResponseThreadType(l, a),
        isCanonicalThread: b.isCanonicalThread,
        messageKeyHash: S,
        metaAiConversationThreadId: C,
        rawBotEntryPoint:
          L != null
            ? o("WAWebBotLoggingUtils").getBotOriginFromBotMetricsEntryPoint(L)
            : null,
        responses: i.map(u),
      };
    }
    function u(e) {
      return {
        botResponseId: o("WAWebAiResponseUserJourneyMsgUtils").getBotResponseId(
          e,
        ),
        forwardScore: o("WAWebMsgGetters").getNumTimesForwarded(e),
        mediaType: o("WAWebWamMsgUtils").getWamMediaType(e),
        responseType: o(
          "WAWebAiResponseUserJourneyMsgUtils",
        ).getBotMessageResponseType(e),
      };
    }
    async function c(e, t, n) {
      if (t == null)
        return o(
          "WAWebMetaAiConversationIdentity",
        ).getMetaAiConversationIdentity(null);
      var r = await f({
        failure: "resolve conversation identity",
        logReason: "ai-response-user-journey-conversation-identity-failed",
        lookup: function () {
          return n.getConversationThreadId(e, t);
        },
      });
      return o("WAWebMetaAiConversationIdentity").getMetaAiConversationIdentity(
        { chatType: t, conversationThreadId: r },
      );
    }
    function d(e, t) {
      return f({
        failure: "hydrate prompt",
        logReason: "ai-response-user-journey-prompt-hydration-failed",
        lookup: function () {
          return p(e, t);
        },
      });
    }
    function m(e, t, n) {
      var r,
        a =
          (r = o("WAWebThreadMsgUtils").getMsgAiThread(e)) != null
            ? r
            : t != null
              ? o("WAWebThreadMsgUtils").getMsgAiThread(t)
              : null;
      return a == null
        ? Promise.resolve(null)
        : f({
            failure: "hash thread ID",
            logReason: "ai-response-user-journey-thread-hash-failed",
            lookup: function () {
              return n.hashThreadId(a);
            },
          });
    }
    async function p(e, t) {
      var n = o("WAWebBotUtils").getBotPromptMsgKey(e);
      if (n == null) return null;
      var r = await t.getMessageByKey(n);
      if (r != null) return r;
      var a = o("WAWebLidMigrationUtils").getAlternateMsgKey(n);
      if (a == null) return null;
      var i = await t.getMessageByKey(a);
      return i;
    }
    async function _(e, t) {
      var n = e.id.remote;
      if (!n.isGroup()) return null;
      var a = o("WAWebWidFactory").asGroupWidOrThrow(n),
        i = await f({
          failure: "get group size",
          logReason: "ai-response-user-journey-group-size-failed",
          lookup: function () {
            return t.getGroupParticipantCount(a);
          },
        });
      return i != null && i > 0
        ? r("WAWebWamNumberToClientGroupSizeBucket")(i)
        : null;
    }
    async function f(t) {
      var n = t.failure,
        a = t.logReason,
        i = t.lookup;
      try {
        var l = await i();
        return l;
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[ai response user journey] failed to ",
                  "",
                ])),
              n,
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs(a),
          null
        );
      }
    }
    l.buildAiResponseJourneyContext = s;
  },
  98,
);
