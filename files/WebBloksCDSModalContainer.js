__d(
  "WebBloksCDSModalContainer",
  [
    "WebBloksCDSBottomSheetContainer.react",
    "WebBloksCDSHostDrawsHeaderContext",
    "WebBloksCDSScreenModeContext.react",
    "WebBloksCDSWrapperImpl.react",
    "WebBloksComponentContext",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e.useContext;
    function c(e) {
      var t,
        n = e.children,
        a = e.containerConfig,
        i = o("WebBloksComponentContext").useWebBloksContext(),
        l = i.bloksContext,
        c = i.renderNode,
        d = a.backgroundOverlayColor,
        m = a.navbar,
        p = (t = a.mode) != null ? t : "full_sheet",
        _ = u(r("WebBloksCDSHostDrawsHeaderContext")),
        f = m != null && !_ ? c(m) : null,
        g = [
          "half_sheet",
          "flexible_sheet",
          "auto_sheet",
          "full_sheet",
        ].includes(p),
        h = s.jsx(r("WebBloksCDSWrapperImpl.react"), {
          backgroundOverlayColor: d,
          header: f,
          content: n,
          shouldRenderGradient: !1,
        });
      return (
        g &&
          (h = s.jsx(r("WebBloksCDSScreenModeContext.react").Provider, {
            value: p,
            children: s.jsx(r("WebBloksCDSBottomSheetContainer.react"), {
              context: l,
              children: h,
            }),
          })),
        h
      );
    }
    ((c.displayName = c.name + " [from " + i.id + "]"), (l.default = c));
  },
  98,
);
