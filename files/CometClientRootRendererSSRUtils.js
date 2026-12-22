__d(
  "CometClientRootRendererSSRUtils",
  [
    "CometClientRootRendererUtils",
    "CometSSRClientInjector",
    "CometSSRMergedContentInjector",
    "Env",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = (e = (s || (s = r("Env"))).use_ssr_state_manager) != null ? e : !1;
    function c(e) {
      var t = e.CometVisualCompletion,
        n = e.removeSplashScreen,
        r = e.rootComponent,
        a = e.rootElementID,
        i = e.rootOptions,
        l = e.ssrEnabled,
        s = l === void 0 ? !1 : l,
        c = e.ssrOnly,
        d = c === void 0 ? !1 : c,
        m = e.traceAPI;
      if (u)
        (o("CometSSRClientInjector").initFizz(m, r, i, a, {
          revealSSRContent: function (t) {
            n == null || n(t);
          },
        }),
          !s && !d && o("CometSSRClientInjector").disableSSRInFlight());
      else {
        if (!s && !d) {
          (o("CometSSRMergedContentInjector").processRootElement(
            o("CometClientRootRendererUtils").getOrCreateRootElement(a, t),
          ),
            o("CometClientRootRendererUtils").initReactRender({
              CometVisualCompletion: t,
              rootComponent: r,
              rootElementID: a,
              rootOptions: i,
            }));
          return;
        }
        o("CometSSRMergedContentInjector").initFizz(m, r, i, a, {
          revealSSRContent: function (t) {
            n == null || n(t);
          },
        });
      }
    }
    l.initReactRenderWithSSR = c;
  },
  98,
);
