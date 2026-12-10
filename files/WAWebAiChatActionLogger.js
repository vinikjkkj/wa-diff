__d(
  "WAWebAiChatActionLogger",
  [
    "Promise",
    "WAWebBizAiAgentGating",
    "WAWebMetaAiChatActionLogger",
    "WAWebWamChatActionEventsLogger",
    "WAWebWamEnumChatActionChatType",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e, t, n) {
      if (n != null) {
        var r = c(e);
        if (r != null) {
          if (r === "BIZ_AI") {
            o("WAWebWamChatActionEventsLogger").logChatActionEvent({
              chatActionChatType: o("WAWebWamEnumChatActionChatType")
                .CHAT_ACTION_CHAT_TYPE.BIZ_AI,
              chatActionEntryPoint: n.chatActionEntryPoint,
              chatActionType: t,
            });
            return;
          }
          o("WAWebMetaAiChatActionLogger").logConfirmedMetaAiChatListAction(
            e,
            r,
            t,
            n,
          );
        }
      }
    }
    function u(t) {
      var r = c(t);
      return r == null
        ? {
            resolve: function () {
              return (e || (e = n("Promise"))).resolve({});
            },
          }
        : r === "BIZ_AI"
          ? {
              resolve: function () {
                return (e || (e = n("Promise"))).resolve({
                  chatActionChatType: o("WAWebWamEnumChatActionChatType")
                    .CHAT_ACTION_CHAT_TYPE.BIZ_AI,
                });
              },
            }
          : o(
              "WAWebMetaAiChatActionLogger",
            ).captureConfirmedMetaAiChatActionFields(t, r);
    }
    function c(e) {
      return e.isAiHub()
        ? o("WAWebBizAiAgentGating").isBizAiHubChatTypeLoggingEnabled()
          ? "BIZ_AI"
          : null
        : o("WAWebMetaAiChatActionLogger").resolveMetaAiChatActionChatType(e);
    }
    ((l.logAiChatListAction = s), (l.captureAiChatActionFields = u));
  },
  98,
);
