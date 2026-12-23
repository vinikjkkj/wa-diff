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
      }),
      s = "FIRST_PROGRESS_RESPONSE";
    function u() {
      return {
        firstProgress: "not_received",
        innerResponseCount: 0,
        renderEndedPhases: new Set(),
        renderStartedPhases: new Set(),
        seenResponsePhases: new Set(),
        terminalResponsePhase: null,
      };
    }
    function c(e, t) {
      return t === o("WAWebBotTypes").BotMsgEditType.INNER
        ? C(e)
        : e.seenResponsePhases.has(t)
          ? null
          : (e.seenResponsePhases.add(t), b(v(t)));
    }
    function d(e, t, n) {
      var r = R(t, n);
      return r === o("WAWebBotTypes").BotMsgEditType.INNER ||
        e.renderStartedPhases.has(r)
        ? null
        : (e.renderStartedPhases.add(r), S(r) + "_RENDER_START");
    }
    function m(e, t) {
      var n = L(e, t);
      return !e.renderStartedPhases.has(n) || e.renderEndedPhases.has(n)
        ? null
        : (e.renderEndedPhases.add(n),
          {
            isTerminal: e.terminalResponsePhase === n,
            pointName: S(n) + "_RENDER_END",
          });
    }
    function p(e, t) {
      var n = t.isRenderReported;
      return e.firstProgress !== "not_received"
        ? null
        : ((e.firstProgress = n ? "render_started" : "received"),
          {
            renderStartPointName: n ? s + "_RENDER_START" : null,
            responsePointName: s,
          });
    }
    function _(e) {
      return e.firstProgress !== "render_started"
        ? null
        : ((e.firstProgress = "render_ended"), s + "_RENDER_END");
    }
    function f(e) {
      return S(e) + "_RENDER_UNAVAILABLE";
    }
    function g(e, t) {
      y(t) && (e.terminalResponsePhase = t);
    }
    function h(e) {
      return (
        e === o("WAWebBotTypes").BotMsgEditType.FIRST ||
        e === o("WAWebBotTypes").BotMsgEditType.INNER
      );
    }
    function y(e) {
      return o("WAWebBotUtils").isFinalBotEditType(e);
    }
    function C(t) {
      return t.seenResponsePhases.has(o("WAWebBotTypes").BotMsgEditType.FIRST)
        ? ((t.innerResponseCount += 1),
          {
            point: e.InnerResponse,
            pointName: e.InnerResponse + "_" + t.innerResponseCount,
          })
        : (t.seenResponsePhases.add(o("WAWebBotTypes").BotMsgEditType.FIRST),
          b(e.FirstContentResponse));
    }
    function b(e) {
      return { point: e, pointName: e };
    }
    function v(t) {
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
    function S(e) {
      return v(e);
    }
    function R(t, n) {
      return t === e.FirstContentResponse
        ? o("WAWebBotTypes").BotMsgEditType.FIRST
        : n;
    }
    function L(e, t) {
      return t === o("WAWebBotTypes").BotMsgEditType.INNER &&
        e.renderStartedPhases.has(o("WAWebBotTypes").BotMsgEditType.FIRST) &&
        !e.renderEndedPhases.has(o("WAWebBotTypes").BotMsgEditType.FIRST)
        ? o("WAWebBotTypes").BotMsgEditType.FIRST
        : t;
    }
    ((l.BotInteractionQplResponsePoint = e),
      (l.createBotInteractionQplResponsePhases = u),
      (l.claimResponsePoint = c),
      (l.claimRenderStartPointName = d),
      (l.claimRenderEnd = m),
      (l.claimFirstProgressPointNames = p),
      (l.claimFirstProgressRenderEndPointName = _),
      (l.getRenderUnavailablePointName = f),
      (l.maybeRecordTerminalResponsePhase = g),
      (l.isStreamingResponsePhase = h),
      (l.isTerminalResponsePhase = y));
  },
  98,
);
