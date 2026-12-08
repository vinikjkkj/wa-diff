__d(
  "WAWebBotInteractionQPLResponsePhases",
  ["$InternalEnum", "WAWebBotTypes", "WAWebBotUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum")({
      FirstContentResponse: "FIRST_CONTENT_RESPONSE",
      InnerResponse: "INNER_RESPONSE",
      LastResponse: "LAST_RESPONSE",
      FullResponse: "FULL_RESPONSE",
    });
    function s() {
      return {
        innerResponseCount: 0,
        renderEndedPhases: new Set(),
        renderStartedPhases: new Set(),
        seenResponsePhases: new Set(),
        terminalResponsePhase: null,
      };
    }
    function u(e, t) {
      return t === o("WAWebBotTypes").BotMsgEditType.INNER
        ? g(e)
        : e.seenResponsePhases.has(t)
          ? null
          : (e.seenResponsePhases.add(t), h(y(t)));
    }
    function c(e, t, n) {
      var r = b(t, n);
      return r === o("WAWebBotTypes").BotMsgEditType.INNER ||
        e.renderStartedPhases.has(r)
        ? null
        : (e.renderStartedPhases.add(r), C(r) + "_RENDER_START");
    }
    function d(e, t) {
      var n = v(e, t);
      return !e.renderStartedPhases.has(n) || e.renderEndedPhases.has(n)
        ? null
        : (e.renderEndedPhases.add(n),
          {
            isTerminal: e.terminalResponsePhase === n,
            pointName: C(n) + "_RENDER_END",
          });
    }
    function m(e) {
      return C(e) + "_RENDER_UNAVAILABLE";
    }
    function p(e, t) {
      f(t) && (e.terminalResponsePhase = t);
    }
    function _(e) {
      return (
        e === o("WAWebBotTypes").BotMsgEditType.FIRST ||
        e === o("WAWebBotTypes").BotMsgEditType.INNER
      );
    }
    function f(e) {
      return o("WAWebBotUtils").isFinalBotEditType(e);
    }
    function g(t) {
      return t.seenResponsePhases.has(o("WAWebBotTypes").BotMsgEditType.FIRST)
        ? ((t.innerResponseCount += 1),
          {
            point: e.InnerResponse,
            pointName: e.InnerResponse + "_" + t.innerResponseCount,
          })
        : (t.seenResponsePhases.add(o("WAWebBotTypes").BotMsgEditType.FIRST),
          h(e.FirstContentResponse));
    }
    function h(e) {
      return { point: e, pointName: e };
    }
    function y(t) {
      return t === o("WAWebBotTypes").BotMsgEditType.FIRST
        ? e.FirstContentResponse
        : t === o("WAWebBotTypes").BotMsgEditType.INNER
          ? e.InnerResponse
          : t === o("WAWebBotTypes").BotMsgEditType.LAST
            ? e.LastResponse
            : t === o("WAWebBotTypes").BotMsgEditType.FULL
              ? e.FullResponse
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      t,
                  );
                })();
    }
    function C(e) {
      return y(e);
    }
    function b(t, n) {
      return t === e.FirstContentResponse
        ? o("WAWebBotTypes").BotMsgEditType.FIRST
        : n;
    }
    function v(e, t) {
      return t === o("WAWebBotTypes").BotMsgEditType.INNER &&
        e.renderStartedPhases.has(o("WAWebBotTypes").BotMsgEditType.FIRST) &&
        !e.renderEndedPhases.has(o("WAWebBotTypes").BotMsgEditType.FIRST)
        ? o("WAWebBotTypes").BotMsgEditType.FIRST
        : t;
    }
    ((l.BotInteractionQplResponsePoint = e),
      (l.createBotInteractionQplResponsePhases = s),
      (l.claimResponsePoint = u),
      (l.claimRenderStartPointName = c),
      (l.claimRenderEnd = d),
      (l.getRenderUnavailablePointName = m),
      (l.maybeRecordTerminalResponsePhase = p),
      (l.isStreamingResponsePhase = _),
      (l.isTerminalResponsePhase = f));
  },
  98,
);
