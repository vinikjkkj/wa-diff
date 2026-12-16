__d(
  "WAWebAiResponseUserJourneyMenuActionLogger",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebBotBaseGating",
    "WAWebMsgGetters",
    "WAWebNoop",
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
      f([t], function (n) {
        return n.logAiResponseMenuAction({ action: e, response: t });
      });
    }
    function c(e, t) {
      f(t, function (t, n) {
        return t.logAiResponseMenuActions({ action: e, responses: n });
      });
    }
    function d(e) {
      f([e], function (e, t) {
        return e.logAiResponseReplySuccess({ responses: t });
      });
    }
    function m(e, t, n) {
      if (t != null) {
        var o = t.id.remote.equals(n);
        e.then(function (e) {
          e && o && d(t);
        }, r("WAWebNoop")).catch(g);
      }
    }
    function p(e, t) {
      t.length !== 0 &&
        f(e, function (e, n) {
          return e.logAiResponseForwardSuccess({
            destinationChatIds: t,
            responses: n,
          });
        });
    }
    function _(e, t) {
      e !== o("WAWebSendReactionsTrayConstants").MORE_REACTIONS &&
        f([t], function (n) {
          return n.logAiResponseReaction({ emoji: e, response: t });
        });
    }
    function f(e, t) {
      if (!o("WAWebBotBaseGating").isAiResponseLoggingKilled()) {
        var n = e.filter(o("WAWebMsgGetters").getIsMetaBotResponse);
        n.length !== 0 &&
          s
            .load()
            .then(function (e) {
              return t(e, n);
            })
            .catch(g);
      }
    }
    function g(t) {
      o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[ai response user journey] menu action logging failed",
            ])),
        )
        .catching(r("getErrorSafe")(t))
        .sendLogs("ai-response-menu-action-log-failed");
    }
    ((l.logAiResponseMenuActionTap = u),
      (l.logAiResponseMenuActionTaps = c),
      (l.logAiResponseReplySuccess = d),
      (l.logAiResponseReplySuccessAfterSend = m),
      (l.logAiResponseForwardSuccess = p),
      (l.logAiResponseReactionTap = _));
  },
  98,
);
