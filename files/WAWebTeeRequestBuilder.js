__d(
  "WAWebTeeRequestBuilder",
  ["WAWebProtobufsAITee.pb"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return {
        identifier: crypto.randomUUID(),
        locale: navigator.language,
        timezoneOffsetHour: Math.round(-(new Date().getTimezoneOffset() / 60)),
        timestampSeconds: Math.floor(Date.now() / 1e3),
        clientSurface: o("WAWebProtobufsAITee.pb").TEEClientSurface
          .TEE_CLIENT_WA,
        requestFormatVersion: 2,
      };
    }
    function s(t, n, r) {
      return {
        commonMetadata: e(),
        summaryRequest: { messages: t, addAttribution: n, configOverrides: r },
      };
    }
    function u(t, n, r, o) {
      return {
        commonMetadata: e(),
        wwaiRequest: {
          text: t,
          tone: n,
          numSuggestions: r != null ? r : 3,
          conversationContext: o,
        },
      };
    }
    function c(t, n, r, o, a) {
      return {
        commonMetadata: e(),
        chatParticipationRequest: {
          teeChatRequest: {
            message: t,
            conversationHistory: n,
            additionalContext:
              r != null ? { conversationContext: [r] } : void 0,
            configOverrides: o,
            aiPersonaMetadata: a,
          },
        },
      };
    }
    ((l.buildSummaryRequest = s),
      (l.buildWriteWithAIRequest = u),
      (l.buildSideChatRequest = c));
  },
  98,
);
