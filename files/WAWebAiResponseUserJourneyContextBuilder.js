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
        u =
          o("WAWebUserPrefsBot").getOrCreateMetaAiSessionId("response_journey"),
        c = p(l, t),
        f = await Promise.all([
          c,
          c.then(function (e) {
            return _(l, e, t);
          }),
          m(l.id.remote, a, t),
          g(l, t),
          i.length === 1
            ? y({
                failure: "hash message key",
                logReason: "ai-response-user-journey-message-key-hash-failed",
                lookup: function () {
                  return t.hashMessageId(l.id.id);
                },
              })
            : Promise.resolve(null),
        ]),
        h = f[0],
        C = f[1],
        b = f[2],
        v = f[3],
        S = f[4],
        R =
          h == null || (n = h.botMetricsMetadata) == null
            ? void 0
            : n.destinationEntryPoint,
        L = R != null ? R : s;
      return {
        actionType: r,
        aiSessionId: u,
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
        responses: i.map(d),
      };
    }
    async function u(e, t, n) {
      return {
        destinationGroupSize: await h(e, n),
        destinationThreadType: c(e)
          ? o("WAWebAiResponseUserJourneyMsgUtils").getAiResponseChatThreadType(
              e,
              t,
            )
          : null,
      };
    }
    function c(e) {
      return !e.isNewsletter() && !e.isStatus() && !e.isBroadcast();
    }
    function d(e) {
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
    async function m(e, t, n) {
      if (t == null)
        return o(
          "WAWebMetaAiConversationIdentity",
        ).getMetaAiConversationIdentity(null);
      var r = await y({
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
    function p(e, t) {
      return y({
        failure: "hydrate prompt",
        logReason: "ai-response-user-journey-prompt-hydration-failed",
        lookup: function () {
          return f(e, t);
        },
      });
    }
    function _(e, t, n) {
      var r,
        a =
          (r = o("WAWebThreadMsgUtils").getMsgAiThread(e)) != null
            ? r
            : t != null
              ? o("WAWebThreadMsgUtils").getMsgAiThread(t)
              : null;
      return a == null
        ? Promise.resolve(null)
        : y({
            failure: "hash thread ID",
            logReason: "ai-response-user-journey-thread-hash-failed",
            lookup: function () {
              return n.hashThreadId(a);
            },
          });
    }
    async function f(e, t) {
      var n = o("WAWebBotUtils").getBotPromptMsgKey(e);
      if (n == null) return null;
      var r = await t.getMessageByKey(n);
      if (r != null) return r;
      var a = o("WAWebLidMigrationUtils").getAlternateMsgKey(n);
      if (a == null) return null;
      var i = await t.getMessageByKey(a);
      return i;
    }
    function g(e, t) {
      return h(e.id.remote, t);
    }
    async function h(e, t) {
      if (!e.isGroup()) return null;
      var n = o("WAWebWidFactory").asGroupWidOrThrow(e),
        a = await y({
          failure: "get group size",
          logReason: "ai-response-user-journey-group-size-failed",
          lookup: function () {
            return t.getGroupParticipantCount(n);
          },
        });
      return a != null && a > 0
        ? r("WAWebWamNumberToClientGroupSizeBucket")(a)
        : null;
    }
    async function y(t) {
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
    ((l.buildAiResponseJourneyContext = s),
      (l.buildAiResponseJourneyDestination = u));
  },
  98,
);
