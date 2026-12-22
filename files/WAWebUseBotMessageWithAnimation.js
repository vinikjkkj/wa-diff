__d(
  "WAWebUseBotMessageWithAnimation",
  [
    "WAWebBotInteractionQPLEvents",
    "WAWebBotTypes",
    "WAWebCmd",
    "WAWebHatchInteractionQPLEvents",
    "WAWebMsgGetters",
    "WAWebRichResponse.flow",
    "isStringNullOrEmpty",
    "react",
    "useWAWebMsgValues",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = s.useEffect,
      c = s.useEffectEvent,
      d = s.useLayoutEffect,
      m = s.useRef,
      p = s.useState,
      _ = 50,
      f = 100,
      g = 5,
      h = 1;
    function y(e, t) {
      var n,
        a = t.animatesText,
        i = o("useWAWebMsgValues").useMsgValues(e.id, [
          (n = o("WAWebMsgGetters")).getActiveBotMsgStreamingInProgress,
          n.getBody,
          n.getBotEditType,
          n.getLastBotEditBodyLength,
          n.getRichResponse,
        ]),
        l = i[0],
        s = i[1],
        y = i[2],
        S = i[3],
        R = i[4],
        L = m([]),
        E = p(0),
        k = E[0],
        I = E[1],
        T =
          a &&
          o("WAWebMsgGetters").getIsMetaBotResponse(e.unsafe()) &&
          l === !0,
        D = s;
      T && (D = S != null ? s.slice(0, S) : s);
      var x = p(D),
        $ = x[0],
        P = x[1],
        N = m(0),
        M = m(null),
        w = m(null),
        A = c(function () {
          w.current = null;
          var e =
              y === o("WAWebBotTypes").BotMsgEditType.LAST
                ? L.current.length
                : k + h,
            t = L.current.slice(k, e).join(" ");
          (P(function (e) {
            return e.trim() + " " + t.trim();
          }),
            I(e));
        }),
        F = c(function () {
          w.current = self.setTimeout(function () {
            A();
          }, _);
        });
      u(
        function () {
          if (T)
            return function () {
              w.current != null &&
                (self.clearTimeout(w.current), (w.current = null));
            };
        },
        [T],
      );
      var O = m(null),
        B = m(null),
        W = R == null ? void 0 : R.parseState;
      return (
        d(
          function () {
            T ||
              (b(e, {
                botEditType: y,
                recordedRenderPhase: O,
                richResponseParseState: W,
              }),
              v(e, {
                botEditType: y,
                recordedHatchRender: B,
                richResponseParseState: W,
              }));
          },
          [y, e, W, T],
        ),
        d(
          function () {
            a || C(e, { activeBotMsgStreamingInProgress: l, botEditType: y });
          },
          [l, a, y, e],
        ),
        u(
          function () {
            if (T) {
              if (S != null && N.current !== S) {
                var t;
                N.current = S;
                var n = s
                  .slice((t = M.current) != null ? t : S)
                  .trim()
                  .split(" ");
                ((M.current = s.length),
                  (L.current = L.current.concat(n).filter(function (e) {
                    return !r("isStringNullOrEmpty")(e) && e !== " ";
                  })));
              }
              if (S != null && k < L.current.length) {
                if (w.current != null) return;
                (F(), k % g && o("WAWebCmd").Cmd.scrollChatHeight(f));
                return;
              }
              (b(e, {
                botEditType: y,
                recordedRenderPhase: O,
                richResponseParseState: W,
              }),
                v(e, {
                  botEditType: y,
                  recordedHatchRender: B,
                  richResponseParseState: W,
                }),
                C(e, { activeBotMsgStreamingInProgress: l, botEditType: y }));
            }
          },
          [l, k, s, y, S, e, W, T],
        ),
        T ? $ : s
      );
    }
    function C(e, t) {
      var n = t.activeBotMsgStreamingInProgress,
        r = t.botEditType;
      r === o("WAWebBotTypes").BotMsgEditType.LAST &&
        n === !0 &&
        (e.unsafe().activeBotMsgStreamingInProgress = !1);
    }
    function b(e, t) {
      var n = t.botEditType,
        r = t.recordedRenderPhase,
        a = t.richResponseParseState;
      n == null ||
        n === r.current ||
        a === o("WAWebRichResponse.flow").RichResponseParseState.Unparsed ||
        (n === o("WAWebBotTypes").BotMsgEditType.LAST &&
          r.current == null &&
          o("WAWebBotInteractionQPLEvents").markBotInteractionRenderEnd(
            e.unsafe(),
            { responsePhase: o("WAWebBotTypes").BotMsgEditType.FIRST },
          ),
        (r.current = n),
        o("WAWebBotInteractionQPLEvents").markBotInteractionRenderEnd(
          e.unsafe(),
          { responsePhase: n },
        ));
    }
    function v(e, t) {
      var n = t.botEditType,
        r = t.recordedHatchRender,
        a = t.richResponseParseState,
        i = r.current;
      a === o("WAWebRichResponse.flow").RichResponseParseState.Unparsed ||
        (i != null && i.phase === n) ||
        ((r.current = { phase: n }),
        o("WAWebHatchInteractionQPLEvents").markHatchInteractionRender(
          e.unsafe(),
          { responsePhase: n },
        ));
    }
    l.useBotMessageWithAnimation = y;
  },
  98,
);
