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
      (C(e, [t]),
        L([t], function (n) {
          return n.logAiResponseMenuAction({ action: e, response: t });
        }));
    }
    function p(e, t) {
      (C(e, t),
        L(t, function (t, n) {
          return t.logAiResponseMenuActions({ action: e, responses: n });
        }));
    }
    function _(e) {
      L([e], function (e, t) {
        return e.logAiResponseReplySuccess({ responses: t });
      });
    }
    function f(e, t, n) {
      if (t != null) {
        var o = t.id.remote.equals(n);
        e.then(function (e) {
          e && o && _(t);
        }, r("WAWebNoop")).catch(E);
      }
    }
    function g(e) {
      var t = Date.now(),
        n = new Set();
      for (var r of e) {
        var o = r.id.toString(),
          a = s.get(o);
        (s.delete(o),
          !(a == null || S(a, t)) &&
            (a.deleted.push(r),
            a.remainingKeys.delete(o),
            a.remainingKeys.size === 0 && n.add(a)));
      }
      n.forEach(R);
    }
    function h(e, t) {
      t.length !== 0 &&
        L(e, function (e, n) {
          return e.logAiResponseForwardSuccess({
            destinationChatIds: t,
            responses: n,
          });
        });
    }
    function y(e, t) {
      e !== o("WAWebSendReactionsTrayConstants").MORE_REACTIONS &&
        L([t], function (n) {
          return n.logAiResponseReaction({ emoji: e, response: t });
        });
    }
    function C(e, t) {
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
          for (var a of n) (v(a), s.size >= u && b(), s.set(a, r));
        }
      }
    }
    function b() {
      var e = s.keys().next().value;
      e != null && v(e);
    }
    function v(e) {
      var t = s.get(e);
      (s.delete(e),
        t != null &&
          (t.remainingKeys.delete(e),
          t.remainingKeys.size === 0 &&
            t.deleted.length > 0 &&
            !S(t, Date.now()) &&
            R(t)));
    }
    function S(e, t) {
      return t - e.tappedAt > c;
    }
    function R(e) {
      L(e.deleted, function (e, t) {
        return e.logAiResponseDeleteSuccess({ responses: t });
      });
    }
    function L(e, t) {
      if (!o("WAWebBotBaseGating").isAiResponseLoggingKilled()) {
        var n = e.filter(o("WAWebMsgGetters").getIsMetaBotResponse);
        n.length !== 0 &&
          d
            .load()
            .then(function (e) {
              return t(e, n);
            })
            .catch(E);
      }
    }
    function E(t) {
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
      (l.logAiResponseReactionTap = y));
  },
  98,
);
