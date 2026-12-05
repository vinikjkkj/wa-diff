__d(
  "WAWebPollsParsePollCreationMessageProto",
  [
    "WALongInt",
    "WAWebIsPhotoPollReceiverEnabled",
    "WAWebMessageSecretErrorsWamEvent",
    "WAWebMsgType",
    "WAWebNewsletterIsNewsletterMsg",
    "WAWebNewsletterQuizOptionShuffler",
    "WAWebPollCreationUtils",
    "WAWebPollOptionHashUtils",
    "WAWebPollsGatingUtils",
    "WAWebPollsValidationError",
    "WAWebWamEnumE2eFailureReason",
    "WAWebWamEnumMessageSecretAllowedType",
    "WAWebWamEnumMessageSecretErrorType",
    "compactMap",
    "isStringNullOrEmpty",
    "justknobx",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t,
        n,
        a,
        i,
        l,
        s = e.baseMessage,
        u = e.messageProtobuf,
        c = e.msgContext,
        d = u.pollCreationMessage,
        m = u.pollCreationMessageV2,
        p = u.pollCreationMessageV3,
        _ = u.pollCreationMessageV5,
        f = u.pollCreationMessageV6,
        g =
          (t = (n = (a = d != null ? d : m) != null ? a : p) != null ? n : _) !=
          null
            ? t
            : f,
        h = r("WAWebNewsletterIsNewsletterMsg")(s),
        y = !h;
      if (g == null) return null;
      var C = g.contextInfo,
        b = g.correctAnswer,
        v = g.name,
        S = g.options,
        R = g.selectableOptionsCount,
        L = g.shuffleOptions,
        E = o("WAWebPollCreationUtils").getPollContentTypeFromE2EValue(
          g.pollContentType,
        ),
        k = o("WAWebPollCreationUtils").getPollTypeFromE2EValue(g.pollType),
        I = E === o("WAWebPollCreationUtils").PollContentType.IMAGE,
        T = o("WALongInt").maybeNumber(g.endTime),
        D = g.hideParticipantName != null,
        x = g.allowAddOption != null,
        $ = T != null || D || x;
      if ($) {
        var P =
            T != null &&
            !o("WAWebPollsGatingUtils").isPollEndTimeReceivingEnabled(),
          N =
            D && !o("WAWebPollsGatingUtils").isPollHideVotersReceivingEnabled(),
          M =
            x && !o("WAWebPollsGatingUtils").isPollAddOptionReceivingEnabled();
        if (P || N || M)
          return {
            msgData: babelHelpers.extends({}, s, {
              type: o("WAWebMsgType").MSG_TYPE.UNKNOWN,
              kind: o("WAWebMsgType").MsgKind.Unknown,
              futureproofType: o("WAWebMsgType").MSG_TYPE.POLL_CREATION,
            }),
            contextInfo: C,
          };
      }
      if (
        I &&
        !o("WAWebIsPhotoPollReceiverEnabled").isPhotoPollReceiverEnabled(s)
      )
        return {
          msgData: babelHelpers.extends({}, s, {
            type: o("WAWebMsgType").MSG_TYPE.UNKNOWN,
            kind: o("WAWebMsgType").MsgKind.Unknown,
            futureproofType: o("WAWebMsgType").MSG_TYPE.POLL_CREATION,
          }),
          contextInfo: C,
        };
      if (v == null)
        throw new (o("WAWebPollsValidationError").PollCreationValidationError)(
          o("WAWebPollsValidationError").PollCreationValidationErrorCode
            .MISSING_NAME,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      if (
        v.length === 0 ||
        v.length >
          o("WAWebPollsGatingUtils").MAX_POLL_NAME_LENGTH_FOR_INCOMING_MESSAGES
      )
        throw new (o("WAWebPollsValidationError").PollCreationValidationError)(
          o("WAWebPollsValidationError").PollCreationValidationErrorCode
            .INVALID_NAME,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      if (c === "quoted" || c === "history_quoted") {
        var w = babelHelpers.extends({}, s, {
          type: o("WAWebMsgType").MSG_TYPE.POLL_CREATION,
          kind: o("WAWebMsgType").MsgKind.PollCreation,
          pollName: v,
          pollOptions: null,
          pollSelectableOptionsCount: null,
          pollContentType: E,
          pollType: k,
        });
        return { msgData: w, contextInfo: C };
      }
      var A =
        (i = (l = u.messageContextInfo) == null ? void 0 : l.messageSecret) !=
        null
          ? i
          : c === "history" && r("justknobx")._("7525")
            ? s.messageSecret
            : null;
      if (y && A == null)
        throw (
          new (o(
            "WAWebMessageSecretErrorsWamEvent",
          ).MessageSecretErrorsWamEvent)({
            messageSecretAllowedList: o("WAWebWamEnumMessageSecretAllowedType")
              .MESSAGE_SECRET_ALLOWED_TYPE.MESSAGE_POLL,
            messageSecretError: o("WAWebWamEnumMessageSecretErrorType")
              .MESSAGE_SECRET_ERROR_TYPE.MISSING_MESSAGE_SECRET,
          }).commit(),
          new (o("WAWebPollsValidationError").PollCreationValidationError)(
            o("WAWebPollsValidationError").PollCreationValidationErrorCode
              .MISSING_MESSAGE_SECRET,
            o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
              .MISSING_MESSAGE_SECRET,
          )
        );
      if (y && (A == null ? void 0 : A.byteLength) !== 32)
        throw (
          new (o(
            "WAWebMessageSecretErrorsWamEvent",
          ).MessageSecretErrorsWamEvent)({
            messageSecretAllowedList: o("WAWebWamEnumMessageSecretAllowedType")
              .MESSAGE_SECRET_ALLOWED_TYPE.MESSAGE_POLL,
            messageSecretError: o("WAWebWamEnumMessageSecretErrorType")
              .MESSAGE_SECRET_ERROR_TYPE.WRONG_LENGTH,
          }).commit(),
          new (o("WAWebPollsValidationError").PollCreationValidationError)(
            o("WAWebPollsValidationError").PollCreationValidationErrorCode
              .INVALID_MESSAGE_SECRET,
            o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
              .MESSAGE_SECRET_INVALID,
          )
        );
      if (S.length === 0)
        throw new (o("WAWebPollsValidationError").PollCreationValidationError)(
          o("WAWebPollsValidationError").PollCreationValidationErrorCode
            .MISSING_OPTIONS,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      if (R == null)
        throw new (o("WAWebPollsValidationError").PollCreationValidationError)(
          o("WAWebPollsValidationError").PollCreationValidationErrorCode
            .MISSING_SELECTABLE_OPTIONS_COUNT,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      var F = new Set(),
        O = new Set(),
        B,
        W = o("WAWebNewsletterQuizOptionShuffler").applyViewerQuizOptionOrder(
          S.map(function (e, t) {
            return { option: e, authoredIndex: t };
          }),
          {
            isFromMe: s.id.fromMe,
            isNewsletter: h,
            isQuiz: k === o("WAWebPollCreationUtils").PollType.QUIZ,
            shuffleOptions: L,
            stanzaId: s.id.id,
          },
        ),
        q = r("compactMap")(W, function (e) {
          var t = e.authoredIndex,
            n = e.option,
            a = n.optionHash,
            i = n.optionName;
          if (
            i == null ||
            i.length === 0 ||
            i.length >
              o("WAWebPollsGatingUtils")
                .MAX_POLL_OPTION_LENGTH_FOR_INCOMING_MESSAGES
          )
            throw new (o(
              "WAWebPollsValidationError",
            ).PollCreationValidationError)(
              o("WAWebPollsValidationError").PollCreationValidationErrorCode
                .INVALID_OPTION,
              o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
                .INVALID_MESSAGE,
            );
          if (F.has(i))
            throw new (o(
              "WAWebPollsValidationError",
            ).PollCreationValidationError)(
              o("WAWebPollsValidationError").PollCreationValidationErrorCode
                .DUPLICATE_OPTIONS,
              o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
                .INVALID_MESSAGE,
            );
          if (I) {
            if (r("isStringNullOrEmpty")(a))
              throw new (o(
                "WAWebPollsValidationError",
              ).PollCreationValidationError)(
                o("WAWebPollsValidationError").PollCreationValidationErrorCode
                  .INVALID_OPTION,
                o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
                  .INVALID_MESSAGE,
              );
            if (O.has(a))
              throw new (o(
                "WAWebPollsValidationError",
              ).PollCreationValidationError)(
                o("WAWebPollsValidationError").PollCreationValidationErrorCode
                  .DUPLICATE_OPTIONS,
                o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
                  .INVALID_MESSAGE,
              );
            O.add(a);
          }
          var l = F.size;
          (F.add(i), (b == null ? void 0 : b.optionName) === i && (B = l));
          var s = L != null ? { authoredIndex: t } : null;
          return I
            ? babelHelpers.extends(
                {
                  name: i,
                  hash: o(
                    "WAWebPollOptionHashUtils",
                  ).createOptionHashHexFromString(r("nullthrows")(a)),
                  localId: l,
                },
                s,
              )
            : babelHelpers.extends({ name: i, localId: l }, s);
        });
      if (
        q.length < 2 ||
        q.length > o("WAWebPollsGatingUtils").getMaxPollOptionCount()
      )
        throw new (o("WAWebPollsValidationError").PollCreationValidationError)(
          o("WAWebPollsValidationError").PollCreationValidationErrorCode
            .INVALID_OPTIONS_COUNT,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      if (R < 0 || R > q.length)
        throw new (o("WAWebPollsValidationError").PollCreationValidationError)(
          o("WAWebPollsValidationError").PollCreationValidationErrorCode
            .INVALID_SELECTABLE_OPTIONS_COUNT,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      var U = babelHelpers.extends({}, s, {
        type: o("WAWebMsgType").MSG_TYPE.POLL_CREATION,
        kind: o("WAWebMsgType").MsgKind.PollCreation,
        pollName: v,
        pollOptions: q,
        pollSelectableOptionsCount: R,
        pollContentType: E,
        pollType: k,
        correctOptionIndex: B,
        pollEndTime: T,
        pollHideVoterNames: g.hideParticipantName,
        pollAllowAddOption: g.allowAddOption,
        pollShuffleOptions: L,
      });
      return { msgData: U, contextInfo: C };
    }
    l.default = e;
  },
  98,
);
