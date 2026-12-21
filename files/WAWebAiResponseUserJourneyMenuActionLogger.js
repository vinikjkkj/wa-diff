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
      s = new Map(),
      u = 500,
      c = 120 * 1e3,
      d = r("JSResourceForInteraction")(
        "WAWebAiResponseUserJourneyMenuActionLoggerImpl",
      ).__setRef("WAWebAiResponseUserJourneyMenuActionLogger");
    function m(e, t) {
      (b(e, [t]),
        E([t], function (n) {
          return n.logAiResponseMenuAction({ action: e, response: t });
        }));
    }
    function p(e, t) {
      (b(e, t),
        E(t, function (t, n) {
          return t.logAiResponseMenuActions({ action: e, responses: n });
        }));
    }
    function _(e) {
      E([e], function (e, t) {
        return e.logAiResponseReplySuccess({ responses: t });
      });
    }
    function f(e, t, n) {
      if (t != null) {
        var o = t.id.remote.equals(n);
        e.then(function (e) {
          e && o && _(t);
        }, r("WAWebNoop")).catch(k);
      }
    }
    function g(e) {
      var t = Date.now(),
        n = new Set();
      for (var r of e) {
        var o = r.id.toString(),
          a = s.get(o);
        (s.delete(o),
          !(a == null || R(a, t)) &&
            (a.deleted.push(r),
            a.remainingKeys.delete(o),
            a.remainingKeys.size === 0 && n.add(a)));
      }
      n.forEach(L);
    }
    function h(e, t) {
      t.length !== 0 &&
        E(e, function (e, n) {
          return e.logAiResponseForwardSuccess({
            destinationChatIds: t,
            responses: n,
          });
        });
    }
    function y(e) {
      o("WAWebMsgGetters").getIsHatchBotResponse(e) ||
        E([e], function (t) {
          return t.logAiResponseViewed({ response: e });
        });
    }
    function C(e, t) {
      e !== o("WAWebSendReactionsTrayConstants").MORE_REACTIONS &&
        E([t], function (n) {
          return n.logAiResponseReaction({ emoji: e, response: t });
        });
    }
    function b(e, t) {
      if (e === "delete") {
        var n = Array.from(
          new Set(
            t
              .filter(o("WAWebMsgGetters").getIsMetaBotResponse)
              .map(function (e) {
                return e.id.toString();
              }),
          ),
        );
        if (n.length !== 0) {
          var r = {
            deleted: [],
            remainingKeys: new Set(n),
            tappedAt: Date.now(),
          };
          for (var a of n) (S(a), s.size >= u && v(), s.set(a, r));
        }
      }
    }
    function v() {
      var e = s.keys().next().value;
      e != null && S(e);
    }
    function S(e) {
      var t = s.get(e);
      (s.delete(e),
        t != null &&
          (t.remainingKeys.delete(e),
          t.remainingKeys.size === 0 &&
            t.deleted.length > 0 &&
            !R(t, Date.now()) &&
            L(t)));
    }
    function R(e, t) {
      return t - e.tappedAt > c;
    }
    function L(e) {
      E(e.deleted, function (e, t) {
        return e.logAiResponseDeleteSuccess({ responses: t });
      });
    }
    function E(e, t) {
      if (!o("WAWebBotBaseGating").isAiResponseLoggingKilled()) {
        var n = e.filter(o("WAWebMsgGetters").getIsMetaBotResponse);
        n.length !== 0 &&
          d
            .load()
            .then(function (e) {
              return t(e, n);
            })
            .catch(k);
      }
    }
    function k(t) {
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
    ((l.logAiResponseMenuActionTap = m),
      (l.logAiResponseMenuActionTaps = p),
      (l.logAiResponseReplySuccess = _),
      (l.logAiResponseReplySuccessAfterSend = f),
      (l.logAiResponseDeleteSuccess = g),
      (l.logAiResponseForwardSuccess = h),
      (l.logAiResponseViewed = y),
      (l.logAiResponseReactionTap = C));
  },
  98,
);
