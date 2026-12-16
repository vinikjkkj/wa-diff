__d(
  "MAIBAHostSendLoggerContext",
  ["err", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (e || (e = o("react"))).createContext,
      u = [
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
      c = s(null);
    function d(e, t) {
      var n = null,
        o = function (r, o) {
          (o === void 0 && (o = {}),
            n != null &&
              t(babelHelpers.extends({}, n, { fields: o, type: r })));
        };
      return babelHelpers.extends({}, e, {
        logBeforeCommitMutation: function (n) {
          (e.logBeforeCommitMutation(n), o("before_commit"));
        },
        logCompleteResponseReceived: function (n, r) {
          (e.logCompleteResponseReceived(n, r),
            o("complete_response_received"));
        },
        logFirstMutationResponse: function (n) {
          (e.logFirstMutationResponse(n), o("first_response"));
        },
        logGetClientContextEnd: function (n, r) {
          (e.logGetClientContextEnd(n, r),
            o("client_context_end", { fallback_reason: r != null ? r : null }));
        },
        logGetClientContextStart: function (n) {
          (e.logGetClientContextStart(n), o("client_context_start"));
        },
        logMutationCancelled: function (n) {
          (e.logMutationCancelled(n), o("mutation_cancelled"));
        },
        logMutationComplete: function (n, r, a, i) {
          (e.logMutationComplete(n, r, a, i),
            o("mutation_complete", {
              outcome: r != null ? r : "SUCCESS",
              reason: a != null ? a : null,
              wait_for_display: i === !0,
            }));
        },
        logMutationError: function (n, a) {
          var t = r("err")("");
          ((t.name = n.name),
            e.logMutationError(t, a),
            o("mutation_error", { error_name: n.name }));
        },
        logSendMessageStart: function (r) {
          var t,
            a,
            i,
            l,
            s,
            u,
            c,
            d = e.logSendMessageStart(r);
          return (
            (n = {
              externalConversationId: r.externalConversationId,
              offlineThreadingId: r.offlineThreadingId,
            }),
            o("send_started", {
              contains_attachment: r.containsAttachment,
              contains_quote: r.quoteData != null,
              entrypoint: r.entrypoint != null ? r.entrypoint : null,
              is_sent_from_out_of_chat: r.isSentFromOutOfChat,
              is_v3_flow: r.isV3Flow === !0,
              message_length: r.message.length,
              message_type: (t = r.messageType) != null ? t : null,
              originating_mid_chat_prompt_bot_response_id:
                (a = r.originatingMidChatPromptBotResponseId) != null
                  ? a
                  : null,
              prompt_id: (i = r.promptId) != null ? i : null,
              prompt_index: (l = r.promptIndex) != null ? l : null,
              prompt_source: (s = r.promptSource) != null ? s : null,
              quote_from_page:
                ((u = r.quoteData) == null ? void 0 : u.source) === "FROM_PAGE",
              send_message_version:
                (c = r.sendMessageVersion) != null ? c : null,
            }),
            d
          );
        },
        logV3MutationAck: function (n) {
          (e.logV3MutationAck(n), o("v3_ack"));
        },
      });
    }
    ((l.MAIBA_HOST_SEND_EVENT_TYPES = u),
      (l.MAIBAHostSendLoggerContext = c),
      (l.withMAIBAHostSendLogger = d));
  },
  98,
);
