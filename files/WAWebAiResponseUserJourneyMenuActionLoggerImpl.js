__d(
  "WAWebAiResponseUserJourneyMenuActionLoggerImpl",
  [
    "WAWebAiResponseUserJourneyFrontendLogger",
    "WAWebReactionsBEUtils",
    "WAWebWamEnumAiResponseActionTypes",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e) {
      var t = e.action,
        n = e.response;
      await o(
        "WAWebAiResponseUserJourneyFrontendLogger",
      ).aiResponseUserJourneyFrontendLogger.logAction({
        actionType: p(t),
        response: n,
      });
    }
    async function s(e) {
      var t = e.action,
        n = e.responses;
      await o(
        "WAWebAiResponseUserJourneyFrontendLogger",
      ).aiResponseUserJourneyFrontendLogger.logActions({
        actionType: p(t),
        responses: n,
      });
    }
    async function u(e) {
      var t = e.destinationChatIds,
        n = e.responses;
      await o(
        "WAWebAiResponseUserJourneyFrontendLogger",
      ).aiResponseUserJourneyFrontendLogger.logForwardSuccess({
        destinationChatIds: t,
        responses: n,
      });
    }
    async function c(e) {
      var t = e.responses;
      await o(
        "WAWebAiResponseUserJourneyFrontendLogger",
      ).aiResponseUserJourneyFrontendLogger.logActions({
        actionType: o("WAWebWamEnumAiResponseActionTypes")
          .AI_RESPONSE_ACTION_TYPES.DELETE_SUCCESS,
        responses: t,
      });
    }
    async function d(e) {
      var t = e.responses;
      await o(
        "WAWebAiResponseUserJourneyFrontendLogger",
      ).aiResponseUserJourneyFrontendLogger.logActions({
        actionType: o("WAWebWamEnumAiResponseActionTypes")
          .AI_RESPONSE_ACTION_TYPES.REPLY_SUCCESS,
        responses: t,
      });
    }
    async function m(t) {
      var n = t.emoji,
        r = t.response;
      n !== o("WAWebReactionsBEUtils").REVOKED_REACTION_TEXT &&
        (await e({ action: "react", response: r }));
    }
    function p(e) {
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
    ((l.logAiResponseMenuAction = e),
      (l.logAiResponseMenuActions = s),
      (l.logAiResponseForwardSuccess = u),
      (l.logAiResponseDeleteSuccess = c),
      (l.logAiResponseReplySuccess = d),
      (l.logAiResponseReaction = m));
  },
  98,
);
