__d(
  "WAWebUseBotMessageWithAnimation",
  [
    "WAWebBotInteractionQPLEvents",
    "WAWebBotTypes",
    "WAWebCmd",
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
        v = i[3],
        S = i[4],
        R = m([]),
        L = p(0),
        E = L[0],
        k = L[1],
        I =
          a &&
          o("WAWebMsgGetters").getIsMetaBotResponse(e.unsafe()) &&
          l === !0,
        T = s;
      I && (T = v != null ? s.slice(0, v) : s);
      var D = p(T),
        x = D[0],
        $ = D[1],
        P = m(0),
        N = m(null),
        M = m(null),
        w = c(function () {
          M.current = null;
          var e =
              y === o("WAWebBotTypes").BotMsgEditType.LAST
                ? R.current.length
                : E + h,
            t = R.current.slice(E, e).join(" ");
          ($(function (e) {
            return e.trim() + " " + t.trim();
          }),
            k(e));
        }),
        A = c(function () {
          M.current = self.setTimeout(function () {
            w();
          }, _);
        });
      u(
        function () {
          if (I)
            return function () {
              M.current != null &&
                (self.clearTimeout(M.current), (M.current = null));
            };
        },
        [I],
      );
      var F = m(null),
        O = S == null ? void 0 : S.parseState;
      return (
        d(
          function () {
            I ||
              b(e, {
                botEditType: y,
                recordedRenderPhase: F,
                richResponseParseState: O,
              });
          },
          [y, e, O, I],
        ),
        d(
          function () {
            a || C(e, { activeBotMsgStreamingInProgress: l, botEditType: y });
          },
          [l, a, y, e],
        ),
        u(
          function () {
            if (I) {
              if (v != null && P.current !== v) {
                var t;
                P.current = v;
                var n = s
                  .slice((t = N.current) != null ? t : v)
                  .trim()
                  .split(" ");
                ((N.current = s.length),
                  (R.current = R.current.concat(n).filter(function (e) {
                    return !r("isStringNullOrEmpty")(e) && e !== " ";
                  })));
              }
              if (v != null && E < R.current.length) {
                if (M.current != null) return;
                (A(), E % g && o("WAWebCmd").Cmd.scrollChatHeight(f));
                return;
              }
              (b(e, {
                botEditType: y,
                recordedRenderPhase: F,
                richResponseParseState: O,
              }),
                C(e, { activeBotMsgStreamingInProgress: l, botEditType: y }));
            }
          },
          [l, E, s, y, v, e, O, I],
        ),
        I ? x : s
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
    l.useBotMessageWithAnimation = y;
  },
  98,
);
