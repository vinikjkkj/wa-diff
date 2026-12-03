__d(
  "WebBloksCDSBottomSheetWrapper",
  [
    "WebBloksCDSHostDrawsHeaderContext",
    "WebBloksCDSWrapperImpl.react",
    "WebBloksComponentContext",
    "WebBloksModel",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e.useContext,
      c = o("WebBloksModel").defineWebBloksAttributeKey("$"),
      d = o("WebBloksModel").defineWebBloksAttributeKey("("),
      m = o("WebBloksModel").defineWebBloksAttributeKey("-"),
      p = o("WebBloksModel").defineWebBloksAttributeKey("+"),
      _ = o("WebBloksModel").defineWebBloksAttributeKey("0");
    function f(e) {
      var t = e.node,
        n = t.get(c),
        a = t.get(d),
        i = t.get(m),
        l = o("WebBloksComponentContext").useWebBloksContext(),
        f = l.renderNode,
        g = u(r("WebBloksCDSHostDrawsHeaderContext")),
        h = t.get(p);
      return s.jsx(r("WebBloksCDSWrapperImpl.react"), {
        backgroundOverlayColor: h,
        content: f(n),
        header: a != null && !g ? f(a) : null,
        minHeight: t.get(_),
        topBanner: i != null ? f(i) : null,
        shouldRenderGradient: !1,
      });
    }
    ((f.displayName = f.name + " [from " + i.id + "]"), (l.default = f));
  },
  98,
);
