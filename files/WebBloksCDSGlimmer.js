__d(
  "WebBloksCDSGlimmer",
  ["WebBloksModel", "WebBloksStyle", "WebBloksTheme", "WebBloksUtils", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e.useMemo,
      c = 200,
      d = o("WebBloksModel").defineWebBloksAttributeKey("#"),
      m = o("WebBloksModel").defineWebBloksAttributeKey("$"),
      p = o("WebBloksModel").defineWebBloksAttributeKey("&"),
      _ = o("WebBloksModel").defineWebBloksAttributeKey("("),
      f = o("WebBloksModel").defineWebBloksAttributeKey(")"),
      g = o("WebBloksModel").defineWebBloksAttributeKey("*"),
      h = o("WebBloksModel").defineWebBloksAttributeKey("#"),
      y = o("WebBloksModel").defineWebBloksAttributeKey("$");
    function C(e) {
      var t,
        n,
        r,
        a,
        i,
        l = e.node,
        C = o("WebBloksTheme").useTheme().getTheme(),
        v = l.get(_),
        S = l.get(d),
        R = S != null ? o("WebBloksUtils").getRGBColorWithTheme(S, C) : void 0,
        L = (t = l.get(g)) != null ? t : "rectangle",
        E = L === "circle" ? "50%" : o("WebBloksUtils").toPx(l.get(m)),
        k = l.get(p),
        I = (n = k == null ? void 0 : k.get(y)) != null ? n : 0.05,
        T = (r = k == null ? void 0 : k.get(h)) != null ? r : 0.15,
        D = l.get(f),
        x = (a = D == null ? void 0 : D.get(y)) != null ? a : 0.3,
        $ = (i = D == null ? void 0 : D.get(h)) != null ? i : 0.5,
        P = u(
          function () {
            return {
              darkFade: o("WebBloksStyle").keyframes({
                "0%": { opacity: I },
                "100%": { opacity: T },
              }),
              lightFade: o("WebBloksStyle").keyframes({
                "0%": { opacity: x },
                "100%": { opacity: $ },
              }),
            };
          },
          [T, $, I, x],
        ),
        N = P.darkFade,
        M = P.lightFade,
        w = C === o("WebBloksTheme").THEME.light ? M : N,
        A = C === o("WebBloksTheme").THEME.light ? x : I;
      return s.jsx("div", {
        "data-bloks-name": l.styleId,
        className: b.root,
        style: {
          animationDelay: (v % 10) * c + "ms",
          animationName: w,
          backgroundColor: R,
          borderRadius: E,
          opacity: A,
        },
      });
    }
    C.displayName = C.name + " [from " + i.id + "]";
    var b = o("WebBloksStyle").createStyles({
      root: {
        animationDirection: "alternate",
        animationDuration: "1s",
        animationIterationCount: "infinite",
        animationTimingFunction: "cubic-bezier(0.5, 0.0, 0.5, 1.0)",
        height: "100%",
        width: "100%",
        pointerEvents: "initial",
      },
    });
    l.default = C;
  },
  98,
);
