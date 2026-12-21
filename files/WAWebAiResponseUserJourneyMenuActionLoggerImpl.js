__d(
  "WAWebAiResponseUserJourneyMenuActionLoggerImpl",
  [
    "WALogger",
    "WAWebAiResponseUserJourneyFrontendLogger",
    "WAWebReactionsBEUtils",
    "WAWebWamEnumAiResponseActionTypes",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    async function s(e) {
      var t = e.action,
        n = e.response;
      await o(
        "WAWebAiResponseUserJourneyFrontendLogger",
      ).aiResponseUserJourneyFrontendLogger.logAction({
        actionType: h(t),
        response: n,
      });
    }
    async function u(e) {
      var t = e.action,
        n = e.responses;
      await o(
        "WAWebAiResponseUserJourneyFrontendLogger",
      ).aiResponseUserJourneyFrontendLogger.logActions({
        actionType: h(t),
        responses: n,
      });
    }
    async function c(e) {
      var t = e.destinationChatIds,
        n = e.responses;
      await o(
        "WAWebAiResponseUserJourneyFrontendLogger",
      ).aiResponseUserJourneyFrontendLogger.logForwardSuccess({
        destinationChatIds: t,
        responses: n,
      });
    }
    async function d(e) {
      var t = e.responses;
      await o(
        "WAWebAiResponseUserJourneyFrontendLogger",
      ).aiResponseUserJourneyFrontendLogger.logActions({
        actionType: o("WAWebWamEnumAiResponseActionTypes")
          .AI_RESPONSE_ACTION_TYPES.DELETE_SUCCESS,
        responses: t,
      });
    }
    async function m(e) {
      var t = e.responses;
      await o(
        "WAWebAiResponseUserJourneyFrontendLogger",
      ).aiResponseUserJourneyFrontendLogger.logActions({
        actionType: o("WAWebWamEnumAiResponseActionTypes")
          .AI_RESPONSE_ACTION_TYPES.REPLY_SUCCESS,
        responses: await Promise.all(t.map(f)),
      });
    }
    async function p(e) {
      var t = e.response;
      await o(
        "WAWebAiResponseUserJourneyFrontendLogger",
      ).aiResponseUserJourneyFrontendLogger.logAction({
        actionType: o("WAWebWamEnumAiResponseActionTypes")
          .AI_RESPONSE_ACTION_TYPES.RESPONSE_VIEWED,
        response: t,
      });
    }
    async function _(e) {
      var t = e.emoji,
        n = e.response;
      t !== o("WAWebReactionsBEUtils").REVOKED_REACTION_TEXT &&
        (await s({ action: "react", response: n }));
    }
    async function f(e) {
      var t = await o("WAWebAiResponseUserJourneyFrontendLogger")
        .getMessageByKey(e.id)
        .catch(g);
      return t != null ? t : e;
    }
    function g(t) {
      return (
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[ai response user journey] failed to look up a quoted response",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("ai-response-reply-quote-lookup-failed"),
        null
      );
    }
    function h(e) {
      return e === "askMetaAi"
        ? o("WAWebWamEnumAiResponseActionTypes").AI_RESPONSE_ACTION_TYPES
            .TAP_ASK_META_AI
        : e === "copy"
          ? o("WAWebWamEnumAiResponseActionTypes").AI_RESPONSE_ACTION_TYPES
              .TAP_TO_COPY
          : e === "copySelected"
            ? o("WAWebWamEnumAiResponseActionTypes").AI_RESPONSE_ACTION_TYPES
                .PARTIAL_SELECT_COPY
            : e === "delete"
              ? o("WAWebWamEnumAiResponseActionTypes").AI_RESPONSE_ACTION_TYPES
                  .TAP_TO_DELETE
              : e === "forward"
                ? o("WAWebWamEnumAiResponseActionTypes")
                    .AI_RESPONSE_ACTION_TYPES.TAP_TO_FORWARD
                : e === "pin"
                  ? o("WAWebWamEnumAiResponseActionTypes")
                      .AI_RESPONSE_ACTION_TYPES.TAP_TO_PIN
                  : e === "react"
                    ? o("WAWebWamEnumAiResponseActionTypes")
                        .AI_RESPONSE_ACTION_TYPES.TAP_TO_REACT
                    : e === "reply"
                      ? o("WAWebWamEnumAiResponseActionTypes")
                          .AI_RESPONSE_ACTION_TYPES.TAP_TO_REPLY
                      : e === "star"
                        ? o("WAWebWamEnumAiResponseActionTypes")
                            .AI_RESPONSE_ACTION_TYPES.TAP_TO_STAR
                        : (function () {
                            throw Error(
                              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                e,
                            );
                          })();
    }
    ((l.logAiResponseMenuAction = s),
      (l.logAiResponseMenuActions = u),
      (l.logAiResponseForwardSuccess = c),
      (l.logAiResponseDeleteSuccess = d),
      (l.logAiResponseReplySuccess = m),
      (l.logAiResponseViewed = p),
      (l.logAiResponseReaction = _));
  },
  98,
);
