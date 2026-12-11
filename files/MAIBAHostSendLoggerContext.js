__d(
  "MAIBAHostSendLoggerContext",
  ["react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e.createContext,
      c = [
        "before_commit",
        "client_context_end",
        "client_context_start",
        "complete_response_received",
        "first_response",
        "mutation_cancelled",
        "mutation_complete",
        "mutation_error",
        "send_started",
        "v3_ack",
      ],
      d = u(null);
    function m(e, t) {
      var n = null,
        r = function (r, o) {
          (o === void 0 && (o = {}),
            n != null &&
              t(babelHelpers.extends({}, n, { fields: o, type: r })));
        };
      return babelHelpers.extends({}, e, {
        logBeforeCommitMutation: function (n) {
          (e.logBeforeCommitMutation(n), r("before_commit"));
        },
        logCompleteResponseReceived: function (n, o) {
          (e.logCompleteResponseReceived(n, o),
            r("complete_response_received"));
        },
        logFirstMutationResponse: function (n) {
          (e.logFirstMutationResponse(n), r("first_response"));
        },
        logGetClientContextEnd: function (n, o) {
          (e.logGetClientContextEnd(n, o),
            r("client_context_end", { fallback_reason: o != null ? o : null }));
        },
        logGetClientContextStart: function (n) {
          (e.logGetClientContextStart(n), r("client_context_start"));
        },
        logMutationCancelled: function (n) {
          (e.logMutationCancelled(n), r("mutation_cancelled"));
        },
        logMutationComplete: function (n, o, a, i) {
          (e.logMutationComplete(n, o, a, i),
            r("mutation_complete", {
              outcome: o != null ? o : "SUCCESS",
              reason: a != null ? a : null,
              wait_for_display: i === !0,
            }));
        },
        logMutationError: function (n, o) {
          (e.logMutationError(n, o),
            r("mutation_error", {
              error_message: n.message,
              error_name: n.name,
            }));
        },
        logSendMessageStart: function (o) {
          var t,
            a,
            i,
            l,
            s,
            u,
            c,
            d = e.logSendMessageStart(o);
          return (
            (n = {
              externalConversationId: o.externalConversationId,
              offlineThreadingId: o.offlineThreadingId,
            }),
            r("send_started", {
              contains_attachment: o.containsAttachment,
              contains_quote: o.quoteData != null,
              entrypoint: o.entrypoint != null ? o.entrypoint : null,
              is_sent_from_out_of_chat: o.isSentFromOutOfChat,
              is_v3_flow: o.isV3Flow === !0,
              message_length: o.message.length,
              message_type: (t = o.messageType) != null ? t : null,
              originating_mid_chat_prompt_bot_response_id:
                (a = o.originatingMidChatPromptBotResponseId) != null
                  ? a
                  : null,
              prompt_id: (i = o.promptId) != null ? i : null,
              prompt_index: (l = o.promptIndex) != null ? l : null,
              prompt_source: (s = o.promptSource) != null ? s : null,
              quote_from_page:
                ((u = o.quoteData) == null ? void 0 : u.source) === "FROM_PAGE",
              send_message_version:
                (c = o.sendMessageVersion) != null ? c : null,
            }),
            d
          );
        },
        logV3MutationAck: function (n) {
          (e.logV3MutationAck(n), r("v3_ack"));
        },
      });
    }
    ((l.MAIBA_HOST_SEND_EVENT_TYPES = c),
      (l.MAIBAHostSendLoggerContext = d),
      (l.withMAIBAHostSendLogger = m));
  },
  98,
);
