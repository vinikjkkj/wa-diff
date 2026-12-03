__d(
  "WAWebUseBotMessageWithAnimation",
  [
    "WAWebBotTypes",
    "WAWebCmd",
    "WAWebMsgGetters",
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
      d = s.useRef,
      m = s.useState,
      p = 50,
      _ = 100,
      f = 5,
      g = 1;
    function h(e) {
      var t,
        n = o("useWAWebMsgValues").useMsgValues(e.id, [
          (t = o("WAWebMsgGetters")).getActiveBotMsgStreamingInProgress,
          t.getBody,
          t.getBotEditType,
          t.getLastBotEditBodyLength,
        ]),
        a = n[0],
        i = n[1],
        l = n[2],
        s = n[3],
        h = d([]),
        C = m(0),
        b = C[0],
        v = C[1],
        S = o("WAWebMsgGetters").getIsMetaBotResponse(e.unsafe()) && a === !0,
        R = i;
      S && (R = s != null ? i.slice(0, s) : i);
      var L = m(R),
        E = L[0],
        k = L[1],
        I = d(0),
        T = d(null),
        D = d(null),
        x = c(function () {
          D.current = null;
          var e =
              l === o("WAWebBotTypes").BotMsgEditType.LAST
                ? h.current.length
                : b + g,
            t = h.current.slice(b, e).join(" ");
          (k(function (e) {
            return e.trim() + " " + t.trim();
          }),
            v(e));
        }),
        $ = c(function () {
          D.current = self.setTimeout(function () {
            x();
          }, p);
        });
      return (
        u(
          function () {
            if (S)
              return function () {
                D.current != null &&
                  (self.clearTimeout(D.current), (D.current = null));
              };
          },
          [S],
        ),
        u(
          function () {
            if (S) {
              if (s != null && I.current !== s) {
                var t;
                I.current = s;
                var n = i
                  .slice((t = T.current) != null ? t : s)
                  .trim()
                  .split(" ");
                ((T.current = i.length),
                  (h.current = h.current.concat(n).filter(function (e) {
                    return !r("isStringNullOrEmpty")(e) && e !== " ";
                  })));
              }
              if (s != null && b < h.current.length) {
                if (D.current != null) return;
                ($(), b % f && o("WAWebCmd").Cmd.scrollChatHeight(_));
                return;
              }
              y(e, { activeBotMsgStreamingInProgress: a, botEditType: l });
            }
          },
          [a, b, i, l, s, e, S],
        ),
        S ? E : i
      );
    }
    function y(e, t) {
      var n = t.activeBotMsgStreamingInProgress,
        r = t.botEditType;
      r === o("WAWebBotTypes").BotMsgEditType.LAST &&
        n === !0 &&
        (e.unsafe().activeBotMsgStreamingInProgress = !1);
    }
    l.useBotMessageWithAnimation = h;
  },
  98,
);
