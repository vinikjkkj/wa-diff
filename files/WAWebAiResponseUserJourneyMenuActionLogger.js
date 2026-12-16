__d(
  "WAWebAiResponseUserJourneyMenuActionLogger",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebBotBaseGating",
    "WAWebMsgGetters",
    "WAWebSendReactionsTrayConstants",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("JSResourceForInteraction")(
        "WAWebAiResponseUserJourneyMenuActionLoggerImpl",
      ).__setRef("WAWebAiResponseUserJourneyMenuActionLogger");
    function u(e, t) {
      p([t], function (n) {
        return n.logAiResponseMenuAction({ action: e, response: t });
      });
    }
    function c(e, t) {
      p(t, function (t, n) {
        return t.logAiResponseMenuActions({ action: e, responses: n });
      });
    }
    function d(e, t) {
      t.length !== 0 &&
        p(e, function (e, n) {
          return e.logAiResponseForwardSuccess({
            destinationChatIds: t,
            responses: n,
          });
        });
    }
    function m(e, t) {
      e !== o("WAWebSendReactionsTrayConstants").MORE_REACTIONS &&
        p([t], function (n) {
          return n.logAiResponseReaction({ emoji: e, response: t });
        });
    }
    function p(t, n) {
      if (!o("WAWebBotBaseGating").isAiResponseLoggingKilled()) {
        var a = t.filter(o("WAWebMsgGetters").getIsMetaBotResponse);
        a.length !== 0 &&
          s
            .load()
            .then(function (e) {
              return n(e, a);
            })
            .catch(function (t) {
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[ai response user journey] menu action logging failed",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("ai-response-menu-action-log-failed");
            });
      }
    }
    ((l.logAiResponseMenuActionTap = u),
      (l.logAiResponseMenuActionTaps = c),
      (l.logAiResponseForwardSuccess = d),
      (l.logAiResponseReactionTap = m));
  },
  98,
);
